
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

    let gas_nessesario = n1 / n2 

    let valor_total_gas = gas_nessesario * n3


  divResultado.innerHTML = 
`A quantidade de combustível necessário para percorrer o trajeto é: ${gas_nessesario.toFixed(2).replace('.',',')}L <br>
 E O valor total a pagar com combustível para esse deslocamento é: R$${valor_total_gas.toFixed(2).replace('.',',')}`


})




/*

console.log("3.")

let distancia_km = 5
let consumo_P_km =  10
let preço_Gas = 5

console.log("distancia do ponto A -> B ", distancia_km,"km")
console.log('consumo do veiculo       ',consumo_P_km,"L/KM")
console.log("preço do combustivel     ","R$", preço_Gas)

let quantidade_Gas = distancia_km * consumo_P_km
console.log("A quantidade de litros nessesarios para percorrer 5km em uma 1hr é ",quantidade_Gas,'L')

console.log("preço da viagem                ","R$",quantidade_Gas * preço_Gas)

console.log("---------------------------")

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