let cestaX = 170;
let pontuacao = 0;

// Agora usamos LISTAS para guardar várias posições de frutas
let frutasX = [50, 150, 250, 350]; 
let frutasY = [0, -100, -50, -200]; // Algumas começam fora da tela para não cair tudo junto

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
function desenharCesta() { /* igual ao Passo 2 */ 
  fill(139, 69, 19);
  rect(cestaX, 350, 60, 20);
}

function mostrarPlacar() { 
  fill(0); textSize(20); text("Pontos: " + pontuacao, 10, 30);
}

// A MÁGICA DO LOOP ACONTECE AQUI
function controlarVariasFrutas() {
  // O Loop conta de 0 até o tamanho da nossa lista (4 frutas)
  for (let i = 0; i < frutasX.length; i = i + 1) {
    
    // Desenha a fruta atual
    fill(255, 0, 0);
    circle(frutasX[i], frutasY[i], 20);
    
    // Faz ela cair
    frutasY[i] = frutasY[i] + 3;

    // Colisão com a cesta
    if (frutasY[i] > 350 && frutasX[i] > cestaX && frutasX[i] < cestaX + 60) {
      pontuacao = pontuacao + 1;
      frutasY[i] = random(-100, -10); // Volta pro topo
      frutasX[i] = random(20, 380);
    }

    // Se caiu no chão
    if (frutasY[i] > 400) {
      frutasY[i] = random(-100, -10); // Volta pro topo
      frutasX[i] = random(20, 380);
    }
  }
}