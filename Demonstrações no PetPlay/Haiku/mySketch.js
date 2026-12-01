let myFont;
let points = [];
let points1 = [];
let points2 = [];
let tx1, ty1, tx2, ty2;
let ts1, ts2;

let reverseAnim = false;

function myBezierPoint(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return (u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3);
}

function myBezierTangent(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return 3 * u * u * (p1 - p0) + 6 * u * t * (p2 - p1) + 3 * t * t * (p3 - p2);
}

function myBezierPath(start, end, a1, a2, L1 = 100, L2 = 100, steps = 100) {
  const path = [];
  const { x: x0, y: y0 } = start;
  const { x: x3, y: y3 } = end;

  const x1 = x0 + L1 * Math.cos(a1);
  const y1 = y0 + L1 * Math.sin(a1);
  const x2 = x3 - L2 * Math.cos(a2);
  const y2 = y3 - L2 * Math.sin(a2);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = myBezierPoint(x0, x1, x2, x3, t);
    const y = myBezierPoint(y0, y1, y2, y3, t);
    const dx = myBezierTangent(x0, x1, x2, x3, t);
    const dy = myBezierTangent(y0, y1, y2, y3, t);
    const a = Math.atan2(dy, dx);
    path.push({ x, y, a });
  }
  return path;
}

function compare(a, b) {
  return a.y > b.y ? 1 : -1;
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  
  myFont = await loadFont("https://cdn.jsdelivr.net/gh/google/fonts@master/ofl/stick/Stick-Regular.ttf");

  let haiku1 = [
    "古  蛙  水", 
    "池  飛  の", 
    "や  び  音",
    "    込    ",
    "    む    "
  ];

  let haiku2 = [
    "O velho lago",
    "um sapo salta",
    "o som da água",
    "", 
    ""
  ];

  ts1 = width / 12; 
  ts2 = width / 18; 
  tx1 = width / 5;  
  ty1 = height / 5; 
  tx2 = width / 12; 
  ty2 = height / 3; 

  for (let i = 0; i < 5; i++) {
    // O quarto parâmetro agora define explicitamente o tamanho da fonte (ts1 e ts2)
    points1 = points1.concat(
      myFont.textToPoints(haiku1[i], tx1, ty1 + (ts1 * i * 0.9), ts1, { sampleFactor: 0.2 })
    );
    points2 = points2.concat(
      myFont.textToPoints(haiku2[i], tx2, ty2 + (i * ts2), ts2, { sampleFactor: 0.2 })
    );
  }

  points1.sort(compare);
  points2.sort(compare);

  let p2 = 0;
  let looped = false;
  
  for (let p1 = 0; p1 < points1.length; p1++) {
    points.push({
      x1: points1[p1].x, 
      y1: points1[p1].y, 
      a1: points1[p1].alpha || 0,
      x2: points2[p2].x, 
      y2: points2[p2].y, 
      a2: points2[p2].alpha || 0,
    });
    p2++;
    if (p2 >= points2.length) {
      p2 = 0;
      looped = true; 
    }
  }

  if (!looped) {
    let p1 = 0;
    for (let p2Aux = p2; p2Aux < points2.length; p2Aux++) {
      points.push({
        x1: points1[p1].x, 
        y1: points1[p1].y, 
        a1: points1[p1].alpha || 0,
        x2: points2[p2Aux].x, 
        y2: points2[p2Aux].y, 
        a2: points2[p2Aux].alpha || 0,
      });
      p1++;
      if (p1 >= points1.length) {
        p1 = 0;
      }
    }
  }

  for (let p = 0; p < points.length; p++) {
    points[p].curvePath = myBezierPath(
      { x: points[p].x1, y: points[p].y1 },
      { x: points[p].x2, y: points[p].y2 },
      points[p].a1,
      points[p].a2,
      105, 105, 600
    );
  }
}

function draw() {
  if (!myFont || points.length === 0) {
    background(15, 15, 20);
    fill(200);
    textSize(24);
    textAlign(CENTER, CENTER);
    text("A processar escala do texto...", width / 2, height / 2);
    return;
  }

  background(15, 15, 20);

  for (const pt of points) {
    if (pt.startTime == undefined) {
      pt.startTime = floor(frameCount + pt.x1 / 10 + 30 * noise(pt.y1));
    }
    if (pt.endTime == undefined) {
      pt.endTime = pt.startTime + random(150, 220);
    }

    let ii;
    if (!reverseAnim) {
      ii = floor(map(frameCount, pt.startTime, pt.endTime, 0, pt.curvePath.length - 1, true));
    } else {
      ii = floor(map(frameCount, pt.startTime, pt.endTime, pt.curvePath.length - 1, 0, true));
    }

    pt.x = pt.curvePath[ii].x;
    pt.y = pt.curvePath[ii].y;
    pt.a = pt.curvePath[ii].a;

    let l = floor(width / 40); 

    push();
    translate(pt.x, pt.y);
    rotate(pt.a); 
    
    // Rastro da partícula
    strokeWeight(0.5);
    stroke(100, 200, 255, 30); 
    line(-l, 0, l, 0);

    // Núcleo iluminado
    strokeWeight(1.5); 
    stroke(180, 230, 255, 220); 
    line(-1, 0, 1, 0);
    pop();
  }

  if (frameCount > 0 && frameCount % 300 == 0) {
    reverseAnim = !reverseAnim;
    for (const pt of points) {
      pt.startTime = undefined;
      pt.endTime = undefined;
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}