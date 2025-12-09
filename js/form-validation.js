document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearError);
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            // Enviar formulario
            console.log('Formulario válido');
        }
    });

    function validateField(input) {
        const field = input.target || input;
        const value = field.value.trim();
        let isValid = true;

        // Limpiar errores previos
        clearError(field);

        // Validación según tipo de campo
        if (field.hasAttribute('required') && value === '') {
            showError(field, 'Sorry, invalid format here.');
            isValid = false;
        } else if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showError(field, 'Sorry, invalid format here.');
                isValid = false;
            }
        }

        return isValid;
    }

    function showError(field, message) {
        field.classList.add('error');
        let errorElement = field.parentNode.querySelector('.error-message');

        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }

        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    function clearError(field) {
        const targetField = field.target || field;
        targetField.classList.remove('error');

        const errorElement = targetField.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }
});
