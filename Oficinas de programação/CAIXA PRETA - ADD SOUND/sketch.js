// Variáveis de som
let somPonto;

// Novas variáveis para guardar nossas imagens
let imgCesta;
let imgMaca;

let cestaX = 170;
let pontuacao = 0;
let frutasX = [50, 150, 250, 350]; 
let frutasY = [0, -100, -50, -200]; 

// PASSO 1: A função preload carrega coisas pesadas ANTES do jogo começar
function preload() {
  // os alunos podem fazer upload dos próprios arquivos (ex: 'maca.png')
  // Aqui usamos links diretos para facilitar o teste
imgCesta = loadImage('https://cdn-icons-png.flaticon.com/512/3142/3142740.png'); 
  imgMaca = loadImage('https://static.vecteezy.com/system/resources/previews/014/386/916/non_2x/hand-drawn-style-fruit-apple-free-png.png'); 
  somPonto = loadSound('ponto.mp3');
}

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(135, 206, 235);
  moverCesta();
  desenharCesta();
  controlarVariasFrutas();
  mostrarPlacar();
}

function moverCesta() {
  if (keyIsDown(LEFT_ARROW)) { cestaX -= 5; }
  if (keyIsDown(RIGHT_ARROW)) { cestaX += 5; }
}

function desenharCesta() { 
  // PASSO 1: Substituímos o rect() pela image()
  // image(variavel_da_imagem, posicaoX, posicaoY, largura, altura)
  image(imgCesta, cestaX, 350, 60, 40);
}

function mostrarPlacar() { 
  fill(0); textSize(20); text("Pontos: " + pontuacao, 10, 30);
}

function controlarVariasFrutas() {
  for (let i = 0; i < frutasX.length; i = i + 1) {
    // PASSO 1: Substituímos o circle() pela image()
    image(imgMaca, frutasX[i], frutasY[i], 30, 30);
    
    frutasY[i] = frutasY[i] + 3;

    if (frutasY[i] > 350 && frutasX[i] > cestaX && frutasX[i] < cestaX + 60) {
      pontuacao = pontuacao + 1;
      somPonto.play()
      frutasY[i] = random(-100, -10); 
      frutasX[i] = random(20, 380);
    }

    if (frutasY[i] > 400) {
      frutasY[i] = random(-100, -10); 
      frutasX[i] = random(20, 380);
    }
  }
}