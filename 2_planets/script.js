// a shader variable
let texcoordShader;

$(".draggable").draggable({
    containment: "body"
});
let screenDirty = 0;
let redCircle = document.getElementById("redCircle");
redCircle.addEventListener("mousemove", invalidateShader);
let left_planet = document.getElementById("left_planet");
let right_planet = document.getElementById("right_planet");

async function setup() {
    // load the shader
    texcoordShader = await loadShader('texcoord.vert', 'texcoord.frag');
    // shaders require WEBGL mode to work
    createCanvas(windowWidth, windowHeight, WEBGL);
    noStroke();
}



async function draw() {
    if(screenDirty > 120)
        return;
    screenDirty += 1;
    // shader() sets the active shader with our shader
    shader(texcoordShader);

    texcoordShader.setUniform('resolution', [width, height]);
    let red_x = parseFloat(redCircle.style.left) + 10;
    let red_y = parseFloat(redCircle.style.top) + 10;
    texcoordShader.setUniform('redCircle', [red_x, red_y]);
    left_planet.style.left = (width - 20)/ 3 + 'px';
    left_planet.style.top = (height - 20) / 3 + 'px';
    right_planet.style.left = 2*(width - 20)/ 3 + 'px';
    right_planet.style.top = 2*(height - 20) / 3 + 'px';
    // rect gives us some geometry on the screen
    rect(0,0,width, height);
}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}

function invalidateShader(e){
    screenDirty = 0;
}