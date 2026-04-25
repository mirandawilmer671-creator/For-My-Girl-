function nextScreen(current) {
    const currentScreen = document.getElementById(`screen${current}`);
    const nextScreen = document.getElementById(`screen${current + 1}`);
    
    currentScreen.classList.add('hidden');
    
    setTimeout(() => {
        currentScreen.style.display = 'none';
        nextScreen.style.display = 'flex';
        setTimeout(() => {
            nextScreen.classList.remove('hidden');
        }, 50);
    }, 600);
}

function createHeart() {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💗';
    heart.style.left = Math.random() * 100 + 'px'; 
    heart.style.fontSize = Math.random() * 15 + 20 + 'px';
    heart.style.animationDuration = Math.random() * 2 + 2 + 's';
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 4000);
}

setInterval(createHeart, 150);
