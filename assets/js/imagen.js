let caja = document.querySelector('#imagen')

let noBorder = "0px none rgb(0, 0, 0)"
let redBorder = "0.3rem solid red"

function cambio() {

    let bordeActual = getComputedStyle(caja).border

    if (bordeActual == noBorder) {
        caja.style.border = redBorder

    } else {
        caja.style.border = noBorder
    }
}

caja.addEventListener('click', cambio)