document.addEventListener('DOMContentLoaded', function () {
  function toHttps(path) {
    if (!path) return '';
    return path.indexOf('http') === 0 ? path : 'https://' + path;
  }

  if (typeof ESSENZA_DATA !== 'undefined') {
    var waBase = toHttps(ESSENZA_DATA.links.whatsappBase);

    var mvvContainer = document.getElementById('mvvContainer');
    if (mvvContainer) {
      mvvContainer.innerHTML = ESSENZA_DATA.mvv.map(function (item) {
        return '<article class="mvv-card">' +
          '<div class="mvv-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' + item.icon + '</svg></div>' +
          '<h3>' + item.title + '</h3>' +
          '<p>' + item.text + '</p>' +
        '</article>';
      }).join('');
    }

    var foundersContainer = document.getElementById('foundersContainer');
    if (foundersContainer) {
      foundersContainer.innerHTML = ESSENZA_DATA.founders.map(function (doc) {
        var waUrl = waBase + encodeURIComponent(doc.ctaMsg);
        var badgeHtml = doc.instagram
          ? '<a href="' + toHttps(doc.instagram) + '" target="_blank" rel="noopener noreferrer" class="social-pill" data-sound="click"><span>' + doc.instagramHandle + '</span></a>'
          : '<span class="schedule-badge">' + doc.badgeText + '</span>';

        var tagsHtml = doc.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('');
        var credHtml = doc.credentials.map(function (c) {
          return '<li><strong>' + c.title + '</strong><span>' + c.desc + '</span></li>';
        }).join('');

        return '<article class="founder-card">' +
          '<div class="founder-media">' +
            '<img src="' + doc.photo + '" alt="' + doc.name + '" onerror="this.style.display=\'none\'; this.parentElement.classList.add(\'img-placeholder\');">' +
            '<span class="crm-badge">' + doc.crm + '</span>' +
          '</div>' +
          '<div class="founder-body">' +
            '<div class="founder-top">' +
              '<div><span class="role-label">' + doc.role + '</span><h3 class="founder-name">' + doc.name + '</h3></div>' +
              badgeHtml +
            '</div>' +
            '<p class="founder-bio">' + doc.bio + '</p>' +
            '<ul class="focus-tags">' + tagsHtml + '</ul>' +
            '<div class="accordion-group">' +
              '<div class="accordion-item">' +
                '<button type="button" class="accordion-trigger" aria-expanded="false">' +
                  '<span>' + doc.accordionTitle + '</span>' +
                  '<svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
                '</button>' +
                '<div class="accordion-panel"><div class="accordion-content"><ul class="credentials-list">' + credHtml + '</ul></div></div>' +
              '</div>' +
            '</div>' +
            '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full" data-sound="click">' + doc.ctaText + '</a>' +
          '</div>' +
        '</article>';
      }).join('');
    }

    var servicesAccordion = document.getElementById('servicesAccordion');
    if (servicesAccordion) {
      servicesAccordion.innerHTML = ESSENZA_DATA.services.map(function (srv) {
        return '<div class="service-item">' +
          '<button type="button" class="service-trigger" aria-expanded="false">' +
            '<div class="service-title-wrap"><span class="service-num">' + srv.num + '</span><h3>' + srv.title + '</h3></div>' +
            '<span class="service-plus" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="service-panel"><div class="service-content"><p>' + srv.desc + '</p></div></div>' +
        '</div>';
      }).join('');
    }

    var teamContainer = document.getElementById('teamContainer');
    if (teamContainer) {
      teamContainer.innerHTML = ESSENZA_DATA.team.map(function (member) {
        var itemsHtml = member.items.map(function (i) { return '<li>' + i + '</li>'; }).join('');
        var linkHtml = member.instagram
          ? '<a href="' + toHttps(member.instagram) + '" target="_blank" rel="noopener noreferrer" class="team-link" data-sound="click">' + member.handle + '</a>'
          : '';
        return '<article class="team-card">' +
          '<div class="team-photo"><img src="' + member.photo + '" alt="' + member.name + '" onerror="this.style.display=\'none\'; this.parentElement.classList.add(\'img-placeholder\');"></div>' +
          '<div class="team-info">' +
            '<span class="team-role">' + member.role + '</span>' +
            '<h3>' + member.name + '</h3>' +
            '<p class="team-desc">' + member.desc + '</p>' +
            '<ul class="team-list">' + itemsHtml + '</ul>' +
            linkHtml +
          '</div>' +
        '</article>';
      }).join('');
    }
    var generalWaUrl = waBase + encodeURIComponent('Olá! Gostaria de agendar uma consulta na Clínica Essenza.');
    document.querySelectorAll('.js-wa-general').forEach(function (btn) {
      btn.setAttribute('href', generalWaUrl);
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    });

    var contactInfo = document.getElementById('contactInfoContainer');
    if (contactInfo) {
      contactInfo.innerHTML =
        '<div class="info-row"><div class="info-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div><div><strong>Endereço</strong><p>Rua Dom Aquino, 215 – Centro<br>Terenos – Mato Grosso do Sul | CEP: 79190-003</p></div></div>' +
        '<div class="info-row"><div class="info-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div><div><strong>Horário de Funcionamento</strong><p>Segunda a Sábado: atendimento preferencialmente com hora marcada.<br>Domingo: Fechado.</p></div></div>' +
        '<div class="info-row"><div class="info-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div><div><strong>Canais Oficiais</strong><p>WhatsApp: <a href="' + generalWaUrl + '" target="_blank" rel="noopener noreferrer" data-sound="click">+55 (67) 99910-6817</a><br>E-mail: <a href="mailto:Essenza.ms@gmail.com">Essenza.ms@gmail.com</a></p></div></div>';
    }

    var socialBar = document.getElementById('socialBarContainer');
    if (socialBar) {
      socialBar.innerHTML =
        '<a href="' + toHttps(ESSENZA_DATA.links.instagramClinica) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" data-sound="click">Instagram @essenza.terenosms</a>' +
        '<a href="' + toHttps(ESSENZA_DATA.links.facebookClinica) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" data-sound="click">Facebook Essenza Terenos</a>';
    }

    var mapContainer = document.getElementById('mapContainer');
    if (mapContainer) {
      var gmapsUrl = toHttps(ESSENZA_DATA.links.googleMapsExact);
      mapContainer.innerHTML =
        '<div style="height:100%;min-height:360px;background:#F7F4ED;border:1px solid rgba(166,139,97,0.3);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2.5rem;text-align:center;">' +
          '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#A68B61" stroke-width="1.4" style="margin-bottom:1rem;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>' +
          '<span style="font-size:0.7rem;letter-spacing:0.16em;text-transform:uppercase;color:#876E48;font-weight:600;margin-bottom:0.5rem;">LOCALIZAÇÃO CENTRAL</span>' +
          '<h3 style="font-family:Cormorant Garamond,Georgia,serif;font-size:1.75rem;font-weight:600;color:#1C1B19;margin-bottom:0.5rem;">Rua Dom Aquino, 215</h3>' +
          '<p style="color:#524C44;font-size:0.95rem;margin-bottom:1.75rem;">Centro • Terenos – Mato Grosso do Sul<br>CEP: 79190-003</p>' +
          '<a href="' + gmapsUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary" data-sound="click">Abrir no Google Maps ↗</a>' +
        '</div>';
    }
  }

  var audioCtx = null;
  var soundEnabled = true;

  function playTone(freqStart, freqEnd, duration, type, vol) {
    if (!soundEnabled) return;
    var AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  var audioToggle = document.getElementById('audioToggle');
  if (audioToggle) {
    var iconOn = audioToggle.querySelector('.icon-sound-on');
    var iconOff = audioToggle.querySelector('.icon-sound-off');
    audioToggle.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      if (soundEnabled) playTone(520, 180, 0.045, 'sine', 0.06);
      iconOn.style.display = soundEnabled ? 'block' : 'none';
      iconOff.style.display = soundEnabled ? 'none' : 'block';
    });
  }

  document.body.addEventListener('click', function (e) {
    if (e.target.closest('[data-sound="click"]')) playTone(520, 180, 0.045, 'sine', 0.06);
  });

  function setupAccordion(triggerSel, itemSel, panelSel, singleOpen) {
    document.querySelectorAll(triggerSel).forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = trigger.closest(itemSel);
        var panel = item.querySelector(panelSel);
        var isOpen = item.classList.contains('is-open');
        if (singleOpen && !isOpen) {
          document.querySelectorAll(itemSel).forEach(function (other) {
            if (other !== item && other.classList.contains('is-open')) {
              other.classList.remove('is-open');
              other.querySelector(triggerSel).setAttribute('aria-expanded', 'false');
              other.querySelector(panelSel).style.maxHeight = null;
            }
          });
        }
        if (isOpen) {
          item.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          panel.style.maxHeight = null;
          playTone(380, 220, 0.08, 'triangle', 0.045);
        } else {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
          playTone(260, 420, 0.09, 'triangle', 0.045);
        }
      });
    });
  }

  setupAccordion('.accordion-trigger', '.accordion-item', '.accordion-panel', false);
  setupAccordion('.service-trigger', '.service-item', '.service-panel', true);

  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mainNav = document.getElementById('mainNav');
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function () {
      var expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mainNav.classList.toggle('is-open');
      playTone(520, 180, 0.045, 'sine', 0.06);
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('is-open');
      });
    });
  }

  var privacyModal = document.getElementById('privacyModal');
  var openPrivacyBtn = document.getElementById('openPrivacyModal');
  var closePrivacyBtn = document.getElementById('closePrivacyModal');
  if (privacyModal && openPrivacyBtn && closePrivacyBtn) {
    openPrivacyBtn.addEventListener('click', function () {
      privacyModal.classList.add('is-visible');
      privacyModal.setAttribute('aria-hidden', 'false');
    });
    closePrivacyBtn.addEventListener('click', function () {
      privacyModal.classList.remove('is-visible');
      privacyModal.setAttribute('aria-hidden', 'true');
    });
    privacyModal.addEventListener('click', function (e) {
      if (e.target === privacyModal) {
        privacyModal.classList.remove('is-visible');
        privacyModal.setAttribute('aria-hidden', 'true');
      }
    });
  }
});

