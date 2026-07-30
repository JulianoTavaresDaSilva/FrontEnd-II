const display = document.querySelector('#display')
const teclado = document.querySelector('.keys')

let entradaAtual = '0'
let valorAnterior = null
let operador = null

teclado.addEventListener('click', (e) => {
   const botao = e.target
   if(!botao) return

   const digito = botao.dataset.digit
   const operacao = botao.dataset.op
   const acao = botao.dataset.action

   if(digito){
    inseririDigito(digito)
    atualizaDisplay(entradaAtual)
    return
   }

   if(operacao){
    registrarOperacao(operacao)
    return
   }

   if(acao){
    executaAcao(acao)
    return
   }
})

const inseririDigito = digito => {

    if(digito === "." && entradaAtual.includes(".")) return


    if(entradaAtual === '0'){
        entradaAtual = digito
        return
    }

    entradaAtual += digito
}

const atualizaDisplay = (entrada) => {
    display.textContent = entrada
}

const registrarOperacao = (operacao) => {
    if (operacao === "raiz" || operacao === "porcento"){
        calcularUnaria(operacao)
        return
    }

    calcularBinaria(operacao)
    return
}

const calcularBinaria = (op) => {
    valorAnterior = Number(entradaAtual)
    operador = op
    entradaAtual = "0"
}

const executaAcao = (acao) => {
    switch(acao){
        case "clear":
            limpaTudo()
            break

        case "backspace":
            limpaUltimo()
            break

        case "sigin":

            break

        case "equals":

            break
    }
}

const limpaTudo = () => {
    entradaAtual = "0"
    valorAnterior = null
    operador = null
    atualizaDisplay(entradaAtual)
}

const limpaUltimo = () => {
    if (entradaAtual.length === 1){
    entradaAtual = "0"
    }else{
        entradaAtual = entradaAtual.slice(0, -1)
    }
    atualizaDisplay(entradaAtual)
}

const trocaSinal = () => {
    if (entradaAtual.startsWith("-")){
        entradaAtual
    }
}