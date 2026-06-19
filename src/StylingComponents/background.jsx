// import { useRef, useEffect, useState } from 'react';
// import { Renderer, Program, Triangle, Mesh } from 'ogl';

// const DEFAULT_COLOR = '#ffffff';

// const hexToRgb = hex => {
//   const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
//   return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : [1, 1, 1];
// };

// const getAnchorAndDir = (origin, w, h) => {
//   const outside = 0.2;
//   switch (origin) {
//     case 'top-left':
//       return { anchor: [0, -outside * h], dir: [0, 1] };
//     case 'top-right':
//       return { anchor: [w, -outside * h], dir: [0, 1] };
//     case 'left':
//       return { anchor: [-outside * w, 0.5 * h], dir: [1, 0] };
//     case 'right':
//       return { anchor: [(1 + outside) * w, 0.5 * h], dir: [-1, 0] };
//     case 'bottom-left':
//       return { anchor: [0, (1 + outside) * h], dir: [0, -1] };
//     case 'bottom-center':
//       return { anchor: [0.5 * w, (1 + outside) * h], dir: [0, -1] };
//     case 'bottom-right':
//       return { anchor: [w, (1 + outside) * h], dir: [0, -1] };
//     default: // "top-center"
//       return { anchor: [0.5 * w, -outside * h], dir: [0, 1] };
//   }
// };

// const LightRays = ({
//   raysOrigin = 'top-center',
//   raysColor = DEFAULT_COLOR,
//   raysSpeed = 1,
//   lightSpread = 1,
//   rayLength = 2,
//   pulsating = false,
//   fadeDistance = 1.0,
//   saturation = 1.0,
//   followMouse = true,
//   mouseInfluence = 0.1,
//   noiseAmount = 0.0,
//   distortion = 0.0,
//   className = ''
// }) => {
//   const containerRef = useRef(null);
//   const uniformsRef = useRef(null);
//   const rendererRef = useRef(null);
//   const mouseRef = useRef({ x: 0.5, y: 0.5 });
//   const smoothMouseRef = useRef({ x: 0.5, y: 0.5 });
//   const animationIdRef = useRef(null);
//   const meshRef = useRef(null);
//   const cleanupFunctionRef = useRef(null);
//   const [isVisible, setIsVisible] = useState(false);
//   const observerRef = useRef(null);

//   useEffect(() => {
//     if (!containerRef.current) return;

//     observerRef.current = new IntersectionObserver(
//       entries => {
//         const entry = entries[0];
//         setIsVisible(entry.isIntersecting);
//       },
//       { threshold: 0.1 }
//     );

//     observerRef.current.observe(containerRef.current);

//     return () => {
//       if (observerRef.current) {
//         observerRef.current.disconnect();
//         observerRef.current = null;
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (!isVisible || !containerRef.current) return;

//     if (cleanupFunctionRef.current) {
//       cleanupFunctionRef.current();
//       cleanupFunctionRef.current = null;
//     }

//     const initializeWebGL = async () => {
//       if (!containerRef.current) return;

//       await new Promise(resolve => setTimeout(resolve, 10));

//       if (!containerRef.current) return;

//       const renderer = new Renderer({
//         dpr: Math.min(window.devicePixelRatio, 2),
//         alpha: true
//       });
//       rendererRef.current = renderer;

//       const gl = renderer.gl;
//       gl.canvas.style.width = '100%';
//       gl.canvas.style.height = '100%';

//       while (containerRef.current.firstChild) {
//         containerRef.current.removeChild(containerRef.current.firstChild);
//       }
//       containerRef.current.appendChild(gl.canvas);

//       const vert = `
// attribute vec2 position;
// varying vec2 vUv;
// void main() {
//   vUv = position * 0.5 + 0.5;
//   gl_Position = vec4(position, 0.0, 1.0);
// }`;

//       const frag = `precision highp float;

// uniform float iTime;
// uniform vec2  iResolution;

// uniform vec2  rayPos;
// uniform vec2  rayDir;
// uniform vec3  raysColor;
// uniform float raysSpeed;
// uniform float lightSpread;
// uniform float rayLength;
// uniform float pulsating;
// uniform float fadeDistance;
// uniform float saturation;
// uniform vec2  mousePos;
// uniform float mouseInfluence;
// uniform float noiseAmount;
// uniform float distortion;

// varying vec2 vUv;

// float noise(vec2 st) {
//   return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
// }

