document.addEventListener('DOMContentLoaded', function () {
    const btnAgregar = document.getElementById('btnAgregar');
    const form = document.getElementById('registroForm');
    const tbody = document.querySelector('#tablaRegistros tbody');

    function insertarFila() {
        const nombre = document.getElementById('nombre').value.trim();
        const cedula = document.getElementById('cedula').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const direccion = document.getElementById('direccion').value.trim();

        if (!nombre || !cedula || !correo || !direccion) {
            alert('Completa todos los campos.');
            return;
        }

        const fila = document.createElement('tr');
        fila.innerHTML = `
      <td>${nombre}</td>
      <td>${cedula}</td>
      <td>${correo}</td>
      <td>${direccion}</td>
      <td><button class="btn btn-sm btn-danger btnEliminar"> <i class="bi bi-trash3-fill"></i> Eliminar</button></td>
    `;
        tbody.appendChild(fila);

        fila.querySelector('.btnEliminar').addEventListener('click', function () {
            fila.remove();
        });

        form.reset();
        document.getElementById('nombre').focus();
    }


    btnAgregar.addEventListener('click', function () {
        insertarFila();
    });


    form.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            insertarFila();
        }
    });
});