// initial position for our circle
let circle_x = 300;
let circle_y = 20;
// how much to move the circle on each frame
let move_x = 2;
let move_y = -2;

function setup() {
  createCanvas(400, 200);
  stroke('#D60DFF');
  strokeWeight(7);
}
function draw() {
  background('#21EA73');
  ellipse(circle_x, circle_y, 40, 40);
  circle_x = circle_x + move_x;
  circle_y = circle_y + move_y;
  
  if(circle_x > width) {
    circle_x = width;
    move_x = -move_x;
    print("too far right");
  }
  if(circle_y > height) {
    circle_y = height;
    move_y = -move_y;
    print("too far bottom");
  }
  if(circle_x < 0) {
    circle_x = 0;
    move_x = -move_x;
    print("too far left");
  }
  if(circle_y < 0) {
    circle_y = 0;
    move_y = -move_y;
    print("too far top");
  }
}



