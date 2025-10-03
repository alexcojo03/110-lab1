import Konva from 'konva';

// first we need to create a stage
const stage = new Konva.Stage({
  container: 'container',
  width: window.innerWidth,
  height: window.innerHeight
});

// then create layer
const layer = new Konva.Layer();
stage.add(layer);

const lemon = new Konva.Line({
  offsetX: 300,
  offsetY: 100,
  x: stage.width()/ 2,
  y: stage.height()/ 2,
  points: [280, 140, 250, 120, 230, 110, 250, 100, 250, 100, 290, 70, 350, 100, 370, 110, 350, 120, 320, 150, 300, 150],
  fill: 'yellow',
  stroke: 'black',
  strokeWidth: 5,
  closed: true,
  // round butt or square
  tension: 0.3,
  draggable: true
});

// Change mous to point to select
lemon.on('mouseover', (e) => {
  e.target.getStage().container().style.cursor = 'pointer';
});

lemon.on('mouseout', (e) => {
  e.target.getStage().container().style.cursor = 'default';
});

const angularSpeed = 270;
const anim = new Konva.Animation(function(frame) {
const period = 1000;
const rotateTime = Math.sin(frame.time * 4 * Math.PI / period);
const angleDiff = (rotateTime * angularSpeed) / 100;
lemon.rotate(angleDiff);
}, layer);


lemon.on('mousedown', (e) => {
  lemon.scale({x: 1.5, y: 1.5});
  anim.start();
});

lemon.on('mouseup', (e) => {
  lemon.scale({x: 1, y: 1});
  anim.stop();
});


// add the shape to the layer
layer.add(lemon);

// add the layer to the stage
stage.add(layer);

