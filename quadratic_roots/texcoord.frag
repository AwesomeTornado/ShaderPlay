#version 300 es
precision mediump float;

// this is the same variable we declared in the vertex shader
// we need to declare it here too!
in vec2 vTexCoord;

uniform vec2 resolution;
uniform vec2 redCircle;
uniform vec2 greenCircle;
uniform vec2 blueCircle;

vec2 mult_i(vec2 a, vec2 b){
  float real = a.x * b.x;
  real -= a.y * b.y;
  float imag = a.x * b.y + a.y * b.x;
  return vec2(real, imag);
}

//x is real, y is imaginary.

vec3 hsv2rgb(vec3 c)
{
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

float mag(vec2 a){
  return sqrt(dot(a,a));
}

float mag(vec3 a){
  return sqrt(dot(a,a));
}

out vec4 fragColor;

void main() {
  float scale = 5.0;
  vec2 middle = resolution * 0.5;



  // copy the vTexCoord
  // vTexCoord is a value that goes from 0.0 - 1.0 depending on the pixels location
  // we can use it to access every pixel on the screen
  vec2 coord = vTexCoord;
  //vec2 original_coord = vTexCoord;
  coord -= vec2(0.5,0.5);
  coord *= resolution;
  coord *= scale;

  vec2 a = redCircle - middle;
  a /= middle;
  vec2 b = greenCircle - middle;
  vec2 c = blueCircle - middle;
  c *= mag(resolution);
  vec2 x_sq = mult_i(coord,coord);
  vec2 x = coord;

  vec2 m_sq = mult_i(middle,middle);
  vec2 m = middle;

  vec2 r = mult_i(x_sq, a) + mult_i(x, b) + c;
  vec2 m_r = mult_i(m_sq, a) + mult_i(m, b) + c;

  float ang = atan(r.y/r.x);
  float mag = mag(r) / mag(m_r);
  mag /= scale;

  vec3 hsvColor = vec3(ang, 0.8, 1.0-mag);

  vec3 rgbColor = hsv2rgb(hsvColor);

  fragColor = vec4(rgbColor, 1.0);

}