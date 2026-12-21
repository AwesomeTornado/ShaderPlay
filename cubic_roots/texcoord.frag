#version 300 es
precision mediump float;

// this is the same variable we declared in the vertex shader
// we need to declare it here too!
in vec2 vTexCoord;

uniform vec2 resolution;
uniform vec2 redCircle;
uniform vec2 greenCircle;
uniform vec2 blueCircle;
uniform vec2 whiteCircle;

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

vec2 cubic(vec2 a, vec2 b, vec2 c, vec2 d, vec2 x){
  vec2 x_1 = x;
  vec2 x_2 = mult_i(x,x);
  vec2 x_3 = mult_i(x_2,x);
  vec2 result = d;
  d += mult_i(x_1, c);
  d += mult_i(x_2, b);
  d += mult_i(x_3, a);
  return d;
}

out vec4 fragColor;

void main() {
  float scale = 7.0;
  vec2 middle = resolution * 0.5;



  // copy the vTexCoord
  // vTexCoord is a value that goes from 0.0 - 1.0 depending on the pixels location
  // we can use it to access every pixel on the screen
  vec2 coord = vTexCoord;
  //vec2 original_coord = vTexCoord;
  coord -= vec2(0.5,0.5);
  coord *= resolution;
  coord *= scale;

  float reScalar = mag(middle);

  vec2 a = redCircle - middle;
  a /= reScalar;
  a /= reScalar;
  vec2 b = greenCircle - middle;
  b /= reScalar;
  vec2 c = blueCircle - middle;
  vec2 d = whiteCircle - middle;
  d *= reScalar;

  vec2 r = cubic(a,b,c,d,coord);
  vec2 m_r = cubic(a,b,c,d,middle);

  float ang = atan(r.y/r.x) / 3.141592;
  float mag = mag(r) / mag(m_r);

  vec3 hsvColor = vec3(ang, 0.8, (1.0/mag));

  vec3 rgbColor = hsv2rgb(hsvColor);

  fragColor = vec4(rgbColor, 1.0);

}