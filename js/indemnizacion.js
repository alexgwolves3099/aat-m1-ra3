document.getElementById('btnCalcularIndemnizacion').addEventListener('click', () => {
    // 1. Captura de valores
    const sueldoBase = parseFloat(document.getElementById('sueldoBase').value) || 0;
    const anios = parseFloat(document.getElementById('aniosTrabajados').value) || 0;
    const meses = parseFloat(document.getElementById('mesesTrabajados').value) || 0;
    const salarioPendiente = parseFloat(document.getElementById('salarioPendiente').value) || 0;
    const deudas = parseFloat(document.getElementById('deudasPendientes').value) || 0;

    // 2. Fórmulas Lógicas
    // Bono 14 Proporcional: (Sueldo / 12) * meses
    const bono14 = (sueldoBase / 12) * meses;

    // Aguinaldo Proporcional: (Sueldo / 12) * meses
    const aguinaldo = (sueldoBase / 12) * meses;

    // Indemnización Base: Sueldo base * años trabajados
    const indemnizacionBase = sueldoBase * anios;

    // CÁLCULO FINAL:
    // (Sueldo base * Años trabajados) + Bono 14 proporcional + Aguinaldo proporcional +  Salario pendiente - deudas
    const totalIndemnizacion = indemnizacionBase + bono14 + aguinaldo + salarioPendiente - deudas;

    // 3. Mostrar resultados en pantalla
    document.getElementById('resBono14').innerText = `Q. ${bono14.toFixed(2)}`;
    document.getElementById('resAguinaldo').innerText = `Q. ${aguinaldo.toFixed(2)}`;
    document.getElementById('resTotalIndemnizacion').innerText = `Q. ${totalIndemnizacion.toFixed(2)}`;
});