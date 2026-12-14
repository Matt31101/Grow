const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Lanyard-BNG1XAL8.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/react-DcBaKWZF.js","assets/vendor-BngLMHsW.js","assets/Lanyard-DcFm3DyE.css","assets/CatalogoPage-CFV3zhSD.js","assets/ProductCard-DB98XidR.js","assets/productsApi-Dn_oHn2k.js","assets/supabaseClient-Dk5wObpk.js","assets/supabase-BTukRrx1.js","assets/ProductCard-o2PPEtJ3.css","assets/CatalogoPage-BJqQJq1P.css","assets/ProductoPage-E8JsbSPx.js","assets/inquiriesApi-C87c-M8n.js","assets/ProductoPage-OEz7JrZk.css","assets/ContactoPage-Dl7i9KIV.js","assets/ContactoPage-JH1U9UBJ.css","assets/AdminGate-3ph89U8s.js","assets/auth-context-C9MUlzKG.js","assets/AdminLayout-B7_grCFG.js","assets/AdminLayout-CecLC_Jy.css","assets/AdminLoginPage-DQoKBIKg.js","assets/AdminLoginPage-B6usWRxm.css","assets/AdminProductsPage-UrJ5s_mv.js","assets/adminApi-BIWPr1nS.js","assets/AdminProductsPage-Ceb29GcK.css","assets/AdminInquiriesPage-DW7wbVFb.js","assets/AdminInquiriesPage-CLepg7Dc.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{a as t,c as n,f as r,l as i,n as a,p as o,r as s,s as c,t as l}from"./react-DcBaKWZF.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=e(o(),1),d=r(),f=`https://matt31101.github.io/Grow`;typeof window<`u`&&`${window.location.origin}`;var p={brand:`GROW`,tagline:`Grow shop de cultivo de interior`,city:`Montevideo`,country:`Uruguay`,locale:`es-UY`,currency:`UYU`,siteUrl:f.replace(/\/+$/,``),whatsapp:{number:`59899123456`,defaultMessage:`Hola, quiero asesoramiento para mi cultivo.`},email:`hola@grow.uy`,instagram:`@grow.uy`,legalNote:`Venta de insumos de cultivo. La compra de semillas se rige por la normativa local vigente.`,foundedYear:2026};function m(e){let t=`https://wa.me/${p.whatsapp.number}`,n=e?`Hola, quiero consultar por el stock de "${e}".`:p.whatsapp.defaultMessage;return`${t}?text=${encodeURIComponent(n)}`}var h=l();function g({id:e,open:t,links:n,onClose:r}){let i=(0,u.useRef)(null);return(0,u.useEffect)(()=>{if(!t)return;let e=e=>{e.key===`Escape`&&r()};document.addEventListener(`keydown`,e);let n=document.activeElement;return i.current?.querySelector(`a, button`)?.focus(),document.body.style.overflow=`hidden`,()=>{document.removeEventListener(`keydown`,e),document.body.style.overflow=``,n instanceof HTMLElement&&n.focus()}},[t,r]),t?(0,h.jsxs)(`div`,{className:`menu-overlay`,id:e,role:`dialog`,"aria-modal":`true`,"aria-label":`Menú de navegación`,children:[(0,h.jsx)(`button`,{type:`button`,className:`menu-overlay__backdrop`,"aria-label":`Cerrar menú`,onClick:r}),(0,h.jsxs)(`div`,{className:`menu-overlay__panel`,ref:i,children:[(0,h.jsx)(`button`,{type:`button`,className:`menu-overlay__close`,onClick:r,children:`Cerrar`}),(0,h.jsx)(`nav`,{"aria-label":`Navegación principal`,children:(0,h.jsx)(`ul`,{className:`menu-overlay__links`,children:n.map((e,t)=>(0,h.jsx)(`li`,{children:(0,h.jsxs)(s,{to:e.to,onClick:r,children:[(0,h.jsx)(`span`,{className:`menu-overlay__index`,"aria-hidden":`true`,children:String(t+1).padStart(2,`0`)}),e.label]})},e.label))})}),(0,h.jsxs)(`div`,{className:`menu-overlay__foot`,children:[(0,h.jsx)(`p`,{children:p.tagline}),(0,h.jsxs)(`p`,{children:[p.city,` · `,p.instagram]})]})]})]}):null}var _=[{label:`Catálogo`,to:`/catalogo`},{label:`Contacto`,to:`/contacto`}];function v(){let[e,t]=(0,u.useState)(!1),[n,r]=(0,u.useState)(!1);return(0,u.useEffect)(()=>{let e=()=>r(window.scrollY>24);return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]),(0,h.jsxs)(`header`,{className:`header ${n?`header--scrolled`:``}`,children:[(0,h.jsxs)(`div`,{className:`header__inner`,children:[(0,h.jsxs)(`button`,{type:`button`,className:`header__menu-btn`,"aria-expanded":e,"aria-controls":`menu-overlay`,onClick:()=>t(!0),children:[(0,h.jsxs)(`span`,{className:`header__burger`,"aria-hidden":`true`,children:[(0,h.jsx)(`span`,{}),(0,h.jsx)(`span`,{})]}),`Menú`]}),(0,h.jsx)(s,{className:`header__brand`,to:`/`,children:p.brand}),(0,h.jsx)(`a`,{className:`header__cta`,href:m(),children:`Consultar stock`})]}),(0,h.jsx)(g,{id:`menu-overlay`,open:e,links:_,onClose:()=>t(!1)})]})}function y(){let e=new Date().getFullYear(),t=[{label:`Catálogo`,to:`/catalogo`},{label:`Contacto`,to:`/contacto`},{label:`WhatsApp`,href:m()}];return(0,h.jsx)(`footer`,{className:`footer`,children:(0,h.jsxs)(`div`,{className:`container`,children:[(0,h.jsx)(`nav`,{"aria-label":`Footer`,children:(0,h.jsx)(`ul`,{className:`footer__links`,children:t.map(e=>(0,h.jsx)(`li`,{children:e.to?(0,h.jsx)(s,{to:e.to,children:e.label}):(0,h.jsx)(`a`,{href:e.href,children:e.label})},e.label))})}),(0,h.jsx)(`p`,{className:`footer__brand`,children:p.brand}),(0,h.jsx)(`p`,{className:`footer__legal`,children:p.legalNote}),(0,h.jsxs)(`p`,{className:`footer__meta`,children:[`© `,e,` `,p.brand,` · `,p.city,` · Diseñado en `,p.country]})]})})}function b(){let{pathname:e}=i();return(0,u.useEffect)(()=>{window.scrollTo(0,0)},[e]),null}function x(e){let t=[];return e.split(` `).forEach(e=>{e.includes(`*`)?e.split(`*`).filter(Boolean).forEach(e=>t.push({text:e,accent:!0})):e&&t.push({text:e,accent:!1})}),t}function S({as:e=`h2`,children:t,className:n=``}){let r=(0,u.useRef)(null),[i,a]=(0,u.useState)(!1);return(0,u.useEffect)(()=>{let e=r.current;if(!e)return;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){a(!0);return}let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(a(!0),t.disconnect())},{rootMargin:`0px 0px -15% 0px`});return t.observe(e),()=>t.disconnect()},[]),(0,h.jsxs)(e,{ref:r,className:`statement ${i?`statement--in`:``} ${n}`.trim(),children:[(0,h.jsx)(`span`,{className:`statement__words`,"aria-hidden":`true`,children:x(t).map((e,t)=>(0,h.jsxs)(`span`,{className:`statement__word${e.accent?` statement__accent`:``}`,children:[e.text,`\xA0`]},`${e.text}-${t}`))}),(0,h.jsx)(`span`,{className:`sr-only`,children:t})]})}function C({id:e,index:t,label:n,statement:r,text:i,action:a,background:o}){return(0,h.jsxs)(`section`,{className:`chapter`,id:e,"aria-label":`Capítulo ${t} — ${n}`,children:[o?(0,h.jsx)(`div`,{className:`chapter__bg`,"aria-hidden":`true`,children:o}):null,(0,h.jsx)(`div`,{className:`chapter__scrim`,"aria-hidden":`true`}),(0,h.jsxs)(`div`,{className:`chapter__inner`,children:[(0,h.jsxs)(`p`,{className:`eyebrow eyebrow--dark chapter__label`,children:[t,` — `,n]}),(0,h.jsx)(S,{className:`chapter__statement`,children:r}),i?(0,h.jsx)(`p`,{className:`chapter__text`,children:i}):null,a?(0,h.jsx)(`div`,{className:`chapter__action`,children:a}):null]})]})}function w({to:e=`/`,label:t,children:n}){let r=(0,u.useId)(),i=`${n} · ${n} · ${n} ·`;return(0,h.jsxs)(s,{className:`rotating-badge`,to:e,"aria-label":t,children:[(0,h.jsxs)(`svg`,{className:`rotating-badge__ring`,viewBox:`0 0 100 100`,"aria-hidden":`true`,children:[(0,h.jsx)(`defs`,{children:(0,h.jsx)(`path`,{id:r,d:`M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0`,fill:`none`})}),(0,h.jsx)(`text`,{className:`rotating-badge__text`,children:(0,h.jsx)(`textPath`,{href:`#${r}`,children:i})})]}),(0,h.jsx)(`svg`,{className:`rotating-badge__arrow`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,h.jsx)(`path`,{d:`M12 4v14m0 0l-5-5m5 5l5-5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})})]})}function T(e){let[t,n]=(0,u.useState)(!1);return(0,u.useEffect)(()=>{let r=e.current;if(!r||t)return;let i=new IntersectionObserver(([e])=>{e.isIntersecting&&(n(!0),i.disconnect())},{rootMargin:`0px 0px -10% 0px`});return i.observe(r),()=>i.disconnect()},[e,t]),t}var E=620,D=800;function O(e){let t=document.createElement(`canvas`);return t.width=E,t.height=D,e(t.getContext(`2d`)),t.toDataURL(`image/png`)}function k(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(i*Math.PI/180),e.scale(r,r),e.beginPath(),[-72,-38,0,38,72].forEach((t,n)=>{let r=t*Math.PI/180,i=n===2?1:.78,a=Math.sin(r)*-i,o=Math.cos(r)*-i;e.moveTo(0,0),e.quadraticCurveTo(Math.cos(r)*.14,Math.sin(r)*.14-i*.45,a,o),e.quadraticCurveTo(-Math.cos(r)*.14,-Math.sin(r)*.14-i*.45,0,0)}),e.fill(),e.restore()}function A(e){let t=e.createLinearGradient(0,0,E,D);t.addColorStop(0,`#0e1710`),t.addColorStop(1,`#080d09`),e.fillStyle=t,e.fillRect(0,0,E,D),e.strokeStyle=`rgba(217, 154, 61, 0.4)`,e.lineWidth=3,e.strokeRect(24,24,572,752)}function j(e,t,n,r){e.fillStyle=`#f6f5ef`,e.font=`700 ${r}px Archivo, sans-serif`,e.fillText(`GROW`,t,n)}var M=null,N=null,P=null;function F(){return M||(M=O(e=>{A(e),j(e,56,120,64),e.fillStyle=`#d99a3d`,e.font=`500 22px Archivo, sans-serif`,e.fillText(`CREDENCIAL DE CULTIVADOR`,56,172),k(e,E/2,420,130,0),e.fillStyle=`#f6f5ef`,e.font=`500 26px Archivo, sans-serif`,e.fillText(`SOCIO Nº 001`,56,640),e.fillStyle=`rgba(246, 245, 239, 0.6)`,e.font=`400 18px Archivo, sans-serif`,e.fillText(`Semillas · Fertilizantes · Iluminación`,56,680),e.fillText(`Asesoramiento real, de gente que cultiva.`,56,706)}))}function I(){return N||(N=O(e=>{A(e),k(e,E/2,330,200,8),e.fillStyle=`#f6f5ef`,e.font=`500 30px Archivo, sans-serif`,e.fillText(`Cosechá,`,E/2-70,560),e.fillText(`compartí, repetí.`,E/2-70,600),e.fillStyle=`rgba(246, 245, 239, 0.55)`,e.font=`400 17px Archivo, sans-serif`,e.fillText(`grow.uy`,E/2-70,700)}))}function L(){return P||(P=O(e=>{for(let t=0,n=0;t<D;t+=36,n++)e.fillStyle=n%2==0?`#0e1710`:`#1a5c38`,e.fillRect(0,t,E,36);e.fillStyle=`rgba(217, 154, 61, 0.35)`;for(let t=18;t<D;t+=72)e.fillRect(0,t,E,4)}))}function R(e,t){(0,u.useEffect)(()=>{if(document.title=e,t){let e=document.querySelector(`meta[name="description"]`);e||(e=document.createElement(`meta`),e.setAttribute(`name`,`description`),document.head.appendChild(e)),e.setAttribute(`content`,t)}},[e,t])}var z={circle:0,square:1,ring:2,sparkle:3},B={parallax:0,repel:1,attract:2},V={none:0,up:1,down:2,forward:3},H=2e4,ee=900,te=9e3,U=4,W=10,G=1/Math.tan(7.5*Math.PI/180),ne=.1,K=100,re=1.8,q=1.5,ie=520,ae=46,oe=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec3 aPosition;
layout(location = 2) in vec4 aRandom;
layout(location = 3) in vec3 aColor;
uniform mat3 uRotation;
uniform vec3 uOffset;
uniform float uSpread;
uniform float uTime;
uniform float uCamera;
uniform float uAspect;
uniform vec2 uView;
uniform float uRatio;
uniform float uSize;
uniform float uRandomness;
uniform float uBlur;
uniform float uFocus;
uniform float uGlow;
uniform float uTwinkle;
uniform int uShape;
uniform int uDrift;
uniform float uTravel;
uniform vec4 uPointer;
uniform int uEffect;
uniform float uStrength;
uniform vec4 uBursts[${U}];
uniform int uBurstCount;
uniform float uReveal;
out vec2 vLocal;
out float vRadius;
out float vBlur;
out float vAlpha;
out float vHalo;
out float vSeed;
out vec3 vColor;

