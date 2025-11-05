precision mediump float;

varying vec2 vTextureCoord;

uniform sampler2D uSampler1; // "H" texture
uniform sampler2D uSampler2; // "UP" or "DOWN" texture
uniform float blendFactor;   // 0.0 = only H, 1.0 = only UP/DOWN

void main() {
    vec4 color1 = texture2D(uSampler1, vTextureCoord);
    vec4 color2 = texture2D(uSampler2, vTextureCoord);
    gl_FragColor = mix(color1, color2, blendFactor);
}