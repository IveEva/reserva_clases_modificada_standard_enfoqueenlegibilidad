function updateClock() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    
    // Formato en castellano
    document.getElementById('live-clock').textContent = now.toLocaleDateString('es-ES', options);
}

// Actualizar cada segundo
setInterval(updateClock, 1000);
updateClock();

// Manejo del formulario
document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Reserva enviada con éxito!');
});