// Función para crear perillas interactivas
function setupKnob(knobId, valueId) {
    const knob = document.getElementById(knobId);
    const knobLine = knob.querySelector('.knob-line');
    const valueDisplay = document.getElementById(valueId);
    
    let isDragging = false;
    let currentAngle = 45;
    
    knobLine.style.transform = `translateY(-50%) rotate(${currentAngle}deg)`;
    
    knob.addEventListener('mousedown', function(e) {
        isDragging = true;
        const rect = this.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180 / Math.PI;
        currentAngle = angle - 45;
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        
        const rect = knob.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        let angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180 / Math.PI;
        
        angle = angle - currentAngle;
        if (angle < 0) angle += 360;
        if (angle > 360) angle -= 360;
        
        let limitedAngle = Math.max(45, Math.min(angle, 315));
        
        knobLine.style.transform = `translateY(-50%) rotate(${limitedAngle}deg)`;
        
        const percent = Math.round(((limitedAngle - 45) / 270) * 100);
        valueDisplay.textContent = `${percent}%`;
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
    });
    
    knob.addEventListener('dragstart', function(e) {
        e.preventDefault();
    });
}

// Configurar las perillas principales
setupKnob('sample-knob', 'sample-value');
setupKnob('in-knob', 'in-value');
setupKnob('out-knob', 'out-value');
setupKnob('volume-knob', 'volume-value');

// Configurar las perillas alternativas
setupKnob('alt-sample-knob', 'alt-sample-value');
setupKnob('alt-in-knob', 'alt-in-value');
setupKnob('alt-out-knob', 'alt-out-value');
setupKnob('alt-volume-knob', 'alt-volume-value');

// Control de valores con flechas
let tempoValue = 96;
let patternValue = 1;
let barValue = 1;
let beatValue = 1;

function updateTempo(value) {
    tempoValue = Math.max(0, Math.min(1000, value));
    document.getElementById('tempo-value').textContent = tempoValue;
    document.getElementById('alt-tempo-value').textContent = tempoValue;
}

function updatePattern(value) {
    patternValue = Math.max(1, Math.min(99, value));
    const formattedValue = patternValue.toString().padStart(2, '0');
    document.getElementById('pattern-value').textContent = formattedValue;
    document.getElementById('alt-pattern-value').textContent = formattedValue;
}

function updateBarBeat() {
    const formattedValue = `${barValue}.${beatValue}`;
    document.getElementById('barbeat-value').textContent = formattedValue;
    document.getElementById('alt-barbeat-value').textContent = formattedValue;
}

// Configurar eventos para controles principales
document.getElementById('tempo-up').addEventListener('click', () => updateTempo(tempoValue + 1));
document.getElementById('tempo-down').addEventListener('click', () => updateTempo(tempoValue - 1));
document.getElementById('pattern-up').addEventListener('click', () => updatePattern(patternValue + 1));
document.getElementById('pattern-down').addEventListener('click', () => updatePattern(patternValue - 1));

document.getElementById('barbeat-up').addEventListener('click', () => {
    if (beatValue < 4) {
        beatValue++;
    } else if (barValue < 4) {
        barValue++;
        beatValue = 1;
    } else {
        barValue = 1;
        beatValue = 1;
    }
    updateBarBeat();
});

document.getElementById('barbeat-down').addEventListener('click', () => {
    if (beatValue > 1) {
        beatValue--;
    } else if (barValue > 1) {
        barValue--;
        beatValue = 4;
    } else {
        barValue = 4;
        beatValue = 4;
    }
    updateBarBeat();
});

// Configurar eventos para controles alternativos
document.getElementById('alt-tempo-up').addEventListener('click', () => updateTempo(tempoValue + 1));
document.getElementById('alt-tempo-down').addEventListener('click', () => updateTempo(tempoValue - 1));
document.getElementById('alt-pattern-up').addEventListener('click', () => updatePattern(patternValue + 1));
document.getElementById('alt-pattern-down').addEventListener('click', () => updatePattern(patternValue - 1));

document.getElementById('alt-barbeat-up').addEventListener('click', () => {
    if (beatValue < 4) {
        beatValue++;
    } else if (barValue < 4) {
        barValue++;
        beatValue = 1;
    } else {
        barValue = 1;
        beatValue = 1;
    }
    updateBarBeat();
});

document.getElementById('alt-barbeat-down').addEventListener('click', () => {
    if (beatValue > 1) {
        beatValue--;
    } else if (barValue > 1) {
        barValue--;
        beatValue = 4;
    } else {
        barValue = 4;
        beatValue = 4;
    }
    updateBarBeat();
});

// Script para hacer interactivos los botones de steps
document.querySelectorAll('.step-button').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.id.includes('mode-toggle')) {
            this.classList.toggle('active');
        }
    });
});

// Toggle entre vistas de controles
let altViewActive = false;
const toggleBtn = document.getElementById('mode-toggle');
const toggleBtnAlt = document.getElementById('mode-toggle-alt');
const mainControls = document.getElementById('main-controls');
const altControls = document.getElementById('alt-controls');

function toggleView() {
    if (altViewActive) {
        // Volver a vista principal
        mainControls.classList.remove('hidden');
        altControls.classList.remove('visible');
        toggleBtn.classList.remove('active');
    } else {
        // Cambiar a vista alternativa
        mainControls.classList.add('hidden');
        altControls.classList.add('visible');
        toggleBtn.classList.add('active');
        toggleBtnAlt.classList.add('active');
    }
    
    altViewActive = !altViewActive;
}

toggleBtn.addEventListener('click', toggleView);
toggleBtnAlt.addEventListener('click', toggleView);

// Ajustar el tamaño del botón toggle para que sea consistente
function adjustToggleButtonSize() {
    const toggleButtons = document.querySelectorAll('.toggle-button');
    const otherButtons = document.querySelectorAll('.step-button:not(.toggle-button)');
    
    if (otherButtons.length > 0) {
        const buttonHeight = otherButtons[0].offsetHeight;
        toggleButtons.forEach(btn => {
            btn.style.height = `${buttonHeight}px`;
        });
    }
}

// Ajustar el tamaño al cargar y al redimensionar
window.addEventListener('load', adjustToggleButtonSize);
window.addEventListener('resize', adjustToggleButtonSize);