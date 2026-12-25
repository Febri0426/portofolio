// ==================== THEME TOGGLE ====================
function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const icon = document.getElementById('themeIcon');
  if (document.body.classList.contains('light-mode')) {
    icon.classList.remove('fa-sun'); icon.classList.add('fa-moon');
    localStorage.setItem('theme', 'light');
  } else {
    icon.classList.remove('fa-moon'); icon.classList.add('fa-sun');
    localStorage.setItem('theme', 'dark');
  }
}

window.addEventListener('load', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    document.getElementById('themeIcon').classList.remove('fa-sun');
    document.getElementById('themeIcon').classList.add('fa-moon');
  }
});

// ==================== MOBILE MENU ====================
function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  const mobileToggle = document.getElementById('mobileToggle');
  navMenu.classList.toggle('active');
  mobileToggle.classList.toggle('active');
  document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navMenu').classList.remove('active');
    document.getElementById('mobileToggle').classList.remove('active');
    document.body.style.overflow = 'auto';
  });
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
  });
});

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
}

// ==================== NAVBAR SCROLL & ACTIVE NAV ====================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 200) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) link.classList.add('active');
  });
}

// ==================== INTERSECTION OBSERVER (reusable) ====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

function observeElements() {
  document.querySelectorAll('.section, .skill-item, .project-card, .experience-card, .certificate-card').forEach(el => {
    if (!el.dataset.observed) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'all 0.6s ease';
      observer.observe(el);
      el.dataset.observed = 'true';
    }
  });
}

// ==================== KEYBOARD HANDLER ====================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const certModal = document.getElementById('certificateModal');
    if (certModal && certModal.classList.contains('active')) closeCertificateModal();
    const projModal = document.getElementById('projectModal');
    if (projModal && projModal.classList.contains('active')) closeProjectModal();
    if (document.getElementById('navMenu').classList.contains('active')) toggleMobileMenu();
  }
});

// ==================== TOUCH EVENTS ====================
let touchStartY = 0, touchEndY = 0;
document.addEventListener('touchstart', e => { touchStartY = e.changedTouches[0].screenY; }, {passive: true});
document.addEventListener('touchend', e => {
  touchEndY = e.changedTouches[0].screenY;
  if (touchStartY - touchEndY < -100 && document.getElementById('navMenu').classList.contains('active')) toggleMobileMenu();
}, {passive: true});

// ==================== RIPPLE EFFECT ====================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `position:absolute;width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;border-radius:50%;background:rgba(255,255,255,0.6);transform:scale(0);animation:ripple 0.6s ease-out;pointer-events:none;`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const style = document.createElement('style');
style.textContent = `.btn{position:relative;overflow:hidden;} .ripple{animation:ripple 0.6s ease-out;} @keyframes ripple{to{transform:scale(4);opacity:0;}}`;
document.head.appendChild(style);

