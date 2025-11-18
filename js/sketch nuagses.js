let imgListe = [];
let compteur = 0; 
let gomme =0;
let imgMasque = [];

let newFeuille;

function preload(){
for (let i = 1; i <8; i++) {//importer les images
	imgListe[i-1]=loadImage('nuage/nuages ('+i+').png');   
	}   

  for (let i = 1; i <9; i++) {//importer les images masque\masque 6.png
	imgMasque[i-1]=loadImage('masque/masque ('+i+').png');   
	}   
}

function setup() {
		imageMode(CENTER)
		createCanvas(windowWidth,windowHeight);
		for (let i = 0; i <imgListe.length; i++) {//redimensionner
       imgListe[i].resize(100,0) //choisir la taille ici
	}
  	for (let i = 0; i <imgMasque.length; i++) {//redimensionner
       imgMasque[i].resize(0,height/2) //choisir la taille ici

}
newFeuille = createGraphics(width,height)
newFeuille.background(255,255,255);
newFeuille.blendMode(REMOVE);
newFeuille.imageMode(CENTER)
newFeuille.image(imgMasque[1],width/2,height/2)
}

function draw(){
  //background(255)
  tint(0,255,0)
  image(imgListe[compteur],mouseX,mouseY)
  noTint()
 image(newFeuille,width/2,height/2)
}

function mousePressed(){ // changer d'image au clic
				compteur++ 
	   if(compteur>imgListe.length-1){
        compteur = 0;
        }
}


function keyPressed(){ /// mode gomme ou dessin 
          if(gomme == 1){
                gomme =0
                blendMode(BLEND)
        }else{
                gomme = 1
                blendMode(REMOVE)
        }
}