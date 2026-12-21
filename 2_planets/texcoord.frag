#version 300 es
precision lowp float;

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

vec2 stepAcceleration(vec2 p, vec2 v, vec2 v2, vec2 a, vec2 b, float mass){
  vec2 dir1 = normalize(a - p);
  vec2 dir2 = normalize(b - p);
  float D1 = mag(p - a);
  float D2 = mag(p - b);
  float F1 = 6.6 * (mass/dot(D1,D1));
  float F2 = 6.6 * (mass/dot(D2,D2));
  vec2 newv2 = F1 * dir1;
  newv2 += F2 * dir2;
  return newv2;
}

vec2 stepVelocity(vec2 v, vec2 v2){
  v += v2;
  return v;
}

vec2 stepPosition(vec2 p, vec2 v){
  p += v;
  return p;
}

void main() {
  vec2 middle = resolution * 0.5;
  float crazyness = mag(middle) / 1000.0;
  vec2 left_planet = resolution * 1.0/3.0;
  left_planet.y = resolution.y * 2.0/3.0 - 5.0;
  vec2 right_planet = resolution * 2.0/3.0;
  right_planet.y = resolution.y * 1.0/3.0 + 5.0;
  float planet_mass = crazyness * 10.0;
  float planet_size = 6.0;
  int iterations = 1000;


  // copy the vTexCoord
  // vTexCoord is a value that goes from 0.0 - 1.0 depending on the pixels location
  // we can use it to access every pixel on the screen
  vec2 coord = vTexCoord;
  coord *= resolution;

  vec2 v = redCircle - middle;
  v = v/mag(middle);



  vec2 acceleration;
  vec2 velocity = v;
  vec2 position = coord;
  vec2 p1_v = vec2(0.5,-0.5) * mag(v) * crazyness;
  vec2 p1_v2;
  vec2 p2_v = vec2(-0.5,0.5) * mag(v) * crazyness;
  vec2 p2_v2;
  for(int i = 0; i < iterations; i++){
    acceleration = stepAcceleration(position, velocity, acceleration, left_planet, right_planet, planet_mass);
    p1_v2 = stepAcceleration(left_planet, p1_v, p1_v2, position, right_planet, planet_mass);
    p2_v2 = stepAcceleration(right_planet, p2_v, p2_v2, position, left_planet, planet_mass);

    velocity = stepVelocity(velocity, acceleration);
    p1_v = stepVelocity(p1_v, p1_v2);
    p2_v = stepVelocity(p2_v, p2_v2);

    position = stepPosition(position, velocity);
    left_planet = stepPosition(left_planet, p1_v);
    right_planet = stepPosition(right_planet, p2_v);

    if(mag(position - left_planet) < planet_size){
      break;
    }
    if(mag(position - right_planet) < planet_size){
      break;
    }
    if(mag(right_planet - left_planet) < planet_size){
      break;
    }
  }

  float r = mag(position - left_planet) / mag(resolution);
  float g = mag(position - right_planet) / mag(resolution);
  float b = mag(left_planet - right_planet) / mag(resolution);
  r *= 1.2;
  g *= 1.2;
  b *= 1.2;

  fragColor = vec4(r,g,b,1.0);

}