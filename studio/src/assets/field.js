// Sample the illustrated filaments once, then project individual points in 3D.
// No frame-by-frame image processing or motion work on small/touch displays.
export function createField(host, image) {
  const canvas = host.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const button = document.querySelector('.motion');
  const hero = host.closest('.hero');
  const pointCount = 1150;
  const material = document.createElement('canvas');
  const n = material.width = material.height = 360;
  const sampler = material.getContext('2d', {willReadFrequently:true});
  sampler.drawImage(image, 0, 0, n, n);
  const pixels = sampler.getImageData(0, 0, n, n).data;
  const points = [];
  let seed = 19;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let trial = 0; trial < 30000 && points.length < pointCount; trial++) {
    const x = rand(), y = rand(), i = 4 * (Math.floor(y*n)*n + Math.floor(x*n));
    if (pixels[i + 2] < 100) continue;
    const angle = Math.atan2(y-.5,x-.5);
    const z = .6*Math.sin(angle*3 + Math.hypot(x-.5,y-.5)*10) + .4*rand();
    points.push({x,y,z,phase:rand()*6.28,size:.55+rand()*.95,light:pixels[i+1]>105});
  }
  const dust = Array.from({length:135}, () => ({
    x:rand(), y:rand(), z:rand()-.5, phase:rand()*6.28, size:.5+rand()*1.1
  }));
  const focus = {x:.5,y:.5};
  let x=.5, y=.5, playing=true, visible=false, frame, time=0, last=0;
  const resize = new ResizeObserver(() => {
    const size = Math.min(1440,Math.round(host.clientWidth * devicePixelRatio));
    if (size && canvas.width !== size) {
      canvas.width = canvas.height = size;
      paint();
    }
  });
  function paint() {
    const size = canvas.width;
    ctx.clearRect(0,0,size,size);
    const scale = size / 780;
    const yaw = .05*(x-.5)+.007*Math.sin(time*.54);
    const pitch = .045*(y-.5)+.008*Math.cos(time*.4);
    function dot(u,v,r,alpha,light) {
      ctx.globalAlpha = Math.min(1, Math.max(0,alpha));
      ctx.fillStyle = light ? '#acdcff' : '#356bff';
      ctx.beginPath();
      ctx.arc(u*size,v*size,r*scale,0,Math.PI*2);
      ctx.fill();
    }
    for (const p of dust) {
      const u = p.x + p.z*yaw*2 + .01*Math.sin(p.phase+time*.23);
      const v = p.y + p.z*pitch*2 + .019*Math.cos(p.phase+time*.3);
      const edge = Math.min(u,v,1-u,1-v);
      dot(u,v,p.size,(.36+.27*Math.sin(time+p.phase))*Math.min(1,edge*12),false);
    }
    for (const p of points) {
      const dx=p.x-x,dy=p.y-y;
      const strength=Math.max(0,1-(dx*dx+dy*dy)*32);
      const wave=.5+.5*Math.cos(15*p.x+9*p.y+2*p.z-1.4*time);
      const phase=time*.76+p.phase;
      const depth=1/(1-p.z*.017);
      const u=.5+(p.x-.5+p.z*yaw+.003*Math.cos(phase)+dx*strength*.27)*depth;
      const v=.5+(p.y-.5+p.z*pitch+.004*Math.sin(phase)+dy*strength*.27)*depth;
      dot(u,v,p.size*(.75+strength*.7),.08+.68*wave**4+.33*strength,p.light || strength>.3);
    }
  }
  function tick(now) {
    frame=requestAnimationFrame(tick);
    if (now-last < 1000/30-1) return;
    time+=Math.min(64,now-last)*.001;
    last=now;
    x+=(focus.x-x)*.09;
    y+=(focus.y-y)*.09;
    paint();
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && playing && !document.hidden) frame=requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(([entry]) => {visible=entry.isIntersecting; sync();});
  const events = new AbortController();
  const options = {signal:events.signal};
  hero.addEventListener('pointermove', event => {
    if (!playing) return;
    const box = host.getBoundingClientRect();
    focus.x = Math.max(0,Math.min(1,(event.clientX-box.left)/box.width));
    focus.y = Math.max(0,Math.min(1,(event.clientY-box.top)/box.height));
  }, options);
  hero.addEventListener('pointerleave', () => {focus.x=focus.y=.5;}, options);
  document.addEventListener('visibilitychange', sync, options);
  function updateButton() {
    button.setAttribute('aria-label', playing ? 'Pause artwork' : 'Play artwork');
    button.querySelector('path').setAttribute('d', playing ? 'M7 5h3v14H7zm7 0h3v14h-3z' : 'M7 4v16l13-8z');
  }
  button.addEventListener('click', () => { playing=!playing; updateButton(); sync(); },options);
  button.hidden=canvas.hidden=false;
  updateButton();
  resize.observe(host);
  observer.observe(host);
  return () => {
    cancelAnimationFrame(frame);
    events.abort();
    resize.disconnect();
    observer.disconnect();
    button.hidden=canvas.hidden=true;
  };
}
