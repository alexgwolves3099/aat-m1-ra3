// 1. Referencias a los elementos del DOM
const formulario = document.getElementById('formularioEmpleado');
const tablaCuerpo = document.getElementById('tablaCuerpo');
const btnEliminarPrimero = document.getElementById('btnEliminarPrimero');
const btnEliminarUltimo = document.getElementById('btnEliminarUltimo');

// 2. Función para agregar empleado
formulario.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Se obtienen los valores de los inputs
    const nombre = document.getElementById('nombre').value;
    const fecha = document.getElementById('fecha').value;
    const puesto = document.getElementById('puesto').value;
    const salario = document.getElementById('salario').value;

    // Crea la nueva fila (tr)
    const nuevaFila = document.createElement('tr');

    // Inserta las celdas (td) con el contenido
    nuevaFila.innerHTML = `
        <td>${nombre}</td>
        <td>${fecha}</td>
        <td>${puesto}</td>
        <td>Q. ${parseFloat(salario).toFixed(2)}</td>
    `;

    // Agregar la fila al cuerpo de la tabla
    tablaCuerpo.appendChild(nuevaFila);

    // Limpiar el formulario para el siguiente empleado
    formulario.reset();
});

// 3. Función para eliminar el primer empleado
btnEliminarPrimero.addEventListener('click', () => {
    if (tablaCuerpo.firstElementChild) {
        tablaCuerpo.removeChild(tablaCuerpo.firstElementChild);
    } else {
        alert("La tabla está vacía");
    }
});

// 4. Función para eliminar el último empleado
btnEliminarUltimo.addEventListener('click', () => {
    if (tablaCuerpo.lastElementChild) {
        tablaCuerpo.removeChild(tablaCuerpo.lastElementChild);
    } else {
        alert("La tabla está vacía");
    }
});