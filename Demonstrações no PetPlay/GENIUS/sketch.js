let sequence = [];
let playerIndex = 0;
let state = 'START'; // Estados: START, PLAYING, WAITING, GAMEOVER
let rodada = 0;

let buttons = [];
let osc;
let frequencies = [261, 329, 392, 523];
let baseColors;
let highlightColors;

function setup() {
  createCanvas(400, 400);
  
  osc = new p5.Oscillator('triangle');
  
  baseColors = [color(0, 0, 150), color(0, 150, 0), color(150, 0, 0), color(150, 150, 0)];
  highlightColors = [color(50, 150, 255), color(50, 255, 50), color(255, 50, 50), color(255, 255, 50)];


  buttons.push({x: 50, y: 50, w: 140, h: 140, colorIdx: 0, isFlashing: false});  // 1: Azul
  buttons.push({x: 210, y: 50, w: 140, h: 140, colorIdx: 1, isFlashing: false}); // 2: Verde
  buttons.push({x: 50, y: 210, w: 140, h: 140, colorIdx: 2, isFlashing: false}); // 3: Vermelho
  buttons.push({x: 210, y: 210, w: 140, h: 140, colorIdx: 3, isFlashing: false});// 4: Amarelo
}

function draw() {
  background(30);
  
  // Desenha os 4 botões
  for(let i = 0; i < buttons.length; i++) {
    let b = buttons[i];
    
    // Se estiver piscando, usa a cor clara, senão usa a escura
    if (b.isFlashing) fill(highlightColors[b.colorIdx]);
    else fill(baseColors[b.colorIdx]);
    
    rect(b.x, b.y, b.w, b.h, 15); // Desenha o quadrado com borda arredondada
    
    // Adiciona o número da tecla no cantinho de cada cor
    fill(255);
    textSize(16);
    textAlign(CENTER, CENTER);
    text(i + 1, b.x + b.w - 15, b.y + b.h - 15);
  }
  
  fill(255);
  textSize(24);
  textAlign(CENTER, TOP);
  
  if (state === 'START') {
    text("Clique na tela para Iniciar", width/2, 10);
  } else if (state === 'GAMEOVER') {
    fill(255, 50, 50);
    text("GAME OVER!", width/2, 10);
    fill(255);
    textSize(16);
    text("Sua pontuação: " + (rodada - 1), width/2, 40);
    text("Clique na tela para recomeçar", width/2, 360);
  } else {
    text("Rodada: " + rodada, width/2, 10);
  }
}

// Lida com o mouse
function mousePressed() {
  if (state === 'START' || state === 'GAMEOVER') {
    userStartAudio(); // O navegador exige interação do usuário para liberar som
    iniciarJogo();
    return;
  }
  
  if (state === 'WAITING') {
    for(let i = 0; i < buttons.length; i++) {
      let b = buttons[i];
      // Checa se o clique foi dentro da área de um dos botões
      if (mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h) {
        handlePlayerInput(i);
      }
    }
  }
}

function keyPressed() {
  if (state === 'WAITING') {
    if (key === '1') handlePlayerInput(0);
    if (key === '2') handlePlayerInput(1);
    if (key === '3') handlePlayerInput(2);
    if (key === '4') handlePlayerInput(3);
  }
}

function iniciarJogo() {
  sequence = [];
  rodada = 0;
  proximaRodada();
}

function proximaRodada() {
  playerIndex = 0;
  rodada++;
  sequence.push(floor(random(4))); // Sorteia número de 0 a 3
  state = 'PLAYING';
  
  setTimeout(reproduzirSequencia, 1000); // Pausa de 1s antes de piscar
}

function reproduzirSequencia() {
  let tempoBrilho = max(150, 400 - (rodada * 15));
  let tempoPausa = max(50, 200 - (rodada * 10));
  let i = 0; // Controla qual passo da sequência estamos

  // Criamos uma função interna que chama a si mesma com atraso
  function proximoPasso() {
    if (i < sequence.length) {
      let btnIndex = sequence[i];
      piscarLed(btnIndex);
      
      // Apaga o LED após o tempoBrilho
      setTimeout(() => {
        apagarLed(btnIndex);
        i++; // Avança para o próximo botão
        
        // Espera o tempoPausa e chama o próximo passo
        setTimeout(proximoPasso, tempoPausa);
      }, tempoBrilho);
      
    } else {
      // Quando i chega ao fim da sequência, libera para o jogador
      state = 'WAITING'; 
    }
  }

  proximoPasso(); // Dá o "play" no primeiro botão
}

function piscarLed(index) {
  buttons[index].isFlashing = true;
  osc.freq(frequencies[index]);
  osc.start();
  osc.amp(0.5, 0.05); // Volume para 50% suavemente
}

function apagarLed(index) {
  buttons[index].isFlashing = false;
  osc.amp(0, 0.05); // Zera o volume
  setTimeout(() => osc.stop(), 50); // Para o áudio após apagar
}

function handlePlayerInput(index) {
  // Pisca rapidamente pro jogador ter o feedback visual do clique
  piscarLed(index);
  
  setTimeout(() => {
    apagarLed(index);

    // Lógica de acerto e erro
    if (index === sequence[playerIndex]) {
      playerIndex++;
      if (playerIndex === sequence.length) {
        state = 'PLAYING'; // Bloqueia novos cliques
        setTimeout(proximaRodada, 1000);
      }
    } else {
      gameOver();
    }
  }, 200); // Executa o bloco acima após 200ms
}

function gameOver() {
  state = 'GAMEOVER';
  
  // Som grave e longo do Game Over
  osc.freq(100);
  osc.start();
  osc.amp(0.5, 0.1);
  setTimeout(() => { osc.amp(0, 0.1); osc.stop(); }, 1500);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
