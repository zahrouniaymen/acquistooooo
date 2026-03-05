const express = require('express');
const xlsx = require('xlsx');
const cors = require('cors');
const path = require('path');
const _ = require('lodash');
const moment = require('moment');
const cron = require('node-cron');
const { exec } = require('child_process');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5401; // Backend on 5401, Frontend on 5400

app.use(cors());
app.use(express.json());

const FILE_PATH = path.join('C:', 'Users', 'AymZah', 'Desktop', 'PLATFORME', 'Gestion d\'aquisto', 'ordini di acquisto.xlsx');
const RNC_FILE_PATH = path.join('C:', 'Users', 'AymZah', 'Desktop', 'PLATFORME', 'Gestion d\'aquisto', 'extraction M06', 'donnees_rnc.csv');

// Normalize supplier names for matching between orders and RNC
function normalizeSupplierName(name) {
    if (!name) return '';
    let n = String(name).trim().toUpperCase();
    // Remove common legal suffixes
    n = n.replace(/\b(S\.?R\.?L\.?|S\.?P\.?A\.?|S\.?A\.?S\.?|S\.?N\.?C\.?|S\.?A\.?R\.?L\.?|UNIPERSONALE|SARL)\b/gi, '');
    // Remove DI ... & C. patterns at the end
    n = n.replace(/\bDI\s+[A-Z\s]+&\s*C\.?$/i, '');
    // Remove dots, dashes, extra spaces
    n = n.replace(/[.\-']/g, '').replace(/\s+/g, ' ').trim();
    return n;
}

// Load RNC (Non-conforming lines) — enriched with order number + line for exact matching
function loadRNCData() {
    try {
        if (!require('fs').existsSync(RNC_FILE_PATH)) {
            console.log("RNC File not found at:", RNC_FILE_PATH);
            return [];
        }

        const workbook = xlsx.readFile(RNC_FILE_PATH, { codepage: 65001 });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let data = xlsx.utils.sheet_to_json(sheet, { defval: null, raw: true });

        console.log(`Loaded ${data.length} RNC rows from ${RNC_FILE_PATH}`);

        if (data.length > 0 && Object.keys(data[0]).length === 1) {
            console.log("RNC appears to be single-column. Delimiter issue?");
        }

        return data.map(row => {
            const keys = Object.keys(row);
            const dateKey = keys.find(k => k.toLowerCase().includes('data rnc'));
            const supplierKey = keys.find(k => k.toLowerCase().includes('fornitore'));
            const ordNumKey = keys.find(k => k.toLowerCase().includes('numero ordine'));
            const ordLineKey = keys.find(k => k.toLowerCase().includes('numero riga'));

            let rawDate = dateKey ? row[dateKey] : null;
            let supplier = supplierKey ? String(row[supplierKey]).trim() : 'Inconnu';
            let rncOrderNum = ordNumKey ? String(row[ordNumKey] || '').trim() : null;
            let rncOrderLine = ordLineKey ? String(row[ordLineKey] || '').trim() : null;
            const articleDescKey = keys.find(k => k.toLowerCase().includes('descrizione') && k.toLowerCase().includes('articolo'));
            const articleDesc = articleDescKey ? String(row[articleDescKey]).trim() : '—';

            // Handle single-column CSV (all in one comma-separated field)
            if (!dateKey && keys.length === 1) {
                const parts = String(row[keys[0]]).split(',');
                // Nr RNC, Data RNC, Operatore, Fornitore, ..., Tipo Ordine, Numero Ordine, Numero riga, ...
                if (parts.length >= 14) {
                    rawDate = parts[1];
                    supplier = parts[3].trim();
                    rncOrderNum = parts[12].trim();
                    rncOrderLine = parts[13].trim();
                }
            }

            let parsedDate = null;
            if (rawDate) {
                parsedDate = moment(rawDate, ['DD/MM/YYYY HH.mm.ss', 'DD/MM/YYYY', 'YYYY-MM-DD'], true).isValid()
                    ? moment(rawDate, ['DD/MM/YYYY HH.mm.ss', 'DD/MM/YYYY', 'YYYY-MM-DD']).toDate()
                    : null;
            }

            const qteOrdKey = keys.find(k => k.toLowerCase().includes('quantit') && k.toLowerCase().includes('ordinata'));
            const qteScartKey = keys.find(k => k.toLowerCase().includes('quantit') && k.toLowerCase().includes('scartata'));

            return {
                supplier,
                supplierNorm: normalizeSupplierName(supplier),
                date: parsedDate,
                month: parsedDate ? moment(parsedDate).format('YYYY-MM') : null,
                orderNum: rncOrderNum,
                orderLine: rncOrderLine,
                articleDesc: articleDesc,
                qteOrd: qteOrdKey ? row[qteOrdKey] : 0,
                qteScart: qteScartKey ? row[qteScartKey] : 0
            };
        }).filter(r => r.date && moment(r.date).year() === 2026);
    } catch (error) {
        console.error('Error loading RNC data:', error);
        return [];
    }
}

// Build a lookup Set of 'orderNum_orderLine' keys from RNC data (cached)
let _rncIndex = null;
function getRNCIndex() {
    if (_rncIndex) return _rncIndex;
    const rnc = loadRNCData();
    _rncIndex = new Set(
        rnc
            .filter(r => r.orderNum && r.orderLine)
            .map(r => `${r.orderNum}_${r.orderLine}`)
    );
    console.log(`RNC index built: ${_rncIndex.size} NC lines indexed`);
    return _rncIndex;
}


// Utility to clean value for numerical conversion
function cleanValue(value) {
    if (value === null || value === undefined) return 0;
    if (typeof value === 'number') return value;

    let cleaned = String(value).trim();
    if (cleaned.includes(',') && cleaned.includes('.')) {
        return parseFloat(cleaned.replace(/\./g, '').replace(',', '.'));
    } else if (cleaned.includes(',')) {
        return parseFloat(cleaned.replace(',', '.'));
    }
    return parseFloat(cleaned.replace(/,/g, '')) || 0;
}

// Data Processing Function
function loadAndPrepareData() {
    try {
        const workbook = xlsx.readFile(FILE_PATH);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let data = xlsx.utils.sheet_to_json(sheet, { defval: null });

        if (data.length === 0) return [];

        // Find columns dynamically to be robust
        const findCol = (row, terms) => {
            return Object.keys(row).find(k => terms.some(t => k.toLowerCase().includes(t.toLowerCase())));
        };

        const firstRow = data[0];
        // Use more specific terms to avoid wrong column matches
        // 'Numero ordine' (col E) must NOT match 'Tipo ordine' (col C)
        const colOrdNum = findCol(firstRow, ['numero ordine']);
        // 'Numero riga' (col F) must NOT match other 'riga' cols
        const colOrdLine = findCol(firstRow, ['numero riga']);
        // 'Articolo' (col I = article code) — exact match, not 'stato articolo' etc.
        const colArticleId = findCol(firstRow, ['articolo']);
        // 'Descrizione articolo' (col J) must NOT match 'Descrizione tipo ordine' (col D)
        const colArticleDesc = findCol(firstRow, ['descrizione articolo']);
        const colSupplier = findCol(firstRow, ['intestazione conto']);
        // 'Valore ordinato in valuta' (col Z)
        const colValue = findCol(firstRow, ['valore ordinato in valuta']);
        // Dates (cols 32, 33)
        const colDateReq = findCol(firstRow, ['data richiesta consegna']);
        const colDateConf = findCol(firstRow, ['data conferma consegna']);
        // 'Quantità ordinata' — first match is col P
        const colQte = findCol(firstRow, ['quantit\u00e0 ordinata']);

        console.log(`Column Mapping: OrdNum=${colOrdNum}, OrdLine=${colOrdLine}, Article=${colArticleId}, Desc=${colArticleDesc}, Supplier=${colSupplier}, Value=${colValue}, DateReq=${colDateReq}, DateConf=${colDateConf}`);


        const processed = data.map(row => {
            const val = cleanValue(row[colValue]);
            const qte = cleanValue(row[colQte]);

            // Dates processing
            const parseDate = (d) => {
                if (!d) return null;
                if (typeof d === 'number') {
                    return moment(xlsx.SSF.parse_date_code(d)).toDate();
                }
                return moment(d, ['DD/MM/YYYY', 'YYYY-MM-DD', 'DD-MM-YYYY'], true).isValid() ? moment(d, ['DD/MM/YYYY', 'YYYY-MM-DD']).toDate() : null;
            };

            const dateRequest = parseDate(row[colDateReq]);
            const rawDateConfirm = row[colDateConf];
            let dateConfirm = parseDate(rawDateConfirm);

            const hasConfirmationDate = rawDateConfirm !== null && rawDateConfirm !== undefined && String(rawDateConfirm).trim() !== '';

            if (!dateConfirm) dateConfirm = dateRequest;

            let delay = null;
            if (dateRequest && dateConfirm) {
                delay = Math.floor((dateConfirm - dateRequest) / (1000 * 60 * 60 * 24));
            }

            let status = 'À temps';
            if (delay !== null) {
                if (delay < 0) status = 'En avance';
                else if (delay > 2) status = 'En retard';
            }

            return {
                orderNum: row[colOrdNum] !== null && row[colOrdNum] !== undefined ? String(row[colOrdNum]).trim() : null,
                orderLine: row[colOrdLine] !== null && row[colOrdLine] !== undefined ? String(parseInt(row[colOrdLine])) : null,
                articleId: row[colArticleId],
                article: row[colArticleDesc],
                fournisseur: String(row[colSupplier] || 'Fournisseur non spécifié').trim(),
                valeur: val,
                qte: qte,
                dateRequest: dateRequest,
                dateConfirm: dateConfirm,
                hasConfirmationDate: hasConfirmationDate,
                delay: delay,
                status: status,
                mese: dateRequest ? moment(dateRequest).format('YYYY-MM') : null
            };
        }).filter(row => row.dateRequest !== null);

        return processed;
    } catch (error) {
        console.error("Error loading data:", error);
        return [];
    }
}

// Endpoints
app.get('/api/data', (req, res) => {
    const data = loadAndPrepareData();
    res.json(data);
});

app.get('/api/summary', (req, res) => {
    const data = loadAndPrepareData();
    const totalSpent = _.sumBy(data, 'valeur');
    const totalOrders = data.length;
    const onTimeCount = data.filter(d => d.status === 'À temps' || d.status === 'En avance').length;
    const onTimeRate = totalOrders > 0 ? (onTimeCount / totalOrders * 100) : 0;

    // Monthly trend
    const monthlyTrend = _(data)
        .groupBy('mese')
        .map((values, mese) => ({ mese, total: _.sumBy(values, 'valeur') }))
        .sortBy('mese')
        .value();

    // Top Suppliers
    const topSuppliers = _(data)
        .groupBy('fournisseur')
        .map((values, name) => ({ name, value: _.sumBy(values, 'valeur') }))
        .orderBy('value', 'desc')
        .take(5)
        .value();

    res.json({
        totalSpent,
        totalOrders,
        onTimeRate,
        monthlyTrend,
        topSuppliers
    });
});

app.get('/api/suppliers', (req, res) => {
    const data = loadAndPrepareData();
    const suppliers = _.uniq(data.map(d => d.fournisseur)).sort();
    res.json(suppliers);
});

app.get('/api/supplier/:name', (req, res) => {
    const data = loadAndPrepareData().filter(d => d.fournisseur === req.params.name);

    if (data.length === 0) return res.status(404).json({ message: 'Supplier not found' });

    // Build RNC index for NC detection per line
    const rncIndex = getRNCIndex();

    // Annotate each order line with hasNC
    const annotatedOrders = data.map(order => {
        const key = `${order.orderNum}_${order.orderLine}`;
        return {
            ...order,
            hasNC: rncIndex.has(key)
        };
    });

    // Orders for all years (user requested no date interest)
    const allOrders = data;
    const nbOrdersTotal = allOrders.length;
    const latesTotal = allOrders.filter(d => d.status === 'En retard').length;
    const ncCountTotal = annotatedOrders.filter(o => o.hasNC).length;

    // Calculate score using all available data
    let perfScore = 0;
    if (nbOrdersTotal > 0) {
        const ncPart = 90 * (1 - (ncCountTotal / nbOrdersTotal));
        const otPart = 10 * ((nbOrdersTotal - latesTotal) / nbOrdersTotal);
        perfScore = Math.max(0, parseFloat((ncPart + otPart).toFixed(1)));
    } else {
        perfScore = 0;
    }

    const totalSpent = _.sumBy(data, 'valeur');
    const nbOrders = data.length;
    const lates = data.filter(d => d.status === 'En retard').length;
    const delayRate = nbOrders > 0 ? (lates / nbOrders * 100) : 0;
    const avgDelay = _.mean(data.filter(d => d.delay > 0).map(d => d.delay)) || 0;
    const ncCount = annotatedOrders.filter(o => o.hasNC).length;

    const topArticles = _(data)
        .groupBy('article')
        .map((values, name) => ({ name, value: _.sumBy(values, 'valeur') }))
        .orderBy('value', 'desc')
        .take(5)
        .value();

    const statusCounts = _.countBy(data, 'status');

    res.json({
        name: req.params.name,
        totalSpent,
        nbOrders,
        delayRate,
        avgDelay,
        ncCount,
        lates,
        perfScore,
        topArticles,
        statusCounts,
        orders: _.orderBy(annotatedOrders, ['dateRequest'], ['desc']),
        // Specific NC lines from Extraction M06 for this supplier
        rncLines: loadRNCData().filter(r => r.supplierNorm === normalizeSupplierName(req.params.name))
    });
});

// New endpoint to detect suppliers in RNC but missing from Orders
app.get('/api/performance-alerts', (req, res) => {
    try {
        const orders = loadAndPrepareData();
        const rnc = loadRNCData();

        const orderSuppliers = new Set(_.uniq(orders.map(o => normalizeSupplierName(o.fournisseur))));
        const rncSuppliers = _.uniq(rnc.map(r => r.supplier));

        const orphans = rncSuppliers.filter(s => !orderSuppliers.has(normalizeSupplierName(s)));

        res.json({
            hasAlerts: orphans.length > 0,
            orphanSuppliers: orphans
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/latest-ncs', (req, res) => {
    const data = loadAndPrepareData();
    const rncIndex = getRNCIndex();

    // Find all orders that have an NC
    const ncOrders = data.filter(d => {
        const key = `${d.orderNum}_${d.orderLine}`;
        return rncIndex.has(key);
    });

    // Return the 3 most recent NC lines (based on dateRequest or dateConfirm if available)
    const latestNCs = _.orderBy(ncOrders, ['dateRequest'], ['desc']).slice(0, 3);

    res.json(latestNCs);
});

app.get('/api/search-orders', (req, res) => {
    const q = (req.query.q || '').toLowerCase();
    if (!q) return res.json([]);

    const data = loadAndPrepareData();
    const rncIndex = getRNCIndex();

    const filtered = data.filter(d =>
        String(d.orderNum).toLowerCase().includes(q) ||
        String(d.article).toLowerCase().includes(q) ||
        String(d.articleId).toLowerCase().includes(q) ||
        String(d.fournisseur).toLowerCase().includes(q)
    ).map(d => ({
        ...d,
        hasNC: rncIndex.has(`${d.orderNum}_${d.orderLine}`)
    }));

    res.json(_.orderBy(filtered, ['dateRequest'], ['desc']).slice(0, 50));
});

app.get('/api/items', (req, res) => {
    const data = loadAndPrepareData();
    const items = _.uniq(data.map(d => d.article)).sort();
    res.json(items);
});

app.get('/api/item/:name', (req, res) => {
    const data = loadAndPrepareData().filter(d => d.article === req.params.name);

    if (data.length === 0) return res.status(404).json({ message: "Item not found" });

    const totalSpent = _.sumBy(data, 'valeur');
    const nbOrders = data.length;
    const avgPrice = totalSpent / nbOrders;

    const suppliers = _(data)
        .groupBy('fournisseur')
        .map((values, name) => ({
            name,
            avgPrice: _.meanBy(values, 'valeur'),
            avgDelay: _.meanBy(values, 'delay')
        }))
        .value();

    res.json({
        name: req.params.name,
        totalSpent,
        nbOrders,
        avgPrice,
        suppliers,
        orders: _.orderBy(data, ['dateRequest'], ['desc'])
    });
});

app.get('/api/delays-report', (req, res) => {
    const data = loadAndPrepareData();
    const statusCounts = _.countBy(data, 'status');
    const enRetard = statusCounts['En retard'] || 0;
    const aTemps = (statusCounts['À temps'] || 0);
    const enAvance = statusCounts['En avance'] || 0;

    const avgDelayBySupplier = _(data)
        .filter(d => d.delay > 0)
        .groupBy('fournisseur')
        .map((values, name) => ({
            name,
            avgDelay: _.meanBy(values, 'delay'),
            count: values.length
        }))
        .orderBy('avgDelay', 'desc')
        .value();

    res.json({
        enRetard,
        aTemps,
        enAvance,
        avgDelayBySupplier,
        orders: _.orderBy(data, ['delay'], ['desc'])
    });
});


app.get('/api/unconfirmed-stats', (req, res) => {
    const data = loadAndPrepareData();
    const stats = _(data)
        .groupBy('fournisseur')
        .map((values, name) => {
            const unconfirmedOrders = values.filter(v => !v.hasConfirmationDate);
            const missingCount = unconfirmedOrders.length;
            let status = 'good'; // 0-3
            if (missingCount >= 4 && missingCount <= 5) status = 'warning'; // 4-5
            else if (missingCount > 5) status = 'critical'; // >5

            return {
                name,
                missingCount,
                status,
                totalOrders: values.length,
                unconfirmedOrders: unconfirmedOrders // Added for drill-down details
            };
        })
        .orderBy(['missingCount'], ['desc'])
        .value();
    res.json(stats);
});

app.get('/api/all-suppliers-stats', (req, res) => {
    try {
        const data = loadAndPrepareData();
        const rnc = loadRNCData();

        const stats = _(data)
            .groupBy('fournisseur')
            .map((orders, name) => {
                const nameNorm = normalizeSupplierName(name);
                const totalSpent = _.sumBy(orders, 'valeur');
                const lateOrders = orders.filter(o => o.status === 'En retard');
                const delayRate = (lateOrders.length / orders.length) * 100;
                const avgDelay = _.meanBy(lateOrders, 'delay') || 0;

                // Calculate real performance score
                const totalLines = orders.length;
                const otLines = orders.filter(o => o.status === 'À temps' || o.status === 'En avance').length;
                const ncLines = rnc.filter(r => r.supplierNorm === nameNorm).length;

                let perfScore = 0;
                if (totalLines > 0) {
                    const ncPart = 90 * (1 - (ncLines / totalLines));
                    const otPart = 10 * (otLines / totalLines);
                    perfScore = Math.max(0, ncPart + otPart);
                }

                return {
                    name,
                    totalSpent,
                    delayRate,
                    avgDelay,
                    orderCount: totalLines,
                    perfScore: parseFloat(perfScore.toFixed(1))
                };
            })
            .orderBy(['totalSpent'], ['desc'])
            .value();
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/supplier-performance', (req, res) => {
    const orders = loadAndPrepareData();
    const rnc = loadRNCData();

    console.log(`Performance Analysis: Orders=${orders.length}, RNC=${rnc.length}`);

    // Log matching diagnostics
    const orderSuppliers = _.uniq(orders.map(o => o.fournisseur));
    const rncSuppliers = _.uniq(rnc.map(r => r.supplier));
    const matchedRNC = rncSuppliers.filter(rs =>
        orderSuppliers.some(os => normalizeSupplierName(os) === normalizeSupplierName(rs))
    );
    console.log(`Normalized matching: ${matchedRNC.length}/${rncSuppliers.length} RNC suppliers matched`);

    // Use all data for score/ranking
    const filteredOrders = orders;

    // Group orders by supplier and month
    const performance = _(filteredOrders)
        .groupBy(o => `${o.fournisseur}|${o.mese}`)
        .map((monthOrders, key) => {
            const [fournisseur, mese] = key.split('|');
            const fournisseurNorm = normalizeSupplierName(fournisseur);

            // Total lines ordered this month for this supplier
            const totalLines = monthOrders.length;

            // Count lines On-Time
            const otLines = monthOrders.filter(o => o.status === 'À temps' || o.status === 'En avance').length;

            // Count NC using normalized name matching (only for valid months)
            const ncLines = rnc.filter(r => r.month === mese && r.supplierNorm === fournisseurNorm).length;

            // Formula: 90*(1 – (NC/Total)) + 10 *(OT/Total)
            let score = 0;
            if (totalLines > 0) {
                const ncPart = 90 * (1 - (ncLines / totalLines));
                const otPart = 10 * (otLines / totalLines);
                score = Math.max(0, ncPart + otPart); // Ensure not negative
            }

            return {
                supplier: fournisseur,
                month: mese,
                totalLines,
                otLines,
                ncLines,
                score: parseFloat(score.toFixed(1))
            };
        })
        .orderBy(['month', 'score'], ['asc', 'desc'])
        .value();

    res.json(performance);
});

// --- AUTOMATION M06 ---
const EXTRACTION_SCRIPT_DIR = path.join('C:', 'Users', 'AymZah', 'Desktop', 'PLATFORME', 'Gestion d\'aquisto', 'extraction M06');
let isExtracting = false;

const runM06Extraction = () => {
    if (isExtracting) {
        console.log('[M06] Extraction already in progress, skipping...');
        return;
    }
    isExtracting = true;
    console.log('[M06] Starting scheduled extraction...');

    exec('python run_extraction.py', { cwd: EXTRACTION_SCRIPT_DIR }, (error, stdout, stderr) => {
        isExtracting = false;
        if (error) {
            console.error(`[M06] Extraction error: ${error.message}`);
            return;
        }
        if (stderr) console.log(`[M06] Extraction info: ${stderr}`);
        console.log(`[M06] Extraction successful: ${stdout}`);
        // Clear index to force reload on next request
        _rncIndex = null;
    });
};

// Schedule: Twice a day (8:30 and 14:30)
cron.schedule('30 8,14 * * *', () => {
    runM06Extraction();
});

// Manual trigger endpoint
app.post('/api/trigger-extraction', (req, res) => {
    if (isExtracting) return res.status(409).json({ message: "Extraction déjà en cours" });
    runM06Extraction();
    res.json({ message: "Extraction lancée en arrière-plan" });
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
