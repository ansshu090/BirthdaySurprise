let currentStep = 1;
const totalSteps = 7;
const flippedCards = new Set();
const totalCards = 3; 

// --- THROTTLE FUNCTION (NEW) ---
// Limits a function (func) to run at most once every limit (ms) milliseconds.
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function() {
        const context = this;
        const args = arguments;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    }
}
// ---------------------------------

// --- Core Navigation ---
function nextStep() {
    const currentScreen = document.getElementById(`step-${currentStep}`);
    
    if (currentScreen) {
        currentScreen.classList.remove('active');
        currentScreen.classList.add('hidden');
    }

    currentStep++;
    
    if (currentStep <= totalSteps) {
        const nextScreen = document.getElementById(`step-${currentStep}`);
        if (nextScreen) {
            nextScreen.classList.remove('hidden');
            nextScreen.classList.add('active');
        }
    }
}

// --- Cake Cutting Logic (Step 3) ---
const cakeArea = document.getElementById('cake-area');
const cutBtn = document.getElementById('cut-btn');
let cuttingAmount = 0;

// The function that increments the progress (now throttled)
function handleCakeCut() {
    // We don't need event parameters now since we're only tracking progress
    
    // Increment the amount. Using a smaller increment makes the throttling less noticeable.
    cuttingAmount += 2; 
    
    cuttingAmount = Math.min(100, cuttingAmount);
    
    document.getElementById('cutting-progress').textContent = `Cutting Progress: ${cuttingAmount}%`;

    if (cuttingAmount >= 100) {
        // Unlock button and clean up listeners
        cutBtn.disabled = false;
        cutBtn.textContent = "Perfect Cut! 🥳";
        
        // IMPORTANT: Stop listening when finished to prevent future lag
        cakeArea.removeEventListener('mousemove', throttledHandleCakeCut);
        document.removeEventListener('mouseup', stopCutting);
        cakeArea.removeEventListener('touchmove', throttledHandleCakeCut);
        cakeArea.removeEventListener('touchend', stopCutting);
    }
}

// ----------------------------------------------------
// CREATE A THROTTLED VERSION OF THE FUNCTION (NEW)
// This will ensure handleCakeCut runs at most once every 50 milliseconds (20 times per second)
const throttledHandleCakeCut = throttle(handleCakeCut, 50); 
// ----------------------------------------------------

function startCutting(e) {
    e.preventDefault();
    cakeArea.addEventListener('mousemove', throttledHandleCakeCut);
    cakeArea.addEventListener('touchmove', throttledHandleCakeCut);
}

function stopCutting() {
    cakeArea.removeEventListener('mousemove', throttledHandleCakeCut);
    cakeArea.removeEventListener('touchmove', throttledHandleCakeCut);
}


// Initialize cake cutting event listeners 
document.addEventListener('DOMContentLoaded', () => {
    // Mouse event listeners
    cakeArea.addEventListener('mousedown', startCutting);
    document.addEventListener('mouseup', stopCutting);

    // Touch event listeners for mobile
    cakeArea.addEventListener('touchstart', startCutting);
    cakeArea.addEventListener('touchend', stopCutting);
});


// --- Flip Cards Logic (Step 6) ---
function flipCard(cardElement) {
    cardElement.classList.toggle('flipped');
    const cardId = cardElement.getAttribute('data-card-id');
    
    if (cardElement.classList.contains('flipped')) {
        flippedCards.add(cardId);
    } 

    if (flippedCards.size === totalCards) {
        document.getElementById('unlock-btn').disabled = false;
        document.getElementById('unlock-btn').textContent = "Open Final Birthday Letter! 💌";
    }
}

// --- Final Seal ---
function sealExperience() {
    const finalScreen = document.getElementById('step-7');
    finalScreen.innerHTML = `
        <h2>✨ Experience Sealed! ✨</h2>
        <p>Thank you for celebrating! I love you!</p>
        <div style="font-size: 50px; margin: 20px;">💖</div>
        <button class="animated-btn" onclick="location.reload()">View Again</button>
    `;
    finalScreen.classList.add('fade-in');
}