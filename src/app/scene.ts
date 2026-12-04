import * as THREE from 'three';

declare global {
  interface Window {
    __gl: any;
    ScrollTrigger: any;
  }
}

export function initScene() {
  const canvas = document.getElementById('gl') as HTMLCanvasElement;
  const mobile = matchMedia('(max-width: 760px)').matches;
  let renderer: any;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch (e) {
    document.documentElement.classList.add('no-gl');
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 0.75 : 1.25));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;
  const u = {
    uTime: { value: 0 },
    uDark: { value: 0 },
    uAspect: { value: 1 },
    uMouse: { value: new THREE.Vector2() },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
    uniform float uTime; uniform float uDark; uniform float uAspect; uniform vec2 uMouse; varying vec2 vUv;
    ${NOISE}
    float fbm(vec3 p){ float a=0.55, s=0.0; for(int i=0;i<3;i++){ s+=a*snoise(p); p*=1.9; a*=0.45; } return s; }
    void main(){
      vec2 p = (vUv-0.5)*vec2(uAspect,1.0)*0.6 + uMouse*0.04;
      float t = uTime*0.04;
      vec2 q = vec2(fbm(vec3(p,t)), fbm(vec3(p+vec2(5.2,1.3),t)));
      vec2 r = vec2(fbm(vec3(p+1.6*q+vec2(1.7,9.2),t*1.3)), fbm(vec3(p+1.6*q+vec2(8.3,2.8),t*1.3)));
      float f = fbm(vec3(p+1.4*r, t*0.8));
      vec3 pink  = vec3(1.00,0.40,0.62);
      vec3 peach = vec3(1.00,0.70,0.52);
      vec3 sky   = vec3(0.56,0.78,1.00);
      vec3 blue  = vec3(0.34,0.46,1.00);
      vec3 lilac = vec3(0.84,0.70,1.00);
      vec3 c = mix(pink, peach, smoothstep(-0.3,0.5,f));
      c = mix(c, sky, smoothstep(-0.25,0.45,r.x));
      c = mix(c, blue, smoothstep(0.25,0.9,r.y+q.x*0.5));
      c = mix(c, lilac, smoothstep(0.4,1.0,length(q))*0.35);
      float fold = smoothstep(0.35,0.0,abs(f-0.18))*0.6;
      vec3 irid = 0.5+0.5*cos(6.2831*(f*1.6+vec3(0.0,0.33,0.67)));
      c = mix(c, irid*0.6+c*0.6, fold*0.35);
      float amount = smoothstep(-0.35,0.85,f+0.4*length(r)-0.1);
      vec3 lightBase = vec3(0.975,0.962,0.975);
      vec3 darkBase  = vec3(0.035,0.03,0.055);
      vec3 light = mix(lightBase, c, 0.08+0.72*pow(amount,1.5));
      vec3 dark  = mix(darkBase, c*0.9, 0.08+0.66*amount);
      vec3 col = mix(light, dark, uDark);
      float v = smoothstep(1.25,0.25,length((vUv-0.5)*vec2(uAspect*0.9,1.2)));
      col = mix(col, mix(lightBase, darkBase, uDark), (1.0-v)*0.5);
      gl_FragColor = vec4(col,1.0);
    }`,
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  let lastW = 0,
    lastH = 0;
  function resize() {
    if (mobile && innerWidth === lastW && Math.abs(innerHeight - lastH) < 160) return;
    lastW = innerWidth;
    lastH = innerHeight;
    renderer.setSize(innerWidth, innerHeight, false);
    u.uAspect.value = innerWidth / innerHeight;
  }
  addEventListener('resize', resize);
  resize();
  const m = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener(
    'pointermove',
    (e) => {
      m.tx = (e.clientX / innerWidth) * 2 - 1;
      m.ty = -((e.clientY / innerHeight) * 2 - 1);
    },
    { passive: true },
  );
  const t0 = performance.now();
  let running = true;
  let frame = 0;
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) loop();
  });
  function loop() {
    if (!running) return;
    if (mobile && frame++ % 2) {
      requestAnimationFrame(loop);
      return;
    }
    u.uTime.value = (performance.now() - t0) / 1000;
    m.x += (m.tx - m.x) * 0.04;
    m.y += (m.ty - m.y) * 0.04;
    u.uMouse.value.set(m.x, m.y);
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  window.__gl = {
    setTheme(dark: boolean) {
      u.uDark.value = dark ? 1 : 0;
    },
    setScroll() {},
    setContact() {},
  };
  window.__gl.setTheme(document.documentElement.dataset['theme'] === 'dark');
  loop();
  document.documentElement.classList.add('gl-ready');
  window.dispatchEvent(new Event('gl-ready'));
}
