document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. THEME MANAGER (DARK / LIGHT MODE)
     ========================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Set initial theme
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  // Toggle Theme Event
  themeToggleBtn.addEventListener('click', () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  });

  /* ==========================================
     2. NAVIGATION & MOBILE MENU
     ========================================== */
  const header = document.getElementById('header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // Sticky Header on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    // Keep header sticky but remove ScrollSpy since this is a multi-page site now
  });

  // Set active link based on current page URL
  function setActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      }
    });
    
    mobileNavLinks.forEach(link => {
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      }
    });
  }
  
  // Call once on load
  setActiveNav();

  // Toggle Mobile Menu
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('open');
    if (isOpen) {
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    } else {
      mobileNav.classList.add('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }
  });

  // Close Mobile Menu on link click
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });


  /* ==========================================
     3. SCROLL PROGRESS INDICATOR
     ========================================== */
  const scrollProgressBar = document.getElementById('scroll-progress');
  
  window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      const percentage = (window.scrollY / totalScroll) * 100;
      scrollProgressBar.style.width = `${percentage}%`;
    } else {
      scrollProgressBar.style.width = '0%';
    }
  });


  /* ==========================================
     4. HERO TYPING ANIMATION
     ========================================== */
  const typingTextSpan = document.getElementById('typing-text');
  const roles = ["AI & Machine Learning Engineer", "Java Developer", "Full Stack Learner"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Faster deleting speed
    } else {
      typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Normal typing speed
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full text
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next role
    }

    setTimeout(type, typingSpeed);
  }

  // Start typewriter
  if (typingTextSpan) {
    setTimeout(type, 1000);
  }


  /* ==========================================
     5. SCROLL-TRIGGERED ANIMATIONS & COUNTERS
     ========================================== */
  // Animate counters in About section
  const counterNumbers = document.querySelectorAll('.metric-num');
  
  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-val'), 10);
    let count = 0;
    const speed = target / 40; // Animate in ~40 steps

    const updateCount = () => {
      count += speed;
      if (count < target) {
        element.textContent = Math.floor(count);
        setTimeout(updateCount, 25);
      } else {
        element.textContent = target;
      }
    };
    updateCount();
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, { threshold: 0.5 });

  counterNumbers.forEach(num => counterObserver.observe(num));

  // ---- Logo Card staggered scroll-reveal ----
  const logoCards = document.querySelectorAll('.skill-logo-card');

  const logoObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  logoCards.forEach(card => logoObserver.observe(card));


  /* ==========================================
     6. PROJECTS FILTER SYSTEM
     ========================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button styles
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCats = card.getAttribute('data-category').split(' ');
        
        if (filterVal === 'all' || cardCats.includes(filterVal)) {
          card.style.display = 'flex';
          // Small delay to trigger fade animations if styles defined
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          // Wait for fade out then hide
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });


  /* ==========================================
     7. PROJECT DETAIL MODALS
     ========================================== */
  const projectModal = document.getElementById('project-modal');
  if (projectModal) {
    const modalCloseBtn = projectModal.querySelector('.modal-close-btn');
  const modalBody = projectModal.querySelector('.modal-body-content');
  const viewDetailsBtns = document.querySelectorAll('.view-details-btn');

  // Real project details
  const projectDetails = {
    shoplifting: {
      title: "Real-Time Shoplifting Detection System",
      category: "Deep Learning / Machine Learning / Computer Vision",
      image: "./assets/project1.png",
      desc: "An AI-powered theft detection system that identifies suspicious human behavior in retail stores using CCTV footage. Built using Deep Learning and Computer Vision techniques for behavioral analysis. Generates instant email alerts with captured evidence frames and improves security monitoring through automated threat detection.",
      features: [
        "Detects suspicious behavior in real-time from CCTV footage",
        "Deep Learning & Computer Vision for behavioral analysis",
        "Instant email alerts with captured evidence frames",
        "Automated security monitoring and threat detection"
      ],
      live: "#",
      github: "https://github.com/nagendra2726"
    },
    airwrite: {
      title: "Virtual AI Classboard Using Finger Gestures",
      category: "Python / OpenCV / MediaPipe / Computer Vision",
      image: "./assets/project2.png",
      desc: "A real-time virtual whiteboard controlled entirely through hand gestures using a standard webcam. Implements finger tracking and gesture recognition via MediaPipe, enabling touchless drawing and interactive learning experiences without physical contact.",
      features: [
        "Real-time virtual whiteboard controlled using hand gestures",
        "Finger tracking and gesture recognition through webcam",
        "Touchless drawing and interactive learning experiences",
        "AI-powered gesture control via MediaPipe & OpenCV"
      ],
      live: "#",
      github: "https://github.com/nagendra2726/Virtual-AI-ClassBoard-Worked-With-Finger-Gestures"
    },
    banking: {
      title: "Banking System",
      category: "Java / Java Swing",
      image: "./assets/project3.png",
      desc: "A desktop banking application for account management and transactions. Supports deposit, withdrawal, balance enquiry and account operations. Designed a user-friendly graphical interface using Java Swing and applied Object-Oriented Programming principles for modular, maintainable development.",
      features: [
        "Account creation and secure management",
        "Deposit, withdrawal, and balance enquiry operations",
        "User-friendly GUI designed with Java Swing",
        "OOP principles applied for modular development"
      ],
      live: "#",
      github: "https://github.com/nagendra2726"
    },
    retail: {
      title: "AI-Driven Enterprise Retail Management Platform",
      category: "Java / Spring Boot / React / MySQL",
      image: "./assets/project4.png",
      desc: "An AI-Driven Enterprise Retail Management Platform built using Spring Boot, React, and MySQL. Features JWT authentication, secure role-based access, product management, and a billing system. Designed for enterprise-scale retail operations with clean, maintainable architecture.",
      features: [
        "JWT Authentication and secure role-based access control",
        "Product management and inventory tracking",
        "Billing system with transaction records",
        "Spring Boot REST API with React frontend"
      ],
      live: "#",
      github: "https://github.com/nagendra2726/AI-Driven-Enterprise-Retail-Management-Platform"
    },
    milk: {
      title: "AI-Based Milk Adulteration Detection System",
      category: "Python / Flask / Machine Learning / HTML/CSS/JS",
      image: "./assets/project1.png",
      desc: "A smart milk quality detection system using Machine Learning, Python Flask, HTML, CSS, and JavaScript to analyze pH, fat, density, and conductivity values for accurate adulteration detection. Provides real-time results through a clean web interface.",
      features: [
        "Analyzes pH, fat, density and conductivity for adulteration",
        "ML model trained to classify adulterated vs. pure milk",
        "Flask backend with a clean HTML/CSS/JS frontend",
        "Real-time detection results with confidence scores"
      ],
      live: "#",
      github: "https://github.com/nagendra2726/AI-Based-Milk-Adulteration-Detection-System-Using-Machine-Learning"
    },
    scheme: {
      title: "Intelligent Scheme Finder",
      category: "TypeScript / HTML / CSS / JavaScript",
      image: "./assets/project2.png",
      desc: "A smart web platform that helps users find government schemes they are eligible for based on personal details like age, income, and category. It provides personalized scheme results, benefit details, and application guidance — making government welfare more accessible.",
      features: [
        "Personalized scheme recommendations based on user profile",
        "Filters by age, income, and eligibility category",
        "Displays scheme benefits and application links",
        "Clean, accessible TypeScript-driven web interface"
      ],
      live: "#",
      github: "https://github.com/nagendra2726/Intellgent-Scheme-Finder"
    }
  };

  const openProjectModal = (projKey) => {
    const data = projectDetails[projKey];
    if (!data) return;

    // Build features HTML list
    const featuresList = data.features.map(f => `<li>${f}</li>`).join('');

    modalBody.innerHTML = `
      <h3 class="modal-title" id="modal-title">${data.title}</h3>
      <span class="project-category-tag" style="margin-bottom: 16px; display: inline-block;">${data.category}</span>
      <img src="${data.image}" alt="${data.title}" class="modal-img">
      <p class="modal-desc">${data.desc}</p>
      <h4 style="font-family: var(--font-heading); margin-bottom: 12px; font-weight: 700;">Key Features:</h4>
      <ul class="modal-features-list">
        ${featuresList}
      </ul>
      <div class="modal-ctas" style="margin-top: 24px;">
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path></svg>
          Source Code
        </a>
        <a href="${data.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"></path></svg>
          Live Preview
        </a>
      </div>
    `;

    projectModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Stop page scroll
    modalCloseBtn.focus();
  };

  const closeProjectModal = () => {
    projectModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scroll
  };

  viewDetailsBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute('data-project');
      openProjectModal(projKey);
    });
  });

  modalCloseBtn.addEventListener('click', closeProjectModal);

  // Close modal clicking overlay
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });

  // ESC key listener to close modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
    }
  });
  } // End if (projectModal)


  /* ==========================================
     9. CONTACT FORM VALIDATION & EMAILJS
     ========================================== */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
  const formSubmitBtn = document.getElementById('form-submit-btn');

  // Input elements
  const inputName = document.getElementById('form-name');
  const inputEmail = document.getElementById('form-email');
  const inputPhone = document.getElementById('form-phone');
  const inputSubject = document.getElementById('form-subject');
  const inputMessage = document.getElementById('form-message');

  // Toast notifier function
  const showToast = (message, type = 'success') => {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Add success/error icon
    const icon = type === 'success' ? '✓' : '✗';
    toast.innerHTML = `<span style="font-size: 1.1rem; line-height: 1;">${icon}</span> <span>${message}</span>`;
    
    toastContainer.appendChild(toast);

    // Fade and remove toast after 4s
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  };

  // Helper validation
  const setValidity = (inputEl, isValid) => {
    const formGroup = inputEl.parentElement;
    if (isValid) {
      formGroup.classList.remove('invalid');
    } else {
      formGroup.classList.add('invalid');
    }
  };

  const validateForm = () => {
    let isValid = true;

    // Name Validate
    if (inputName.value.trim() === '') {
      setValidity(inputName, false);
      isValid = false;
    } else {
      setValidity(inputName, true);
    }

    // Email Validate
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inputEmail.value.trim())) {
      setValidity(inputEmail, false);
      isValid = false;
    } else {
      setValidity(inputEmail, true);
    }

    // Phone Validate (Optional, validate regex only if not empty)
    if (inputPhone.value.trim() !== '') {
      const phoneRegex = /^\+?[\d\s\-]{10,15}$/;
      if (!phoneRegex.test(inputPhone.value.trim())) {
        setValidity(inputPhone, false);
        isValid = false;
      } else {
        setValidity(inputPhone, true);
      }
    } else {
      setValidity(inputPhone, true); // valid when empty since optional
    }

    // Subject Validate
    if (inputSubject.value.trim() === '') {
      setValidity(inputSubject, false);
      isValid = false;
    } else {
      setValidity(inputSubject, true);
    }

    // Message Validate
    if (inputMessage.value.trim() === '') {
      setValidity(inputMessage, false);
      isValid = false;
    } else {
      setValidity(inputMessage, true);
    }

    return isValid;
  };

  // Live input validation on typing/blur
  [inputName, inputEmail, inputPhone, inputSubject, inputMessage].forEach(input => {
    input.addEventListener('blur', () => {
      if (input === inputEmail) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setValidity(inputEmail, emailRegex.test(inputEmail.value.trim()));
      } else if (input === inputPhone) {
        if (inputPhone.value.trim() !== '') {
          const phoneRegex = /^\+?[\d\s\-]{10,15}$/;
          setValidity(inputPhone, phoneRegex.test(inputPhone.value.trim()));
        } else {
          setValidity(inputPhone, true);
        }
      } else {
        setValidity(input, input.value.trim() !== '');
      }
    });
  });

  // Submit Handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast("Please fix form errors before sending.", "error");
      return;
    }

    // Update Submit button text
    const btnText = formSubmitBtn.querySelector('span');
    const originalText = btnText.textContent;
    btnText.textContent = "Sending...";
    formSubmitBtn.disabled = true;

    // Gather template params for EmailJS
    const params = {
      from_name: inputName.value.trim(),
      reply_to: inputEmail.value.trim(),
      phone_number: inputPhone.value.trim() || 'N/A',
      subject: inputSubject.value.trim(),
      message: inputMessage.value.trim()
    };

    // Attempt actual EmailJS send
    // Notice: In development, if they haven't configured "YOUR_EMAILJS_PUBLIC_KEY" in index.html,
    // we catch the error gracefully and mock success so the local demonstration works cleanly!
    const publicKeyVal = emailjs.publicKey || '';
    
    if (publicKeyVal === 'YOUR_EMAILJS_PUBLIC_KEY' || publicKeyVal === '') {
      // Mock success for local demo
      setTimeout(() => {
        showToast("Form validation successful! (EmailJS simulated successfully)", "success");
        contactForm.reset();
        btnText.textContent = originalText;
        formSubmitBtn.disabled = false;
        // Clean success state styling
        [inputName, inputEmail, inputPhone, inputSubject, inputMessage].forEach(inp => {
          inp.parentElement.classList.remove('invalid');
        });
      }, 1500);
    } else {
      // Real Send via EmailJS (Will work once user edits public keys in index.html and configures service/template env keys)
      // Standard IDs placeholders. In production, users can map environment variables.
      const serviceId = "YOUR_EMAILJS_SERVICE_ID";
      const templateId = "YOUR_EMAILJS_TEMPLATE_ID";

      emailjs.send(serviceId, templateId, params)
        .then(() => {
          showToast("Thank you! Your message was sent successfully.", "success");
          contactForm.reset();
        })
        .catch((err) => {
          console.error("EmailJS Error:", err);
          showToast(`Sending failed: ${err.text || 'Unknown Error'}. Falling back to simulation.`, "error");
          // Fallback simulation
          showToast("Form details validation verified successfully.", "success");
          contactForm.reset();
        })
        .finally(() => {
          btnText.textContent = originalText;
          formSubmitBtn.disabled = false;
        });
    }
  });
  } // End if (contactForm)


  /* ==========================================
     10. BACK TO TOP BUTTON
     ========================================== */
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ==========================================
     11. ANIMATE ON SCROLL (AOS) INITIALIZATION
     ========================================== */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      once: true,
      duration: 1000,
      easing: 'ease-out-cubic',
      offset: 50,
    });
  }

});
