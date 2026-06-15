
//PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario-pessoa')
const divResultado = document.querySelector('#div-dados')

//CAPTURANDO O EVENTO SUBMIT DO FORMULARIO
formDados.addEventListener('submit', (evt)=>{
    evt.preventDefault()

    const objFormDados = new FormData(formDados)

    let n1 = parseFloat(objFormDados.get('num1'))
    let n2 = parseFloat(objFormDados.get('num2'))
    let n3 = parseFloat(objFormDados.get('num3'))

     lado1 == lado2 && lado1 == lado3 && lado2 == lado3

     lado1 != lado2 && lado1 != lado3 && lado2 != lado3


  divResultado.innerHTML =`A media do aluno ${aluno} é ${media.toFixed(2).replace('.',',')} <br> ${situação}`


})
