module.exports = class Model {
    constructor(fs){
        this.fs = fs
    }
    bancoDeRespostas = () => {
        const bancoDeRespostas = JSON.parse(this.fs.readFileSync('./banco/respostas.json'))
        return bancoDeRespostas
    }
    reescreverDados = (e) => {
        this.fs.writeFileSync('banco/respostas.json', JSON.stringify(e))
        return true
    }
}