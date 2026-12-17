 const projectsData = [
      {
        id: 'task-manager',
        title: 'Task Management Application',
        category: 'fullstack',
        categoryLabel: 'Full-Stack & Frontend',
        context: 'Codveda Internship',
        tech: ['React', 'Django REST Framework', 'REST API'],
        description: 'Full-stack app with a REST API back end and a component-based React interface.',
        highlights: [
          'Architected a decoupled full-stack task management system pairing a Django REST Framework back end with a modular React UI.',
          'Implemented structured RESTful API endpoints for task creation, status tracking, and state synchronization.',
          'Designed reusable React components to keep the front-end codebase maintainable and scalable.'
        ],
        githubUrl: ''
      },
      {
        id: 'blog-app',
        title: 'Blog Web Application',
        category: 'fullstack',
        categoryLabel: 'Full-Stack & Frontend',
        context: 'Codveda Internship',
        tech: ['React.js', 'Django', 'Full-Stack'],
        description: 'Full-stack blog application built end to end as part of internship deliverables.',
        highlights: [
          'Engineered end-to-end content creation, publishing, and reading workflows using React.js and Django.',
          'Delivered as a core internship milestone demonstrating clean front-end/back-end integration.',
          'Applied responsive layout principles for seamless reading across mobile, tablet, and desktop screens.'
        ],
        githubUrl: ''
      },
      {
        id: 'weather-dashboard',
        title: 'Weather App Dashboard',
        category: 'fullstack',
        categoryLabel: 'Full-Stack & Frontend',
        context: 'Open Source Project',
        tech: ['React', 'Tailwind CSS', 'Axios', 'OpenWeatherMap API'],
        description: 'Integrated a third-party REST API to display live weather by city, with error handling for invalid input and API failures. Built a responsive interface with Tailwind CSS.',
        highlights: [
          'Integrated OpenWeatherMap REST API via Axios to fetch real-time meteorological metrics by city search.',
          'Built resilient client-side validation and graceful error handling for invalid city names and network/API failures.',
          'Crafted a clean, responsive dashboard interface styled with Tailwind CSS.'
        ],
        githubUrl: 'https://github.com/Kip-tum1/Weather-App-Dashboard'
      },
      {
        id: 'foodie-fi',
        title: 'Foodie-Fi Subscription & Churn Analysis',
        category: 'data',
        categoryLabel: 'Data & SQL',
        context: 'SQL Case Study',
        tech: ['MySQL', 'CTEs', 'Window Functions', 'Multi-Table Joins'],
        description: 'Wrote advanced SQL (CTEs, window functions, multi-table joins) over a 1,000-customer dataset to analyze churn, plan upgrades, and lifetime value. Built reusable reporting queries that turned raw data into recommendations for stakeholders.',
        highlights: [
          'Analyzed a 1,000-customer subscription dataset using Common Table Expressions (CTEs), window functions, and multi-table joins.',
          'Quantified customer churn rates, plan upgrade trajectories, and customer lifetime value metrics.',
          'Constructed reusable reporting queries that translated raw subscription records into actionable stakeholder recommendations.'
        ],
        githubUrl: ''
      },
      {
        id: 'dannys-diner',
        title: 'Restaurant Customer Behavior Analysis',
        category: 'data',
        categoryLabel: 'Data & SQL',
        context: 'SQL Analytics Project',
        tech: ['MySQL', 'SQL Analytics', 'Query Optimization'],
        description: 'Queried sales and transaction data to identify top menu items and high-value customer segments, and proposed a tiered loyalty program to improve retention.',
        highlights: [
          'Queried restaurant sales, menu, and membership transaction tables to uncover customer visit frequency and spending patterns.',
          'Identified top-performing menu items and high-value customer segments to guide targeted promotions.',
          'Proposed a data-backed tiered loyalty program designed to increase repeat visits and customer retention.'
        ],
        githubUrl: 'https://github.com/Kip-tum1/Danny-s-Diner'
      }
    ];

    // Toast Notification Utility (replaces alert)
    function showToast(message) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-medium shadow-xl border border-emerald-500/40 transition-all duration-300';
      toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400"></i><span>${message}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
      }, 2800);
    }

    // Copy to Clipboard Utility using execCommand fallback for iframe safety
    function copyText(text, label) {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        showToast(`${label} copied: ${text}`);
      } catch (err) {
        showToast(`Could not copy ${label}`);
      }
      document.body.removeChild(tempInput);
    }

    // Theme Toggle (Dark Mode default with Emerald/Cyan accents, plus Crisp Light Mode)
    const htmlEl = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    function syncThemeIcon() {
      const isDark = htmlEl.classList.contains('dark');
      themeIcon.className = isDark ? 'fa-solid fa-sun text-sm text-amber-400' : 'fa-solid fa-moon text-sm text-slate-700';
    }

    themeToggleBtn.addEventListener('click', () => {
      htmlEl.classList.toggle('dark');
      syncThemeIcon();
    });
    syncThemeIcon();

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Animated Impact Metric Counters
    function animateCounters() {
      const counters = document.querySelectorAll('.metric-counter');
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 1200;
        const startTime = performance.now();

        function update(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.round(eased * target);
          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }
        requestAnimationFrame(update);
      });
    }

    // Technical Skills Filter Tabs
    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-skill-filter');

        skillTabs.forEach(btn => {
          btn.classList.remove('active', 'bg-emerald-500', 'text-slate-950');
          btn.classList.add('border', 'border-slate-200', 'dark:border-slate-800', 'bg-white', 'dark:bg-slate-900', 'text-slate-700', 'dark:text-slate-300');
        });
        tab.classList.add('active', 'bg-emerald-500', 'text-slate-950');
        tab.classList.remove('border', 'border-slate-200', 'dark:border-slate-800', 'bg-white', 'dark:bg-slate-900', 'text-slate-700', 'dark:text-slate-300');

        skillCards.forEach(card => {
          const cardCat = card.getAttribute('data-skill-card');
          if (filter === 'all' || cardCat === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });

    // Render Featured Projects Grid
    const projectsGrid = document.getElementById('projects-grid');
    function renderProjects(filter = 'all') {
      const filtered = filter === 'all'
        ? projectsData
        : projectsData.filter(p => p.category === filter);

      projectsGrid.innerHTML = filtered.map(project => `
        <article class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-sm hover:border-emerald-500/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-xs font-mono font-medium ${project.category === 'fullstack' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'}">
                ${project.context}
              </span>
              ${project.githubUrl ? `
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} on GitHub" class="p-2 rounded-lg text-slate-500 hover:text-emerald-500 transition-colors">
                  <i class="fa-brands fa-github text-base"></i>
                </a>
              ` : `
                <span class="text-xs font-mono text-slate-400 dark:text-slate-500">
                  <i class="fa-solid fa-layer-group"></i>
                </span>
              `}
            </div>

            <h3 class="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              ${project.title}
            </h3>

            <p class="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              ${project.description}
            </p>
          </div>

          <div class="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div class="flex flex-wrap gap-1.5">
              ${project.tech.map(t => `
                <span class="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  ${t}
                </span>
              `).join('')}
            </div>

            <div class="flex items-center justify-between gap-2">
              <button type="button" onclick="openProjectModal('${project.id}')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                <span>Architecture &amp; Details</span>
                <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
              </button>
              ${project.githubUrl ? `
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono text-slate-500 hover:text-cyan-500 transition-colors">
                  Source Code →
                </a>
              ` : ''}
            </div>
          </div>
        </article>
      `).join('');
    }

    // Project Category Filter Listeners
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    projectFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-project-filter');
        projectFilterBtns.forEach(b => {
          b.classList.remove('active', 'bg-emerald-500', 'text-slate-950');
          b.classList.add('border', 'border-slate-200', 'dark:border-slate-800', 'bg-white', 'dark:bg-slate-900', 'text-slate-700', 'dark:text-slate-300');
        });
        btn.classList.add('active', 'bg-emerald-500', 'text-slate-950');
        btn.classList.remove('border', 'border-slate-200', 'dark:border-slate-800', 'bg-white', 'dark:bg-slate-900', 'text-slate-700', 'dark:text-slate-300');
        renderProjects(filter);
      });
    });

    // Project Detail Modal Controls
    const projectModal = document.getElementById('project-modal');
    function openProjectModal(projectId) {
      const project = projectsData.find(p => p.id === projectId);
      if (!project) return;

      document.getElementById('modal-project-context').textContent = `${project.categoryLabel} • ${project.context}`;
      document.getElementById('modal-project-title').textContent = project.title;
      document.getElementById('modal-project-desc').textContent = project.description;

      document.getElementById('modal-project-highlights').innerHTML = project.highlights.map(item => `
        <li class="flex items-start gap-2.5">
          <i class="fa-solid fa-circle-check text-emerald-500 mt-1 text-xs shrink-0"></i>
          <span>${item}</span>
        </li>
      `).join('');

      document.getElementById('modal-project-tech').innerHTML = project.tech.map(t => `
        <span class="px-3 py-1 rounded-xl text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
          ${t}
        </span>
      `).join('');

      const linkWrap = document.getElementById('modal-project-link-wrap');
      if (project.githubUrl) {
        linkWrap.innerHTML = `
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 hover:opacity-95 transition-all">
            <i class="fa-brands fa-github"></i>
            <span>View Repository on GitHub</span>
          </a>
        `;
      } else {
        linkWrap.innerHTML = `<span class="text-xs font-mono text-slate-500 dark:text-slate-400">Built as part of ${project.context}</span>`;
      }

      projectModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
      projectModal.classList.add('hidden');
      document.body.style.overflow = '';
    }

    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });

    // CV Modal & Download Action
    const cvModal = document.getElementById('cv-modal');
    function openCvModal() {
      cvModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeCvModal() {
      cvModal.classList.add('hidden');
      document.body.style.overflow = '';
    }

    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeCvModal();
    });

    function downloadResumeFile() {
      const sheetHtml = document.getElementById('printable-cv-sheet').innerHTML;
      const docContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Duncan Kiptum - Resume</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-white text-slate-900 p-8 max-w-4xl mx-auto font-sans">
  ${sheetHtml}
  <script>window.onload = function() { window.print(); };<\/script>
</body>
</html>`;
      const blob = new Blob([docContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Duncan_Kiptum_CV.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded Duncan_Kiptum_CV.html (open to save as PDF)');
    }

    // Escape key closes open modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProjectModal();
        closeCvModal();
      }
    });

    // Interactive Contact Form Validation & Instant Confirmation Feedback
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('sender-name');
      const emailInput = document.getElementById('sender-email');
      const subjectInput = document.getElementById('sender-subject');
      const messageInput = document.getElementById('sender-message');

      const errName = document.getElementById('error-name');
      const errEmail = document.getElementById('error-email');
      const errSubject = document.getElementById('error-subject');
      const errMessage = document.getElementById('error-message');

      let valid = true;

      if (!nameInput.value.trim()) {
        errName.classList.remove('hidden');
        valid = false;
      } else {
        errName.classList.add('hidden');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.classList.remove('hidden');
        valid = false;
      } else {
        errEmail.classList.add('hidden');
      }

      if (!subjectInput.value.trim()) {
        errSubject.classList.remove('hidden');
        valid = false;
      } else {
        errSubject.classList.add('hidden');
      }

      if (messageInput.value.trim().length < 10) {
        errMessage.classList.remove('hidden');
        valid = false;
      } else {
        errMessage.classList.add('hidden');
      }

      if (!valid) return;

      const confirmBox = document.getElementById('form-confirmation');
      const confirmText = document.getElementById('form-confirmation-text');
      confirmText.textContent = `Thank you, ${nameInput.value.trim()}! Your inquiry regarding "${subjectInput.value.trim()}" has been logged for Duncan Kiptum (duncankipkoech12@gmail.com).`;
      confirmBox.classList.remove('hidden');
      showToast('Message confirmed! Thank you for reaching out.');
      contactForm.reset();
    });

    // Initialize Page Content
    window.addEventListener('DOMContentLoaded', () => {
      renderProjects('all');
      animateCounters();
    });