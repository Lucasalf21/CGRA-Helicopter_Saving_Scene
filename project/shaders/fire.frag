precision mediump float;

varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform mediump float uTime;

void main(void) {
    // Sample the texture with more aggressive UV distortion for faster chaos
    vec2 distortedUV = vTextureCoord;
    distortedUV.x += sin(uTime * 30.0 + vTextureCoord.y * 10.0) * 0.02;
    distortedUV.y += cos(uTime * 24.0 + vTextureCoord.x * 8.0) * 0.01;
    
    vec4 textureColor = texture2D(uSampler, distortedUV);
    
    // Output the texture color unchanged
    gl_FragColor = textureColor;
}