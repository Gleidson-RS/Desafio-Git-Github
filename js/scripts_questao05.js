
//PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario-pessoa')
const divResultado = document.querySelector('#div-dados')

//CAPTURANDO O EVENTO SUBMIT DO FORMULARIO
formDados.addEventListener('submit', (evt)=>{
    evt.preventDefault()

    const objFormDados = new FormData(formDados)

    let n1 = parseFloat(objFormDados.get('nome'))
    let n2 = parseFloat(objFormDados.get('num2'))
    let n3 = parseFloat(objFormDados.get('num3'))
    let n4 = parseFloat(objFormDados.get('num4'))

    let media = (n2 + n3 + n4) / 3
    let aluno = n1

  if(media >= 6){
    situação = "APROVADO"
  }else{
    situação = "REPROVADO"
  }


  divResultado.innerHTML =`A media do aluno ${aluno} é ${media.toFixed(2).replace('.',',')} <br> ${situação}`


})




/*

console.log("4.")

let nome = "Joao"
let nota1 = 5
let nota2 = 7
let nota3 = 9
let soma_das_notas = nota1 + nota2 + nota3
let media = soma_das_notas / 3

console.log(" a media de joao é", media)

if (media >= 5 ){
    console.log("aluno aprovado")
}else{
    console.log("aluno reprovado")
}
*/