vec3 bob(vec4 r, float t) {
  return vec3(
    sin(t * r.z + 6.28 * r.w) * mix(0.1, 1.5, r.x),
    sin(t * r.y + 6.28 * r.x) * mix(0.1, 1.5, r.w),
    sin(t * r.w + 6.28 * r.y) * mix(0.1, 1.5, r.z)
  );
}

void main() {
  vec3 pos = aPosition * uSpread;
  pos.z *= ${W.toFixed(1)};
  vec3 wobble = bob(aRandom, uTime);
  vec3 world = uRotation * pos + uOffset + wobble;
  float edge = 1.0;
  if (uDrift == 1 || uDrift == 2) {
    float span = uSpread * 2.0 + 3.0;
    float k = mod(aRandom.w * span + uOffset.y + wobble.y + (uDrift == 1 ? uTravel : -uTravel), span);
    world.y = k - span * 0.5;
    edge = smoothstep(0.0, span * 0.12, k) * smoothstep(span, span * 0.88, k);
  } else if (uDrift == 3) {
    float span = uSpread * ${W.toFixed(1)} * 2.0 + 3.0;
    float k = mod(aRandom.y * span + uOffset.z + wobble.z + uTravel, span);
    world.z = k - span * 0.5;
    edge = smoothstep(0.0, span * 0.1, k);
  }
  vec3 view = world - vec3(0.0, 0.0, uCamera);
  float dist = length(view);
  float ahead = -view.z;
  if (ahead < ${ne.toFixed(2)} || ahead > ${K.toFixed(1)}) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  edge *= smoothstep(1.0, 4.0, ahead);
  vec2 ndc = vec2(view.x * ${G.toFixed(6)} / uAspect, view.y * ${G.toFixed(6)}) / ahead;
  vec2 screen = (ndc * 0.5 + 0.5) * uView;

  vec2 shift = vec2(0.0);
  float flash = 0.0;
  if (uEffect != 0 && uPointer.z > 0.001) {
    vec2 delta = screen - uPointer.xy;
    float reach = length(delta);
    float falloff = exp(-dot(delta, delta) / (uPointer.w * uPointer.w));
    vec2 away = reach > 0.001 ? delta / reach : vec2(0.0);
    shift += (uEffect == 1 ? away * uPointer.w * 0.5 : -delta * 0.6) * falloff * uStrength * uPointer.z;
  }
  for (int i = 0; i < ${U}; i++) {
    if (i >= uBurstCount) break;
    vec4 burst = uBursts[i];
    vec2 delta = screen - burst.xy;
    float reach = length(delta);
    float wave = exp(-pow((reach - burst.z * ${ie.toFixed(1)}) / ${ae.toFixed(1)}, 2.0));
    vec2 away = reach > 0.001 ? delta / reach : vec2(0.0);
    float fade = (1.0 - burst.z) * (1.0 - burst.z) * burst.w;
    shift += away * wave * fade * 56.0 * smoothstep(0.0, 30.0, reach);
    flash += wave * fade;
  }
  screen += shift;

  float diameter = (uRandomness <= 0.0 ? uSize : uSize * (1.0 + uRandomness * (aRandom.x - 0.5)) / dist) * (1.0 + min(flash, 1.0) * 0.6);
  float device = diameter * uRatio;
  float radius = max(diameter, 1.0 / uRatio) * 0.5;
  float coverage = min(1.0, device * device);
  float blur = uBlur * max(uFocus - dist, 0.0) / max(dist, 1.0);
  float halo = uGlow > 0.0 ? radius * 2.5 + 2.0 : 0.0;
  float extent = radius * (uShape == 3 ? 1.6 : 1.0) + blur + halo + 1.5;

  float twinkle = 1.0 - uTwinkle * 0.6 * (0.5 + 0.5 * sin(uTime * (6.0 + aRandom.y * 14.0) + aRandom.w * 40.0));
  float far = smoothstep(${K.toFixed(1)}, ${(K*.9).toFixed(1)}, ahead);
  float focus = radius / (radius + blur);
  float reveal = clamp(uReveal * 1.6 - aRandom.z * 0.6, 0.0, 1.0);

  vLocal = aCorner * extent;
  vRadius = radius;
  vBlur = blur;
  vHalo = halo;
  vSeed = aRandom.y;
  vAlpha = min(1.0, coverage * twinkle * (1.0 + flash * 1.4)) * far * edge * max(focus, 0.35) * reveal * reveal;
  vColor = aColor;
  gl_Position = vec4((screen + aCorner * extent) / uView * 2.0 - 1.0, 0.0, 1.0);
}`,se=`#version 300 es
precision highp float;
precision highp int;
uniform int uShape;
uniform float uGlow;
uniform float uRatio;
uniform float uTime;
uniform float uSoft;
uniform float uShimmer;
uniform float uOpacity;
in vec2 vLocal;
in float vRadius;
in float vBlur;
in float vAlpha;
in float vHalo;
in float vSeed;
in vec3 vColor;
out vec4 outColor;

