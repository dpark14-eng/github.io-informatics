function setup() 
{
  createCanvas(400, 400);
  background("black");
  colorMode(HSB, 360, 100, 100); // Set the color mode to Hue Saturation Brightness

  translate(width/2, height/2); //move to center
  angleMode(DEGREES); //makes it easier to work with rotations

  let rotationPerLoop = 30; // how much should we rotate each loop?

  // How much do we rotate the square each step?
  for (let currentRotation = 0; currentRotation < 360; currentRotation += rotationPerLoop)
  {   
    fill(currentRotation, 100, 100);
    circle(150, 0, 50); // draw a circle (offset from center)
    rotate(rotationPerLoop); // similar to translate(), but rotates the coordinate system   
  }  
}
let palette = ["#220901", "#621708", "#941b0c", "#bc3908", "#f6aa1c"]; // Array
let canvasSize = 400;

let tileResolution = 6; // change this for more or fewer tiles

function setup() {  
  createCanvas(canvasSize, canvasSize);  
  
  let tileSize = width / tileResolution; // calculate the size of the tiles
  
  rectMode(CENTER); // draws rectangles from center rather than top left
  background(0);
  
  for (let x = tileSize / 2; x < width; x += tileSize) 
  {
    for (let y = tileSize / 2; y < height; y += tileSize)
    {
      let rand = floor(random(5)); // Floor makes this an integer

      fill(palette[rand]); // Use the random number as an index
      rect(x, y, tileSize);
      
      rand = (rand + 2) % 5; // Remainder operator wraps to beginning of array
      fill(palette[rand]);
      
      let size = tileSize * 0.75; // Triangle bounding size
      triangle(
        x, y - size / 2,          // Top vertex
        x - size / 2, y + size / 2, // Bottom-left vertex
        x + size / 2, y + size / 2  // Bottom-right vertex
      );
    }
  }
}