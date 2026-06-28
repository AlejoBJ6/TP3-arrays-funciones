// Solicitar al usuario el valor de los lados de un rectángulo y crear una función para calcular su perímetro.
// Fórmula:
// p = 2 * (a + b)

function calcularPerimetro(a, b) {
  return 2 * (a + b);
}

const ladoA = parseFloat(prompt("Ingrese el valor del lado A del rectángulo:"));
const ladoB = parseFloat(prompt("Ingrese el valor del lado B del rectángulo:"));

if (!isNaN(ladoA) && !isNaN(ladoB)) {
  const perimetro = calcularPerimetro(ladoA, ladoB);
  console.log("El perímetro del rectángulo es: " + perimetro);
} else {
  console.log(
    "Entrada inválida. Por favor ingresa valores numéricos para los lados.",
  );
}
