// a shader variable
let texcoordShader;

$(".draggable").draggable();

let redCircle = document.getElementById("redCircle");
let greenCircle = document.getElementById("greenCircle");
let blueCircle = document.getElementById("blueCircle");
let center = document.getElementById("center");

async function setup() {
    // load the shader
    texcoordShader = await loadShader('texcoord.vert', 'texcoord.frag');
    // shaders require WEBGL mode to work
    createCanvas(windowWidth, windowHeight, WEBGL);
    noStroke();
}

async function draw() {
    // shader() sets the active shader with our shader
    shader(texcoordShader);

    texcoordShader.setUniform('resolution', [width, height]);
    let red_x = parseFloat(redCircle.style.left) + 10;
    let red_y = parseFloat(redCircle.style.top) + 10;
    texcoordShader.setUniform('redCircle', [red_x, red_y]);
    let green_x = parseFloat(greenCircle.style.left) + 10;
    let green_y = parseFloat(greenCircle.style.top) + 10;
    texcoordShader.setUniform('greenCircle', [green_x, green_y]);
    let blue_x = parseFloat(blueCircle.style.left) + 10;
    let blue_y = parseFloat(blueCircle.style.top) + 10;
    texcoordShader.setUniform('blueCircle', [blue_x, blue_y]);
    center.style.left = (width - 20)/ 2 + 'px';
    center.style.top = (height - 20) / 2 + 'px';
    // rect gives us some geometry on the screen
    rect(0,0,width, height);
}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}