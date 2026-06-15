/* ============================================
   CodeCraft Academy — Quiz Engine
   Multiple choice with scoring & celebrations
   ============================================ */

const QuizEngine = (() => {
  /* --- Question Banks --- */
  const QUESTIONS = {
    html: [
      {
        q: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Technical Modern Language"],
        answer: 0,
        explanation: "HTML stands for <strong>H</strong>yper <strong>T</strong>ext <strong>M</strong>arkup <strong>L</strong>anguage. It's the standard language for creating web pages."
      },
      {
        q: "Which tag is used for the largest heading in HTML?",
        options: ["<heading>", "<h6>", "<h1>", "<head>"],
        answer: 2,
        explanation: "<code>&lt;h1&gt;</code> is the largest heading. Headings go from <code>&lt;h1&gt;</code> (largest) to <code>&lt;h6&gt;</code> (smallest). Don't confuse <code>&lt;head&gt;</code> with headings — it contains metadata!"
      },
      {
        q: "Which HTML element is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        explanation: "The <code>&lt;a&gt;</code> (anchor) element creates hyperlinks. The <code>href</code> attribute specifies where the link goes: <code>&lt;a href=\"url\"&gt;text&lt;/a&gt;</code>"
      },
      {
        q: "What is the correct HTML for inserting an image?",
        options: ['<img src="photo.jpg" alt="desc">', '<image src="photo.jpg">', '<img href="photo.jpg">', '<picture src="photo.jpg">'],
        answer: 0,
        explanation: "The <code>&lt;img&gt;</code> tag uses <code>src</code> for the file path and <code>alt</code> for alternative text. It's a self-closing tag — no <code>&lt;/img&gt;</code> needed!"
      },
      {
        q: "Which tag creates an unordered (bulleted) list?",
        options: ["<ol>", "<list>", "<ul>", "<dl>"],
        answer: 2,
        explanation: "<code>&lt;ul&gt;</code> creates an unordered list with bullet points. Each item inside uses the <code>&lt;li&gt;</code> tag. <code>&lt;ol&gt;</code> creates numbered lists."
      },
      {
        q: "What does the <br> tag do?",
        options: ["Creates bold text", "Inserts a line break", "Creates a border", "Makes a button"],
        answer: 1,
        explanation: "<code>&lt;br&gt;</code> inserts a single line break. It's a self-closing tag, meaning it doesn't need a closing tag. Use it sparingly — CSS is usually better for spacing."
      },
      {
        q: "Which element is used for the main content of a webpage?",
        options: ["<body>", "<content>", "<main>", "<section>"],
        answer: 2,
        explanation: "The <code>&lt;main&gt;</code> element represents the main content of the page. There should only be one <code>&lt;main&gt;</code> per page. <code>&lt;body&gt;</code> contains everything visible but isn't semantic."
      },
      {
        q: "What attribute makes an input field required?",
        options: ["mandatory", "validate", "required", "necessary"],
        answer: 2,
        explanation: "The <code>required</code> attribute is a boolean attribute: <code>&lt;input type=\"text\" required&gt;</code>. The browser won't submit the form until required fields are filled."
      },
      {
        q: "Which tag is used to define a table row?",
        options: ["<td>", "<tr>", "<table-row>", "<row>"],
        answer: 1,
        explanation: "<code>&lt;tr&gt;</code> defines a table row. Inside it, use <code>&lt;td&gt;</code> for data cells and <code>&lt;th&gt;</code> for header cells."
      },
      {
        q: "Where should the <title> element be placed?",
        options: ["Inside <body>", "Inside <head>", "Inside <footer>", "After </html>"],
        answer: 1,
        explanation: "The <code>&lt;title&gt;</code> goes inside <code>&lt;head&gt;</code>. It defines the page title shown in the browser tab and is important for SEO."
      }
    ],
    css: [
      {
        q: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"],
        answer: 2,
        explanation: "CSS stands for <strong>C</strong>ascading <strong>S</strong>tyle <strong>S</strong>heets. 'Cascading' means that styles can be inherited and overridden in a specific order."
      },
      {
        q: "Which property changes the text color?",
        options: ["text-color", "font-color", "color", "foreground"],
        answer: 2,
        explanation: "The <code>color</code> property sets the text color. It accepts names (<code>red</code>), hex (<code>#ff0000</code>), RGB (<code>rgb(255,0,0)</code>), and HSL values."
      },
      {
        q: "How do you select an element with id=\"hero\"?",
        options: [".hero", "#hero", "hero", "*hero"],
        answer: 1,
        explanation: "The <code>#</code> symbol selects by ID: <code>#hero { ... }</code>. A dot <code>.</code> selects by class. IDs should be unique on a page; classes can be reused."
      },
      {
        q: "Which CSS property creates space INSIDE an element?",
        options: ["margin", "spacing", "padding", "gap"],
        answer: 2,
        explanation: "<code>padding</code> creates space inside the element (between content and border). <code>margin</code> creates space outside the element. Remember: <em>Padding is inside, Margin is outside</em>."
      },
      {
        q: "What value of 'display' creates a flex container?",
        options: ["display: flexbox", "display: flex", "display: flexible", "display: flex-container"],
        answer: 1,
        explanation: "<code>display: flex</code> turns an element into a flex container. Its children become flex items that you can align with <code>justify-content</code> and <code>align-items</code>."
      },
      {
        q: "Which property makes text bold?",
        options: ["text-weight: bold", "font-style: bold", "font-weight: bold", "text-bold: true"],
        answer: 2,
        explanation: "<code>font-weight: bold</code> or <code>font-weight: 700</code> makes text bold. Values range from 100 (thin) to 900 (black). <code>font-style</code> is for italic text."
      },
      {
        q: "How do you make a rounded corner with CSS?",
        options: ["corner-radius", "border-radius", "round-corner", "border-round"],
        answer: 1,
        explanation: "<code>border-radius</code> rounds corners. Use a single value for all corners (<code>border-radius: 10px</code>) or set each individually. Use <code>50%</code> to make a circle!"
      },
      {
        q: "What is the correct CSS to center a div horizontally?",
        options: ["text-align: center", "margin: 0 auto", "align: center", "position: center"],
        answer: 1,
        explanation: "<code>margin: 0 auto</code> centers a block element horizontally (the element needs a set width). For flex containers, use <code>justify-content: center</code> instead."
      },
      {
        q: "Which property adds a smooth animation to property changes?",
        options: ["animation", "smooth", "transition", "transform"],
        answer: 2,
        explanation: "<code>transition</code> animates property changes: <code>transition: all 0.3s ease</code>. <code>animation</code> is for more complex, keyframe-based animations. <code>transform</code> modifies the visual rendering."
      },
      {
        q: "What does 'box-sizing: border-box' do?",
        options: [
          "Adds a box around the element",
          "Includes padding and border in the element's total width/height",
          "Creates a border on all sides",
          "Changes the box shadow"
        ],
        answer: 1,
        explanation: "<code>box-sizing: border-box</code> includes padding and border in the element's total dimensions. Without it, a 200px wide box with 20px padding actually takes up 240px!"
      }
    ]
  };

  let state = {
    topic: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false,
    selectedOption: null,
    finished: false
  };

  function init() {
    const topicBtns = document.querySelectorAll('[data-quiz-topic]');
    topicBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        startQuiz(btn.dataset.quizTopic);
      });
    });

    const restartBtn = document.getElementById('quiz-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        showTopicSelector();
      });
    }

    const hintBtn = document.getElementById('quiz-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', useHint);
    }
  }

  function startQuiz(topic) {
    let pool;
    if (topic === 'mixed') {
      pool = [...QUESTIONS.html, ...QUESTIONS.css];
    } else {
      pool = [...QUESTIONS[topic]];
    }

    // Shuffle and pick 10
    shuffleArray(pool);
    state = {
      topic,
      questions: pool.slice(0, 10),
      currentIndex: 0,
      score: 0,
      answered: false,
      selectedOption: null,
      finished: false
    };

    document.getElementById('quiz-topic-selector').style.display = 'none';
    document.getElementById('quiz-area').style.display = 'block';
    document.getElementById('quiz-results-area').style.display = 'none';

    renderQuestion();
    updateProgressBar();
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    const container = document.getElementById('quiz-question-container');

    document.getElementById('quiz-question-number').textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
    document.getElementById('quiz-question-text').textContent = q.q;

    // Check for code in question
    const codeBlock = document.getElementById('quiz-code-block');
    if (q.code) {
      codeBlock.style.display = 'block';
      codeBlock.textContent = q.code;
    } else {
      codeBlock.style.display = 'none';
    }

    // Render options
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];

    q.options.forEach((opt, i) => {
      const div = document.createElement('div');
      div.className = 'quiz-option';
      
      const marker = document.createElement('span');
      marker.className = 'quiz-option__marker';
      marker.textContent = letters[i];
      
      const text = document.createElement('span');
      text.className = 'quiz-option__text';
      text.textContent = opt;
      
      div.appendChild(marker);
      div.appendChild(text);
      
      div.addEventListener('click', () => selectOption(i, div));
      optionsContainer.appendChild(div);
    });

    // Reset state
    state.answered = false;
    state.selectedOption = null;

    // Hide explanation
    document.getElementById('quiz-explanation').style.display = 'none';

    // Update buttons
    document.getElementById('quiz-submit').style.display = 'inline-flex';
    document.getElementById('quiz-submit').disabled = true;
    document.getElementById('quiz-next').style.display = 'none';

    const hintBtn = document.getElementById('quiz-hint');
    if (hintBtn) {
      const progress = typeof ProgressManager !== 'undefined' ? ProgressManager.getProgress() : {};
      const currentXP = progress.xp || 0;
      if (currentXP >= 10) {
        hintBtn.style.display = 'inline-flex';
        hintBtn.disabled = false;
      } else {
        hintBtn.style.display = 'none';
      }
    }
  }

  function selectOption(index, element) {
    if (state.answered) return;

    state.selectedOption = index;

    // Update visual
    document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');

    document.getElementById('quiz-submit').disabled = false;
  }

  function useHint() {
    if (state.answered) return;

    const progress = typeof ProgressManager !== 'undefined' ? ProgressManager.getProgress() : {};
    const currentXP = progress.xp || 0;

    if (currentXP < 10) return;

    // Deduct XP
    if (typeof ProgressManager !== 'undefined') {
      ProgressManager.addXP(-10, 'Used quiz hint');
    }

    // Find correct option and select it
    const q = state.questions[state.currentIndex];
    const options = document.querySelectorAll('.quiz-option');
    
    // Select the correct one
    if (options[q.answer]) {
      selectOption(q.answer, options[q.answer]);
    }

    // Disable hint button
    const hintBtn = document.getElementById('quiz-hint');
    if (hintBtn) {
      hintBtn.disabled = true;
    }
  }

  function submitAnswer() {
    if (state.answered || state.selectedOption === null) return;

    state.answered = true;
    const q = state.questions[state.currentIndex];
    const isCorrect = state.selectedOption === q.answer;

    if (isCorrect) {
      state.score++;
      if (typeof ProgressManager !== 'undefined') {
        ProgressManager.addXP(5, 'Correct answer!');
      }
    }

    // Show correct/wrong
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((opt, i) => {
      if (i === q.answer) {
        opt.classList.add('correct');
      } else if (i === state.selectedOption && !isCorrect) {
        opt.classList.add('wrong');
      }
    });

    // Show explanation
    const expEl = document.getElementById('quiz-explanation');
    expEl.innerHTML = q.explanation;
    expEl.style.display = 'block';

    // Toggle buttons
    document.getElementById('quiz-submit').style.display = 'none';

    if (state.currentIndex < state.questions.length - 1) {
      document.getElementById('quiz-next').style.display = 'inline-flex';
    } else {
      // Show finish button
      const finishBtn = document.getElementById('quiz-next');
      finishBtn.textContent = 'See Results 🎉';
      finishBtn.style.display = 'inline-flex';
      finishBtn.onclick = showResults;
    }

    updateProgressBar();
  }

  function nextQuestion() {
    state.currentIndex++;
    renderQuestion();
    updateProgressBar();

    // Reset next button
    const nextBtn = document.getElementById('quiz-next');
    nextBtn.textContent = 'Next Question →';
    nextBtn.onclick = nextQuestion;
  }

  function showResults() {
    state.finished = true;
    document.getElementById('quiz-area').style.display = 'none';

    const resultsArea = document.getElementById('quiz-results-area');
    resultsArea.style.display = 'block';

    const percent = Math.round((state.score / state.questions.length) * 100);
    let emoji, title, subtitle;

    if (percent === 100) {
      emoji = '🏆'; title = 'Perfect Score!'; subtitle = "You're absolutely amazing! Every single answer was correct!";
    } else if (percent >= 80) {
      emoji = '🌟'; title = 'Excellent!'; subtitle = 'You really know your stuff. Just a few to review!';
    } else if (percent >= 60) {
      emoji = '💪'; title = 'Good Job!'; subtitle = "You're getting there! Review the lessons for topics you missed.";
    } else if (percent >= 40) {
      emoji = '📚'; title = 'Keep Learning!'; subtitle = "Practice makes perfect. Try re-reading the tutorials.";
    } else {
      emoji = '🌱'; title = 'Just Getting Started'; subtitle = "No worries! Go through the lessons and try again.";
    }

    document.getElementById('results-emoji').textContent = emoji;
    document.getElementById('results-title').textContent = title;
    document.getElementById('results-subtitle').textContent = subtitle;
    document.getElementById('results-score').textContent = `${state.score}/${state.questions.length}`;
    document.getElementById('results-percent').textContent = `${percent}%`;

    const xpEarned = Math.round(25 * (state.score / state.questions.length));
    document.getElementById('results-xp').textContent = `+${xpEarned} XP earned!`;

    // Confetti for great scores
    if (percent >= 80) {
      launchConfetti();
    }

    // Track quiz completion
    if (typeof ProgressManager !== 'undefined') {
      ProgressManager.completeQuiz(state.topic, state.score, state.questions.length);
    }
  }

  function showTopicSelector() {
    document.getElementById('quiz-topic-selector').style.display = 'flex';
    document.getElementById('quiz-area').style.display = 'none';
    document.getElementById('quiz-results-area').style.display = 'none';

    // Reset next button
    const nextBtn = document.getElementById('quiz-next');
    if (nextBtn) {
      nextBtn.textContent = 'Next Question →';
      nextBtn.onclick = nextQuestion;
    }
  }

  function updateProgressBar() {
    const fill = document.getElementById('quiz-progress-fill');
    const info = document.getElementById('quiz-progress-info');
    if (!fill) return;

    const progress = ((state.currentIndex + (state.answered ? 1 : 0)) / state.questions.length) * 100;
    fill.style.width = `${progress}%`;

    if (info) {
      info.textContent = `${state.score} correct so far`;
    }
  }

  /* --- Confetti --- */
  function launchConfetti() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);

    const colors = ['#7c3aed', '#2dd4bf', '#f59e0b', '#ef4444', '#3b82f6', '#10b981', '#f472b6'];

    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 2 + 's';
      piece.style.animationDuration = (2 + Math.random() * 2) + 's';
      piece.style.width = (6 + Math.random() * 8) + 'px';
      piece.style.height = (6 + Math.random() * 8) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      container.appendChild(piece);
    }

    setTimeout(() => container.remove(), 5000);
  }

  /* --- Utilities --- */
  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  return {
    init,
    submitAnswer,
    nextQuestion,
    showTopicSelector
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  QuizEngine.init();

  // Wire up buttons
  const submitBtn = document.getElementById('quiz-submit');
  const nextBtn = document.getElementById('quiz-next');

  if (submitBtn) submitBtn.addEventListener('click', QuizEngine.submitAnswer);
  if (nextBtn) nextBtn.addEventListener('click', QuizEngine.nextQuestion);
});
