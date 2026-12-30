// ==========================================================================
// FAQIHNA FIDDIN ALFARIZI — MINIMALIST BENTO INTERACTIVITY & EN/ID I18N
// Zero-submit instant controls + auto-persisted preferences
// ==========================================================================

const i18nDict = {
    en: {
        'nav.overview': 'Overview',
        'nav.exp': 'Experience & Runbooks',
        'nav.projects': 'Cloud Projects',
        'nav.stack': 'Tech Stack & Certs',
        'nav.cv': 'Printable CV / PDF',
        'nav.cmd': 'Quick Search',

        'cmd.placeholder': 'Search sections, runbooks, or actions (e.g. k8s, cv, email)...',
        'cmd.quick': 'QUICK ACTIONS',
        'cmd.email': 'Copy Email: faqihnafiddin12@gmail.com',
        'cmd.cv': 'Open Printable / ATS Resume (CV)',
        'cmd.lang': 'Switch Language (English / Bahasa Indonesia)',
        'cmd.nav': 'JUMP TO SECTION',
        'cmd.nav.overview': 'Overview & Bento Summary',
        'cmd.nav.exp': 'Experience & Incident Runbooks',
        'cmd.nav.projects': 'Cloud Blueprints & Projects',
        'cmd.nav.stack': 'Technical Stack & Credentials',

        'hero.hi': 'Hi, I’m',
        'hero.ima': 'I’m a',
        'hero.role': 'DevOps Engineer',
        'hero.at': 'at',
        'hero.open': 'Open to work',
        'hero.cta': 'Book a call',
        'hero.subcopy': 'Feel free to explore my portfolio and reach out<br>—I’d love to connect!',

        'card.exp.pill': 'My Experience',
        'tl.1.meta': '2026 – Present · On-site · Full time',
        'tl.2.meta': 'Jul – Sep 2026 · Jakarta · Bootcamp',
        'tl.3.meta': 'Jun – Jul 2026 · Jakarta · Training',

        'card.cloud.pill': 'Multi-Cloud Stack',
        'card.read.pill': 'What I’m reading',
        'card.map.pill': 'Map',
        'card.work.pill': 'How I work',

        'exp.eyebrow': 'Production Experience',
        'exp.title': 'PT Link Net Tbk — DevOps Engineer',
        'exp.tab.impacts': 'Key Impacts',
        'exp.tab.runbooks': 'Incident Runbooks',
        'exp.i1.title': 'Rapid Pod Troubleshooting',
        'exp.i1.desc': 'Resolved live pod and container errors in production, including <code>ImagePullBackOff</code> and <code>CrashLoopBackOff</code> incidents.',
        'exp.i2.title': 'Azure DevOps CI/CD',
        'exp.i2.desc': 'Maintained and optimized Azure DevOps pipelines for smooth, repeatable, and fully automated deployments.',
        'exp.i3.title': 'Zero-Trust Secrets',
        'exp.i3.desc': 'Secured credentials, certificates, and API keys via <strong>Azure Key Vault</strong> synced with Kubernetes <strong>External Secrets</strong>.',
        'exp.i4.title': 'Multi-Cloud HA Clusters',
        'exp.i4.desc': 'Ensured high availability and stability for production Kubernetes clusters across <strong>GKE</strong>, <strong>EKS</strong>, and <strong>TKE</strong>.',
        'exp.i5.title': 'Zero-Downtime Rollouts',
        'exp.i5.desc': 'Executed daily rolling updates, deployment validation, and controlled pod restarts with zero traffic interruption.',
        'exp.i6.title': 'Core K8s Governance',
        'exp.i6.desc': 'Managed production <strong>Deployments</strong>, <strong>Services</strong>, <strong>Ingress</strong>, <strong>ConfigMaps</strong>, and <strong>Secrets</strong>.',

        'rb1.title': 'Resolving ImagePullBackOff & CrashLoopBackOff',
        'rb1.s1': '<strong>Inspect:</strong> Run <code>kubectl describe pod</code> &amp; <code>kubectl logs --previous</code> to isolate exit codes or registry auth errors.',
        'rb1.s2': '<strong>Remediate:</strong> Verify image tag in Docker Hub/Registry, validate <code>imagePullSecrets</code> &amp; ConfigMap/Secret mounts.',
        'rb1.s3': '<strong>Rollout:</strong> Execute <code>kubectl rollout restart deployment</code> and confirm readiness probes pass cleanly.',
        'rb2.title': 'Secret Rotation via Azure Key Vault & External Secrets',
        'rb2.s1': '<strong>Vault Update:</strong> Rotate credential version inside Azure Key Vault with least-privilege RBAC policy.',
        'rb2.s2': '<strong>Reconcile:</strong> External Secrets Operator syncs the <code>ExternalSecret</code> CRD into native Kubernetes <code>Secret</code>.',
        'rb2.s3': '<strong>Validate:</strong> Trigger rolling update and verify zero-downtime connectivity across GKE, EKS, and TKE pods.',

        'proj.eyebrow': 'Selected Blueprints',
        'proj.title': 'Cloud Infrastructure & Observability Projects',
        'proj.source': 'Source',
        'proj1.title': 'Cloud Full-Stack Deployment & Monitoring Stack on AWS',
        'proj1.desc': 'Containerized 3-tier app (React Vite, Express API, MongoDB) deployed on <strong>AWS EC2</strong> via <strong>Docker Compose</strong>, automated with <strong>GitHub Actions</strong>, and monitored with <strong>Prometheus &amp; Grafana</strong>.',
        'proj2.title': 'Containerized Telemetry & Time-Series Pipeline',
        'proj2.desc': 'Multi-container real-time telemetry ingestion orchestrated with <strong>Docker Compose</strong>, streaming metrics via <strong>Mosquitto MQTT</strong> into persistent <strong>InfluxDB 2.7</strong> and <strong>Grafana</strong> dashboards.',

        'stack.eyebrow': 'Tools & Credentials',
        'stack.title': 'Technical Stack & Certifications',
        'stack.f.all': 'All',
        'stack.f.cloud': 'Cloud & K8s',
        'stack.f.cicd': 'CI/CD & Sec',
        'stack.f.ops': 'Observability',

        'cred.edu.type': 'Education',
        'cred.edu.deg': 'Associate Degree in Information Systems · 2018 – 2021 · GPA 3.66 / 4.00',
        'cred.aws.desc': 'Orbit Future Academy & Amazon Web Services · Jul – Sep 2026',
        'cred.ds.desc': 'Digital Skola Intensive Cloud Training Program · Jun – Jul 2026',

        'cta.open': 'Available for Cloud & DevOps roles',
        'cta.title': 'Let’s build reliable infrastructure together.',
        'cta.desc': 'Reach out directly via email, LinkedIn, or view my printable ATS resume.',
        'cta.btn.email': 'Email me',
        'cta.btn.cv': 'View CV / PDF',

        'toast.copied': 'Email copied to clipboard!',
        'toast.lang': 'Language switched to English'
    },
    id: {
        'nav.overview': 'Ringkasan',
        'nav.exp': 'Pengalaman & Runbook',
        'nav.projects': 'Proyek Cloud',
        'nav.stack': 'Tech Stack & Sertifikasi',
        'nav.cv': 'CV Cetak / PDF',
        'nav.cmd': 'Cari Cepat',

        'cmd.placeholder': 'Cari bagian, runbook, atau aksi (mis. k8s, cv, email)...',
        'cmd.quick': 'AKSI CEPAT',
        'cmd.email': 'Salin Email: faqihnafiddin12@gmail.com',
        'cmd.cv': 'Buka CV Siap Cetak / ATS (PDF)',
        'cmd.lang': 'Ganti Bahasa (English / Bahasa Indonesia)',
        'cmd.nav': 'LOMPAT KE BAGIAN',
        'cmd.nav.overview': 'Ringkasan & Bento Utama',
        'cmd.nav.exp': 'Pengalaman & Runbook Insiden',
        'cmd.nav.projects': 'Blueprint & Proyek Cloud',
        'cmd.nav.stack': 'Tech Stack & Kredensial',

        'hero.hi': 'Halo, saya',
        'hero.ima': 'Saya seorang',
        'hero.role': 'DevOps Engineer',
        'hero.at': 'di',
        'hero.open': 'Terbuka untuk peluang',
        'hero.cta': 'Hubungi saya',
        'hero.subcopy': 'Silakan jelajahi portofolio saya dan hubungi kapan saja<br>—senang sekali bisa terhubung!',

        'card.exp.pill': 'Pengalaman',
        'tl.1.meta': '2026 – Sekarang · On-site · Penuh waktu',
        'tl.2.meta': 'Jul – Sep 2026 · Jakarta · Bootcamp',
        'tl.3.meta': 'Jun – Jul 2026 · Jakarta · Pelatihan',

        'card.cloud.pill': 'Multi-Cloud Stack',
        'card.read.pill': 'Sedang dibaca',
        'card.map.pill': 'Lokasi',
        'card.work.pill': 'Cara saya bekerja',

        'exp.eyebrow': 'Pengalaman Produksi',
        'exp.title': 'PT Link Net Tbk — DevOps Engineer',
        'exp.tab.impacts': 'Dampak Utama',
        'exp.tab.runbooks': 'Runbook Insiden',
        'exp.i1.title': 'Troubleshooting Pod Cepat',
        'exp.i1.desc': 'Menangani error pod & container langsung di produksi, termasuk insiden <code>ImagePullBackOff</code> dan <code>CrashLoopBackOff</code>.',
        'exp.i2.title': 'CI/CD Azure DevOps',
        'exp.i2.desc': 'Memelihara dan mengoptimalkan pipeline Azure DevOps agar rilis aplikasi berjalan lancar, konsisten, dan otomatis.',
        'exp.i3.title': 'Keamanan Secret Zero-Trust',
        'exp.i3.desc': 'Mengamankan kredensial, sertifikat, dan API key via <strong>Azure Key Vault</strong> yang tersinkron dengan <strong>External Secrets</strong>.',
        'exp.i4.title': 'Cluster Multi-Cloud HA',
        'exp.i4.desc': 'Menjaga high availability dan stabilitas cluster Kubernetes produksi di <strong>GKE</strong>, <strong>EKS</strong>, dan <strong>TKE</strong>.',
        'exp.i5.title': 'Rollout Zero-Downtime',
        'exp.i5.desc': 'Menjalankan rolling update harian, validasi deployment, dan restart pod terkontrol tanpa memutus trafik pengguna.',
        'exp.i6.title': 'Tata Kelola Resource K8s',
        'exp.i6.desc': 'Mengelola resource inti produksi termasuk <strong>Deployments</strong>, <strong>Services</strong>, <strong>Ingress</strong>, <strong>ConfigMaps</strong>, dan <strong>Secrets</strong>.',

        'rb1.title': 'Mengatasi ImagePullBackOff & CrashLoopBackOff',
        'rb1.s1': '<strong>Inspeksi:</strong> Jalankan <code>kubectl describe pod</code> &amp; <code>kubectl logs --previous</code> untuk mengisolasi exit code atau error auth registry.',
        'rb1.s2': '<strong>Perbaikan:</strong> Verifikasi tag image di Docker Hub/Registry, validasi <code>imagePullSecrets</code> &amp; mount ConfigMap/Secret.',
        'rb1.s3': '<strong>Rollout:</strong> Eksekusi <code>kubectl rollout restart deployment</code> dan pastikan readiness probe lolos tanpa drop trafik.',
        'rb2.title': 'Rotasi Secret via Azure Key Vault & External Secrets',
        'rb2.s1': '<strong>Update Vault:</strong> Rotasi versi kredensial di dalam Azure Key Vault dengan kebijakan RBAC least-privilege.',
        'rb2.s2': '<strong>Sinkronisasi:</strong> External Secrets Operator merekonsiliasi CRD <code>ExternalSecret</code> ke <code>Secret</code> native Kubernetes.',
        'rb2.s3': '<strong>Validasi:</strong> Lakukan rolling update dan pastikan konektivitas zero-downtime di seluruh pod GKE, EKS, dan TKE.',

        'proj.eyebrow': 'Proyek Pilihan',
        'proj.title': 'Proyek Infrastruktur Cloud & Observabilitas',
        'proj.source': 'Kode Sumber',
        'proj1.title': 'Deployment Full-Stack & Monitoring Stack di AWS',
        'proj1.desc': 'Aplikasi 3-tier terkontainerisasi (React Vite, Express API, MongoDB) di <strong>AWS EC2</strong> menggunakan <strong>Docker Compose</strong>, otomatis via <strong>GitHub Actions</strong>, dan dipantau dengan <strong>Prometheus &amp; Grafana</strong>.',
        'proj2.title': 'Pipeline Telemetri & Monitoring Time-Series',
        'proj2.desc': 'Pipeline ingesti telemetri real-time multi-container dengan <strong>Docker Compose</strong>, mengalirkan metrik via <strong>Mosquitto MQTT</strong> ke <strong>InfluxDB 2.7</strong> persisten dan dashboard <strong>Grafana</strong>.',

        'stack.eyebrow': 'Tools & Kredensial',
        'stack.title': 'Technical Stack & Sertifikasi',
        'stack.f.all': 'Semua',
        'stack.f.cloud': 'Cloud & K8s',
        'stack.f.cicd': 'CI/CD & Sec',
        'stack.f.ops': 'Observabilitas',

        'cred.edu.type': 'Pendidikan',
        'cred.edu.deg': 'Diploma (D3) Sistem Informasi · 2018 – 2021 · IPK 3.66 / 4.00',
        'cred.aws.desc': 'Orbit Future Academy & Amazon Web Services · Jul – Sep 2026',
        'cred.ds.desc': 'Program Pelatihan Intensif Cloud Engineer Digital Skola · Jun – Jul 2026',

        'cta.open': 'Terbuka untuk posisi Cloud & DevOps',
        'cta.title': 'Mari bangun infrastruktur andal bersama.',
        'cta.desc': 'Hubungi langsung lewat email, LinkedIn, atau lihat CV siap cetak saya.',
        'cta.btn.email': 'Kirim Email',
        'cta.btn.cv': 'Lihat CV / PDF',

        'toast.copied': 'Email berhasil disalin!',
        'toast.lang': 'Bahasa diubah ke Bahasa Indonesia'
    }
};

