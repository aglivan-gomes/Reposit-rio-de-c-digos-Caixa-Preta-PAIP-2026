let imgs = [];
let boxes = [];
let bgImg; // Variável para a imagem de fundo

function setup() {
  createCanvas(700, 700);

  // Carrega o cenário de fundo
  loadImage('bg.png', (img) => bgImg = img);

  // Carrega as 4 imagens de forma segura
  loadImage('1.png', (img) => imgs[0] = img);
  loadImage('2.png', (img) => imgs[1] = img);
  loadImage('3.png', (img) => imgs[2] = img);
  loadImage('4.png', (img) => imgs[3] = img);

  boxes = [
    { x: 50, y: 170, w: 160, h: 160 },  // Imagem 1: Prateleira Esquerda
    { x: 470, y: 170, w: 160, h: 160 }, // Imagem 2: Prateleira Direita
    { x: 50, y: 500, w: 160, h: 160 },  // Imagem 3: Chão Esquerda
    { x: 470, y: 500, w: 160, h: 160 }  // Imagem 4: Chão Direita
  ];
}

function draw() {
  if (bgImg && bgImg.width > 0) {
    image(bgImg, 0, 0, width, height);
  } else {
    background(40);
  }

  let hoveredBox = -1;

  // DESENHAR AS IMAGENS E APLICAR DISTORÇÃO SE CLICADO
  for (let i = 0; i < 4; i++) {
    let b = boxes[i];
    let img = imgs[i];

    // Só prossegue se a imagem existir e tiver uma largura válida
    if (!img || typeof img.width === 'undefined' || img.width <= 0) {
      continue; 
    }

    let sDim = min(img.width, img.height);
    let sx = (img.width - sDim) / 2;
    let sy = (img.height - sDim) / 2;

    let isHovered = mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h;
    if (isHovered) hoveredBox = i;

    // EFEITO DE DISTORÇÃO
    if (isHovered && mouseIsPressed) {
      let slices = 80; 
      let sliceH = b.h / slices;
      let sSliceH = sDim / slices;
      
      for (let j = 0; j < slices; j++) {
        let offset = sin(frameCount * 0.4 + j * 0.5) * 15;
        image(
          img,
          b.x + offset, b.y + j * sliceH, b.w, sliceH,
          sx, sy + j * sSliceH, sDim, sSliceH
        );
      }
    } else {
      // IMAGEM NORMAL
      image(img, b.x, b.y, b.w, b.h, sx, sy, sDim, sDim);
    }
  }

  // EFEITO DE LUPA
  if (hoveredBox !== -1 && !mouseIsPressed) {
    let b = boxes[hoveredBox];
    let img = imgs[hoveredBox];
    
    if (!img || typeof img.width === 'undefined' || img.width <= 0) return;

    let sDim = min(img.width, img.height);
    let sx = (img.width - sDim) / 2;
    let sy = (img.height - sDim) / 2;

    let zoom = 2.0;         
    let loupeRadius = 75;   

    push();
    translate(mouseX, mouseY);

    drawingContext.beginPath();
    drawingContext.arc(0, 0, loupeRadius, 0, Math.PI * 2);
    drawingContext.clip();
    background(0);

    let relX = mouseX - b.x;
    let relY = mouseY - b.y;
    let sRelX = sx + (relX / b.w) * sDim;
    let sRelY = sy + (relY / b.h) * sDim;
    let sLoupeSize = ((loupeRadius * 2) / b.w) * (sDim / zoom);

    image(
      img,
      -loupeRadius, -loupeRadius, loupeRadius * 2, loupeRadius * 2,
      sRelX - sLoupeSize / 2, sRelY - sLoupeSize / 2, sLoupeSize, sLoupeSize
    );
    pop();

    push();
    noFill();
    stroke(255);
    strokeWeight(4);
    ellipse(mouseX, mouseY, loupeRadius * 2, loupeRadius * 2);
    stroke(50);
    strokeWeight(1);
    ellipse(mouseX, mouseY, loupeRadius * 2 + 4, loupeRadius * 2 + 4);
    pop();
  }
}