let opcion01 = document.querySelector('#seleccion01')
let opcion02 = document.querySelector('#seleccion02')
let opcion03 = document.querySelector('#seleccion03')
let boton02 = document.querySelector('#boton02')
let parrafo = document.querySelector('#parrafo')

function password() {

    let pass = opcion01.value + opcion02.value + opcion03.value

    if (pass == "911") {
        parrafo.style.color = "green"
        parrafo.innerHTML = "Password 1 correcto"
    } else if (pass == "714") {
        parrafo.style.color = "green"
        parrafo.innerHTML = "Password 2 correcto"
    } else {
       parrafo.style.color = "red"
       parrafo.innerHTML = "Incorrecto, introduce otra combinación" 
    }
    console.log(pass)
}

boton02.addEventListener('click', password)