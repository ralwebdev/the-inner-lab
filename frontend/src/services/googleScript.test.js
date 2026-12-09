import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';
const source = readFileSync(resolve(process.cwd(), '../google-apps-script/Code.gs'), 'utf8');

function makeScript() {
  const rows = [];
  const sheet = {
    getName: () => 'Enquiries', getLastRow: () => rows.length, getMaxColumns: () => 26,
    appendRow: row => rows.push(row),
    getRange: (row, column, height = 1, width = 1) => ({
      getValues: () => Array.from({length:height}, (_, r) => Array.from({length:width}, (_, c) => rows[row+r-1]?.[column+c-1] ?? '')),
      setValue: value => { while (rows[row-1].length < column) rows[row-1].push(''); rows[row-1][column-1] = value; },
    }),
  };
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
    expect(rows[0]).toEqual(['Submitted at (UTC)', 'Name', 'Email', 'Learning goal', 'Topic', 'Consent', 'Mobile / WhatsApp', 'Profile', 'Membership preference']);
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
    expect(rows[1].slice(1)).toEqual(["'=1+1", 'alex@example.com', '', 'Professional — ₹2,999', 'Yes', '', '', '']);
    expect(lock.releaseLock).toHaveBeenCalled();
  });
  it('rejects a submission without consent', () => {
    const { run, rows } = makeScript();
    expect(run({ parameter: { name: 'Alex', email: 'alex@example.com', course: 'Professional' } }).status).toBe('error');
    expect(rows).toHaveLength(0);
  });
  it('extends a legacy sheet without changing existing registrations', () => {
    const { setup, rows } = makeScript();
    const oldRow = ['2025-01-01', 'Alex', 'alex@example.com', 'Old goal', 'Essential', 'Yes'];
    rows.push(['Submitted at (UTC)', 'Name', 'Email', 'Learning goal', 'Topic', 'Consent'], [...oldRow]);
    setup();
    expect(rows[0].slice(6)).toEqual(['Mobile / WhatsApp', 'Profile', 'Membership preference']);
    expect(rows[1]).toEqual(oldRow);
    setup();
    expect(rows).toHaveLength(2);
  });
  it('does not overwrite data in a new column without the expected header', () => {
    const { setup, rows } = makeScript();
    rows.push(['Submitted at (UTC)', 'Name', 'Email', 'Learning goal', 'Topic', 'Consent'], ['time', 'Alex', '', '', '', '', 'existing data']);
    expect(() => setup()).toThrow('data in the new columns');
    expect(rows[0]).toHaveLength(6);
    expect(rows[1][6]).toBe('existing data');
  });
  it('saves separate form fields and escapes formulas', () => {
    const { run, rows } = makeScript();
    const result = run({ parameter: { name:'Alex', email:'alex@example.com', goal:'Old-client fallback', learningGoal:'Focus', course:'Membership', consent:'yes', phone:'+919999999999', role:'Student', plan:'Monthly — ₹499' } });
    expect(result.status).toBe('success');
    expect(rows[1].slice(1)).toEqual(['Alex', 'alex@example.com', 'Focus', 'Membership', 'Yes', "'+919999999999", 'Student', 'Monthly — ₹499']);
  });
  it('keeps accepting the original six-field submission', () => {
    const { run, rows } = makeScript();
    expect(run({ parameter: { name:'Alex', email:'alex@example.com', goal:'Learn', course:'Essential', consent:'yes' } }).status).toBe('success');
    expect(rows[1].slice(1)).toEqual(['Alex','alex@example.com','Learn','Essential','Yes','','','']);
  });
});