// Workflow steps ("How I work" card)
const workflowData = {
    en: [
        {
            title: '01 Commit & CI Validation',
            desc: 'Every change starts in Git with automated linting, syntax checks, and peer review through GitLab CI, Azure DevOps, or GitHub Actions to guarantee clean builds before deployment.'
        },
        {
            title: '02 Container Build & Push',
            desc: 'Applications are packaged into lean, reproducible Docker images, tagged by commit SHA, and pushed securely to Docker Hub or private registries.'
        },
        {
            title: '03 Zero-Trust Secret Sync',
            desc: 'Zero hardcoded credentials—sensitive API keys and certificates live in Azure Key Vault and sync directly into Kubernetes via External Secrets Operator.'
        },
        {
            title: '04 Zero-Downtime K8s Rollout',
            desc: 'Rolling updates deploy across AWS EKS, GCP GKE, and Tencent TKE with strict readiness probes and automatic rollback protection so user traffic never drops.'
        },
        {
            title: '05 Real-Time Observability',
            desc: 'Prometheus, Node Exporter, InfluxDB, and Grafana continuously track pod health, latency, and resource utilization—catching anomalies before users notice.'
        }
    ],
    id: [
        {
            title: '01 Commit & Validasi CI',
            desc: 'Setiap perubahan dimulai di Git dengan linting otomatis, pengecekan sintaks, dan review melalui GitLab CI, Azure DevOps, atau GitHub Actions sebelum masuk tahap deploy.'
        },
        {
            title: '02 Build & Push Container',
            desc: 'Aplikasi dikemas menjadi image Docker yang ringan dan konsisten, diberi tag berdasarkan commit SHA, lalu dipush secara aman ke Docker Hub atau private registry.'
        },
        {
            title: '03 Sinkronisasi Secret Zero-Trust',
            desc: 'Tanpa kredensial hardcoded—API key dan sertifikat sensitif disimpan di Azure Key Vault lalu disinkronkan langsung ke Kubernetes via External Secrets Operator.'
        },
        {
            title: '04 Rollout K8s Zero-Downtime',
            desc: 'Rolling update dijalankan di AWS EKS, GCP GKE, dan Tencent TKE dengan readiness probe ketat serta proteksi rollback otomatis agar trafik pengguna tetap mulus.'
        },
        {
            title: '05 Observabilitas Real-Time',
            desc: 'Prometheus, Node Exporter, InfluxDB, dan Grafana memantau kesehatan pod, latensi, dan utilisasi resource secara kontinu—mendeteksi anomali sebelum berdampak ke pengguna.'
        }
    ]
};

