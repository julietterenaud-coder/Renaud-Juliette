let imgListe = []; //créer une variable pour stocker l'image
let compteur = 0; 
let gomme= 0;
let calque;
let x;
let y;


//charger l'image
function preload() {
for (let i = 1 ; i <4; i++) { imgListe [i - 1] = loadImage('ppinceaux/ppinceaux(' + i + ').png');
    print(" Chargement de :", path);

    imgListe[i - 1] = loadImage(`ppinceaux/pinceaux (${i}).png`);
  }
}


function setup() {   
	pixelDensity(2)
		createCanvas(windowWidth,windowHeight);
                imageMode(CENTER);

		for (let i = 0; i <imgListe.length; i++) {//redimensionner
       imgListe[i].resize(0,100); //choisir la taille ici
	}
        calque=createGraphics(width, height);//calque dessin
        calque.imageMode(CENTER);
        calque.clear();//transparent
}

function draw(){ 
        background(255)

        image(calque,width/2,height/2);
        tint(255, 150);

  image(imgListe[compteur],mouseX,mouseY);
  noTint();
	
}
function mouseDragged(){
        if(gomme===1){
                calque.erase();
        }else{
                calque.noErase();
        }  
}
function mousePressed(){
        compteur++
        if(compteur>imgListe.length-1){
                compteur=0;
        }
}
function keyPressed() {
  if (key === 'g' || key === 'G') { // Touche G pour gomme
    gomme = gomme === 0 ? 1 : 0;
    if (gomme === 1) {
        blendMode(BLEND);
        } else {
        blendMode(REMOVE);
        }
  }
}
