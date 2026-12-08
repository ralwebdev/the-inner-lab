import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';
const source = readFileSync(resolve(process.cwd(), '../google-apps-script/Code.gs'), 'utf8');

function makeScript() {
  const rows = [];
  const sheet = { getName: () => 'Enquiries', getLastRow: () => rows.length, appendRow: row => rows.push(row), getRange: () => ({ getValues: () => [rows[0]] }) };
  const spreadsheet = { getSheetByName: () => sheet };
  const lock = { waitLock: vi.fn(), releaseLock: vi.fn() };
  const services = {
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'sheet-id' }) },
    LockService: { getScriptLock: () => lock },
    SpreadsheetApp: { openById: () => spreadsheet },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: text => ({ setMimeType: () => JSON.parse(text) }) },
  };
  const script = new Function(...Object.keys(services), source + '\nreturn {doPost, setupEnquirySheet};')(...Object.values(services));
  return { run: script.doPost, setup: script.setupEnquirySheet, rows, lock };
}

describe('Apps Script enquiry handler', () => {
  it('creates the headers only once and preserves existing rows', () => {
    const { setup, rows } = makeScript();
    setup();
    rows.push(['existing submission']);
    setup();
    expect(rows).toHaveLength(2);
    expect(rows[0]).toEqual(['Submitted at (UTC)', 'Name', 'Email', 'Learning goal', 'Topic', 'Consent']);
    expect(rows[1]).toEqual(['existing submission']);
  });
  it('refuses to overwrite incompatible existing headers', () => {
    const { setup, rows } = makeScript();
    rows.push(['Other data']);
    expect(() => setup()).toThrow('different headers');
    expect(rows).toEqual([['Other data']]);
  });
  it('writes the topic and escapes spreadsheet formulas', () => {
    const { run, rows, lock } = makeScript();
    const result = run({ parameter: { name: '=1+1', email: 'alex@example.com', goal: '', course: 'Professional — ₹2,999', consent: 'yes' } });
    expect(result.status).toBe('success');
    expect(rows).toHaveLength(2);
    expect(rows[1].slice(1)).toEqual(["'=1+1", 'alex@example.com', '', 'Professional — ₹2,999', 'Yes']);
    expect(lock.releaseLock).toHaveBeenCalled();
  });
  it('rejects a submission without consent', () => {
    const { run, rows } = makeScript();
    expect(run({ parameter: { name: 'Alex', email: 'alex@example.com', course: 'Professional' } }).status).toBe('error');
    expect(rows).toHaveLength(0);
  });
});
