
import { reduceMotion } from './utils.js';
export async function initThreeScene(){
  const host=document.querySelector('#three-scene');
  if(!host || reduceMotion || window.matchMedia('(max-width:740px)').matches) return;
  try {
    const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js');
    const canvas=document.createElement('canvas'); host.innerHTML=''; host.appendChild(canvas);
    const scene=new THREE.Scene(); scene.fog=new THREE.Fog(0x07111f,8,24);
    const camera=new THREE.PerspectiveCamera(34,host.clientWidth/host.clientHeight,.1,100); camera.position.set(0,1.05,8.4);
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)); renderer.setSize(host.clientWidth,host.clientHeight,false); renderer.outputColorSpace=THREE.SRGBColorSpace;
    scene.add(new THREE.AmbientLight(0x9fcaff,1.45)); const key=new THREE.PointLight(0x00d9ff,20,18); key.position.set(3.2,4.3,4.5); scene.add(key); const fill=new THREE.PointLight(0x7c3aed,14,16); fill.position.set(-4,1.5,3.4); scene.add(fill); const warm=new THREE.PointLight(0xff9d00,9,12); warm.position.set(3,-1,2); scene.add(warm);
    const group=new THREE.Group(); scene.add(group);
    const metal=(color,rough=.26,metalness=.66)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness});
    const glow=(color,opacity=.8)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity});
    const box=(w,h,d,material,pos,rot={})=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(...pos);m.rotation.set(rot.x||0,rot.y||0,rot.z||0);group.add(m);return m;};
    // Base, hinge, screen shell.
    box(4.75,.22,3.08,metal(0x0c2a57,.2),[0,-1.06,0]); box(4.92,.035,3.22,glow(0x008cff,.72),[0,-.91,0]); box(3.38,2.13,.16,metal(0x183b70,.2),[0,.18,-.44],{x:-.08,y:-.13,z:-.02}); box(3.1,1.86,.035,glow(0x07111f,.95),[0,.18,-.54],{x:-.08,y:-.13,z:-.02});
    // Screen UI with separate code rails and cards.
    box(2.45,.05,.04,glow(0x00d9ff,.9),[-.26,.62,-.6],{x:-.08,y:-.13,z:0}); box(1.62,.04,.04,glow(0x6c8cff,.42),[-.68,.38,-.6],{x:-.08,y:-.13,z:0}); box(1.38,.04,.04,glow(0x6c8cff,.3),[-.55,.19,-.6],{x:-.08,y:-.13,z:0}); box(.58,.24,.04,glow(0x0066ff,.82),[-.93,-.2,-.6],{x:-.08,y:-.13,z:0});
    for(let i=0;i<4;i++) box(.46,.27,.04,glow(i===1?0x8b5cf6:0x00d9ff,.48),[.1+i*.57,-.02,-.6],{x:-.08,y:-.13,z:0});
    // Keyboard and trackpad.
    box(4.02,.08,1.5,metal(0x152b50,.2),[0,-.83,.18],{x:-.22,y:0,z:0}); box(.82,.018,.54,metal(0x0a1c39,.3),[0,-.765,.03],{x:-.22,y:0,z:0});
    for(let r=0;r<4;r++) for(let c=0;c<11;c++) box(.19,.018,.1,glow(c%4===0?0x178cff:0x355b9a,.22),[-1.55+c*.29,-.765,.48-r*.19],{x:-.22,y:0,z:0});
    // Floating code panels.
    const panel=box(.92,.7,.055,metal(0x101f3d,.18),[-2.35,.8,.05],{x:.08,y:.34,z:-.1}); panel.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.92,.7,.055)),new THREE.LineBasicMaterial({color:0x00d9ff,transparent:true,opacity:.8})));
    for(let i=0;i<4;i++) box(.54-i*.06,.035,.025,glow(i%2?0x8b5cf6:0x00d9ff,.74),[-2.55+i*.02,.98-i*.12,.02],{x:.08,y:.34,z:0});
    const panel2=box(.86,.62,.05,metal(0x251743,.18),[2.25,.9,.25],{x:-.08,y:-.28,z:.08}); panel2.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.86,.62,.05)),new THREE.LineBasicMaterial({color:0x8b5cf6,transparent:true,opacity:.9})));
    for(let i=0;i<3;i++) box(.45,.035,.025,glow(i===1?0xff9d00:0x8b5cf6,.72),[2.03+i*.04,.98-i*.15,.2],{x:-.08,y:-.28,z:0});
    // Floating software cards, cubes and orbital ring.
    const cards=[]; for(let i=0;i<5;i++){const c=box(.3,.42,.12,metal(i===1?0x5b21b6:i===3?0x8d2534:0x0066ff,.22),[(i-2)*.78,1.65+Math.sin(i)*.12,(i%2)*.25-.1],{x:.15,y:i*.13,z:i*.06}); c.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.3,.42,.12)),new THREE.LineBasicMaterial({color:i===1?0xb794ff:i===3?0xff9a9a:0x00d9ff,transparent:true,opacity:.72}))); cards.push(c); }
    const ring=new THREE.Mesh(new THREE.TorusGeometry(2.65,.012,8,96),new THREE.MeshBasicMaterial({color:0x008cff,transparent:true,opacity:.32})); ring.rotation.set(1.15,.05,-.18); ring.position.y=.35; group.add(ring);
    const cubes=[]; for(let i=0;i<14;i++){const c=box(.13+Math.random()*.16,.13+Math.random()*.16,.13+Math.random()*.16,i%5===0?metal(0x8b5cf6):metal(0x0066ff),[(Math.random()-.5)*5.3,Math.random()*3.6-1.1,(Math.random()-.5)*2.4]); cubes.push(c);}
    const pgeom=new THREE.BufferGeometry(), arr=[]; for(let i=0;i<260;i++) arr.push((Math.random()-.5)*10,(Math.random()-.5)*5,(Math.random()-.5)*5); pgeom.setAttribute('position',new THREE.Float32BufferAttribute(arr,3)); const particles=new THREE.Points(pgeom,new THREE.PointsMaterial({color:0x63b6ff,size:.022,transparent:true,opacity:.72})); scene.add(particles);
    let tx=0,ty=0; host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.48;ty=((e.clientY-r.top)/r.height-.5)*.25;});
    const start=performance.now(); function animate(t){const elapsed=t-start;group.rotation.y+=(tx-group.rotation.y)*.032;group.rotation.x+=(ty-group.rotation.x)*.032;ring.rotation.z=elapsed*.00008;particles.rotation.y=elapsed*.000025;cards.forEach((c,i)=>{c.position.y+=(1.65+Math.sin(i)*.12+Math.sin(elapsed*.0011+i)*.08-c.position.y)*.04;c.rotation.y+=.002*(i+1);});cubes.forEach((c,i)=>{c.rotation.x+=.004*(i%3+1);c.rotation.y+=.005*(i%4+1);});renderer.render(scene,camera);requestAnimationFrame(animate);} requestAnimationFrame(animate);
    new ResizeObserver(()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight,false);}).observe(host);
  } catch(e) { host.innerHTML='<div class="scene-fallback" aria-label="CSS fallback for the 3D scene"></div>'; }
}
