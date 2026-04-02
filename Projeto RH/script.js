// ========== INTRO SPLASH ==========
const introOverlay = document.getElementById('introOverlay');
const mainContent = document.getElementById('mainContent');

setTimeout(() => {
    introOverlay.style.opacity = '0';
    setTimeout(() => {
        introOverlay.style.display = 'none';
        mainContent.classList.remove('hidden');
        mainContent.classList.add('visible');
    }, 500);
}, 5000);

// ========== CARROSSEL ==========
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');
const indicatorsContainer = document.getElementById('carouselIndicators');
let currentSlide = 0;
let slideInterval;

function updateCarousel(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    document.querySelectorAll('.indicator').forEach((ind, i) => {
        ind.classList.toggle('active', i === index);
    });
}

function createIndicators() {
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('indicator');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            currentSlide = i;
            updateCarousel(currentSlide);
            startAutoSlide();
        });
        indicatorsContainer.appendChild(dot);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel(currentSlide);
}

function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 6000);
}

prevBtn.addEventListener('click', () => {
    clearInterval(slideInterval);
    prevSlide();
    startAutoSlide();
});
nextBtn.addEventListener('click', () => {
    clearInterval(slideInterval);
    nextSlide();
    startAutoSlide();
});

createIndicators();
startAutoSlide();

// ========== NAVEGAÇÃO SUAVE ==========
document.querySelectorAll('.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            const offset = 70;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        const mobileMenu = document.querySelector('.main-nav');
        if (mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
        }
    });
});

// ========== MENU MOBILE ==========
const mobileBtn = document.getElementById('mobileMenuBtn');
const nav = document.querySelector('.main-nav');
mobileBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// ========== SCROLL REVEAL (ANIMAÇÃO) ==========
// Seleciona todos os elementos que terão animação
const revealElements = document.querySelectorAll('.card, .thought-card, .stat-item, .resource-card, .alt-item, .time-spent, .time-left, .control-box');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Opcional: descomentar a linha abaixo para manter o observer leve (só dispara uma vez)
            // observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }); // 10% visível para ativar

revealElements.forEach(el => observer.observe(el));

// ========== QUIZ ==========
const questions = [
    {
        text: "Como você prefere passar a maior parte do tempo?",
        options: [
            { text: "Criando, desenhando ou escrevendo algo novo", scores: { criativo: 3, analitico: 0, social: 1, pratico: 0 } },
            { text: "Resolvendo problemas com lógica, números ou códigos", scores: { criativo: 0, analitico: 3, social: 0, pratico: 1 } },
            { text: "Ajudando, ensinando ou conversando com pessoas", scores: { criativo: 0, analitico: 0, social: 3, pratico: 1 } },
            { text: "Trabalhando com as mãos, consertando, construindo ou mexendo em objetos", scores: { criativo: 1, analitico: 0, social: 0, pratico: 3 } }
        ]
    },
    {
        text: "Qual ambiente de trabalho mais te atrai?",
        options: [
            { text: "Estúdio, ateliê ou um lugar onde posso experimentar", scores: { criativo: 3, analitico: 0, social: 1, pratico: 1 } },
            { text: "Laboratório, escritório com foco em dados ou home office silencioso", scores: { criativo: 0, analitico: 3, social: 0, pratico: 1 } },
            { text: "Escola, hospital, ONG ou qualquer lugar com interação humana", scores: { criativo: 0, analitico: 0, social: 3, pratico: 1 } },
            { text: "Oficina, cozinha profissional, canteiro de obras ou ao ar livre", scores: { criativo: 1, analitico: 0, social: 0, pratico: 3 } }
        ]
    },
    {
        text: "O que te motiva a fazer um bom trabalho?",
        options: [
            { text: "Poder expressar minha visão única e ser reconhecido pela originalidade", scores: { criativo: 3, analitico: 0, social: 1, pratico: 0 } },
            { text: "Encontrar soluções eficientes, organizar sistemas ou descobrir padrões", scores: { criativo: 0, analitico: 3, social: 0, pratico: 1 } },
            { text: "Saber que meu trabalho impacta positivamente a vida das pessoas", scores: { criativo: 0, analitico: 0, social: 3, pratico: 1 } },
            { text: "Ver resultados físicos e concretos do meu esforço", scores: { criativo: 1, analitico: 0, social: 0, pratico: 3 } }
        ]
    },
    {
        text: "Qual frase descreve melhor seu jeito de aprender?",
        options: [
            { text: "Explorando, imaginando e conectando ideias diferentes", scores: { criativo: 3, analitico: 1, social: 0, pratico: 0 } },
            { text: "Estudando a teoria, testando hipóteses e resolvendo exercícios", scores: { criativo: 0, analitico: 3, social: 0, pratico: 1 } },
            { text: "Trocando ideias, ouvindo experiências e trabalhando em grupo", scores: { criativo: 0, analitico: 0, social: 3, pratico: 1 } },
            { text: "Fazendo na prática, com tutorial e tentativa e erro", scores: { criativo: 1, analitico: 1, social: 0, pratico: 3 } }
        ]
    }
];

