export default class Controller {
    constructor(model) {
        this.model = model
        this.eventoBotao()
    }

    opcoesButaoDiv = document.querySelector('#opcoesButaoDiv')
    sim = document.querySelector('#aceito')
    nao = document.querySelector('#recuso')
    sitePrincipal = document.querySelector('#sitePrincipal')
    parteDoPedido = document.querySelector('#parteDoPedido')

    eventoBotao = () => {
        this.nao.addEventListener('click', this.mudarPosicao)
        this.sim.addEventListener('click', this.redirecionar)
    }

    mudarPosicao = () => {
        this.nao.style.left = Math.random() * (window.innerWidth - Number(getComputedStyle(this.nao).width.replace("px", ""))) + "px"
        
        this.nao.style.top = Math.random() * (window.innerHeight - Number(getComputedStyle(this.nao).height.replace("px", ""))) + "px"

        this.model.numeroDeNegacoes()
    }

    redirecionar = () => {
        this.model.numeroDeAfirmacoes()
        this.sitePrincipal.style.display = 'grid'
        this.parteDoPedido.style.display = 'none'
    }
}