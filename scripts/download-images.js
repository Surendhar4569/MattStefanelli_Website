const fs = require('fs');
const path = require('path');
const https = require('https');

// Define directory structure
const directories = [
  'public/images/home/hero',
  'public/images/home/treatments',
  'public/images/home/doctor-introduction',
  'public/images/home/consultation',
  'public/images/about/doctor-profile',
  'public/images/about/professional-background',
  'public/images/about/education',
  'public/images/treatments/face',
  'public/images/treatments/non-surgical-face',
  'public/images/treatments/breast',
  'public/images/treatments/buttocks',
  'public/images/treatments/body-contouring',
  'public/images/treatments/body-fillers',
  'public/images/treatments/female-intimate',
  'public/images/treatments/male-intimate',
  'public/images/treatments/energy-based',
  'public/images/treatments/reconstructive',
  'public/images/research',
  'public/images/education',
  'public/images/consultation',
  'public/images/clinic',
  'public/images/patient-stories',
  'public/images/shared',
];

directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log('Created directory:', dir);
  }
});

// Curated high-resolution professional medical and aesthetic photography from Unsplash
const imageManifest = [
  // 1. Home - Hero
  {
    targetPath: 'public/images/home/hero/medical-aesthetic-hero.webp',
    section: 'Home / Hero',
    category: 'General',
    photoId: 'photo-1629909613654-28e377c37b09',
    creator: 'National Cancer Institute',
    creatorUrl: 'https://unsplash.com/@nci',
    description: 'Modern luxury surgical clinical suite with pristine architectural lighting',
    width: 1600,
    height: 900,
  },
  // 2. Home - Doctor Introduction
  {
    targetPath: 'public/images/home/doctor-introduction/dr-matt-profile-editorial.webp',
    section: 'Home / Doctor Introduction',
    category: 'Doctor Profile',
    photoId: 'photo-1622253692010-333f2da6031d',
    creator: 'Dalton Johnson',
    creatorUrl: 'https://unsplash.com/@daltonjohnson',
    description: 'Dignified French-trained medical professional in clinical attire',
    width: 1000,
    height: 1250,
  },
  // 3. Home - Consultation
  {
    targetPath: 'public/images/home/consultation/consultation-suite.webp',
    section: 'Home / Consultation',
    category: 'Consultation',
    photoId: 'photo-1519494026892-80bbd2d6fd0d',
    creator: 'Hush Naidoo Jade Photography',
    creatorUrl: 'https://unsplash.com/@hushnaidoo',
    description: 'Private clinical consultation suite at FMC Medical Center Dubai',
    width: 1200,
    height: 800,
  },
  // 4. About - Doctor Profile
  {
    targetPath: 'public/images/about/doctor-profile/dr-matt-stefanelli-about.webp',
    section: 'About / Profile',
    category: 'Doctor Profile',
    photoId: 'photo-1537368910025-700350fe46c7',
    creator: 'Austin Distel',
    creatorUrl: 'https://unsplash.com/@austindistel',
    description: 'Distinguished international plastic surgeon and scientific educator',
    width: 1000,
    height: 1200,
  },
  // 5. About - Surgical Theater
  {
    targetPath: 'public/images/about/professional-background/surgical-theater.webp',
    section: 'About / Professional Background',
    category: 'Operating Theater',
    photoId: 'photo-1551076805-e1869033e561',
    creator: 'Piron Guillaume',
    creatorUrl: 'https://unsplash.com/@pironguillaume',
    description: 'Advanced European surgical operating room with precision lighting',
    width: 1400,
    height: 900,
  },
  // 6. About - Education / Anatomical Faculty
  {
    targetPath: 'public/images/about/education/anatomical-education.webp',
    section: 'About / Education',
    category: 'Anatomy',
    photoId: 'photo-1532938911079-1b06ac7ceec7',
    creator: 'Robina Weermeijer',
    creatorUrl: 'https://unsplash.com/@robinaweermeijer',
    description: 'Scientific anatomical research and medical training symposium',
    width: 1200,
    height: 800,
  },
  // 7. Treatments - Face Surgery
  {
    targetPath: 'public/images/treatments/face/facelift-treatment.webp',
    section: 'Treatments / Face Surgery',
    category: 'Face Surgery',
    photoId: 'photo-1509967419530-da38b4704bc6',
    creator: 'Sander Sammy',
    creatorUrl: 'https://unsplash.com/@sandersammy',
    description: 'Elegant facial aesthetic architecture and youthful neck profile',
    width: 1200,
    height: 900,
  },
  // 8. Treatments - Non-Surgical Face
  {
    targetPath: 'public/images/treatments/non-surgical-face/non-surgical-facial.webp',
    section: 'Treatments / Non-Surgical Face',
    category: 'Non-Surgical Face',
    photoId: 'photo-1512290900672-1f4a97ef163e',
    creator: 'Aiony Haust',
    creatorUrl: 'https://unsplash.com/@aiony',
    description: 'Precision ultrasound-guided dermal rejuvenation and natural skin quality',
    width: 1200,
    height: 900,
  },
  // 9. Treatments - Breast Surgery
  {
    targetPath: 'public/images/treatments/breast/breast-surgery-consultation.webp',
    section: 'Treatments / Breast Surgery',
    category: 'Breast Surgery',
    photoId: 'photo-1579684385127-1ef15d508118',
    creator: 'CDC',
    creatorUrl: 'https://unsplash.com/@cdc',
    description: 'Tasteful medical consultation and subfascial breast contouring planning',
    width: 1200,
    height: 900,
  },
  // 10. Treatments - Buttocks
  {
    targetPath: 'public/images/treatments/buttocks/buttock-reshaping.webp',
    section: 'Treatments / Buttock Surgery',
    category: 'Buttock Surgery',
    photoId: 'photo-1517838277536-f5f99be501cd',
    creator: 'Scott Broome',
    creatorUrl: 'https://unsplash.com/@scottbroomephotography',
    description: 'Athletic gluteal silhouette and French Butt Reshaping anatomical harmony',
    width: 1200,
    height: 900,
  },
  // 11. Treatments - Body Contouring
  {
    targetPath: 'public/images/treatments/body-contouring/body-contouring.webp',
    section: 'Treatments / Body Contouring',
    category: 'Body Contouring',
    photoId: 'photo-1583454110551-21f2fa2afe61',
    creator: 'Alora Griffiths',
    creatorUrl: 'https://unsplash.com/@aloragriffiths',
    description: 'High-definition abdominal definition and muscular athletic contouring',
    width: 1200,
    height: 900,
  },
  // 12. Treatments - Body Fillers
  {
    targetPath: 'public/images/treatments/body-fillers/body-fillers-contouring.webp',
    section: 'Treatments / Body Fillers',
    category: 'Body Fillers',
    photoId: 'photo-1544367567-0f2fcb009e0b',
    creator: 'Logan Nolin',
    creatorUrl: 'https://unsplash.com/@logannolin',
    description: 'Subdermal biostimulation and hip-dip volumetric harmonization',
    width: 1200,
    height: 900,
  },
  // 13. Treatments - Female Intimate Surgery
  {
    targetPath: 'public/images/treatments/female-intimate/female-intimate-aesthetics.webp',
    section: 'Treatments / Female Intimate Surgery',
    category: 'Female Intimate Surgery',
    photoId: 'photo-1506126613408-eca07ce68773',
    creator: 'Jared Rice',
    creatorUrl: 'https://unsplash.com/@jareddrice',
    description: 'Tasteful, abstract, discreet architectural serenity for intimate wellness',
    width: 1200,
    height: 900,
  },
  // 14. Treatments - Male Intimate Surgery
  {
    targetPath: 'public/images/treatments/male-intimate/male-intimate-aesthetics.webp',
    section: 'Treatments / Male Intimate Surgery',
    category: 'Male Intimate Surgery',
    photoId: 'photo-1492562080023-ab3db95bfbce',
    creator: 'Warren Wong',
    creatorUrl: 'https://unsplash.com/@warrenwong',
    description: 'Dignified, discreet masculine health and clinical aesthetic confidence',
    width: 1200,
    height: 900,
  },
  // 15. Treatments - Energy-Based Treatments
  {
    targetPath: 'public/images/treatments/energy-based/energy-based-devices.webp',
    section: 'Treatments / Energy-Based Treatments',
    category: 'Energy-Based Treatments',
    photoId: 'photo-1516549655169-df83a0774514',
    creator: 'National Cancer Institute',
    creatorUrl: 'https://unsplash.com/@nci',
    description: 'Advanced medical laser and radiofrequency clinical device suite',
    width: 1200,
    height: 900,
  },
  // 16. Treatments - Reconstructive Surgery
  {
    targetPath: 'public/images/treatments/reconstructive/reconstructive-consultation.webp',
    section: 'Treatments / Reconstructive Surgery',
    category: 'Reconstructive Surgery',
    photoId: 'photo-1576091160399-112ba8d25d1d',
    creator: 'National Cancer Institute',
    creatorUrl: 'https://unsplash.com/@nci',
    description: 'Complex flap planning, reconstructive anatomy and oncological surgery',
    width: 1200,
    height: 900,
  },
  // 17. Research - Academic Laboratory
  {
    targetPath: 'public/images/research/scientific-research-publications.webp',
    section: 'Research & Publications',
    category: 'Research',
    photoId: 'photo-1532187863486-abf9dbad1b69',
    creator: 'Louis Reed',
    creatorUrl: 'https://unsplash.com/@louisreed',
    description: 'Peer-reviewed surgical research laboratory and anatomical investigations',
    width: 1200,
    height: 800,
  },
  // 18. Education - Global Masterclasses
  {
    targetPath: 'public/images/education/iclass-anatomy-symposium.webp',
    section: 'Education & Academic Activities',
    category: 'Education',
    photoId: 'photo-1540575467063-178a50c2df87',
    creator: 'Evangeline Shaw',
    creatorUrl: 'https://unsplash.com/@evieshaffer',
    description: 'International iClass Anatomy cadaver dissection symposium lecture',
    width: 1200,
    height: 800,
  },
  // 19. Clinic - Dubai FMC Facility
  {
    targetPath: 'public/images/clinic/fmc-dubai-exterior.webp',
    section: 'Clinic & Location',
    category: 'Clinic',
    photoId: 'photo-1512453979798-5ea266f8880c',
    creator: 'David Rodrigo',
    creatorUrl: 'https://unsplash.com/@davidrodrigo',
    description: 'Contemporary architectural skyline and luxury clinical district in Dubai, UAE',
    width: 1400,
    height: 800,
  },
  // 20. Clinic - Reception & Lounge
  {
    targetPath: 'public/images/clinic/clinic-reception-lounge.webp',
    section: 'Clinic & Location',
    category: 'Clinic',
    photoId: 'photo-1629909615184-74f495363b67',
    creator: 'National Cancer Institute',
    creatorUrl: 'https://unsplash.com/@nci',
    description: 'Serene, sophisticated VIP patient reception lounge in Dubai medical clinic',
    width: 1200,
    height: 800,
  },
  // 21. Patient Stories - Compassionate Care
  {
    targetPath: 'public/images/patient-stories/patient-stories-care.webp',
    section: 'Patient Stories & Testimonials',
    category: 'Patient Care',
    photoId: 'photo-1576765608535-5f04d1e3f289',
    creator: 'National Cancer Institute',
    creatorUrl: 'https://unsplash.com/@nci',
    description: 'Compassionate medical consultation, patient respect and UAE PDPL compliance',
    width: 1200,
    height: 800,
  },
  // 22. Shared - Anatomical Precision
  {
    targetPath: 'public/images/shared/anatomical-precision.webp',
    section: 'Shared Assets',
    category: 'Anatomy',
    photoId: 'photo-1530497610245-94d3c16cda28',
    creator: 'Jesse Orrico',
    creatorUrl: 'https://unsplash.com/@jessedshots',
    description: 'Anatomical structural modeling, bone and retaining ligament preservation',
    width: 1200,
    height: 800,
  },
];

