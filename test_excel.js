const xlsx = require('xlsx');
const path = require('path');
const moment = require('moment');

const FILE_PATH = path.join('C:', 'Users', 'AymZah', 'Desktop', 'Gestion d\'aquisto', 'ordini di acquisto.xlsx');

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

try {
    const workbook = xlsx.readFile(FILE_PATH);
    console.log("Sheets:", workbook.SheetNames);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(sheet, { defval: null });
    console.log("Raw rows count:", data.length);
    if (data.length > 0) {
        console.log("First row keys:", Object.keys(data[0]));
        console.log("First row data:", data[0]);
    }
} catch (e) {
    console.error("Error:", e.message);
}