// float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord,
//                   float seedA, float seedB, float speed) {
//   vec2 sourceToCoord = coord - raySource;
//   vec2 dirNorm = normalize(sourceToCoord);
//   float cosAngle = dot(dirNorm, rayRefDirection);

//   float distortedAngle = cosAngle + distortion * sin(iTime * 2.0 + length(sourceToCoord) * 0.01) * 0.2;

//   float spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / max(lightSpread, 0.001));

//   float distance = length(sourceToCoord);
//   float maxDistance = iResolution.x * rayLength;
//   float lengthFalloff = clamp((maxDistance - distance) / maxDistance, 0.0, 1.0);

//   float fadeFalloff = clamp((iResolution.x * fadeDistance - distance) / (iResolution.x * fadeDistance), 0.5, 1.0);
//   float pulse = pulsating > 0.5 ? (0.8 + 0.2 * sin(iTime * speed * 3.0)) : 1.0;

//   float baseStrength = clamp(
//     (0.45 + 0.15 * sin(distortedAngle * seedA + iTime * speed)) +
//     (0.3 + 0.2 * cos(-distortedAngle * seedB + iTime * speed)),
//     0.0, 1.0
//   );

//   return baseStrength * lengthFalloff * fadeFalloff * spreadFactor * pulse;
// }

// void mainImage(out vec4 fragColor, in vec2 fragCoord) {
//   vec2 coord = vec2(fragCoord.x, iResolution.y - fragCoord.y);

//   vec2 finalRayDir = rayDir;
//   if (mouseInfluence > 0.0) {
//     vec2 mouseScreenPos = mousePos * iResolution.xy;
//     vec2 mouseDirection = normalize(mouseScreenPos - rayPos);
//     finalRayDir = normalize(mix(rayDir, mouseDirection, mouseInfluence));
//   }

//   vec4 rays1 = vec4(1.0) *
//                rayStrength(rayPos, finalRayDir, coord, 36.2214, 21.11349,
//                            1.5 * raysSpeed);
//   vec4 rays2 = vec4(1.0) *
//                rayStrength(rayPos, finalRayDir, coord, 22.3991, 18.0234,
//                            1.1 * raysSpeed);

//   fragColor = rays1 * 0.5 + rays2 * 0.4;

//   if (noiseAmount > 0.0) {
//     float n = noise(coord * 0.01 + iTime * 0.1);
//     fragColor.rgb *= (1.0 - noiseAmount + noiseAmount * n);
//   }

//   float brightness = 1.0 - (coord.y / iResolution.y);
//   fragColor.x *= 0.1 + brightness * 0.8;
//   fragColor.y *= 0.3 + brightness * 0.6;
//   fragColor.z *= 0.5 + brightness * 0.5;

//   if (saturation != 1.0) {
//     float gray = dot(fragColor.rgb, vec3(0.299, 0.587, 0.114));
//     fragColor.rgb = mix(vec3(gray), fragColor.rgb, saturation);
//   }

//   fragColor.rgb *= raysColor;
// }

// void main() {
//   vec4 color;
//   mainImage(color, gl_FragCoord.xy);
//   gl_FragColor  = color;
// }`;

//       const uniforms = {
//         iTime: { value: 0 },
//         iResolution: { value: [1, 1] },

//         rayPos: { value: [0, 0] },
//         rayDir: { value: [0, 1] },

//         raysColor: { value: hexToRgb(raysColor) },
//         raysSpeed: { value: raysSpeed },
//         lightSpread: { value: lightSpread },
//         rayLength: { value: rayLength },
//         pulsating: { value: pulsating ? 1.0 : 0.0 },
//         fadeDistance: { value: fadeDistance },
//         saturation: { value: saturation },
//         mousePos: { value: [0.5, 0.5] },
//         mouseInfluence: { value: mouseInfluence },
//         noiseAmount: { value: noiseAmount },
//         distortion: { value: distortion }
//       };
//       uniformsRef.current = uniforms;

//       const geometry = new Triangle(gl);
//       const program = new Program(gl, { vertex: vert, fragment: frag, uniforms });
//       const mesh = new Mesh(gl, { geometry, program });
//       meshRef.current = mesh;

//       const updatePlacement = () => {
//         if (!containerRef.current || !renderer) return;

//         renderer.dpr = Math.min(window.devicePixelRatio, 2);

