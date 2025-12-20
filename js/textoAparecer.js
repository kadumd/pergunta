export default class TextoAparecer {
    constructor() {
        this.executar()
    }

    executar = () => {
        const escolhaContinuarLendo = document.querySelector('#escolha-continuar-lendo')
        const declaracao = document.querySelector('#cartao-declaracao')

        escolhaContinuarLendo.addEventListener('click', () => {
            declaracao.style.display = 'flex'
        })
    }
}