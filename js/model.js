export default class Model {
    numeroDeNegacoes = () => {
        console.log('negou né kkkk')
        fetch('/negou', {
            method: 'POST',
            body: JSON.stringify('negou')
        })
    }

    numeroDeAfirmacoes = () => {
        console.log('afirmou')
        fetch('/afirmou', {
            method: 'POST',
            body: JSON.stringify('afirmou')
        })
    }
}