import assert from 'node:assert/strict';
import test from 'node:test';
import { decodeNullTerminated, encodeSearchText } from '../dist/text-encoding.js';

test('text encoding round-trips Shift-JIS, EUC-JP, UTF-8, UTF-16LE and ASCII strings', () => {
  const sample = 'ときめきメモリアル3';
  for (const encoding of ['shift-jis', 'euc-jp', 'utf-8', 'utf-16le']) {
    const encoded = encodeSearchText(sample, encoding);
    assert.ok(encoded.length > 0);
    const term = encoding === 'utf-16le' ? Buffer.from([0, 0, 0x41, 0]) : Buffer.from([0, 0x41]);
    const decoded = decodeNullTerminated(Buffer.concat([encoded, term]), encoding);
    assert.equal(decoded, sample);
  }
  const ascii = encodeSearchText('SLPM_650.80', 'ascii');
  assert.equal(decodeNullTerminated(Buffer.concat([ascii, Buffer.from([0, 0x78])]), 'ascii'), 'SLPM_650.80');
  assert.throws(() => encodeSearchText('', 'shift-jis'), /must not be empty/);
});
