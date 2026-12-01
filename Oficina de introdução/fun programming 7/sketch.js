function setup() {
  createCanvas(300, 300);
  frameRate(10)
}

function draw() {
  background(0);
  stroke(255);
  
  let distance_top = random(300);
  
  line(0,distance_top, 299,distance_top);
}

