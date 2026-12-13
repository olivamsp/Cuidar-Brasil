/**
 * Cuidar Brasil - JavaScript Puro (Vanilla JS)
 * Interações leves, acessíveis e focadas no usuário
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initAccordions();
  initSimulator();
  initContactForm();
  initModals();
  initQuickAssessments();
});

/* ==========================================================================
   Header Sticky & Indicador de Navegação
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   Navegação Mobile
   ========================================================================== */
function initMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = isExpanded ? '' : 'hidden';
  });

  // Fechar ao clicar em link
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Fechar com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   Acordeons (FAQ & Diretrizes)
   ========================================================================== */
function initAccordions() {
  const accordions = document.querySelectorAll('.accordion-header');
  accordions.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      const isActive = item.classList.contains('active');
      
      // Opcional: fechar outros acordeons do mesmo grupo
      const parent = item.parentElement;
      if (parent) {
        parent.querySelectorAll('.accordion-item').forEach(sibling => {
          if (sibling !== item) sibling.classList.remove('active');
        });
      }

      item.classList.toggle('active', !isActive);
      header.setAttribute('aria-expanded', !isActive);
    });
  });
}

/* ==========================================================================
   Simulador Corporativo Interativo (Planos.html)
   Calcula colaboradores em dupla jornada de cuidado segundo IBGE/MTE
   ========================================================================== */
function initSimulator() {
  const numEmployeesInput = document.getElementById('sim-employees');
  const segmentSelect = document.getElementById('sim-segment');
  const estimatedCaregiversEl = document.getElementById('sim-caregivers-count');
  const estimatedHoursEl = document.getElementById('sim-hours-count');
  const recommendedPlanEl = document.getElementById('sim-recommended-plan');
  const planTagEl = document.getElementById('sim-plan-tag');

  if (!numEmployeesInput || !estimatedCaregiversEl) return;

  const calculate = () => {
    const employees = Math.max(10, parseInt(numEmployeesInput.value, 10) || 500);
    const segment = segmentSelect ? segmentSelect.value : 'geral';

    // Proporção de trabalhadores que acumulam funções de cuidado (estudos IBGE / Cuidar Brasil indicam 18% a 28%)
    let factor = 0.22;
    if (segment === 'saude') factor = 0.29; // Hospitais possuem maior sobrecarga emocional e feminina
    if (segment === 'educacao') factor = 0.26;
    if (segment === 'tecnologia') factor = 0.20;
    if (segment === 'financeiro') factor = 0.21;

    const estimatedCaregivers = Math.round(employees * factor);
    // Média de horas dedicadas ao cuidado fora do expediente (15 a 22h semanais)
    const totalWeeklyCareHours = estimatedCaregivers * 18;

    estimatedCaregiversEl.textContent = estimatedCaregivers.toLocaleString('pt-BR');
    if (estimatedHoursEl) {
      estimatedHoursEl.textContent = `${totalWeeklyCareHours.toLocaleString('pt-BR')} h/sem`;
    }

    if (recommendedPlanEl && planTagEl) {
      if (employees < 250) {
        recommendedPlanEl.textContent = 'Palestra Magna + Workshop Piloto';
        planTagEl.textContent = 'Plano Essencial';
      } else if (employees <= 800) {
        recommendedPlanEl.textContent = 'Programa Empresa que Cuida (90 Dias)';
        planTagEl.textContent = 'Plano de Desenvolvimento';
      } else {
        recommendedPlanEl.textContent = 'Programa Anual Empresa que Cuida (12 Meses com Comitê NR-1)';
        planTagEl.textContent = 'Plano Estratégico Corporativo';
      }
    }
  };

  numEmployeesInput.addEventListener('input', calculate);
  if (segmentSelect) {
    segmentSelect.addEventListener('change', calculate);
  }

  // Executa o cálculo inicial
  calculate();
}

