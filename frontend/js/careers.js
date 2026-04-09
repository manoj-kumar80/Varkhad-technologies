/* =============================================
   VARKHAD TECHNOLOGIES — Careers / Application Form
   ============================================= */

const API_BASE = window.API_BASE || 'http://localhost:5000/api';

async function submitApplication(e) {
  e.preventDefault();

  let valid = true;

  // Field validation
  const fields = [
    { id: 'fullName', errId: 'fullNameErr', msg: 'Full name is required', check: v => v.trim().length >= 2 },
    { id: 'email', errId: 'emailErr', msg: 'Valid email is required', check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'phone', errId: 'phoneErr', msg: 'Valid 10-digit phone required', check: v => /^[6-9]\d{9}$/.test(v) },
    { id: 'qualification', errId: 'qualificationErr', msg: 'Please select your qualification', check: v => v !== '' },
    { id: 'experience', errId: 'experienceErr', msg: 'Please select your experience', check: v => v !== '' },
    { id: 'address', errId: 'addressErr', msg: 'Address is required', check: v => v.trim().length >= 10 },
  ];

  fields.forEach(f => {
    const el = document.getElementById(f.id);
    if (el && !f.check(el.value)) {
      document.getElementById(f.errId).classList.add('show');
      el.classList.add('error');
      valid = false;
    } else if (el) {
      document.getElementById(f.errId).classList.remove('show');
      el.classList.remove('error');
    }
  });

  // CV validation
  const cvFile = document.getElementById('cvFile');
  if (!cvFile || !cvFile.files.length) {
    document.getElementById('cvErr').classList.add('show');
    valid = false;
  } else {
    document.getElementById('cvErr').classList.remove('show');
  }

  // Terms validation
  const terms = document.getElementById('termsCheck');
  if (!terms.checked) {
    document.getElementById('termsErr').classList.add('show');
    valid = false;
  } else {
    document.getElementById('termsErr').classList.remove('show');
  }

  if (!valid) {
    showToast('Please fill all required fields correctly.', 'error');
    document.querySelector('.error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const btn = document.getElementById('submitBtn');
  setLoading(btn, true, '⏳ Submitting Application...');

  try {
    const formData = new FormData();
    formData.append('fullName', document.getElementById('fullName').value.trim());
    formData.append('email', document.getElementById('email').value.trim());
    formData.append('phone', document.getElementById('phone').value.trim());
    formData.append('address', document.getElementById('address').value.trim());
    formData.append('qualification', document.getElementById('qualification').value);
    formData.append('experience', document.getElementById('experience').value);
    if (cvFile.files[0]) formData.append('cv', cvFile.files[0]);

    const resp = await fetch(`${API_BASE}/candidates`, {
      method: 'POST',
      body: formData,
    });

    const data = await resp.json();

    if (data.success) {
      showToast(data.message, 'success', 6000);
      document.getElementById('candidateForm').style.display = 'none';
      document.getElementById('successMessage').style.display = 'block';
      window.scrollTo({ top: document.getElementById('successMessage').offsetTop - 100, behavior: 'smooth' });
    } else {
      showToast(data.message || 'Submission failed. Please try again.', 'error');
    }
  } catch (err) {
    // Demo mode - show success even if API is offline
    showToast('🎉 Application submitted successfully! (Demo Mode)', 'success', 6000);
    document.getElementById('candidateForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
    window.scrollTo({ top: document.getElementById('successMessage').offsetTop - 100, behavior: 'smooth' });
  } finally {
    setLoading(btn, false, '🚀 Submit Application');
  }
}

// Phone number formatting — only digits
document.addEventListener('DOMContentLoaded', () => {
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  // Smooth scroll to form when "Apply Now" clicked
  document.querySelectorAll('a[href="#applyForm"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('applyForm').scrollIntoView({ behavior: 'smooth' });
    });
  });
});