// ==================== PROJECTS DATA ====================
const projectsData = [
  {
    id: 1,
    name: "Laundry Family App",
    subtitle: "(Family Book)",
    category: "uiux",
    role: "UI/UX Designer",
    context: "PBL Smt 1",
    icon: "fa-tshirt",
    shortDesc: "Merancang antarmuka dan pengalaman pengguna untuk aplikasi Laundry Family.",
    tags: ["Canva", "UI Design"],
    overview: "Laundry Family (Family Book) adalah aplikasi digital yang dirancang untuk memudahkan pengguna dalam mengelola layanan laundry. Proyek ini merupakan bagian dari Project Based Learning (PBL) pada semester 1.",
    responsibilities: [
      "Melakukan riset pengguna untuk memahami kebutuhan target audience",
      "Merancang visual interface & mockup menggunakan Canva",
      "Menyusun prototype interaktif untuk presentasi & testing",
      "Melakukan usability testing dan iterasi desain"
    ],
    technologies: ["Canva", "UI Design", "Prototyping", "User Research"],
    links: {
      showcase: "https://pameran-jti.polije.ac.id/pameran/product/106/famly-book"
    }
  },
  {
    id: 2,
    name: "E-Konter App",
    category: "uiux",
    role: "UI/UX Designer",
    context: "PBL Smt 2",
    icon: "fa-store",
    shortDesc: "Merancang antarmuka, wireframe, dan riset pengguna untuk aplikasi E-Konter.",
    tags: ["Figma", "Wireframing", "User Research"],
    overview: "E-Konter adalah solusi digital untuk manajemen konter pulsa dan pembayaran. Dirancang untuk memudahkan pengguna dalam mencatat laporan pemasukan dan pengeluaran.",
    responsibilities: [
      "Analisis kebutuhan bisnis dan user",
      "Desain interface yang clean dan profesional",
      "Pembuatan design system untuk konsistensi",
      "Prototyping fitur-fitur utama",
      "Kolaborasi dengan developer untuk implementasi"
    ],
    technologies: ["Figma", "Wireframing", "User Research", "Design System"],
    links: {
      showcase: "https://pameran-jti.polije.ac.id/product/239/e-konter"
    }
  },
  {
    id: 3,
    name: "SI-KUNIR App",
    category: "qa",
    role: "Tester",
    context: "PBL Smt 3",
    icon: "fa-vial",
    shortDesc: "Melakukan pengujian fitur, identifikasi bug, dan memastikan kualitas performa aplikasi.",
    tags: ["Testing", "QA", "Bug Tracking"],
    overview: "SI-KUNIR adalah aplikasi sistem informasi yang memerlukan pengujian menyeluruh untuk memastikan kualitas dan kinerja yang optimal sebelum dirilis.",
    responsibilities: [
      "Membuat test plan dan test case",
      "Melakukan functional testing",
      "Menemukan dan mendokumentasikan bug",
      "Melakukan regression testing",
      "Bekerjasama dengan developer untuk perbaikan bug",
      "Melakukan User Acceptance Testing (UAT)"
    ],
    technologies: ["Manual Testing", "Bug Tracking", "Test Cases", "QA"],
    links: {}
  },
  {
    id: 4,
    name: "posCare",
    category: "uiux",
    role: "UI/UX Designer",
    context: "PBL Smt 3-4",
    icon: "fa-heartbeat",
    shortDesc: "Pengembangan awal aplikasi layanan kesehatan posCare pada semester 3-4.",
    tags: ["Figma", "UI/UX", "System Flow"],
    overview: "posCare adalah aplikasi posyandu yang dirancang untuk memudahkan kader dalam mencatat data balita dan lansia, serta memudahkan orang tua dalam memantau perkembangan balita. Proyek ini merupakan pengembangan awal pada semester 3-4 yang kemudian berlanjut ke implementasi pengabdian masyarakat (SIP) pada semester 5.",
    responsibilities: [
      "Riset tentang kebutuhan aplikasi posyandu",
      "Desain user interface yang calming dan trustworthy",
      "Pembuatan user journey untuk berbagai skenario",
      "Desain fitur booking dan pencatatan data",
      "Testing dan validasi desain"
    ],
    technologies: ["Figma", "Mobile Design", "Healthcare UI", "Prototyping"],
    links: {
      showcase: "https://pameran-jti.polije.ac.id/pameran/product/428/pos-care",
      showcase2: "https://pameran-jti.polije.ac.id/product/591/poscare-posyandu-desa-bagor-wetan",
      website: "https://poscare.pbltifnganjuk.com/"
    }
  },
  {
    id: 5,
    name: "SIP — Sistem Informasi Posyandu",
    subtitle: "(posCare Lanjutan)",
    category: "uiux",
    role: "UI/UX Designer & Developer",
    context: "Pengabdian Masyarakat Smt 5",
    icon: "fa-hands-helping",
    shortDesc: "Pengembangan lanjutan posCare untuk kegiatan pengabdian masyarakat bersama dosen.",
    tags: ["Web System", "Posyandu", "Community Service"],
    overview: "SIP (Sistem Informasi Posyandu) adalah pengembangan lanjutan dari posCare yang diimplementasikan dalam kegiatan pengabdian masyarakat bersama dosen. Sistem ini digunakan untuk layanan Posyandu, termasuk Posyandu Desa Bagor Wetan, dengan fitur yang lebih lengkap dan siap pakai di lapangan. Proyek ini telah mendapatkan Sertifikat Rekognisi P3M dan Surat Pencatatan Ciptaan HKI dari Kementerian Hukum RI.",
    responsibilities: [
      "Pengembangan fitur berbasis kebutuhan lapangan",
      "Implementasi sistem informasi posyandu",
      "Kolaborasi dengan dosen dan masyarakat",
      "Testing dan deployment sistem",
      "Dokumentasi dan pelatihan pengguna"
    ],
    technologies: ["Web Development", "UI/UX Design", "Database", "Community Service"],
    links: {
      website: "https://sippolije.project2025.id/"
    }
  },
  {
    id: 6,
    name: "Agri-Defender: Smart Farming",
    category: "game",
    role: "UI Developer",
    context: "Team Project",
    icon: "fa-gamepad",
    shortDesc: "Game edukasi puzzle bertema smart farming dengan UI Menu dan SplashScreen.",
    tags: ["Godot 4", "GDScript", "UI Design", "Splash Screen"],
    overview: "Agri-Defender adalah game edukasi puzzle bertema smart farming yang dibangun dengan Godot Engine. Dalam proyek ini, saya bertanggung jawab pada pengembangan UI Menu dan SplashScreen, termasuk sistem navigasi antar scene dan integrasi dengan GDScript.",
    responsibilities: [
      "Merancang dan mengimplementasikan UI Menu utama game",
      "Membuat SplashScreen dengan animasi transisi",
      "Mengembangkan sistem navigasi antar scene (menu → game → pause)",
      "Mengintegrasikan UI dengan GDScript dan Godot Engine"
    ],
    technologies: ["Godot 4", "GDScript", "UI Development", "Scene Management"],
    links: {
      github: "https://github.com/elsa127/agri-defender-game"
    }
  },
  {
    id: 7,
    name: "Rise",
    category: "game",
    role: "Audio Designer",
    context: "Team Project",
    icon: "fa-rocket",
    shortDesc: "Game 2D vertical platformer dengan music dan soundtrack yang mendukung pengalaman bermain.",
    tags: ["Godot", "GDScript", "Audio Design"],
    overview: "RISE! adalah game 2D vertical platformer tentang Nara, petualang muda yang mencari berlian di kastil kuno. Saat sistem pertahanan kastil aktif, Nara harus terus naik, menghindari rintangan, dan mencapai puncak untuk melarikan diri. Dalam proyek ini, saya bertanggung jawab pada implementasi music dan audio system.",
    responsibilities: [
      "Menambahkan music dan soundtrack ke dalam game",
      "Integrasi audio dengan sistem scene di Godot",
      "Mengatur volume dan timing music untuk setiap level"
    ],
    technologies: ["Godot Engine", "GDScript", "Audio Design", "Music Integration"],
    links: {
      github: "https://github.com/elsa127/rise"
    }
  }
];

