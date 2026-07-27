const Api = (() => {
  function getToken() {
    return localStorage.getItem('sms_token');
  }
  function setToken(token) {
    localStorage.setItem('sms_token', token);
  }
  function clearToken() {
    localStorage.removeItem('sms_token');
  }
  function getUser() {
    const raw = localStorage.getItem('sms_user');
    return raw ? JSON.parse(raw) : null;
  }
  function setUser(user) {
    localStorage.setItem('sms_user', JSON.stringify(user));
  }

  async function request(method, path, body) {
    const headers = { 'Content-Type': 'application/json' };
    const token = getToken();
    if (token) headers['Authorization'] = 'Bearer ' + token;

    const res = await fetch(path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    let data;
    try {
      data = await res.json();
    } catch (e) {
      data = {};
    }

    if (!res.ok) {
      throw new Error(data.error || 'Something went wrong. Please try again.');
    }
    return data;
  }

  const ROLE_LOGIN_PAGE = {
    admin: 'admin-login.html',
    student: 'student-login.html',
    coordinator: 'coordinator-login.html',
  };

  function requireAuth(allowedRoles) {
    const user = getUser();
    const token = getToken();
    const fallback = (allowedRoles && allowedRoles.length === 1 && ROLE_LOGIN_PAGE[allowedRoles[0]]) || 'index.html';
    if (!user || !token) {
      window.location.href = fallback;
      return null;
    }
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      window.location.href = ROLE_LOGIN_PAGE[user.role] || 'index.html';
      return null;
    }
    return user;
  }

  function logout() {
    clearToken();
    localStorage.removeItem('sms_user');
    window.location.href = 'index.html';
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function downloadCsv(filename, rows) {
    // rows: array of arrays (first row = headers)
    const csv = rows.map(row => row.map(cell => {
      const val = cell === null || cell === undefined ? '' : String(cell);
      if (val.includes(',') || val.includes('"') || val.includes('\n')) {
        return '"' + val.replace(/"/g, '""') + '"';
      }
      return val;
    }).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function ensureModal() {
    let overlay = document.getElementById('sharedModalOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'sharedModalOverlay';
      overlay.className = 'modal-overlay';
      overlay.innerHTML = `<div class="modal-box"><button class="modal-close" id="sharedModalClose">&times;</button><div id="sharedModalContent"></div></div>`;
      document.body.appendChild(overlay);
      overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
      document.getElementById('sharedModalClose').addEventListener('click', closeModal);
    }
    return overlay;
  }

  function openModal(html) {
    const overlay = ensureModal();
    document.getElementById('sharedModalContent').innerHTML = html;
    overlay.classList.add('open');
  }

  function closeModal() {
    const overlay = document.getElementById('sharedModalOverlay');
    if (overlay) overlay.classList.remove('open');
  }

  function renderProfileModal(profile) {
    const STATUS_LABEL = { approved: 'Approved', rejected: 'Rejected', pending: 'Pending review', needs_revision: 'Needs revision' };
    const pendingCount = (profile.submissions || []).filter(s => s.status === 'pending').length;
    const subsHtml = (profile.submissions || []).length
      ? profile.submissions
          .slice()
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .map(s => `
            <div style="padding:10px 0; border-bottom:1px dashed var(--line);">
              <div style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
                <div>
                  <div style="font-weight:600; font-size:0.88rem;">${escapeHtml(s.title)}</div>
                  <div style="font-size:0.75rem; color:var(--ink-soft);">${fmtDate(s.createdAt)} · ${escapeHtml(s.category || 'Certification')}</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <button type="button" class="btn btn-ghost btn-small profile-view-certificate-btn" data-link="${escapeHtml(s.driveLink)}">View Certificate</button>
                  <span class="stamp ${s.status}" style="height:fit-content;">${STATUS_LABEL[s.status] || s.status}</span>
                </div>
              </div>
            </div>
          `).join('')
      : `<div class="empty-state" style="padding:16px 0;">No submissions yet.</div>`;

    openModal(`
      <h2 style="margin-bottom:4px;">${escapeHtml(profile.name)}</h2>
      <div style="font-size:0.8rem; color:var(--ink-soft);">PRN ${escapeHtml(profile.prn || '—')}${pendingCount ? ` · <span style="color:var(--blue);">${pendingCount} pending certification${pendingCount > 1 ? 's' : ''}</span>` : ''}</div>
      <div class="profile-grid">
        <div><div class="field-label">Email</div><div class="field-value">${escapeHtml(profile.email || 'Not provided')}</div></div>
        <div><div class="field-label">Mobile number</div><div class="field-value">${escapeHtml(profile.phone || 'Not provided')}</div></div>
        <div><div class="field-label">Department</div><div class="field-value">${escapeHtml(profile.department || '—')}</div></div>
        <div><div class="field-label">Total approved points</div><div class="field-value">${profile.totalPoints}</div></div>
      </div>
      <div style="margin:14px 0; padding:12px; border:1px solid var(--line); border-radius:8px; background:var(--blue-pale);">
        <div class="field-label" style="margin-bottom:6px;">Certificate Drive folder (student has Editor access)</div>
        ${profile.driveFolderLink
          ? `<button type="button" class="btn btn-ghost btn-small profile-view-certificate-btn" data-link="${escapeHtml(profile.driveFolderLink)}">Open folder</button>`
          : `<span style="font-size:0.8rem; color:var(--ink-soft);">Not set up yet — add it from the students table.</span>`}
      </div>
      <h3 style="font-size:0.95rem; margin-bottom:10px;">Submission history</h3>
      <div>${subsHtml}</div>
    `);

    document.querySelectorAll('.profile-view-certificate-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.link) window.open(btn.dataset.link, '_blank', 'noopener');
      });
    });
  }

  return { getToken, setToken, clearToken, getUser, setUser, request, requireAuth, logout, fmtDate, escapeHtml, downloadCsv, openModal, closeModal, renderProfileModal };
})();
