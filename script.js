// Get the envelope element
const envelopeWrapper = document.querySelector(".envelope-wrapper");
const envelopeBody = document.querySelector(".envelope");
const heart = document.querySelector(".heart");
const letter = document.querySelector(".letter");

// Track if envelope is open
let isOpen = false;

// Draggable letter variables
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

// Toggle envelope flap on click - only for envelope body and heart
function toggleEnvelope(e) {
  // Don't toggle if dragging or clicking on letter
  if (isDragging || e.target.closest(".letter")) {
    return;
  }

  // Only toggle if clicking on envelope body or heart
  if (e.target.closest(".envelope") || e.target.closest(".heart")) {
    envelopeWrapper.classList.toggle("flap");
    isOpen = !isOpen;

    // Add sparkle effect
    createSparkles(e.clientX, e.clientY);

    // Animate letter text
    if (isOpen) {
      setTimeout(() => {
        letter.style.opacity = "1";
      }, 1000);
    } else {
      letter.style.opacity = "0.95";
      // Reset letter position when closing
      xOffset = 0;
      yOffset = 0;
      letter.style.transform = "";
    }
  }
}

// Add click listener to envelope wrapper
envelopeWrapper.addEventListener("click", toggleEnvelope);

// Draggable letter functionality
letter.addEventListener("mousedown", dragStart);
document.addEventListener("mousemove", drag);
document.addEventListener("mouseup", dragEnd);

// Touch support for mobile
letter.addEventListener("touchstart", dragStart);
document.addEventListener("touchmove", drag);
document.addEventListener("touchend", dragEnd);

function dragStart(e) {
  if (!isOpen) return;

  // Check if we're clicking on the letter or its contents
  if (!e.target.closest(".letter")) return;

  e.stopPropagation();

  if (e.type === "touchstart") {
    initialX = e.touches[0].clientX - xOffset;
    initialY = e.touches[0].clientY - yOffset;
  } else {
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;
  }

  isDragging = true;
  letter.classList.add("dragging");
  letter.style.cursor = "grabbing";
}

function drag(e) {
  if (isDragging) {
    e.preventDefault();

    if (e.type === "touchmove") {
      currentX = e.touches[0].clientX - initialX;
      currentY = e.touches[0].clientY - initialY;
    } else {
      currentX = e.clientX - initialX;
      currentY = e.clientY - initialY;
    }

    xOffset = currentX;
    yOffset = currentY;

    setTranslate(currentX, currentY, letter);
  }
}

function dragEnd(e) {
  if (isDragging) {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
    letter.classList.remove("dragging");
    letter.style.cursor = "move";
  }
}

function setTranslate(xPos, yPos, el) {
  el.style.transform = `translate(${xPos}px, ${yPos}px) scale(1.5)`;
}

// Create sparkle effect
function createSparkles(x, y) {
  const sparkleCount = 8;

  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";

    const angle = (Math.PI * 2 * i) / sparkleCount;
    const distance = 30 + Math.random() * 20;
    const sparkleX = Math.cos(angle) * distance;
    const sparkleY = Math.sin(angle) * distance;

    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    sparkle.style.setProperty("--sparkle-x", sparkleX + "px");
    sparkle.style.setProperty("--sparkle-y", sparkleY + "px");

    document.body.appendChild(sparkle);

    // Remove sparkle after animation
    setTimeout(() => {
      sparkle.remove();
    }, 1000);
  }
}

// Heart pulsing effect on hover
heart.addEventListener("mouseenter", () => {
  heart.style.transform = "translate(-50%, -20%) rotate(45deg) scale(1.2)";
});

heart.addEventListener("mouseleave", () => {
  if (!isOpen) {
    heart.style.transform = "translate(-50%, -20%) rotate(45deg) scale(1)";
  }
});

// Add floating animation to envelope on mouse move
let mouseX = 0;
let mouseY = 0;
let envelopeX = 0;
let envelopeY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
});

function animateEnvelope() {
  envelopeX += (mouseX - envelopeX) * 0.05;
  envelopeY += (mouseY - envelopeY) * 0.05;

  if (!isOpen) {
    envelopeWrapper.style.transform = `translate(${envelopeX}px, ${envelopeY}px)`;
  }

  requestAnimationFrame(animateEnvelope);
}

animateEnvelope();

// Add keyboard support (Space or Enter to toggle)
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "Enter") {
    e.preventDefault();
    envelopeBody.click();
  }
});

// Easter egg: Double-click heart for confetti
let clickCount = 0;
let clickTimer = null;

heart.addEventListener("click", (e) => {
  e.stopPropagation();
  clickCount++;

  if (clickCount === 2) {
    createConfetti();
    clickCount = 0;
  }

  clearTimeout(clickTimer);
  clickTimer = setTimeout(() => {
    clickCount = 0;
  }, 500);
});

// Confetti effect
function createConfetti() {
  const colors = [
    "#ff69b4",
    "#ffd700",
    "#ffb3d9",
    "#ff1493",
    "#ffe4f0",
    "#ff99cc",
  ];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "absolute";
    confetti.style.width = "10px";
    confetti.style.height = "10px";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = "50%";
    confetti.style.top = "50%";
    confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "1000";

    const angle = (Math.PI * 2 * i) / confettiCount;
    const velocity = 3 + Math.random() * 5;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 5;

    document.body.appendChild(confetti);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let velocityY = vy;
    let opacity = 1;

    function animateConfetti() {
      x += vx;
      y += velocityY;
      velocityY += 0.3; // gravity
      opacity -= 0.015;

      confetti.style.left = x + "px";
      confetti.style.top = y + "px";
      confetti.style.opacity = opacity;
      confetti.style.transform = `rotate(${x * 2}deg)`;

      if (opacity > 0 && y < window.innerHeight) {
        requestAnimationFrame(animateConfetti);
      } else {
        confetti.remove();
      }
    }

    animateConfetti();
  }
}
