document.addEventListener('DOMContentLoaded', () => {
  if (typeof ESSENZA_DATA !== 'undefined') {
    const waBase = "https://wa.me";

    // 1. Missão, Visão e Valores
    const mvvContainer = document.getElementById('mvvContainer');
    if (mvvContainer) {
      mvvContainer.innerHTML = ESSENZA_DATA.mvv.map(item => `
        <article class="mvv-card">
          <div class="mvv-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${item.icon}</svg>
          </div>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `).join('');
    }

    // 2. Médicos Fundadores
    const foundersContainer = document.getElementById('foundersContainer');
    if (foundersContainer) {
      foundersContainer.innerHTML = ESSENZA_DATA.founders.map(doc => {
        const waUrl = waBase + encodeURIComponent(doc.ctaMsg);
        const badgeHtml = doc.instagram
          ? `<a href="${doc.instagram}" target="_blank" rel="noopener noreferrer" class="social-pill" data-sound="click"><span>${doc.instagramHandle}</span></a>`
          : `<span class="schedule-badge">${doc.badgeText}</span>`;

        return `
          <article class="founder-card">
            <div class="founder-media">
              <img src="${doc.photo}" alt="${doc.name} - ${doc.crm}" onerror="this.style.display='none'; this.parentElement.classList.add('img-placeholder');">
              <span class="crm-badge">${doc.crm}</span>
            </div>
            <div class="founder-body">
              <div class="founder-top">
                <div><span class="role-label">${doc.role}</span><h3 class="founder-name">${doc.name}</h3></div>
                ${badgeHtml}
              </div>
              <p class="founder-bio">${doc.bio}</p>
              <ul class="focus-tags">${doc.tags.map(t => `<li>${t}</li>`).join('')}</ul>
              <div class="accordion-group">
                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" aria-expanded="false">
                    <span>${doc.accordionTitle}</span>
                    <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div class="accordion-panel">
                    <div class="accordion-content">
                      <ul class="credentials-list">${doc.credentials.map(c => `<li><strong>${c.title}</strong><span>${c.desc}</span></li>`).join('')}</ul>
                    </div>
                  </div>
                </div>
              </div>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full" data-sound="click">${doc.ctaText}</a>
            </div>
          </article>
        `;
      }).join('');
    }

    // 3. Serviços e Procedimentos
    const servicesAccordion = document.getElementById('servicesAccordion');
    if (servicesAccordion) {
      servicesAccordion.innerHTML = ESSENZA_DATA.services.map(srv => `
        <div class="service-item">
          <button type="button" class="service-trigger" aria-expanded="false">
            <div class="service-title-wrap"><span class="service-num">${srv.num}</span><h3>${srv.title}</h3></div>
            <span class="service-plus" aria-hidden="true">+</span>
          </button>
          <div class="service-panel"><div class="service-content"><p>${srv.desc}</p></div></div>
        </div>
      `).join('');
    }

    // 4. Equipe Multidisciplinar
    const teamContainer = document.getElementById('teamContainer');
    if (teamContainer) {
      teamContainer.innerHTML = ESSENZA_DATA.team.map(member => `
        <article class="team-card">
          <div class="team-photo"><img src="${member.photo}" alt="${member.name}" onerror="this.style.display='none'; this.parentElement.classList.add('img-placeholder');"></div>
          <div class="team-info">
            <span class="team-role">${member.role}</span>
            <h3>${member.name}</h3>
            <p class="team-desc">${member.desc}</p>
            <ul class="team-list">${member.items.map(i => `<li>${i}</li>`).join('')}</ul>
            ${member.instagram ? `<a href="${member.instagram}" target="_blank" rel="noopener noreferrer" class="team-link" data-sound="click">${member.handle}</a>` : ''}
          </div>
        </article>
      `).join('');
    }
    // 5. Contato, Redes e Mapa de Terenos
    const generalWaUrl = waBase + encodeURIComponent("Olá! Gostaria de agendar uma consulta na Clínica Essenza.");
    document.querySelectorAll('.js-wa-general').forEach(btn => {
      btn.setAttribute('href', generalWaUrl);
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    });

    const contactInfo = document.getElementById('contactInfoContainer');
    if (contactInfo) {
      contactInfo.innerHTML = `
        <div class="info-row">
          <div class="info-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div>
          <div><strong>Endereço</strong><p>Rua Dom Aquino, 215 – Centro<br>Terenos – Mato Grosso do Sul | CEP: 79190-003</p></div>
        </div>
        <div class="info-row">
          <div class="info-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div>
          <div><strong>Horário de Funcionamento</strong><p>Segunda a Sábado: atendimento preferencialmente com hora marcada (horários variam conforme o profissional).<br>Domingo: Fechado.</p></div>
        </div>
        <div class="info-row">
          <div class="info-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>
          <div><strong>Canais Oficiais</strong><p>WhatsApp: <a href="${generalWaUrl}" target="_blank" rel="noopener noreferrer" data-sound="click">+55 (67) 99910-6817</a><br>E-mail: <a href="mailto:Essenza.ms@gmail.com">Essenza.ms@gmail.com</a></p></div>
        </div>
      `;
    }

    const socialBar = document.getElementById('socialBarContainer');
    if (socialBar) {
      socialBar.innerHTML = `
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" data-sound="click">Instagram @essenza.terenosms</a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" data-sound="click">Facebook Essenza Terenos</a>
      `;
    }

               const mapContainer = document.getElementById('mapContainer');
    if (mapContainer) {
      const addr = encodeURIComponent('Rua Dom Aquino, 215, Terenos - MS, 79190-003');
      const mapUrl = 'https://google.com' + addr + '&t=&z=16&ie=UTF8&iwloc=&output=embed';
      mapContainer.innerHTML = '<iframe title="Mapa Clínica Essenza" src="' + mapUrl + '" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>';
    }


  // 6. Motor de Audio Sutil (Web Audio API)
  class EssenzaAudioEngine {
    constructor() { this.ctx = null; this.enabled = true; }
    init() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) this.ctx = new AudioContext();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    }
    playClick() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.045);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.05);
    }
    playAccordion(isOpening) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isOpening ? 260 : 380, now);
      osc.frequency.exponentialRampToValueAtTime(isOpening ? 420 : 220, now + 0.09);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.095);
    }
    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) this.playClick();
      return this.enabled;
    }
  }

  const audioEngine = new EssenzaAudioEngine();
  const audioToggle = document.getElementById('audioToggle');
  if (audioToggle) {
    const iconOn = audioToggle.querySelector('.icon-sound-on');
    const iconOff = audioToggle.querySelector('.icon-sound-off');
    audioToggle.addEventListener('click', () => {
      const isEnabled = audioEngine.toggle();
      iconOn.style.display = isEnabled ? 'block' : 'none';
      iconOff.style.display = isEnabled ? 'none' : 'block';
    });
  }

  document.body.addEventListener('click', (e) => {
    if (e.target.closest('[data-sound="click"]')) audioEngine.playClick();
  });

  // 7. Acordeones, Menú Móvil y Modal LGPD
  function setupAccordion(triggerSelector, itemSelector, panelSelector, singleOpen = false) {
    document.querySelectorAll(triggerSelector).forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest(itemSelector);
        const panel = item.querySelector(panelSelector);
        const isOpen = item.classList.contains('is-open');
        if (singleOpen && !isOpen) {
          document.querySelectorAll(itemSelector).forEach((other) => {
            if (other !== item && other.classList.contains('is-open')) {
              other.classList.remove('is-open');
              other.querySelector(triggerSelector).setAttribute('aria-expanded', 'false');
              other.querySelector(panelSelector).style.maxHeight = null;
            }
          });
        }
        if (isOpen) {
          item.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          panel.style.maxHeight = null;
          audioEngine.playAccordion(false);
        } else {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
          audioEngine.playAccordion(true);
        }
      });
    });
  }

  setupAccordion('.accordion-trigger', '.accordion-item', '.accordion-panel', false);
  setupAccordion('.service-trigger', '.service-item', '.service-panel', true);

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mainNav.classList.toggle('is-open');
      audioEngine.playClick();
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('is-open');
      });
    });
  }

  const privacyModal = document.getElementById('privacyModal');
  const openPrivacyBtn = document.getElementById('openPrivacyModal');
  const closePrivacyBtn = document.getElementById('closePrivacyModal');
  if (privacyModal && openPrivacyBtn && closePrivacyBtn) {
    openPrivacyBtn.addEventListener('click', () => { privacyModal.classList.add('is-visible'); privacyModal.setAttribute('aria-hidden', 'false'); });
    closePrivacyBtn.addEventListener('click', () => { privacyModal.classList.remove('is-visible'); privacyModal.setAttribute('aria-hidden', 'true'); });
    privacyModal.addEventListener('click', (e) => { if (e.target === privacyModal) { privacyModal.classList.remove('is-visible'); privacyModal.setAttribute('aria-hidden', 'true'); } });
  }
});
