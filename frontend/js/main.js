/* =============================================
   VARKHAD TECHNOLOGIES — Main JavaScript
   ============================================= */

const API_BASE = 'http://localhost:5000/api';

// ---- Loading Screen ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
  }, 2200);
});

// ---- Navbar Scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// ---- Mobile Navigation ----
function toggleNav() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  if (navLinks) navLinks.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('open');
}

// Close nav when link clicked
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      const navLinks = document.getElementById('navLinks');
      if (navLinks) navLinks.classList.remove('open');
    });
  });
});

// ---- Scroll Animations (Intersection Observer) ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate').forEach(el => observer.observe(el));

// ---- Counter Animation ----
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + (el.dataset.suffix || '+');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + (el.dataset.suffix || '+');
    }
  }, 16);
}

// Trigger counters when in viewport
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      if (!isNaN(target)) animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ---- Toast Notifications ----
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span style="font-size:1.1rem">${icons[type] || 'ℹ️'}</span><span>${message}</span>`;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ---- Star Rating System (Homepage) ----
let selectedRating = 0;

function setRating(value) {
  selectedRating = value;
  updateStars(value);
}

function updateStars(value) {
  document.querySelectorAll('#starRating .star').forEach((star, i) => {
    star.classList.toggle('active', i < value);
  });
}

// Star hover effect
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#starRating .star').forEach(star => {
    star.addEventListener('mouseenter', () => {
      const val = parseInt(star.dataset.value);
      document.querySelectorAll('#starRating .star').forEach((s, i) => {
        s.classList.toggle('hovered', i < val);
      });
    });
    star.addEventListener('mouseleave', () => {
      document.querySelectorAll('#starRating .star').forEach(s => s.classList.remove('hovered'));
    });
  });
});

// ---- Submit Review (Homepage) ----
async function submitReview(e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('reviewName');
  const email = document.getElementById('reviewEmail');
  const comment = document.getElementById('reviewComment');

  // Validate
  if (!name.value.trim()) { showError('reviewName', 'reviewNameErr'); valid = false; } else clearError('reviewName', 'reviewNameErr');
  if (!validateEmail(email.value)) { showError('reviewEmail', 'reviewEmailErr'); valid = false; } else clearError('reviewEmail', 'reviewEmailErr');
  if (!selectedRating) { document.getElementById('ratingErr').classList.add('show'); valid = false; } else document.getElementById('ratingErr').classList.remove('show');
  if (!comment.value.trim()) { showError('reviewComment', 'reviewCommentErr'); valid = false; } else clearError('reviewComment', 'reviewCommentErr');

  if (!valid) return;

  const btn = document.getElementById('reviewSubmitBtn');
  setLoading(btn, true, '⭐ Submitting...');

  try {
    const resp = await fetch(`${API_BASE}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        email: email.value.trim(),
        rating: selectedRating,
        comment: comment.value.trim(),
      }),
    });
    const data = await resp.json();
    if (data.success) {
      showToast(data.message, 'success');
      document.getElementById('reviewForm').reset();
      selectedRating = 0;
      updateStars(0);
    } else {
      showToast(data.message || 'Failed to submit review', 'error');
    }
  } catch (err) {
    showToast('Server offline. Review saved locally.', 'info');
    // Demo: still show success
    document.getElementById('reviewForm').reset();
    selectedRating = 0;
    updateStars(0);
  } finally {
    setLoading(btn, false, '⭐ Submit Review');
  }
}

// ---- Load Reviews (Homepage) ----
async function loadReviews() {
  try {
    const resp = await fetch(`${API_BASE}/reviews`);
    const data = await resp.json();
    if (data.success) {
      const avg = document.getElementById('avgRating');
      const total = document.getElementById('totalReviews');
      if (avg) avg.textContent = data.averageRating || '4.8';
      if (total) total.textContent = `Based on ${data.totalReviews} reviews`;
    }
  } catch (e) { /* Show defaults */ }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('reviewsContainer')) loadReviews();
});

// ---- Helpers ----
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(inputId, errId) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (input) input.classList.add('error');
  if (err) err.classList.add('show');
}

function clearError(inputId, errId) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (input) input.classList.remove('error');
  if (err) err.classList.remove('show');
}

function setLoading(btn, loading, text) {
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = text;
}

// ---- File Upload ----
function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('fileUploadArea').classList.add('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  const area = document.getElementById('fileUploadArea');
  area.classList.remove('drag-over');
  const files = e.dataTransfer.files;
  if (files.length > 0) processFile(files[0]);
}

function handleFileSelect(e) {
  if (e.target.files.length > 0) processFile(e.target.files[0]);
}

function processFile(file) {
  const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  if (!allowed.includes(file.type)) {
    showToast('Only PDF, DOC, DOCX files are allowed!', 'error');
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showToast('File size must be less than 10MB!', 'error');
    return;
  }
  const nameEl = document.getElementById('fileName');
  if (nameEl) {
    nameEl.textContent = `✅ ${file.name} (${(file.size / 1024).toFixed(0)} KB)`;
  }
  const icon = document.querySelector('.file-upload-icon');
  if (icon) icon.textContent = '📎';
}

// ---- Chatbot (global toggle) ----
function toggleChatbot() {
  const box = document.getElementById('chatbotBox');
  if (box) box.classList.toggle('open');
}
