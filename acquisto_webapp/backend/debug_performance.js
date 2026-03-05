const xlsx = require('xlsx');
const moment = require('moment');
const path = require('path');
const _ = require('lodash');

const RNC_FILE_PATH = path.join('C:', 'Users', 'AymZah', 'Desktop', 'PLATFORME', 'Gestion d\'aquisto', 'extraction M06', 'donnees_rnc.csv');
const MAIN_FILE_PATH = path.join('C:', 'Users', 'AymZah', 'Desktop', 'PLATFORME', 'Gestion d\'aquisto', 'ordini di acquisto.xlsx');

function loadRNCData() {
    try {
        const workbook = xlsx.readFile(RNC_FILE_PATH);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let data = xlsx.utils.sheet_to_json(sheet, { defval: null });
        console.log("RNC Data count:", data.length);
        if (data.length > 0) console.log("RNC First Row Sample:", data[0]);

        return data.map(row => {
            const rawDate = row['Data RNC'];
            let parsedDate = null;
            if (rawDate) {
                // Try multiple formats
                parsedDate = moment(rawDate, ['DD/MM/YYYY HH.mm.ss', 'DD/MM/YYYY']).toDate();
            }
            return {
                supplier: String(row['Fornitore']).trim(),
                month: parsedDate && !isNaN(parsedDate.getTime()) ? moment(parsedDate).format('YYYY-MM') : null
            };
        }).filter(r => r.month !== null);
    } catch (error) {
        console.error("Error loading RNC:", error);
        return [];
    }
}

function loadOrders() {
    try {
        const workbook = xlsx.readFile(MAIN_FILE_PATH);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let data = xlsx.utils.sheet_to_json(sheet, { defval: null });
        console.log("Orders Data count:", data.length);

        return data.map(row => {
            const d = row['Data richiesta consegna'];
            let dateRequest = null;
            if (typeof d === 'number') {
                dateRequest = moment(xlsx.SSF.parse_date_code(d)).toDate();
            } else if (d) {
                dateRequest = moment(d, ['DD/MM/YYYY', 'YYYY-MM-DD']).toDate();
            }

            return {
                fournisseur: String(row['Intestazione conto'] || "").trim(),
                mese: dateRequest && !isNaN(dateRequest.getTime()) ? moment(dateRequest).format('YYYY-MM') : null
            };
        }).filter(o => o.mese !== null);
    } catch (err) {
        console.error(err);
        return [];
    }
}

const rnc = loadRNCData();
const orders = loadOrders();

console.log("Filtered RNC count:", rnc.length);
console.log("Filtered Orders count:", orders.length);

const rncMonths = _.uniq(rnc.map(r => r.month));
const orderMonths = _.uniq(orders.map(o => o.mese));

console.log("RNC Months:", rncMonths);
console.log("Order Months (last 10):", orderMonths.sort().slice(-10));

const matches = rnc.filter(r => orders.some(o => o.fournisseur === r.supplier && o.mese === r.month));
console.log("Matches found:", matches.length);
