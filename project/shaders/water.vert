attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform float timeFactor;

varying vec2 vTextureCoord;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vWaveHeight;
varying float vTimeFactor;

void main() {
    // Base position
    vec3 position = aVertexPosition;
    
    // Wave parameters - adjusted for lake scale
    float waveAmplitude = 0.1;  // Smaller waves for a calmer lake
    float waveFrequency = 1.0;  // Lower frequency for larger waves
    float waveSpeed = 0.02;
    
    // Create multiple wave layers for more realistic water movement
    float wave1 = sin(position.x * waveFrequency + timeFactor * waveSpeed * 2.0) * waveAmplitude;
    float wave2 = sin(position.z * waveFrequency * 1.5 + timeFactor * waveSpeed * 1.5) * waveAmplitude * 0.7;
    float wave3 = sin((position.x + position.z) * waveFrequency * 0.8 + timeFactor * waveSpeed * 2.5) * waveAmplitude * 0.4;
    
    // Combine waves for height displacement
    float totalWave = wave1 + wave2 + wave3;
    position.y += totalWave;
    
    // Calculate derivatives for normal computation
    float dx = cos(position.x * waveFrequency + timeFactor * waveSpeed * 2.0) * waveAmplitude * waveFrequency +
               cos((position.x + position.z) * waveFrequency * 0.8 + timeFactor * waveSpeed * 2.5) * waveAmplitude * 0.4 * waveFrequency * 0.8;
    
    float dz = cos(position.z * waveFrequency * 1.5 + timeFactor * waveSpeed * 1.5) * waveAmplitude * 0.7 * waveFrequency * 1.5 +
               cos((position.x + position.z) * waveFrequency * 0.8 + timeFactor * waveSpeed * 2.5) * waveAmplitude * 0.4 * waveFrequency * 0.8;
    
    // Calculate new normal based on wave displacement
    vec3 waveNormal = normalize(vec3(-dx, 1.0, -dz));
    
    // Transform position
    gl_Position = uPMatrix * uMVMatrix * vec4(position, 1.0);
    
    // Pass data to fragment shader
    vTextureCoord = aTextureCoord;
    vNormal = vec3(uNMatrix * vec4(waveNormal, 0.0));
    vPosition = vec3(uMVMatrix * vec4(position, 1.0));
    vWaveHeight = totalWave;
    vTimeFactor = timeFactor;
}