document.addEventListener('DOMContentLoaded', () => {
    const tbody = document.getElementById('cuerpo-consultas');

    function obtenerConsultas() {
        return JSON.parse(localStorage.getItem('consultasDavanteDent')) || [];
    }

    function guardarConsultas(consultas) {
        localStorage.setItem('consultasDavanteDent', JSON.stringify(consultas));
    }

    function ordenarConsultas(consultas) {
        consultas.sort((a, b) => {
            const [hA, mA] = a.hora.split(':').map(Number);
            const [hB, mB] = b.hora.split(':').map(Number);

            const fechaA = new Date(2025, a.mes - 1, a.dia, hA, mA);
            const fechaB = new Date(2025, b.mes - 1, b.dia, hB, mB);

            return fechaA - fechaB;
        });
    }

    function pintarTabla() {
        let consultas = obtenerConsultas();
        ordenarConsultas(consultas);
        tbody.innerHTML = '';

        consultas.forEach((consulta, index) => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td>${consulta.nombre}</td>
                <td>${consulta.DNI}</td>
                <td>${consulta.email}</td>
                <td>${consulta.telefono}</td>
                <td>${consulta.dia}</td>
                <td>${consulta.mes}</td>
                <td>${consulta.hora}</td>
                <td>${consulta.mensaje}</td>
                <td>
                    <button class="btn-editar" data-index="${index}">Editar</button>
                    <button class="btn-borrar" data-index="${index}">Borrar</button>
                </td>
            `;

            tbody.appendChild(tr);
        });
    }

    tbody.addEventListener('click', (e) => {
        const btn = e.target;
        const index = btn.dataset.index;
        if (index === undefined) return;

        let consultas = obtenerConsultas();
        ordenarConsultas(consultas);

        if (btn.classList.contains('btn-borrar')) {
            if (!confirm('¿Seguro que quieres borrar esta consulta?')) return;
            consultas.splice(index, 1);
            guardarConsultas(consultas);
            pintarTabla();
        }

        if (btn.classList.contains('btn-editar')) {
            const c = consultas[index];

            const nuevoNombre   = prompt('Nombre:',   c.nombre);
            if (nuevoNombre === null) return;
            const nuevoDNI      = prompt('DNI:',      c.DNI)      ?? c.DNI;
            const nuevoEmail    = prompt('Email:',    c.email)    ?? c.email;
            const nuevoTelefono = prompt('Teléfono:', c.telefono) ?? c.telefono;
            const nuevoDia      = prompt('Día:',      c.dia)      ?? c.dia;
            const nuevoMes      = prompt('Mes (número):', c.mes)  ?? c.mes;
            const nuevaHora     = prompt('Hora (HH:MM):', c.hora) ?? c.hora;
            const nuevoMensaje  = prompt('Mensaje:',  c.mensaje)  ?? c.mensaje;

            consultas[index] = {
                nombre:   nuevoNombre.trim(),
                DNI:      nuevoDNI.trim(),
                email:    nuevoEmail.trim(),
                telefono: nuevoTelefono.trim(),
                dia:      nuevoDia,
                mes:      nuevoMes,
                hora:     nuevaHora,
                mensaje:  nuevoMensaje.trim()
            };

            guardarConsultas(consultas);
            pintarTabla();
        }
    });

    pintarTabla();
});