let imgCesta, imgMaca, imgBanana, imgOuro, imgBomba;
let somPonto, somBomba;
let pontuacao = 0;
let jogador;

// Mudamos o nome da lista de 'frutas' para 'itens', já que agora temos bombas!
let itens = []; 

class Cesta {
  constructor() { this.x = 170; }
  desenhar() { image(imgCesta, this.x, 350, 60, 40); }
  mover() {
    if (keyIsDown(LEFT_ARROW)) { this.x -= 5; }
    if (keyIsDown(RIGHT_ARROW)) { this.x += 5; }
  }
}

// A CLASSE MÃE (Superclasse)
class Item {
  constructor() {
    this.x = random(20, 380); 
    this.y = random(-200, -10); 
    // Valores padrão que as filhas vão substituir:
    this.imagem = null;
    this.velocidade = 3;
    this.pontos = 0;
  }
  
  desenhar() {
    image(this.imagem, this.x, this.y, 30, 30);
  }
  
  cair() {
    this.y = this.y + this.velocidade; // Agora usa a velocidade específica do item!
    if (this.y > 400) { this.resetar(); }
  }

  // Função para voltar pro topo
  resetar() {
    this.y = random(-200, -10);
    this.x = random(20, 380);
  }

  checarColisao(alvo) {
    if (this.y > 350 && this.x > alvo.x && this.x < alvo.x + 60) {
      pontuacao = pontuacao + this.pontos; // Soma os pontos específicos do item
      
      // Feedback sonoro
      if (this.pontos < 0) {
        somBomba.play(); // Descomente quando fizer upload do som da bomba
      } else {
        somPonto.play();
      }

      this.resetar(); // Volta pro topo
    }
  }
}

// CLASSES FILHAS (Herança)
// A palavra 'extends' significa "A Maçã É UM Item"
class Maca extends Item {
  constructor() {
    super(); // O super() chama o constructor da classe Mãe para sortear o X e Y iniciais
    this.imagem = imgMaca;
    this.pontos = 1;
    this.velocidade = 3;
  }
}

class Banana extends Item {
  constructor() {
    super();
    this.imagem = imgBanana;
    this.pontos = 2;
    this.velocidade = 4; // Cai um pouco mais rápido
  }
}

class Ouro extends Item {
  constructor() {
    super();
    this.imagem = imgOuro;
    this.pontos = 5;
    this.velocidade = 6; // Cai muito rápido!
  }
}

class Bomba extends Item {
  constructor() {
    super();
    this.imagem = imgBomba;
    this.pontos = -3; // Tira pontos!
    this.velocidade = 4;
  }
}

// ==========================================

function preload() {
  imgCesta = loadImage('https://raw.githubusercontent.com/googlefonts/noto-emoji/main/png/72/emoji_u1f9ba.png'); 
  imgMaca = loadImage('https://raw.githubusercontent.com/googlefonts/noto-emoji/main/png/72/emoji_u1f34e.png'); 
  imgBanana = loadImage('https://raw.githubusercontent.com/googlefonts/noto-emoji/main/png/72/emoji_u1f34c.png'); // Imagem nova
  imgOuro = loadImage('https://raw.githubusercontent.com/googlefonts/noto-emoji/main/png/72/emoji_u1f31f.png'); // Imagem nova
  imgBomba = loadImage('https://raw.githubusercontent.com/googlefonts/noto-emoji/main/png/72/emoji_u1f4a3.png'); // Imagem nova
  
  somPonto = loadSound('ponto.mp3');
  somBomba = loadSound('bomba.mp3'); // Para os alunos adicionarem depois
}

function setup() {
  createCanvas(400, 400);
  jogador = new Cesta();
  
  // Colocando a nossa mistura de itens na lista!
  itens.push(new Maca());
  itens.push(new Maca());
  itens.push(new Banana());
  itens.push(new Ouro());
  itens.push(new Bomba());
}

function draw() {
  background(135, 206, 235);
  
  jogador.mover();
  jogador.desenhar();
  
  // Repare que o Loop não muda! Ele não precisa saber se é Bomba ou Maçã.
  // Ele apenas diz: "Item, desenhe e caia!". O JavaScript cuida do resto.
  for (let i = 0; i < itens.length; i++) {
    itens[i].desenhar();
    itens[i].cair();
    itens[i].checarColisao(jogador);
  }
  
  mostrarPlacar();
}

function mostrarPlacar() { 
  fill(0); textSize(20); text("Pontos: " + pontuacao, 10, 30);
}