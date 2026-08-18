/* ═══════════════════════════════════════════════════════════════
   TUNING.JS — 实时调参面板（教学/调试用，正式上线可整文件删除）
   ─────────────────────────────────────────────────────────────
   原理（这就是「设计令牌」的威力）：
   所有滑杆只做一件事 —— 修改 CSS 变量（:root 里的令牌），
   页面每个角落引用这些变量，所以改一处 = 全站联动。
   「导出参数」会把当前所有数值存成 JSON，固化时写回 :root 即可。
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);

  /* 浏览器支持 color-mix 才启用颜色滑杆（现代 Chrome/Edge 均支持） */
  const canMix = CSS.supports('color', 'color-mix(in srgb, red, blue)');

  /* ── 滑杆配置表：每个滑杆 = 一个 CSS 变量的变化规则 ── */
  const DEFS = {
    tunPrimary: { el: null, apply: v => {
      // 主色明暗：v<0 混黑变深，v>0 混白变浅
      const mix = v < 0 ? `black ${-v}%` : `white ${v}%`;
      root.style.setProperty('--color-primary', `color-mix(in srgb, #1E3A5F, ${mix})`);
    }, disabled: !canMix },
    tunAccent: { el: null, apply: v => {
      const mix = v < 0 ? `black ${-v}%` : `white ${v}%`;
      root.style.setProperty('--color-accent', `color-mix(in srgb, #D97706, ${mix})`);
    }, disabled: !canMix },
    tunRadius: { el: null, apply: v => {
      root.style.setProperty('--radius-lg', v + 'px');
      root.style.setProperty('--radius-md', (v * 0.66).toFixed(1) + 'px');
      root.style.setProperty('--radius-sm', (v * 0.33).toFixed(1) + 'px');
    } },
    tunWidth: { el: null, apply: v => root.style.setProperty('--container-max', v + 'px') },
    tunFont: { el: null, apply: v => root.style.setProperty('--scale-font', v) },
    tunPad: { el: null, apply: v => root.style.setProperty('--section-pad', v + 'px') },
    tunShadow: { el: null, apply: v => root.style.setProperty('--shadow-strength', v) },
    tunAngle: { el: null, apply: v => root.style.setProperty('--grad-angle', v + 'deg') }
  };

  const VALUE_TEXT = {
    tunPrimary: v => (v >= 0 ? '+' : '') + v,
    tunAccent: v => (v >= 0 ? '+' : '') + v,
    tunRadius: v => v + 'px',
    tunWidth: v => v + 'px',
    tunFont: v => Number(v).toFixed(2),
    tunPad: v => v + 'px',
    tunShadow: v => Number(v).toFixed(1),
    tunAngle: v => v + '°'
  };

  const state = {};   // 当前参数值快照（导出用）

  /* ── 初始化：绑定滑杆 → 变量映射 ─────────────── */
  Object.keys(DEFS).forEach(id => {
    const input = $(id);
    const valEl = $('v' + id.slice(3));      // tunPrimary → vPrimary
    DEFS[id].el = input;
    state[id] = input.value;
    if (DEFS[id].disabled) {
      input.disabled = true;
      valEl.textContent = 'N/A';
    }
    input.addEventListener('input', () => {
      state[id] = input.value;
      DEFS[id].apply(input.value);
      if (valEl) valEl.textContent = VALUE_TEXT[id](input.value);
    });
  });

  /* ── 面板开关 ─────────────────────────────────── */
  const panel = $('tuningPanel');
  const toggle = $('tuningToggle');
  const setOpen = (open) => {
    panel.classList.toggle('open', open);
    toggle.textContent = open ? '✕' : '⚙';
  };
  toggle.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
  $('tuningClose').addEventListener('click', () => setOpen(false));

  /* ── 重置默认：清掉所有内联变量，回到 :root 原始值 ── */
  $('tunReset').addEventListener('click', () => {
    Object.keys(DEFS).forEach(id => {
      root.style.removeProperty({
        tunPrimary: '--color-primary', tunAccent: '--color-accent',
        tunRadius: '--radius-lg', tunWidth: '--container-max',
        tunFont: '--scale-font', tunPad: '--section-pad',
        tunShadow: '--shadow-strength', tunAngle: '--grad-angle'
      }[id]);
      const input = DEFS[id].el;
      input.value = input.defaultValue;
      state[id] = input.value;
      const valEl = $('v' + id.slice(3));
      if (valEl && !DEFS[id].disabled) valEl.textContent = VALUE_TEXT[id](input.value);
    });
    root.style.removeProperty('--radius-md');
    root.style.removeProperty('--radius-sm');
  });

  /* ── 导出参数：复制 JSON + 下载文件，固化时写回 :root ── */
  $('tunExport').addEventListener('click', () => {
    const json = JSON.stringify({
      scheme: '方案C · 引力座标',
      tokens: state,
      note: '把数值写回 css/style.css 的 :root 区块即可固化'
    }, null, 2);

    const okCopy = navigator.clipboard && navigator.clipboard.writeText(json)
      .then(() => true).catch(() => false);

    const blob = new Blob([json], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'tokens-方案C.json';
    a.click();
    URL.revokeObjectURL(a.href);

    Promise.resolve(okCopy).then(ok => {
      alert(ok
        ? '✅ 参数已复制到剪贴板，并下载 tokens-方案C.json\n把数值写回 style.css 的 :root 即可固化。'
        : '✅ 已下载 tokens-方案C.json（剪贴板不可用）\n把数值写回 style.css 的 :root 即可固化。');
    });
  });

  /* 打开面板即应用一次默认（确保初始值与滑杆一致） */
  Object.keys(DEFS).forEach(id => DEFS[id].apply(DEFS[id].el.value));
})();
