function calcularEntrada() {
  const edad = parseInt(document.getElementById("edad").value);
  let mensaje = "";

  if (edad > 1 && edad < 4) {
    mensaje = "Entrada gratis";
  } else if (edad >= 4 && edad <= 8) {
    mensaje = "Costo: $2";
  } else if (edad >= 9 && edad <= 16) {
    mensaje = "Costo: $5";
  } else if (edad >= 17 && edad <= 35) {
    mensaje = "Costo: $7";
  } else if (edad > 35) {
    mensaje = "Costo: $10";
  } else {
    mensaje = "Edad no válida. Por favor ingresa un número mayor a 1.";
  }

  document.getElementById("resultado1").textContent = mensaje;
}
