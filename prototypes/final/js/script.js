/**
 * The Dreamkeeper's Door
 * Sarah-Maude Roy
 * 
 * An interactive piece that builds a random, illustrated dream every time you click.
 * Each dream combines a place (above the clouds, an enchanted forest, deep beneath
 * the ocean, magical snow), a large central object that floats gently (a whale, a
 * clock, a moon, a butterfly or a pair of mirrors) and a group of smaller magical objects
 * scattered in the air or on the ground.
 * 
 * A magical door is always at the center of the scene, waiting to be unlocked.
 * 
 * The content of each category is loaded from a JSON file.
 * 
 * Uses:
 * p5.js
 * https://p5js.org/
 */

"use strict";

// Stores all the dreams loaded from the JSON file
let dreams = null;

// Stores the dream currently displayed on the canvas
let currentDream = null;

// The hidden key 
let hiddenKey = { x: 0, y: 0, found: false, dragging: false };

// The door knob position on the canvas
let doorKnob = { x: 1048, y: 640 };

// Door opening: 0 = closed, 1 = fully open
let doorOpen = 0;
// True while the door is opening after the key overlap
let doorOpening = false;

/**
 * Loads the dreams from the JSON file.
 */
async function preload() {
    dreams = await loadJSON("assets/data/dreams.json");
}

/**
 * Creates the canvas and generates the first dream.
*/
async function setup() {
    createCanvas(2000, 800);

    await preload();

    // Generates the first random dream
    generateDream();
}

/**
 * Randomly selects one element from each category of the JSON, creates the background elements and hides the key.
 */
function generateDream() {
    // Random positions for the background decoration (clouds, trees, bubbles)
    let decor = [];
    for (let i = 0; i < 10; i++) {
        decor.push({ x: random(width), y: random(height * 0.7), size: random(50, 140) });
    }

    currentDream = {
        location: random(dreams.locations),
        object: random(dreams.objects),
        object2: random(dreams.objects2),
        object3: random(dreams.objects3),
        decor: decor,
    };

    // Hide the key somewhere new
    hiddenKey.x = random(100, 1900);
    hiddenKey.y = random(100, 600);
    hiddenKey.found = false;
    hiddenKey.dragging = false;
}

/**
 * Displays the current dream on the canvas.
 */
function draw() {
    // Changes the background according to the dream location
    background(currentDream.location.background);
    drawLocation(currentDream);

    // The door opens a little more every frame. Once it is fully open, it close again.
    if (doorOpening) {
        doorOpen += 0.02;
        if (doorOpen >= 1) {
            doorOpen = 0;
            doorOpening = false;
            generateDream();
        }
    }

    // Permanent door
    drawDoor();

    // Small objects floating
    drawObject2(currentDream);

    // Small objects on the ground
    drawObject3(currentDream);

    // The main object floats gently up and down
    // The origin is moved to the center, so its shapes are drawn around (0, 0).
    push();
    translate(width / 2, 350 + sin(frameCount * 0.03) * 12);
    drawObject(currentDream);
    pop();

    // The key follows the mouse while it is held
    if (hiddenKey.dragging) {
        hiddenKey.x = mouseX;
        hiddenKey.y = mouseY;
    }

    // The hidden key
    drawKey();
}

/**
 * Grabs the key if the mouse is pressed on it
 */
function mousePressed() {
    if (dist(mouseX, mouseY, hiddenKey.x, hiddenKey.y) < 40) {
        hiddenKey.found = true;
        hiddenKey.dragging = true;
    }
}

/**
 * If the key is dropped on the door knob, the door opens.
 */
function mouseReleased() {
    hiddenKey.dragging = false;

    if (dist(hiddenKey.x, hiddenKey.y, doorKnob.x, doorKnob.y) < 40) {
        doorOpening = true;
    }
}

/**
 * Draws the background scene for the dream's location
 */