/* ==========================================================================
   Formulário de Contato e Diagnóstico Comercial
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  // Máscara simples de telefone/whatsapp brasileiro
  const phoneInput = form.querySelector('input[type="tel"]');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
      if (!x[2]) {
        e.target.value = x[1];
      } else {
        e.target.value = !x[3] ? `(${x[1]}) ${x[2]}` : `(${x[1]}) ${x[2]}-${x[3]}`;
      }
    });
  }

  // Envio: abre o WhatsApp com a mensagem pronta (funciona sem servidor)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
    const errorBox = document.getElementById('contact-error');
    const required = ['contact-name', 'contact-company', 'contact-email', 'contact-phone'];
    const lgpd = document.getElementById('contact-lgpd');
    const missing = required.some(id => !val(id)) || (lgpd && !lgpd.checked);
    if (missing) {
      if (errorBox) errorBox.style.display = 'block';
      return;
    }
    if (errorBox) errorBox.style.display = 'none';

    const lines = [
      'Olá, Jaqueline! Gostaria de receber uma proposta de consultoria em riscos psicossociais (NR-01).',
      '',
      `Nome: ${val('contact-name')}`,
      `Empresa: ${val('contact-company')}`,
      val('contact-role') ? `Cargo: ${val('contact-role')}` : '',
      `E-mail: ${val('contact-email')}`,
      `Telefone: ${val('contact-phone')}`,
      `Colaboradores: ${val('contact-size')}`,
      `Interesse: ${val('contact-service')}`,
      val('contact-message') ? `Contexto: ${val('contact-message')}` : ''
    ].filter((l, i) => l !== '' || i === 1);

    const number = form.dataset.whatsapp;
    const url = `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });
}

/* ==========================================================================
   Modais Genéricos (E-book / Confirmação)
   ========================================================================== */
function initModals() {
  const modals = document.querySelectorAll('.modal-overlay');
  
  modals.forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    const actionBtn = modal.querySelector('.modal-action-close');

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (actionBtn) actionBtn.addEventListener('click', closeModal);

    // Clicar fora do card fecha o modal
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  });

  // Botões de gatilho para modal de e-book / material gratuito
  const triggerEbookBtns = document.querySelectorAll('[data-open-modal="ebook"]');
  const ebookModal = document.getElementById('modal-ebook');

  if (triggerEbookBtns && ebookModal) {
    triggerEbookBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        ebookModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
  }
}

/* ==========================================================================
   Rápida Autoavaliação do Cuidador (Micro-interação)
   ========================================================================== */
function initQuickAssessments() {
  const assessmentCards = document.querySelectorAll('.assessment-check-item');
  const resultBox = document.getElementById('assessment-feedback');
  if (!assessmentCards.length || !resultBox) return;

  const updateAssessment = () => {
    let checkedCount = 0;
    assessmentCards.forEach(item => {
      const checkbox = item.querySelector('input[type="checkbox"]');
      if (checkbox && checkbox.checked) checkedCount++;
    });

    if (checkedCount === 0) {
      resultBox.innerHTML = '<p>Selecione os fatores que você vivencia na sua rotina de cuidado para receber uma orientação preliminar.</p>';
    } else if (checkedCount <= 2) {
      resultBox.innerHTML = `
        <div style="color: var(--color-primary); font-weight: 600;">Sinais Iniciais de Cansaço</div>
        <p>Você já começa a sentir a pressão da rotina. Este é o momento ideal de prevenção e organização de limites.</p>
      `;
    } else if (checkedCount <= 4) {
      resultBox.innerHTML = `
        <div style="color: var(--color-accent-amber); font-weight: 700;">Alerta de Sobrecarga Moderada</div>
        <p>O cuidado está consumindo parte significativa da sua energia física e emocional. O Programa Cuidar sem se Perder ou a Comunidade Quem Cuida oferecem ferramentas de alívio e rede de apoio.</p>
      `;
    } else {
      resultBox.innerHTML = `
        <div style="color: var(--color-rose); font-weight: 700;">Nível Elevado de Exaustão</div>
        <p>Você está enfrentando sobrecarga crítica e risco de esgotamento. Lembre-se: cuidar do outro não significa abandonar a si mesmo. Busque uma rede de apoio e conheça nossa metodologia.</p>
      `;
    }
  };

  assessmentCards.forEach(item => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    if (checkbox) {
      checkbox.addEventListener('change', updateAssessment);
    }
  });
}
