let circle_x = 0;

function setup() {
  createCanvas(400,400);
  
  noStroke();
  fill('#C1FF3E');
}

function draw() {
  background('#1BB1F5');
    
  ellipse(circle_x,50, 50, 50);
  
  circle_x = circle_x + 1;
}



