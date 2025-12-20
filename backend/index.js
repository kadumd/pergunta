const fs = require('fs')
const express = require('express')
const app = express()

const Model = require('./model.js')
const Controller = require('./controller.js')
const model = new Model(fs)
const controller = new Controller(model)

//html
app.get('/', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(fs.readFileSync('./index.html'))
})

//css
app.get('/css/main.css', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/css' })
    res.end(fs.readFileSync('./css/main.css'))
})

app.get('/css/pedido/pedido.css', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/css' })
    res.end(fs.readFileSync('./css/pedido/pedido.css'))
})

app.get('/css/sitePrincipal/sitePrincipal.css', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/css' })
    res.end(fs.readFileSync('./css/sitePrincipal/sitePrincipal.css'))
})

//javascript
app.get('/js/main.js', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/javascript' })
    res.end(fs.readFileSync('./js/main.js'))
})

app.get('/js/controller.js', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/javascript' })
    res.end(fs.readFileSync('./js/controller.js'))
})

app.get('/js/model.js', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/javascript' })
    res.end(fs.readFileSync('./js/model.js'))
})

app.get('/js/mudarImagens.js', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/javascript' })
    res.end(fs.readFileSync('./js/mudarImagens.js'))
})

app.get('/js/audio.js', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/javascript' })
    res.end(fs.readFileSync('./js/audio.js'))
})

app.get('/js/textoAparecer.js', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/javascript' })
    res.end(fs.readFileSync('./js/textoAparecer.js'))
})

//assets
app.get('/assets/pause.png', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'image/png' })
    res.end(fs.readFileSync('./assets/pause.png'))
})

app.get('/assets/play.png', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'image/png' })
    res.end(fs.readFileSync('./assets/play.png'))
})

app.get('/assets/bbfdea9ab7214a07d87a663a4c474f95-botao-de-proxima-rodada.webp', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'image/webp' })
    res.end(fs.readFileSync('./assets/bbfdea9ab7214a07d87a663a4c474f95-botao-de-proxima-rodada.webp'))
})

app.get('/assets/capaLoucura.webp', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'image/webp' })
    res.end(fs.readFileSync('./assets/capaLoucura.webp'))
})

app.get('/assets/capaLuaCheia.png', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'image/png' })
    res.end(fs.readFileSync('./assets/capaLuaCheia.png'))
})

app.get('/assets/capaQueSorteANossa.jpeg', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'image/jpeg' })
    res.end(fs.readFileSync('./assets/capaQueSorteANossa.jpeg'))
})

app.get('/assets/imagemaquelesOlhos.webp', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'image/webp' })
    res.end(fs.readFileSync('./assets/imagemaquelesOlhos.webp'))
})

// audios

app.get('/assets/musica.mp3', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'audio/mp3' })
    res.end(fs.readFileSync('./assets/musica.mp3'))
})

app.get('/assets/aquelesOlhos.mp3', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'audio/mp3' })
    res.end(fs.readFileSync('./assets/aquelesOlhos.mp3'))
})

app.get('/assets/luaCheia.mp3', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'audio/mp3' })
    res.end(fs.readFileSync('./assets/luaCheia.mp3'))
})

app.get('/assets/numaIlha.mp3', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'audio/mp3' })
    res.end(fs.readFileSync('./assets/numaIlha.mp3'))
})

app.get('/assets/loucura.mp3', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'audio/mp3' })
    res.end(fs.readFileSync('./assets/loucura.mp3'))
})

//videos

app.get('/assets/VID-20251006-WA0002.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0002.mp4'))
})

app.get('/assets/VID-20251006-WA0003.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0003.mp4'))
})

app.get('/assets/VID-20251006-WA0004.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0004.mp4'))
})

app.get('/assets/VID-20251006-WA0005.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0005.mp4'))
})

app.get('/assets/VID-20251006-WA0006.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0006.mp4'))
})

app.get('/assets/VID-20251006-WA0007.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0007.mp4'))
})

app.get('/assets/VID-20251006-WA0008.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0008.mp4'))
})

app.get('/assets/VID-20251006-WA0009.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0009.mp4'))
})

app.get('/assets/VID-20251006-WA0010.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA0010.mp4'))
})

app.get('/assets/VID-20251006-WA00011.mp4', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'video/mp4' })
    res.end(fs.readFileSync('./assets/VID-20251006-WA00011.mp4'))
})

//respostas
app.get('/verBancoDeRespostas21122009', controller.verBancoDeRespostas)

app.post('/negou', controller.negou)

app.post('/afirmou', controller.afirmou)

app.listen(3000, () => {
    console.log('http://localhost:3000')
})