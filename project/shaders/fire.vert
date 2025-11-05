attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform mediump float uTime;

varying vec2 vTextureCoord;

void main(void) {
    vec3 transformedPosition = aVertexPosition;
    
    // Create much more violent fire-like movement
    float heightFactor = (aVertexPosition.y + 1.0) / 2.0; // Normalize height from 0 to 1
    float heightPower = heightFactor * heightFactor * heightFactor; // Cubic for more dramatic effect at top
    
    // Multiple aggressive wave frequencies for chaotic fire movement
    float wave1 = sin(uTime * 8.0 + aVertexPosition.x * 4.0) * 0.4;
    float wave2 = sin(uTime * 12.0 + aVertexPosition.z * 3.0) * 0.35;
    float wave3 = sin(uTime * 15.0 + aVertexPosition.x * aVertexPosition.z * 2.0) * 0.3;
    float wave4 = sin(uTime * 20.0 + aVertexPosition.x * 1.5 + aVertexPosition.z * 1.8) * 0.25;
    
    // Add chaotic noise-like movement
    float chaos1 = sin(uTime * 25.0 + aVertexPosition.x * 5.0 + aVertexPosition.z * 3.0) * 0.2;
    float chaos2 = cos(uTime * 18.0 + aVertexPosition.x * 2.5 - aVertexPosition.z * 4.0) * 0.15;
    
    // Combine all movements with height-based scaling
    float totalMovement = (wave1 + wave2 + wave3 + wave4 + chaos1 + chaos2) * heightPower;
    
    // Apply violent horizontal flickering
    transformedPosition.x += totalMovement * 1.2;
    transformedPosition.z += totalMovement * 0.8;
    
    // Add aggressive vertical flickering (up and down motion)
    float verticalFlicker1 = sin(uTime * 10.0 + aVertexPosition.x + aVertexPosition.z) * 0.25;
    float verticalFlicker2 = cos(uTime * 16.0 + aVertexPosition.x * 2.0 - aVertexPosition.z) * 0.15;
    transformedPosition.y += (verticalFlicker1 + verticalFlicker2) * heightFactor;
    
    // Add random-like turbulence
    float turbulence = sin(uTime * 22.0 + aVertexPosition.x * 3.5 + aVertexPosition.z * 2.8) * 0.1 * heightPower;
    transformedPosition.x += turbulence;
    transformedPosition.z -= turbulence * 0.7;
    
    // Additional chaotic scaling based on time
    float timeScale = 1.0 + sin(uTime * 7.0) * 0.3 * heightFactor;
    transformedPosition.x *= timeScale;
    transformedPosition.z *= timeScale;
    
    gl_Position = uPMatrix * uMVMatrix * vec4(transformedPosition, 1.0);
    
    vTextureCoord = aTextureCoord;
}