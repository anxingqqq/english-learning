/**
 * 英语升学考试学习网站 - 写作模块
 */

// ========== 全局状态 ==========
let currentPrompt = null;
let currentFilter = 'all';
let timerInterval = null;
let seconds = 0;
let isTimerRunning = false;

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  renderPrompts(SITE_DATA.writingPrompts);
  renderHistory();

  // 筛选按钮事件
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      filterPrompts();
    });
  });

  // 编辑器输入事件 - 字数统计
  const editor = document.getElementById('essayEditor');
  if (editor) {
    editor.addEventListener('input', updateWordCount);
  }
});

// ========== 统计信息 ==========
function renderStats() {
  const savedEssays = getSavedEssays();
  const totalPractice = savedEssays.length;
  const totalWords = savedEssays.reduce((sum, e) => sum + (e.wordCount || 0), 0);
  const totalPrompts = SITE_DATA.writingPrompts.length;

  document.getElementById('statsBar').innerHTML = `
    <div class="stat-card">
      <div class="num">${totalPrompts}</div>
      <div class="label">总题目数</div>
    </div>
    <div class="stat-card">
      <div class="num">${totalPractice}</div>
      <div class="label">已练习</div>
    </div>
    <div class="stat-card">
      <div class="num">${totalWords}</div>
      <div class="label">总写作字数</div>
    </div>
  `;
}

// ========== 渲染题目列表 ==========
function renderPrompts(prompts) {
  const grid = document.getElementById('promptGrid');

  if (prompts.length === 0) {
    grid.innerHTML = '<div style="text-align:center;padding:60px 0;color:var(--gray-400)">没有找到匹配的题目</div>';
    return;
  }

  grid.innerHTML = prompts.map(p => {
    const examTagClass = p.examType === '考研英语' ? 'ky' : 'zsb';
    const diffClass = `difficulty-${p.difficulty}`;
    const diffText = p.difficulty === 'easy' ? '简单' : p.difficulty === 'medium' ? '中等' : '困难';

    return `
      <div class="prompt-card" onclick="openWorkspace('${p.id}')">
        <span class="exam-tag ${examTagClass}">${p.examType}</span>
        <h4>${p.title}</h4>
        <p class="prompt-desc">${p.description}</p>
        <div class="meta">
          <span>📝 ${p.wordTarget} 词</span>
          <span class="${diffClass}">● ${diffText}</span>
        </div>
      </div>
    `;
  }).join('');
}

// ========== 筛选 ==========
function filterPrompts() {
  let filtered = [...SITE_DATA.writingPrompts];

  if (currentFilter === 'easy') {
    filtered = filtered.filter(p => p.difficulty === 'easy');
  } else if (currentFilter === 'medium') {
    filtered = filtered.filter(p => p.difficulty === 'medium');
  } else if (currentFilter === 'hard') {
    filtered = filtered.filter(p => p.difficulty === 'hard');
  } else if (currentFilter !== 'all') {
    filtered = filtered.filter(p => p.examType === currentFilter);
  }

  renderPrompts(filtered);
}

// ========== 打开写作工作区 ==========
function openWorkspace(promptId) {
  const prompt = SITE_DATA.writingPrompts.find(p => p.id === promptId);
  if (!prompt) return;

  currentPrompt = prompt;
  const workspace = document.getElementById('writingWorkspace');
  workspace.classList.add('open');
  document.body.style.overflow = 'hidden';

  // 设置标题
  document.getElementById('wsTitle').textContent = prompt.title;

  // 设置侧边栏
  const sidebar = document.getElementById('wsSidebar');
  sidebar.innerHTML = `
    <h4>📌 写作题目</h4>
    <div class="prompt-text">${prompt.prompt}</div>

    <div class="requirements">
      <h5>写作要求</h5>
      <ul>
        <li>字数要求：${prompt.wordTarget} 词</li>
        <li>考试类型：${prompt.examType}</li>
      </ul>
    </div>

    ${prompt.tips ? `
    <div class="requirements">
      <h5>💡 写作提示</h5>
      <ul>
        ${prompt.tips.map(t => `<li>${t}</li>`).join('')}
      </ul>
    </div>
    ` : ''}

    <div class="requirements">
      <h5>📊 评分标准</h5>
      <ul>
        ${Object.entries(prompt.scoringCriteria).map(([key, val]) => `<li>${key}：${val}</li>`).join('')}
      </ul>
    </div>
  `;

  // 设置范文
  const sampleContent = document.getElementById('sampleContent');
  sampleContent.textContent = prompt.sample || '';
  document.getElementById('sampleToggle').textContent = '📖 查看范文';
  sampleContent.classList.remove('open');

  // 重置编辑器
  const editor = document.getElementById('essayEditor');
  editor.value = '';
  editor.placeholder = '在此开始写作...';
  updateWordCount();

  // 重置计时器
  resetTimer();
}

// ========== 关闭工作区 ==========
function closeWorkspace() {
  // 如果有内容，询问是否保存
  const editor = document.getElementById('essayEditor');
  if (editor.value.trim().length > 0) {
    if (!confirm('你还有未保存的内容，确定要退出吗？')) {
      return;
    }
  }

  const workspace = document.getElementById('writingWorkspace');
  workspace.classList.remove('open');
  document.body.style.overflow = '';
  currentPrompt = null;
  stopTimer();
  renderStats();
  renderHistory();
}

