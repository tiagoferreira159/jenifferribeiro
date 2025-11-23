/**
 * Dra. Jeniffer Ribeiro - Website Scripts OTIMIZADO
 */

// Inicialização rápida
document.addEventListener('DOMContentLoaded', function() {
  initializeScrollAnimations();
  initializeSmoothScrolling();
  initializeCounters();
});

/**
 * Animações de Scroll simplificadas
 */
function initializeScrollAnimations() {
  function handleScrollAnimation() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isVisible && !el.classList.contains('visible')) {
        el.classList.add('visible');
      }
    });
  }

  // Throttled scroll handler para performance
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(function() {
        handleScrollAnimation();
        ticking = false;
      });
      ticking = true;
    }
  });
  
  // Executar uma vez no load
  handleScrollAnimation();
}

/**
 * Smooth Scrolling
 */
function initializeSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Contador Animado Simples
 */
function initializeCounters() {
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 1500; // Mais rápido
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  }

  // Observer mais simples
  const counters = document.querySelectorAll('.achievement-number');
  if (counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
  }
}

/**
 * Funções utilitárias globais
 */
window.DraJenifferSite = {
  openWhatsApp: function() {
    const number = '5585996957251';
    const message = encodeURIComponent('Olá! Gostaria de agendar uma consulta com a Dra. Jeniffer Ribeiro.');
    window.open(`https://wa.me/${number}?text=${message}`, '_blank');
  }
};