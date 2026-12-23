#!/usr/bin/env node
/**
 * stdin → stdout with every secret masked (tools/lib/secrets.mjs → maskSecrets) — the pipe for a trial or a look run by hand
 * (`npx playwright test … 2>&1 | node tools/mask-stream.mjs`): the terminal never shows a password or a token (the QA person,
 * 2026-12-17 — a look printed the administrator's password from a login body).
 */
import * as readline from 'node:readline';
import {maskSecrets} from './lib/secrets.mjs';
const rl = readline.createInterface({input: process.stdin, crlfDelay: Infinity});
rl.on('line', line => process.stdout.write(maskSecrets(line) + '\n'));
