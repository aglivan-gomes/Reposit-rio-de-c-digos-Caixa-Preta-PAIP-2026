// VARIÁVEIS DA CÂMERA E MUNDO
let posX = 0;
let posZ = 0;
let angulo = 0;

// NOVAS VARIÁVEIS PARA AS IMAGENS E OBJETOS
let imgPlayer;
let imgArvore;
let arvoresMundo = []; // Lista para guardar as coordenadas das árvores

function preload() {
  imgPlayer = loadImage('guy.png');
  imgArvore = loadImage('tree.png');
}

function setup() {
  createCanvas(400, 400);
  pixelDensity(1); 
  
  // ESPALHANDO ÁRVORES PELO MUNDO
  for (let i = 0; i < 50; i++) {
    arvoresMundo.push({
      x: random(-2000, 2000), 
      z: random(-2000, 2000),
      cameraX: 0, // Vai guardar a distância horizontal até a câmera
      cameraZ: 0  // Vai guardar a profundidade em relação à câmera
    });
  }
}

function draw() {
  background(135, 206, 235); 
  
  // CONTROLES DO JOGADOR 
  if (keyIsDown(LEFT_ARROW)) angulo -= 0.05;
  if (keyIsDown(RIGHT_ARROW)) angulo += 0.05;
  
  if (keyIsDown(UP_ARROW)) {
    posX += sin(angulo) * 15;
    posZ += cos(angulo) * 15;
  }
  if (keyIsDown(DOWN_ARROW)) {
    posX -= sin(angulo) * 15;
    posZ -= cos(angulo) * 15;
  }

  // RENDERIZAR O CHÃO
  loadPixels();
  let horizonte = height / 2;
  
  for (let y = horizonte; y < height; y++) {
    let distancia = 4000 / (y - horizonte + 1); 
    
    for (let x = 0; x < width; x++) {
      let cameraX = (x - width / 2) * (distancia / 200); 
      let cameraZ = distancia;
      
      let mundoX = posX + (cameraX * cos(angulo) + cameraZ * sin(angulo)); 
      let mundoZ = posZ + (-cameraX * sin(angulo) + cameraZ * cos(angulo));
      
      let tamanhoTile = 100;
      let tileX = Math.floor(mundoX / tamanhoTile);
      let tileZ = Math.floor(mundoZ / tamanhoTile);
      
      let corVerde = (tileX + tileZ) % 2 === 0 ? 100 : 200;
      
      let index = (x + y * width) * 4;
      pixels[index + 0] = 0;        
      pixels[index + 1] = corVerde; 
      pixels[index + 2] = 0;        
      pixels[index + 3] = 255;      
    }
  }
  updatePixels();

  // RENDERIZAR OS OBJETOS 3D (Árvores)
  for (let arvore of arvoresMundo) {
    let dx = arvore.x - posX;
    let dz = arvore.z - posZ;
    
    // A matriz inversa das arvres
    arvore.cameraX = dx * cos(angulo) - dz * sin(angulo); 
    arvore.cameraZ = dx * sin(angulo) + dz * cos(angulo);
  }
  
  arvoresMundo.sort((a, b) => b.cameraZ - a.cameraZ);
  
  for (let arvore of arvoresMundo) {
    if (arvore.cameraZ > 10) { 
      let screenY = horizonte + 4000 / arvore.cameraZ;
      let screenX = width / 2 + (arvore.cameraX * 200) / arvore.cameraZ;
      
      let escala = 150 / arvore.cameraZ;
      let tamanhoBase = 120; 
      let larguraTela = tamanhoBase * escala;
      let alturaTela = tamanhoBase * escala;
      
      image(imgArvore, screenX - larguraTela / 2, screenY - alturaTela, larguraTela, alturaTela);
    }
  }

  // RENDERIZAR O JOGADOR
  let tamanhoPlayer = 120;
  image(imgPlayer, width / 2 - tamanhoPlayer / 2, height - tamanhoPlayer - 10, tamanhoPlayer, tamanhoPlayer);
  
  fill(255);
  textSize(16);
  text("Setas para Andar", 10, 20);
}