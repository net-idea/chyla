(function () {
  'use strict';

  const d = document;

  // Obfuscated email: anna@chyla.de
  const emailUser = [97, 110, 110, 97];
  const emailDomain = [99, 104, 121, 108, 97, 46, 100, 101];

  // Obfuscated phone: +49 176 23158596
  const phoneDisplay = [43, 52, 57, 32, 49, 55, 54, 32, 50, 51, 49, 53, 56, 53, 57, 54];
  const phoneDigits = [52, 57, 49, 55, 54, 50, 51, 49, 53, 56, 53, 57, 54];

  const fromCodes = function (arr) {
    return String.fromCharCode.apply(null, arr);
  };

  const email = fromCodes(emailUser) + '@' + fromCodes(emailDomain);
  const phoneText = fromCodes(phoneDisplay);
  const phoneTel = fromCodes(phoneDigits);

  // Email links (supports multiple)
  const emailElements = Array.from(d.querySelectorAll('.contact-email'));
  const emailElementById = d.getElementById('contact-email');

  if (emailElements.length === 0 && emailElementById) {
    emailElements.push(emailElementById);
  }

  emailElements.forEach(function (emailElement) {
    const a = d.createElement('a');
    a.href = 'mailto:' + email;
    a.textContent = email;
    a.rel = 'nofollow';
    emailElement.replaceWith(a);
  });

  // Phone links (supports multiple)
  const phoneElements = Array.from(d.querySelectorAll('.contact-phone'));
  const phoneElementById = d.getElementById('contact-phone');

  if (phoneElements.length === 0 && phoneElementById) {
    phoneElements.push(phoneElementById);
  }

  phoneElements.forEach(function (phoneElement) {
    const a = d.createElement('a');
    a.href = 'tel:+' + phoneTel;
    a.textContent = phoneText;
    a.rel = 'nofollow';
    phoneElement.replaceWith(a);
  });

  // WhatsApp links (supports multiple)
  const whatsappElements = Array.from(d.querySelectorAll('.contact-whatsapp'));
  const whatsappElementById = d.getElementById('contact-whatsapp');

  if (whatsappElements.length === 0 && whatsappElementById) {
    whatsappElements.push(whatsappElementById);
  }

  whatsappElements.forEach(function (whatsappElement) {
    const a = d.createElement('a');
    a.href = 'https://wa.me/' + phoneTel;
    a.target = '_blank';
    a.rel = 'nofollow noopener';
    a.className = 'contact-whatsapp-link';

    // Use existing label, or default to "WhatsApp"
    let label = (whatsappElement.textContent || '').trim();

    if (!label || label === 'WhatsApp laden...') {
      label = 'WhatsApp';
    }

    a.textContent = label;
    whatsappElement.replaceWith(a);
  });
})();
