function setup() {
  createCanvas(400, 400);

}

function draw() {
  background(0);
  stroke(255);
  noFill();

  for (let x = 0; x <= width; x += 50) {
    let dynamicSize = map(mouseY, 0, height, 10, 100);
    ellipse(x, height/2, dynamicSize);
  }
}