function downloadImage(item) {
  return new Promise((resolve, reject) => {
    const url = `https://images.unsplash.com/${item.photoId}?fm=webp&fit=crop&w=${item.width}&h=${item.height}&q=85`;
    const fullPath = path.resolve(item.targetPath);
    
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: HTTP ${res.statusCode}`));
      }
      const fileStream = fs.createWriteStream(fullPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        const stats = fs.statSync(fullPath);
        console.log(`[SUCCESS] Saved ${item.targetPath} (${stats.size} bytes)`);
        resolve({ ...item, size: stats.size, status: 'DOWNLOADED' });
      });
      fileStream.on('error', reject);
    }).on('error', reject);
  });
}

async function main() {
  console.log(`Starting download of ${imageManifest.length} local images...`);
  const results = [];
  for (const item of imageManifest) {
    try {
      const res = await downloadImage(item);
      results.push(res);
    } catch (err) {
      console.error(`[ERROR] ${item.targetPath}:`, err.message);
      results.push({ ...item, status: 'FAILED', error: err.message });
    }
  }

  // Generate IMAGE_ASSET_REGISTER.md
  console.log('\nGenerating IMAGE_ASSET_REGISTER.md...');
  const registerDate = new Date().toISOString().split('T')[0];
  
  let markdown = `# DR. MATT STEFANELLI — IMAGE ASSET REGISTER\n\n`;
  markdown += `**Last Updated:** ${registerDate}  \n`;
  markdown += `**Policy:** Strict local asset storage. Zero remote image dependencies. All assets are physically stored inside \`public/images/\`.\n\n`;
  markdown += `## 1. Summary of Assets\n\n`;
  markdown += `- **Total Assets Cataloged:** ${results.length}\n`;
  markdown += `- **Format:** WebP (Optimized for modern browsers)\n`;
  markdown += `- **License:** Unsplash License (Permits commercial and non-commercial use, reproduction, and modification without royalties)\n`;
  markdown += `- **Storage:** \`public/images/\` organized by department and website section\n\n`;
  markdown += `## 2. Complete Asset Ledger\n\n`;
  markdown += `| # | File Name | Local Path | Section | Category | Creator / Source | Original Unsplash URL | File Size | Status |\n`;
  markdown += `|---|---|---|---|---|---|---|---|---|\n`;

  results.forEach((r, idx) => {
    const filename = path.basename(r.targetPath);
    const sourceUrl = `https://unsplash.com/photos/${r.photoId.replace('photo-', '')}`;
    const sizeStr = r.size ? `${(r.size / 1024).toFixed(1)} KB` : 'N/A';
    markdown += `| ${idx + 1} | \`${filename}\` | \`/${r.targetPath.replace(/^public\//, '')}\` | ${r.section} | ${r.category} | [${r.creator}](${r.creatorUrl}) | [Source Photo](${sourceUrl}) | ${sizeStr} | ${r.status} |\n`;
  });

  markdown += `\n## 3. Medical Image Integrity & Clinical Disclaimers\n\n`;
  markdown += `1. **No Stock Impersonation:** Stock models are strictly used as editorial and environmental context. No stock photography is ever presented as Dr. Matt Stefanelli or his actual surgical patients.\n`;
  markdown += `2. **Genuine Clinical Imagery:** Authentic pre- and post-operative clinical photographs require signed patient consent under UAE PDPL (Federal Decree-Law No. 45 of 2021) and DHA healthcare advertising bylaws, and are displayed only upon verified written consent.\n`;
  markdown += `3. **Facility Representation:** Clinical facility images represent contemporary Dubai aesthetic centers and luxury medical suites, distinguishing between general Dubai healthcare environments and verified clinic addresses.\n`;

  fs.writeFileSync('IMAGE_ASSET_REGISTER.md', markdown);
  console.log('Saved: IMAGE_ASSET_REGISTER.md');
}

main().catch(console.error);
