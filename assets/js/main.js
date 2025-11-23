/**
 * Dra. Jeniffer Ribeiro - Website Scripts
 * Arquivo principal de JavaScript para interatividade do site
 */

// Configurações globais
const CONFIG = {
  LOADING_DELAY: 500,
  ANIMATION_DURATION: 800,
  COUNTER_DURATION: 2000,
  CAROUSEL_INTERVAL: 4000
};

/**
 * Inicialização do site - versão simplificada e segura
 */
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM carregado - inicializando site...');
  
  // Remover loading screen imediatamente se houver problemas
  setTimeout(() => {
    removeLoadingScreen();
  }, 100);
  
  // Inicializar funcionalidades básicas
  try {
    initializeSmoothScrolling();
    initializeScrollAnimations();
    initializeCounters();
    optimizeCarouselImages(); // Otimizar imagens do carrossel
    initializeMobileNavigation(); // Navegação mobile melhorada
    initializeBackToTop(); // Botão voltar ao topo
    console.log('Site inicializado com sucesso!');
  } catch (error) {
    console.error('Erro na inicialização:', error);
  }
});

// Garantir que o loading seja removido quando a página carregar
window.addEventListener('load', function() {
  console.log('Página totalmente carregada');
  setTimeout(() => {
    removeLoadingScreen();
  }, CONFIG.LOADING_DELAY);
});

/**
 * Remover Loading Screen de forma segura
 */
function removeLoadingScreen() {
  const loadingElement = document.getElementById('loading');
  if (loadingElement) {
    console.log('Removendo loading screen...');
    loadingElement.style.opacity = '0';
    setTimeout(() => {
      loadingElement.style.display = 'none';
      console.log('Loading screen removido');
    }, 300);
  }
}

/**
 * Smooth Scrolling
 */
function initializeSmoothScrolling() {
  const anchors = document.querySelectorAll('a[href^="#"]');
  console.log(`Inicializando smooth scroll para ${anchors.length} links`);
  
  anchors.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      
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
 * Animações de Scroll - versão otimizada SEM DELAY
 */
function initializeScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  console.log(`Inicializando animações para ${elements.length} elementos`);
  
  if (elements.length === 0) return;

  // Função para verificar visibilidade - ATIVA MAIS CEDO
  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    // Ativar quando 20% do elemento estiver visível
    return (
      rect.top <= windowHeight * 0.8 && // Ativa mais cedo
      rect.bottom >= 0
    );
  }

  // Handler de scroll
  function handleScroll() {
    elements.forEach(el => {
      if (isInViewport(el) && !el.classList.contains('visible')) {
        el.classList.add('visible');
      }
    });
  }

  // Executar imediatamente e no scroll
  handleScroll();
  window.addEventListener('scroll', handleScroll);
  
  // Ativar elementos já visíveis na carga (seção "Sobre" por exemplo)
  setTimeout(() => {
    handleScroll();
  }, 100);
}

/**
 * Contador Animado - versão robusta com suporte para "MAIS DE X MIL"
 */
function initializeCounters() {
  const counters = document.querySelectorAll('.achievement-number, .achievement-main-number');
  console.log(`Inicializando ${counters.length} contadores`);
  
  if (counters.length === 0) return;

  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target') || '0');
    if (target === 0) return;
    
    const duration = CONFIG.COUNTER_DURATION;
    const increment = target / (duration / 16);
    let current = 0;
    
    // Função para formatar números - UX MODERNA
    function formatNumber(num) {
      const value = Math.floor(num);
      
      // Para números grandes (+4000 pacientes)
      if (target >= 1000) {
        if (value >= 1000) {
          return '+' + value.toLocaleString('pt-BR');
        } else {
          return value.toString();
        }
      }
      
      // Para percentual (98%)
      if (element.getAttribute('data-target') === '98') {
        return value + '%';
      }
      
      // Para horas (40h)
      if (element.getAttribute('data-target') === '40') {
        return value + 'h';
      }
      
      // Para anos (+3)
      if (element.getAttribute('data-target') === '3') {
        return '+' + value;
      }
      
      // Padrão
      return value.toString();
    }
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = formatNumber(target);
        clearInterval(timer);
      } else {
        element.textContent = formatNumber(current);
      }
    }, 16);
  }

  // Usar Intersection Observer se disponível, senão fallback
  if (window.IntersectionObserver) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
  } else {
    // Fallback para navegadores antigos
    counters.forEach(counter => {
      setTimeout(() => animateCounter(counter), 1000);
    });
  }
}

/**
 * Funções de utilidade
 */
