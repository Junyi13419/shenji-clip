/* 品牌名字形回退：字体缺 ☯ / ▪ / 靐 时自动降级为上屏可见的备用写法，避免出现“豆腐块”方框 */
(function () {
  var FULL = '神☯机▪靐SHENJI';
  var NO_TAIJI = '神机▪靐SHENJI';
  var PLAIN = '神机SHENJI';
  var FALLBACK_FONT = '72px "Segoe UI Symbol", "Noto Sans Symbols 2", "Noto Sans CJK SC", Symbola, serif';

  var probe;
  function glyph(ch) {
    if (!probe) probe = document.createElement('canvas').getContext('2d');
    probe.font = FALLBACK_FONT;
    var missing = probe.measureText('\uFFFF').width;
    var w = probe.measureText(ch).width;
    if (!w || w <= 0.2) return false;
    if (missing > 0 && Math.abs(w - missing) < 0.6) return false;
    return true;
  }

  var okTaiji = glyph('☯');
  var okSquare = glyph('▪');
  var okLei = glyph('靐');
  var target = (okTaiji && okSquare && okLei) ? FULL
             : (okSquare && okLei) ? NO_TAIJI
             : PLAIN;
  if (target === FULL) return;

  document.documentElement.setAttribute('data-brand-glyph', target === NO_TAIJI ? 'no-taiji' : 'plain');

  // 标题与描述
  if (document.title.indexOf(FULL) !== -1) document.title = document.title.split(FULL).join(target);
  document.querySelectorAll('meta[content]').forEach(function (m) {
    var v = m.getAttribute('content');
    if (v && v.indexOf(FULL) !== -1) m.setAttribute('content', v.split(FULL).join(target));
  });
  document.querySelectorAll('[aria-label]').forEach(function (el) {
    var v = el.getAttribute('aria-label');
    if (v && v.indexOf(FULL) !== -1) el.setAttribute('aria-label', v.split(FULL).join(target));
  });

  // 正文文本节点
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var node, hits = [];
  while ((node = walker.nextNode())) if (node.nodeValue.indexOf(FULL) !== -1) hits.push(node);
  hits.forEach(function (n) { n.nodeValue = n.nodeValue.split(FULL).join(target); });

  // 动态插入的页脚等内容
  var obs = new MutationObserver(function (list) {
    list.forEach(function (rec) {
      rec.addedNodes.forEach(function (n) {
        if (n.nodeType === 1) {
          if (n.textContent && n.textContent.indexOf(FULL) !== -1) {
            var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT, null), t;
            while ((t = w.nextNode())) if (t.nodeValue.indexOf(FULL) !== -1) t.nodeValue = t.nodeValue.split(FULL).join(target);
          }
          if (n.getAttribute && (n.getAttribute('aria-label') || '').indexOf(FULL) !== -1) {
            n.setAttribute('aria-label', n.getAttribute('aria-label').split(FULL).join(target));
          }
        }
      });
    });
  });
  obs.observe(document.body, { childList: true, subtree: true });
  setTimeout(function () { obs.disconnect(); }, 8000);
})();
