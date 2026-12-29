const roles = [
  "Aspiring QA Engineer",
  "Zealous Game Developer",
  // "Software Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const roleElement = document.getElementById("role");

function type() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    roleElement.textContent =
      currentRole.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(type, 1500);
      return;
    }
  } else {
    roleElement.textContent =
      currentRole.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(type, deleting ? 50 : 100);
}

type();

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0 });

document.querySelectorAll('.pillar-card').forEach((el, i) => el.style.setProperty('--i', i));

document.querySelectorAll('.fade').forEach(el => observer.observe(el));

const homeSection = document.querySelector('#home');
const profileCard = document.querySelector('.profile-card');

const profileObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            // home section left the screen, show the card
            profileCard.classList.add('visible');
        } else {
            // back on home section, hide the card
            profileCard.classList.remove('visible');
        }
    });
}, { rootMargin: '-50% 0px 0px 0px' });

profileObserver.observe(homeSection);

const name = "Swajan Rajbanshi";
const introName = document.getElementById('introName');
const nameIntro = document.getElementById('nameIntro');

// split name into letters and animate each
[...name].forEach((letter, i) => {
    const span = document.createElement('span');
    span.classList.add('intro-letter');
    span.textContent = letter === ' ' ? '\u00a0' : letter; // a plain space collapses in flex
    span.style.animationDelay = `${i * 0.08}s`;
    introName.appendChild(span);
});

let introDone = false;
function endIntro() {
    if (introDone) return;
    introDone = true;
    nameIntro.classList.add('hide');
    setTimeout(() => nameIntro.remove(), 600);
}

// play once per tab, skip on click or for reduced motion
let seen = false;
try { seen = sessionStorage.getItem('introSeen'); sessionStorage.setItem('introSeen', '1'); } catch (e) {}
if (seen || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nameIntro.remove();
} else {
    nameIntro.addEventListener('click', endIntro);
    setTimeout(endIntro, name.length * 80 + 900);
}

// highlight the nav link for the section on screen
const links = document.querySelectorAll('.navBar ul a');
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const target = entry.target.id === 'home' ? '' : '#' + entry.target.id;
        links.forEach(a => a.classList.toggle('active', a.hash === target));
    });
}, { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach(el => navObserver.observe(el));
