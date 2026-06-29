// Escribir un script que simule el lanzamiento de dos dados. Utilizar Math.random para obtener números aleatorios entre 1 y 6 para cada uno de los lanzamientos. Sumar el resultado y registrar en un array la cantidad de apariciones de cada suma, repitiendo esta operación 50 veces.

const resultados = Array(13).fill(0); // índices 0 a 12, usaremos 2 a 12
for (let i = 0; i < 50; i++) {
  // usamos Math.floor para redondear hacia abajo y Math.random para obtener un número aleatorio entre 0 y 1,
  // luego multiplicamos por 6 y sumamos 1 para obtener un número entre 1 y 6.
  const dado1 = Math.floor(Math.random() * 6) + 1;
  const dado2 = Math.floor(Math.random() * 6) + 1;
  const suma = dado1 + dado2;
  resultados[suma]++;
}
console.log("Apariciones por suma (2-12):", resultados.slice(2));