float ray(vec2 q, float aa) {
  float width = 0.14 * max(0.0, 1.0 - q.x);
  return (1.0 - smoothstep(width - aa, width + aa, q.y)) * step(q.x, 1.0);
}

void main() {
  float soft = vBlur + 0.7 / uRatio + vRadius * uSoft;
  float d = length(vLocal);
  float shape;
  if (uShape == 1) {
    float box = max(abs(vLocal.x), abs(vLocal.y));
    shape = 1.0 - smoothstep(vRadius * 0.86 - soft, vRadius * 0.86 + soft, box);
  } else if (uShape == 2) {
    float edge = max(vRadius * 0.22, 0.6 / uRatio);
    shape = 1.0 - smoothstep(edge - soft, edge + soft, abs(d - vRadius * 0.8));
  } else if (uShape == 3) {
    float reach = vRadius * 1.6;
    vec2 q = abs(vLocal) / max(reach, 0.0001);
    float aa = soft / max(reach, 0.0001);
    shape = max(max(ray(q, aa), ray(q.yx, aa)), 1.0 - smoothstep(vRadius * 0.32 - soft, vRadius * 0.32 + soft, d));
  } else {
    shape = 1.0 - smoothstep(vRadius - soft, vRadius + soft, d);
  }
  float halo = vHalo > 0.0 ? exp(-d / (vHalo * 0.35)) * uGlow * 0.4 : 0.0;
  float alpha = clamp(shape + halo * (1.0 - shape), 0.0, 1.0) * vAlpha * uOpacity * (1.0 - uSoft);
  if (alpha < 0.002) discard;
  vec2 uv = vLocal / max(vRadius * 2.0, 0.0001) + 0.5;
  vec3 color = clamp(vColor + uShimmer * 0.2 * sin(uv.yxx + uTime + vSeed * 6.28), 0.0, 1.0);
  outColor = vec4(color * alpha, alpha);
}`,ce=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aEnds;
layout(location = 2) in vec4 aTint;
uniform vec2 uView;
uniform float uRatio;
uniform float uWidth;
out float vAcross;
out float vHalf;
out vec4 vTint;

void main() {
  vec2 a = aEnds.xy;
  vec2 b = aEnds.zw;
  vec2 along = b - a;
  float span = max(length(along), 0.0001);
  vec2 normal = vec2(-along.y, along.x) / span;
  float reach = uWidth * 0.5 + 1.0 / uRatio;
  vec2 point = mix(a, b, aCorner.x * 0.5 + 0.5) + normal * aCorner.y * reach;
  vAcross = aCorner.y * reach;
  vHalf = uWidth * 0.5;
  vTint = aTint;
  gl_Position = vec4(point / uView * 2.0 - 1.0, 0.0, 1.0);
}`,le=`#version 300 es
precision highp float;
uniform float uRatio;
uniform float uOpacity;
in float vAcross;
in float vHalf;
in vec4 vTint;
out vec4 outColor;

void main() {
  float edge = 0.6 / uRatio;
  float cover = 1.0 - smoothstep(vHalf - edge, vHalf + edge, abs(vAcross));
  float alpha = cover * vTint.a * uOpacity;
  outColor = vec4(vTint.rgb * alpha, alpha);
}`,J=(e,t,n)=>Math.min(n,Math.max(t,e)),Y=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},ue=(e,t,n)=>{let r=Y(e,e.VERTEX_SHADER,t),i=Y(e,e.FRAGMENT_SHADER,n),a=e.createProgram();if(!r||!i||!a)return null;if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),!e.getProgramParameter(a,e.LINK_STATUS))return e.deleteProgram(a),null;let o={},s=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(a,t);n&&(o[n.name.replace(`[0]`,``)]=e.getUniformLocation(a,n.name))}return{program:a,uniforms:o}},de=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},fe=e=>1-(1-J(e,0,1))**3,pe=(e,t)=>(e%t+t)%t,X=({particleCount:e=200,particleSpread:t=10,speed:n=.1,particleColors:r=[`#ffffff`],moveParticlesOnHover:i=!0,particleHoverFactor:a=1,alphaParticles:o=!1,particleBaseSize:s=100,sizeRandomness:c=1,cameraDistance:l=20,disableRotation:d=!1,pixelRatio:f,shape:p=`circle`,glow:m=.5,twinkle:g=.3,depthOfField:_=0,connections:v=!1,connectionDistance:y=110,hoverEffect:b=`parallax`,hoverRadius:x=140,clickBurst:S=!0,drift:C=`none`,driftSpeed:w=1,variation:T=0,intro:E=!0,opacity:D=1,lightMode:O=!1,paused:k=!1,className:A=``,style:j})=>{let M=(0,u.useRef)(null),N=(0,u.useRef)(null),P=(0,u.useRef)(null),F=(Array.isArray(r)?r:[r]).filter(Boolean).map(String),I={count:J(Math.round(e),1,H),spread:Math.max(.1,t),speed:n,colors:F.length?F:[`#ffffff`],mouse:i,hoverFactor:Math.max(0,a),soft:o,size:Math.max(0,s),randomness:Math.max(0,c),camera:Math.max(1,l),rotate:!d,dpr:f,shape:z[p]??0,glow:Math.max(0,m),twinkle:J(g,0,1),depthOfField:Math.max(0,_),connections:v,connectionDistance:Math.max(10,y),hoverEffect:B[b]??0,hoverRadius:Math.max(20,x),clickBurst:S,drift:V[C]??0,driftSpeed:w,variation:Math.max(0,Math.round(T)),intro:E,opacity:J(D,0,1),lightMode:O,paused:k},L=(0,u.useRef)(I);return L.current=I,(0,u.useEffect)(()=>{let e=M.current,t=N.current,n=t?.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e||!t||!n)return;let r=ue(n,oe,se),i=ue(n,ce,le);if(!r||!i)return;let a=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);let o=n.createBuffer(),s=n.createBuffer(),c=n.createBuffer(),l=n.createVertexArray();n.bindVertexArray(l),n.bindBuffer(n.ARRAY_BUFFER,a),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let u=(e,t,r)=>{n.bindBuffer(n.ARRAY_BUFFER,e),n.enableVertexAttribArray(t),n.vertexAttribPointer(t,r,n.FLOAT,!1,0,0),n.vertexAttribDivisor(t,1)};u(o,1,3),u(s,2,4),u(c,3,3);let d=n.createBuffer(),f=new Float32Array(te*8),p=n.createVertexArray();n.bindVertexArray(p),n.bindBuffer(n.ARRAY_BUFFER,a),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,d),n.bufferData(n.ARRAY_BUFFER,f.byteLength,n.DYNAMIC_DRAW),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,4,n.FLOAT,!1,32,0),n.vertexAttribDivisor(1,1),n.enableVertexAttribArray(2),n.vertexAttribPointer(2,4,n.FLOAT,!1,32,16),n.vertexAttribDivisor(2,1),n.bindVertexArray(null);let m=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),h=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,g=new Map,_=e=>{if(g.has(e))return g.get(e);let t=[1,1,1];if(m){m.clearRect(0,0,1,1),m.fillStyle=`#ffffff`,m.fillStyle=e,m.fillRect(0,0,1,1);let[n,r,i]=m.getImageData(0,0,1,1).data;t=[n/255,r/255,i/255]}return g.set(e,t),t},v=e=>{let t=e.map(e=>e**2.2),n=.2126*t[0]+.7152*t[1]+.0722*t[2],r=Math.min(1,.06/Math.max(n,1e-4));return t.map(e=>(e*r)**(1/2.2))},y={width:1,height:1,ratio:1},b={x:0,y:0,sx:0,sy:0,nx:0,ny:0,inside:!1,active:0},x={clock:0,spin:0,travel:0,offsetX:0,offsetY:0,reveal:L.current.intro&&!h?0:1},S=[],C=new Float32Array(16),w={key:``,count:0,positions:new Float32Array,randoms:new Float32Array,colors:new Float32Array},T={x:new Float32Array,y:new Float32Array,ahead:new Float32Array,alpha:new Float32Array},E=0,D=0,O=!0,k=e=>{let t=`${e.count}|${e.variation}|${e.colors.join(`,`)}|${+!!e.lightMode}`;if(t===w.key)return;w.key=t;let r=de(e.variation*7919+1),i=e.count,a=new Float32Array(i*3),l=new Float32Array(i*4),u=new Float32Array(i*3),d=e.colors.map(t=>e.lightMode?v(_(t)):_(t));for(let e=0;e<i;e++){let t,n,i,o;do t=r()*2-1,n=r()*2-1,i=r()*2-1,o=t*t+n*n+i*i;while(o>1||o===0);let s=Math.cbrt(r());a.set([t*s,n*s,i*s],e*3),l.set([r(),r(),r(),r()],e*4),u.set(d[Math.floor(r()*d.length)],e*3)}w.count=i,w.positions=a,w.randoms=l,w.colors=u;let f=Math.min(i,ee);T.x=new Float32Array(f),T.y=new Float32Array(f),T.ahead=new Float32Array(f),T.alpha=new Float32Array(f),n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,a,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,s),n.bufferData(n.ARRAY_BUFFER,l,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,c),n.bufferData(n.ARRAY_BUFFER,u,n.STATIC_DRAW)},A=e=>{let t=x.clock*1e3,n=e.rotate?Math.sin(t*2e-4)*.1:0,r=e.rotate?Math.cos(t*5e-4)*.15:0,i=e.rotate?x.spin:0,[a,o,s,c,l,u]=[Math.sin(n),Math.cos(n),Math.sin(r),Math.cos(r),Math.sin(i),Math.cos(i)];return[c*u+s*a*l,o*l,-s*u+c*a*l,-c*l+s*a*u,o*u,s*l+c*a*u,s*o,-a,c*o]},j=()=>[x.offsetX,x.offsetY,-(1-fe(x.reveal))*70],F=(e,t)=>{let n=Math.min(w.count,ee),[r,i,a]=j(),o=y.width/y.height,s=x.clock,c=e.hoverRadius,l=e.hoverEffect===0?0:b.active,u=e.spread*2+3,d=e.spread*W*2+3;for(let f=0;f<n;f++){let n=w.positions[f*3]*e.spread,p=w.positions[f*3+1]*e.spread,m=w.positions[f*3+2]*e.spread*W,h=w.randoms[f*4],g=w.randoms[f*4+1],_=w.randoms[f*4+2],v=w.randoms[f*4+3],C=Math.sin(s*_+6.28*v)*(.1+1.4*h),E=Math.sin(s*g+6.28*h)*(.1+1.4*v),D=Math.sin(s*v+6.28*g)*(.1+1.4*_),O=t[0]*n+t[3]*p+t[6]*m+r+C,k=t[1]*n+t[4]*p+t[7]*m+i+E,A=t[2]*n+t[5]*p+t[8]*m+a+D,j=1;if(e.drift===1||e.drift===2){let t=pe(v*u+i+E+(e.drift===1?x.travel:-x.travel),u);k=t-u/2;let n=J(t/(u*.12),0,1),r=J((u-t)/(u*.12),0,1);j=n*n*(3-2*n)*r*r*(3-2*r)}else if(e.drift===3){let e=pe(g*d+a+D+x.travel,d);A=e-d/2;let t=J(e/(d*.1),0,1);j=t*t*(3-2*t)}let M=e.camera-A;if(M<ne||M>K){T.alpha[f]=0;continue}let N=J((M-1)/3,0,1);j*=N*N*(3-2*N);let P=O*G/o/M*.5*y.width+y.width/2,F=k*G/M*.5*y.height+y.height/2,I=0,L=0;if(l>.001){let t=P-b.sx,n=F-b.sy,r=Math.hypot(t,n),i=Math.exp(-(t*t+n*n)/(c*c))*e.hoverFactor*l;e.hoverEffect===1&&r>.001?(I+=t/r*c*.5*i,L+=n/r*c*.5*i):e.hoverEffect===2&&(I-=t*.6*i,L-=n*.6*i)}for(let e of S){let t=e.age/q,n=P-e.x,r=F-e.y,i=Math.hypot(n,r);if(i<.001)continue;let a=Math.exp(-(((i-t*ie)/ae)**2)),o=J(i/30,0,1),s=a*(1-t)*(1-t)*56*o*o*(3-2*o);I+=n/i*s,L+=r/i*s}P+=I,F+=L;let R=J((K-M)/(K-K*.9),0,1),z=J(x.reveal*1.6-_*.6,0,1);T.x[f]=P,T.y[f]=F,T.ahead[f]=M,T.alpha[f]=R*R*(3-2*R)*j*z*z}return n},I=(e,t)=>{let n=F(e,t),r=e.connectionDistance,i=Math.max(1,Math.ceil(y.width/r)+2),a=new Map;for(let e=0;e<n;e++){if(T.alpha[e]<.02)continue;let t=(Math.floor(T.y[e]/r)+1)*i+Math.floor(T.x[e]/r)+1,n=a.get(t);n?n.push(e):a.set(t,[e])}let o=0,s=r*r;for(let[e,t]of a)for(let n of[0,1,i-1,i,i+1]){let i=n===0?t:a.get(e+n);if(i)for(let e=0;e<t.length;e++){let a=t[e];for(let t=n===0?e+1:0;t<i.length;t++){let e=i[t],n=T.x[a]-T.x[e],c=T.y[a]-T.y[e],l=n*n+c*c;if(l>s)continue;let u=J(1-Math.abs(T.ahead[a]-T.ahead[e])/18,0,1);if(u<=0)continue;if(o>=te)return o;let d=1-Math.sqrt(l)/r,p=o*8;f[p]=T.x[a],f[p+1]=T.y[a],f[p+2]=T.x[e],f[p+3]=T.y[e],f[p+4]=(w.colors[a*3]+w.colors[e*3])/2,f[p+5]=(w.colors[a*3+1]+w.colors[e*3+1])/2,f[p+6]=(w.colors[a*3+2]+w.colors[e*3+2])/2,f[p+7]=d*d*u*.7*Math.min(T.alpha[a],T.alpha[e]),o++}}}return o},R=()=>{let e=L.current;k(e);let a=A(e),[o,s,c]=j();if(n.viewport(0,0,t.width,t.height),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),e.connections){let t=I(e,a);t&&(n.useProgram(i.program),n.bindVertexArray(p),n.bindBuffer(n.ARRAY_BUFFER,d),n.bufferSubData(n.ARRAY_BUFFER,0,f.subarray(0,t*8)),n.uniform2f(i.uniforms.uView,y.width,y.height),n.uniform1f(i.uniforms.uRatio,y.ratio),n.uniform1f(i.uniforms.uWidth,1),n.uniform1f(i.uniforms.uOpacity,e.opacity),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,t))}let u=r.uniforms,m=0;for(let e=S.length-1;e>=0&&m<U;e--)C.set([S[e].x,S[e].y,S[e].age/q,1],m*4),m++;n.useProgram(r.program),n.bindVertexArray(l),n.uniformMatrix3fv(u.uRotation,!1,a),n.uniform3f(u.uOffset,o,s,c),n.uniform1f(u.uSpread,e.spread),n.uniform1f(u.uTime,x.clock),n.uniform1f(u.uCamera,e.camera),n.uniform1f(u.uAspect,y.width/y.height),n.uniform2f(u.uView,y.width,y.height),n.uniform1f(u.uRatio,y.ratio),n.uniform1f(u.uSize,e.size),n.uniform1f(u.uRandomness,e.randomness),n.uniform1f(u.uBlur,e.depthOfField*14),n.uniform1f(u.uFocus,e.camera+14),n.uniform1f(u.uGlow,e.lightMode?e.glow*.3:e.glow),n.uniform1f(u.uTwinkle,e.twinkle),n.uniform1i(u.uShape,e.shape),n.uniform1i(u.uDrift,e.drift),n.uniform1f(u.uTravel,x.travel),n.uniform4f(u.uPointer,b.sx,b.sy,b.active,e.hoverRadius),n.uniform1i(u.uEffect,e.hoverEffect),n.uniform1f(u.uStrength,e.hoverFactor),n.uniform4fv(u.uBursts,C),n.uniform1i(u.uBurstCount,m),n.uniform1f(u.uReveal,x.reveal),n.uniform1f(u.uSoft,e.soft?.2:0),n.uniform1f(u.uShimmer,+!e.lightMode),n.uniform1f(u.uOpacity,e.opacity),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,w.count),n.bindVertexArray(null)},z=e=>{if(E=0,!O||document.hidden)return;let t=L.current,n=D?J((e-D)/1e3,5e-4,.05):1/60;if(D=e,t.paused){x.reveal=1,R(),D=0;return}let r=+!h,i=n*t.speed*r;x.clock+=i,t.rotate&&(x.spin+=i*.6),x.travel+=n*t.driftSpeed*r*(t.drift===3?6:.9);let a=t.mouse&&b.inside&&!h,o=1-Math.exp(-n/.35),s=a&&t.hoverEffect===0?t.hoverFactor:0;x.offsetX+=(-b.nx*s-x.offsetX)*o,x.offsetY+=(-b.ny*s-x.offsetY)*o,b.sx+=(b.x-b.sx)*(1-Math.exp(-n/.06)),b.sy+=(b.y-b.sy)*(1-Math.exp(-n/.06)),b.active+=(+!!a-b.active)*(1-Math.exp(-n/.2));for(let e=S.length-1;e>=0;e--)S[e].age+=n,S[e].age>=q&&S.splice(e,1);!t.intro||h?x.reveal=1:x.reveal<1&&(x.reveal=Math.min(1,x.reveal+n/re)),R(),E=requestAnimationFrame(z)},B=()=>{!E&&O&&!document.hidden&&(E=requestAnimationFrame(z))},V=()=>{let n=L.current,r=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight),a=Math.min(n.dpr||window.devicePixelRatio||1,2);y.width=r,y.height=i,t.width=Math.max(1,Math.round(r*a)),t.height=Math.max(1,Math.round(i*a)),y.ratio=t.width/r,R(),B()},H=t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top,a=b.inside;b.inside=r>=0&&i>=0&&r<=n.width&&i<=n.height,b.x=r,b.y=n.height-i,b.nx=r/Math.max(1,n.width)*2-1,b.ny=-(i/Math.max(1,n.height)*2-1),b.inside&&!a&&(b.sx=b.x,b.sy=b.y)},Y=e=>{H(e),L.current.paused||B()},X=e=>{let t=L.current;H(e),b.inside&&t.clickBurst&&!t.paused&&!h&&(S.push({x:b.x,y:b.y,age:0}),S.length>U&&S.shift(),B())},Z=e=>{e.pointerType!==`mouse`&&(b.inside=!1)},me=()=>{b.inside=!1},he=()=>{D=0,B()},Q=new ResizeObserver(V);Q.observe(e);let ge=new IntersectionObserver(e=>{O=e.some(e=>e.isIntersecting),O&&(D=0,B())});ge.observe(e),window.addEventListener(`pointermove`,Y,{passive:!0}),window.addEventListener(`pointerdown`,X,{passive:!0}),window.addEventListener(`pointerup`,Z,{passive:!0}),window.addEventListener(`pointercancel`,Z,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,me),document.addEventListener(`visibilitychange`,he),V();let _e=L.current.dpr;return P.current=()=>{let e=L.current;e.dpr===_e?(E||R(),B()):(_e=e.dpr,V())},()=>{cancelAnimationFrame(E),P.current=null,Q.disconnect(),ge.disconnect(),window.removeEventListener(`pointermove`,Y),window.removeEventListener(`pointerdown`,X),window.removeEventListener(`pointerup`,Z),window.removeEventListener(`pointercancel`,Z),document.documentElement.removeEventListener(`pointerleave`,me),document.removeEventListener(`visibilitychange`,he),n.deleteProgram(r.program),n.deleteProgram(i.program),[a,o,s,c,d].forEach(e=>n.deleteBuffer(e)),n.deleteVertexArray(l),n.deleteVertexArray(p),t.isConnected||n.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),(0,u.useEffect)(()=>{P.current?.()}),(0,h.jsx)(`div`,{ref:M,className:`particles-container${A?` ${A}`:``}`,style:j,children:(0,h.jsx)(`canvas`,{ref:N,className:`particles-canvas`,"aria-hidden":`true`})})},Z=`modulepreload`,me=function(e){return`/Grow/`+e},he={},Q={},ge=function(e){return e.pathname.endsWith(`.css`)},_e=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},$=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=me(t,n);let r=s(t),i=ge(r);return _e(he,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Q[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Z,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Q[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Q[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ve=(0,u.lazy)(()=>$(()=>import(`./Lanyard-BNG1XAL8.js`),__vite__mapDeps([0,1,2,3,4])));function ye(){let e=(0,u.useRef)(null),t=T(e);R(`GROW | Grow shop de cultivo en Uruguay`,`Grow shop de cultivo de interior: semillas, fertilizantes, iluminación, carpas y riego, asesorado por gente que cultiva. Consultá por WhatsApp.`);let n={"@context":`https://schema.org`,"@type":`Store`,name:`GROW`,description:`Grow shop de cultivo de interior en Uruguay`,url:p.siteUrl,areaServed:`Uruguay`};return(0,h.jsxs)(`div`,{className:`home`,children:[(0,h.jsx)(`h1`,{className:`sr-only`,children:`GROW — Grow shop de cultivo de interior en Montevideo`}),(0,h.jsx)(`div`,{className:`home-bg`,"aria-hidden":`true`}),(0,h.jsx)(`div`,{className:`home-particles`,"aria-hidden":`true`,children:(0,h.jsx)(X,{particleCount:200,particleSpread:10,speed:.1,particleColors:[`#cfe0d2`,`#f6f5ef`,`#d99a3d`],particleBaseSize:100,sizeRandomness:1,glow:.6,twinkle:.4,drift:`up`,driftSpeed:.5,moveParticlesOnHover:!1,clickBurst:!1,disableRotation:!0})}),(0,h.jsx)(`script`,{type:`application/ld+json`,children:JSON.stringify(n)}),(0,h.jsx)(C,{id:`inicio`,index:`00`,label:`Grow shop · ${p.city}`,statement:`Todo cultivo empieza con una *semilla*.`,text:`Semillas, fertilizantes, iluminación, carpas y riego, elegidos por gente que cultiva. Armamos tu kit y te acompañamos de la semilla a la cosecha.`,action:(0,h.jsx)(w,{to:`/catalogo`,label:`Ver kits`,children:`Ver kits`})}),(0,h.jsxs)(`section`,{className:`chapter chapter--harvest chapter--wallpaper`,id:`cosechar`,"aria-label":`Capítulo 05 — Cosechar`,children:[(0,h.jsx)(`div`,{className:`chapter__bg`,"aria-hidden":`true`,children:(0,h.jsx)(`div`,{className:`plant-wallpaper plant-wallpaper--closeup`})}),(0,h.jsx)(`div`,{className:`chapter__scrim`,"aria-hidden":`true`}),(0,h.jsxs)(`div`,{className:`chapter__inner`,children:[(0,h.jsx)(`p`,{className:`eyebrow eyebrow--dark chapter__label`,children:`04 — Cosechar`}),(0,h.jsx)(S,{className:`chapter__statement chapter__statement--harvest`,children:`Menos del *1%* de las semillas llega a cosecha.`}),(0,h.jsx)(`p`,{className:`chapter__text`,children:`Y las que llegan, valen el viaje.`}),(0,h.jsx)(w,{to:`/catalogo`,label:`Ver catálogo`,children:`Ver catálogo`})]})]}),(0,h.jsxs)(`section`,{className:`club club--wallpaper`,"aria-label":`El club GROW`,children:[(0,h.jsx)(`div`,{className:`chapter__bg`,"aria-hidden":`true`,children:(0,h.jsx)(`div`,{className:`plant-wallpaper plant-wallpaper--leaf`})}),(0,h.jsx)(`div`,{className:`chapter__scrim`,"aria-hidden":`true`}),(0,h.jsxs)(`div`,{className:`club__inner`,children:[(0,h.jsxs)(`div`,{className:`club__copy`,children:[(0,h.jsx)(`p`,{className:`eyebrow eyebrow--dark`,children:`El club GROW`}),(0,h.jsxs)(`h2`,{className:`club__title`,children:[`Tu credencial de `,(0,h.jsx)(`em`,{children:`cultivador`}),`.`]}),(0,h.jsx)(`p`,{className:`club__note`,children:`Arrastrala, lanzala, girala. La credencial 3D es nuestra promesa: asesoramiento de verdad para tu cultivo, de la semilla a la cosecha.`}),(0,h.jsx)(`a`,{className:`club__cta`,href:m(),target:`_blank`,rel:`noreferrer`,children:`Pedir la mía por WhatsApp`})]}),(0,h.jsx)(`div`,{className:`club__lanyard`,ref:e,children:t?(0,h.jsx)(u.Suspense,{fallback:(0,h.jsx)(`div`,{className:`club__lanyard-loading`,"aria-hidden":`true`}),children:(0,h.jsx)(ve,{frontImage:F(),backImage:I(),strapImage:L(),cardColor:`#0e1710`,strapColor:`#0e1710`,metal:`gold`,finish:`glossy`,breeze:.15})}):null})]})]}),(0,h.jsx)(`section`,{className:`practical`,id:`catalogo`,"aria-label":`Catálogo`,children:(0,h.jsxs)(`div`,{className:`practical__inner`,children:[(0,h.jsx)(`p`,{className:`eyebrow eyebrow--dark`,children:`El mundo práctico`}),(0,h.jsxs)(`h2`,{className:`practical__title`,children:[`La `,(0,h.jsx)(`em`,{children:`historia`}),` sigue en el catálogo.`]}),(0,h.jsx)(`p`,{className:`practical__note`,children:`Filtros por categoría, uso y nivel; detalle de producto con ficha técnica y consultas por WhatsApp.`}),(0,h.jsx)(s,{className:`practical__cta`,to:`/catalogo`,children:`Ver catálogo completo`})]})})]})}var be=(0,u.lazy)(()=>$(()=>import(`./CatalogoPage-CFV3zhSD.js`),__vite__mapDeps([5,1,2,6,7,8,9,10,11]))),xe=(0,u.lazy)(()=>$(()=>import(`./ProductoPage-E8JsbSPx.js`),__vite__mapDeps([12,1,2,7,8,9,13,6,10,14]))),Se=(0,u.lazy)(()=>$(()=>import(`./ContactoPage-Dl7i9KIV.js`),__vite__mapDeps([15,1,2,13,8,9,16]))),Ce=(0,u.lazy)(()=>$(()=>import(`./AdminGate-3ph89U8s.js`),__vite__mapDeps([17,2,1,18,8,9]))),we=(0,u.lazy)(()=>$(()=>import(`./AdminLayout-B7_grCFG.js`),__vite__mapDeps([19,2,1,18,8,9,20]))),Te=(0,u.lazy)(()=>$(()=>import(`./AdminLoginPage-DQoKBIKg.js`),__vite__mapDeps([21,1,2,18,8,9,22]))),Ee=(0,u.lazy)(()=>$(()=>import(`./AdminProductsPage-UrJ5s_mv.js`),__vite__mapDeps([23,1,2,24,8,9,7,25]))),De=(0,u.lazy)(()=>$(()=>import(`./AdminInquiriesPage-DW7wbVFb.js`),__vite__mapDeps([26,1,2,24,8,9,27]))),Oe=`/Grow/`.replace(/\/$/,``)||`/`;function ke(){let{pathname:e}=i(),r=e.startsWith(`/admin`);return(0,h.jsxs)(h.Fragment,{children:[r?null:(0,h.jsx)(v,{}),(0,h.jsx)(b,{}),(0,h.jsx)(`main`,{id:`contenido`,children:(0,h.jsxs)(n,{children:[(0,h.jsx)(c,{path:`/`,element:(0,h.jsx)(ye,{})}),(0,h.jsx)(c,{path:`/admin/login`,element:(0,h.jsx)(Te,{})}),(0,h.jsxs)(c,{path:`/admin`,element:(0,h.jsx)(Ce,{children:(0,h.jsx)(we,{})}),children:[(0,h.jsx)(c,{index:!0,element:(0,h.jsx)(u.Suspense,{fallback:(0,h.jsx)(`div`,{className:`page-loading`,"aria-live":`polite`,children:`Cargando…`}),children:(0,h.jsx)(Ee,{})})}),(0,h.jsx)(c,{path:`consultas`,element:(0,h.jsx)(u.Suspense,{fallback:(0,h.jsx)(`div`,{className:`page-loading`,"aria-live":`polite`,children:`Cargando…`}),children:(0,h.jsx)(De,{})})})]}),(0,h.jsx)(c,{path:`/catalogo`,element:(0,h.jsx)(u.Suspense,{fallback:(0,h.jsx)(`div`,{className:`page-loading`,"aria-live":`polite`,children:`Cargando…`}),children:(0,h.jsx)(be,{})})}),(0,h.jsx)(c,{path:`/catalogo/:slug`,element:(0,h.jsx)(u.Suspense,{fallback:(0,h.jsx)(`div`,{className:`page-loading`,"aria-live":`polite`,children:`Cargando…`}),children:(0,h.jsx)(xe,{})})}),(0,h.jsx)(c,{path:`/contacto`,element:(0,h.jsx)(u.Suspense,{fallback:(0,h.jsx)(`div`,{className:`page-loading`,"aria-live":`polite`,children:`Cargando…`}),children:(0,h.jsx)(Se,{})})}),(0,h.jsx)(c,{path:`*`,element:(0,h.jsx)(t,{to:`/`,replace:!0})})]})}),r?null:(0,h.jsx)(y,{})]})}function Ae(){return(0,h.jsx)(a,{basename:Oe,children:(0,h.jsx)(ke,{})})}(0,d.createRoot)(document.getElementById(`root`)).render((0,h.jsx)(u.StrictMode,{children:(0,h.jsx)(Ae,{})}));export{p as n,m as r,R as t};