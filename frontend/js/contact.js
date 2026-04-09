/* =============================================
   VARKHAD TECHNOLOGIES — Contact Form JS
   ============================================= */

const API_BASE_C = window.API_BASE || 'http://localhost:5000/api';

async function submitContact(e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('cName');
  const email = document.getElementById('cEmail');
  const subject = document.getElementById('cSubject');
  const message = document.getElementById('cMessage');

  // Validate
  if (!name.value.trim()) { showError('cName','cNameErr'); valid = false; } else clearError('cName','cNameErr');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { showError('cEmail','cEmailErr'); valid = false; } else clearError('cEmail','cEmailErr');
  if (!subject.value) { showError('cSubject','cSubjectErr'); valid = false; } else clearError('cSubject','cSubjectErr');
  if (!message.value.trim() || message.value.trim().length < 10) { showError('cMessage','cMessageErr'); valid = false; } else clearError('cMessage','cMessageErr');

  if (!valid) {
    showToast('Please fill all required fields.', 'error');
    return;
  }

  const btn = document.getElementById('contactSubmitBtn');
  setLoading(btn, true, '⏳ Sending...');

  try {
    const resp = await fetch(`${API_BASE_C}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        email: email.value.trim(),
        phone: document.getElementById('cPhone')?.value.trim() || '',
        subject: subject.value,
        message: message.value.trim(),
      }),
    });

    const data = await resp.json();
    if (data.success) {
      showSuccess();
    } else {
      showToast(data.message || 'Failed to send. Try again.', 'error');
    }
  } catch (err) {
    // Demo mode
    showSuccess();
  } finally {
    setLoading(btn, false, '📩 Send Message');
  }
}

function showSuccess() {
  showToast('✅ Message sent! We\'ll reply within 24 hours.', 'success', 5000);
  document.getElementById('contactForm').reset();
  const successEl = document.getElementById('contactSuccess');
  if (successEl) {
    successEl.style.display = 'block';
    setTimeout(() => successEl.style.display = 'none', 5000);
  }
}