function drawLocation(dream) {
    noStroke();

    if (dream.location.type === "clouds") {
        fill(255, 255, 255, 200);
        for (let d of dream.decor) {
            ellipse(d.x, d.y, d.size * 1.5, d.size * 0.6); // clouds
            ellipse(d.x + d.size * 0.3, d.y - d.size * 0.15, d.size, d.size * 0.6);
        }
    } else if (dream.location.type === "forest") {
        fill(60, 40, 30);
        rect(0, 650, width, 150); // ground
        for (let d of dream.decor) {
            fill(70, 40, 25);
            rect(d.x - 8, 650 - d.size * 0.5, 16, d.size * 0.5); // trunk
            fill("rgb(3, 50, 30)");
            triangle(d.x - d.size * 0.4, 650 - d.size * 0.4,
                d.x + d.size * 0.4, 650 - d.size * 0.4,
                d.x, 650 - d.size * 1.4); // leaves
        }
    } else if (dream.location.type === "ocean") {
        noFill();
        stroke(255, 255, 255, 180);
        strokeWeight(2);
        for (let d of dream.decor) {
            ellipse(d.x, d.y, d.size * 0.4); // bubbles
        }
        noStroke();
        fill(156, 135, 72);
        rect(0, 720, width, 80); // sand
    } else if (dream.location.type === "snow") {
        fill(255, 255, 255);
        noStroke();
        for (let d of dream.decor) {
            ellipse(d.x, d.y, 4); // stars
        }
        noStroke();
        fill(255, 255, 255);
        ellipse(500, 950, 1600, 450); // mountains
        ellipse(1500, 950, 1600, 450);
    }
}

/**
 * Draws a permanent magical door
 * When doorOpen goes from 0 to 1, the door opens.
 */
function drawDoor () {
    push();
    translate(1000, 760); // centered 
    scale(1.2)
    noStroke();

    // Magical glow
    let pulse = sin(frameCount * 0.05) * 12;
    for (let i = 0; i < 5; i++) {
        fill(190, 130, 255, 40);
        ellipse(0, -140, 170 + i * 35 + pulse, 300 + i * 35 + pulse);
    }

    // Magical light on the floor
    fill(200, 150, 255, 80);
    ellipse(0, 0, 200, 25);

    // Frame
    fill("#2b1450");
    rect(-72, -232, 144, 232);
    arc(0, -232, 144, 144, PI, TWO_PI);

    // Dark behind the door
    fill(0, 0, 0);
    rect(-60, -220, 120, 220);
    arc(0, -220, 120, 120, PI, TWO_PI);

    // The door gets narrower as it opens
    push();
    translate(-60, 0);
    scale(1 - doorOpen, 1);
    translate(60, 0);

    // Door
    fill("#6a3fb5");
    rect(-60, -220, 120, 220);
    arc(0, -220, 120, 120, PI, TWO_PI);

    // Panels
    fill("#7d52c9");
    rect(-45, -170, 40, 70);
    rect(5, -170, 40, 70);
    rect(-45, -85, 40, 60);
    rect(5, -85, 40, 60);

    // Glowing star 
    fill(255, 240, 150, 120 + sin(frameCount * 0.08) * 80);
    ellipse(0, -275 + 60, 30, 30);
    fill("#fff3a0");
    ellipse(0, -215, 12, 12);

    // Golden knob
    fill("#d4af37");
    ellipse(40, -100, 14, 14);

    pop();

    // Twinkling sparkles around the door
    let twinkle = 150 + sin(frameCount * 0.1) * 100;
    fill(255, 255, 255, twinkle);
    ellipse(-95, -200, 8, 8);
    ellipse(100, -150, 6, 6);
    ellipse(-110, -80, 5, 5);
    ellipse(95, -250, 7, 7);
    ellipse(-80, -270, 5, 5);

    pop();
}

/**
 * Draws the second objects (small magical things floating in the air).
 */
