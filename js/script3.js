function calcularPendiente() {
  const x1 = parseFloat(document.getElementById("x1").value);
  const y1 = parseFloat(document.getElementById("y1").value);
  const x2 = parseFloat(document.getElementById("x2").value);
  const y2 = parseFloat(document.getElementById("y2").value);

  if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
    document.getElementById("resultado3").textContent = "Por favor ingresa valores numéricos válidos.";
    return;
  }

  if (x2 === x1) {
    document.getElementById("resultado3").textContent = "Pendiente indefinida (división por cero).";
    return;
  }

  const m = (y2 - y1) / (x2 - x1);
  document.getElementById("resultado3").textContent = `Pendiente: ${m.toFixed(2)}`;
}
