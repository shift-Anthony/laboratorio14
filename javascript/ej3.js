function verificar(num){
    alert(`Numero:${num} Redondeo hacia abajo: ${Math.floor(num)}
    \nNumero:${num} Redondeo hacia arriba: ${Math.ceil(num)}
    \nNumero:${num} Redondeo normal: ${Math.round(num)}`)
}
const numDecimal = prompt("Ingrese el numero decimal")
verificar(numDecimal);