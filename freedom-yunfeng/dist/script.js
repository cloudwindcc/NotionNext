const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

function closeMenu() {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '打开导航菜单');
  mobileNav.hidden = true;
  document.body.classList.remove('menu-open');
}

if (menuButton && mobileNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? '打开导航菜单' : '关闭导航菜单');
    mobileNav.hidden = isOpen;
    document.body.classList.toggle('menu-open', !isOpen);
  });
  mobileNav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

const checklist = [...document.querySelectorAll('.checklist-items input[data-check]')];
const count = document.getElementById('checklist-count');
const bar = document.getElementById('checklist-bar');
const resetButton = document.getElementById('reset-checklist');
const storageKey = 'yunfeng-freedom-checklist-v1';

function saveChecklist() {
  try {
    const checked = checklist.filter(item => item.checked).map(item => item.dataset.check);
    localStorage.setItem(storageKey, JSON.stringify(checked));
  } catch {
    // The checklist remains usable for this visit when storage is unavailable.
  }
}

function updateChecklist() {
  const completed = checklist.filter(item => item.checked).length;
  count.textContent = `${completed} / ${checklist.length} 已完成`;
  bar.style.width = `${(completed / checklist.length) * 100}%`;
}

if (checklist.length && count && bar) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) checklist.forEach(item => { item.checked = saved.includes(item.dataset.check); });
  } catch {
    // Ignore invalid or unavailable local state.
  }
  updateChecklist();
  checklist.forEach(item => item.addEventListener('change', () => {
    updateChecklist();
    saveChecklist();
  }));
  resetButton?.addEventListener('click', () => {
    checklist.forEach(item => { item.checked = false; });
    updateChecklist();
    saveChecklist();
  });
}

const copyButton = document.getElementById('copy-template');
const copyStatus = document.getElementById('copy-status');
const researchTemplate = `投资研究 / 复盘卡

研究对象：
研究日期：
目标与期限：

1. 核心假设
我认为它值得研究，因为：

2. 基本面
商业模式、利润与现金流：
负债、竞争与估值：
一手资料及日期：

3. 供需面
需求、供给、库存或产能的变化：
一手资料及日期：

4. 技术面
趋势、成交量与关键位置：
什么价格行为会推翻当前观察：

5. 反方证据与风险
最有力的反对理由：
判断失效的条件与可承受风险：

6. 复盘
约定复盘日期：
事实如何变化；我学到了什么：`;

async function copyResearchTemplate() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(researchTemplate);
    } else {
      const field = document.createElement('textarea');
      field.value = researchTemplate;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const succeeded = document.execCommand('copy');
      field.remove();
      if (!succeeded) throw new Error('Copy unavailable');
    }
    copyStatus.textContent = '已复制。现在可以粘贴到你的笔记中。';
  } catch {
    copyStatus.textContent = '浏览器未允许复制，请手动记录上面的研究清单。';
  }
}

copyButton?.addEventListener('click', copyResearchTemplate);
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
