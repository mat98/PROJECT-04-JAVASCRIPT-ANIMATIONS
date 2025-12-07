class ParticleUniverse {
    constructor() {
        this.container = document.getElementById('particleContainer');
        this.particles = [];
        this.particleCount = 300;
        this.currentShape = 'sphere';
        this.colors = [
            '#ff00ff', '#00ffff', '#ff0080', '#00ff80',
            '#8000ff', '#ff8000', '#0080ff', '#ff0040'
        ];

        this.init();
        this.setupControls();
        this.startAnimation();
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            const particle = this.createParticle(i);
            this.particles.push(particle);
            this.container.appendChild(particle.element);
        }

        this.morphToShape(this.currentShape);
        this.updateStats();
    }

    createParticle(index) {
        const element = document.createElement('div');
        element.className = 'particle';

        const size = Math.random() * 4 + 2;
        element.style.width = size + 'px';
        element.style.height = size + 'px';

        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        element.style.backgroundColor = color;
        element.style.color = color;

        const animationDelay = Math.random() * 2;
        element.style.animationDelay = animationDelay + 's';

        return {
            element,
            index,
            size,
            color,
            x: 0,
            y: 0,
            z: 0
        };
    }

    morphToShape(shape) {
        this.currentShape = shape;

        this.particles.forEach((particle, i) => {
            particle.element.classList.add('morphing');

            let pos;
            switch(shape) {
                case 'sphere':
                    pos = this.getSpherePosition(i);
                    break;
                case 'cube':
                    pos = this.getCubePosition(i);
                    break;
                case 'spiral':
                    pos = this.getSpiralPosition(i);
                    break;
                case 'wave':
                    pos = this.getWavePosition(i);
                    break;
                case 'heart':
                    pos = this.getHeartPosition(i);
                    break;
                case 'galaxy':
                    pos = this.getGalaxyPosition(i);
                    break;
                case 'dna':
                    pos = this.getDNAPosition(i);
                    break;
                case 'explosion':
                    pos = this.getExplosionPosition(i);
                    break;
            }

            particle.x = pos.x;
            particle.y = pos.y;
            particle.z = pos.z;

            particle.element.style.left = (window.innerWidth / 2 + pos.x) + 'px';
            particle.element.style.top = (window.innerHeight / 2 + pos.y) + 'px';
            particle.element.style.transform = `translateZ(${pos.z}px)`;

            setTimeout(() => {
                particle.element.classList.remove('morphing');
            }, 1500);
        });

        this.updateStats();
    }

    getSpherePosition(index) {
        const phi = Math.acos(-1 + (2 * index) / this.particleCount);
        const theta = Math.sqrt(this.particleCount * Math.PI) * phi;
        const radius = 250;

        return {
            x: radius * Math.cos(theta) * Math.sin(phi),
            y: radius * Math.sin(theta) * Math.sin(phi),
            z: radius * Math.cos(phi)
        };
    }

    getCubePosition(index) {
        const size = 300;
        const pointsPerEdge = Math.cbrt(this.particleCount);

        const x = (index % pointsPerEdge) * (size / pointsPerEdge) - size / 2;
        const y = (Math.floor(index / pointsPerEdge) % pointsPerEdge) * (size / pointsPerEdge) - size / 2;
        const z = Math.floor(index / (pointsPerEdge * pointsPerEdge)) * (size / pointsPerEdge) - size / 2;

        return { x, y, z };
    }

    getSpiralPosition(index) {
        const angle = index * 0.5;
        const radius = index * 1.5;
        const height = index * 2 - this.particleCount;

        return {
            x: Math.cos(angle) * radius,
            y: height,
            z: Math.sin(angle) * radius
        };
    }

    getWavePosition(index) {
        const cols = Math.sqrt(this.particleCount);
        const x = (index % cols) * 20 - (cols * 10);
        const z = Math.floor(index / cols) * 20 - (cols * 10);
        const y = Math.sin(index * 0.1) * 50 + Math.cos(index * 0.15) * 30;

        return { x, y, z };
    }

    getHeartPosition(index) {
        const t = (index / this.particleCount) * Math.PI * 2;
        const scale = 25;

        const x = scale * 16 * Math.pow(Math.sin(t), 3);
        const y = -scale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const z = Math.sin(t * 3) * 50;

        return { x, y, z };
    }

    getGalaxyPosition(index) {
        const arm = index % 5;
        const t = (index / this.particleCount) * Math.PI * 4;
        const radius = t * 30 + Math.random() * 20;
        const angle = t + (arm * Math.PI * 2 / 5);

        return {
            x: Math.cos(angle) * radius,
            y: (Math.random() - 0.5) * 30,
            z: Math.sin(angle) * radius
        };
    }

    getDNAPosition(index) {
        const t = (index / this.particleCount) * Math.PI * 8;
        const radius = 100;
        const strand = index % 2;
        const offset = strand * Math.PI;

        return {
            x: Math.cos(t + offset) * radius,
            y: t * 30 - this.particleCount * 0.75,
            z: Math.sin(t + offset) * radius
        };
    }

    getExplosionPosition(index) {
        const phi = Math.acos(-1 + (2 * index) / this.particleCount);
        const theta = Math.sqrt(this.particleCount * Math.PI) * phi;
        const radius = 150 + Math.random() * 200;

        return {
            x: radius * Math.cos(theta) * Math.sin(phi),
            y: radius * Math.sin(theta) * Math.sin(phi),
            z: radius * Math.cos(phi)
        };
    }

    setupControls() {
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const shape = btn.dataset.shape;
                this.morphToShape(shape);

                buttons.forEach(b => b.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)');
                btn.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
            });
        });
    }

    startAnimation() {
        setInterval(() => {
            this.particles.forEach(particle => {
                const hueRotate = Math.random() * 360;
                particle.element.style.filter = `hue-rotate(${hueRotate}deg)`;
            });
        }, 3000);
    }

    updateStats() {
        document.getElementById('particleCount').textContent = `Partículas: ${this.particleCount}`;

        const shapeNames = {
            'sphere': 'Esfera',
            'cube': 'Cubo',
            'spiral': 'Espiral',
            'wave': 'Onda',
            'heart': 'Coração',
            'galaxy': 'Galáxia',
            'dna': 'DNA',
            'explosion': 'Explosão'
        };

        document.getElementById('currentShape').textContent = `Forma: ${shapeNames[this.currentShape]}`;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new ParticleUniverse();
});

document.addEventListener('mousemove', (e) => {
    const container = document.getElementById('particleContainer');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    container.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchmove', (e) => {
    const container = document.getElementById('particleContainer');
    const deltaX = (e.touches[0].clientX - touchStartX) / window.innerWidth;
    const deltaY = (e.touches[0].clientY - touchStartY) / window.innerHeight;

    const rotateY = deltaX * 180;
    const rotateX = -deltaY * 180;

    container.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
});
