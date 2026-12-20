// a shader variable
let texcoordShader;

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
    // rect gives us some geometry on the screen
    rect(0,0,width, height);
}

async function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}
