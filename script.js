// The immersive terminal text for Stage 1
const diagnosticText = `CRITICAL ALERT: Unauthorized terminal link connection detected.\n\nYou are attempting to establish a breach into the highly classified birthday archives.\n\nIdentity verification is required to proceed.`;

let index = 0;
const terminalElement = document.getElementById("terminal-text");

function typeWriter() {
    if (terminalElement && index < diagnosticText.length) {
        terminalElement.textContent += diagnosticText.charAt(index);
        index++;
        setTimeout(typeWriter, 30); // Clean typing speed
    }
}

// Start typing when the page loads
window.onload = typeWriter;

// This replaces the alert popup logic completely
function triggerDecryption() {
    const btn = document.getElementById("decrypt-btn");
    
    // Change the button text visually so she knows it's working
    if (btn) {
        const btnText = btn.querySelector(".btn-text");
        if (btnText) {
            btnText.textContent = "DECRYPTING SYSTEM...";
        }
    }
    
    // Smooth 1-second delay before moving to the quiz page
    setTimeout(() => {
        window.location.href = "quiz.html";
    }, 1000);
}