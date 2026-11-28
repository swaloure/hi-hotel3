import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const legalDocuments = JSON.parse(
  await readFile(new URL('../lib/data/legal-documents.json', import.meta.url), 'utf8'),
);

for (const city of ['almaty', 'astana']) {
  for (const kind of ['privacy', 'offer']) {
    const content = legalDocuments?.[city]?.[kind];
    assert.equal(typeof content, 'string', `${city}.${kind} must be a string`);
    assert.ok(content.trim().length > 100, `${city}.${kind} must contain full legal text`);
  }
}

assert.ok(legalDocuments.almaty.privacy.includes('Hi Hotel'), 'Almaty privacy must belong to ИП Hi Hotel');
assert.ok(legalDocuments.almaty.offer.includes('MAZA Almaty'), 'Almaty offer must belong to MAZA Almaty');
assert.ok(legalDocuments.astana.privacy.includes('СӘТ'), 'Astana privacy must belong to ИП СӘТ');
assert.ok(legalDocuments.astana.offer.includes('MAZA Astana'), 'Astana offer must belong to MAZA Astana');

console.log('Verified static legal documents for Almaty and Astana.');
