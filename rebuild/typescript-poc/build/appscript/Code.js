"use strict";
function doGet() {
    return HtmlService.createHtmlOutputFromFile('Index').setTitle('TypeScript Apps Script Proof');
}
function getProofStatus() {
    return { ok: true, version: 'POC-0.1.0', message: 'Compiled TypeScript server function returned successfully.' };
}
