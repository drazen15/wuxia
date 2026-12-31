(() => {
  'use strict';
  const labels = {
    "一个人的江湖 · 江湖长卷": "My Own Jianghu · A Scroll of Stories",
    "习武两百年": "Two Hundred Years of Martial Arts",
    "江湖手记": "Notes from the Jianghu",
    "进入长卷": "Read",
    "一 篇 江 湖 手 记": "Notes from the Jianghu",
    "一个人的": "My Own",
    "江湖": "Jianghu",
    "人在江湖，江湖在人心。": "We live in the jianghu, and it lives in us.",
    "二〇二六年十一月三日": "November 3, 2026",
    "长卷试读": "Preview",
    "风起时，故事开始": "When the wind rises, the story begins",
    "向下展开": "Scroll to read",
    "山长水远 · 来日方长": "A long road ahead · Time enough to travel it",
    "人情与秘密": "Favors and Secrets",
    "一间客栈": "An Inn",
    "侠义与不屈": "Chivalry and Defiance",
    "侠之大者为国为民": "For Country and People",
    "小人物与大时代": "Ordinary People in Extraordinary Times",
    "死跑龙套的": "Just an Extra",
    "野望与代价": "The Price of Ambition",
    "努力，加油": "Keep Going",
    "热血与相信": "Passion and Belief",
    "你要有信心": "Have Faith",
    "此去山高水长": "Beyond the mountains, down the long rivers",
    "寒江孤影，江湖故人": "A lone figure on a cold river, an old friend of the jianghu.",
    "相逢何必曾相识": "Must we have met before to know each other?",
    "习武两百年 · 江湖手记": "Two Hundred Years of Martial Arts · Notes from the Jianghu",
    "再读一遍 ↑": "Read again ↑",
    "游戏开发日志": "Game Development Log",
    "重看本章动作": "Replay action",
    "一篇关于江湖、侠义与小人物的长卷。": "An essay on the jianghu, chivalry and ordinary people in Hong Kong cinema.",
    "向下阅读": "Scroll down to read",
    "周星星的背影": "Zhou Xingxing seen from behind",
    "卷末导航": "End of the essay",
    "游戏开发日志 · 习武两百年": "Game Development Log · Two Hundred Years of Martial Arts",
    "← 回到江湖手记": "← Home",
    "江 湖 手 记": "Notes from the Jianghu",
    "2026.07.30 — 2026.12.31　·　124 个日子": "Jul 30 – Dec 31, 2026 · 124 days",
    "待考": "Undated",
    "日期未详": "Date unknown",
    "未署期": "Undated",
    "回到卷首 ↑": "Back to top ↑",
    "关闭": "Close",
    "从青禾村的第一次对话，到长安十八坊的四季。按日翻阅《习武两百年》的制作手记。": "Follow the making of Two Hundred Years of Martial Arts, from a first conversation in Qinghe Village to four seasons in the eighteen wards of Chang’an.",
    "按月翻阅": "Browse by month",
    "图片预览": "Image preview"
  };
  const months = ['July', 'August', 'September', 'October', 'November', 'December'];
  const monthNames = ['七月', '八月', '九月', '十月', '十一月', '十二月'];
  const button = document.querySelector('.language-switch');
  const key = 'wuxia.language';
  const updates = [];

  function translate(text, element) {
    if (element.dataset.en) return element.dataset.en;
    if (Object.prototype.hasOwnProperty.call(labels, text)) return labels[text];
    const month = months[monthNames.indexOf(text)];
    if (month) return element.matches('nav a') ? month.slice(0, 3) : month;
    if (/^卷 · \d+$/.test(text)) return 'Chapter ' + text.slice(-2);
    if (/^\d+ 条$/.test(text)) return parseInt(text, 10) + ' entries';
    if (element.matches('time[datetime]')) {
      return new Date(element.dateTime).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', timeZone: 'UTC'
      });
    }
  }

  // Keep the original nodes, including links, icons and animation controls.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.parentElement;
    const zh = node.data;
    const text = zh.trim();
    if (!text || el.closest('script, style, .seal, .language-switch, .motion-toggle')) continue;
    const translated = translate(text, el);
    if (translated) {
      const en = zh.replace(text, () => translated);
      updates.push(english => { node.data = english ? en : zh; });
    }
  }
  function attribute(el, name, en) {
    const zh = el.getAttribute(name);
    if (en) updates.push(english => el.setAttribute(name, english ? en : zh));
  }
  const description = document.querySelector('meta[name="description"]');
  attribute(description, 'content', labels[description.content]);
  document.querySelectorAll('[aria-label]:not(.shot)').forEach(el => {
    attribute(el, 'aria-label', labels[el.getAttribute('aria-label')]);
  });
  document.querySelectorAll('.shot').forEach(link => {
    const caption = link.closest('li').querySelector('p').dataset.en;
    if (!caption) return;
    attribute(link, 'aria-label', 'Enlarge · ' + caption);
    attribute(link.querySelector('img'), 'alt', caption);
  });

  const title = document.title;
  function readLanguage() {
    try { return localStorage.getItem(key) === 'en'; }
    catch { return document.documentElement.lang === 'en'; }
  }
  let current;
  function apply(english) {
    if (current === english) return;
    current = english;
    document.documentElement.lang = english ? 'en' : 'zh-CN';
    document.title = english ? labels[title] : title;
    const preview = document.querySelector('dialog[open]');
    const source = preview && Array.from(document.querySelectorAll('.shot img'))
      .find(img => img.alt === preview.querySelector('img').alt);
    updates.forEach(update => update(english));
    if (source) {
      preview.querySelector('img').alt = source.alt;
      preview.querySelector('span').textContent = source.alt;
    }
    const label = button.querySelector('span');
    label.lang = english ? 'zh-CN' : 'en';
    label.textContent = english ? '中文' : 'English';
    button.setAttribute('aria-label', english ? 'Switch to Chinese (中文)' : '切换到英文 (English)');
    button.hidden = false;
    document.dispatchEvent(new Event('wuxia-language'));
  }
  button.addEventListener('click', () => {
    apply(!current);
    try { localStorage.setItem(key, current ? 'en' : 'zh-CN'); } catch {}
  });
  window.addEventListener('pageshow', e => { if (e.persisted) apply(readLanguage()); });
  window.addEventListener('storage', e => { if (!e.key || e.key === key) apply(readLanguage()); });
  apply(readLanguage());
})();