// Multi-Cloud Fanned Deck Data
const cloudDeckData = {
    eks: {
        title: 'AWS EKS Production',
        meta: 'eks-prod-ap-southeast-1 · 99.98% HA'
    },
    gke: {
        title: 'Google Cloud GKE',
        meta: 'gke-prod-asia-southeast2 · 99.99% HA'
    },
    tke: {
        title: 'Tencent Cloud TKE',
        meta: 'tke-prod-ap-jakarta · 99.96% HA'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('portfolio-lang') || 'en';
    let currentStep = 0;

    // ------------------------------------------------------------------
    // 1. TOAST HELPER
    // ------------------------------------------------------------------
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    let toastTimer;

    function showToast(message) {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    // ------------------------------------------------------------------
    // 2. BILINGUAL I18N ENGINE (Auto-saved in localStorage)
    // ------------------------------------------------------------------
    const workflowCommands = [
        'git push origin main -> CI lint & checks passed (1.4s)',
        'docker buildx build --push -> image sha256:9f4a...c2 ready',
        'eso sync azure-keyvault-prod -> K8s Secret reconciled',
        'kubectl rollout status deploy/api -> 3/3 pods Ready (0ms drop)',
        'promql up{env="prod"} == 1 -> Grafana 99.98% HA healthy'
    ];
    let typingTimer = null;

    function typeWorkflowCommand(fullText, instant = false) {
        const cmdEl = document.getElementById('workflowCmd');
        const okEl = document.getElementById('workflowOk');
        if (!cmdEl) return;

        clearInterval(typingTimer);
        if (okEl) okEl.classList.remove('visible');

        if (instant) {
            cmdEl.textContent = fullText;
            if (okEl) okEl.classList.add('visible');
            return;
        }

        cmdEl.textContent = '';
        let pos = 0;
        typingTimer = setInterval(() => {
            pos += 2;
            cmdEl.textContent = fullText.slice(0, pos);
            if (pos >= fullText.length) {
                clearInterval(typingTimer);
                if (okEl) okEl.classList.add('visible');
            }
        }, 18);
    }

    function renderWorkflowStep(stepIdx, instantCmd = false) {
        const list = workflowData[currentLang] || workflowData.en;
        const item = list[stepIdx] || list[0];
        const icons = [
            'devicon-git-plain',
            'devicon-docker-plain',
            'fa-solid fa-shield-halved',
            'devicon-kubernetes-plain',
            'devicon-prometheus-original'
        ];
        const titleEl = document.getElementById('workflowTitle');
        const descEl = document.getElementById('workflowDesc');
        const counterEl = document.getElementById('workflowCounter');
        const iconBadge = document.getElementById('workflowIconBadge');

        if (titleEl) titleEl.textContent = item.title;
        if (descEl) descEl.textContent = item.desc;
        if (counterEl) counterEl.textContent = `0${stepIdx + 1} / 0${list.length}`;
        if (iconBadge) {
            iconBadge.innerHTML = `<i class="${icons[stepIdx] || icons[0]}"></i>`;
        }
        typeWorkflowCommand(workflowCommands[stepIdx] || workflowCommands[0], instantCmd);
    }

    function applyLanguage(lang, notify = false) {
        currentLang = lang === 'id' ? 'id' : 'en';
        const dict = i18nDict[currentLang];
        document.documentElement.lang = currentLang;
        document.documentElement.setAttribute('data-lang', currentLang);
        localStorage.setItem('portfolio-lang', currentLang);

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key]) el.innerHTML = dict[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.setAttribute('placeholder', dict[key]);
        });

        document.querySelectorAll('[data-lang-opt]').forEach((btn) => {
            const isActive = btn.getAttribute('data-lang-opt') === currentLang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        renderWorkflowStep(currentStep);

        if (notify) {
            showToast(dict['toast.lang']);
        }
    }

    document.querySelectorAll('[data-lang-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const nextLang = btn.getAttribute('data-lang-opt');
            if (nextLang !== currentLang) {
                applyLanguage(nextLang, true);
            }
        });
    });

    applyLanguage(currentLang, false);

    // ------------------------------------------------------------------
    // 3. CLICK-TO-COPY EMAIL
    // ------------------------------------------------------------------
    async function copyEmail() {
        const email = 'faqihnafiddin12@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = email;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
        showToast(i18nDict[currentLang]['toast.copied']);
    }

    const headerEmailBtn = document.getElementById('copyEmailHeader');
    if (headerEmailBtn) {
        headerEmailBtn.addEventListener('click', copyEmail);
    }

    // ------------------------------------------------------------------
    // 4. CIRCULAR MENU DRAWER
    // ------------------------------------------------------------------
    const menuBtn = document.getElementById('menuToggleBtn');
    const navDrawer = document.getElementById('navDrawer');

    function setDrawer(open) {
        if (!menuBtn || !navDrawer) return;
        navDrawer.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
    }

    if (menuBtn && navDrawer) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setDrawer(!navDrawer.classList.contains('open'));
        });

        navDrawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setDrawer(false));
        });

        document.addEventListener('click', (e) => {
            if (!navDrawer.contains(e.target) && !menuBtn.contains(e.target)) {
                setDrawer(false);
            }
        });
    }

    // ------------------------------------------------------------------
    // 5. MULTI-CLOUD FANNED DECK (Instant Click to Focus)
    // ------------------------------------------------------------------
    const deckTiles = Array.from(document.querySelectorAll('.deck-tile'));
    const cloudTitleEl = document.getElementById('cloudDeckTitle');
    const cloudMetaEl = document.getElementById('cloudDeckMeta');

    function focusCloudTile(selectedKey) {
        const orderMap = {
            eks: { left: 'gke', center: 'eks', right: 'tke' },
            gke: { left: 'tke', center: 'gke', right: 'eks' },
            tke: { left: 'eks', center: 'tke', right: 'gke' }
        };
        const layout = orderMap[selectedKey] || orderMap.eks;

        deckTiles.forEach((tile) => {
            const key = tile.getAttribute('data-cloud');
            tile.classList.remove('tile-left', 'tile-center', 'tile-right', 'active');
            const isCenter = key === layout.center;
            if (key === layout.left) tile.classList.add('tile-left');
            if (isCenter) tile.classList.add('tile-center', 'active');
            if (key === layout.right) tile.classList.add('tile-right');
            tile.setAttribute('aria-selected', String(isCenter));
        });

        const info = cloudDeckData[selectedKey] || cloudDeckData.eks;
        if (cloudTitleEl) cloudTitleEl.textContent = info.title;
        if (cloudMetaEl) cloudMetaEl.textContent = info.meta;
    }

    deckTiles.forEach((tile) => {
        tile.addEventListener('click', () => {
            focusCloudTile(tile.getAttribute('data-cloud'));
        });
    });

    // ------------------------------------------------------------------
    // 6. "HOW I WORK" KINETIC PIPELINE RAIL + AUTO-PLAYING GLIDER
    // ------------------------------------------------------------------
    const workflowCard = document.getElementById('workflowCard');
    const stepBar = document.getElementById('workflowSteps');
    const stepPills = Array.from(document.querySelectorAll('.step-pill'));
    const railNodes = Array.from(document.querySelectorAll('.wf-node'));
    const railFill = document.getElementById('workflowRailFill');
    const railPacket = document.getElementById('workflowRailPacket');
    const workflowContent = document.getElementById('workflowContent');
    const workflowGlider = document.getElementById('workflowGlider');
    const workflowProgress = document.getElementById('workflowProgress');
    const workflowToggleBtn = document.getElementById('workflowToggleBtn');
    const workflowToggleIcon = document.getElementById('workflowToggleIcon');

    const STEP_DURATION = 4200; // ms per step
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isAutoPaused = prefersReducedMotion;
    let isCardHovered = false;
    let stepElapsed = 0;
    let lastFrameTime = performance.now();

    function updateRailProgress(stepIdx, stepRatio) {
        const segments = Math.max(railNodes.length - 1, 1);
        const rawProgress = stepIdx < segments
            ? (stepIdx + stepRatio) / segments
            : 1;
        const clamped = Math.min(Math.max(rawProgress, 0), 1);

        if (railFill) {
            railFill.style.transform = `scaleX(${clamped})`;
        }
        if (railPacket) {
            railPacket.style.left = `${clamped * 100}%`;
        }
    }

    function positionGlider(idx, instant = false) {
        if (!workflowGlider || !stepBar || !stepPills[idx]) return;
        const pill = stepPills[idx];
        const barPaddingLeft = parseFloat(getComputedStyle(stepBar).paddingLeft) || 5;
        const offsetX = pill.offsetLeft - barPaddingLeft;
        if (instant) {
            workflowGlider.style.transition = 'none';
        }
        workflowGlider.style.width = `${pill.offsetWidth}px`;
        workflowGlider.style.transform = `translateX(${offsetX}px)`;
        if (instant) {
            void workflowGlider.offsetWidth;
            workflowGlider.style.transition = '';
        }
    }

    function goToWorkflowStep(nextIdx, animate = true) {
        const total = stepPills.length;
        if (!total) return;
        const normalized = ((nextIdx % total) + total) % total;
        const isBackward = normalized < currentStep && !(currentStep === total - 1 && normalized === 0);

        currentStep = normalized;
        stepElapsed = 0;

        if (workflowCard) {
            workflowCard.setAttribute('data-active-step', String(currentStep));
        }

        stepPills.forEach((p, i) => {
            const active = i === currentStep;
            p.classList.toggle('active', active);
            p.setAttribute('aria-selected', String(active));
        });

        railNodes.forEach((node, i) => {
            node.classList.toggle('active', i === currentStep);
            node.classList.toggle('completed', i < currentStep);
        });

        positionGlider(currentStep, !animate);
        renderWorkflowStep(currentStep, prefersReducedMotion);
        updateRailProgress(currentStep, 0);

        if (workflowProgress) {
            workflowProgress.style.transform = 'scaleX(0)';
        }

        if (animate && workflowContent && !prefersReducedMotion) {
            workflowContent.classList.remove('anim-forward', 'anim-backward');
            void workflowContent.offsetWidth;
            workflowContent.classList.add(isBackward ? 'anim-backward' : 'anim-forward');
        }
    }

    function syncPauseUI() {
        if (workflowCard) {
            workflowCard.classList.toggle('is-paused', isAutoPaused);
            workflowCard.classList.toggle('is-hovered', isCardHovered);
        }
        if (workflowToggleBtn) {
            workflowToggleBtn.setAttribute('aria-pressed', String(isAutoPaused));
        }
        if (workflowToggleIcon) {
            workflowToggleIcon.className = isAutoPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
        }
    }

    function tickWorkflow(now) {
        const dt = Math.min(now - lastFrameTime, 120);
        lastFrameTime = now;

        if (!isAutoPaused && !isCardHovered && !document.hidden && stepPills.length > 0) {
            stepElapsed += dt;
            const ratio = Math.min(stepElapsed / STEP_DURATION, 1);
            if (workflowProgress) {
                workflowProgress.style.transform = `scaleX(${ratio})`;
            }
            updateRailProgress(currentStep, ratio);
            if (stepElapsed >= STEP_DURATION) {
                goToWorkflowStep(currentStep + 1, true);
            }
        }
        requestAnimationFrame(tickWorkflow);
    }

    stepPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            const idx = Number(pill.getAttribute('data-step'));
            if (Number.isNaN(idx)) return;
            goToWorkflowStep(idx, idx !== currentStep);
        });
    });

    railNodes.forEach((node) => {
        node.addEventListener('click', () => {
            const idx = Number(node.getAttribute('data-step'));
            if (Number.isNaN(idx)) return;
            goToWorkflowStep(idx, idx !== currentStep);
        });
    });

    if (workflowToggleBtn) {
        workflowToggleBtn.addEventListener('click', () => {
            isAutoPaused = !isAutoPaused;
            lastFrameTime = performance.now();
            syncPauseUI();
        });
    }

    if (workflowCard) {
        workflowCard.addEventListener('mouseenter', () => {
            isCardHovered = true;
            syncPauseUI();
        });
        workflowCard.addEventListener('mouseleave', () => {
            isCardHovered = false;
            lastFrameTime = performance.now();
            syncPauseUI();
        });
    }

    window.addEventListener('resize', () => positionGlider(currentStep, true));

    // Initial alignment & start smooth rAF loop
    syncPauseUI();
    requestAnimationFrame(() => {
        goToWorkflowStep(currentStep, false);
        lastFrameTime = performance.now();
        requestAnimationFrame(tickWorkflow);
    });

    // ------------------------------------------------------------------
    // 7. EXPERIENCE / RUNBOOKS SEGMENTED TABS
    // ------------------------------------------------------------------
    const expTabs = document.querySelectorAll('[data-exptab]');
    expTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-exptab');
            expTabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            document.querySelectorAll('.tab-panel').forEach((panel) => {
                panel.classList.toggle('active', panel.id === `panel-${target}`);
            });
        });
    });

    // ------------------------------------------------------------------
    // 8. TECH STACK FILTER PILLS
    // ------------------------------------------------------------------
    const stackFilters = document.querySelectorAll('[data-sfilter]');
    const stackPills = document.querySelectorAll('.stack-pill');

    stackFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-sfilter');
            stackFilters.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', String(active));
            });
            stackPills.forEach((pill) => {
                const cat = pill.getAttribute('data-scat');
                const show = filter === 'all' || cat === filter;
                pill.classList.toggle('hidden', !show);
            });
        });
    });

    // ------------------------------------------------------------------
    // 9. COMMAND PALETTE (Ctrl+K / Cmd+K)
    // ------------------------------------------------------------------
    const cmdOverlay = document.getElementById('cmdOverlay');
    const cmdSearch = document.getElementById('cmdSearch');
    const cmdClose = document.getElementById('cmdClose');
    const drawerCmdBtn = document.getElementById('drawerCmdBtn');
    const cmdItems = Array.from(document.querySelectorAll('.cmd-item'));

    function openCmd() {
        if (!cmdOverlay) return;
        setDrawer(false);
        cmdOverlay.classList.add('open');
        if (cmdSearch) {
            cmdSearch.value = '';
            filterCmdItems('');
            setTimeout(() => cmdSearch.focus(), 40);
        }
    }

    function closeCmd() {
        if (!cmdOverlay) return;
        cmdOverlay.classList.remove('open');
    }

    function filterCmdItems(query) {
        const q = query.trim().toLowerCase();
        cmdItems.forEach((item) => {
            const text = item.textContent.toLowerCase();
            item.style.display = !q || text.includes(q) ? 'flex' : 'none';
        });
    }

    if (drawerCmdBtn) drawerCmdBtn.addEventListener('click', openCmd);
    if (cmdClose) cmdClose.addEventListener('click', closeCmd);
    if (cmdOverlay) {
        cmdOverlay.addEventListener('click', (e) => {
            if (e.target === cmdOverlay) closeCmd();
        });
    }
    if (cmdSearch) {
        cmdSearch.addEventListener('input', (e) => filterCmdItems(e.target.value));
    }

    cmdItems.forEach((item) => {
        item.addEventListener('click', () => {
            const action = item.getAttribute('data-action');
            const scrollTarget = item.getAttribute('data-scroll');
            closeCmd();

            if (action === 'copy-email') {
                copyEmail();
            } else if (action === 'open-cv') {
                window.open('cv.html', '_blank', 'noopener,noreferrer');
            } else if (action === 'lang') {
                applyLanguage(currentLang === 'en' ? 'id' : 'en', true);
            } else if (scrollTarget) {
                const target = document.querySelector(scrollTarget);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdOverlay && cmdOverlay.classList.contains('open')) {
                closeCmd();
            } else {
                openCmd();
            }
        } else if (e.key === 'Escape') {
            closeCmd();
            setDrawer(false);
        }
    });
});
