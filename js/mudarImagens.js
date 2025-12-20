export default class MudarImagem {
    constructor() {
        this.eventoDeClickProximo()
        this.eventoDeClickAnterior()
    }
    video = document.querySelectorAll('.slider video');
    currentIndex = 0;
    duracao = 1000
    intervalo = setInterval(this.proximaImagem, this.duracao);
    proximo = document.querySelector('#proximo');
    anterior = document.querySelector('#anterior');

    proximaImagem = () => {
        this.video[this.currentIndex].classList.remove('mostrando');
        this.video[this.currentIndex].pause();
        this.currentIndex = (this.currentIndex + 1) % this.video.length;
        this.duracao = Math.floor(1000 * (this.video[this.currentIndex].duration % 60))
        this.video[this.currentIndex].classList.add('mostrando');
        this.video[this.currentIndex].currentTime = 0;
        this.video[this.currentIndex].play();
        console.log(this.duracao)
    }

    imagemAnterior = () => {
        this.video[this.currentIndex].classList.remove('mostrando');
        this.video[this.currentIndex].pause();
        this.currentIndex = (this.currentIndex - 1 + this.video.length) % this.video.length;
        this.duracao = Math.floor(1000 * (this.video[this.currentIndex].duration % 60))
        this.video[this.currentIndex].classList.add('mostrando');
        this.video[this.currentIndex].currentTime = 0;
        this.video[this.currentIndex].play();
        console.log(this.duracao)
    }

    eventoDeClickProximo = () => {
        this.proximo.addEventListener('click', () => {
            this.proximaImagem()
            clearInterval(this.intervalo)
            this.intervalo = setInterval(this.proximaImagem, this.duracao);
        })
    }

    eventoDeClickAnterior = () => {
        this.anterior.addEventListener('click', () => {
            this.imagemAnterior()
            clearInterval(this.intervalo)
            this.intervalo = setInterval(this.proximaImagem, this.duracao);
        })
    }
}