function drawObject2(dream) {

    if (dream.object2.shape === "lantern") {
        drawLantern(150, 140, 0.8);
        drawLantern(400, 260, 1);
        drawLantern(620, 110, 0.7);
        drawLantern(850, 220, 0.9);
        drawLantern(1150, 120, 0.75);
        drawLantern(1400, 250, 1);
        drawLantern(1650, 160, 0.8);
        drawLantern(1880, 230, 0.7);

    } else if (dream.object2.shape === "feather") {
        drawFeather(250, 180, 1);
        drawFeather(560, 300, 0.8);
        drawFeather(1440, 200, 0.9);
        drawFeather(1750, 320, 1);

    } else if (dream.object2.shape === "crystal") {
        drawCrystal(250, 300, 0.7);
        drawCrystal(425, 405, 0.75);
        drawCrystal(560, 290, 0.6);
        drawCrystal(780, 405, 0.75);
        drawCrystal(950, 250, 0.7);
        drawCrystal(1220, 420, 0.7);
        drawCrystal(1350, 210, 0.6);
        drawCrystal(1550, 300, 0.6);
        drawCrystal(1750, 205, 0.8);
       

    } else if (dream.object2.shape === "mushroom") {
        drawMushroom(150, 735, 0.7);
        drawMushroom(330, 755, 0.8);
        drawMushroom(520, 725, 0.6);
        drawMushroom(700, 760, 0.75);
        drawMushroom(820, 740, 0.65);
        drawMushroom(1180, 750, 0.7);
        drawMushroom(1300, 730, 0.6);
        drawMushroom(1480, 760, 0.8);
        drawMushroom(1700, 740, 0.65);
        drawMushroom(1860, 755, 0.75);

    } else if (dream.object2.shape === "teacup") {
        drawTeacup(200, 200, 0.9);
        drawTeacup(700, 330, 0.8);
        drawTeacup(1300, 260, 1);
        drawTeacup(1800, 190, 0.8);
    }
}

/**
 * Draws the third objects (small magical things standing on the ground).
 */
function drawObject3(dream) {

    if (dream.object3.shape === "mushroom") {
        drawMushroom(150, 735, 0.7);
        drawMushroom(330, 755, 0.8);
        drawMushroom(520, 725, 0.6);
        drawMushroom(700, 760, 0.75);
        drawMushroom(820, 740, 0.65);
        drawMushroom(1180, 750, 0.7);
        drawMushroom(1300, 730, 0.6);
        drawMushroom(1480, 760, 0.8);
        drawMushroom(1700, 740, 0.65);
        drawMushroom(1860, 755, 0.75);

    } else if (dream.object3.shape === "flower") {
        drawFlower(120, 760, 0.9);
        drawFlower(260, 785, 1);
        drawFlower(400, 750, 0.8);
        drawFlower(560, 780, 1);
        drawFlower(700, 745, 0.8);
        drawFlower(820, 775, 0.9);
        drawFlower(1180, 770, 0.9);
        drawFlower(1310, 745, 0.8);
        drawFlower(1450, 785, 1);
        drawFlower(1600, 755, 0.85);
        drawFlower(1740, 780, 1);
        drawFlower(1880, 750, 0.8);

    } else if (dream.object3.shape === "candle") {
        drawCandle(140, 765, 0.9);
        drawCandle(300, 785, 1);
        drawCandle(470, 750, 0.8);
        drawCandle(640, 780, 1);
        drawCandle(800, 755, 0.85);
        drawCandle(1200, 775, 0.9);
        drawCandle(1370, 750, 0.8);
        drawCandle(1540, 785, 1);
        drawCandle(1710, 760, 0.85);
        drawCandle(1870, 780, 0.9);
    }
}

/** 
 * Draws a glowing lantern that floats up and down
 */
function drawLantern(x, y, s = 1) {
    push();
    // floating movement 
    translate(x, y + sin(frameCount * 0.03 + x) * 12);
    scale(s);
    noStroke();

    // glow
    for (let i = 0; i < 4; i++) {
        fill(255, 200, 100, 18);
        ellipse(0, 0, 110 + i * 25 + sin(frameCount * 0.06) * 8, 110 + i * 25 + sin(frameCount * 0.06) * 8);
    }

    // Handle
    noFill();
    stroke("#d4af37");
    strokeWeight(3);
    arc(0, -55, 40, 40, PI, TWO_PI);
    noStroke();

    // Caps and body
    fill("#d4af37");
    rect(-22, -55, 44, 10);
    rect(-22, 35, 44, 10);
    fill(255, 220, 140, 230);
    rect(-18, -45, 36, 80);
    
    // Flame
    fill("#ff9a3c");
    ellipse(0, 5, 14, 24);
    fill("#fff3a0");
    ellipse(0, 8, 7, 12);

    pop();
}

