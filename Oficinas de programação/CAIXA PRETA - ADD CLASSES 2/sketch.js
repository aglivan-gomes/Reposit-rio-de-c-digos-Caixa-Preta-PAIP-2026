let imgCesta, imgMaca;
let somPonto;
let pontuacao = 0;
let jogador;

// Agora só temos UMA lista que vai guardar objetos!
let frutas = []; 

class Cesta {
  constructor() { this.x = 170; }
  desenhar() { image(imgCesta, this.x, 350, 60, 40); }
  mover() {
    if (keyIsDown(LEFT_ARROW)) { this.x -= 5; }
    if (keyIsDown(RIGHT_ARROW)) { this.x += 5; }
  }
}

// PASSO 4: CRIANDO O MOLDE DA FRUTA
class Fruta {
  constructor() {
    this.x = random(20, 380); // Cada fruta nasce num X aleatório
    this.y = random(-200, -10); // Cada fruta nasce num Y aleatório
  }
  
  desenhar() {
    image(imgMaca, this.x, this.y, 30, 30);
  }
  
  cair() {
    this.y = this.y + 3;
    
    // Se caiu no chão, volta pro topo
    if (this.y > 400) {
      this.y = random(-100, -10);
      this.x = random(20, 380);
    }
  }

  // A fruta mesma verifica se bateu no jogador que passamos para ela
  checarColisao(alvo) {
    if (this.y > 350 && this.x > alvo.x && this.x < alvo.x + 60) {
      pontuacao = pontuacao + 1;
      somPonto.play();
      this.y = random(-100, -10); // Volta pro topo
      this.x = random(20, 380);
    }
  }
}

function preload() {
  imgCesta = loadImage('https://cdn-icons-png.flaticon.com/512/3142/3142740.png'); 
  imgMaca = loadImage('https://static.vecteezy.com/system/resources/previews/014/386/916/non_2x/hand-drawn-style-fruit-apple-free-png.png'); 
  somPonto = loadSound('ponto.mp3');
}

function setup() {
  createCanvas(400, 400);
  jogador = new Cesta();
  
  // Usamos o Loop no Setup para CRIAR 4 frutas e colocar na lista
  for (let i = 0; i < 4; i++) {
    frutas.push(new Fruta());
  }
}

function draw() {
  background(135, 206, 235);
  
  jogador.mover();
  jogador.desenhar();
  
  // PASSO 4: O Loop agora é muito mais fácil de ler!
  for (let i = 0; i < frutas.length; i++) {
    frutas[i].desenhar();
    frutas[i].cair();
    frutas[i].checarColisao(jogador);
  }
  
  mostrarPlacar();
}

function mostrarPlacar() { 
  fill(0); textSize(20); text("Pontos: " + pontuacao, 10, 30);
}