// ========== 字数统计 ==========
function updateWordCount() {
  const editor = document.getElementById('essayEditor');
  const text = editor.value.trim();
  // 英文按空格分词
  const words = text ? text.split(/\s+/).filter(w => w.length > 0) : [];
  document.getElementById('wordCount').textContent = words.length;
}

function getWordCount() {
  const editor = document.getElementById('essayEditor');
  const text = editor.value.trim();
  return text ? text.split(/\s+/).filter(w => w.length > 0).length : 0;
}

// ========== 计时器 ==========
function startTimer() {
  if (isTimerRunning) return;
  isTimerRunning = true;
  document.querySelector('.ws-timer').classList.add('running');

  timerInterval = setInterval(() => {
    seconds++;
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    document.getElementById('wsTimer').textContent = `⏱ ${mins}:${secs}`;
  }, 1000);
}

function stopTimer() {
  isTimerRunning = false;
  document.querySelector('.ws-timer').classList.remove('running');
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function resetTimer() {
  stopTimer();
  seconds = 0;
  document.getElementById('wsTimer').textContent = '⏱ 00:00';
}

// ========== 保存作文 ==========
function saveEssay() {
  if (!currentPrompt) return;

  const editor = document.getElementById('essayEditor');
  const content = editor.value.trim();

  if (!content) {
    showToast('请先写一些内容再保存');
    return;
  }

  const wordCount = getWordCount();
  const saved = getSavedEssays();

  // 检查是否已经写过这个题目，如果是则更新
  const existingIndex = saved.findIndex(e => e.promptId === currentPrompt.id);

  const essay = {
    promptId: currentPrompt.id,
    title: currentPrompt.title,
    examType: currentPrompt.examType,
    content: content,
    wordCount: wordCount,
    timeSpent: seconds,
    savedAt: new Date().toLocaleString('zh-CN')
  };

  if (existingIndex >= 0) {
    saved[existingIndex] = essay;
  } else {
    saved.push(essay);
  }

  localStorage.setItem('english-learning-essays', JSON.stringify(saved));

  showToast('✅ 保存成功！');
  document.getElementById('saveStatus').textContent = '';
}

// ========== 范文切换 ==========
function toggleSample() {
  const sample = document.getElementById('sampleContent');
  const toggle = document.getElementById('sampleToggle');
  const isOpen = sample.classList.toggle('open');
  toggle.textContent = isOpen ? '📖 收起范文' : '📖 查看范文';
}

// ========== 本地存储 ==========
function getSavedEssays() {
  try {
    return JSON.parse(localStorage.getItem('english-learning-essays')) || [];
  } catch {
    return [];
  }
}

// ========== 渲染历史记录 ==========
function renderHistory() {
  const list = document.getElementById('historyList');
  const essays = getSavedEssays();

  if (essays.length === 0) {
    list.innerHTML = '<div class="history-empty">还没有练习记录，开始你的第一次写作吧！</div>';
    return;
  }

  // 按保存时间倒序
  essays.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));

  list.innerHTML = essays.map((e, i) => {
    const timeStr = e.timeSpent ? `${Math.floor(e.timeSpent / 60)}分${e.timeSpent % 60}秒` : '--';
    return `
      <div class="history-item">
        <div class="info">
          <h5>${e.title}</h5>
          <div class="sub">
            ${e.examType} · ${e.wordCount} 词 · 用时 ${timeStr} · ${e.savedAt}
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" onclick="viewHistory(${i})">查看</button>
          <button class="btn btn-outline btn-sm" style="color:var(--danger);border-color:var(--danger)" onclick="deleteHistory(${i})">删除</button>
        </div>
      </div>
    `;
  }).join('');
}

// ========== 查看历史作文 ==========
function viewHistory(index) {
  const essays = getSavedEssays();
  const essay = essays[index];
  if (!essay) return;

  // 打开工作区并加载内容
  openWorkspace(essay.promptId);

  // 稍后填充内容（等待工作区渲染完成）
  setTimeout(() => {
    const editor = document.getElementById('essayEditor');
    editor.value = essay.content;
    updateWordCount();
    editor.placeholder = '';
    showToast('已加载历史记录');
  }, 100);
}

// ========== 删除历史 ==========
function deleteHistory(index) {
  if (!confirm('确定要删除这条记录吗？')) return;

  const essays = getSavedEssays();
  essays.splice(index, 1);
  localStorage.setItem('english-learning-essays', JSON.stringify(essays));
  renderHistory();
  renderStats();
  showToast('已删除');
}

// ========== Toast 提示 ==========
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2000);
}

// ========== 键盘快捷键 ==========
document.addEventListener('keydown', (e) => {
  // Ctrl+Enter 保存
  if (e.ctrlKey && e.key === 'Enter') {
    const workspace = document.getElementById('writingWorkspace');
    if (workspace.classList.contains('open')) {
      e.preventDefault();
      saveEssay();
    }
  }

  // Escape 关闭工作区
  if (e.key === 'Escape') {
    const workspace = document.getElementById('writingWorkspace');
    if (workspace.classList.contains('open')) {
      closeWorkspace();
    }
  }
});
