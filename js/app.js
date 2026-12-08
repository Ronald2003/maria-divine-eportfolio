import { PROFILE } from './data.js';
import {
  renderAboutPage,
  renderActivitiesPage,
  renderActivityDetailPage,
  renderCoursePage,
  renderHomePage,
  renderReflectionPage,
} from './pages.js';
import { initLightbox } from './viewers.js';

const appEl = document.getElementById('app');
const navToggle = document.getElementById('nav-toggle');
const mobilePanel = document.getElementById('mobile-nav-panel');

function closeMobileNav() {
  if (!navToggle || !mobilePanel) return;
  navToggle.setAttribute('aria-expanded', 'false');
  mobilePanel.hidden = true;
}

function toggleMobileNav() {
  if (!navToggle || !mobilePanel) return;
  const nextOpen = mobilePanel.hidden;
  mobilePanel.hidden = !nextOpen;
  navToggle.setAttribute('aria-expanded', String(nextOpen));
}

function parseRoute() {
  const raw = decodeURIComponent(window.location.hash || '#home').replace(/^#/, '').trim();
  const normalized = raw.toLowerCase();

  if (!normalized || normalized === 'home') return { name: 'home' };
  if (normalized === 'subject' || normalized === 'about-the-course') return { name: 'subject' };
  if (normalized === 'activities') return { name: 'activities' };
  if (normalized.startsWith('activity/')) {
    const id = normalized.slice('activity/'.length).padStart(2, '0');
    return { name: 'activity', id };
  }
  if (normalized === 'reflection') return { name: 'reflection' };
  if (normalized === 'about' || normalized === 'about the author') return { name: 'about' };
  return { name: 'home' };
}

function updateActiveNav(routeName) {
  const navKey = routeName === 'activity' ? 'activities' : routeName;
  document.querySelectorAll('.nav-link').forEach((link) => {
    const active = link.dataset.route === navKey;
    link.classList.toggle('is-active', active);
    if (active) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function renderRoute() {
  const route = parseRoute();
  updateActiveNav(route.name);

  let node;
  if (route.name === 'subject') {
    document.title = `About the Course · ${PROFILE.fullName}`;
    node = renderCoursePage();
  } else if (route.name === 'activities') {
    document.title = `Activities · ${PROFILE.fullName}`;
    node = renderActivitiesPage();
  } else if (route.name === 'activity') {
    document.title = `Activity ${route.id} · ${PROFILE.fullName}`;
    node = renderActivityDetailPage(route.id);
  } else if (route.name === 'reflection') {
    document.title = `Reflection · ${PROFILE.fullName}`;
    node = renderReflectionPage();
  } else if (route.name === 'about') {
    document.title = `About the Author · ${PROFILE.fullName}`;
    node = renderAboutPage();
  } else {
    document.title = `${PROFILE.fullName} · Student E-Portfolio`;
    node = renderHomePage();
  }

  appEl.replaceChildren(node);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

if (navToggle) navToggle.addEventListener('click', toggleMobileNav);

if (mobilePanel) {
  mobilePanel.addEventListener('click', (event) => {
    if (event.target.closest('a.nav-link')) {
      closeMobileNav();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobilePanel && !mobilePanel.hidden) {
    closeMobileNav();
    navToggle?.focus();
  }
});

initLightbox();
window.addEventListener('hashchange', renderRoute);
renderRoute();
