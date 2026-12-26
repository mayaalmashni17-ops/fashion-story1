import postgres from 'postgres';
import { spawn } from 'node:child_process';
import { seed } from './seed.mjs';

// The existing Render instance is used only to create our own logical
// database. Never seed or run application queries in its original database.
const target = 'fashion_story_maya';

async function prepareDatabase() {
  const adminUrl = process.env.DATABASE_ADMIN_URL;
  if (!adminUrl) throw new Error('DATABASE_ADMIN_URL is missing');
  const url = new URL(adminUrl);
  if (decodeURIComponent(url.pathname.slice(1)) === target) {
    throw new Error('DATABASE_ADMIN_URL must point to the original database');
  }
  const admin = postgres(adminUrl, { max: 1, connect_timeout: 12 });
  try {
    const [existing] = await admin`SELECT datname FROM pg_database WHERE datname = ${target}`;
    if (!existing) {
      // CREATE DATABASE must be executed outside a transaction.
      try {
        await admin`CREATE DATABASE ${admin(target)} TEMPLATE template0`;
      } catch (error) {
        if (error.code !== '42P04') throw error;
      }
    }
  } finally {
    await admin.end();
  }
  url.pathname = '/' + target;
  process.env.DATABASE_URL = url.toString();
  delete process.env.DATABASE_ADMIN_URL;
  const connection = postgres(process.env.DATABASE_URL, { max: 1, connect_timeout: 12 });
  try {
    const [row] = await connection`SELECT current_database() AS name`;
    if (row.name !== target) throw new Error('Unexpected database');
  } finally {
    await connection.end();
  }
  await seed();
  console.log('Dedicated Fashion Story logical database is ready');
}

try {
  await prepareDatabase();
  if (!process.argv.includes('--setup-only')) {
    if (process.env.RENDER_EXTERNAL_URL) process.env.AUTH_URL = process.env.RENDER_EXTERNAL_URL;
    const child = spawn(process.execPath, [
      'node_modules/next/dist/bin/next', 'start', '-H', '0.0.0.0',
      '-p', process.env.PORT || '3000',
    ], { stdio: 'inherit', env: process.env });
    for (const signal of ['SIGINT', 'SIGTERM']) {
      process.on(signal, () => child.kill(signal));
    }
    child.on('error', () => { console.error('Application failed to start'); process.exitCode = 1; });
    child.on('exit', (code) => { process.exitCode = code ?? 1; });
  }
} catch (error) {
  // Do not print connection strings or raw driver errors containing credentials.
  console.error('Fashion Story database startup failed:', error.code ?? 'configuration or connection error');
  process.exitCode = 1;
}
