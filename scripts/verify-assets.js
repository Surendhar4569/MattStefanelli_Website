const fs = require('fs');
const path = require('path');

console.log('=== DR. MATT STEFANELLI — ASSET AUDIT & INTEGRITY CHECK ===\n');

// 1. Verify all active registered local images exist on disk
const expectedAssets = [
  'images/home/consultation/consultation-suite.jpg',
  'images/about/professional-background/surgical-theater.webp',
  'images/treatments/face/facelift-treatment.webp',
  'images/treatments/non-surgical-face/non-surgical-facial.jpg',
  'images/treatments/breast/breast-surgery-consultation.webp',
  'images/treatments/buttocks/buttock-reshaping.jpg',
  'images/treatments/body-contouring/body-contouring.jpg',
  'images/treatments/body-fillers/body-fillers-contouring.jpg',
  'images/treatments/female-intimate/female-intimate-aesthetics.jpg',
  'images/treatments/male-intimate/male-intimate-aesthetics.jpg',
  'images/treatments/energy-based/energy-based-devices.jpg',
  'images/treatments/reconstructive/reconstructive-consultation.jpg',
  'images/research/scientific-research-publications.webp',
  'images/education/iclass-anatomy-symposium.webp',
  'images/clinic/fmc-dubai-exterior.webp',
  'images/clinic/clinic-reception-lounge.jpg',
  'images/patient-stories/patient-stories-care.jpg',
  'images/shared/anatomical-precision.webp',
];

let missing = 0;
console.log('1. Checking Public Image Binaries:');
for (const relPath of expectedAssets) {
  const fullPath = path.join(__dirname, '..', 'public', relPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`  [FAIL] Missing image: ${relPath}`);
    missing++;
  } else {
    const stats = fs.statSync(fullPath);
    if (stats.size === 0) {
      console.error(`  [FAIL] Zero-byte image: ${relPath}`);
      missing++;
    } else {
      console.log(`  [OK] ${relPath} (${(stats.size / 1024).toFixed(1)} KB)`);
    }
  }
}

// 1b. Verify all bespoke SVG illustrations exist and are non-empty
const illustrationsDir = path.join(__dirname, '..', 'public', 'images', 'illustrations');
const illustrationFiles = fs.existsSync(illustrationsDir) ? fs.readdirSync(illustrationsDir).filter(f => f.endsWith('.svg')) : [];
for (const file of illustrationFiles) {
  const fullPath = path.join(illustrationsDir, file);
  const stats = fs.statSync(fullPath);
  if (stats.size === 0) {
    console.error(`  [FAIL] Zero-byte illustration: ${file}`);
    missing++;
  }
}

// 1c. Verify every path in lib/procedure-images.ts exists & maps all 66 procedures uniquely
const treatments = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'treatments.json'), 'utf8'));
const procImgSource = fs.readFileSync(path.join(__dirname, '..', 'lib', 'procedure-images.ts'), 'utf8');
const srcMatches = [...procImgSource.matchAll(/['"]([a-z0-9-]+)['"]:\s*\{[\s\S]*?src:\s*['"]([^'"]+)['"]/g)];
const slugToSrc = new Map();
for (const m of srcMatches) {
  slugToSrc.set(m[1], m[2]);
  const diskPath = path.join(__dirname, '..', 'public', m[2].replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    console.error(`  [FAIL] Missing procedure asset on disk for ${m[1]}: ${m[2]}`);
    missing++;
  }
}

let procedureCount = 0;
let unmappedProcedures = 0;
let duplicateWithinCategory = 0;
const globalUsed = new Set();
let globalDuplicates = 0;

for (const cat of treatments) {
  const catSrcs = new Set();
  for (const proc of cat.procedures) {
    procedureCount++;
    const s = slugToSrc.get(proc.slug);
    if (!s) {
      console.error(`  [FAIL] Procedure missing in PROCEDURE_IMAGES: ${proc.slug}`);
      unmappedProcedures++;
    } else {
      if (catSrcs.has(s)) {
        console.error(`  [FAIL] Duplicate image within category ${cat.slug}: ${proc.slug} -> ${s}`);
        duplicateWithinCategory++;
      }
      catSrcs.add(s);
      if (globalUsed.has(s)) {
        globalDuplicates++;
      }
      globalUsed.add(s);
    }
  }
}

// 2. Scan for any remote image URLs in code (Unsplash, Pexels, Pixabay, etc.)
console.log('\n2. Scanning codebase for prohibited remote image dependencies:');
const remoteHosts = ['unsplash.com', 'images.unsplash.com', 'pexels.com', 'pixabay.com', 'cloudinary.com'];
const scanDirs = ['app', 'components', 'lib', 'data'];
let remoteViolations = 0;

function scanFiles(dir) {
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      scanFiles(full);
    } else if (entry.endsWith('.tsx') || entry.endsWith('.ts') || entry.endsWith('.json') || entry.endsWith('.css')) {
      const content = fs.readFileSync(full, 'utf8');
      for (const host of remoteHosts) {
        if (content.includes(host)) {
          console.error(`  [VIOLATION] Remote image reference to ${host} found in: ${full}`);
          remoteViolations++;
        }
      }
    }
  }
}

for (const d of scanDirs) {
  const p = path.join(__dirname, '..', d);
  if (fs.existsSync(p)) {
    scanFiles(p);
  }
}

if (remoteViolations === 0) {
  console.log('  [PASS] Zero remote image host references in codebase! 100% strictly local assets.');
}

console.log('\n=== AUDIT SUMMARY ===');
console.log(`- Registered Core Assets Checked: ${expectedAssets.length}`);
console.log(`- Bespoke SVG Illustrations Verified: ${illustrationFiles.length}`);
console.log(`- Total Procedures Mapped: ${procedureCount} (unmapped: ${unmappedProcedures}, intra-category dupes: ${duplicateWithinCategory}, global dupes: ${globalDuplicates})`);
console.log(`- Missing or Corrupt Assets: ${missing}`);
console.log(`- Prohibited Remote Image References: ${remoteViolations}`);

if (missing === 0 && remoteViolations === 0 && unmappedProcedures === 0 && duplicateWithinCategory === 0 && globalDuplicates === 0) {
  console.log('\nALL ASSET CRITERIA VERIFIED SUCCESSFULLY (PASS)');
  process.exit(0);
} else {
  console.error('\nAUDIT FAILED WITH ISSUES');
  process.exit(1);
}
