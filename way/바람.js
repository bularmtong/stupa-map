import {ink,smooth} from './장면.js';

export function breeze(canvas) {
  const pen=canvas.getContext('2d');
  let w=0,h=0,mobile=false,ratio=1,leaves=[],t=0,length=0,wet=false;
  const names=['낙엽1','낙엽2','낙엽3'];
  return {
    size(W,H,m) { w=W; h=H; mobile=m; ratio=Math.min(devicePixelRatio,m?1.5:1); canvas.width=Math.round(w*ratio); canvas.height=Math.round(h*ratio); },
    get blowing(){return length>0;},
    strength(){ return length?smooth(0,1.2,t)*(1-smooth(length-2.2,length,t)):0; },
    start() {
      if(length) return;
      const n=mobile?2+(Math.random()<.4):2+(Math.random()<.6)+(Math.random()<.3);
      t=0; leaves=Array.from({length:n},(_,i)=>{
        const near=.55+Math.random()*.6;
        return {name:names[Math.floor(Math.random()*3)],late:i*(.5+Math.random()*.7),life:4.6+Math.random()*1.6,
          x:-.04+Math.random()*.45,y:.50+Math.random()*.22,go:(mobile?.62:.42)+Math.random()*.22,fall:.05+Math.random()*.13,
          size:(mobile?17:23)*near,turn:Math.random()*6.3,spin:.8+Math.random()*1.3,sway:Math.random()*6.3,ink:.26+.24*near};
      });
      length=Math.max(...leaves.map(l=>l.late+l.life))+.3;
      for(const l of leaves) ink(l.name);
    },
    stop(){ length=0; leaves=[]; if(wet){pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,canvas.width,canvas.height);wet=false;} },
    step(dt) {
      if(!length) return;
      t+=dt;
      pen.setTransform(1,0,0,1,0,0); pen.clearRect(0,0,canvas.width,canvas.height); wet=true;
      if(t>=length) { this.stop(); return; }
      for(const l of leaves) {
        const u=(t-l.late)/l.life;
        if(u<=0||u>=1) continue;
        const art=ink(l.name);
        if(!art.complete||!art.naturalWidth) continue;
        const x=(l.x+l.go*(u*.8+.2*u*u))*w, y=(l.y+l.fall*u-.055*Math.sin(u*Math.PI*1.25)+.018*Math.sin(u*9+l.sway))*h;
        const roll=l.turn+l.spin*u*3.2+.5*Math.sin(u*7+l.sway), flat=.50+.50*Math.abs(Math.cos(u*8.2*l.spin*.6+l.sway));
        const s=l.size/art.naturalHeight, c=Math.cos(roll)*s*ratio, q=Math.sin(roll)*s*ratio;
        pen.globalAlpha=l.ink*smooth(0,.14,u)*(1-smooth(.80,1,u));
        pen.setTransform(c,q,-q*flat,c*flat,x*ratio,y*ratio);
        pen.drawImage(art,-art.naturalWidth/2,-art.naturalHeight/2);
      }
      pen.globalAlpha=1;
    }
  };
}
