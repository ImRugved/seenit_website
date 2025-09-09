// SEEN IT Website - Main JavaScript

// Theme Management
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('theme') || 'light';
    this.init();
  }

  init() {
    this.applyTheme();
    this.setupToggle();
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    this.updateToggleIcon();
  }

  toggleTheme() {
    const toggle = document.querySelector('.theme-toggle');
    
    // Add rotation animation
    if (toggle) {
      toggle.style.transform = 'scale(0.8) rotate(180deg)';
      
      setTimeout(() => {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.applyTheme();
        
        setTimeout(() => {
          toggle.style.transform = 'scale(1) rotate(0deg)';
        }, 150);
      }, 150);
    } else {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', this.theme);
      this.applyTheme();
    }
  }

  setupToggle() {
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => this.toggleTheme());
    }
  }

  updateToggleIcon() {
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.innerHTML = this.theme === 'light' ? '🌙' : '☀️';
      toggle.setAttribute('aria-label', `Switch to ${this.theme === 'light' ? 'dark' : 'light'} mode`);
    }
  }
}

// Smooth Scrolling
class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// Intersection Observer for Animations
class AnimationObserver {
  constructor() {
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    this.init();
  }

  init() {
    const animationClasses = [
      '.animate-on-scroll',
      '.animate-fade-left',
      '.animate-fade-right',
      '.animate-slide-down',
      '.animate-scale'
    ];

    animationClasses.forEach(className => {
      document.querySelectorAll(className).forEach(el => {
        this.observer.observe(el);
      });
    });

    // Observe card icons and stat numbers
    document.querySelectorAll('.card-icon, .stat-number').forEach(el => {
      this.observer.observe(el);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        
        // Add special effects for different elements
        if (entry.target.classList.contains('card-icon')) {
          setTimeout(() => {
            entry.target.classList.add('icon-bounce');
          }, 200);
        }
        
        if (entry.target.classList.contains('stat-number')) {
          this.animateCounter(entry.target);
        }
        
        this.observer.unobserve(entry.target);
      }
    });
  }

  animateCounter(element) {
    const text = element.textContent;
    const target = parseInt(text.replace(/[^0-9]/g, ''));
    const prefix = text.match(/^[^0-9]*/)[0];
    const suffix = text.match(/[^0-9]*$/)[0];
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    // Add glow effect during animation
    element.classList.add('animate-glow');
    
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
        element.classList.remove('animate-glow');
        element.classList.add('animate-pulse');
      }
      
      element.textContent = prefix + Math.floor(current) + suffix;
    }, 16);
  }
}

// Counter Animation
class CounterAnimation {
  constructor() {
    this.counters = document.querySelectorAll('.counter');
    this.init();
  }

  init() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    this.counters.forEach(counter => observer.observe(counter));
  }

  animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current).toLocaleString();
    }, 16);
  }
}

// Mobile Menu
class MobileMenu {
  constructor() {
    this.isOpen = false;
    this.init();
  }

  init() {
    this.createMobileToggle();
    this.setupEventListeners();
    this.initNavbarScroll();
  }

