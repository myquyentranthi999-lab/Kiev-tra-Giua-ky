const lantern = document.getElementById('lantern');
const faces = document.querySelectorAll('.face');

let currentAngle = 0;
let isHovered = false;
let animationId;

// Adjust speed of rotation here
const speed = 0.5;

function animateLantern() {
    if (!isHovered) {
        currentAngle -= speed;
        // Keep angle within 0-360 range for cleaner numbers (optional)
        if (currentAngle <= -360) {
            currentAngle += 360;
        }
        lantern.style.transform = `rotateY(${currentAngle}deg)`;
    }
    
    // Request next frame
    animationId = requestAnimationFrame(animateLantern);
}

// Start the animation immediately
animateLantern();

// Stop spinning on mouse hover over any image face
faces.forEach(face => {
    face.addEventListener('mouseenter', () => {
        isHovered = true;
        // Optional: you can add a class here to highlight the hovered face
        // face.classList.add('active');
    });
    
    face.addEventListener('mouseleave', () => {
        isHovered = false;
        // face.classList.remove('active');
    });
});
