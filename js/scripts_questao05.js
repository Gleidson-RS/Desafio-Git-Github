
//PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario-pessoa')
const divResultado = document.querySelector('#div-dados')

//CAPTURANDO O EVENTO SUBMIT DO FORMULARIO
formDados.addEventListener('submit', (evt)=>{
    evt.preventDefault()

    const objFormDados = new FormData(formDados)

    let lado1 = parseFloat(objFormDados.get('lado1'))
    let lado2 = parseFloat(objFormDados.get('lado2'))
    let lado3 = parseFloat(objFormDados.get('lado3'))



    if(lado1 == lado2 && lado1 == lado3 && lado2 == lado3){
      let situação = "O triângulo é equilátero"
    }if(lado1 != lado2 && lado1 != lado3 && lado2 != lado3){
      let situação = "O triângulo é isóscele"
    }else{
      let situação = "O triângulo é escaleno"
    }

  divResultado.innerHTML =`O formato do triangulo é${situação}`


})
