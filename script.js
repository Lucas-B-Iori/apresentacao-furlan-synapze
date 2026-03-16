/* ===== FURLAN × SYNAPZEAI — Premium Presentation Script ===== */

// ── Custom Cursor ──
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});
setInterval(() => {
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
}, 10);
document.querySelectorAll('button,a,.faq-item,.module-card,.inv-option,.phase,.team-card,.stack-pill').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '20px'; cursor.style.height = '20px';
    ring.style.width = '50px'; ring.style.height = '50px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '12px'; cursor.style.height = '12px';
    ring.style.width = '36px'; ring.style.height = '36px';
  });
});

// ── Progress Bar ──
const pb = document.getElementById('progress-bar');
document.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  pb.style.width = pct + '%';
});

// ── Scroll Reveal ──
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── Counter Animation ──
function animateCount(el, target) {
  let start = 0;
  const dur = 2000;
  const step = target / dur * 16;
  const t = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(t); }
    el.textContent = Math.floor(start).toLocaleString('pt-BR');
  }, 16);
}
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(el => {
        animateCount(el, parseInt(el.dataset.target));
      });
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.hero-stats').forEach(el => countObs.observe(el));

// ── Timeline Bar Animation ──
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.timeline-bar-fill').forEach(b => {
        b.style.width = b.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.timeline-bars').forEach(el => barObs.observe(el));

// ── Skill Bar Animation ──
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.team-grid').forEach(el => skillObs.observe(el));

// ── FAQ Toggle ──
function toggleFaq(el) {
  const wasOpen = el.classList.contains('open');
  // Close all in same panel
  el.closest('.faq-grid').querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) el.classList.add('open');
}

// ── FAQ Tabs ──
document.querySelectorAll('.faq-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.faq-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.faq-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    const panel = document.getElementById('faq-' + target);
    if (panel) {
      panel.classList.add('active');
      // Re-observe reveals inside newly visible panel
      panel.querySelectorAll('.reveal').forEach(el => {
        el.classList.remove('visible');
        revealObs.observe(el);
      });
    }
  });
});

// ── Particles ──
const pc = document.getElementById('particles');
if (pc) {
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--drift', (Math.random() - 0.5) * 2);
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
    pc.appendChild(p);
  }
}

// ── AI Chat Demo ──
const chatResponses = {
  'Tenho um Gol G5 2010. Preciso do amortecedor dianteiro.':
    '🔍 Verificando compatibilidade...\n\n✅ Encontrei 3 opções para o Gol G5 2010:\n\n1. Monroe OESpectrum — R$189,90 (par)\n2. Sachs SX — R$234,00 (par)\n3. Cofap GT — R$167,50 (par)\n\nTodos em estoque! Quer o link de pagamento? Entrega SP em 1–2 dias úteis. 🚚',
  'Qual o prazo de entrega para São Paulo?':
    '📦 Para São Paulo (capital):\n\n• PAC: 3–5 dias úteis\n• SEDEX: 1–2 dias úteis\n• Transportadora (peças grandes): 1–3 dias úteis\n\nFrete calculado automaticamente no checkout. Quer verificar alguma peça específica?',
  'Quero rastrear meu pedido #12847':
    '🔍 Buscando pedido #12847...\n\n✅ Pedido encontrado!\nStatus: Em trânsito 🚚\nTransportadora: Correios SEDEX\nCódigo: BR183729842BR\n\nÚltima atualização: Objeto saiu da unidade de distribuição em SP — 14/03 às 09:47\n\nPrevisão de entrega: Hoje até 20h 📦',
  'Vocês parcelam em quantas vezes?':
    '💳 Sim! Aceitamos:\n\n• PIX — à vista com confirmação imediata\n• Cartão de crédito — até 12× (juros da operadora)\n• Boleto bancário — à vista\n\nNo site próprio: parcelamento configurável por produto. Compras acima de R$200 têm frete grátis para SP! 😊'
};

function sendChat(msg) {
  const msgs = document.getElementById('chat-messages');
  const typing = document.getElementById('chat-typing');
  const btns = document.getElementById('chat-buttons');
  // User message
  const um = document.createElement('div');
  um.className = 'chat-msg';
  um.style.textAlign = 'right';
  um.innerHTML = `<div class="chat-bubble user">${msg}</div>`;
  msgs.appendChild(um);
  typing.style.display = 'block';
  msgs.scrollTop = msgs.scrollHeight;
  btns.style.opacity = '0.4';
  btns.style.pointerEvents = 'none';
  setTimeout(() => {
    typing.style.display = 'none';
    const r = chatResponses[msg] || 'Obrigado pela pergunta! Um de nossos especialistas vai te responder em breve. 😊';
    const bm = document.createElement('div');
    bm.className = 'chat-msg';
    bm.innerHTML = `<div class="chat-bubble bot" style="white-space:pre-line">${r}</div>`;
    msgs.appendChild(bm);
    msgs.scrollTop = msgs.scrollHeight;
    btns.style.opacity = '1';
    btns.style.pointerEvents = 'auto';
  }, 1800);
}