/**  
 * Draws a feather that floats up and down.
*/
function drawFeather(x, y, s = 1) {
    push();
    translate(x, y + sin(frameCount * 0.03 + x) * 12);
    scale(s);
    noStroke();
    rotate(-PI / 8);

    // feather
    fill("#e9d5ff");
    ellipse(0, 0, 50, 160);
    fill("#d4b3ff");
    ellipse(-8, 10, 30, 120);
    fill("#ff7ad9");
    ellipse(0, -50, 20, 40);

    // Quill
    stroke("#951370");
    strokeWeight(3);
    line(0, -80, 0, 110);

    pop();
}

/**  
 * Draws a glowing crystal that floats up and down.
*/
function drawCrystal(x, y, s = 1) {
    push();
    translate(x, y + sin(frameCount * 0.03 + x) * 12);
    scale(s);
    noStroke();

    // Glow
    fill(200, 122, 255, 25 + sin(frameCount * 0.05) * 15);
    ellipse(0, 0, 170, 170);

    // Facets
    fill("#c87aff");
    triangle(-40, -10, 0, -90, 40, -10);
    fill("#b95be8");
    quad(-40, -10, 40, -10, 25, 60, -25, 60);
    fill("#913fc4");
    triangle(-25, 60, 25, 60, 0, 95);

    // Shine
    fill(255, 255, 255, 90);
    triangle(-40, -10, 0, -90, 0, -10);

    pop();
}

/**  
 * Draws a teacup on a saucer with steam and it floats up and down.
*/
function drawTeacup(x, y, s = 1) {
    push();
    translate(x, y + sin(frameCount * 0.03 + x) * 12);
    scale(s);
    noStroke();

    // Steam
    fill(255, 255, 255, 90);
    for (let i = 0; i < 3; i++) {
        ellipse(-15 + i * 15 + sin(frameCount * 0.05 + i) * 5, -25 - i * 18, 14, 14);
    }

    // Saucer
    fill("#d8d2b8");
    ellipse(0, 50, 120, 14);

    // Cup
    fill("#f5ecd0");
    arc(0, 0, 90, 90, 0, PI, CHORD);

    // Gold band
    fill("#d4af37");
    rect(-43, 8, 86, 6);

    // Handle
    noFill();
    stroke("#f5ecd0");
    strokeWeight(6);
    arc(45, 18, 36, 30, -HALF_PI, HALF_PI);

    pop();
}

/**  
 * Draws a glowing mushroom.
*/
function drawMushroom(x, y, s = 1) {
    push();
    translate(x, y);
    scale(s);
    noStroke();

    // Glow
    fill(150, 255, 200, 25 + sin(frameCount * 0.05) * 12);
    ellipse(0, 0, 190, 160);

    // Stem
    fill("#decc95");
    rect(-15, 0, 30, 60);

    // Cap
    fill("#9a0505");
    arc(0, 5, 150, 120, PI, TWO_PI);
    rect(-75, 3, 150, 6);

    // Spots
    fill("white");
    ellipse(-30, -25, 22, 22);
    ellipse(25, -35, 16, 16);
    ellipse(40, -10, 12, 12);

    pop();
}

/**  
 * Draws a glowing flower.
*/
function drawFlower(x, y, s = 1) {
    push();
    translate(x, y);
    scale(s);
    noStroke();

    // Stem and leaves
    stroke("#2e8b57");
    strokeWeight(4);
    line(0, 0, 0, -80);
    noStroke();
    fill("#2e8b57");
    ellipse(-14, -30, 26, 12);
    ellipse(14, -45, 26, 12);

    // Glow
    fill(255, 150, 230, 30 + sin(frameCount * 0.05 + x) * 15);
    ellipse(0, -85, 110, 110);

    // Petals
    fill("#f500a3");
    for (let i = 0; i < 6; i++) {
        push();
        translate(0, -85);
        rotate(i * TWO_PI / 6);
        ellipse(0, -18, 16, 32);
        pop();
    }

    // Center
    fill("#f4fc12");
    ellipse(0, -85, 18, 18);

    pop();
}

/** 
 * Draws a candle with a flickering flame.
 */
