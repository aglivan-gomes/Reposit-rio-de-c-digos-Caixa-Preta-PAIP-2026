let tamanho = 30; 
let espacamento = 40;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(20);
  noStroke();

  for (let x = 20; x < width; x += espacamento) {
    
    if (mouseX > x) {
      fill(0, 150, 255);
      rectMode(CENTER);
      square(x, height/2, tamanho)
    } else {
      fill(255, 100, 0);
      circle(x, height/2, tamanho);
    }
  }
}