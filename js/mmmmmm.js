let x;
let y;
let pinceau;
let x1;
let y1;
let stroke;
let y2;
let x2;
let imgListe = [];
//let imgListe1 = [];d
let compteur = 0;

function preload(){
    for (let i = 1; i <= 3; i++) {
        imgListe.push(loadImage('ppinceaux/pinceaux ('+i+').png'));
    }
    // for (let j = 1; j <= 2; j++) {
        // imgListe1.push(loadImage('stroke/stroke ('+i+').png`));
    }
   // pinceaux = loadImage("ppinceaux/pinceaux (3).png");
   //stroke = loadImage("stroke/stroke (1).png");
// }
function setup() {
    createCanvas(windowWidth,windowHeight);
    background(25);
   //pinceau.resize(90,0)
    angleMode(DEGREES);
  x=width/2; //coordonnées de départ
  y =height/2;//coordonées de départ
  x1=width/2; //coordonnées de départ
  y1 =height/2;//coordonées de départ
  

}

function draw() {
  let pinceau=imgListe[compteur];
 //background(25)

 push()
 translate(width/2,height/2)
 rotate(noise(frameCount*0.001)*360)
 image(imgListe[compteur],80,10)
 //tint(200,100,200,50)
 
 pop()

  push()
 translate(width/2,height/2)
 rotate(mouseY)
 image(imgListe[compteur],80,500)
 //tint(200,200,200,200)
 
 pop()
// image(imgListe1[compteur],0,0)
     let step = 20;//taille des "pas" à chaque draw
    x+=random(-step,step)
    y+=random(-step,step)
   //  image(pinceau,x,y)
      
   let  x1=noise(800+frameCount*0.01)*width/2
   let y1=noise(100+frameCount*0.01)*height/2
	//  image(stroke,x,y)
     
//nouveau calcul de coordonnées avec des seeds différentes : 
  let  x2=noise(800+frameCount*0.01)*width
  let y2=noise(frameCount*0.01)*height
  tint(255,100,200,10)
  //image(pinceau,x1,y1)
  // image(stroke,x2,y2)
}
function mousePressed(){
        compteur++
        if(compteur>imgListe.length-1){
                compteur=0;
        }
      }
//function keyPressed() {
  //if (key === 'a' || key === 'a') { // changer d'image avec la touche a
   // compteur++
     //   if(compteur>imgListe1.length-1){
    //            compteur=0;}}}