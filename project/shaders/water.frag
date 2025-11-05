precision mediump float;

varying vec2 vTextureCoord;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vWaveHeight;
varying float vTimeFactor;

uniform sampler2D uSampler;     // Water texture
uniform sampler2D uSampler2;    // Normal/distortion map

void main() {
    // Animate texture coordinates for flowing water effect
    float flowSpeed = 0.005;  // Slower flow for a calmer lake
    vec2 flowDirection1 = vec2(1.0, 0.3);
    vec2 flowDirection2 = vec2(-0.5, 1.0);
    
    vec2 animatedCoord1 = vTextureCoord + flowDirection1 * vTimeFactor * flowSpeed;
    vec2 animatedCoord2 = vTextureCoord + flowDirection2 * vTimeFactor * flowSpeed * 0.7;
    
    // Sample base water texture with animated coordinates
    vec4 waterColor1 = texture2D(uSampler, animatedCoord1);
    vec4 waterColor2 = texture2D(uSampler, animatedCoord2);
    
    // Blend the two flowing textures
    vec4 baseWaterColor = mix(waterColor1, waterColor2, 0.5);
    
    // Sample distortion map for additional water detail
    vec4 distortionMap = texture2D(uSampler2, vTextureCoord + sin(vTimeFactor * 0.03) * 0.1);
    
    // Use the blended texture colors directly without color modification
    vec3 finalWaterColor = baseWaterColor.rgb;
    
    // Add fresnel-like effect for transparency variation
    vec3 viewDir = normalize(-vPosition);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.0);
    
    // Simple alpha based on fresnel for realistic water transparency
    float alpha = 0.7 + fresnel * 0.3;
    
    gl_FragColor = vec4(finalWaterColor, alpha);
}