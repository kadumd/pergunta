module.exports = class Controller {
    constructor(model) {
        this.model = model
    }
    verBancoDeRespostas = (req, res) => {
        const bancoDeRespostas = this.model.bancoDeRespostas()
        console.log(bancoDeRespostas)
        res.end(JSON.stringify(bancoDeRespostas))
    }

    negou = (req, res) => {
        const bancoDeRespostas = this.model.bancoDeRespostas()
        const { sim, nao } = bancoDeRespostas
        const adicionarMaisUm = nao + 1
        const objetoJson = { sim, nao: adicionarMaisUm }
        this.model.reescreverDados(objetoJson)

        res.end(JSON.stringify("negou"))
    }

    afirmou = (req, res) => {
        const bancoDeRespostas = this.model.bancoDeRespostas()
        const { sim, nao } = bancoDeRespostas
        const adicionarMaisUm = sim + 1
        const objetoJson = { sim: adicionarMaisUm, nao }
        this.model.reescreverDados(objetoJson)

        res.end(JSON.stringify('afirmou'))
    }
}