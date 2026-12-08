// Set SPREADSHEET_ID in Project Settings > Script properties before deployment.
const SHEET_NAME = 'Enquiries';
const HEADERS = ['Submitted at (UTC)', 'Name', 'Email', 'Learning goal', 'Topic', 'Consent'];

// Run manually in the Apps Script editor to check setup without adding a row.
function checkSheetConnection() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!spreadsheetId) throw new Error('SPREADSHEET_ID is missing from Project Settings > Script properties.');
  if (spreadsheetId.indexOf('://') !== -1) throw new Error('SPREADSHEET_ID must be the ID from the sheet URL, not the complete URL.');
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId.trim());
  console.log('Sheet opened successfully: ' + spreadsheet.getName());
}

// Run this function once from the Apps Script editor to prepare the sheet.
// Existing rows are never overwritten; an incompatible header must be fixed manually.
function setupEnquirySheet() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getEnquirySheet();
    console.log('Enquiry sheet is ready: ' + sheet.getName());
  } finally {
    lock.releaseLock();
  }
}

// The caller holds the script lock while this function checks or creates headers.
function getEnquirySheet() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!spreadsheetId || !spreadsheetId.trim()) throw new Error('SPREADSHEET_ID is not configured');
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId.trim());
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  } else {
    const existing = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    if (HEADERS.some((header, index) => existing[index] !== header)) {
      throw new Error('The Enquiries sheet has different headers; check row 1 before continuing.');
    }
  }
  return sheet;
}

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    const name = String(p.name || '').trim();
    const email = String(p.email || '').trim();
    const goal = String(p.goal || '').trim();
    const course = String(p.course || '').trim();
    if (!name || name.length > 200 || !email || email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || goal.length > 5000 ||
        !course || course.length > 300 || p.consent !== 'yes') {
      return jsonResponse({ status: 'error', message: 'Please check your details and consent before submitting.' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getEnquirySheet();
      sheet.appendRow([new Date().toISOString(), safeCell(name), safeCell(email), safeCell(goal), safeCell(course), 'Yes']);
    } finally {
      lock.releaseLock();
    }
    return jsonResponse({ status: 'success' });
  } catch (error) {
    console.error('Enquiry submission failed', error);
    return jsonResponse({ status: 'error', message: 'Unable to save your enquiry. Please try again later.' });
  }
}

// Prevent user-provided spreadsheet values from being evaluated as formulas.
function safeCell(value) {
  return /^[\s]*[=+\-@]/.test(value) ? "'" + value : value;
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
