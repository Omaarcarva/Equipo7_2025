// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('date');
    const formatSelector = document.getElementById('formatSelector');
    
    let timeFormat = '24';
    
    formatSelector.addEventListener('change', function() {
        timeFormat = this.value;
        updateTime();
    });
    
    function updateTime() {
        const now = new Date();
        
        // Obtener la hora
        let hours = now.getHours();
        let minutes = now.getMinutes().toString().padStart(2, '0');
        let seconds = now.getSeconds().toString().padStart(2, '0');
        let ampm = '';
        
        if (timeFormat === '12') {
            ampm = hours >= 12 ? ' PM' : ' AM';
            hours = hours % 12 || 12;
            hours = hours.toString().padStart(2, '0');
            clockElement.textContent = `${hours}:${minutes}:${seconds}${ampm}`;
        } else {
            hours = hours.toString().padStart(2, '0');
            clockElement.textContent = `${hours}:${minutes}:${seconds}`;
        }
        
        // Obtener la fecha
        const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
        
        const dayName = days[now.getDay()];
        const day = now.getDate();
        const monthName = months[now.getMonth()];
        const year = now.getFullYear();
        
        dateElement.textContent = `${dayName}, ${day} de ${monthName} de ${year}`;
    }
    
    // Actualizar la hora cada segundo
    setInterval(updateTime, 1000);
    
    // Inicializar
    updateTime();
});