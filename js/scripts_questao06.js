
//PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario-pessoa')
const divResultado = document.querySelector('#div-dados')

//CAPTURANDO O EVENTO SUBMIT DO FORMULARIO
formDados.addEventListener('submit', (evt)=>{
    evt.preventDefault()

    const objFormDados = new FormData(formDados)

    let Nome = parseFloat(objFormDados.get('Nome'))
    let Peso = parseFloat(objFormDados.get('Peso'))
    let Altura = parseFloat(objFormDados.get('Altura'))

    let IMC = Peso / Altura * 2

    if(lado1 == lado2 && lado1 == lado3 && lado2 == lado3){
       Tipo = "O triângulo é equilátero"
    }else if(lado1 == lado2 || lado1 == lado3 || lado2 == lado3){
       Tipo = "O triângulo é isóscele"
    }else{
       Tipo = "O triângulo é escaleno"
    }




  divResultado.innerHTML =`O formato do triangulo é${Tipo}`

formDados.reset()

})
