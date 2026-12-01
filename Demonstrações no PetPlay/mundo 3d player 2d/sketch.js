// --- ESTADOS DA BATALHA ---
let estado = 'TURNO_JOGADOR'; 
// Estados possíveis: TURNO_JOGADOR, ANIM_JOGADOR_INDO, ANIM_JOGADOR_VOLTANDO, ANIM_JOGADOR_CURANDO,
// TURNO_INIMIGO, ANIM_INIMIGO_INDO, ANIM_INIMIGO_VOLTANDO, VITORIA, DERROTA

// --- ENTIDADES ---
let jogador, inimigo;

// --- INTERFACE ---
let btnAtacar, btnCurar, btnReiniciar;

function setup() {
  createCanvas(800, 500, WEBGL);
  
  // Inicialização das Entidades
  jogador = criarJogador();
  inimigo = criarInimigo();

  // Criação da UI
  let uiContainer = select('#ui-container');
  
  btnAtacar = createButton('⚔️ Atacar');
  btnAtacar.parent(uiContainer);
  btnAtacar.mousePressed(acaoAtacar);
  
  btnCurar = createButton('💖 Curar');
  btnCurar.parent(uiContainer);
  btnCurar.mousePressed(acaoCurar);
  
  // Botão de reiniciar (Inicia oculto)
  btnReiniciar = createButton('🔄 Jogar Novamente');
  btnReiniciar.parent(uiContainer);
  btnReiniciar.mousePressed(resetarJogo);
  btnReiniciar.hide(); 
}

function draw() {
  background(30, 40, 50);
  
  // Configuração da Câmera 3D
  camera(0, -200, 450, 0, 0, 0, 0, 1, 0);
  
  // Iluminação
  ambientLight(150);
  directionalLight(255, 255, 255, 0.5, 1, -1);
  
  desenharCenario();
  
  desenharEntidade(jogador);
  desenharEntidade(inimigo);
  
  gerenciarAnimacoesETurnos();
}

// --- FÁBRICAS DE ENTIDADES ---
function criarJogador() {
  return {
    nome: "Herói",
    x: -150, startX: -150, y: 0, z: 0,
    hp: 100, maxHp: 100,
    cor: color(50, 150, 255),
    animColor: null,
    rotX: 0, scale: 1 // Adicionado para animação de queda
  };
}

function criarInimigo() {
  return {
    nome: "Slime Mutante",
    x: 150, startX: 150, y: 0, z: 0,
    hp: 100, maxHp: 100, 
    cor: color(255, 50, 50),
    animColor: null,
    rotX: 0, scale: 1 
  };
}

// --- RENDERIZAÇÃO ---
function desenharCenario() {
  push();
  rotateX(HALF_PI); 
  fill(40, 100, 50); 
  stroke(20);
  
  translate(0, 0, -1); 
  plane(800, 600);
  
  stroke(30, 120, 60);
  strokeWeight(2);
  for (let i = -400; i <= 400; i += 50) {
    line(i, -300, i, 300);
    line(-400, i, 400, i);
  }
  pop();
}

function desenharEntidade(ent) {
  push();
  // Move para a posição base da entidade (no chão)
  translate(ent.x, ent.y, ent.z);
  
  // 1. Sombra (encolhe se a entidade encolher)
  push();
  translate(0, 1, 0); 
  rotateX(HALF_PI);
  fill(0, 0, 0, 100 * ent.scale);
  noStroke();
  ellipse(0, 0, 60 * ent.scale, 20 * ent.scale); 
  pop();
  
  // Rotação da morte (deita para trás a partir dos pés)
  rotateX(ent.rotX);
  scale(ent.scale);
  
  // 2. O Sprite 2D
  translate(0, -50, 0); 
  
  if (ent.animColor) fill(ent.animColor);
  else fill(ent.cor);
  
  stroke(255);
  strokeWeight(2);
  plane(60, 100); 
  
  // 3. Barra de HP (esconde se estiver morto/encolhido)
  if (ent.scale > 0.1) {
    desenharBarraHP(ent);
  }
  
  pop();
}

function desenharBarraHP(ent) {
  push();
  translate(0, -70, 0); 
  noStroke();
  
  let wTotal = 60;
  let h = 8;
  let wAtual = map(max(0, ent.hp), 0, ent.maxHp, 0, wTotal);
  
  fill(255, 50, 50);
  plane(wTotal, h);
  
  if (ent.hp > 0) {
    translate(-wTotal/2 + wAtual/2, 0, 1); 
    fill(50, 255, 50);
    plane(wAtual, h);
  }
  pop();
}

