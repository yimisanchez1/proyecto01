// Validación del formulario
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar teléfono
            const telefono = document.getElementById('telefono').value;
            const email = document.getElementById('email').value;
            
            // Validar formato de teléfono
            if (!/^[0-9]{9}$/.test(telefono)) {
                alert('Por favor ingresa un número de teléfono válido de 9 dígitos.');
                return;
            }
            
            // Validar formato de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor ingresa un correo electrónico válido.');
                return;
            }
            
            // Si todo está bien, mostrar mensaje
            alert('¡Formulario enviado con éxito!\n\nNombre: ' + document.getElementById('nombre').value +
                  '\nEmail: ' + email +
                  '\nTeléfono: ' + telefono +
                  '\nMotivo: ' + document.getElementById('motivo').value);
            
            // Opcional: resetear el formulario después de enviar
            // form.reset();
        });
    }
    
    // Efecto hover en filas de tabla
    const tableRows = document.querySelectorAll('.tabla tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e3f2fd';
        });
        
        row.addEventListener('mouseleave', function() {
            if (this.classList.contains('destacado')) {
                this.style.backgroundColor = '#e8f4fc';
            } else if (this.classList.contains('receso')) {
                this.style.backgroundColor = '#fff8e1';
            } else {
                this.style.backgroundColor = '';
            }
        });
    });
});