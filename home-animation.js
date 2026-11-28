let textToShow = "identity design, motion, 3d, graphics, illustration  ";
let fontSize = 10;
let radius = 90;
let angleOffset = 0;
let rotationSpeed = 0.001;
let dragging = false;
let isHoveringCanvas = false;
let myFont;
let canvas;

function preload() {
  myFont = loadFont('/mkudryashova_portfolio/assets/fonts/OmegaUI-Regular.otf');
}

function setup() {
  const w = document.getElementById("home-p5").clientWidth;
  canvas = createCanvas(w, document.getElementById('home-p5').clientHeight);
  radius = Math.min(w * .3, height * .55);
  fontSize = radius / 8;
  pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
  canvas.parent('home-p5');
  document.querySelector('.animation-fallback')?.remove();
  const pauseButton = document.querySelector('.animation-pause');
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const updatePause = () => {
    pauseButton.setAttribute('aria-pressed', String(paused));
    pauseButton.textContent = paused ? 'Запустить анимацию' : 'Остановить анимацию';
  };
  updatePause();
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    if (paused) noLoop(); else loop();
    updatePause();
  });

  canvas.mouseOver(() => {
    isHoveringCanvas = true;
  });

  canvas.mouseOut(() => {
    isHoveringCanvas = false;
    dragging = false;
  });

  textFont(myFont);
  textSize(fontSize);
  textAlign(CENTER, CENTER);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) noLoop();
}

function draw() {
  clear();

  let targetSpeed = 0.004;

  if (isHoveringCanvas && !dragging) {
    targetSpeed = 0.04;
  }

  if (dragging) {
    let diff = mouseX - pmouseX;
    angleOffset += diff * 0.01;
    rotationSpeed = diff * 0.01;
  } else {
    rotationSpeed = lerp(rotationSpeed, targetSpeed, 0.05);
    angleOffset += rotationSpeed;
  }

  let waveAmplitude = 15;
  let waveSpeed = frameCount * 0.05;

  for (let i = 0; i < textToShow.length; i++) {
    let charAngle = angleOffset + (i / textToShow.length) * TWO_PI;

    let x = sin(charAngle) * radius;
    let z = cos(charAngle) * radius;
    let y = sin(charAngle * 2 + waveSpeed) * waveAmplitude;

    let alpha = map(z, -radius, radius, 20, 255);
    let scaleFactor = map(z, -radius, radius, 0.6, 1.3);

    push();
    // Same perspective as the CV ring, rendered without a WebGL dependency.
    const cameraDistance = height / (2 * tan(PI / 6));
    const perspective = cameraDistance / (cameraDistance - z);
    translate(width / 2 + x * perspective, height / 2 + y * perspective);
    scale(scaleFactor * perspective);
    fill(0, alpha);
    noStroke();

    text(textToShow[i], 0, 0);
    pop();
  }
}

function mousePressed() {
  if (isHoveringCanvas) {
    dragging = true;
  }
}

function mouseReleased() {
  dragging = false;
}
function windowResized() {
 const w=document.getElementById('home-p5').clientWidth;
 resizeCanvas(w,document.getElementById('home-p5').clientHeight);
 radius=Math.min(w*.3,height*.55);fontSize=radius/8;textSize(fontSize);redraw();
}
