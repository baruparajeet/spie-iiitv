(() => {
 const canvas=document.getElementById("photon-sphere");
 const region=canvas?.parentElement,hero=region?.closest(".hero");
 if(!canvas||!region||!hero)return;
 const ctx=canvas.getContext("2d"); if(!ctx)return;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 let w=0,h=0,angle=0,mx=0,my=0,visible=true,raf=0,last=0;
 const points=Array.from({length:1400},(_,i)=>{const y=1-2*i/1399,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));return [r*Math.cos(a),y,r*Math.sin(a)];});
 function resize(){w=region.clientWidth;h=region.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw();}
 hero.addEventListener("pointermove",e=>{if(reduced.matches)return;const b=hero.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5;});
 hero.addEventListener("pointerleave",()=>{mx=0;my=0;});
 function draw(){if(!w||!h)return;ctx.clearRect(0,0,w,h);const cx=w*.5,cy=h*.5,R=Math.min(w*.36,h*.37),a=angle+mx*.8,b=.3+my*.6;
 const g=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.6);g.addColorStop(0,"rgba(0,185,255,.19)");g.addColorStop(1,"rgba(0,185,255,0)");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(cx,cy,R*1.25,R*.34,angle*.25+j*Math.PI/3,0,Math.PI*2);ctx.strokeStyle="rgba(100,210,255,.18)";ctx.stroke();}
 for(const [x,y,z] of points){const X=x*Math.cos(a)-z*Math.sin(a),Z=x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(b)-Z*Math.sin(b),D=y*Math.sin(b)+Z*Math.cos(b),p=3/(3-D);ctx.beginPath();ctx.arc(cx+X*R*p,cy+Y*R*p,1.25*p,0,Math.PI*2);ctx.fillStyle="rgba(115,225,255,"+(.2+(D+1)*.37)+")";ctx.fill();}
 }
 function frame(t){raf=0;if(reduced.matches||!visible||document.hidden){last=0;return;}if(last)angle+=Math.min(t-last,50)*.00022;last=t;draw();raf=requestAnimationFrame(frame);}
 function sync(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;draw();if(!reduced.matches&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}
 if("IntersectionObserver" in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync();}).observe(hero);
 if("ResizeObserver" in window)new ResizeObserver(resize).observe(region);else window.addEventListener("resize",resize);
 reduced.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);resize();sync();
})();
