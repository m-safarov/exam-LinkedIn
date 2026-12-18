// SHARED 🔒 — хондан ва навиштани JSON-файлҳо дар backend/data.
// readData('users')  → массиви backend/data/users.json
// writeData('users', users) → файлро пурра аз нав менависад
// nextId(items) → id-и нав (max + 1)
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.join(import.meta.dirname, '..', '..', 'data');

function filePath(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

export async function readData(name) {
  const file = filePath(name);
  if (!existsSync(file)) return [];
  const text = await readFile(file, 'utf-8');
  return text.trim() ? JSON.parse(text) : [];
}

export async function writeData(name, data) {
  // Аввал ба файли муваққатӣ: хониши ҳамзамон файли нимнавишташударо намебинад
  const temp = `${filePath(name)}.${randomUUID()}.tmp`;
  await writeFile(temp, JSON.stringify(data, null, 2) + '\n', 'utf-8');
  await rename(temp, filePath(name));
}

export function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}