function drawCandle(x, y, s = 1) {
    push();
    translate(x, y);
    scale(s);
    noStroke();

    // Halo
    fill(255, 200, 100, 22 + sin(frameCount * 0.1 + x) * 8);
    ellipse(0, -72, 110, 110);

    // Holder and wax
    fill("#d4af37");
    ellipse(0, -2, 54, 12);
    fill("#f5ecd0");
    rect(-11, -60, 22, 58);

    // Drip
    ellipse(-11, -54, 8, 16);

    // Flame
    let flicker = sin(frameCount * 0.2 + x) * 2;
    fill("#ff9a3c");
    ellipse(flicker, -73, 12, 24);
    fill("#fff3a0");
    ellipse(flicker, -70, 6, 12);

    pop();
}

/**
 * Draws the main object of the dream.
 * It is called from draw() after moving the origin to the center,
 * so every shape here is drawn around (0, 0) and floats up and down.
 */
function drawObject(dream) {
    
    if (dream.object.shape === "whale") {
        //Whale
        push();
        translate(-60, -150);
        noStroke();

        // Tail
        fill("#09515e");
        triangle(190,-10, 310, -80, 295, 20);   // upper fluke
        triangle(190, 10, 310, 80, 295, -20);     // lower fluke

        // Body
        fill("#09515e");
        ellipse(0, 0, 340, 180);

        // Narrow part of the body leading to the tail
        ellipse(40, 0, 390, 160);

        // Belly 
        fill("#e8f1f8");
        arc(15, 15, 400, 160, 0, PI, CHORD);

        // Lines on the belly
        push();
        strokeWeight(5);
        stroke("#1f8fa3");
        line(-155, 55, 100, 55);
        line(-130, 70, 80, 70);
        line(-85, 85, 60, 85);
        pop();

        // Flipper
        fill("#09515e");
        ellipse(-20, 50, 100, 40);

        // Eye
        fill("black");
        ellipse(-115, -15, 12, 12);
        fill("white");
        ellipse(-113, -17, 4, 4);

        // Water spout
        fill(255, 255, 255);
        ellipse(-20, -125, 14, 22);
        ellipse(-40, -105, 14, 14);
        ellipse(5, -105, 14, 14);

        pop();

    } else if (currentDream.object.shape === "clock") {
        // Grandfather clock
        push();
        translate(-350, 150);
        noStroke();

        // Base
        fill("#4a2c17");
        rect(-70, 150, 140, 30);

        // Main body
        fill("#6b3f1f");
        rect(-55, -60, 110, 215);

        // Glass door on the lower part
        fill("#2e1a0d");
        rect(-35, 55, 70, 85);

        // Pendulum
        stroke("#d4af37");
        strokeWeight(3);
        line(0, 55, 0, 115);
        noStroke();
        fill("#d4af37");
        ellipse(0, 115, 24, 24);

        // Head of the clock
        fill("#4a2c17");
        rect(-65, -150, 130, 100);

        // Roof (triangle on top)
        triangle(-75, -150, 75, -150, 0, -200);

        // Clock face
        fill("#f5ecd0");
        ellipse(0, -100, 85, 85);

        // Hour marks
        fill("black");
        ellipse(0, -137, 5, 5);
        ellipse(37, -100, 5, 5);
        ellipse(0, -63, 5, 5);
        ellipse(-37, -100, 5, 5);

        // Clock hands
        stroke("black");
        strokeWeight(3);
        line(0, -100, 0, -128);   // minute hand
        line(0, -100, 18, -100);  // hour hand
        noStroke();

        // Center dot
        fill("black");
        ellipse(0, -100, 8, 8);

        pop();

    } else if (dream.object.shape === "moon") {
        // Full moon
        push();
        translate(300, -150);
        noStroke();

        // Moon
        fill("#c0c0bf");
        ellipse(0, 0, 320, 320);

        // Craters 
        fill("#cbcbca");
        ellipse(-70, -60, 78, 78);
        ellipse(60, -90, 52, 52);
        ellipse(85, 30, 96, 96);
        ellipse(-40, 70, 62, 62);
        ellipse(-105, 40, 36, 36);
        ellipse(20, -20, 30, 30);

        fill("#8b8b88");
        ellipse(-70, -60, 64, 64);
        ellipse(60, -90, 40, 40);
        ellipse(85, 30, 80, 80);
        ellipse(-40, 70, 48, 48);
        ellipse(-105, 40, 26, 26);
        ellipse(20, -20, 20, 20);

        pop();
        
    } else if (dream.object.shape === "butterfly") {
        // Butterfly
        push();
        translate(-450, 50);
        noStroke();

        // Wings flap by squeezing the width of the wings
        let flap = 0.75 + sin(frameCount * 0.1) * 0.25;

        // Upper wings (big)
        fill("#2c5786");
        ellipse(-80 * flap, -45, 200 * flap, 170);
        ellipse(80 * flap, -45, 200 * flap, 170);

        // Lower wings (smaller)
        fill("#a20676");
        ellipse(-60 * flap, 65, 150 * flap, 110);
        ellipse(60 * flap, 65, 150 * flap, 110);

        // Wing patterns in the middle of the wings
        fill(230, 150, 50);
        ellipse(-85 * flap, -50, 90 * flap, 70);
        ellipse(85 * flap, -50, 90 * flap, 70);
        fill("rgb(255, 214, 160)");
        ellipse(-60 * flap, 65, 66 * flap, 40);
        ellipse(60 * flap, 65, 66 * flap, 40);

        // Body
        fill("#2b1450");
        ellipse(0, 10, 24, 190);

        // Head
        ellipse(0, -90, 30, 30);

        // Antennae
        stroke("#2b1450");
        strokeWeight(3);
        line(-4, -100, -30, -145);
        line(4, -100, 30, -145);
        noStroke();
        fill("#fff3a0");
        ellipse(-30, -145, 10, 10);
        ellipse(30, -145, 10, 10);

        pop();
    }
    else if (dream.object.shape === "mirror") {
        // Two big mirrors on each side of the door
        drawMirror(-350, 203, 0.9);  // left
        drawMirror(350, 203, 0.9);   // right
    }
}

