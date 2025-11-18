let x;
let y;
let pinceau;
let x1;
let y1;
let x2;
let y2;


function preload(){
        pinceau=loadImage("ppinceaux/pinceaux (3).png")
}
function setup() {
    createCanvas(windowWidth, windowHeight);
    background(255);
   pinceau.resize(90,0)
   imageMode(CENTER);
  x=100; //coordonnées de départ
  y =height/2;//coordonées de départ

}

function draw() {
    let step = 20;//taille des "pas" à chaque draw
    x+=random(-step,step)
    y+=random(-step,step)
     image(pinceau,x,y)

}