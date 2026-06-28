// definir una función que muestre información sobre una cadena de texto que se le pasa como argumento. A partir de esa cadena, la función debe determinar si está formada solamente por mayúsculas, solamente por minúsculas o por una mezcla de ambas.

function analizarCadena(cadena){
  if(cadena === cadena.toUpperCase()){
    return "la cadena está formada solamente por mayúsculas";
  } else if (cadena === cadena.toLowerCase()){
    return "la cadena está formada solamente por minúsculas";
  } else {
    return "la cadena está formada por una mezcla de mayúsculas y minúsculas";
  }
}

const entrada = prompt("Ingrese una cadena de texto:");
const resultado = analizarCadena(entrada);
console.log(resultado);