const fs = require('fs');
const path = require('path');

console.log('=== DR. MATT STEFANELLI — ASSET AUDIT & INTEGRITY CHECK ===\n');

// 1. Verify all 22 registered images exist on disk
const expectedAssets = [
  'images/home/hero/medical-aesthetic-hero.webp',
  'images/home/doctor-introduction/dr-matt-profile-editorial.webp',
  'images/home/consultation/consultation-suite.webp',
  'images/about/doctor-profile/dr-matt-stefanelli-about.webp',
  'images/about/professional-background/surgical-theater.webp',
  'images/about/education/anatomical-education.webp',
  'images/treatments/face/facelift-treatment.webp',
  'images/treatments/non-surgical-face/non-surgical-facial.webp',
  'images/treatments/breast/breast-surgery-consultation.webp',
  'images/treatments/buttocks/buttock-reshaping.webp',
  'images/treatments/body-contouring/body-contouring.webp',
  'images/treatments/body-fillers/body-fillers-contouring.webp',
  'images/treatments/female-intimate/female-intimate-aesthetics.webp',
  'images/treatments/male-intimate/male-intimate-aesthetics.webp',
  'images/treatments/energy-based/energy-based-devices.webp',
  'images/treatments/reconstructive/reconstructive-consultation.webp',
  'images/research/scientific-research-publications.webp',
  'images/education/iclass-anatomy-symposium.webp',
  'images/clinic/fmc-dubai-exterior.webp',
  'images/clinic/clinic-reception-lounge.webp',
  'images/patient-stories/patient-stories-care.webp',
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
console.log(`- Registered Assets Checked: ${expectedAssets.length}`);
console.log(`- Missing or Corrupt Assets: ${missing}`);
console.log(`- Prohibited Remote Image References: ${remoteViolations}`);

if (missing === 0 && remoteViolations === 0) {
  console.log('\nALL ASSET CRITERIA VERIFIED SUCCESSFULLY (PASS)');
  process.exit(0);
} else {
  console.error('\nAUDIT FAILED WITH ISSUES');
  process.exit(1);
}
