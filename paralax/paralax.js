const wrapper = document.getElementById('card-wrapper');
const cardBg = document.getElementById('card-bg');
const glare = document.getElementById('glare');
const shine = document.getElementById('shine');
const shadow = document.getElementById('shadow');

let bounds;
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let targetRotateX = 0;
let targetRotateY = 0;
let currentRotateX = 0;
let currentRotateY = 0;
let targetTranslateZ = 0;
let currentTranslateZ = 0;

let isHovering = false;
let isDragging = false;

const ease = 0.08;

function updateBounds() {
    bounds = wrapper.getBoundingClientRect();
}

window.addEventListener('resize', updateBounds);
setTimeout(updateBounds, 100);

document.addEventListener('mousemove', (e) => {
    if (!bounds) updateBounds();
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    const wrapperCenterX = bounds.left + bounds.width / 2;
    const wrapperCenterY = bounds.top + bounds.height / 2;
    const dist = Math.hypot(mouseX - wrapperCenterX, mouseY - wrapperCenterY);
    
    isHovering = dist < Math.max(window.innerWidth, window.innerHeight) * 0.6;
});

wrapper.addEventListener('mousedown', () => isDragging = true);
window.addEventListener('mouseup', () => isDragging = false);

function animate() {
    if (isHovering && bounds) {
        const wrapperCenterX = bounds.left + bounds.width / 2;
        const wrapperCenterY = bounds.top + bounds.height / 2;
        
        const relX = (mouseX - wrapperCenterX) / (window.innerWidth / 2);
        const relY = (mouseY - wrapperCenterY) / (window.innerHeight / 2);
        
        targetRotateX = relY * -30;
        targetRotateY = relX * 30;
        
        if (isDragging) {
            targetRotateX *= 1.4;
            targetRotateY *= 1.4;
            targetTranslateZ = 50;
        } else {
            targetTranslateZ = 0;
        }

        const bgPanX = relX * -20;
        const bgPanY = relY * -20;
        cardBg.style.transform = `translateX(${bgPanX}px) translateY(${bgPanY}px) scale(1.15)`;

        const glareX = relX * 100;
        const glareY = relY * 50;
        glare.style.transform = `translateX(${glareX}%) translateY(${glareY}%) rotate(15deg) scale(1)`;
        glare.style.opacity = isDragging ? 1 : 0.7;
        
        const shinePosX = ((relX + 1) / 2) * 100;
        const shinePosY = ((relY + 1) / 2) * 100;
        shine.style.background = `radial-gradient(circle at ${shinePosX}% ${shinePosY}%, rgba(255, 255, 255, 0.25) 0%, transparent 50%)`;
        shine.style.opacity = 1;

        const shadowX = -targetRotateY * 1;
        const shadowY = targetRotateX * 1 + 50;
        shadow.style.transform = `translateZ(-150px) translateX(${shadowX}px) translateY(${shadowY}px) scale(${isDragging ? 1.05 : 1})`;
        shadow.style.opacity = isDragging ? 0.4 : 0.8;
                
    } else {
        targetRotateX = 0;
        targetRotateY = 0;
        targetTranslateZ = 0;
        
        glare.style.opacity = 0;
        shine.style.opacity = 0;
        cardBg.style.transform = `translateX(0px) translateY(0px) scale(1.15)`;
        shadow.style.transform = `translateZ(-150px) scale(1)`;
        shadow.style.opacity = 0.5;
    }
    
    currentRotateX += (targetRotateX - currentRotateX) * ease;
    currentRotateY += (targetRotateY - currentRotateY) * ease;
    currentTranslateZ += (targetTranslateZ - currentTranslateZ) * ease;
    
    let baseTransform = `rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) translateZ(${currentTranslateZ}px)`;
    
    if (!isHovering && !isDragging) {
        const time = Date.now() * 0.001;
        const idleRotX = Math.sin(time * 0.5) * 2;
        const idleRotY = Math.cos(time * 0.3) * 3;
        const idleY = Math.sin(time) * 10;
        baseTransform = `rotateX(${currentRotateX + idleRotX}deg) rotateY(${currentRotateY + idleRotY}deg) translateZ(${currentTranslateZ}px) translateY(${idleY}px)`;
        shadow.style.transform = `translateZ(-150px) scale(${1 - (idleY/100)}) opacity(0.5)`;
    }
    
    wrapper.style.transform = baseTransform;
    
    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
