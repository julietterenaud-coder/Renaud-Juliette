let imgListe = [];
let compteur = 0; 
let gomme =0;
let imgMasque = [];
let stroke;

function preload(){
for (let i = 1; i <3; i++) {//importer les images
	imgListe[i-2]=loadImage('stroke/stroke ('+i+').png');   
	}   

  for (let i = 1; i <4; i++) {//importer les images masque\masque 6.png
	imgMasque[i-1]=loadImage('masque/masque ('+i+').png');   
	}   
}

function setup() {
		imageMode(CENTER)
		createCanvas(windowWidth,windowHeight);
		for (let i = 0; i <imgListe.length; i++) {//redimensionner
       imgListe[i].resize(0,100) //choisir la taille ici
	}
  	for (let i = 0; i <imgMasque.length; i++) {//redimensionner
       imgMasque[i].resize(0,height/1.5) //choisir la taille ici

}

}

function draw(){
  //background(255)
  tint(100,250,250)
  image(imgListe[compteur],mouseX,mouseY)
  //noTint()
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