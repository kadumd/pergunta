import Controller from "./controller.js";
import Model from "./model.js";
import MudarImagem from "./mudarImagens.js";
import Audio from "./audio.js";
import TextoAparecer from "./textoAparecer.js";

const model = new Model()
const controller = new Controller(model)
const mudarImagem = new MudarImagem()
const audio = new Audio()
const textoAparecer = new TextoAparecer()