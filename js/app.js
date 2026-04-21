/* ═══════════════════════════════════════
   MKT AI Platform — App Logic
   UC5 / UC2 / UC7 / UC8
═══════════════════════════════════════ */

// ── GLOBAL STATE ──────────────────────────────────────────────────────────────
const STATE = {
  currentTab: 'uc5',
  uc2: {
    confirmedSegment: null,
    segmentName: '',
    segmentCount: 0
  },
  uc7: {
    selectedChannel: 'ZNS',
    selectedVariants: 1,
    generatedDrafts: []
  },
  uc8: {
    campaigns: [],
    currentFilter: 'pending',
    selectedCampaignId: null
  }
};

// ── INIT ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initUC8Campaigns();
  switchTab('uc5');
});

// ════════════════════════════════════════
//  NAVIGATION
// ════════════════════════════════════════
function switchTab(tab) {
  STATE.currentTab = tab;

  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });

  // Show/hide panes
  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === `tab-${tab}`);
  });

  // Update breadcrumb
  const LABELS = {
    uc5: ['UC1', 'Insight Discovery'],
    uc2: ['UC2', 'Segment Builder'],
    uc7: ['UC3', 'Content Recommender'],
    uc8: ['UC4', 'Approval Workflow']
  };
  const [uc, title] = LABELS[tab];
  document.getElementById('breadcrumb').innerHTML =
    `<span>${uc}</span><i class="fa-solid fa-chevron-right"></i><span>${title}</span>`;
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ════════════════════════════════════════
//  WORKFLOW STEP ANIMATOR
// ════════════════════════════════════════
async function animateSteps(prefix, totalSteps, delays) {
  // Reset all steps
  for (let i = 1; i <= totalSteps; i++) {
    const el = document.getElementById(`${prefix}-step-${i}`);
    if (el) {
      el.classList.remove('processing', 'done', 'active-step');
      if (i === 1) el.classList.add('active-step');
    }
  }

  for (let i = 1; i <= totalSteps; i++) {
    const el = document.getElementById(`${prefix}-step-${i}`);
    if (!el) continue;
    el.classList.add('processing');
    el.classList.remove('active-step');
    await sleep(delays[i - 1] || 600);
    el.classList.remove('processing');
    el.classList.add('done');
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ════════════════════════════════════════
//  LOADING OVERLAY
// ════════════════════════════════════════
function showLoading(text, steps = []) {
  const overlay = document.getElementById('loading-overlay');
  document.getElementById('loading-text').textContent = text;
  const stepsEl = document.getElementById('loading-steps');
  stepsEl.innerHTML = steps.map(s =>
    `<div class="loading-step"><span class="ls-icon"><i class="fa-solid fa-circle-notch fa-spin"></i></span>${s}</div>`
  ).join('');
  overlay.classList.remove('hidden');
}

async function updateLoadingSteps(steps, delayMs = 700) {
  const stepsEl = document.getElementById('loading-steps');
  const els = stepsEl.querySelectorAll('.loading-step');
  for (let i = 0; i < els.length; i++) {
    await sleep(delayMs);
    els[i].classList.add('done');
    els[i].querySelector('.ls-icon').innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    if (i < els.length - 1) {
      els[i + 1] && els[i + 1].querySelector('.ls-icon').classList.add('fa-spin');
    }
  }
}

function hideLoading() {
  document.getElementById('loading-overlay').classList.add('hidden');
}

// ════════════════════════════════════════
//  TOAST
// ════════════════════════════════════════
function showToast(msg, type = 'info', duration = 3500) {
  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', info: 'fa-circle-info', warning: 'fa-triangle-exclamation' };
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type]}"></i><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

// ════════════════════════════════════════
//  UC5 — INSIGHT DISCOVERY
// ════════════════════════════════════════
function fillQuestion(btn) {
  document.getElementById('uc5-input').value = btn.textContent.trim();
  document.getElementById('uc5-input').focus();
}

async function sendInsightQuery() {
  const input = document.getElementById('uc5-input');
  const query = input.value.trim();
  if (!query) return;

  const messages = document.getElementById('uc5-messages');

  // Add user message
  appendMessage('user', query);
  input.value = '';

  // Add thinking bubble
  const thinkingId = 'thinking-' + Date.now();
  appendThinking(thinkingId);

  // Animate workflow steps
  const stepsData = matchInsightResponse(query);
  const delays = [400, 600, 900, 800, 600, 300];
  animateSteps('uc5', 6, delays);

  // Simulate processing
  await sleep(800);
  await animateSteps('uc5', 6, [300, 500, 700, 600, 500, 300]);

  // Remove thinking
  const thinkingEl = document.getElementById(thinkingId);
  if (thinkingEl) thinkingEl.remove();

  // Add AI response
  appendAIResponse(stepsData);
}

function matchInsightResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('60 ngày') || q.includes('chưa mua lại') || q.includes('win-back')) {
    return UC5_RESPONSES['winback_60'];
  }
  if (q.includes('top') && (q.includes('q4') || q.includes('giá trị') || q.includes('cao nhất'))) {
    return UC5_RESPONSES['top20_q4'];
  }
  if (q.includes('cohort') || q.includes('retention')) {
    return UC5_RESPONSES['cohort_retention'];
  }
  if (q.includes('polo') && (q.includes('áo khoác') || q.includes('chưa thử'))) {
    return UC5_RESPONSES['polo_jacket'];
  }
  if (q.includes('zalo') || q.includes('sms') || q.includes('kênh') || q.includes('xu hướng')) {
    return UC5_RESPONSES['zalo_sms_trend'];
  }
  if (q.includes('churn') || q.includes('tỷ lệ')) {
    return UC5_RESPONSES['churn_rate'];
  }
  return UC5_RESPONSES['default'];
}