const careersByProfile = {
    criativo: {
        titulo: "🎨 Perfil Criativo",
        carreiras: [
            { nome: "Designer Gráfico / UX/UI", descricao: "Cria experiências visuais e digitais. Pode atuar como freelancer." },
            { nome: "Redator / Criador de Conteúdo", descricao: "Escreve para blogs, redes sociais, roteiros ou publicidade." },
            { nome: "Artesão / Ilustrador", descricao: "Trabalha com arte manual ou digital. Muitos empreendem." }
        ],
        alternativa: "Curso técnico em Design Gráfico, Marketing Digital ou Produção Cultural."
    },
    analitico: {
        titulo: "🧠 Perfil Analítico",
        carreiras: [
            { nome: "Analista de Dados / Ciência de Dados", descricao: "Transforma dados em insights. Alta demanda." },
            { nome: "Desenvolvedor(a) de Software", descricao: "Cria programas, sites e aplicativos." },
            { nome: "Engenharia (várias áreas)", descricao: "Resolve problemas com matemática e física." }
        ],
        alternativa: "Tecnólogo em Análise de Sistemas, cursos de programação ou técnico em Mecatrônica."
    },
    social: {
        titulo: "🤝 Perfil Social",
        carreiras: [
            { nome: "Psicologia / Terapia Ocupacional", descricao: "Ajuda pessoas a desenvolverem bem-estar." },
            { nome: "Educação / Pedagogia", descricao: "Atua em escolas ou projetos sociais." },
            { nome: "Recursos Humanos / Gestão de Pessoas", descricao: "Trabalha com desenvolvimento de equipes." }
        ],
        alternativa: "Técnico em Recursos Humanos, Cuidador de Idosos, ou cursos de Mediação."
    },
    pratico: {
        titulo: "🛠️ Perfil Prático (Mãos à obra)",
        carreiras: [
            { nome: "Técnico em Eletrotécnica / Mecânica", descricao: "Atua na indústria ou manutenção." },
            { nome: "Chef de Cozinha / Confeitaria", descricao: "Cria pratos e gerencia cozinhas." },
            { nome: "Marcenaria / Produção Artesanal", descricao: "Trabalha com móveis e objetos." }
        ],
        alternativa: "Cursos do SENAI, workshops de gastronomia, ou estágios em oficinas."
    }
};

let currentQuestionIndex = 0;
let userAnswers = [];
let totalQuestions = questions.length;

const showQuizBtn = document.getElementById('showQuizBtn');
const quizContainer = document.getElementById('quizContainer');
const quizResultArea = document.getElementById('quizResultArea');
const quizContent = document.getElementById('quizContent');
const prevQuizBtn = document.getElementById('prevBtn');
const nextQuizBtn = document.getElementById('nextBtn');
const restartQuizBtn = document.getElementById('restartQuizBtn');
const questionCounterSpan = document.getElementById('questionCounter');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const progressFill = document.getElementById('progressFill');

totalQuestionsSpan.textContent = totalQuestions;

