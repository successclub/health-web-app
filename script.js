// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// BMI Calculator Logic
function calculateBMI() {
    const heightInput = document.getElementById('height').value;
    const weightInput = document.getElementById('weight').value;
    
    if (!heightInput || !weightInput) {
        alert("키와 몸무게를 입력해주세요.");
        return;
    }

    const height = parseFloat(heightInput) / 100; // convert cm to m
    const weight = parseFloat(weightInput);
    
    if (height <= 0 || weight <= 0) {
        alert("올바른 값을 입력해주세요.");
        return;
    }

    const bmi = weight / (height * height);
    const roundedBMI = bmi.toFixed(1);
    
    displayBMIResult(roundedBMI);
}

function displayBMIResult(bmi) {
    const resultBox = document.getElementById('bmi-result');
    const valueEl = document.getElementById('bmi-value');
    const statusEl = document.getElementById('bmi-status');
    const marker = document.getElementById('bmi-marker');
    
    resultBox.classList.remove('hidden');
    valueEl.textContent = bmi;
    
    // Clear previous status classes
    statusEl.className = 'status-badge';
    
    let status = "";
    let position = 0; // percentage for marker
    
    // BMI Categories (Korean Standards typical)
    if (bmi < 18.5) {
        status = "저체중";
        statusEl.classList.add('bg-low');
        // map 10-18.5 to 0-20%
        position = Math.max(0, (bmi - 10) / 8.5 * 20);
    } else if (bmi >= 18.5 && bmi < 23) {
        status = "정상";
        statusEl.classList.add('bg-normal');
        // map 18.5-23 to 20-50%
        position = 20 + ((bmi - 18.5) / 4.5 * 30);
    } else if (bmi >= 23 && bmi < 25) {
        status = "과체중";
        statusEl.classList.add('bg-high');
        // map 23-25 to 50-65%
        position = 50 + ((bmi - 23) / 2 * 15);
    } else {
        status = "비만";
        statusEl.classList.add('bg-obese');
        // map 25-40 to 65-100%
        position = Math.min(100, 65 + ((bmi - 25) / 15 * 35));
    }
    
    statusEl.textContent = status;
    marker.style.left = `${position}%`;
}


// Water Tracker Logic
let waterAmount = 0;
const MAX_WATER = 2000;

function addWater() {
    waterAmount += 250;
    if (waterAmount > MAX_WATER) {
        waterAmount = MAX_WATER;
    }
    updateWaterUI();
}

function resetWater() {
    waterAmount = 0;
    updateWaterUI();
}

function updateWaterUI() {
    const textEl = document.getElementById('current-water');
    const fillEl = document.getElementById('water-fill');
    
    // Animate target numbers
    animateValue(textEl, parseInt(textEl.textContent), waterAmount, 500);
    
    const percentage = (waterAmount / MAX_WATER) * 100;
    fillEl.style.height = `${percentage}%`;
}

// Utility: Number Counter Animation
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Input Enter key listener for BMI
document.getElementById('weight').addEventListener('keyup', function(e) {
    if (e.key === 'Enter') {
        calculateBMI();
    }
});
