/**
 * Alex Rivers - Portfolio Core Script
 * Handles Theme Toggle, Navigation, Project Filter, Scroll Animations, and Forms
 */
document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-item');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const contactForm = document.getElementById('contact-form');
  const currentYearSpan = document.getElementById('current-year');
  const sections = document.querySelectorAll('section');
  // --- Dynamic Year ---
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
  // --- Theme Toggle Manager ---
  const setTheme = (theme) => {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  };
  const getSavedTheme = () => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) return saved;
    // Fallback to system preferences
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? 'light' : 'dark';
  };
  // Set initial theme
  const initialTheme = getSavedTheme();
  setTheme(initialTheme);
  // Toggle Theme on click
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  });
  // --- Mobile Drawer Navigation ---
  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    menuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
  // Close menu drawer when link clicked
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
  // --- Scroll-Spy & Active Nav Link Highlighter ---
  const scrollSpyOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px', // Trigger when section is in middle of viewport
    threshold: 0
  };
  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, scrollSpyOptions);
  sections.forEach(section => {
    scrollSpyObserver.observe(section);
  });
  // --- Project Cards Filter System ---
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active filter button style
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const selectedFilter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Grid cards scaling animation
        if (selectedFilter === 'all' || category === selectedFilter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // Align timing with transition delay
        }
      });
    });
  });
  // --- Form Interactive Feedback ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      // Simulating loading state
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      submitBtn.style.opacity = '0.7';
      setTimeout(() => {
        // Success state
        submitBtn.textContent = 'Message Sent Successfully!';
        submitBtn.style.background = 'var(--accent-emerald)';
        submitBtn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.4)';
        
        // Reset form
        contactForm.reset();
        setTimeout(() => {
          // Re-enable and reset style
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          submitBtn.style.background = 'var(--gradient-primary)';
          submitBtn.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)';
          submitBtn.style.opacity = '1';
        }, 3000);
      }, 1500);
    });
  }
  // --- Dynamic Glow Follow on Cards (Extra Polish) ---
  const cards = document.querySelectorAll('.about-info-card, .skills-category, .timeline-card, .contact-form-card, .stat-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
});