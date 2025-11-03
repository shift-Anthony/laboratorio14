function mostrar(num){
    alert(`${num} al cuadrado: ${Math.pow(num,2)}
    \n${num} al cubo: ${Math.pow(num,3)}
    \nRaiz cuadrada de ${num}: ${Math.sqrt(num)} `)
}
const numero = prompt("Ingrese el numero");
mostrar(numero);