// ==================== RENDER PROJECTS ====================
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  projectsData.forEach((project, index) => {
    if (filter !== 'all' && project.category !== filter) return;

    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.category = project.category;

    card.innerHTML = `
      <div class="project-icon"><i class="fas ${project.icon}"></i></div>
      <h3 class="project-name">${project.name}${project.subtitle ? `<small>${project.subtitle}</small>` : ''}</h3>
      <div class="project-badges">
        <span class="badge badge-role">${project.role}</span>
        <span class="badge badge-context">${project.context}</span>
      </div>
      <p class="project-desc">${project.shortDesc}</p>
      <div class="project-tags">
        ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <button class="btn-view" onclick="openProjectDetail(${index})">
        View Details <i class="fas fa-arrow-right"></i>
      </button>
    `;

    grid.appendChild(card);
  });

  observeElements();
}

// ==================== OPEN PROJECT DETAIL MODAL ====================
function openProjectDetail(index) {
  const project = projectsData[index];
  const modal = document.getElementById('projectModal');

  document.getElementById('modalIcon').innerHTML = `<i class="fas ${project.icon}"></i>`;
  document.getElementById('projectTitle').innerHTML =
    project.name + (project.subtitle ? `<small>${project.subtitle}</small>` : '');
  document.getElementById('modalRole').textContent = project.role;
  document.getElementById('modalContext').textContent = project.context;
  document.getElementById('projectOverview').textContent = project.overview;
  document.getElementById('projectResponsibilities').innerHTML =
    project.responsibilities.map(r => `<li>${r}</li>`).join('');
  document.getElementById('projectTech').innerHTML =
    project.technologies.map(t => `<span class="tag">${t}</span>`).join('');

  const linksContainer = document.getElementById('projectLinks');
  const linksSection = document.getElementById('projectLinksSection');
  linksContainer.innerHTML = '';

  if (project.links.showcase) {
    linksContainer.innerHTML += `<a href="${project.links.showcase}" target="_blank" rel="noopener noreferrer" class="btn-showcase"><i class="fas fa-external-link-alt"></i> Exhibition Showcase smt 3 ↗</a>`;
  }
  if (project.links.showcase2) {
    linksContainer.innerHTML += `<a href="${project.links.showcase2}" target="_blank" rel="noopener noreferrer" class="btn-showcase btn-showcase-alt"><i class="fas fa-external-link-alt"></i> Exhibition Showcase smt 4 ↗</a>`;
  }
  if (project.links.website) {
    linksContainer.innerHTML += `<a href="${project.links.website}" target="_blank" rel="noopener noreferrer" class="btn-website"><i class="fas fa-globe"></i> Visit Website ↗</a>`;
  }
  if (project.links.github) {
    linksContainer.innerHTML += `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn-github-link"><i class="fab fa-github"></i> View on GitHub ↗</a>`;
  }

  linksSection.style.display = Object.keys(project.links).length > 0 ? 'block' : 'none';
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal(event) {
  if (!event || event.target.id === 'projectModal' || event.target.classList.contains('modal-close')) {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// ==================== CERTIFICATES DATA ====================
// ⚠️ PENTING: Sesuaikan "file" dengan nama file asli di folder project kamu!
// - type: "image"  = 1 file gambar (.jpg/.png)
// - type: "images" = beberapa file gambar (multi-halaman JPG)
// - type: "pdf"    = 1 file PDF multi-halaman (otomatis render semua halaman)
const certificatesData = [
  { id: "uiux-fundamental", title: "UI/UX Design Fundamental", issuer: "Dicoding Indonesia", file: "sertifikat1.jpg", type: "image" },
  { id: "design-system", title: "Design System in UI Design", issuer: "Dicoding Indonesia", file: "sertifikat2.jpg", type: "image" },
  { id: "wireframing", title: "Wireframing in UI/UX Design", issuer: "Dicoding Indonesia", file: "sertifikat3.jpg", type: "image" },
  { id: "dev-lifecycle", title: "Development Lifecycle to Coding Basic", issuer: "Dicoding Indonesia", file: "sertifikat4.jpg", type: "image" },
  { id: "flutter-api", title: "Clean State & Clean Code: Flutter API Consumption", issuer: "Dicoding Indonesia", file: "sertifikat5.jpg", type: "image" },
  { id: "flutter-webinar", title: "Flutter General Lecture Webinar", issuer: "Dicoding Indonesia", file: "sertifikat6.jpg", type: "image" },
  { id: "uiux-bootcamp", title: "1st Place UI/UX Bootcamp: Interactive Thinking", issuer: "Bootcamp", file: "sertifikat7.jpg", type: "image" },
  { id: "uiux-study-club", title: "UI/UX Study Club Participant", issuer: "Study Club", file: "sertifikat8.jpg", type: "image" },
  { id: "qa-online", title: "Quality Assurance: Testing Before Launch", issuer: "Online Event", file: "sertifikat9.jpg", type: "image" },
  { id: "ngfw-sme", title: "Stop Ancaman Siber Sebelum Terjadi: Solusi NGFW untuk SME", issuer: "Webinar", file: "sertifikat10.jpg", type: "image" },
  { id: "ept", title: "Certificate English Proficiency Test (EPT)", issuer: "Politeknik Negeri Jember", file: "sertifikat11.jpg", type: "image" },
  { id: "nganjukdev", title: "Peserta Kegiatan Grand Launching NganjukDev", issuer: "NganjukDev", file: "sertifikat12.jpg", type: "image" },
  { id: "esp32-wokwi", title: "Pelatihan ESP32 Berbasis Wokwi", issuer: "Circuicraft", file: "sertifikat13.jpg", type: "image" },
  { id: "arduino-wokwi", title: "Belajar Arduino & Wokwi dari Nol Sampai Bisa", issuer: "Circuicraft", file: "sertifikat14.jpg", type: "image" },
  { id: "belajar-dasar-ai", title: "Belajar Dasar AI", issuer: "Dicoding Indonesia", files: ["sertifikat15h1.jpg", "sertifikat15h2.jpg"], type: "images" },
  { id: "python-dicoding", title: "Memulai Pemrograman dengan Python", issuer: "Dicoding Indonesia", file: "sertifikat16.pdf", type: "pdf" },
  { id: "hmj-ti", title: "Sertifikat HMJ TI 2024-2025", issuer: "HMJ TI Politeknik Negeri Jember", file: "sertifikat17.jpg", type: "image" },
  { id: "panitia-pra-pkkmb", title: "Sertifikat Panitia Pra PKKMB 2025", issuer: "BEM Politeknik Negeri Jember", file: "sertifikat18.jpg", type: "image" },
  { id: "juara-1-kategori-aplikasi", title: "Sertifikat Juara Pertama Kategori Aplikasi", issuer: "Politeknik Negeri Jember PSDKU Kab. Nganjuk", file: "sertifikat19.jpg", type: "image" },
  { id: "rekognisi-p3m", title: "Sertifikat Rekognisi P3M", issuer: "Politeknik Negeri Jember (Unit P3M)", file: "sertifikat20.pdf", type: "pdf" },
  { id: "hki-sip", title: "Surat Pencatatan Ciptaan (HKI)", issuer: "Kementerian Hukum RI (DJKI)", file: "sertifikat21.pdf", type: "pdf" }
];

// ==================== RENDER CERTIFICATES ====================
function renderCertificates() {
  const grid = document.getElementById('certificatesGrid');
  if (!grid) return;
  grid.innerHTML = '';

  certificatesData.forEach(cert => {
    const card = document.createElement('div');
    card.className = 'certificate-card';

    let thumbnail;
    if (cert.type === 'images') {
      thumbnail = cert.files[0];
    } else if (cert.type === 'pdf') {
      thumbnail = cert.thumbnail || 'assets/certificates/pdf-placeholder.png';
    } else {
      thumbnail = cert.file;
    }

    let pageBadge = '';
    if (cert.type === 'images' && cert.files.length > 1) {
      pageBadge = `<span class="cert-page-badge">${cert.files.length} Pages</span>`;
    } else if (cert.type === 'pdf') {
      pageBadge = `<span class="cert-page-badge">PDF</span>`;
    }

    card.innerHTML = `
      ${pageBadge}
      <img src="${thumbnail}" alt="${cert.title}" 
           onclick="openCertificateModal('${cert.id}')"
           onerror="this.src='assets/certificates/pdf-placeholder.png'">
      <p>${cert.title}</p>
    `;

    grid.appendChild(card);
  });

  observeElements();
}

// ==================== OPEN CERTIFICATE MODAL ====================
async function openCertificateModal(certId) {
  const cert = certificatesData.find(c => c.id === certId);
  if (!cert) return;

  const modal = document.getElementById('certificateModal');
  const body = document.getElementById('certificateModalBody');
  const titleEl = document.getElementById('certModalTitle');
  const issuerEl = document.getElementById('certModalIssuer');
  const openBtn = document.getElementById('certOpenOriginal');

  titleEl.textContent = cert.title;
  issuerEl.textContent = cert.issuer;

  if (cert.type === 'images') {
    openBtn.href = cert.files[0];
  } else {
    openBtn.href = cert.file;
  }

  body.innerHTML = `
    <div class="cert-loading">
      <div class="spinner"></div>
      <p>Memuat sertifikat...</p>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  try {
    if (cert.type === 'pdf') {
      await renderPdfToModal(cert.file, body);
    } else if (cert.type === 'images') {
      renderMultipleImagesToModal(cert.files, body);
    } else {
      renderSingleImageToModal(cert.file, body);
    }
  } catch (error) {
    console.error('Error loading certificate:', error);
    body.innerHTML = `
      <div class="cert-error">
        <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 1rem;"></i>
        <p>Gagal memuat sertifikat. Silakan buka file asli.</p>
      </div>
    `;
  }
}

// ==================== RENDER PDF ====================
async function renderPdfToModal(pdfPath, container) {
  const loadingTask = pdfjsLib.getDocument(pdfPath);
  const pdf = await loadingTask.promise;
  const numPages = pdf.numPages;
  container.innerHTML = '';

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.5 });
    const pageContainer = document.createElement('div');
    pageContainer.className = 'pdf-page-container';

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    await page.render({ canvasContext: context, viewport }).promise;

    const label = document.createElement('span');
    label.className = 'pdf-page-label';
    label.textContent = `Halaman ${pageNum} / ${numPages}`;

    pageContainer.appendChild(canvas);
    pageContainer.appendChild(label);
    container.appendChild(pageContainer);
  }
}

// ==================== RENDER MULTIPLE IMAGES ====================
function renderMultipleImagesToModal(files, container) {
  container.innerHTML = '';
  files.forEach((src, index) => {
    const imgContainer = document.createElement('div');
    imgContainer.className = 'pdf-page-container';

    const img = document.createElement('img');
    img.src = src;
    img.alt = `Halaman ${index + 1}`;

    const label = document.createElement('span');
    label.className = 'pdf-page-label';
    label.textContent = `Halaman ${index + 1} / ${files.length}`;

    imgContainer.appendChild(img);
    imgContainer.appendChild(label);
    container.appendChild(imgContainer);
  });
}

// ==================== RENDER SINGLE IMAGE ====================
function renderSingleImageToModal(src, container) {
  container.innerHTML = '';
  const imgContainer = document.createElement('div');
  imgContainer.className = 'cert-image-container';
  const img = document.createElement('img');
  img.src = src;
  img.alt = 'Certificate';
  imgContainer.appendChild(img);
  container.appendChild(imgContainer);
}

// ==================== CLOSE CERTIFICATE MODAL ====================
function closeCertificateModal(event) {
  if (!event || event.target.id === 'certificateModal' || event.target.classList.contains('modal-close')) {
    document.getElementById('certificateModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(() => {
      document.getElementById('certificateModalBody').innerHTML = '';
    }, 300);
  }
}

// ==================== MOUSE GLOW EFFECT ====================
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.skill-item, .project-card, .experience-card, .certificate-card');
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (e.clientX >= rect.left && e.clientX <= rect.right && 
        e.clientY >= rect.top && e.clientY <= rect.bottom) {
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    }
  });
});

// ==================== SCROLL PROGRESS ====================
window.addEventListener('scroll', () => {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  document.documentElement.style.setProperty('--scroll-progress', `${scrolled}%`);
});

// ==================== STAR BACKGROUND ====================
function createStars() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const starsContainer = document.createElement('div');
  starsContainer.className = 'stars-container';
  const numberOfStars = 100;

  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const sizeClass = ['star-small', 'star-medium', 'star-large'][Math.floor(Math.random() * 3)];
    star.classList.add(sizeClass);
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${2 + Math.random() * 3}s`);
    star.style.setProperty('--opacity', `${0.3 + Math.random() * 0.7}`);
    star.style.animationDelay = `${Math.random() * 3}s`;
    starsContainer.appendChild(star);
  }

  for (let i = 0; i < 3; i++) {
    const shootingStar = document.createElement('div');
    shootingStar.className = 'shooting-star';
    shootingStar.style.top = `${Math.random() * 50}%`;
    shootingStar.style.left = `${Math.random() * 50}%`;
    shootingStar.style.animationDelay = `${5 + Math.random() * 10}s`;
    starsContainer.appendChild(shootingStar);
  }

  for (let i = 0; i < 5; i++) {
    const line = document.createElement('div');
    line.className = 'constellation-line';
    line.style.width = `${100 + Math.random() * 200}px`;
    line.style.left = `${Math.random() * 80}%`;
    line.style.top = `${Math.random() * 80}%`;
    line.style.transform = `rotate(${Math.random() * 360}deg)`;
    line.style.animationDelay = `${Math.random() * 4}s`;
    starsContainer.appendChild(line);
  }

  hero.appendChild(starsContainer);
}

window.addEventListener('load', createStars);

document.addEventListener('mousemove', (e) => {
  const stars = document.querySelectorAll('.star');
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;
  stars.forEach((star, index) => {
    const speed = (index % 3 + 1) * 0.5;
    const x = (mouseX - 0.5) * speed;
    const y = (mouseY - 0.5) * speed;
    star.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// ==================== SKILL ITEM HOVER ====================
document.querySelectorAll('.skill-item').forEach(item => {
  item.addEventListener('mouseenter', () => { if(window.innerWidth > 768) item.style.transform = 'translateY(-10px) scale(1.05)'; });
  item.addEventListener('mouseleave', () => { if(window.innerWidth > 768) item.style.transform = 'translateY(0) scale(1)'; });
});

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderCertificates();
  observeElements();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });
});