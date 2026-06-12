/* ============================================
   CodeCraft Academy — Code Playground
   Live HTML/CSS Editor with Preview
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initPlayground();
});

const TEMPLATES = {
  blank: {
    name: 'Blank',
    html: '',
    css: ''
  },
  first_page: {
    name: 'My First Page',
    html: `<!DOCTYPE html>
<html>
<head>
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Welcome to my very first webpage.</p>
  <p>I'm learning <strong>HTML</strong> and <em>CSS</em>!</p>
</body>
</html>`,
    css: `body {
  font-family: Arial, sans-serif;
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  background-color: #f8f9fa;
  color: #333;
}

h1 {
  color: #7c3aed;
}

p {
  line-height: 1.6;
}`
  },
  card_layout: {
    name: 'Card Layout',
    html: `<div class="card-container">
  <div class="card">
    <div class="card-emoji">🎨</div>
    <h3>Design</h3>
    <p>Create beautiful layouts with CSS.</p>
  </div>
  <div class="card">
    <div class="card-emoji">💻</div>
    <h3>Code</h3>
    <p>Write clean, semantic HTML.</p>
  </div>
  <div class="card">
    <div class="card-emoji">🚀</div>
    <h3>Launch</h3>
    <p>Ship your website to the world.</p>
  </div>
</div>`,
    css: `body {
  font-family: 'Segoe UI', sans-serif;
  background: #1a1a2e;
  color: #eee;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}

.card-container {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  padding: 20px;
}

.card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 32px 24px;
  width: 200px;
  text-align: center;
  backdrop-filter: blur(10px);
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 40px rgba(124,58,237,0.3);
}

.card-emoji {
  font-size: 2.5rem;
  margin-bottom: 12px;
}

h3 {
  margin: 0 0 8px;
  color: #a78bfa;
}

p {
  margin: 0;
  font-size: 0.9rem;
  color: #aaa;
  line-height: 1.5;
}`
  },
  photo_gallery: {
    name: 'Photo Gallery',
    html: `<h1>🖼️ Photo Gallery</h1>
<p class="subtitle">A responsive CSS Grid gallery</p>

<div class="gallery">
  <div class="gallery-item" style="background: linear-gradient(135deg, #667eea, #764ba2);">
    <span>Photo 1</span>
  </div>
  <div class="gallery-item tall" style="background: linear-gradient(135deg, #f093fb, #f5576c);">
    <span>Photo 2</span>
  </div>
  <div class="gallery-item" style="background: linear-gradient(135deg, #4facfe, #00f2fe);">
    <span>Photo 3</span>
  </div>
  <div class="gallery-item wide" style="background: linear-gradient(135deg, #43e97b, #38f9d7);">
    <span>Photo 4</span>
  </div>
  <div class="gallery-item" style="background: linear-gradient(135deg, #fa709a, #fee140);">
    <span>Photo 5</span>
  </div>
  <div class="gallery-item" style="background: linear-gradient(135deg, #a18cd1, #fbc2eb);">
    <span>Photo 6</span>
  </div>
</div>`,
    css: `body {
  font-family: 'Segoe UI', sans-serif;
  background: #0f0f23;
  color: #fff;
  padding: 40px 20px;
  margin: 0;
}

h1 {
  text-align: center;
  margin: 0 0 8px;
}

.subtitle {
  text-align: center;
  color: #888;
  margin: 0 0 32px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
  max-width: 800px;
  margin: 0 auto;
}

.gallery-item {
  border-radius: 12px;
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.1rem;
  transition: transform 0.3s;
  cursor: pointer;
}

.gallery-item:hover {
  transform: scale(1.05);
}

.gallery-item.tall {
  grid-row: span 2;
}

.gallery-item.wide {
  grid-column: span 2;
}`
  }
};

function initPlayground() {
  const htmlEditor = document.getElementById('html-editor');
  const cssEditor = document.getElementById('css-editor');
  const preview = document.getElementById('preview-frame');
  const templateSelect = document.getElementById('template-select');

  if (!htmlEditor || !cssEditor || !preview) return;

  // Load template
  loadTemplate('first_page', htmlEditor, cssEditor);

  // Live preview update
  let debounceTimer;
  const updatePreview = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      renderPreview(htmlEditor.value, cssEditor.value, preview);
    }, 300);
  };

  htmlEditor.addEventListener('input', updatePreview);
  cssEditor.addEventListener('input', updatePreview);

  // Tab key support
  [htmlEditor, cssEditor].forEach(editor => {
    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 2;
        updatePreview();
      }
    });
  });

  // Template selector
  if (templateSelect) {
    templateSelect.addEventListener('change', (e) => {
      const key = e.target.value;
      if (TEMPLATES[key]) {
        loadTemplate(key, htmlEditor, cssEditor);
        renderPreview(htmlEditor.value, cssEditor.value, preview);
      }
    });
  }

  // Reset button
  const resetBtn = document.getElementById('playground-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const key = templateSelect ? templateSelect.value : 'blank';
      loadTemplate(key, htmlEditor, cssEditor);
      renderPreview(htmlEditor.value, cssEditor.value, preview);
    });
  }

  // Copy buttons
  const copyHtmlBtn = document.getElementById('copy-html');
  const copyCssBtn = document.getElementById('copy-css');

  if (copyHtmlBtn) {
    copyHtmlBtn.addEventListener('click', () => {
      copyToClipboard(htmlEditor.value, copyHtmlBtn);
    });
  }

  if (copyCssBtn) {
    copyCssBtn.addEventListener('click', () => {
      copyToClipboard(cssEditor.value, copyCssBtn);
    });
  }

  // Responsive preview
  const previewBtns = document.querySelectorAll('[data-preview-mode]');
  previewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      previewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.dataset.previewMode;
      preview.classList.remove('preview-tablet', 'preview-mobile');
      if (mode === 'tablet') preview.classList.add('preview-tablet');
      if (mode === 'mobile') preview.classList.add('preview-mobile');
    });
  });

  // Initial render
  renderPreview(htmlEditor.value, cssEditor.value, preview);

  // Track playground usage
  if (typeof ProgressManager !== 'undefined') {
    ProgressManager.markPlaygroundUsed();
  }
}

function loadTemplate(key, htmlEditor, cssEditor) {
  const tpl = TEMPLATES[key];
  if (!tpl) return;
  htmlEditor.value = tpl.html;
  cssEditor.value = tpl.css;
}

function renderPreview(html, css, iframe) {
  const content = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${css}</style>
    </head>
    <body>${html}</body>
    </html>
  `;

  iframe.srcdoc = content;
}

function copyToClipboard(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = '✓ Copied';
    setTimeout(() => { btn.textContent = orig; }, 2000);
  });
}
