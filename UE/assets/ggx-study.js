// Orthographic sphere with the direct-light BRDF used in the material-grid exercise.
(() => {
  "use strict";
  function encode(linear) {
    const x = linear / (1 + linear);
    return 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);
  }

  const lights = [
    [-0.52, 0.62, 0.58, 3.3],
    [0.93, 0.23, -0.28, 1.7],
    [-0.4, -0.85, -0.34, 0.38]
  ].map(([x,y,z,power]) => {
    const len = Math.hypot(x,y,z);
    x /= len; y /= len; z /= len;
    const h = Math.hypot(x,y,z+1);
    return {x,y,z,power,hx:x/h,hy:y/h,hz:(z+1)/h};
  });

  window.drawStudySphere = (canvas, roughness, metal, ev) => {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const result = ctx.createImageData(w,w);
    const pixels = result.data;
    const scale = Math.pow(2,ev);
    const a2 = Math.max(0.02, roughness ** 2) ** 2;
    const k = (roughness + 1) ** 2 / 8;
    const base = [0.82,0.33,0.085];
    const terms = lights.map(l => ({
      ...l,
      fresnel:base.map(v => {
        const f0 = metal ? v : 0.04;
        return f0 + (1 - f0) * (1 - l.hz) ** 5;
      })
    }));

    for(let y=0;y<w;y++) for(let x=0;x<w;x++){
      const nx = (x+0.5)*2/w-1;
      const ny = 1-(y+0.5)*2/w;
      const r2 = nx*nx+ny*ny;
      if(r2 >= 1) continue;
      const nz = Math.sqrt(1-r2);
      const index = (y*w+x)*4;
      let r=0,g=0,b=0;
      for(const l of terms){
        const nl = nx*l.x + ny*l.y + nz*l.z;
        if(nl<=0) continue;
        const nh = Math.max(0,nx*l.hx + ny*l.hy + nz*l.hz);
        const d = a2 / (Math.PI * (nh*nh*(a2-1)+1)**2);
        const geometry = (nz/(nz*(1-k)+k)) * (nl/(nl*(1-k)+k));
        const specular = d*geometry / Math.max(4*nz*nl,0.0001);
        const diffuse = metal ? 0 : 1/Math.PI;
        const f=l.fresnel, energy=nl*l.power;
        r += energy*(base[0]*diffuse*(1-f[0])+specular*f[0]);
        g += energy*(base[1]*diffuse*(1-f[1])+specular*f[1]);
        b += energy*(base[2]*diffuse*(1-f[2])+specular*f[2]);
      }
      pixels[index]=encode(r*scale);
      pixels[index+1]=encode(g*scale);
      pixels[index+2]=encode(b*scale);
      pixels[index+3]=Math.min(255, (1-r2)*w*64);
    }
    ctx.putImageData(result,0,0);
  };
})();
