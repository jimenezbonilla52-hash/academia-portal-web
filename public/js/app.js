document.addEventListener('DOMContentLoaded', function() {
    // 1. Elementos del DOM del formulario multi-paso
    const form = document.getElementById('multi-step-form');
    const stepContents = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step-item');
    const nextButtons = document.querySelectorAll('.next-btn');
    const prevButtons = document.querySelectorAll('.prev-btn');

    let currentStep = 0; // Inicializamos en el paso 0

    // Función para mostrar el paso actual y actualizar la barra de progreso
    function showStep(stepIndex) {
        // Ocultar todos y mostrar solo el paso activo
        stepContents.forEach(content => {
            content.classList.remove('active');
        });
        stepContents[stepIndex].classList.add('active');

        // Actualizar la barra de progreso
        updateProgressBar(stepIndex);
    }

    // Función para actualizar los indicadores de la barra de progreso (círculos)
    function updateProgressBar(stepIndex) {
        stepIndicators.forEach((indicator, index) => {
            indicator.classList.remove('active', 'completed');

            if (index === stepIndex) {
                indicator.classList.add('active'); // Paso actual (naranja)
            } else if (index < stepIndex) {
                indicator.classList.add('completed'); // Pasos anteriores (azul primario)
            }
        });
    }

    // Función de validación básica para campos requeridos
    function validateStep(stepIndex) {
        const currentStepContent = stepContents[stepIndex];
        // Seleccionamos todos los campos que tienen el atributo 'required'
        const requiredInputs = currentStepContent.querySelectorAll('[required]');
        let isValid = true;
        
        requiredInputs.forEach(input => {
            // Verificamos si el campo está vacío
            if (!input.value.trim()) {
                input.style.border = '2px solid #F44336'; // Marcar error visualmente
                isValid = false;
            } else {
                input.style.border = '1px solid #ccc'; // Volver a normal
            }
        });
        return isValid;
    }

    // 2. Lógica de Navegación

    // Event Listeners para los botones "Siguiente"
    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Solo avanza si el paso actual es válido
            if (validateStep(currentStep)) {
                if (currentStep < stepContents.length - 1) {
                    currentStep++;
                    showStep(currentStep);
                }
            } else {
                // Mensaje de error si hay campos obligatorios vacíos
                alert('¡Atención! Por favor, completa todos los campos obligatorios (*).');
            }
        });
    });

    // Event Listeners para los botones "Atrás"
    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                showStep(currentStep);
            }
        });
    });

    // Event Listener para el envío final del formulario (Paso 3)
    form.addEventListener('submit', (e) => {
        e.preventDefault();
            
    });
    
    // Inicializar el formulario en el primer paso al cargar la página
    showStep(currentStep);
});