function appendMessage(type, text) {
  const messages = document.getElementById('uc5-messages');
  const div = document.createElement('div');
  if (type === 'user') {
    div.className = 'chat-msg user-msg fade-in';
    div.innerHTML = `
      <div class="user-msg-avatar"><i class="fa-solid fa-user"></i></div>
      <div class="msg-bubble">${escapeHtml(text)}</div>`;
  }
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function appendThinking(id) {
  const messages = document.getElementById('uc5-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg ai-thinking fade-in';
  div.id = id;
  div.innerHTML = `
    <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
    <div class="msg-bubble">
      <span style="font-size:12px;color:var(--text-3)">AI đang phân tích...</span>
      <span class="thinking-dots">
        <span></span><span></span><span></span>
      </span>
    </div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function appendAIResponse(data) {
  const messages = document.getElementById('uc5-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg system-msg fade-in';

  // Build table rows
  const rfmClass = (r) => {
    const v = (r || '').toUpperCase();
    if (v === 'HIGH' || v === 'PLATINUM' || v === 'GOLD') return 'rfm-high';
    if (v === 'MID' || v === 'SILVER') return 'rfm-mid';
    return 'rfm-low';
  };

  const tableRows = data.table.rows.map(row => {
    const lastCell = row[row.length - 1];
    const isBadge = ['HIGH', 'MID', 'LOW', 'PLATINUM', 'GOLD', 'SILVER'].includes((lastCell || '').toUpperCase());
    const cells = row.map((cell, i) => {
      if (i === row.length - 1 && isBadge) {
        return `<td><span class="rfm-badge ${rfmClass(cell)}">${cell}</span></td>`;
      }
      return `<td>${cell}</td>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('');

  // Build suggestions
  const suggestions = (data.suggestions || []).map(s =>
    `<button class="sug-chip" onclick="fillQuestion(this)">${s}</button>`
  ).join('');

  div.innerHTML = `
    <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
    <div class="msg-bubble" style="flex:1">
      <p>${data.response_text}</p>
      <div class="result-card">
        <div class="result-card-title">
          <i class="fa-solid fa-table"></i> ${data.table.title}
        </div>
        <div class="result-card-body" style="overflow-x:auto">
          <table class="result-table">
            <thead><tr>${data.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
      <div class="insight-highlight">
        <i class="fa-solid fa-lightbulb" style="flex-shrink:0"></i>
        <span>${data.highlight}</span>
      </div>
      ${suggestions ? `<div class="suggestion-chips">${suggestions}</div>` : ''}
      
      <div class="insight-approval" style="margin-top: 14px; border-top: 1px dashed var(--border); padding-top: 12px; display: flex; gap: 8px; align-items: center;">
        <span style="font-size: 12px; color: var(--text-3); margin-right: 4px;">Xác nhận insight:</span>
        <button onclick="handleInsightApproval(this, true)" style="background: #f0fdf4; border: 1px solid #bbf7d0; color: #15803d; padding: 5px 12px; border-radius: 6px; font-size: 11px; cursor: pointer; transition: all 0.2s; font-weight: 500;"><i class="fa-solid fa-check"></i> Chính xác</button>
        <button onclick="handleInsightApproval(this, false)" style="background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; padding: 5px 12px; border-radius: 6px; font-size: 11px; cursor: pointer; transition: all 0.2s; font-weight: 500;"><i class="fa-solid fa-xmark"></i> Báo lỗi</button>
      </div>
    </div>`;

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function handleInsightApproval(btn, isApproved) {
  const container = btn.parentElement;
  if (isApproved) {
    container.innerHTML = '<span style="font-size: 12px; color: #15803d; font-weight: 500; background: #f0fdf4; padding: 6px 12px; border-radius: 6px; border: 1px solid #bbf7d0;"><i class="fa-solid fa-circle-check"></i> Đã xác nhận insight chính xác</span>';
    showToast('Đã xác nhận insight! Kết quả sẽ được lưu vào hệ thống.', 'success');
  } else {
    container.innerHTML = '<span style="font-size: 12px; color: #b91c1c; font-weight: 500; background: #fef2f2; padding: 6px 12px; border-radius: 6px; border: 1px solid #fecaca;"><i class="fa-solid fa-circle-exclamation"></i> Đã gửi báo cáo lỗi đến AI Team</span>';
    showToast('Cảm ơn bạn đã phản hồi. AI Team sẽ kiểm tra lại.', 'info');
  }
}

// ════════════════════════════════════════
//  UC2 — SEGMENT BUILDER
// ════════════════════════════════════════
function fillSegment(span) {
  document.getElementById('uc2-input').value = span.textContent.trim();
}

async function buildSegment() {
  const input = document.getElementById('uc2-input').value.trim();
  if (!input) {
    showToast('Vui lòng mô tả segment trước khi xây dựng', 'warning');
    return;
  }

  const btn = document.getElementById('uc2-build-btn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Đang xử lý...';

  // Animate workflow steps
  animateSteps('uc2', 6, [300, 700, 900, 600, 400, 0]);

  // Show loading
  showLoading('SegmentChat Agent đang xử lý...', [
    'Phân tích mô tả tiếng Việt...',
    'Chuyển đổi sang Filter Logic...',
    'Truy vấn Elasticsearch (6M records)...',
    'Tổng hợp Preview Segment...'
  ]);
  await updateLoadingSteps([], 800);
  await sleep(3200);
  hideLoading();

  // Match segment data
  const segData = matchSegmentData(input);

  // Show filter card
  renderFilterCard(segData);

  // Show result panel
  renderSegmentResult(segData, input);

  btn.disabled = false;
  btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Xây dựng Segment';

  showToast('Segment đã được tạo thành công!', 'success');
}

function matchSegmentData(input) {
  const q = input.toLowerCase();

  for (const [key, data] of Object.entries(UC2_SEGMENTS)) {
    if (key === 'default') continue;
    if (data.keywords && data.keywords.some(kw => q.includes(kw.toLowerCase()))) {
      return { ...data, key };
    }
  }
  return { ...UC2_SEGMENTS['default'], key: 'default' };
}

function renderFilterCard(segData) {
  const card = document.getElementById('uc2-filter-card');
  const tags = document.getElementById('uc2-filter-tags');
  const json = document.getElementById('uc2-json-preview');

  tags.innerHTML = segData.filters.map(f =>
    `<div class="filter-tag"><i class="fa-solid ${f.icon}"></i><strong>${f.label}:</strong> ${f.value}</div>`
  ).join('');

  json.textContent = segData.json;
  card.classList.remove('hidden');
  card.classList.add('fade-in');
}

function renderSegmentResult(segData, inputText) {
  const panel = document.getElementById('uc2-result-panel');

  // Update stats
  document.getElementById('uc2-count').textContent = segData.count.toLocaleString('vi-VN');
  document.getElementById('uc2-pct').textContent = segData.pct;
  document.getElementById('uc2-avg-order').textContent = segData.avg_order;
  document.getElementById('uc2-avg-days').textContent = segData.avg_days;

  // Warning
  const warning = document.getElementById('uc2-warning');
  if (segData.warning || segData.count < 500) {
    warning.classList.remove('hidden');
    document.getElementById('uc2-warning-text').textContent =
      `Số lượng KH (${segData.count.toLocaleString()}) thấp hơn ngưỡng 500. AI gợi ý nới rộng điều kiện.`;
  } else {
    warning.classList.add('hidden');
  }

  // Table
  const tbody = document.getElementById('uc2-tbody');
  tbody.innerHTML = segData.rows.map(row => {
    const rfmClass = row[5] === 'HIGH' ? 'rfm-high' : row[5] === 'MID' ? 'rfm-mid' : 'rfm-low';
    return `<tr>
      <td><code style="font-size:11px">${row[0]}</code></td>
      <td>${row[1]}</td>
      <td><i class="fa-solid fa-location-dot" style="color:var(--text-3);margin-right:4px"></i>${row[2]}</td>
      <td>${row[3]}</td>
      <td>${row[4]}</td>
      <td><span class="rfm-badge ${rfmClass}">${row[5]}</span></td>
    </tr>`;
  }).join('');

  // Save state
  STATE.uc2.segmentName = inputText.substring(0, 40) + (inputText.length > 40 ? '...' : '');
  STATE.uc2.segmentCount = segData.count;

  panel.classList.remove('hidden');
  panel.classList.add('fade-in');
}

function expandCondition() {
  const input = document.getElementById('uc2-input');
  input.value = input.value + ' (nới rộng: +30 ngày, thêm khu vực lân cận)';
  buildSegment();
  showToast('Đã nới rộng điều kiện segment', 'info');
}

function rejectSegment() {
  document.getElementById('uc2-result-panel').classList.add('hidden');
  document.getElementById('uc2-filter-card').classList.add('hidden');
  document.getElementById('uc2-input').value = '';
  document.getElementById('uc2-input').focus();
  showToast('Đã xóa. Nhập lại mô tả segment mới.', 'info');
}

async function confirmSegment() {
  const panel = document.getElementById('uc2-result-panel');
  const exportCard = document.getElementById('uc2-export-card');

  // Animate workflow steps to done
  await animateSteps('uc2', 6, [0, 0, 0, 0, 200, 400]);

  exportCard.classList.remove('hidden');
  exportCard.classList.add('fade-in');

  // Save to state for UC7
  STATE.uc2.confirmedSegment = STATE.uc2.segmentName;

  showToast(`Segment xác nhận: ${STATE.uc2.segmentCount.toLocaleString()} KH`, 'success');

  // Scroll to export
  setTimeout(() => exportCard.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
}

function exportChannel(channel) {
  const statusEl = document.getElementById('uc2-export-status');
  const count = STATE.uc2.segmentCount || 0;

  statusEl.classList.remove('hidden');
  statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i>
    Đang export <strong>${count.toLocaleString()} Customer ID</strong> sang <strong>${channel}</strong>...`;

  setTimeout(() => {
    statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i>
      ✅ Đã export thành công <strong>${count.toLocaleString()} Customer ID</strong> sang <strong>${channel}</strong>.
      <span style="color:var(--text-3);margin-left:8px">• PII ở lại on-premise</span>`;
    showToast(`Export ${count.toLocaleString()} KH sang ${channel} thành công!`, 'success');
  }, 1500);
}

function sendToUC7() {
  // Update UC7 segment chip
  const name = STATE.uc2.segmentName || 'Segment từ UC2';
  const count = STATE.uc2.segmentCount || 0;
  STATE.uc2.confirmedSegment = name;

  switchTab('uc7');

  setTimeout(() => {
    const chip = document.getElementById('uc7-segment-chip');
    chip.classList.add('has-segment');
    chip.querySelector('#uc7-segment-name').textContent = name;
    const countEl = chip.querySelector('#uc7-segment-count');
    countEl.textContent = count.toLocaleString() + ' KH';
    countEl.classList.remove('hidden');
    showToast('Segment đã được chuyển sang UC3!', 'success');
  }, 300);
}

// ════════════════════════════════════════
//  UC7 — CONTENT RECOMMENDER
// ════════════════════════════════════════
function selectChannel(btn) {
  document.querySelectorAll('.ch-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  STATE.uc7.selectedChannel = btn.dataset.ch;
}

function selectVariants(btn, count) {
  document.querySelectorAll('.var-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  STATE.uc7.selectedVariants = count;
}

async function generateContent() {
  const goal = document.getElementById('uc7-goal').value;
  const channel = STATE.uc7.selectedChannel;
  const variants = STATE.uc7.selectedVariants;

  const btn = document.getElementById('uc7-gen-btn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> ContentGen đang tạo...';

  // Animate workflow steps
  animateSteps('uc7', 6, [300, 500, 900, 600, 400, 0]);

  // Loading
  showLoading('ContentGen Agent đang tạo nội dung...', [
    'Đọc KH profile của segment...',
    'Load Brand Voice YODY...',
    'Tối ưu nội dung cho kênh ' + channel + '...',
    'Tạo ' + variants + ' biến thể...'
  ]);
  await updateLoadingSteps([], 900);
  await sleep(3600);
  hideLoading();

  // Render drafts
  renderDrafts(goal, channel, variants);

  btn.disabled = false;
  btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Tạo nội dung với AI';

  showToast(`Đã tạo ${variants} bản draft nội dung!`, 'success');
}

function renderDrafts(goal, channel, variants) {
  const placeholder = document.getElementById('uc7-placeholder');
  const container = document.getElementById('uc7-drafts');

  placeholder.classList.add('hidden');
  container.classList.remove('hidden');
  container.innerHTML = '';

  const templates = UC7_CONTENT_TEMPLATES[goal] || UC7_CONTENT_TEMPLATES['winback'];
  const channelTemplates = templates[channel] || templates['ZNS'];
  const variantKeys = ['A', 'B', 'C'].slice(0, variants);

  const goalLabels = {
    winback: 'Win-back', upsell: 'Upsell', birthday: 'Birthday',
    promo: 'Flash Sale', loyalty: 'Loyalty'
  };
  const channelIcons = {
    ZNS: 'fa-paper-plane', SMS: 'fa-sms', Email: 'fa-envelope', Push: 'fa-bell'
  };

  variantKeys.forEach((key, idx) => {
    const content = channelTemplates[key] || Object.values(channelTemplates)[0];
    const card = document.createElement('div');
    card.className = 'draft-card fade-in';
    card.id = `draft-${key}`;
    card.innerHTML = `
      <div class="draft-header">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="draft-label">Biến thể ${key}</span>
          <span style="font-size:12px;color:var(--text-2)">${goalLabels[goal] || goal}</span>
        </div>
        <span class="draft-ch-label">
          <i class="fa-solid ${channelIcons[channel] || 'fa-paper-plane'}"></i> ${channel}
        </span>
      </div>
      <div class="draft-body">
        <label style="font-size:11px;font-weight:600;color:var(--text-3);display:block;margin-bottom:6px">
          NỘI DUNG (có thể chỉnh sửa)
        </label>
        <textarea class="draft-content-text" id="draft-content-${key}" rows="8">${content}</textarea>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:11px;color:var(--text-3)">
            <i class="fa-solid fa-chart-simple"></i> Độ phù hợp: <strong style="color:#10b981">${88 + idx * 3}%</strong>
          </div>
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:11px;color:var(--text-3)">
            <i class="fa-solid fa-ruler"></i> ${content.length} ký tự
          </div>
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:11px;color:var(--text-3)">
            <i class="fa-solid fa-brain"></i> Brand Voice: YODY ✓
          </div>
        </div>
      </div>
      <div class="draft-footer">
        <span class="draft-meta">Tạo bởi ContentGen Agent lúc ${new Date().toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit'})}</span>
        <div class="draft-actions">
          <button class="btn-secondary" onclick="regenerateDraft('${key}','${goal}','${channel}')">
            <i class="fa-solid fa-rotate"></i> Tạo lại
          </button>
          <button class="btn-primary" onclick="submitToUC8('${key}')">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Gửi sang UC4
          </button>
        </div>
      </div>`;

    container.appendChild(card);
  });
}

async function regenerateDraft(variantKey, goal, channel) {
  showToast(`Đang tạo lại Biến thể ${variantKey}...`, 'info', 2000);
  await sleep(1500);

  const templates = UC7_CONTENT_TEMPLATES[goal] || UC7_CONTENT_TEMPLATES['winback'];
  const channelTemplates = templates[channel] || templates['ZNS'];
  const keys = Object.keys(channelTemplates);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  const newContent = channelTemplates[randomKey];

  const textarea = document.getElementById(`draft-content-${variantKey}`);
  if (textarea) {
    textarea.value = newContent;
    textarea.style.border = '1px solid var(--uc7)';
    setTimeout(() => textarea.style.border = '', 1500);
  }
  showToast(`Biến thể ${variantKey} đã được tạo lại!`, 'success');
}

function submitToUC8(variantKey) {
  const textarea = document.getElementById(`draft-content-${variantKey}`);
  const content = textarea ? textarea.value : '';
  const goal = document.getElementById('uc7-goal').value;
  const channel = STATE.uc7.selectedChannel;
  const segmentName = STATE.uc2.confirmedSegment || 'Segment từ UC2';
  const segmentCount = STATE.uc2.segmentCount || 0;

  const goalLabels = {
    winback: 'Win-back', upsell: 'Upsell', birthday: 'Birthday Campaign',
    promo: 'Flash Sale', loyalty: 'Loyalty Reward'
  };

  const newCampaign = {
    id: `CP-2025-${String(Date.now()).slice(-4)}`,
    name: `${goalLabels[goal]} — ${channel} (${new Date().toLocaleDateString('vi-VN')})`,
    status: 'pending',
    segment: segmentName,
    segment_count: segmentCount,
    channel: channel,
    goal: goalLabels[goal],
    content_variant: `Biến thể ${variantKey}`,
    content: content,
    submitter: 'Nguyễn Thị Mai',
    submit_time: `Hôm nay, ${new Date().toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit'})}`,
    estimated_reach: `${(segmentCount || 0).toLocaleString('vi-VN')} KH`,
    estimated_budget: computeBudget(channel, segmentCount),
    notes: '',
    reviewer: null,
    review_note: ''
  };

  STATE.uc8.campaigns.unshift(newCampaign);
  updateCampaignCounts();

  // Animate step 6
  const step6 = document.getElementById('uc7-step-6');
  if (step6) step6.classList.add('done');

  showToast(`Campaign đã gửi sang UC4 để duyệt!`, 'success');
  setTimeout(() => switchTab('uc8'), 1200);
}

function computeBudget(channel, count) {
  if (channel === 'Email') return '0đ (Email)';
  if (channel === 'Push') return '0đ (Push)';
  const rate = channel === 'ZNS' ? 1500 : 800;
  return `${((count || 0) * rate).toLocaleString('vi-VN')}đ`;
}

// ════════════════════════════════════════
//  UC8 — APPROVAL WORKFLOW
// ════════════════════════════════════════
function initUC8Campaigns() {
  STATE.uc8.campaigns = JSON.parse(JSON.stringify(UC8_SAMPLE_CAMPAIGNS));
  renderCampaignList('pending');
  updateCampaignCounts();
}

function updateCampaignCounts() {
  const campaigns = STATE.uc8.campaigns;
  ['pending', 'approved', 'rejected', 'sent'].forEach(s => {
    const el = document.getElementById(`count-${s}`);
    if (el) el.textContent = campaigns.filter(c => c.status === s).length;
  });
}

function filterCampaigns(status, btn) {
  document.querySelectorAll('.ctab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  STATE.uc8.currentFilter = status;
  STATE.uc8.selectedCampaignId = null;
  document.getElementById('uc8-detail-panel').innerHTML = `
    <div class="detail-placeholder">
      <i class="fa-solid fa-list-check fa-3x"></i>
      <p>Chọn một campaign từ danh sách để xem chi tiết và thực hiện duyệt</p>
    </div>`;
  renderCampaignList(status);
}

function renderCampaignList(status) {
  const list = document.getElementById('uc8-campaign-list');
  const filtered = STATE.uc8.campaigns.filter(c => c.status === status);

  if (filtered.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:32px;color:var(--text-3);font-size:13px">
      <i class="fa-solid fa-inbox fa-2x" style="display:block;margin-bottom:12px;opacity:.4"></i>
      Không có campaign nào trong trạng thái này.
    </div>`;
    return;
  }

  list.innerHTML = filtered.map(c => {
    const statusLabel = { pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối', sent: 'Đã gửi' };
    const isSelected = c.id === STATE.uc8.selectedCampaignId;
    return `
      <div class="campaign-item ${isSelected ? 'selected' : ''}" onclick="selectCampaign('${c.id}')">
        <div class="ci-top">
          <span class="ci-name">${c.name}</span>
          <span class="status-pill status-${c.status}">${statusLabel[c.status]}</span>
        </div>
        <div class="ci-meta">
          <span><i class="fa-solid fa-users"></i> ${c.segment_count.toLocaleString('vi-VN')} KH</span>
          <span><i class="fa-solid fa-paper-plane"></i> ${c.channel}</span>
          <span><i class="fa-solid fa-clock"></i> ${c.submit_time}</span>
        </div>
      </div>`;
  }).join('');
}

function selectCampaign(id) {
  STATE.uc8.selectedCampaignId = id;
  const campaign = STATE.uc8.campaigns.find(c => c.id === id);
  if (!campaign) return;

  // Re-render list to update selected state
  renderCampaignList(STATE.uc8.currentFilter);

  // Render detail
  renderCampaignDetail(campaign);
}

function renderCampaignDetail(campaign) {
  const panel = document.getElementById('uc8-detail-panel');
  const statusLabel = { pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối', sent: 'Đã gửi' };
  const statusColors = { pending: '#854d0e', approved: '#15803d', rejected: '#991b1b', sent: '#0369a1' };

  const notifBar = `
    <div class="notification-bar">
      <div class="notif-item notif-zalo"><i class="fa-solid fa-paper-plane notif-icon"></i> Zalo: Đã gửi thông báo đến MKT Lead</div>
      <div class="notif-item notif-slack"><i class="fa-brands fa-slack notif-icon"></i> Slack: #mkt-approvals — campaign mới cần review</div>
      <div class="notif-item notif-email"><i class="fa-solid fa-envelope notif-icon"></i> Email: Gửi đến lead@yody.vn</div>
    </div>`;

  const approvalActions = campaign.status === 'pending' ? `
    <div class="approval-actions">
      <textarea class="approval-note" id="review-note-${campaign.id}" placeholder="Ghi chú (tùy chọn)..." rows="2"></textarea>
      <button class="btn-approve" onclick="approveCampaign('${campaign.id}')">
        <i class="fa-solid fa-check"></i> Duyệt
      </button>
      <button class="btn-reject" onclick="rejectCampaign('${campaign.id}')">
        <i class="fa-solid fa-xmark"></i> Từ chối
      </button>
    </div>` : '';

  const sentInfo = campaign.status === 'sent' ? `
    <div class="sent-badge">
      <i class="fa-solid fa-rocket"></i>
      <div>
        <div><strong>Đã gửi lúc:</strong> ${campaign.sent_time}</div>
        <div style="margin-top:3px">${campaign.sent_result || ''}</div>
      </div>
    </div>` : '';

  const reviewSection = campaign.reviewer ? `
    <div class="detail-section">
      <div class="detail-section-title"><i class="fa-solid fa-user-check"></i> Kết quả review</div>
      <div class="detail-row">
        <span class="detail-row-label">Người duyệt</span>
        <span class="detail-row-value">${campaign.reviewer}</span>
      </div>
      <div class="detail-row">
        <span class="detail-row-label">Ghi chú</span>
        <span class="detail-row-value">${campaign.review_note}</span>
      </div>
    </div>` : '';

  panel.innerHTML = `
    <div class="campaign-detail-card fade-in">
      <div class="detail-top">
        <div>
          <div class="detail-title">${campaign.name}</div>
          <div class="detail-sub">${campaign.id} · ${campaign.submit_time}</div>
        </div>
        <span class="status-pill status-${campaign.status}" style="font-size:12px;padding:4px 12px">
          ${statusLabel[campaign.status]}
        </span>
      </div>

      <div class="detail-body">
        <!-- Thông báo đã gửi -->
        ${campaign.status === 'pending' ? `
        <div class="detail-section">
          <div class="detail-section-title"><i class="fa-solid fa-bell"></i> Thông báo đã gửi</div>
          ${notifBar}
        </div>` : ''}

        <!-- Campaign Package -->
        <div class="detail-section">
          <div class="detail-section-title"><i class="fa-solid fa-box"></i> Campaign Package</div>
          <div class="detail-row">
            <span class="detail-row-label">Segment</span>
            <span class="detail-row-value">${campaign.segment} (${campaign.segment_count.toLocaleString('vi-VN')} KH)</span>
          </div>
          <div class="detail-row">
            <span class="detail-row-label">Kênh gửi</span>
            <span class="detail-row-value">${campaign.channel}</span>
          </div>
          <div class="detail-row">
            <span class="detail-row-label">Mục tiêu</span>
            <span class="detail-row-value">${campaign.goal}</span>
          </div>
          <div class="detail-row">
            <span class="detail-row-label">Biến thể content</span>
            <span class="detail-row-value">${campaign.content_variant}</span>
          </div>
          <div class="detail-row">
            <span class="detail-row-label">Người tạo</span>
            <span class="detail-row-value">${campaign.submitter}</span>
          </div>
          <div class="detail-row">
            <span class="detail-row-label">Ước tính reach</span>
            <span class="detail-row-value">${campaign.estimated_reach}</span>
          </div>
          <div class="detail-row">
            <span class="detail-row-label">Ước tính chi phí</span>
            <span class="detail-row-value">${campaign.estimated_budget}</span>
          </div>
          ${campaign.notes ? `<div class="detail-row">
            <span class="detail-row-label">Ghi chú</span>
            <span class="detail-row-value">${campaign.notes}</span>
          </div>` : ''}
        </div>

        <!-- Nội dung -->
        <div class="detail-section">
          <div class="detail-section-title"><i class="fa-solid fa-file-lines"></i> Nội dung Campaign</div>
          <div class="content-preview-box">${campaign.content.replace(/\n/g, '<br>')}</div>
        </div>

        ${reviewSection}
        ${sentInfo}
      </div>

      ${approvalActions}
    </div>`;
}

async function approveCampaign(id) {
  const campaign = STATE.uc8.campaigns.find(c => c.id === id);
  if (!campaign) return;

  const noteEl = document.getElementById(`review-note-${id}`);
  const note = noteEl ? noteEl.value.trim() : '';

  // Animate steps
  await animateSteps('uc8', 6, [0, 0, 0, 200, 400, 600]);

  campaign.status = 'approved';
  campaign.reviewer = 'Nguyễn Văn Khoa (MKT Lead)';
  campaign.review_note = note || 'Đã duyệt';

  updateCampaignCounts();
  renderCampaignList(STATE.uc8.currentFilter);
  renderCampaignDetail(campaign);

  showToast(`✅ Campaign "${campaign.name}" đã được duyệt!`, 'success');

  // Auto-send after 2 seconds
  setTimeout(async () => {
    await sendCampaign(id);
  }, 2000);
}

async function rejectCampaign(id) {
  const campaign = STATE.uc8.campaigns.find(c => c.id === id);
  if (!campaign) return;

  const noteEl = document.getElementById(`review-note-${id}`);
  const note = noteEl ? noteEl.value.trim() : '';

  campaign.status = 'rejected';
  campaign.reviewer = 'Nguyễn Văn Khoa (MKT Lead)';
  campaign.review_note = note || 'Cần chỉnh sửa lại';

  updateCampaignCounts();
  renderCampaignList(STATE.uc8.currentFilter);
  renderCampaignDetail(campaign);

  showToast(`❌ Campaign "${campaign.name}" đã bị từ chối.`, 'error');
}

async function sendCampaign(id) {
  const campaign = STATE.uc8.campaigns.find(c => c.id === id);
  if (!campaign || campaign.status !== 'approved') return;

  showToast('🚀 Hệ thống đang tự động gửi campaign...', 'info', 2500);

  await sleep(2500);

  campaign.status = 'sent';
  campaign.sent_time = new Date().toLocaleString('vi-VN', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
  campaign.sent_result = `Open rate: ${(65 + Math.random() * 15).toFixed(1)}% | CTR: ${(8 + Math.random() * 8).toFixed(1)}% | Conversion: ${(3 + Math.random() * 4).toFixed(1)}%`;

  updateCampaignCounts();
  renderCampaignList(STATE.uc8.currentFilter);
  renderCampaignDetail(campaign);

  showToast(`🚀 Campaign đã gửi thành công đến ${campaign.estimated_reach}!`, 'success');
}

function createSampleCampaign() {
  const sampleNames = [
    'Re-engagement KH Lâu Ngày',
    'Upsell BST Xuân 2025',
    'Onboarding KH Mới Tuần Này',
    'Birthday Tháng 2 Campaign',
    'Flash Sale Cuối Tuần'
  ];

  const channels = ['ZNS Zalo', 'SMS', 'Email', 'Push Notification'];
  const goals = ['Win-back', 'Upsell', 'Birthday Campaign', 'Flash Sale', 'Loyalty Reward'];

  const newCampaign = {
    id: `CP-DEMO-${String(Date.now()).slice(-4)}`,
    name: sampleNames[Math.floor(Math.random() * sampleNames.length)],
    status: 'pending',
    segment: 'Segment Demo',
    segment_count: Math.floor(1000 + Math.random() * 10000),
    channel: channels[Math.floor(Math.random() * channels.length)],
    goal: goals[Math.floor(Math.random() * goals.length)],
    content_variant: 'Biến thể A',
    content: 'Chào [Tên KH]! YODY có tin vui dành cho bạn...\n[Nội dung campaign demo]',
    submitter: 'Demo User',
    submit_time: `Hôm nay, ${new Date().toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit'})}`,
    estimated_reach: '5.000 KH',
    estimated_budget: '7.500.000đ',
    notes: 'Campaign tạo từ nút demo',
    reviewer: null,
    review_note: ''
  };

  STATE.uc8.campaigns.unshift(newCampaign);
  updateCampaignCounts();

  // Switch to pending tab
  document.querySelectorAll('.ctab').forEach(t => t.classList.remove('active'));
  document.querySelector('.ctab').classList.add('active');
  STATE.uc8.currentFilter = 'pending';
  renderCampaignList('pending');

  showToast(`Campaign mẫu "${newCampaign.name}" đã được tạo!`, 'success');
}
