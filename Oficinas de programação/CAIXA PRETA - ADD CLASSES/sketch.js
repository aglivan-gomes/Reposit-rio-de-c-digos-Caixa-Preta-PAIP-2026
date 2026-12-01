let imgCesta;
let imgMaca;
let pontuacao = 0;
let somPonto;

// Variável para guardar o NOSSO OBJETO
let jogador; 

// PASSO 3: A CLASSE CESTA (O molde)
class Cesta {
  // O constructor é o que a cesta tem (suas variáveis)
  constructor() {
    this.x = 170;
  }
  // Os métodos são o que a cesta faz (suas funções)
  desenhar() {
    image(imgCesta, this.x, 350, 60, 40);
  }
  mover() {
    if (keyIsDown(LEFT_ARROW)) { this.x -= 5; }
    if (keyIsDown(RIGHT_ARROW)) { this.x += 5; }
  }
}

// As listas de frutas continuam iguais por enquanto
let frutasX = [50, 150, 250, 350]; 
let frutasY = [0, -100, -50, -200]; 

function preload() {
  imgCesta = loadImage('https://cdn-icons-png.flaticon.com/512/3142/3142740.png'); 
  imgMaca = loadImage('https://static.vecteezy.com/system/resources/previews/014/386/916/non_2x/hand-drawn-style-fruit-apple-free-png.png'); 
  somPonto = loadSound('ponto.mp3');
}

function setup() {
  createCanvas(400, 400);
  // PASSO 3: Usamos o molde para CRIAR O JOGADOR
  jogador = new Cesta(); 
}

function draw() {
  background(135, 206, 235);
  
  // Olha como fica mais limpo! Pedimos para o objeto agir.
  jogador.mover();
  jogador.desenhar();
  
  controlarVariasFrutas();
  mostrarPlacar();
}

function mostrarPlacar() { 
  fill(0); textSize(20); text("Pontos: " + pontuacao, 10, 30);
}

function controlarVariasFrutas() {
  for (let i = 0; i < frutasX.length; i = i + 1) {
    image(imgMaca, frutasX[i], frutasY[i], 30, 30);
    frutasY[i] = frutasY[i] + 3;

    // ATENÇÃO AQUI: Mudamos 'cestaX' para 'jogador.x'
    if (frutasY[i] > 350 && frutasX[i] > jogador.x && frutasX[i] < jogador.x + 60) {
      pontuacao = pontuacao + 1;
      somPonto.play();
      frutasY[i] = random(-100, -10); 
      frutasX[i] = random(20, 380);
    }
    if (frutasY[i] > 400) {
      frutasY[i] = random(-100, -10); 
      frutasX[i] = random(20, 380);
    }
  }
}