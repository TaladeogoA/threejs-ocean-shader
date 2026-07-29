uniform vec3 uDepthColor;
uniform vec3 uSurfaceColor;
uniform float uColorOffset;
uniform float uColorMultiplier;
uniform vec3 uFoamColor;
uniform float uFoamThreshold;
uniform float uFoamSoftness;
uniform float uFoamNoiseStrength;

varying float vElevation;
varying float vFoamNoise;
varying vec2 vUv;


void main() {
    float mixStrength = (vElevation + uColorOffset) * uColorMultiplier;
    vec3 color = mix(uDepthColor, uSurfaceColor, mixStrength);

    float foamHeight = vElevation + vFoamNoise * uFoamNoiseStrength;
    float foam = smoothstep(uFoamThreshold, uFoamThreshold + uFoamSoftness, foamHeight);
    color = mix(color, uFoamColor, foam);

    // Fade out the edges based on distance from the center (UV 0.5, 0.5)
    float edgeDistance = distance(vUv, vec2(0.5));
    float alpha = 1.0 - smoothstep(0.2, 0.5, edgeDistance);

    gl_FragColor = vec4(color, alpha);

     #include <colorspace_fragment>

}
