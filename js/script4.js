function determinarClima() {
  const temp = parseFloat(document.getElementById("temp").value);
  const humedad = parseFloat(document.getElementById("humedad").value);
  let mensaje = "";

  if (isNaN(temp) || isNaN(humedad)) {
    document.getElementById("resultado4").textContent = "Por favor ingresa valores numéricos válidos.";
    return;
  }

  if (temp < 10) {
    mensaje = "Clima frío";
  } else if (temp >= 10 && temp <= 25 && humedad < 60) {
    mensaje = "Clima templado y seco";
  } else if (temp >= 10 && temp <= 25 && humedad >= 60) {
    mensaje = "Clima templado y húmedo";
  } else if (temp >= 26 && temp <= 35) {
    mensaje = "Clima cálido";
  } else if (temp > 35) {
    mensaje = "Clima caluroso extremo, mantente hidratado";
  } else {
    mensaje = "Valores fuera de rango, verifica los datos";
  }

  document.getElementById("resultado4").textContent = mensaje;
}
