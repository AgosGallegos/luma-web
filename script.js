
// Número de WhatsApp con código de país y área, sin + ni espacios.
const WHATSAPP_NUMBER = '5493435310817';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

const whatsappLink = document.getElementById('whatsapp-link');
const defaultMessage = 'Hola, quiero consultar por una página web para mi negocio.';

whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`;

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(contactForm);

  const message = `Hola, soy ${data.get('nombre')}. Mi correo es ${data.get('correo')}.

Quiero consultar por: ${data.get('mensaje')}`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener'
  );
});

document.getElementById('year').textContent = new Date().getFullYear();
