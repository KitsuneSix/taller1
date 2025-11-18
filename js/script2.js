function determinarCategoria() {
  const codigo = document.getElementById("codigo").value;
  let pares = 0;

  // Validación: debe ser un número de 3 dígitos
  if (!/^\d{3}$/.test(codigo)) {
    document.getElementById("resultado2").textContent = "Por favor ingresa un código válido de 3 dígitos.";
    return;
  }

  // Contar dígitos pares
  for (let i = 0; i < codigo.length; i++) {
    if (parseInt(codigo[i]) % 2 === 0) {
      pares++;
    }
  }

  // Determinar categoría
  let categoria = "";
  if (pares === 3) categoria = "Director General";
  else if (pares === 2) categoria = "Directivo";
  else if (pares === 1) categoria = "Staff";
  else categoria = "Seguridad";

  document.getElementById("resultado2").textContent = `Categoría: ${categoria}`;
}
