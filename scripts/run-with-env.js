/**
 * Helper to load .env.local and execute a Prisma or CLI command cleanly.
 * Usage: node scripts/run-with-env.js npx prisma migrate deploy
 */
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const envLocalPath = path.join(__dirname, '..', '.env.local')
if (fs.existsSync(envLocalPath)) {
  for (const line of fs.readFileSync(envLocalPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim()
    if (!t || t.startsWith('#')) continue
    const eq = t.indexOf('=')
    if (eq > 0) {
      const k = t.slice(0, eq).trim()
      const v = t.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '')
      if (!process.env[k]) process.env[k] = v
    }
  }
}

const args = process.argv.slice(2)
if (args.length === 0) {
  console.error('Usage: node scripts/run-with-env.js <cmd> [args...]')
  process.exit(1)
}

const cmd = process.platform === 'win32' && (args[0] === 'npx' || args[0] === 'npm') ? `${args[0]}.cmd` : args[0]
try {
  execFileSync(cmd, args.slice(1), {
    stdio: 'inherit',
    env: process.env,
    shell: process.platform === 'win32',
  })
} catch (err) {
  process.exit(err.status || 1)
}
