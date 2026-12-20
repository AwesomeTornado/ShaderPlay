precision mediump float;

// this is the same variable we declared in the vertex shader
// we need to declare it here too!
varying vec2 vTexCoord;

uniform vec2 resolution;

void main() {

  // copy the vTexCoord
  // vTexCoord is a value that goes from 0.0 - 1.0 depending on the pixels location
  // we can use it to access every pixel on the screen
  vec2 coord = vTexCoord;
  // correct the aspect ration on the x direction
  coord.x *= resolution.x;
  coord.y *= resolution.y;
  float scale = 100.0;
  float b = 0.0;
  if(sin(coord.y * scale) > -0.95){
    b = 1.0;
  }
  gl_FragColor = vec4(b,b,b,1.0);
}