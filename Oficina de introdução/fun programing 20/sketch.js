function setup(){
  createCanvas(300,300);
  background('white');
}

function draw() {
  if (mouseIsPressed == true) {
    point(mouseX,mouseY);
  }
}

function keyPressed() {
	save("my_drawing.png");
}



