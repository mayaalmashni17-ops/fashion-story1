import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { seed } from './seed.mjs';

// Node 20 supports loadEnvFile; an absent local file is normal on Render/Docker.
if (existsSync('.env.local')) loadEnvFile('.env.local');
await seed();