function openScheduleModal() {
  const whatsappNumber = '5585996957251';
  const message = encodeURIComponent('Olá! Gostaria de agendar uma consulta com a Dra. Jeniffer Ribeiro.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
  
  window.open(whatsappUrl, '_blank');
}

// Remover loading se estiver travado após 3 segundos
setTimeout(() => {
  const loading = document.getElementById('loading');
  if (loading && loading.style.display !== 'none') {
    console.warn('Loading travado - removendo força');
    removeLoadingScreen();
  }
}, 3000);

/**
 * ===== SISTEMA INTELIGENTE DE CARROSSEL =====
 * Detecta automaticamente formato da imagem e aplica comportamento adequado:
 * - Portrait (retrato): blur background + imagem centralizada
 * - Landscape (paisagem): apenas a imagem preenchendo toda área
 */
function optimizeCarouselImages() {
  const carouselItems = document.querySelectorAll('.carousel-item');
  console.log(`Detectando formato de ${carouselItems.length} imagens do carrossel...`);
  
  carouselItems.forEach((item, index) => {
    const img = item.querySelector('img');
    if (!img) return;
    
    // Função para detectar formato e aplicar comportamento
    const detectFormatAndApply = () => {
      const naturalWidth = img.naturalWidth;
      const naturalHeight = img.naturalHeight;
      
      if (naturalWidth === 0 || naturalHeight === 0) {
        console.warn(`Slide ${index + 1}: Dimensões da imagem inválidas`);
        return;
      }
      
      const aspectRatio = naturalWidth / naturalHeight;
      const isLandscape = aspectRatio > 1.2; // Se largura > 1.2x altura = paisagem
      
      // Limpar classes anteriores
      item.classList.remove('landscape', 'portrait');
      
      if (isLandscape) {
        // COMPORTAMENTO PAISAGEM
        item.classList.add('landscape');
        console.log(`Slide ${index + 1}: PAISAGEM (${naturalWidth}x${naturalHeight}) - Ratio: ${aspectRatio.toFixed(2)}`);
      } else {
        // COMPORTAMENTO RETRATO
        item.classList.add('portrait');
        console.log(`Slide ${index + 1}: RETRATO (${naturalWidth}x${naturalHeight}) - Ratio: ${aspectRatio.toFixed(2)}`);
      }
    };
    
    // Aguardar carregamento da imagem
    img.onload = function() {
      detectFormatAndApply();
    };
    
    // Se a imagem já está carregada
    if (img.complete && img.naturalWidth > 0) {
      detectFormatAndApply();
    }
  });
  
  console.log('Sistema de detecção automática de formato ativado!');
}

/**
 * Função para configurar manualmente um slide específico (se necessário)
 */
function setCarouselImageMethod(slideIndex, blurIntensity = 15, brightness = 0.3) {
  const carouselItems = document.querySelectorAll('.carousel-item');
  const item = carouselItems[slideIndex];
  
  if (!item) return;
  
  const img = item.querySelector('img');
  if (!img) return;
  
  // Aplicar configurações customizadas
  item.style.backgroundImage = `url('${img.src}')`;
  
  // Atualizar CSS do ::before via variáveis CSS
  item.style.setProperty('--blur-intensity', `${blurIntensity}px`);
  item.style.setProperty('--bg-brightness', brightness);
}

/**
 * ===== NAVEGAÇÃO MOBILE MELHORADA =====
 * Navegação suave com fechamento automático do menu
 */
function initializeMobileNavigation() {
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const navbarToggler = document.querySelector('.navbar-toggler');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Se for um link interno (começando com #)
      if (href && href.startsWith('#')) {
        e.preventDefault();
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          // Fechar menu mobile
          if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
              hide: true
            });
          }
          
          // Scroll suave para a seção
          setTimeout(() => {
            const offsetTop = targetElement.offsetTop - 100; // Compensar navbar fixa
            
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
          }, 300); // Aguardar menu fechar
        }
      }
    });
  });
  
  console.log('Navegação mobile otimizada inicializada');
}

/**
 * ===== BOTÃO VOLTAR AO TOPO =====
 * Controla visibilidade e funcionalidade do botão
 */
function initializeBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (!backToTopBtn) {
    console.warn('Botão voltar ao topo não encontrado');
    return;
  }
  
  // Controlar visibilidade baseado no scroll
  function toggleButtonVisibility() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const showAfter = 300; // Mostrar após 300px de scroll
    
    if (scrollPosition > showAfter) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }
  
  // Função de scroll suave para o topo
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  
  // Event listeners
  window.addEventListener('scroll', toggleButtonVisibility);
  backToTopBtn.addEventListener('click', scrollToTop);
  
  // Verificar posição inicial
  toggleButtonVisibility();
  
  console.log('Botão voltar ao topo inicializado');
}

// Exportar para acesso global
window.DraJenifferSite = {
  openScheduleModal,
  removeLoadingScreen,
  optimizeCarouselImages,
  setCarouselImageMethod,
  initializeMobileNavigation,
  initializeBackToTop
};