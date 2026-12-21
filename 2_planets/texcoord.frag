#version 300 es
precision mediump float;

// this is the same variable we declared in the vertex shader
// we need to declare it here too!
in vec2 vTexCoord;

uniform vec2 resolution;
uniform vec2 redCircle;

out vec4 fragColor;

float mag(vec2 a){
  return sqrt(dot(a,a));
}

float mag(vec3 a){
  return sqrt(dot(a,a));
}

void main() {
  vec2 middle = resolution * 0.5;
  vec2 left_planet = resolution * 1.0/3.0;
  vec2 right_planet = resolution * 2.0/3.0;
  float planet_mass = 100.0;
  //This is innacurate
  float G = 6.674;

  // copy the vTexCoord
  // vTexCoord is a value that goes from 0.0 - 1.0 depending on the pixels location
  // we can use it to access every pixel on the screen
  vec2 coord = vTexCoord;
  coord *= resolution;

  vec2 v = redCircle - middle;
  v = v/mag(middle);
  vec2 dir1 = normalize(coord - left_planet);
  vec2 dir2 = normalize(coord - right_planet);
  float D1 = mag(coord - left_planet);
  float D2 = mag(coord - right_planet);
  float F1 = G * (planet_mass/(D1*D1));
  float F2 = G * (planet_mass/(D2*D2));
  v += F1 * dir1;
  v += F2 * dir2;

  float s = mag(v);

  fragColor = vec4(v.x + 0.5,v.y + 0.5,s,1.0);

}