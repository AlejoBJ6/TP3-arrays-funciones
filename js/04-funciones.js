//Escribir el código de una función que reciba como parámetro un número entero y devuelva una cadena de texto indicando si el número es par o impar. Mostrar por pantalla el resultado devuelto por la función.

function parOImpar(numero) {
  if (numero % 2 === 0) {
    return "par";
  } else {
    return "impar";
  }
}
console.log(5);
console.log(parOImpar(5)); // "impar"
console.log(8);
console.log(parOImpar(8)); // "par"
