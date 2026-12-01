let p; // Variável para UMA partícula

function setup() {
  createCanvas(400, 400);
  p = new Particula(200, 200); // Nasce no meio da tela
}

function draw() {
  background(30); // Fundo escuro destaca mais as partículas
  
  p.atualizar();
  p.desenhar();
}

// A NOSSA CLASSE
class Particula {
  constructor(xInicial, yInicial) {
    this.x = xInicial;
    this.y = yInicial;
    
    // Velocidade: Sorteia para qual lado ela vai voar
    this.vx = random(-2, 2); 
    this.vy = random(-2, 2);
  }
  
  atualizar() {
    // Adiciona a velocidade à posição (faz ela andar)
    this.x = this.x + this.vx;
    this.y = this.y + this.vy;
  }
  
  desenhar() {
    noStroke(); // Tira a borda preta
    fill(255); // Branco
    circle(this.x, this.y, 10);
  }
}