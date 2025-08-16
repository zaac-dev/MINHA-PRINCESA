// Criar corações flutuantes
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    document.getElementById('hearts').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Criar corações a cada intervalo
setInterval(createHeart, 800);

// Lógica dos botões
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const container = document.getElementById('buttonsContainer');

// Quando clica em "SIM"
yesBtn.addEventListener('click', function() {
    // Abre uma nova aba com um vídeo romântico do YouTube
    window.open('https://youtu.be/3eT464L1YRA?si=tw3OCi6U1TveekmX', '_blank');
});

// Quando tenta clicar em "NÃO"
let noBtnClickAttempts = 0;

function moveNoButton() {
    // Pegar o container dos botões como área de movimento
    const buttonsContainer = document.getElementById('buttonsContainer');
    const containerRect = buttonsContainer.getBoundingClientRect();
    
    // Obter dimensões do botão
    const btnRect = noBtn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;
    
    // Margem pequena para usar toda a área disponível
    const margin = 5;
    
    // Calcular limites dentro do container dos botões (área bem maior agora)
    const minX = margin;
    const maxX = Math.max(margin, containerRect.width - btnWidth - margin);
    const minY = margin;
    const maxY = Math.max(margin, containerRect.height - btnHeight - margin);
    
    // Gerar posição aleatória dentro dos limites (agora com muito mais espaço)
    let newX, newY;
    let attempts = 0;
    
    // Garantir que não fique muito próximo do botão SIM
    do {
        newX = minX + Math.random() * (maxX - minX);
        newY = minY + Math.random() * (maxY - minY);
        attempts++;
    } while (attempts < 5); // Limitar tentativas para não travar
    
    // Aplicar nova posição (relativa ao container dos botões)
    noBtn.style.position = 'absolute';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noBtn.style.zIndex = '200';
    
    noBtnClickAttempts++;
    
    // Mensagens que aparecem conforme tenta clicar no "NÃO"
    const messages = [
        'Ops! 😅',
        'Tente de novo! 😏',
        'Não consegue! 😜',
        'Desista! 💕',
        'Só o SIM! 💖',
        'Impossível! 😄'
    ];
    
    if (noBtnClickAttempts <= messages.length) {
        noBtn.textContent = messages[noBtnClickAttempts - 1];
    } else {
        // Mensagens aleatórias após esgotar as fixas
        const randomMessages = ['Nunca! 😂', 'Jamais! 💕', 'SIM é a resposta! 💖'];
        noBtn.textContent = randomMessages[Math.floor(Math.random() * randomMessages.length)];
    }
}

// Eventos para o botão "NÃO"
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('click', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);

// Para dispositivos móveis
noBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    moveNoButton();
});

// Adicionar mais interatividade ao botão SIM
yesBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1) translateY(-3px)';
});

yesBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) translateY(0)';
});