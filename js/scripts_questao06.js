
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

    let IMC = Peso / Altura * Altura
    let situação = ""

    if(IMC <20){
      situação = "Abaixo do peso"
    }else if(IMC >=20 && IMC <= 25){
      situação = "Normal"
    }else if(IMC >25 && IMC <= 30){
      situação = "Excesso de peso"
    }else if(IMC >30 && IMC <=35){
      situação = "Obesidade"
    }else{
      situação = "Obesidade mórbida"
    }




  divResultado.innerHTML =`Seu IMC è: ${situação}`

formDados.reset()

})
