let imgListe = []; // Créer une variable pour stocker les images
//let newCanvas
let compteur = 0; 
let gomme = 0;
//let calque;
//let masqueListe = []; // Créer une variable pour stocker les masques
// Charger les images dans preload
let x;
let y;

function preload() {
    for (let i = 1; i < 6; i++) {
        let img = loadImage('ref/drawi ('+i+').png'); // Charger les pinceaux
        imgListe.push(img); // Ajouter chaque image au tableau imgListe
    }
 //for (let i = 1; i < 3; i++) {
   //  masqueListe[i-1]=loadImage('masque/masque ('+i+').png'); // Charger les masques
       // Ajouter chaque masque au tableau masqueListe
   // }
}
function setup() {   
   // angleMode(DEGREES)
    createCanvas(windowWidth, windowHeight);
    imageMode(CENTER);
    // Redimensionner chaque image du tableau
    for (let i = 0; i < imgListe.length; i++) {
        imgListe[i].resize(random(10,200), 100); // Redimensionner à une hauteur de 100 pixels
    }
   // for (let i = 0; i < masqueListe.length; i++) {
   //     masqueListe[i].resize(0, height); // Redimensionner les masques à une hauteur de 100 pixels
   // }
    background(205, 255, 225);
    //image(masqueListe[1],width/2,height/2);
    
    // Créer un calque de dessin
 //newCanvas = createGraphics(width, height); //création d'un nouvel espace de dessin stockée dans la variable new canvas
//newCanvas.background(20,250,20)//choisircouleur de votre masque
//newCanvas.blendMode(REMOVE)//Sélectionner le mode de fusion qui permet d'effacer
//newCanvas.imageMode(CENTER);
//newCanvas.image(masqueListe[1], width/2,height/2); // afficher une des images de la liste au centre

let  x=noise(800+frameCount*0.01)*width
   let y=noise(frameCount*0.01)*height
	// image(newCanvas,x,y)
   
   //calque.clear(); // Initialiser avec un fond transparent
}
function draw() { 
    //background(255); // Fond blanc
   // blendMode(BLEND);
    
      
     let step = 20;//taille des "pas" à chaque draw
     let  x=noise(800+frameCount*0.001)*width
   let y=noise(frameCount*0.01)*height
    // image(newCanvas,x,y)
    // Dessiner le calque
   // background(255, 55, 25);
 //  image(newFeuille,width/2,height/2)
    // Afficher le pinceau actuel à la position de la souris
    image(imgListe[compteur], mouseX, mouseY);
    tint(255,250,250);
    //  image(newCanvas,width/2,height/2);
     // push();
   // translate(width/2,height/2);

  
    push();
    translate(width/2,height/2);
    rotate(noise(frameCount*0.02)*360);
    
        image(imgListe[4],0,-400);
    pop();
 
}
// Lorsqu'on clique avec la souris
function mousePressed() { 
    // Dessiner l'image du pinceau sur le calque à la position de la souris
    //calque.image(imgListe[compteur], mouseX, mouseY);
    // Passer au pinceau suivant à chaque clic
    compteur++;
    if (compteur > imgListe.length - 1) {
        compteur = 0; // Réinitialiser au premier pinceau si on dépasse
    }
}
// Lorsqu'on appuie sur une touche
function keyPressed(){
    
  if (key === 'g' || key === 'G') { // Touche G pour gomme
    gomme = gomme === 0 ? 1 : 0;
    if (gomme === 1) {
        blendMode(BLEND);
        } else {
        blendMode(REMOVE);
        }
        }
}
