'use strict';

document.getElementById('year').textContent = new Date().getFullYear();
const save = document.getElementById('save-contact');
save.hidden = false;
save.addEventListener('click', () => {
  const phone = new URL(document.getElementById('whatsapp').href).pathname.slice(1);
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:Borunda;Marcos;;;', 'FN:Marcos Borunda',
    'TITLE:Software / Automation / AI', 'TEL;TYPE=CELL:+' + phone, 'END:VCARD', ''
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Marcos-Borunda.vcf';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.getElementById('contact-status').textContent = save.dataset.saved;
});