/**
 * Draws an old mirror.
 * x, y = center of the mirror, s = size
 */
function drawMirror(x, y, s = 1) {
    push();
    translate(x, y);
    scale(s);
    noStroke();

    // Base block
    fill("#5a4010");
    rect(-110, 165, 220, 32);

    // Outer frame (dark arched top)
    fill("#4a3410");
    rect(-100, -170, 200, 340);
    arc(0, -170, 200, 200, PI, TWO_PI);

    // Gold layer
    fill("#a8842a");
    rect(-92, -170, 184, 335);
    arc(0, -170, 184, 184, PI, TWO_PI);

    // Dark rim around the glass
    fill("#5a4010");
    rect(-74, -170, 148, 335);
    arc(0, -170, 148, 148, PI, TWO_PI);

    // Ornament dots along the sides of the frame
    fill("#d9b84a");
    for (let oy = -150; oy <= 150; oy += 50) {
        ellipse(-83, oy, 10, 10);
        ellipse(83, oy, 10, 10);
    }

    // Ornament dots following the arch
    for (let i = 1; i < 6; i++) {
        let a = PI + i * PI / 6;
        ellipse(cos(a) * 83, -170 + sin(a) * 83, 10, 10);
    }

    // Crown on top of the arch
    fill("#a8842a");
    triangle(-20, -262, 20, -262, 0, -300);
    ellipse(0, -300, 16, 16);
    triangle(-45, -250, -25, -250, -42, -280);
    triangle(25, -250, 45, -250, 42, -280);

    // Glass 
    fill("#8e9fae");
    rect(-66, -170, 132, 330);
    arc(0, -170, 132, 132, PI, TWO_PI);

    // Light streaks on the glass
    fill(255, 255, 255, 75);
    quad(-50, -150, -28, -150, 22, 100, 0, 100);
    quad(-18, -150, -8, -150, 42, 100, 32, 100);

    pop();
}

/**
 * Draws the key that only appears when the mouse is close
 */
function drawKey() {
    // Distance between the mouse and key
    let d = dist(mouseX, mouseY, hiddenKey.x, hiddenKey.y);

    if (d < 120 || hiddenKey.found) {
        push();
        // Ring
        noFill();
        stroke("#d4af37");
        strokeWeight(6);
        ellipse(hiddenKey.x - 20, hiddenKey.y, 25, 25);
        
        // Shaft and teeth
        noStroke();
        fill("#d4af37");
        rect(hiddenKey.x - 8, hiddenKey.y - 3, 50, 6);
        rect(hiddenKey.x + 25, hiddenKey.y + 3, 5, 10);
        rect(hiddenKey.x + 34, hiddenKey.y + 3, 5, 7);
        pop();
    }
}