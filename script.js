// 1. Inicialización de variables
let randomNumber = Math.floor(Math.random() * 100) + 1;
let guessCount = 1;
let resetButton;

// Referencias al DOM (elementos de la página)
const guessField = document.querySelector('.guessField');
const guessSubmit = document.querySelector('.guessSubmit');
const guesses = document.querySelector('.guesses');
const lastResult = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const resetContainer = document.getElementById('reset-container');

// Enfocar el cursor en el input al cargar
guessField.focus();

// 2. Función principal: Verificar el intento
function checkGuess() {
    // Convertir el valor a número
    let userGuess = Number(guessField.value);

    // Validación simple para asegurar que hay un número
    if (guessField.value === '') return;

    // Primer turno: mostrar etiqueta de "Intentos anteriores"
    if (guessCount === 1) {
        guesses.textContent = 'Intentos anteriores: ';
    }

    // Agregar el número actual a la lista visual
    guesses.textContent += userGuess + ' ';

    // Lógica del juego
    if (userGuess === randomNumber) {
        // CASO: GANÓ
        lastResult.textContent = '¡Felicidades! ¡Lo adivinaste!';
        lastResult.className = 'lastResult success'; // Estilo verde
        lowOrHi.textContent = '';
        setGameOver();
    } else if (guessCount === 10) {
        // CASO: PERDIÓ (Fin de turnos)
        lastResult.textContent = '¡¡¡Fin del juego!!!';
        lastResult.className = 'lastResult error'; // Estilo rojo
        lowOrHi.textContent = 'El número era: ' + randomNumber;
        setGameOver();
    } else {
        // CASO: EQUIVOCADO (Sigue jugando)
        lastResult.textContent = '¡Incorrecto!';
        lastResult.className = 'lastResult error';
        
        // Pista: Alto o Bajo
        if (userGuess < randomNumber) {
            lowOrHi.textContent = 'El número es más ALTO 🔼';
        } else if (userGuess > randomNumber) {
            lowOrHi.textContent = 'El número es más BAJO 🔽';
        }
    }

    // Preparar siguiente turno
    guessCount++;
    guessField.value = '';
    guessField.focus();
}

// Event Listener para el botón de enviar
guessSubmit.addEventListener('click', checkGuess);

// Event Listener para tecla "Enter" (mejora de UX)
guessField.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

// 3. Función: Fin del juego
function setGameOver() {
    // Deshabilitar input y botón
    guessField.disabled = true;
    guessSubmit.disabled = true;

    // Crear botón de reinicio
    resetButton = document.createElement('button');
    resetButton.textContent = 'Iniciar nuevo juego';
    resetButton.classList.add('resetButton');
    resetContainer.appendChild(resetButton);
    
    // Escuchar click en reiniciar
    resetButton.addEventListener('click', resetGame);
}

// 4. Función: Reiniciar todo
function resetGame() {
    guessCount = 1;

    // Limpiar textos informativos
    const resetParas = document.querySelectorAll('.resultParas p');
    for (const resetPara of resetParas) {
        resetPara.textContent = '';
        resetPara.className = ''; // Quitar colores
    }

    // Eliminar botón de reinicio
    resetButton.parentNode.removeChild(resetButton);

    // Habilitar controles nuevamente
    guessField.disabled = false;
    guessSubmit.disabled = false;
    guessField.value = '';
    guessField.focus();

    // Generar nuevo número aleatorio
    randomNumber = Math.floor(Math.random() * 100) + 1;
}