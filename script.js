const facts = [
    "The longest chess game theoretically possible is 5,949 moves!",
    "Chess is called 'The Game of Kings' because only kings could afford the pieces back in the day.",
    "In chess, there are more possible iterations than atoms in the universe. Mind blown!",
    "The word 'checkmate' comes from Persian 'shah mat,' meaning 'the king is dead.' Dramatic!",
    "A computer beat a human grandmaster for the first time in 1997 – Deep Blue vs. Kasparov.",
    "The second book ever printed in English was about chess.",
    "Chess has a tradition of a handshake at the start and end of games.",
    "Chess was invented around 550 AD in Northwestern India as 'chaturaṅga'.",
    "The number of possible unique chess games is greater than the number of electrons in the universe (10^120 vs. 10^79).",
    "The folding chessboard was invented by a priest to disguise his play."
];

function generateFact() {
    const factElem = document.getElementById('fact');
    if (factElem) {
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        factElem.textContent = randomFact;
    }
}

document.getElementById('joinForm').addEventListener('submit', function(e) {
  // Don't prevent default; let form submit to Google
  launchConfetti(); // Show confetti immediately
  // Redirect after 3s (adjust if needed)
  setTimeout(() => {
    window.location.href = 'https://chat.whatsapp.com/ICfs4O7IEqbCXfZhxpP8Kq?mode=hqrt2';
  }, 3000);
});

function launchConfetti() {
    const canvas = document.getElementById('confetti');
    if (canvas) {
        canvas.style.display = 'block';
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        for (let i = 0; i < 200; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                color: `hsl(${Math.random() * 360}, 100%, 50%)`,
                size: Math.random() * 5 + 5
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.1;
                if (p.y > canvas.height) p.y = 0;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size);
            });
            requestAnimationFrame(animate);
        }
        animate();

        setTimeout(() => {
            canvas.style.display = 'none';
        }, 3000);
    }
}

// Dark/Light Mode Toggle - Fixed for All Pages
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('modeToggle');
    if (!toggleButton) {
        console.error('Toggle button not found! Ensure id="modeToggle" is in the header.');
        return;
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        toggleButton.textContent = theme === 'dark' ? '☀️' : '🌙';
        console.log(`Applied theme: ${theme}`);
    }

    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    toggleButton.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
});