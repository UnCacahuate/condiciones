let sticker01 = document.querySelector('#sticker01')
let sticker02 = document.querySelector('#sticker02')
let sticker03 = document.querySelector('#sticker03')
let boton = document.querySelector('#boton')
let textofinal = document.querySelector('#textofinal')

let msj01 = "Rellena los 3 campos"
let msj02 = "No puedes llevar mas de 10 stickers"
let msj03 = "Perfecto, llevas un total de"

function verificar() {

    let valor01 = sticker01.value
    let valor02 = sticker02.value
    let valor03 = sticker03.value
    let valortotal = Number(valor01) + Number(valor02) + Number(valor03)

    if (valor01 == "" || valor02 == "" || valor03 == "") {
        textofinal.style.color = "red"
        textofinal.innerHTML = msj01
    } else if (valortotal > 10) {
        textofinal.style.color = "red"
        textofinal.innerHTML = msj02
    } else {
        textofinal.style.color = "green"
        textofinal.innerHTML = "¡Perfecto!, llevas " + valortotal + " stickers"
    }

    console.log(valortotal)
}

boton.addEventListener('click', verificar)