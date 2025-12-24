{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // PERGUNTAS DO QUIZ\
const questions = [\
    \{\
        question: "Qual sua idade atual?",\
        options: [\
            "18-29 anos",\
            "30-39 anos",\
            "40-49 anos",\
            "50+ anos"\
        ]\
    \},\
    \{\
        question: "Voc\'ea est\'e1 em um relacionamento no momento?",\
        options: [\
            "Sim, e minha vida sexual est\'e1 P\'c9SSIMA",\
            "Sim, mas est\'e1 tudo 'morno' na cama",\
            "N\'e3o, mas quero estar preparada",\
            "\'c9 complicado..."\
        ]\
    \},\
    \{\
        question: "Com que frequ\'eancia voc\'ea REALMENTE tem vontade de transar?",\
        options: [\
            "Praticamente nunca (evito ao m\'e1ximo)",\
            "Raramente (1x por m\'eas ou menos)",\
            "De vez em quando (1-2x por semana)",\
            "Frequentemente (quase todo dia)"\
        ]\
    \},\
    \{\
        question: "Seja BRUTALMENTE honesta: Quantos orgasmos REAIS (n\'e3o fingidos) voc\'ea teve no \'daLTIMO M\'caS?",\
        options: [\
            "ZERO. Eu sempre finjo.",\
            "1-2 no m\'e1ximo",\
            "3-5 orgasmos",\
            "Mais de 5"\
        ]\
    \},\
    \{\
        question: "Voc\'ea tem medo que seu parceiro possa se interessar (ou j\'e1 esteja se interessando) por outra mulher por causa da falta de sexo?",\
        options: [\
            "SIM. Esse pensamento me apavora constantemente.",\
            "Sim, \'e0s vezes essa ideia me consome",\
            "J\'e1 passou pela minha cabe\'e7a algumas vezes",\
            "N\'e3o penso nisso",\
            "N\'e3o tenho parceiro"\
        ]\
    \},\
    \{\
        question: "Se voc\'ea pudesse ter APENAS UMA dessas transforma\'e7\'f5es, qual seria?",\
        options: [\
            "Sentir DESEJO INTENSO todos os dias (parar de fingir/evitar)",\
            "Ter orgasmos m\'faltiplos e explosivos toda vez",\
            "Deixar meu parceiro completamente VICIADO e obcecado por mim",\
            "Me sentir poderosa, sexy e irresist\'edvel na cama"\
        ]\
    \},\
    \{\
        question: "Complete a frase de forma HONESTA: 'Minha MAIOR frustra\'e7\'e3o sexual \'e9...'",\
        options: [\
            "Fingir prazer para n\'e3o mago\'e1-lo (e sentir culpa depois)",\
            "N\'e3o sentir absolutamente NADA durante o sexo",\
            "Evitar transar e sempre dar desculpas",\
            "N\'e3o saber como realmente satisfazer meu parceiro"\
        ]\
    \},\
    \{\
        question: "Voc\'ea j\'e1 passou por gravidez/maternidade?",\
        options: [\
            "Sim, e minha libido MORREU completamente depois",\
            "Sim, mas consegui manter alguma vida sexual",\
            "N\'e3o, nunca tive filhos",\
            "Prefiro n\'e3o responder"\
        ]\
    \},\
    \{\
        question: "IMAGINE: Existe um m\'e9todo GARANTIDO que em 21 dias faz voc\'ea:\\n\'95 Sentir desejo real TODOS os dias\\n\'95 Ter 3-5 orgasmos intensos por transa\\n\'95 Deixar seu homem LOUCO e viciado em voc\'ea\\n\'95 Nunca mais precisar fingir na cama\\n\\nDedicando apenas 15 minutos por dia... Voc\'ea faria?",\
        options: [\
            "SIM! Eu faria QUALQUER COISA para ter isso",\
            "Sim, se for comprovado e seguro",\
            "Talvez... preciso entender melhor",\
            "N\'e3o tenho certeza se conseguiria me comprometer"\
        ]\
    \},\
    \{\
        question: "Qual dessas frases te DESCREVE melhor AGORA MESMO?",\
        options: [\
            "\\"Quero DESESPERADAMENTE voltar a me sentir uma mulher sexy e poderosa\\"",\
            "\\"Tenho pavor de perder meu relacionamento por causa do sexo\\"",\
            "\\"Cansei de fingir. Quero sentir prazer REAL pela primeira vez\\"",\
            "\\"Quero que ele me deseje como nunca desejou ningu\'e9m\\""\
        ]\
    \}\
];\
\
let currentQuestion = 0;\
let answers = [];\
\
// Iniciar quiz\
function startQuiz() \{\
    document.getElementById('page-intro').classList.remove('active');\
    document.getElementById('page-quiz').classList.add('active');\
    showQuestion();\
\}\
\
// Mostrar pergunta\
function showQuestion() \{\
    const container = document.getElementById('quiz-container');\
    const q = questions[currentQuestion];\
    \
    let html = `\
        <div class="question">\
            <h2>Pergunta $\{currentQuestion + 1\} de $\{questions.length\}</h2>\
            <p style="font-size: 20px; margin-bottom: 20px; white-space: pre-line;">$\{q.question\}</p>\
    `;\
    \
    q.options.forEach((option, index) => \{\
        html += `\
            <label>\
                <input type="radio" name="q$\{currentQuestion\}" value="$\{index\}" onchange="enableNext()">\
                <span>$\{option\}</span>\
            </label>\
        `;\
    \});\
    \
    html += `</div>`;\
    container.innerHTML = html;\
    \
    updateProgress();\
\}\
\
// Atualizar barra de progresso\
function updateProgress() \{\
    const percent = ((currentQuestion + 1) / questions.length) * 100;\
    document.getElementById('progress-fill').style.width = percent + '%';\
    document.getElementById('progress-text').textContent = `Pergunta $\{currentQuestion + 1\} de $\{questions.length\}`;\
\}\
\
// Habilitar bot\'e3o pr\'f3xima\
function enableNext() \{\
    document.getElementById('next-button').style.display = 'block';\
\}\
\
// Pr\'f3xima pergunta\
function nextQuestion() \{\
    const selected = document.querySelector(`input[name="q$\{currentQuestion\}"]:checked`);\
    if (!selected) return;\
    \
    answers.push(selected.value);\
    \
    currentQuestion++;\
    \
    if (currentQuestion < questions.length) \{\
        document.getElementById('next-button').style.display = 'none';\
        showQuestion();\
    \} else \{\
        showLoading();\
    \}\
\}\
\
// Mostrar loading\
function showLoading() \{\
    document.getElementById('page-quiz').classList.remove('active');\
    document.getElementById('page-loading').classList.add('active');\
    \
    const messages = [\
        "\uc0\u9203  ANALISANDO SUAS RESPOSTAS...",\
        "\uc0\u10003  Verificando compatibilidade biol\'f3gica...",\
        "\uc0\u10003  Calculando potencial de transforma\'e7\'e3o...",\
        "\uc0\u10003  Avaliando n\'edvel de comprometimento...",\
        "\uc0\u10003  Checando disponibilidade de vagas...",\
        "\uc0\u10003  Processando resultado final...",\
        "\uc0\u9888 \u65039  AGUARDE... N\'c3O FECHE ESTA P\'c1GINA!",\
        "Suas respostas indicam alto potencial...",\
        "Carregando resultado..."\
    ];\
    \
    const container = document.getElementById('loading-text');\
    let delay = 0;\
    \
    messages.forEach((msg, index) => \{\
        setTimeout(() => \{\
            const p = document.createElement('p');\
            p.textContent = msg;\
            p.style.animationDelay = '0s';\
            container.appendChild(p);\
        \}, delay);\
        delay += index < 5 ? 2000 : 3000;\
    \});\
    \
    setTimeout(() => \{\
        showSalesPage();\
    \}, 18000);\
\}\
\
// Mostrar p\'e1gina de vendas\
function showSalesPage() \{\
    document.getElementById('page-loading').classList.remove('active');\
    document.getElementById('page-sales').classList.add('active');\
    startCountdown();\
    setupExitIntent();\
\}\
\
// Countdown de 10 minutos\
function startCountdown() \{\
    let timeLeft = 10 * 60; // 10 minutos em segundos\
    \
    const countdownElement = document.getElementById('countdown');\
    \
    const timer = setInterval(() => \{\
        const minutes = Math.floor(timeLeft / 60);\
        const seconds = timeLeft % 60;\
        \
        countdownElement.textContent = \
            String(minutes).padStart(2, '0') + ':' + \
            String(seconds).padStart(2, '0');\
        \
        if (timeLeft <= 0) \{\
            clearInterval(timer);\
            countdownElement.textContent = "EXPIRADO";\
            countdownElement.style.color = "#FF0000";\
        \}\
        \
        timeLeft--;\
    \}, 1000);\
\}\
\
// Exit intent popup\
function setupExitIntent() \{\
    let hasShownPopup = false;\
    \
    document.addEventListener('mouseleave', (e) => \{\
        if (e.clientY < 10 && !hasShownPopup) \{\
            hasShownPopup = true;\
            showExitPopup();\
        \}\
    \});\
\}\
\
function showExitPopup() \{\
    const popup = document.getElementById('exit-popup');\
    popup.classList.add('active');\
    \
    // Mostrar tempo restante no popup\
    const countdownText = document.getElementById('countdown').textContent;\
    const minutes = countdownText.split(':')[0];\
    document.getElementById('popup-countdown').textContent = minutes;\
\}\
\
function closePopup() \{\
    document.getElementById('exit-popup').classList.remove('active');\
\}\
\
function exitAnyway() \{\
    window.close();\
\}\
\
// Ir para checkout\
function goToCheckout() \{\
    // SUBSTITUA ESTA URL PELO SEU LINK DO HOTMART/CART PANDA\
    window.location.href = "https://pay.hotmart.com/XXXXXXXXXX";\
\}\
\
// Salvar respostas no localStorage (para analytics futuro)\
function saveAnswers() \{\
    localStorage.setItem('quiz_answers', JSON.stringify(answers));\
    localStorage.setItem('quiz_date', new Date().toISOString());\
\}}