document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const heroSection = document.getElementById('hero');
    const quizSection = document.getElementById('quiz');
    const loadingSection = document.getElementById('loading');
    const resultSection = document.getElementById('result');
    const startBtn = document.getElementById('start-btn');
    const progressBar = document.getElementById('progress-bar');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const userCountElement = document.getElementById('user-count');
    const notificationContainer = document.getElementById('notification-container');

    // Quiz Data
    const questions = [
        {
            question: "Qual seu tipo de Ovo de Páscoa favorito?",
            options: [
                { text: "Clássico ao Leite" },
                { text: "Trufado Recheado" },
                { text: "Gourmet Crocante" },
                { text: "Linha Infantil" }
            ]
        },
        {
            question: "Qual linha da Cacau Show você mais ama?",
            options: [
                { text: "LaCreme (Derrete na boca)" },
                { text: "Dreams (Muito Recheio)" },
                { text: "Bendito Cacao (Intenso)" },
                { text: "Gelato (Sorvetes)" }
            ]
        },
        {
            question: "Para quem você vai comprar chocolate hoje?",
            options: [
                { text: "Para mim mesmo(a)" },
                { text: "Família" },
                { text: "Namorado(a)" },
                { text: "Amigos" }
            ]
        },
        {
            question: "Qual recheio é indispensável para você?",
            options: [
                { text: "Brigadeiro Cremoso" },
                { text: "Avelã / Nutella" },
                { text: "Doce de Leite" },
                { text: "Cereja ao Licor" }
            ]
        },
        {
            question: "Qual formato de chocolate você prefere?",
            options: [
                { text: "Barra Tradicional" },
                { text: "Bombons e Trufas" },
                { text: "Drageados" },
                { text: "Chocolate Quente" }
            ]
        },
        {
            question: "O que você mais valoriza na Cacau Show?",
            options: [
                { text: "Qualidade do Chocolate" },
                { text: "Embalagens Lindas" },
                { text: "Variedade de Sabores" },
                { text: "Preço Justo" }
            ]
        }
    ];

    let currentQuestionIndex = 0;

    // Start Quiz
    startBtn.addEventListener('click', () => {
        heroSection.classList.remove('active');
        heroSection.style.display = 'none';
        quizSection.classList.add('active');
        quizSection.style.display = 'block';
        
        // Update total questions count in UI
        document.getElementById('total-q').textContent = questions.length;
        
        loadQuestion();
    });

    // Load Question
    function loadQuestion() {
        const currentQuestion = questions[currentQuestionIndex];
        questionText.textContent = currentQuestion.question;
        questionText.style.opacity = 0;
        
        // Update question number
        document.getElementById('current-q').textContent = currentQuestionIndex + 1;
        
        // Clear previous options
        optionsContainer.innerHTML = '';
        
        // Animate question text in
        setTimeout(() => {
            questionText.style.opacity = 1;
            questionText.style.transition = 'opacity 0.5s ease-in';
        }, 100);

        // Update Progress Bar
        const progress = ((currentQuestionIndex) / questions.length) * 100;
        progressBar.style.width = `${progress}%`;

        // Create Options
        currentQuestion.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            
            // Text Element
            const span = document.createElement('div');
            span.className = 'option-text';
            span.innerHTML = option.text; 
            
            button.appendChild(span);
            
            button.style.opacity = 0;
            button.style.animation = `fadeIn 0.5s ease-out forwards ${index * 0.1}s`;
            
            button.addEventListener('click', () => handleAnswer(option.text));
            optionsContainer.appendChild(button);
        });
    }

    // Handle Answer
    function handleAnswer(selectedOption) {
        // Here you could save the answer if needed
        
        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            // Fade out current content
            questionText.style.opacity = 0;
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => btn.style.opacity = 0);

            setTimeout(() => {
                loadQuestion();
            }, 500);
        } else {
            finishQuiz();
        }
    }

    // Finish Quiz
    function finishQuiz() {
        quizSection.classList.remove('active');
        quizSection.style.display = 'none';
        loadingSection.classList.add('active');
        loadingSection.style.display = 'block';
        progressBar.style.width = '100%';

        // Validation Steps Animation
        const steps = [
            { id: 'step1', delay: 1000 },
            { id: 'step2', delay: 2500 },
            { id: 'step3', delay: 4000 }
        ];

        steps.forEach((step, index) => {
            setTimeout(() => {
                const stepEl = document.getElementById(step.id);
                const iconContainer = stepEl.querySelector('.icon-container');
                
                stepEl.classList.add('active');
                iconContainer.innerHTML = '<i class="fas fa-spinner fa-spin"></i>'; 
                
                setTimeout(() => {
                    stepEl.classList.remove('active');
                    stepEl.classList.add('completed');
                    iconContainer.innerHTML = '<i class="fas fa-check-circle"></i>';
                }, 1200);
            }, step.delay);
        });

        // Show Result
        setTimeout(() => {
            loadingSection.classList.remove('active');
            loadingSection.style.display = 'none';
            resultSection.classList.add('active');
            resultSection.style.display = 'block';
            startConfetti();
        }, 6000); // Increased total time to match steps
    }

    // Social Proof: Active Users Counter
    let activeUsers = 200;
    setInterval(() => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        activeUsers += change;
        if (activeUsers < 150) activeUsers = 150;
        if (activeUsers > 300) activeUsers = 300;
        userCountElement.textContent = activeUsers;
    }, 3000);

    // Social Proof: Notifications
    const names = ["Ana S.", "Carlos M.", "Beatriz L.", "João P.", "Fernanda R.", "Lucas T.", "Mariana C.", "Pedro H.", "Julia M.", "Rafael S."];
    const actions = [
        "acabou de ganhar 85% de desconto",
        "resgatou um Ovo de Páscoa",
        "ganhou 90% de desconto",
        "acabou de ganhar 75% de desconto",
        "ganhou 50% de desconto",
        "resgatou um cupom de 95% OFF"
    ];

    function showNotification() {
        const name = names[Math.floor(Math.random() * names.length)];
        const action = actions[Math.floor(Math.random() * actions.length)];
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-icon"><i class="fas fa-gift"></i></div>
            <div class="notification-text">
                <strong>${name}</strong>
                <span>${action}</span>
            </div>
        `;

        notificationContainer.appendChild(notification);

        // Remove after animation (5s total: 0.5s in + 4s wait + 0.5s out)
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    // Start notifications loop
    setTimeout(() => {
        showNotification();
        setInterval(showNotification, 8000 + Math.random() * 4000); // Every 8-12 seconds
    }, 2000);

    // Copy Code Functionality
    const copyBtn = document.querySelector('.copy-btn');
    const codeSpan = document.querySelector('.coupon-code span');

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const code = codeSpan.innerText;
            navigator.clipboard.writeText(code).then(() => {
                const originalIcon = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i>';
                copyBtn.style.color = '#4CAF50';
                setTimeout(() => {
                    copyBtn.innerHTML = originalIcon;
                    copyBtn.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }

    // Confetti Effect
    function startConfetti() {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '9999';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const pieces = [];
        const colors = ['#C5A059', '#3D1F14', '#FFF8F0', '#FFD700'];

        for (let i = 0; i < 100; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 3 + 2,
                angle: Math.random() * Math.PI * 2,
                spin: Math.random() * 0.2 - 0.1
            });
        }

        let running = true;
        function animate() {
            if (!running) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            pieces.forEach(p => {
                p.y += p.speed;
                p.angle += p.spin;
                p.x += Math.sin(p.angle) * 2;

                if (p.y > canvas.height) {
                    p.y = -20;
                    p.x = Math.random() * canvas.width;
                }

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });
            requestAnimationFrame(animate);
        }

        animate();

        // Stop confetti after 5 seconds
        setTimeout(() => {
            running = false;
            canvas.remove();
        }, 5000);
    }

    // Preserve UTM parameters for store link
    const storeLink = document.querySelector('a[href="store.html"]');
    if (storeLink) {
        const currentParams = window.location.search;
        if (currentParams) {
            storeLink.href = 'store.html' + currentParams;
        }
    }
});