//         const { clientWidth: wCSS, clientHeight: hCSS } = containerRef.current;
//         renderer.setSize(wCSS, hCSS);

//         const dpr = renderer.dpr;
//         const w = wCSS * dpr;
//         const h = hCSS * dpr;

//         uniforms.iResolution.value = [w, h];

//         const { anchor, dir } = getAnchorAndDir(raysOrigin, w, h);
//         uniforms.rayPos.value = anchor;
//         uniforms.rayDir.value = dir;
//       };

//       const loop = t => {
//         if (!rendererRef.current || !uniformsRef.current || !meshRef.current) {
//           return;
//         }

//         uniforms.iTime.value = t * 0.001;

//         if (followMouse && mouseInfluence > 0.0) {
//           const smoothing = 0.92;

//           smoothMouseRef.current.x = smoothMouseRef.current.x * smoothing + mouseRef.current.x * (1 - smoothing);
//           smoothMouseRef.current.y = smoothMouseRef.current.y * smoothing + mouseRef.current.y * (1 - smoothing);

//           uniforms.mousePos.value = [smoothMouseRef.current.x, smoothMouseRef.current.y];
//         }

//         try {
//           renderer.render({ scene: mesh });
//           animationIdRef.current = requestAnimationFrame(loop);
//         } catch (error) {
//           console.warn('WebGL rendering error:', error);
//           return;
//         }
//       };

//       window.addEventListener('resize', updatePlacement);
//       updatePlacement();
//       animationIdRef.current = requestAnimationFrame(loop);

//       cleanupFunctionRef.current = () => {
//         if (animationIdRef.current) {
//           cancelAnimationFrame(animationIdRef.current);
//           animationIdRef.current = null;
//         }

//         window.removeEventListener('resize', updatePlacement);

//         if (renderer) {
//           try {
//             const canvas = renderer.gl.canvas;
//             const loseContextExt = renderer.gl.getExtension('WEBGL_lose_context');
//             if (loseContextExt) {
//               loseContextExt.loseContext();
//             }

//             if (canvas && canvas.parentNode) {
//               canvas.parentNode.removeChild(canvas);
//             }
//           } catch (error) {
//             console.warn('Error during WebGL cleanup:', error);
//           }
//         }

//         rendererRef.current = null;
//         uniformsRef.current = null;
//         meshRef.current = null;
//       };
//     };

//     initializeWebGL();

//     return () => {
//       if (cleanupFunctionRef.current) {
//         cleanupFunctionRef.current();
//         cleanupFunctionRef.current = null;
//       }
//     };
//   }, [
//     isVisible,
//     raysOrigin,
//     raysColor,
//     raysSpeed,
//     lightSpread,
//     rayLength,
//     pulsating,
//     fadeDistance,
//     saturation,
//     followMouse,
//     mouseInfluence,
//     noiseAmount,
//     distortion
//   ]);

//   useEffect(() => {
//     if (!uniformsRef.current || !containerRef.current || !rendererRef.current) return;

//     const u = uniformsRef.current;
//     const renderer = rendererRef.current;

//     u.raysColor.value = hexToRgb(raysColor);
//     u.raysSpeed.value = raysSpeed;
//     u.lightSpread.value = lightSpread;
//     u.rayLength.value = rayLength;
//     u.pulsating.value = pulsating ? 1.0 : 0.0;
//     u.fadeDistance.value = fadeDistance;
//     u.saturation.value = saturation;
//     u.mouseInfluence.value = mouseInfluence;
//     u.noiseAmount.value = noiseAmount;
//     u.distortion.value = distortion;

//     const { clientWidth: wCSS, clientHeight: hCSS } = containerRef.current;
//     const dpr = renderer.dpr;
//     const { anchor, dir } = getAnchorAndDir(raysOrigin, wCSS * dpr, hCSS * dpr);
//     u.rayPos.value = anchor;
//     u.rayDir.value = dir;
//   }, [
//     raysColor,
//     raysSpeed,
//     lightSpread,
//     raysOrigin,
//     rayLength,
//     pulsating,
//     fadeDistance,
//     saturation,
//     mouseInfluence,
//     noiseAmount,
//     distortion
//   ]);

//   useEffect(() => {
//     const handleMouseMove = e => {
//       if (!containerRef.current || !rendererRef.current) return;
//       const rect = containerRef.current.getBoundingClientRect();
//       const x = (e.clientX - rect.left) / rect.width;
//       const y = (e.clientY - rect.top) / rect.height;
//       mouseRef.current = { x, y };
//     };

