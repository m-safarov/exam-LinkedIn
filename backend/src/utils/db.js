// SHARED 🔒 — хондан ва навиштани JSON-файлҳо дар backend/data.
// readData('users')  → массиви backend/data/users.json
// writeData('users', users) → файлро пурра аз нав менависад
// nextId(items) → id-и нав (max + 1)
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { BlobPreconditionFailedError, get, put } from '@vercel/blob';
import jobs from '../../data/jobs.json' with { type: 'json' };

const DATA_DIR = path.join(import.meta.dirname, '..', '..', 'data');
const versions = new AsyncLocalStorage();

export function dataContext(req, res, next) {
  versions.run(new Map(), next);
}

function blobPath(name) {
  return `${process.env.VERCEL_ENV || 'development'}/${name}.json`;
}

function filePath(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

export async function readData(name) {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const result = await get(blobPath(name), { access: 'private', useCache: false });
    // Ҷавоби фишурдашуда метавонад ETag-ро бо пешванди W/ диҳад.
    versions.getStore()?.set(name, result?.blob.etag.replace(/^W\//, ''));
    if (result) return new Response(result.stream).json();
    // ID-и корбарони намунавӣ бо ID-и корбарони воқеӣ омехта нашавад.
    if (process.env.VERCEL_ENV === 'production') return name === 'jobs' ? jobs : [];
  }
  const file = filePath(name);
  if (!existsSync(file)) return [];
  const text = await readFile(file, 'utf-8');
  return text.trim() ? JSON.parse(text) : [];
}

export async function writeData(name, data) {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const etags = versions.getStore();
    const version = etags?.get(name);
    try {
      const result = await put(blobPath(name), JSON.stringify(data), {
        access: 'private',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: Boolean(version),
        ifMatch: version,
      });
      etags?.set(name, result.etag);
      return;
    } catch (err) {
      if (err instanceof BlobPreconditionFailedError) {
        const conflict = new Error('Data changed. Please refresh and try again.');
        conflict.status = 409;
        throw conflict;
      }
      throw err;
    }
  }
  // Аввал ба файли муваққатӣ: хониши ҳамзамон файли нимнавишташударо намебинад
  const temp = `${filePath(name)}.${randomUUID()}.tmp`;
  await writeFile(temp, JSON.stringify(data, null, 2) + '\n', 'utf-8');
  await rename(temp, filePath(name));
}

export function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}
