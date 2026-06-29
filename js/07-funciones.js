//Escribir un script que muestre la tabla de multiplicar de un número ingresado por pantalla. La creación de la tabla debe realizarse con una función y mostrar únicamente los resultados del 1 al 10 del número elegido por el usuario

function mostrarTabla(numero) {
  const contenedor = document.getElementById("pantalla");
  let html = "<table class='table'><tbody>";
  for (let i = 1; i <= 10; i++) {
    html += `<tr><td>${numero} x ${i}</td><td>=</td><td>${numero * i}</td></tr>`;
  }
  html += "</tbody></table>";
  contenedor.innerHTML = html;
}
const numero = parseInt(prompt("Ingrese un número para ver la tabla:"));
if (!isNaN(numero)) {
  mostrarTabla(numero);
} else {
  console.log("Número inválido.");
}
