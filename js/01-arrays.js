//1- Crear un array llamado meses y que almacene el nombre de los doce meses del año. Mostrar por pantalla en forma de lista los doce nombres del arreglo.

const meses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const pantalla = document.getElementById("pantalla");
pantalla.textContent = "MESES DEL AÑO:";
let lista = "<ul class='list-group'>";

for (let i = 0; i < meses.length; i++) {
  lista += "<li class='list-group-item'>" + meses[i] + "</li>";
}
lista += "</ul>";
console.log(lista);
pantalla.innerHTML += lista;
