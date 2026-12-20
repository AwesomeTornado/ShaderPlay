// a shader variable
let texcoordShader;

$(".draggable").draggable();

let redCircle = document.getElementById("redCircle");
let redCircle = document.getElementById("greenCircle");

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
    let red_x = parseFloat(redCircle.style.left);
    let red_y = parseFloat(redCircle.style.top);
    texcoordShader.setUniform('redCircle', [red_x, red_y]);
    // rect gives us some geometry on the screen
    rect(0,0,width, height);
}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}