  createMobileToggle() {
    const nav = document.querySelector('.nav');
    const toggle = document.createElement('button');
    toggle.className = 'mobile-toggle';
    toggle.innerHTML = '☰';
    toggle.style.cssText = `
      display: none;
      background: none;
      border: none;
      font-size: 1.5rem;
      color: var(--text-primary);
      cursor: pointer;
    `;
    
    // Show on mobile
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 768px) {
        .mobile-toggle { display: block !important; }
        .nav-links { 
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--bg-color);
          flex-direction: column;
          padding: 1rem;
          border-top: 1px solid var(--border-color);
        }
        .nav-links.open { display: flex; }
      }
      .header {
        transition: all 0.3s ease;
      }
      .header.scrolled {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
      }
      .header.hidden {
        transform: translateY(-100%);
      }
      [data-theme="dark"] .header.scrolled {
        background: rgba(17, 24, 39, 0.95);
      }
    `;
    document.head.appendChild(style);
    
    nav.appendChild(toggle);
  }

  setupEventListeners() {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const nav = document.querySelector('.nav');
    
    if (toggle && navLinks) {
      toggle.addEventListener('click', () => {
        this.isOpen = !this.isOpen;
        navLinks.classList.toggle('open', this.isOpen);
        toggle.innerHTML = this.isOpen ? '✕' : '☰';
        nav.classList.toggle('menu-open');
        
        // Animate menu items
        const menuItems = navLinks.querySelectorAll('li');
        menuItems.forEach((item, index) => {
          if (navLinks.classList.contains('open')) {
            setTimeout(() => {
              item.style.animation = `slideInDown 0.3s ease forwards`;
            }, index * 100);
          } else {
            item.style.animation = '';
          }
        });
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          this.isOpen = false;
          toggle.innerHTML = '☰';
          nav.classList.remove('menu-open');
        }
      });
    }
  }

  initNavbarScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      // Hide/show navbar on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        header.classList.add('hidden');
      } else {
        header.classList.remove('hidden');
      }
      
      lastScrollY = currentScrollY;
    });
  }
}

// Form Handler
class FormHandler {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
      this.setupValidation(form);
    });
  }

  async handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state with animation
    submitBtn.innerHTML = `
      <span style="display: inline-block; animation: rotate 1s linear infinite;">⟳</span>
      Sending...
    `;
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    
    // Animate form fields
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach((input, index) => {
      setTimeout(() => {
        input.style.animation = 'pulse 0.3s ease';
      }, index * 100);
    });
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success state
      submitBtn.innerHTML = `
        <span style="color: #10B981;">✓</span>
        Message Sent!
      `;
      submitBtn.style.background = '#10B981';
      submitBtn.classList.remove('loading');
      submitBtn.classList.add('success');
      
      // Show success animation
      form.style.animation = 'bounce 0.5s ease';
      
      this.showMessage('Message sent successfully!', 'success');
      
      setTimeout(() => {
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        submitBtn.classList.remove('success');
        form.style.animation = '';
        
        // Reset input animations
        inputs.forEach(input => {
          input.style.animation = '';
          input.style.borderColor = '';
        });
      }, 3000);
    } catch (error) {
      this.showMessage('Failed to send message. Please try again.', 'error');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      submitBtn.classList.remove('loading');
    }
  }

  setupValidation(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        if (input.value.trim() === '') {
          input.style.borderColor = '#EF4444';
          input.style.animation = 'shake 0.5s ease';
        } else {
          input.style.borderColor = '#10B981';
          input.style.animation = 'bounce 0.3s ease';
        }
      });
      
      input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
          input.style.borderColor = '#10B981';
        }
      });
    });
  }

  showMessage(text, type) {
    const message = document.createElement('div');
    message.className = `message message-${type}`;
    message.textContent = text;
    message.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      border-radius: 0.5rem;
      color: white;
      font-weight: 500;
      z-index: 10000;
      animation: slideIn 0.3s ease-out;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
      message.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => message.remove(), 300);
    }, 3000);
  }
}

// Parallax Effect
class ParallaxEffect {
  constructor() {
    this.elements = document.querySelectorAll('.parallax');
    this.hero = document.querySelector('.hero');
    this.init();
  }

  init() {
    if (this.elements.length > 0 || this.hero) {
      window.addEventListener('scroll', () => this.handleScroll());
    }
    this.initFloatingCards();
    this.initButtonEffects();
  }

  handleScroll() {
    const scrolled = window.pageYOffset;
    
    this.elements.forEach(element => {
      const rate = scrolled * -0.5;
      element.style.transform = `translateY(${rate}px)`;
    });

    // Parallax effect for hero section
    if (this.hero) {
      const rate = scrolled * -0.5;
      this.hero.style.transform = `translateY(${rate}px)`;
    }
  }

  initFloatingCards() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
      // Add random delay for floating animation
      const delay = Math.random() * 2;
      card.style.animationDelay = `${delay}s`;
      
      // Add hover effects
      card.addEventListener('mouseenter', () => {
        card.classList.add('animate-float');
      });
      
      card.addEventListener('mouseleave', () => {
        setTimeout(() => {
          card.classList.remove('animate-float');
        }, 3000);
      });
    });
  }

  initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s ease-out;
          pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  }
}

// Loading Screen
class LoadingScreen {
  constructor() {
    this.init();
  }

  init() {
    // Remove loader both on DOMContentLoaded and window load to ensure it's removed
    const removeLoader = () => {
      const loader = document.querySelector('.loader');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
          if (loader.parentNode) {
            loader.parentNode.removeChild(loader);
          }
        }, 500);
      }
    };
    
    // Try to remove on DOMContentLoaded first (faster)
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', removeLoader);
    } else {
      // DOMContentLoaded already fired
      removeLoader();
    }
    
    // Also remove on window load as a fallback
    window.addEventListener('load', removeLoader);
  }
}

// Mouse Trail Effect
class MouseTrail {
  constructor() {
    this.trail = [];
    this.trailLength = 10;
    this.init();
  }

  init() {
    for (let i = 0; i < this.trailLength; i++) {
      const dot = document.createElement('div');
      dot.className = 'trail-dot';
      dot.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: ${1 - i / this.trailLength};
        transition: all 0.1s ease;
      `;
      document.body.appendChild(dot);
      this.trail.push(dot);
    }
    
    this.mouseX = 0;
    this.mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    
    this.updateTrail();
  }

  updateTrail() {
    this.trail.forEach((dot, index) => {
      const nextDot = this.trail[index + 1] || { offsetLeft: this.mouseX, offsetTop: this.mouseY };
      
      dot.style.left = nextDot.offsetLeft + 'px';
      dot.style.top = nextDot.offsetTop + 'px';
    });
    
    this.trail[0].style.left = this.mouseX + 'px';
    this.trail[0].style.top = this.mouseY + 'px';
    
    requestAnimationFrame(() => this.updateTrail());
  }
}

