!1);
const y0=xi.exports;
xi.exports.create;
const xS=({
  onRevealed:e,
  revealed:t
})=>{
  const n=w.useRef(null),
  r=w.useRef(null),
  o=w.useRef(null),
  i=w.useRef(!1),
  [
    s,
    l
  ]=w.useState(t),
  a=w.useRef(null);
  w.useEffect(()=>{
    const y=r.current;
    if(!y)return;
    const h=y.getBoundingClientRect(),
    p=window.devicePixelRatio||1,
    g=h.width*p,
    E=h.height*p;
    y.width=g,
    y.height=E;
    const k=document.createElement("canvas");
    k.width=g,
    k.height=E;
    const N=k.getContext("2d");
    N&&(N.fillStyle="#ffffff",
    N.fillRect(0,
    0,
    g,
    E)),
    o.current=k;
    const P=y.getContext("2d");
    if(!P)return;
    const M=()=>{
      P.save(),
      P.setTransform(1,
      0,
      0,
      1,
      0,
      0),
      P.clearRect(0,
      0,
      g,
      E);
      const D=P.createLinearGradient(0,
      0,
      g,
      E);
      D.addColorStop(0,
      "#7dd3fc"),
      D.addColorStop(.5,
      "#38bdf8"),
      D.addColorStop(1,
      "#0284c7"),
      P.fillStyle=D,
      P.fillRect(0,
      0,
      g,
      E);
      const A=P.createLinearGradient(0,
      0,
      0,
      E);
      A.addColorStop(0,
      "rgba(255, 255, 255, 0.4)"),
      A.addColorStop(.4,
      "rgba(255, 255, 255, 0.15)"),
      A.addColorStop(1,
      "rgba(255, 255, 255, 0)"),
      P.fillStyle=A,
      P.fillRect(0,
      0,
      g,
      E),
      P.save(),
      P.fillStyle="#ffffff",
      P.shadowColor="rgba(2, 44, 86, 0.6)",
      P.shadowBlur=8*p,
      P.shadowOffsetY=2*p,
      P.font=`600 ${14*p}px "Cinzel", serif`,
      P.textAlign="center",
      P.textBaseline="middle",
      P.fillText("✦  SCRATCH TO REVEAL  ✦",
      g/2,
      E/2),
      P.restore(),
      P.save(),
      P.globalCompositeOperation="destination-in",
      P.setTransform(1,
      0,
      0,
      1,
      0,
      0),
      P.drawImage(k,
      0,
      0),
      P.restore(),
      P.restore(),
      s||(a.current=requestAnimationFrame(M))
    };
    return M(),
    ()=>{
      a.current&&cancelAnimationFrame(a.current)
    }
  },
  [
    s
  ]);
  const u=()=>{
    const y=o.current;
    if(!y||s)return;
    const h=y.getContext("2d");
    if(!h)return;
    const{
      width:p,
      height:g
    }=y,
    E=h.getImageData(0,
    0,
    p,
    g).data;
    let k=0;
    for(let P=3;
    P<E.length;
    P+=120)E[
      P
    ]<60&&k++;
    const N=E.length/120;
    if(k/N>.3){
      l(!0),
      a.current&&cancelAnimationFrame(a.current);
      const P=r.current;
      if(P){
        const M=P.getContext("2d");
        M==null||M.clearRect(0,
        0,
        P.width,
        P.height)
      }f(),
      e()
    }
  },
  c=(y,
  h)=>{
    const p=o.current,
    g=r.current;
    if(!p||!g)return;
    const E=p.getContext("2d");
    if(!E)return;
    const k=g.getBoundingClientRect(),
    N=window.devicePixelRatio||1,
    P=(y-k.left)*N,
    M=(h-k.top)*N;
    E.save(),
    E.globalCompositeOperation="destination-out",
    E.beginPath(),
    E.arc(P,
    M,
    36*N,
    0,
    Math.PI*2),
    E.fill(),
    E.restore(),
    u()
  },
  f=()=>{
    const y=h=>y0({
      particleCount:120,
      spread:90,
      origin:h,
      colors:[
        "#7dd3fc",
        "#fbbf24",
        "#ffffff",
        "#0284c7"
      ]
    });
    y({
      x:.3,
      y:.5
    }),
    y({
      x:.7,
      y:.5
    })
  },
  m=y=>{
    i.current=!0;
    try{
      y.target.setPointerCapture(y.pointerId)
    }catch{
      
    }c(y.clientX,
    y.clientY)
  },
  d=y=>{
    i.current&&c(y.clientX,
    y.clientY)
  },
  S=()=>{
    i.current=!1
  },
  x=y=>{
    if(!i.current||!y.touches[
      0
    ])return;
    const h=y.touches[
      0
    ];
    c(h.clientX,
    h.clientY)
  };
  return v.jsxs("div",
  {
    ref:n,
    className:"relative mx-auto w-full max-w-md h-32 rounded-2xl overflow-hidden border-0 shadow-soft select-none",
    children:[
      v.jsxs("div",
      {
        className:"absolute inset-0 flex flex-col items-center justify-center bg-white/90 backdrop-blur-md",
        children:[
          v.jsx("p",
          {
            className:"font-cinzel tracking-[0.35em] text-sage-deep text-base",
            children:"SAVE THE DATE"
          }),
          v.jsx("p",
          {
            className:"font-script text-4xl text-rose-deep mt-1",
            children:"26th & 27th October 2026"
          })
        ]
      }),
      !t&&v.jsx("canvas",
      {
        ref:r,
        onPointerDown:m,
        onPointerMove:d,
        onPointerUp:S,
        onPointerLeave:S,
        onTouchStart:y=>{
          i.current=!0,
          y.touches[
            0
          ]&&c(y.touches[
            0
          ].clientX,
          y.touches[
            0
          ].clientY)
        },
        onTouchMove:x,
        onTouchEnd:S,
        onMouseDown:y=>{
          i.current=!0,
          c(y.clientX,
          y.clientY)
        },
        onMouseMove:y=>{
          i.current&&c(y.clientX,
          y.clientY)
        },
        onMouseUp:S,
        className:"absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-none z-30"
      })
    ]
  })
},
wS=_m("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
{
  variants:{
    variant:{
      default:"bg-primary text-primary-foreground hover:bg-primary/90",
      destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",
      outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",
      secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",
      ghost:"hover:bg-accent hover:text-accent-foreground",
      link:"text-primary underline-offset-4 hover:underline"
    },
    size:{
      default:"h-10 px-4 py-2",
      sm:"h-9 rounded-md px-3",
      lg:"h-11 rounded-md px-8",
      icon:"h-10 w-10"
    }
  },
  defaultVariants:{
    variant:"default",
    size:"default"
  }
}),
$s=w.forwardRef(({
  className:e,
  variant:t,
  size:n,
  asChild:r=!1,
  ...o
},
i)=>{
  const s=r?Hx:"button";
  return v.jsx(s,
  {
    className:Xn(wS({
      variant:t,
      size:n,
      className:e
    })),
    ref:i,
    ...o
  })
});
$s.displayName="Button";
const SS=()=>{
  const[
    e,
    t
  ]=w.useState(!1),
  [
    n,
