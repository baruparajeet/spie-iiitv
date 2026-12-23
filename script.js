
document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll("nav a[href^='#']");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Smooth navigation
    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "instant" : "smooth"
                });

                history.replaceState(null, "", link.hash);
            }
        });
    });

    // Active navigation highlighting
    function updateNavigation() {

        const header = document.querySelector("header");
        const offset = header.offsetHeight + 60;
        let current = "home";

        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= offset) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            const active =
                link.getAttribute("href") === "#" + current;

            link.style.background = active ? "#005b96" : "";

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener("scroll", updateNavigation, {
        passive: true
    });

    updateNavigation();

    // Section reveal animations
    if (!reducedMotion && "IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.animate(
                        [
                            {
                                opacity: 0.3,
                                transform: "translateY(20px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 650,
                            easing: "ease-out"
                        }
                    );

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        sections.forEach(section => {
            if (!section.classList.contains("hero")) {
                observer.observe(section);
            }
        });
    }

    // Dynamic copyright year
    const copyright = document.querySelector("footer p");

    if (copyright) {
        copyright.textContent =
            "© " + new Date().getFullYear() +
            " SPIE Student Chapter, IIIT Vadodara.";
    }

});

document.addEventListener("DOMContentLoaded", () => {
 const hero=document.querySelector(".hero"); if(!hero)return;
 const canvas=document.createElement("canvas"); canvas.setAttribute("aria-hidden","true");
 Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:"1"});
 hero.prepend(canvas); const ctx=canvas.getContext("2d"); if(!ctx)return;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let w,h,angle=0,mx=0,my=0,visible=true;
 const points=Array.from({length:1400},(_,i)=>{const y=1-2*i/1399,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));return [r*Math.cos(a),y,r*Math.sin(a)];});
 function resize(){w=hero.clientWidth;h=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw();}
 hero.addEventListener("pointermove",e=>{const b=hero.getBoundingClientRect();mx=(e.clientX-b.left)/w-.5;my=(e.clientY-b.top)/h-.5;});
 hero.addEventListener("pointerleave",()=>{mx=0;my=0;});
 function draw(){ctx.clearRect(0,0,w,h);const cx=w*.78,cy=h*.5,R=Math.min(w*.23,h*.38),a=angle+mx*.8,b=.3+my*.6;
 const g=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.6);g.addColorStop(0,"rgba(0,185,255,.19)");g.addColorStop(1,"rgba(0,185,255,0)");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(cx,cy,R*1.25,R*.34,angle*.25+j*Math.PI/3,0,Math.PI*2);ctx.strokeStyle="rgba(100,210,255,.18)";ctx.stroke();}
 for(const [x,y,z] of points){const X=x*Math.cos(a)-z*Math.sin(a),Z=x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(b)-Z*Math.sin(b),D=y*Math.sin(b)+Z*Math.cos(b),p=3/(3-D);ctx.beginPath();ctx.arc(cx+X*R*p,cy+Y*R*p,1.25*p,0,Math.PI*2);ctx.fillStyle="rgba(115,225,255,"+(.2+(D+1)*.37)+")";ctx.fill();}
 }
 if("IntersectionObserver" in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;}).observe(hero);
 function frame(t){if(visible&&!document.hidden){angle=t*.00022;draw();}requestAnimationFrame(frame);}
 window.addEventListener("resize",resize);resize();if(!reduced)requestAnimationFrame(frame);
});