// Typing Effect
class TypingEffect {
  constructor() {
    this.init();
  }

  init() {
    const heroTitle = document.querySelector('.hero h1');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '2px solid var(--primary-color)';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        setTimeout(() => {
          heroTitle.style.borderRight = 'none';
        }, 1000);
      }
    };
    
    setTimeout(typeWriter, 1000);
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ThemeManager();
  new SmoothScroll();
  new CounterAnimation();
  new MobileMenu();
  new FormHandler();
  new ParallaxEffect();
  new LoadingScreen();
  new MouseTrail();
  new TypingEffect();
  
  // Add animation classes to elements
  document.querySelectorAll('.card, .section-title, .hero-content').forEach(el => {
    el.classList.add('animate-on-scroll');
  });
  
  // Add stagger animation to cards
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
  
  // Add entrance animations to navigation items
  const navItems = document.querySelectorAll('.nav-links li');
  navItems.forEach((item, index) => {
    item.style.animation = `slideInDown 0.5s ease ${index * 0.1}s both`;
  });
  
  // Enable animations only after everything is loaded
  window.addEventListener('load', () => {
    // Make sure images are loaded before enabling animations
    setTimeout(() => {
      document.body.classList.add('js-animation-ready');
      // Initialize animation observer after images are loaded
      new AnimationObserver();
    }, 500);
  });
});

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  .animate-on-scroll {
    opacity: 1; /* Start visible by default */
    transform: translateY(0); /* Start in final position */
    transition: all 0.6s ease-out;
  }
  
  /* Add animation only if JavaScript is enabled and working properly */
  .js-animation-ready .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
  }
  
  .animate-on-scroll.animated {
    opacity: 1;
    transform: translateY(0);
  }
  
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
  
  @keyframes slideInDown {
    from { transform: translateY(-30px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  
  @keyframes slideUp {
    to { transform: translateY(-100%); opacity: 0; }
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  
  @keyframes bounce {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  
  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  @keyframes ripple {
    to {
      transform: scale(2);
      opacity: 0;
    }
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }
  
  .btn.loading {
    pointer-events: none;
    opacity: 0.7;
  }
  
  .btn.success {
    transform: scale(1.05);
  }
  
  .animate-glow {
    box-shadow: 0 0 10px var(--primary-color);
  }
  
  .animate-pulse {
    animation: pulse 2s infinite;
  }
  
  .animate-float {
    animation: bounce 3s ease-in-out infinite;
  }
  
  .icon-bounce {
    animation: bounce 0.6s ease;
  }
  
  .loader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--bg-color);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    transition: opacity 0.5s ease;
  }
  
  .loader::after {
    content: '';
    width: 50px;
    height: 50px;
    border: 5px solid var(--border-color);
    border-top: 5px solid var(--primary-color);
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(animationStyles);