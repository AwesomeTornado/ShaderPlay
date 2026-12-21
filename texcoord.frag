#version 300 es
precision mediump float;

// this is the same variable we declared in the vertex shader
// we need to declare it here too!
in vec2 vTexCoord;

uniform vec2 resolution;
uniform vec2 redCircle;
uniform vec2 greenCircle;

out vec4 fragColor;

void main() {
  vec2 middle = resolution * 0.5;

  // copy the vTexCoord
  // vTexCoord is a value that goes from 0.0 - 1.0 depending on the pixels location
  // we can use it to access every pixel on the screen
  vec2 coord = vTexCoord;
  //vec2 original_coord = vTexCoord;
  coord -= vec2(0.5,0.5);
  coord *= resolution;

  vec2 x_vec = redCircle - middle;
  vec2 y_vec = greenCircle - middle;
  //y_vec = 1.0/y_vec;
  //x_vec = 1.0/x_vec;

  mat2 transform = mat2(-1.0 * x_vec.x,-1.0 * y_vec.x,x_vec.y,y_vec.y);
  //transform *= 0.005;
  mat2 inv_transform = inverse(transform);
  coord *= inv_transform;
  float scale = 1.0;
  float b = 1.0;
  if(mod(coord.x * scale, 2.0) < 1.0){
    b -= 0.5;
  }
  if(mod(coord.y * scale, 2.0) < 1.0){
    b -= 0.5;
  }
  fragColor = vec4(0.1,0.1,0.1,1.0);
  if(b == 0.5){
    fragColor = vec4(0.5,0.15,0.15,1.0);
  }
  if(b == 0.0){
    fragColor = vec4(0.15,0.15,0.5,1.0);
  }

}