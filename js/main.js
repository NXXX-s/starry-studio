/* ═══════════════════════════════════════════════════════════════
   MAIN.JS — 内容渲染 + 页面交互
   职责：把 CONTENT 的数据灌进页面骨架；筛选、菜单、动效、表单。
   注意：这里不写任何文案和业务数据（它们都在 content.js）。
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const C = window.CONTENT;

  /* ── 顶条信息 ─────────────────────────────────── */
  $('tbPhone').innerHTML = '📞 ' + C.brand.phone;
  $('tbEmail').innerHTML = '✉ ' + C.brand.email;
  $('logoCn').textContent = C.brand.cn;
  $('logoEn').textContent = C.brand.en;

  /* ── 导航（桌面 + 移动两套） ──────────────────── */
  const navHtml = C.nav.map(n =>
    `<li><a href="${n.href}">${n.label}</a></li>`
  ).join('');
  $('navLinks').innerHTML = navHtml;
  $('mobileMenu').innerHTML =
    C.nav.map(n => `<a href="${n.href}">${n.label}</a>`).join('') +
    `<a href="#contact" style="color:var(--color-accent);font-weight:600">预约洽谈</a>`;

  /* ── ① Hero ──────────────────────────────────── */
  $('heroTitle').textContent = C.hero.title;
  $('heroLead').textContent = C.hero.lead;
  $('heroActions').innerHTML = C.hero.buttons.map(b =>
    `<a href="${b.href}" class="btn ${b.type === 'primary' ? 'btn-primary' : 'btn-ghost'}">${b.label}</a>`
  ).join('');

  /* ── ② 关于：简介 / 关键数字 / 时间线 ─────────── */
  $('aboutIntro').textContent = C.about.intro;
  $('statsGrid').innerHTML = C.about.stats.map(s =>
    `<div class="stat-item">
       <div class="stat-num">${s.num}<small>${s.unit}</small></div>
       <div class="stat-label">${s.label}</div>
     </div>`
  ).join('');
  $('milestonesRow').innerHTML = C.about.milestones.map(m =>
    `<div class="milestone">
       <div class="milestone-year">${m.year}</div>
       <div class="milestone-text">${m.text}</div>
     </div>`
  ).join('');

  /* ── ③ 服务长卡 ──────────────────────────────── */
  $('servicesList').innerHTML = C.services.map(s =>
    `<article class="svc-card">
       <div class="svc-icon">${s.icon}</div>
       <div>
         <h3 class="svc-title">${s.title}</h3>
         <p class="svc-desc">${s.desc}</p>
         <div class="svc-chips">
           ${s.items.map(i => `<span class="chip">${i}</span>`).join('')}
         </div>
       </div>
     </article>`
  ).join('');

  /* ── ④ 核心优势：数据点 + 资质墙 ─────────────── */
  $('dataPoints').innerHTML = C.strengths.map(s =>
    `<div class="dp-item">
       <div class="dp-num">${s.num}</div>
       <div class="dp-label">${s.label}</div>
     </div>`
  ).join('');
  $('certsGrid').innerHTML = C.certs.map(c =>
    `<div class="cert-card">
       <div class="cert-icon">${c.icon}</div>
       <div>${c.name}</div>
       <div>${c.note}</div>
     </div>`
  ).join('');

  /* ── ⑤ 案例：Tab 筛选 + 卡片 ─────────────────── */
  const categories = ['全部', ...new Set(C.cases.map(c => c.category))];
  $('casesTabs').innerHTML = categories.map((cat, i) =>
    `<button class="tab-btn${i === 0 ? ' active' : ''}" data-cat="${cat}" role="tab">${cat}</button>`
  ).join('');
  const caseCardHtml = (c) =>
    `<article class="case-card" data-cat="${c.category}">
       <div class="case-cover ph-block ${c.cover}"><span>案例封面占位<br>1600×900 WebP</span></div>
       <div class="case-meta">
         <div class="case-title">${c.title}</div>
         <div class="case-sub"><span>${c.client}</span><span>${c.year} · ${c.category}</span></div>
       </div>
     </article>`;
  $('casesGrid').innerHTML = C.cases.map(caseCardHtml).join('');

  /* ── ⑥ 团队 ──────────────────────────────────── */
  $('teamGrid').innerHTML = C.team.map(t =>
    `<div class="team-card">
       <div class="team-avatar" title="照片占位 600×600">${t.initial}</div>
       <div class="team-name">${t.name}</div>
       <div class="team-role">${t.role}</div>
     </div>`
  ).join('');

  /* ── ⑦ 新闻 ──────────────────────────────────── */
  const nf = C.news.featured;
  $('newsFeatured').innerHTML =
    `<div class="news-ph ph-block ph-d"><span>头条配图占位<br>1200×800</span></div>
     <div class="news-featured-body">
       <div class="news-date">${nf.date}</div>
       <h3>${nf.title}</h3>
       <p class="news-summary">${nf.summary}</p>
     </div>`;
  $('newsList').innerHTML = C.news.list.map(n =>
    `<a class="news-item" href="#" onclick="return false">
       <span class="news-date">${n.date}</span>
       <span class="news-item-title">${n.title}</span>
       <span class="news-arrow">→</span>
     </a>`
  ).join('');

  /* ── ⑧ 伙伴 Logo 墙 ─────────────────────────── */
  $('partnersGrid').innerHTML = C.partners.map(p =>
    `<div class="partner-logo" title="logo 占位：透明底单色 PNG/SVG">${p}</div>`
  ).join('');

  /* ── ⑨ 联系 ──────────────────────────────────── */
  $('contactInfo').innerHTML = C.contact.info.map(ci => {
    const body = ci.qr
      ? `<div class="qr-ph">二维码占位<br>300×300</div>`
      : `<div class="ci-value">${ci.value}</div>`;
    return `<div class="ci-card">
              ${ci.icon ? `<div class="ci-icon">${ci.icon}</div>` : ''}
              <div class="ci-label">${ci.label}</div>
              ${body}
            </div>`;
  }).join('');
  $('fTopic').innerHTML =
    C.contact.topics.map(t => `<option value="${t}">${t}</option>`).join('');

  /* ── Footer ───────────────────────────────────── */
  $('footerCols').innerHTML = C.footer.cols.map(col =>
    `<div class="footer-col">
       <h4>${col.title}</h4>
       ${col.links.map(l => `<a href="#">${l}</a>`).join('')}
     </div>`
  ).join('');
  $('footerYear').textContent = new Date().getFullYear();

  /* ── 交互：汉堡菜单 ───────────────────────────── */
  const burger = $('hamburger');
  const mobileMenu = $('mobileMenu');
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  mobileMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      mobileMenu.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ── 交互：案例 Tab 筛选 ──────────────────────── */
  $('casesTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.case-card').forEach(card => {
      card.classList.toggle('hidden', cat !== '全部' && card.dataset.cat !== cat);
    });
  });

  /* ── 交互：表单（占位，未接后端） ─────────────── */
  const toast = $('formToast');
  let toastTimer = null;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  $('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('fName').value.trim();
    const phone = $('fPhone').value.trim();
    if (!name || !phone) {
      showToast('⚠ 请填写称呼和联系电话（演示占位，提交不会真的发出）');
      return;
    }
    // 【占位】这里将来接真实后端 / 表单服务 / 邮件接口
    showToast('✓ 已记录（占位演示）— 正式版将在此接入询盘接口');
    e.target.reset();
  });

  /* ── 滚动入场动效 ─────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
