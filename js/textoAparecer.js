export default class TextoAparecer {
    constructor() {
        this.executar()
    }

    executar = () => {
        const escolhaContinuarLendo = document.querySelector('#escolha-continuar-lendo')
        const opcoesDeTexto = document.querySelector('#opcoesDeTexto')

        escolhaContinuarLendo.addEventListener('click', () => {
            opcoesDeTexto.style.display = 'flex'
        })

        const comoFoiFeito = document.querySelector('#comoFoiFeito')
        const decla = document.querySelector('#decla')

        const comoFoiFeitoTexto = document.querySelector('#comoFoiFeito-texto')
        const declaracaoTexto = document.querySelector('#declaracao-texto')

        comoFoiFeito.addEventListener('click', () => {
            declaracaoTexto.style.display = 'none'
            comoFoiFeitoTexto.style.display = 'flex'
        })

        decla.addEventListener('click', () => {
            comoFoiFeitoTexto.style.display = 'none'
            declaracaoTexto.style.display = 'flex'
        })
    }
}