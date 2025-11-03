function numeroAleatorio(min, max){
    alert(`Numero aleatorio entre ${min} y ${max} es ${Math.floor((Math.random()*(max-min+1)))+min}`)
}

numeroAleatorio(2,9)