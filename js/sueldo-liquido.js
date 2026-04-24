document.getElementById('btnCalcular').addEventListener('click', () => {
    // 1. Captura de datos
    const salario = parseFloat(document.getElementById('salario').value) || 0;
    const bonificacion = parseFloat(document.getElementById('bonificacion').value) || 0;
    const comisiones = parseFloat(document.getElementById('comisiones').value) || 0;
    const ahorro = parseFloat(document.getElementById('ahorro').value) || 0;
    const prestamos = parseFloat(document.getElementById('prestamos').value) || 0;

    // 2. Cálculos
    const totalGanado = salario + bonificacion + comisiones;
    const cuotaIgss = salario * 0.0483;
    const totalDescuentos = ahorro + prestamos + cuotaIgss;
    const sueldoLiquido = totalGanado - totalDescuentos;

    // 3. Mostrar resultados
    // Actualizamos el input del IGSS para que el usuario vea cuánto se le restó
    document.getElementById('resIgssInput').value = `Q. ${cuotaIgss.toFixed(2)}`;
    
    // Actualizamos los textos de resumen
    document.getElementById('resTotalGanado').innerText = `Q. ${totalGanado.toFixed(2)}`;
    document.getElementById('resTotalDescuentos').innerText = `Q. ${totalDescuentos.toFixed(2)}`;
    
    // El resultado final llamativo
    document.getElementById('resSueldoLiquido').innerText = `Q. ${sueldoLiquido.toFixed(2)}`;
});