// --- LÓGICA DE BATALHA ---
function acaoAtacar() {
  if (estado === 'TURNO_JOGADOR') estado = 'ANIM_JOGADOR_INDO';
}

function acaoCurar() {
  if (estado === 'TURNO_JOGADOR') {
    jogador.hp = min(jogador.maxHp, jogador.hp + 35); // Cura fixada
    jogador.animColor = color(50, 255, 100); 
    estado = 'ANIM_JOGADOR_CURANDO';
    
    setTimeout(() => {
      jogador.animColor = null;
      estado = 'TURNO_INIMIGO';
      setTimeout(iaInimigo, 1000);
    }, 1000);
  }
}

function iaInimigo() {
  if (estado === 'TURNO_INIMIGO' && inimigo.hp > 0) {
    estado = 'ANIM_INIMIGO_INDO';
  }
}

function resetarJogo() {
  jogador = criarJogador();
  inimigo = criarInimigo();
  estado = 'TURNO_JOGADOR';
  btnReiniciar.hide();
  btnAtacar.show();
  btnCurar.show();
}

// --- MÁQUINA DE ESTADOS & ANIMAÇÕES ---
function gerenciarAnimacoesETurnos() {
  // Controle da Interface
  if (estado === 'TURNO_JOGADOR') {
    btnAtacar.removeAttribute('disabled');
    btnCurar.removeAttribute('disabled');
  } else if (estado === 'VITORIA' || estado === 'DERROTA') {
    btnAtacar.hide();
    btnCurar.hide();
    btnReiniciar.show();
  } else {
    btnAtacar.attribute('disabled', '');
    btnCurar.attribute('disabled', '');
  }
  
  let vel = 0.15;
  let limiteDano = 2;
  
  // ATAQUE JOGADOR
  if (estado === 'ANIM_JOGADOR_INDO') {
    jogador.x = lerp(jogador.x, inimigo.x - 70, vel);
    
    if (abs(jogador.x - (inimigo.x - 70)) < limiteDano) {
      inimigo.hp = max(0, inimigo.hp - floor(random(20, 40))); 
      inimigo.animColor = color(255, 255, 255); 
      setTimeout(() => inimigo.animColor = null, 150); 
      estado = 'ANIM_JOGADOR_VOLTANDO';
    }
    
  } else if (estado === 'ANIM_JOGADOR_VOLTANDO') {
    jogador.x = lerp(jogador.x, jogador.startX, vel);
    
    if (abs(jogador.x - jogador.startX) < 1) {
      jogador.x = jogador.startX;
      if (inimigo.hp <= 0) estado = 'VITORIA';
      else {
        estado = 'TURNO_INIMIGO';
        setTimeout(iaInimigo, 800); 
      }
    }
    
  // ATAQUE INIMIGO
  } else if (estado === 'ANIM_INIMIGO_INDO') {
    inimigo.x = lerp(inimigo.x, jogador.x + 70, vel);
    
    if (abs(inimigo.x - (jogador.x + 70)) < limiteDano) {
      jogador.hp = max(0, jogador.hp - floor(random(25, 35))); 
      jogador.animColor = color(255, 255, 255);
      setTimeout(() => jogador.animColor = null, 150);
      estado = 'ANIM_INIMIGO_VOLTANDO';
    }
    
  } else if (estado === 'ANIM_INIMIGO_VOLTANDO') {
    inimigo.x = lerp(inimigo.x, inimigo.startX, vel);
    
    if (abs(inimigo.x - inimigo.startX) < 1) {
      inimigo.x = inimigo.startX;
      if (jogador.hp <= 0) estado = 'DERROTA';
      else estado = 'TURNO_JOGADOR';
    }
    
  // EVENTOS DE FIM DE JOGO
  } else if (estado === 'VITORIA') {
    // Inimigo cai para trás e encolhe
    inimigo.rotX = lerp(inimigo.rotX, -HALF_PI, 0.1); 
    inimigo.scale = lerp(inimigo.scale, 0, 0.05);
    
    jogador.y = -abs(sin(frameCount * 0.15)) * 30;
    
  } else if (estado === 'DERROTA') {
    // Jogador cai para trás e encolhe
    jogador.rotX = lerp(jogador.rotX, -HALF_PI, 0.1);
    jogador.scale = lerp(jogador.scale, 0, 0.05);
  }
}