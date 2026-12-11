function createNeuralDots() {
    const container = document.getElementById('neuralDots');
    if (!container) return;

    const count = 60;
    for (let i = 0; i < count; i++) {
        const dot = document.createElement('div');
        dot.className = 'neural-dot';

        const size = Math.random() * 5 + 2;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 12 + 6;
        const delay = Math.random() * 6;

        dot.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}%;
            top: ${y}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            background: rgba(255,255,255,${Math.random() * 0.2 + 0.1});
        `;

        container.appendChild(dot);
    }
}

function createNeuralLines() {
    const container = document.getElementById('neuralLines');
    if (!container) return;

    const count = 30;
    for (let i = 0; i < count; i++) {
        const line = document.createElement('div');
        line.className = 'neural-line';

        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const height = Math.random() * 100 + 40;
        const duration = Math.random() * 5 + 3;
        const delay = Math.random() * 5;
        const rotate = (Math.random() - 0.5) * 30;

        line.style.cssText = `
            left: ${x}%;
            top: ${y}%;
            height: ${height}px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            transform: rotate(${rotate}deg);
        `;

        container.appendChild(line);
    }
}



function createFloatingParticles() {
    const container = document.getElementById('floatingParticles');
    if (!container) return;

    const count = 20;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';

        const size = Math.random() * 8 + 3;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10;

        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}%;
            top: ${y}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            background: radial-gradient(circle, rgba(255,255,255,${Math.random() * 0.2 + 0.05}), transparent);
        `;

        container.appendChild(particle);
    }
}


document.addEventListener('DOMContentLoaded', function() {
    createNeuralDots();
    createNeuralLines();
    createFloatingParticles();
});