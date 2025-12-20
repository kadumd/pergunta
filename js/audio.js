export default class Audio {
    constructor() {
        this.playlist = [
            {
                src: "./assets/musica.mp3",
                img: "./assets/capaQueSorteANossa.jpeg"
            },
            {
                src: "./assets/aquelesOlhos.mp3",
                img: "./assets/imagemaquelesOlhos.webp"
            },
            {
                src: "./assets/luaCheia.mp3",
                img: "./assets/capaLuaCheia.png"
            },
            {
                src: "./assets/numaIlha.mp3",
                img: "./assets/capaLuaCheia.png"
            },
            {
                src: "./assets/loucura.mp3",
                img: "./assets/capaLoucura.webp"
            }
        ];

        this.musicaAtual = 0;
        this.executar();
    }

    executar = () => {
        const audio = document.getElementById("meuAudio");
        const imagem = document.getElementById("imagemDaMusica");

        const progress = document.getElementById("progress"); // ✅
        const barra = document.getElementById("barra");       // ✅

        const play = document.querySelector('.play');
        const pause = document.querySelector('.pause');
        const proxima = document.querySelector('.proximaMusica');
        const voltar = document.querySelector('.voltarMusica');

        // ▶️ Play
        play.onclick = () => {
            audio.play();
            play.style.display = 'none';
            pause.style.display = 'flex';
        };

        // ⏸ Pause
        pause.onclick = () => {
            audio.pause();
            play.style.display = 'flex';
            pause.style.display = 'none';
        };

        // ⏭ Próxima
        proxima.onclick = () => {
            this.trocarMusica(audio, imagem, 1);
            play.style.display = 'none';
            pause.style.display = 'flex';
        };

        // ⏮ Voltar
        voltar.onclick = () => {
            this.trocarMusica(audio, imagem, -1);
            play.style.display = 'none';
            pause.style.display = 'flex';
        };

        // 🎵 Música inicial
        this.carregarMusica(audio, imagem);

        // 📊 ATUALIZA A BARRA VERMELHA
        audio.ontimeupdate = () => {
            if (!audio.duration) return;

            const progresso = (audio.currentTime / audio.duration) * 100;
            barra.style.width = progresso + "%";
        };

        // 🎯 Controle de tempo
        this.controlarTempo(audio, progress);
    };

    // 🎵 Carrega música + imagem
    carregarMusica = (audio, imagem) => {
        const musica = this.playlist[this.musicaAtual];
        audio.src = musica.src;
        imagem.src = musica.img;
    };

    // 🔁 Trocar música
    trocarMusica = (audio, imagem, direcao) => {
        this.musicaAtual += direcao;

        if (this.musicaAtual >= this.playlist.length) {
            this.musicaAtual = 0;
        }

        if (this.musicaAtual < 0) {
            this.musicaAtual = this.playlist.length - 1;
        }

        this.carregarMusica(audio, imagem);
        audio.play();
    };

    controlarTempo = (audio, progress) => {
        let isDragging = false;

        const atualizarTempo = (clientX) => {
            const rect = progress.getBoundingClientRect();
            const offsetX = clientX - rect.left;
            const percentual = Math.max(0, Math.min(1, offsetX / rect.width));
            audio.currentTime = percentual * audio.duration;
        };

        // Clique simples
        progress.addEventListener("click", (e) => {
            atualizarTempo(e.clientX);
        });

        // Início do arraste
        progress.addEventListener("pointerdown", (e) => {
            isDragging = true;
            progress.setPointerCapture(e.pointerId);
            atualizarTempo(e.clientX);
        });

        // Arrastando
        progress.addEventListener("pointermove", (e) => {
            if (!isDragging) return;
            atualizarTempo(e.clientX);
        });

        // Soltou
        progress.addEventListener("pointerup", () => {
            isDragging = false;
        });

        progress.addEventListener("pointercancel", () => {
            isDragging = false;
        });
    };
}