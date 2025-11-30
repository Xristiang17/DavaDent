document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('guardar-consultas');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const consulta = {
            nombre:   document.getElementById('nombre').value.trim(),
            DNI:      document.getElementById('DNI').value.trim(),
            email:    document.getElementById('email').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            dia:      document.getElementById('dia').value,
            mes:      document.getElementById('mes').value,
            hora:     document.getElementById('hora').value,
            mensaje:  document.getElementById('comentarios').value.trim()
        };

        let consultas = JSON.parse(localStorage.getItem('consultasDavanteDent')) || [];
            consultas.push(consulta);
        localStorage.setItem('consultasDavanteDent', JSON.stringify(consultas));

        alert('Consulta guardada correctamente');
    form.reset();});
});