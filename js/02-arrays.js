/* Crear un script que solicite al usuario mediante un prompt el nombre de ciudades y almacenarlas en un arreglo, cuando el usuario selecciona cancelar se debe mostrar el arreglo generado, luego realizar las siguientes acciones:
Mostrar la longitud del arreglo.
Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
Añade en última posición la ciudad de París.
Escribe por pantalla el elemento que ocupa la segunda posición.
Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.*/

const pantalla = document.getElementById("pantalla");
const ciudades = [];
do {
  const ciudad = prompt("Ingrese la ciudad que desee");
  if (ciudad !== null) {
    ciudades.push(ciudad);
  }
} while (confirm("¿Desea ingresar otra ciudad?"));

let longitud = ciudades.length;
let lista = "<ul class='list-group'>";

for (let i = 0; i < ciudades.length; i++) {
  lista += "<li class='list-group-item'>" + ciudades[i] + "</li>";
}

lista += "</ul>";

pantalla.innerHTML = "<p>Longitud del arreglo: " + longitud + "</p>";
pantalla.innerHTML += "<p>Arreglo de ciudades:</p>";
pantalla.innerHTML += lista;
pantalla.innerHTML +=
  "<p>Ciudad en la primera posición: " + ciudades[0] + "</p>";
pantalla.innerHTML +=
  "<p>Ciudad en la tercera posición: " + ciudades[2] + "</p>";
pantalla.innerHTML +=
  "<p>Última posición: " + ciudades[ciudades.length - 1] + "</p>";

ciudades.push("París");
ciudades.splice(1, 1, "Barcelona");

let listaModificada = "<ul class='list-group'>";
for (let i = 0; i < ciudades.length; i++) {
  listaModificada += "<li class='list-group-item'>" + ciudades[i] + "</li>";
}
listaModificada += "</ul>";

pantalla.innerHTML += "<p>Arreglo con cambios:</p>";
pantalla.innerHTML += listaModificada;
pantalla.innerHTML +=
  "<p>Ciudad en la última posición: " + ciudades[ciudades.length - 1] + "</p>";
pantalla.innerHTML +=
  "<p>Ciudad en la segunda posición después del cambio: " +
  ciudades[1] +
  "</p>";