function resetQuizUI() {
    currentQuestionIndex = 0;
    userAnswers = new Array(totalQuestions).fill(null);
    quizResultArea.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    renderQuestion();
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    let optionsHtml = `<div class="options-list">`;
    q.options.forEach((opt, idx) => {
        const isSelected = (userAnswers[currentQuestionIndex] === idx);
        const selectedClass = isSelected ? 'selected' : '';
        optionsHtml += `<div class="option-item ${selectedClass}" data-opt-index="${idx}">${opt.text}</div>`;
    });
    optionsHtml += `</div>`;
    quizContent.innerHTML = `
        <div class="question-text">${q.text}</div>
        ${optionsHtml}
    `;
    document.querySelectorAll('.option-item').forEach(el => {
        el.addEventListener('click', (e) => {
            const optIndex = parseInt(el.dataset.optIndex);
            userAnswers[currentQuestionIndex] = optIndex;
            document.querySelectorAll('.option-item').forEach(opt => opt.classList.remove('selected'));
            el.classList.add('selected');
            updateNavButtons();
        });
    });
    updateNavButtons();
    updateProgress();
}

function updateProgress() {
    questionCounterSpan.textContent = `Pergunta ${currentQuestionIndex+1} de ${totalQuestions}`;
    const percent = ((currentQuestionIndex) / totalQuestions) * 100;
    progressFill.style.width = `${percent}%`;
}

function updateNavButtons() {
    prevQuizBtn.disabled = (currentQuestionIndex === 0);
    const hasAnswer = (userAnswers[currentQuestionIndex] !== null && userAnswers[currentQuestionIndex] !== undefined);
    nextQuizBtn.disabled = !hasAnswer;
}

function nextQuestion() {
    if (currentQuestionIndex < totalQuestions - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        finishQuiz();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function finishQuiz() {
    for (let i = 0; i < totalQuestions; i++) {
        if (userAnswers[i] === null) {
            alert("Por favor, responda todas as perguntas antes de finalizar.");
            return;
        }
    }

    let scores = { criativo: 0, analitico: 0, social: 0, pratico: 0 };
    for (let i = 0; i < totalQuestions; i++) {
        const answerIndex = userAnswers[i];
        const selectedOption = questions[i].options[answerIndex];
        for (let profile in selectedOption.scores) {
            scores[profile] += selectedOption.scores[profile];
        }
    }

    let sortedProfiles = Object.entries(scores).sort((a,b) => b[1] - a[1]);
    let primaryProfile = sortedProfiles[0][0];
    let secondaryProfile = sortedProfiles[1][0];

    const primaryData = careersByProfile[primaryProfile];
    const secondaryData = careersByProfile[secondaryProfile];

    let resultHtml = `
        <p>Com base nas suas respostas, identificamos afinidades com áreas que valorizam seu jeito de ser. Lembre-se: isso é um ponto de partida!</p>
        <div class="career-suggestion">
            <h3>${primaryData.titulo}</h3>
            <p><strong>Carreiras que combinam com você:</strong></p>
            <ul>
                ${primaryData.carreiras.map(c => `<li><strong>${c.nome}</strong> – ${c.descricao}</li>`).join('')}
            </ul>
            <p><em>Alternativa prática:</em> ${primaryData.alternativa}</p>
        </div>
    `;

    if (primaryProfile !== secondaryProfile) {
        resultHtml += `
            <div class="career-suggestion alternative">
                <h3>🌟 Você também pode se identificar com o perfil ${secondaryData.titulo}</h3>
                <p>Algumas opções interessantes:</p>
                <ul>
                    ${secondaryData.carreiras.slice(0,2).map(c => `<li><strong>${c.nome}</strong> – ${c.descricao}</li>`).join('')}
                </ul>
                <p><em>Explore também:</em> ${secondaryData.alternativa}</p>
            </div>
        `;
    }

    resultHtml += `<p style="margin-top:1rem;">✨ Converse com profissionais, faça cursos livres e permita-se experimentar. O caminho se faz andando!</p>`;
    document.getElementById('resultContent').innerHTML = resultHtml;
    quizContainer.classList.add('hidden');
    quizResultArea.classList.remove('hidden');
}

showQuizBtn.addEventListener('click', () => {
    resetQuizUI();
    showQuizBtn.style.display = 'none';
});

nextQuizBtn.addEventListener('click', nextQuestion);
prevQuizBtn.addEventListener('click', prevQuestion);
restartQuizBtn.addEventListener('click', () => {
    resetQuizUI();
    quizResultArea.classList.add('hidden');
    quizContainer.classList.remove('hidden');
});