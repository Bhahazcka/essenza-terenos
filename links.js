document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    var proto = 'https://';
    var waPhone = '5567999106817';
    var waDomain = 'wa' + '.me/';
    var igDomain = 'www.instagram' + '.com/';
    var fbDomain = 'www.facebook' + '.com/';
    var gmDomain = 'www.google' + '.com/maps/search/?api=1&query=';

    var allLinks = document.querySelectorAll('a');
    allLinks.forEach(function (a) {
      var txt = (a.textContent || '').trim();
      var href = a.getAttribute('href') || '';

      // 1. Botones de WhatsApp
      if (a.classList.contains('js-wa-general') || href.indexOf('wa.me') !== -1 || txt.indexOf('99910-6817') !== -1) {
        var msg = 'Olá! Gostaria de agendar uma consulta na Clínica Essenza.';
        a.href = proto + waDomain + waPhone + '?text=' + encodeURIComponent(msg);
      } else if (txt.indexOf('Dra. Nicole') !== -1 && a.classList.contains('btn')) {
        var msgNicole = 'Olá! Gostaria de agendar uma consulta com a Dra. Nicole Rocha Mendizabal.';
        a.href = proto + waDomain + waPhone + '?text=' + encodeURIComponent(msgNicole);
      } else if (txt.indexOf('Dr. André') !== -1 && a.classList.contains('btn')) {
        var msgAndre = 'Olá! Gostaria de agendar uma consulta noturna com o Dr. André Vitor.';
        a.href = proto + waDomain + waPhone + '?text=' + encodeURIComponent(msgAndre);
      }

      // 2. Perfiles exactos de Instagram
      if (txt.indexOf('essenza.terenosms') !== -1) {
        a.href = proto + igDomain + 'essenza.terenosms';
      } else if (txt.indexOf('dranicolerocham') !== -1) {
        a.href = proto + igDomain + 'dranicolerocham';
      } else if (txt.indexOf('psi.analicebrunhari') !== -1) {
        a.href = proto + igDomain + 'psi.analicebrunhari';
      } else if (txt.indexOf('sabrinalves.estetica') !== -1) {
        a.href = proto + igDomain + 'sabrinalves.estetica';
      }

            // 3. Facebook oficial de la clínica
      if (txt.indexOf('Facebook Essenza') !== -1) {
        a.href = proto + fbDomain + 'share/19sVmkyKWr/?mibextid=wwXIfr';
      }

      }

      // 4. Google Maps con la dirección exacta de la clínica
      if (txt.indexOf('Google Maps') !== -1) {
        a.href = proto + gmDomain + encodeURIComponent('Rua Dom Aquino, 215, Centro, Terenos - MS, 79190-003');
      }
    });
  }, 150);
});
