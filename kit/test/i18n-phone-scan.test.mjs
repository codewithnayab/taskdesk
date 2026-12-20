import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { keysUsed } from '../../scripts/i18n-phone-scan.mjs'

test('keysUsed unescapes quotes, newlines, and backslashes in one pass', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'td-i18n-scan-'))
  const file = path.join(dir, 'sample.swift')
  try {
    fs.writeFileSync(file, 'let a = tr("foo\\\\nbar")\nlet b = tr("line1\\nline2 \\"quoted\\"")\n')
    const rel = path.relative(path.resolve('.'), file)
    const keys = keysUsed('ios', [rel]).map((k) => k.key)
    assert.deepEqual(keys, ['foo\\nbar', 'line1\nline2 "quoted"'])
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
