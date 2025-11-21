// script.js - quiz logic (simplified)
let score = 0;
let currentIndex = 0;
let currentQuestions = [
  {q: "Ibu kota Indonesia?", choices:["Jakarta","Bandung","Surabaya","Medan"], a:0},
  {q: "2 + 2 = ?", choices:["3","4","5","6"], a:1},
  {q: "Pulau terbesar di Indonesia?", choices:["Bali","Sumatra","Kalimantan","Sulawesi"], a:2}
];
let currentStudent = {name: "Pelajar", class: "-", number: "0"};
let selectedSubject = "Campuran";

function initApp(){
  renderQuestion();
  document.getElementById('next-btn').addEventListener('click', nextQuestion);
  document.getElementById('restart-btn').addEventListener('click', restartQuiz);
}

function renderQuestion(){
  const q = currentQuestions[currentIndex];
  document.getElementById('question-title').textContent = q.q;
  const ul = document.getElementById('choices');
  ul.innerHTML = '';
  q.choices.forEach((c, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = c;
    btn.addEventListener('click', () => {
      if(i === q.a) score++;
      document.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);
      // highlight correct
      btn.style.borderColor = i===q.a ? '#38a169' : '#e53e3e';
    });
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function nextQuestion(){
  currentIndex++;
  if(currentIndex >= currentQuestions.length){
    showResults();
  } else {
    renderQuestion();
  }
}

/* ---- excerpt from uploaded file (adapted) ---- */
async function showResults() {

            document.getElementById('quiz-section').style.display = 'none';
            document.getElementById('results-section').style.display = 'block';

            const percentage = (score / currentQuestions.length) * 100;
            document.getElementById('final-score').textContent = `${score}/${currentQuestions.length}`;

            let badge = '🥉';
            let level = 'Penjelajah Dasar';
            let description = 'Terus belajar untuk meningkatkan skor!';

            if (percentage >= 80) {
                badge = '🥇';
                level = 'Penjelajah Ahli';
                description = 'Luar biasa! Kamu menguasai materi dengan sangat baik!';
            } else if (percentage >= 60) {
                badge = '🥈';
                level = 'Penjelajah Menengah';
                description = 'Bagus! Tingkatkan lagi untuk menjadi ahli!';
            }

            document.getElementById('badge-display').textContent = badge;
            document.getElementById('level-title').textContent = `Level: ${level}`;
            document.getElementById('level-description').textContent = description;

            createConfetti();

            const quizButton = document.querySelector('.restart-button');
            if (quizButton) {
                quizButton.disabled = true;
                quizButton.classList.add('loading');
            }

            // Simulate saving result (original used window.dataSdk.create)
            await new Promise(res => setTimeout(res, 350));

            if (quizButton) {
                quizButton.disabled = false;
                quizButton.classList.remove('loading');
            }

            // If saving failed, show error (simulation always OK)
            // window.scrollTo(0, 0);
        }

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = ['#f5576c', '#667eea', '#4ecdc4', '#ffe66d'][Math.floor(Math.random() * 4)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

function restartQuiz() {
    // reset state
    score = 0;
    currentIndex = 0;
    document.getElementById('results-section').style.display = 'none';
    document.getElementById('quiz-section').style.display = 'block';
    renderQuestion();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});
