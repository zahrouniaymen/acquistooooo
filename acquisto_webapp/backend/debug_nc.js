const xlsx = require('xlsx');
const path = require('path');
const moment = require('moment');
const _ = require('lodash');

const RNC_FILE_PATH = path.join('C:', 'Users', 'AymZah', 'Desktop', 'PLATFORME', 'Gestion d\'aquisto', 'extraction M06', 'donnees_rnc.csv');

function normalizeSupplierName(name) {
    if (!name) return '';
    let n = String(name).trim().toUpperCase();
    n = n.replace(/\b(S\.?R\.?L\.?|S\.?P\.?A\.?|S\.?A\.?S\.?|S\.?N\.?C\.?|S\.?A\.?R\.?L\.?|UNIPERSONALE|SARL)\b/gi, '');
    n = n.replace(/\bDI\s+[A-Z\s]+&\s*C\.?$/i, '');
    n = n.replace(/[.\-']/g, '').replace(/\s+/g, ' ').trim();
    return n;
}

function loadRNCData() {
    try {
        const workbook = xlsx.readFile(RNC_FILE_PATH, { codepage: 65001 });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let data = xlsx.utils.sheet_to_json(sheet, { defval: null, raw: true });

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

            let parsedDate = null;
            if (rawDate) {
                const formats = ['DD/MM/YYYY HH.mm.ss', 'DD/MM/YYYY HH:mm:ss', 'DD/MM/YYYY', 'YYYY-MM-DD'];
                parsedDate = moment(rawDate, formats, true).isValid()
                    ? moment(rawDate, formats).toDate()
                    : null;
            }

            return {
                supplier,
                date: parsedDate,
                orderNum: rncOrderNum,
                orderLine: rncOrderLine,
                articleDesc: articleDesc,
            };
        }).filter(r => r.date && moment(r.date).year() === 2026);
    } catch (error) {
        console.error('Error:', error);
        return [];
    }
}

const rnc = loadRNCData();
console.log('RNC count 2026:', rnc.length);
if (rnc.length > 0) {
    console.log('Sample NC:', rnc[0]);
}

const latestNCs = _(rnc)
    .orderBy(['date'], ['desc'])
    .take(3)
    .value();

console.log('Latest 3 NCs:', latestNCs);