//     if (followMouse) {
//       window.addEventListener('mousemove', handleMouseMove);
//       return () => window.removeEventListener('mousemove', handleMouseMove);
//     }
//   }, [followMouse]);

//   return (
//     <div
//       ref={containerRef}
//       className={`w-full h-full pointer-events-none z-[3] overflow-hidden relative ${className}`.trim()}
//     />
//   );
// };

// export default LightRays;


import { Renderer, Program, Mesh, Color, Triangle } from 'ogl';
import { useEffect, useRef } from 'react';

const VERT = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v){
  const vec4 C = vec4(
      0.211324865405187, 0.366025403784439,
      -0.577350269189626, 0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);

  vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0)
  );

  vec3 m = max(
      0.5 - vec3(
          dot(x0, x0),
          dot(x12.xy, x12.xy),
          dot(x12.zw, x12.zw)
      ), 
      0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);

  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) {              \
  int index = 0;                                            \
  for (int i = 0; i < 2; i++) {                               \
     ColorStop currentColor = colors[i];                    \
     bool isInBetween = currentColor.position <= factor;    \
     index = int(mix(float(index), float(i), float(isInBetween))); \
  }                                                         \
  ColorStop currentColor = colors[index];                   \
  ColorStop nextColor = colors[index + 1];                  \
  float range = nextColor.position - currentColor.position; \
  float lerpFactor = (factor - currentColor.position) / range; \
  finalColor = mix(currentColor.color, nextColor.color, lerpFactor); \
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  
  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);
  
  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);
  
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  
  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  
  vec3 auroraColor = intensity * rampColor;
  
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
`;

export default function Aurora(props) {
    const { colorStops = ['#5227FF', '#7cff67', '#5227FF'], amplitude = 1.0, blend = 0.5 } = props;
    const propsRef = useRef(props);
    propsRef.current = props;

    const ctnDom = useRef(null);

    useEffect(() => {
        const ctn = ctnDom.current;
        if (!ctn) return;

        const renderer = new Renderer({
            alpha: true,
            premultipliedAlpha: true,
            antialias: true
        });
        const gl = renderer.gl;
        gl.clearColor(0, 0, 0, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.canvas.style.backgroundColor = 'transparent';

        let program;

        function resize() {
            if (!ctn) return;
            const width = ctn.offsetWidth;
            const height = ctn.offsetHeight;
            renderer.setSize(width, height);
            if (program) {
                program.uniforms.uResolution.value = [width, height];
            }
        }
        window.addEventListener('resize', resize);

        const geometry = new Triangle(gl);
        if (geometry.attributes.uv) {
            delete geometry.attributes.uv;
        }

        const colorStopsArray = colorStops.map(hex => {
            const c = new Color(hex);
            return [c.r, c.g, c.b];
        });

        program = new Program(gl, {
            vertex: VERT,
            fragment: FRAG,
            uniforms: {
                uTime: { value: 0 },
                uAmplitude: { value: amplitude },
                uColorStops: { value: colorStopsArray },
                uResolution: { value: [ctn.offsetWidth, ctn.offsetHeight] },
                uBlend: { value: blend }
            }
        });

        const mesh = new Mesh(gl, { geometry, program });
        ctn.appendChild(gl.canvas);

        let animateId = 0;
        const update = t => {
            animateId = requestAnimationFrame(update);
            const { time = t * 0.01, speed = 1.0 } = propsRef.current;
            program.uniforms.uTime.value = time * speed * 0.1;
            program.uniforms.uAmplitude.value = propsRef.current.amplitude ?? 1.0;
            program.uniforms.uBlend.value = propsRef.current.blend ?? blend;
            const stops = propsRef.current.colorStops ?? colorStops;
            program.uniforms.uColorStops.value = stops.map(hex => {
                const c = new Color(hex);
                return [c.r, c.g, c.b];
            });
            renderer.render({ scene: mesh });
        };
        animateId = requestAnimationFrame(update);

        resize();

        return () => {
            cancelAnimationFrame(animateId);
            window.removeEventListener('resize', resize);
            if (ctn && gl.canvas.parentNode === ctn) {
                ctn.removeChild(gl.canvas);
            }
            gl.getExtension('WEBGL_lose_context')?.loseContext();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [amplitude]);

    return <div ref={ctnDom} className="w-full h-full" />;
}
