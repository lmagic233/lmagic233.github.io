(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncGiscus(next);
    });
  }
  function syncGiscus(theme) {
    var f = document.querySelector('iframe.giscus-frame');
    if (!f) return;
    f.contentWindow.postMessage({ giscus: { setConfig: { theme: theme === 'dark' ? 'dark' : 'light' } } }, 'https://giscus.app');
  }

  // table of contents for long posts
  var toc = document.getElementById('toc');
  var content = document.getElementById('post-content');
  if (toc && content) {
    var hs = content.querySelectorAll('h2, h3');
    if (hs.length >= 4) {
      var ul = toc.querySelector('ul');
      Array.prototype.forEach.call(hs, function (h) {
        if (!h.id) return;
        var li = document.createElement('li');
        li.className = h.tagName === 'H3' ? 'lvl3' : 'lvl2';
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        ul.appendChild(li);
      });
      toc.hidden = false;
    }
  }

  // collapse very tall images
  if (content) {
    Array.prototype.forEach.call(content.querySelectorAll('img'), function (img) {
      img.loading = 'lazy';
      img.addEventListener('load', function () {
        if (img.naturalHeight > img.naturalWidth * 2.2 && img.naturalHeight > 900) img.classList.add('tall');
      });
      img.addEventListener('click', function () {
        var box = document.createElement('div');
        box.className = 'lightbox';
        var big = document.createElement('img');
        big.src = img.src;
        box.appendChild(big);
        box.addEventListener('click', function () { box.remove(); });
        document.body.appendChild(box);
      });
    });
  }
})();
