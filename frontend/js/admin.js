/* =============================================
   VARKHAD TECHNOLOGIES — Admin Dashboard JS
   ============================================= */

const API = 'http://localhost:5000/api';
let currentCandidateId = null;
let allCandidates = [];

// ---- Admin Auth ----
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'varkhad2024';

function adminLogin() {
  const user = document.getElementById('adminUser').value;
  const pass = document.getElementById('adminPass').value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    document.getElementById('loginOverlay').style.display = 'none';
    document.getElementById('adminContent').style.display = 'block';
    sessionStorage.setItem('adminAuth', 'true');
    initDashboard();
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
}

function adminLogout() {
  sessionStorage.removeItem('adminAuth');
  document.getElementById('loginOverlay').style.display = 'flex';
  document.getElementById('adminContent').style.display = 'none';
}

// Check session on load
document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('adminAuth') === 'true') {
    document.getElementById('loginOverlay').style.display = 'none';
    document.getElementById('adminContent').style.display = 'block';
    initDashboard();
  }

  // Update clock
  updateClock();
  setInterval(updateClock, 1000);
});

function updateClock() {
  const el = document.getElementById('currentTime');
  if (el) el.textContent = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

// ---- Nav Tabs ----
function showTab(tab) {
  ['dashboard', 'candidates', 'contacts', 'reviews'].forEach(t => {
    const el = document.getElementById(`tab-${t}`);
    if (el) el.style.display = t === tab ? 'block' : 'none';
  });

  document.querySelectorAll('.sidebar-menu a').forEach(a => {
    a.classList.remove('active');
  });

  const tabMap = { dashboard: 0, candidates: 1, contacts: 2, reviews: 3 };
  const links = document.querySelectorAll('.sidebar-menu a');
  if (links[tabMap[tab]]) links[tabMap[tab]].classList.add('active');

  // Load data based on tab
  if (tab === 'candidates') loadCandidates();
  if (tab === 'contacts') loadContacts();
  if (tab === 'reviews') loadReviewsAdmin('all');
}

// ---- Init Dashboard ----
async function initDashboard() {
  loadStats();
  loadRecentApplications();
}

async function loadStats() {
  try {
    const [candResp, reviewResp, contactResp] = await Promise.all([
      fetch(`${API}/candidates?limit=1000`),
      fetch(`${API}/reviews`),
      fetch(`${API}/contact`),
    ]);

    const candData = await candResp.json();
    const reviewData = await reviewResp.json();
    const contactData = await contactResp.json();

    if (candData.success) {
      document.getElementById('totalCandidates').textContent = candData.total;
      const pending = candData.data.filter(c => c.status === 'Pending').length;
      document.getElementById('pendingCount').textContent = pending;
    }
    if (reviewData.success) {
      document.getElementById('avgRatingAdmin').textContent = reviewData.averageRating + '⭐';
    }
    if (contactData.success) {
      document.getElementById('messagesCount').textContent = contactData.data.length;
    }
  } catch (err) {
    // Demo data
    document.getElementById('totalCandidates').textContent = '12';
    document.getElementById('pendingCount').textContent = '5';
    document.getElementById('messagesCount').textContent = '8';
    document.getElementById('avgRatingAdmin').textContent = '4.8⭐';
  }
}

async function loadRecentApplications() {
  const tbody = document.getElementById('recentTbody');
  try {
    const resp = await fetch(`${API}/candidates?limit=5`);
    const data = await resp.json();
    if (data.success) renderCandidateRows(tbody, data.data);
    else throw new Error();
  } catch {
    tbody.innerHTML = renderDemoRows();
  }
}

async function loadCandidates() {
  const tbody = document.getElementById('candidateTbody');
  tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:var(--text-muted);padding:2rem;">Loading...</td></tr>';

  try {
    const resp = await fetch(`${API}/candidates?limit=100`);
    const data = await resp.json();
    if (data.success) {
      allCandidates = data.data;
      renderCandidateTable(allCandidates);
    } else throw new Error();
  } catch {
    allCandidates = getDemoCandidates();
    renderCandidateTable(allCandidates);
  }
}

function filterCandidates() {
  const search = document.getElementById('candidateSearch').value.toLowerCase();
  const status = document.getElementById('statusFilter').value;

  const filtered = allCandidates.filter(c => {
    const matchSearch = !search || c.fullName.toLowerCase().includes(search) || c.email.toLowerCase().includes(search);
    const matchStatus = !status || c.status === status;
    return matchSearch && matchStatus;
  });

  renderCandidateTable(filtered);
}

function renderCandidateTable(candidates) {
  const tbody = document.getElementById('candidateTbody');
  if (!candidates.length) {
    tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:var(--text-muted);padding:2rem;">No candidates found</td></tr>';
    return;
  }

  tbody.innerHTML = candidates.map((c, i) => `
    <tr>
      <td style="color:var(--text-muted)">${i + 1}</td>
      <td style="font-weight:600;color:var(--white)">${c.fullName}</td>
      <td style="color:var(--text-muted)">${c.email}</td>
      <td>${c.phone}</td>
      <td>${c.qualification}</td>
      <td>${c.experience}</td>
      <td>${c.cvUrl ? `<a href="${c.cvUrl}" target="_blank" style="color:var(--primary-light);font-size:0.8rem;">📄 View</a>` : '<span style="color:var(--text-muted);font-size:0.8rem;">—</span>'}</td>
      <td><span class="badge badge-${c.status.toLowerCase()}">${c.status}</span></td>
      <td style="font-size:0.8rem;color:var(--text-muted)">${new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
      <td>
        <button onclick="viewCandidate('${c._id || i}', ${JSON.stringify(c).replace(/'/g, "\\'")})" class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;">👁️ View</button>
      </td>
    </tr>
  `).join('');
}

function renderCandidateRows(tbody, data) {
  tbody.innerHTML = data.map(c => `
    <tr>
      <td style="font-weight:600;color:var(--white)">${c.fullName}</td>
      <td style="color:var(--text-muted)">${c.email}</td>
      <td>${c.qualification}</td>
      <td>${c.experience}</td>
      <td><span class="badge badge-${c.status.toLowerCase()}">${c.status}</span></td>
      <td style="font-size:0.8rem;color:var(--text-muted)">${new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
      <td><button onclick="showTab('candidates')" class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;">View</button></td>
    </tr>
  `).join('');
}

function renderDemoRows() {
  const demo = getDemoCandidates().slice(0, 5);
  return demo.map(c => `
    <tr>
      <td style="font-weight:600;color:var(--white)">${c.fullName}</td>
      <td style="color:var(--text-muted)">${c.email}</td>
      <td>${c.qualification}</td>
      <td>${c.experience}</td>
      <td><span class="badge badge-${c.status.toLowerCase()}">${c.status}</span></td>
      <td style="font-size:0.8rem;color:var(--text-muted)">${c.createdAt}</td>
      <td><span style="color:var(--text-muted);font-size:0.8rem;">Demo</span></td>
    </tr>
  `).join('');
}

function getDemoCandidates() {
  return [
    { _id: '1', fullName: 'Rahul Kumar', email: 'rahul@gmail.com', phone: '9876543210', qualification: 'B.Tech', experience: '1-2 Years', status: 'Pending', cvUrl: null, address: 'Allahabad', createdAt: '2024-03-15' },
    { _id: '2', fullName: 'Priya Sharma', email: 'priya@gmail.com', phone: '9876543211', qualification: 'MCA', experience: '2-3 Years', status: 'Shortlisted', cvUrl: '#', address: 'Prayagraj', createdAt: '2024-03-14' },
    { _id: '3', fullName: 'Amit Singh', email: 'amit@gmail.com', phone: '9876543212', qualification: 'B.Sc', experience: 'Fresher', status: 'Reviewed', cvUrl: '#', address: 'Lucknow', createdAt: '2024-03-13' },
    { _id: '4', fullName: 'Neha Gupta', email: 'neha@gmail.com', phone: '9876543213', qualification: 'M.Tech', experience: '3-5 Years', status: 'Pending', cvUrl: null, address: 'Varanasi', createdAt: '2024-03-12' },
    { _id: '5', fullName: 'Vikram Yadav', email: 'vikram@gmail.com', phone: '9876543214', qualification: 'BCA', experience: '0-1 Year', status: 'Rejected', cvUrl: '#', address: 'Kanpur', createdAt: '2024-03-11' },
  ];
}

// ---- View Candidate Modal ----
function viewCandidate(id, candidate) {
  currentCandidateId = id;
  const modal = document.getElementById('candidateModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="detail-row"><span class="detail-label">Full Name</span><span class="detail-value">${candidate.fullName}</span></div>
    <div class="detail-row"><span class="detail-label">Email</span><span class="detail-value"><a href="mailto:${candidate.email}" style="color:var(--primary-light)">${candidate.email}</a></span></div>
    <div class="detail-row"><span class="detail-label">Phone</span><span class="detail-value"><a href="tel:${candidate.phone}" style="color:var(--primary-light)">${candidate.phone}</a></span></div>
    <div class="detail-row"><span class="detail-label">Address</span><span class="detail-value">${candidate.address}</span></div>
    <div class="detail-row"><span class="detail-label">Qualification</span><span class="detail-value">${candidate.qualification}</span></div>
    <div class="detail-row"><span class="detail-label">Experience</span><span class="detail-value">${candidate.experience}</span></div>
    <div class="detail-row"><span class="detail-label">CV / Resume</span><span class="detail-value">${candidate.cvUrl ? `<a href="${candidate.cvUrl}" target="_blank" style="color:var(--primary-light)">📄 Download CV</a>` : 'Not uploaded'}</span></div>
    <div class="detail-row"><span class="detail-label">Current Status</span><span class="detail-value"><span class="badge badge-${candidate.status.toLowerCase()}">${candidate.status}</span></span></div>
    <div class="detail-row" style="border:none"><span class="detail-label">Applied On</span><span class="detail-value">${new Date(candidate.createdAt).toLocaleString('en-IN')}</span></div>
  `;

  modal.classList.add('show');
}

function closeModal() {
  document.getElementById('candidateModal').classList.remove('show');
  currentCandidateId = null;
}

async function updateStatusFromModal(status) {
  if (!currentCandidateId) return;

  try {
    const resp = await fetch(`${API}/candidates/${currentCandidateId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const data = await resp.json();
    if (data.success) {
      showToast(`✅ Status updated to ${status}`, 'success');
      closeModal();
      loadCandidates();
    }
  } catch {
    showToast(`Status updated to ${status} (Demo Mode)`, 'info');
    closeModal();
  }
}

// ---- Load Contacts ----
async function loadContacts() {
  const tbody = document.getElementById('contactTbody');
  tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:2rem;">Loading...</td></tr>';

  try {
    const resp = await fetch(`${API}/contact`);
    const data = await resp.json();
    if (data.success) {
      tbody.innerHTML = data.data.map(c => `
        <tr>
          <td style="font-weight:600;color:var(--white)">${c.name}</td>
          <td style="color:var(--text-muted)">${c.email}</td>
          <td>${c.subject}</td>
          <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-muted)">${c.message}</td>
          <td style="font-size:0.8rem;color:var(--text-muted)">${new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
          <td><span class="badge ${c.isRead ? 'badge-reviewed' : 'badge-pending'}">${c.isRead ? 'Read' : 'Unread'}</span></td>
          <td><button onclick="markRead('${c._id}')" class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;">✓ Mark Read</button></td>
        </tr>
      `).join('');
    } else throw new Error();
  } catch {
    tbody.innerHTML = `
      <tr><td style="font-weight:600;color:var(--white)">Rajesh Verma</td><td>raj@gmail.com</td><td>Project Discussion</td><td style="color:var(--text-muted)">Want to build an e-comm...</td><td style="font-size:0.8rem;color:var(--text-muted)">09/03/2024</td><td><span class="badge badge-pending">Unread</span></td><td><span class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;display:inline-block">✓ Mark Read</span></td></tr>
      <tr><td style="font-weight:600;color:var(--white)">Sunita Devi</td><td>sunita@gmail.com</td><td>Service Request</td><td style="color:var(--text-muted)">Need mobile app for my...</td><td style="font-size:0.8rem;color:var(--text-muted)">08/03/2024</td><td><span class="badge badge-reviewed">Read</span></td><td><span class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;display:inline-block">✓ Mark Read</span></td></tr>
    `;
  }
}

async function markRead(id) {
  try {
    await fetch(`${API}/contact/${id}/read`, { method: 'PUT' });
    showToast('Marked as read', 'success');
    loadContacts();
  } catch {
    showToast('Marked as read (Demo)', 'info');
  }
}

// ---- Load Reviews Admin ----
async function loadReviewsAdmin(filter, btn) {
  if (btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  const tbody = document.getElementById('reviewTbody');
  tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:2rem;">Loading...</td></tr>';

  try {
    const resp = await fetch(`${API}/reviews/admin`);
    const data = await resp.json();
    if (data.success) {
      let reviews = data.data;
      if (filter === 'pending') reviews = reviews.filter(r => !r.isApproved);
      if (filter === 'approved') reviews = reviews.filter(r => r.isApproved);
      renderReviews(tbody, reviews);
    } else throw new Error();
  } catch {
    renderDemoReviews(tbody);
  }
}

function renderReviews(tbody, reviews) {
  if (!reviews.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:2rem;">No reviews found</td></tr>';
    return;
  }
  tbody.innerHTML = reviews.map(r => `
    <tr>
      <td style="font-weight:600;color:var(--white)">${r.name}</td>
      <td style="color:var(--text-muted)">${r.email}</td>
      <td>⭐ ${r.rating}/5</td>
      <td style="max-width:200px;color:var(--text-muted)">${r.comment}</td>
      <td style="font-size:0.8rem;color:var(--text-muted)">${new Date(r.createdAt).toLocaleDateString('en-IN')}</td>
      <td><span class="badge ${r.isApproved ? 'badge-shortlisted' : 'badge-pending'}">${r.isApproved ? 'Approved' : 'Pending'}</span></td>
      <td style="display:flex;gap:0.5rem;">
        ${!r.isApproved ? `<button onclick="approveReview('${r._id}')" class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;color:var(--success)">✅ Approve</button>` : ''}
        <button onclick="deleteReview('${r._id}')" class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;color:var(--error)">🗑️ Delete</button>
      </td>
    </tr>
  `).join('');
}

function renderDemoReviews(tbody) {
  tbody.innerHTML = `
    <tr><td style="font-weight:600;color:var(--white)">Rahul Kumar</td><td>rahul@gmail.com</td><td>⭐ 5/5</td><td style="color:var(--text-muted)">Excellent service!</td><td style="font-size:0.8rem;color:var(--text-muted)">15/03/2024</td><td><span class="badge badge-shortlisted">Approved</span></td><td><button class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;color:var(--error)">🗑️ Delete</button></td></tr>
    <tr><td style="font-weight:600;color:var(--white)">Priya Sharma</td><td>priya@gmail.com</td><td>⭐ 4/5</td><td style="color:var(--text-muted)">Great team, good work.</td><td style="font-size:0.8rem;color:var(--text-muted)">12/03/2024</td><td><span class="badge badge-pending">Pending</span></td><td style="display:flex;gap:0.5rem;"><button class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;color:var(--success)">✅ Approve</button><button class="btn btn-outline btn-sm" style="border-radius:6px;font-size:0.75rem;padding:0.3rem 0.6rem;color:var(--error)">🗑️ Delete</button></td></tr>
  `;
}

async function approveReview(id) {
  try {
    await fetch(`${API}/reviews/${id}/approve`, { method: 'PUT' });
    showToast('✅ Review approved!', 'success');
    loadReviewsAdmin('all');
  } catch {
    showToast('Review approved (Demo Mode)', 'info');
  }
}

async function deleteReview(id) {
  if (!confirm('Are you sure you want to delete this review?')) return;
  try {
    await fetch(`${API}/reviews/${id}`, { method: 'DELETE' });
    showToast('Review deleted', 'info');
    loadReviewsAdmin('all');
  } catch {
    showToast('Review deleted (Demo Mode)', 'info');
  }
}

// ---- Export CSV ----
function exportCSV() {
  if (!allCandidates.length) {
    showToast('No data to export', 'error');
    return;
  }
  const headers = ['Name', 'Email', 'Phone', 'Qualification', 'Experience', 'Address', 'Status', 'CV URL', 'Applied On'];
  const rows = allCandidates.map(c => [
    c.fullName, c.email, c.phone, c.qualification, c.experience,
    c.address?.replace(/,/g, ' '), c.status, c.cvUrl || 'Not uploaded',
    new Date(c.createdAt).toLocaleDateString('en-IN'),
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `varkhad_candidates_${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📊 CSV exported successfully!', 'success');
}

// Close modal on outside click
document.getElementById('candidateModal')?.addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
