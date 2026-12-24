/** POC-0.1.0 | 2026-12-23 | TypeScript compilation and Apps Script transport proof. */
declare const HtmlService: {
  createHtmlOutputFromFile(name: string): { setTitle(title: string): unknown };
};

function doGet(): unknown {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('TypeScript Apps Script Proof');
}

function getProofStatus(): { ok: boolean; version: string; message: string } {
  return { ok: true, version: 'POC-0.1.0', message: 'Compiled TypeScript server function returned successfully.' };
}
