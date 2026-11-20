e=lo;
var m0="TooltipArrow",
X2=w.forwardRef((e,
t)=>{
  const{
    __scopeTooltip:n,
    ...r
  }=e,
  o=xc(n);
  return K2(m0,
  n).isInside?null:v.jsx($2,
  {
    ...o,
    ...r,
    ref:t
  })
});
X2.displayName=m0;
function q2(e,
t){
  const n=Math.abs(t.top-e.y),
  r=Math.abs(t.bottom-e.y),
  o=Math.abs(t.right-e.x),
  i=Math.abs(t.left-e.x);
  switch(Math.min(n,
  r,
  o,
  i)){
    case i:return"left";
    case o:return"right";
    case n:return"top";
    case r:return"bottom";
    default:throw new Error("unreachable")
  }
}function Z2(e,
t,
n=5){
  const r=[
    
  ];
  switch(t){
    case"top":r.push({
      x:e.x-n,
      y:e.y+n
    },
    {
      x:e.x+n,
      y:e.y+n
    });
    break;
    case"bottom":r.push({
      x:e.x-n,
      y:e.y-n
    },
    {
      x:e.x+n,
      y:e.y-n
    });
    break;
    case"left":r.push({
      x:e.x+n,
      y:e.y-n
    },
    {
      x:e.x+n,
      y:e.y+n
    });
    break;
    case"right":r.push({
      x:e.x-n,
      y:e.y-n
    },
    {
      x:e.x-n,
      y:e.y+n
    });
    break
  }return r
}function J2(e){
  const{
    top:t,
    right:n,
    bottom:r,
    left:o
  }=e;
  return[
    {
      x:o,
      y:t
    },
    {
      x:n,
      y:t
    },
    {
      x:n,
      y:r
    },
    {
      x:o,
      y:r
    }
  ]
}function eS(e,
t){
  const{
    x:n,
    y:r
  }=e;
  let o=!1;
  for(let i=0,
  s=t.length-1;
  i<t.length;
  s=i++){
    const l=t[
      i
    ],
    a=t[
      s
    ],
    u=l.x,
    c=l.y,
    f=a.x,
    m=a.y;
    c>r!=m>r&&n<(f-u)*(r-c)/(m-c)+u&&(o=!o)
  }return o
}function tS(e){
  const t=e.slice();
  return t.sort((n,
  r)=>n.x<r.x?-1:n.x>r.x?1:n.y<r.y?-1:n.y>r.y?1:0),
  nS(t)
}function nS(e){
  if(e.length<=1)return e.slice();
  const t=[
    
  ];
  for(let r=0;
  r<e.length;
  r++){
    const o=e[
      r
    ];
    for(;
    t.length>=2;
    ){
      const i=t[
        t.length-1
      ],
      s=t[
        t.length-2
      ];
      if((i.x-s.x)*(o.y-s.y)>=(i.y-s.y)*(o.x-s.x))t.pop();
      else break
    }t.push(o)
  }t.pop();
  const n=[
    
  ];
  for(let r=e.length-1;
  r>=0;
  r--){
    const o=e[
      r
    ];
    for(;
    n.length>=2;
    ){
      const i=n[
        n.length-1
      ],
      s=n[
        n.length-2
      ];
      if((i.x-s.x)*(o.y-s.y)>=(i.y-s.y)*(o.x-s.x))n.pop();
      else break
    }n.push(o)
  }return n.pop(),
  t.length===1&&n.length===1&&t[
    0
  ].x===n[
    0
  ].x&&t[
    0
  ].y===n[
    0
  ].y?t:t.concat(n)
}var rS=d0,
g0=p0;
const oS=rS,
iS=w.forwardRef(({
  className:e,
  sideOffset:t=4,
  ...n
},
r)=>v.jsx(g0,
{
  ref:r,
  sideOffset:t,
  className:Xn("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
  e),
  ...n
}));
iS.displayName=g0.displayName;
const sS="/assets/sk-logo-Jm9tRXWB.png",
lS="/assets/beach-bg-long-C8srTD2B.png",
mf="/assets/pigeon-DTHfuh8x.png",
v0=()=>v.jsxs(v.Fragment,
{
  children:[
    v.jsx("style",
    {
      children:`
      @keyframes fly-left-to-right {
        0%   { transform: translate3d(-20vw, 12vh, 0) rotate(-1deg); opacity: 1; }
        50%  { transform: translate3d(50vw, 10vh, 0) rotate(1deg); opacity: 1; }
        100% { transform: translate3d(120vw, 16vh, 0) rotate(-1deg); opacity: 1; }
      }

      @keyframes fly-right-to-left {
        0%   { transform: translate3d(120vw, 22vh, 0) scaleX(-1) rotate(1deg); opacity: 1; }
        50%  { transform: translate3d(45vw, 18vh, 0) scaleX(-1) rotate(-1deg); opacity: 1; }
        100% { transform: translate3d(-20vw, 25vh, 0) scaleX(-1) rotate(1deg); opacity: 1; }
      }

      @keyframes gentle-wing-sway {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50%      { transform: translateY(-4px) rotate(1.5deg); }
      }

      .pigeon-fly-l2r {
        position: absolute;
        top: 0; left: 0;
        z-index: 20;
        pointer-events: none;
        transform: translate3d(-300px, -300px, 0);
        animation: fly-left-to-right 19s linear infinite;
        will-change: transform;
      }

      .pigeon-fly-r2l {
        position: absolute;
        top: 0; left: 0;
        z-index: 20;
        pointer-events: none;
        transform: translate3d(120vw, -300px, 0);
        animation: fly-right-to-left 22s linear infinite 2s;
        will-change: transform;
      }

      .pigeon-sprite {
        animation: gentle-wing-sway 2.5s ease-in-out infinite;
        filter: drop-shadow(0 4px 10px rgba(15, 23, 42, 0.12));
      }
    `
    }),
    v.jsx("div",
    {
      className:"pigeon-fly-l2r",
      "aria-hidden":!0,
      children:v.jsx("img",
      {
        src:mf,
        alt:"",
        className:"pigeon-sprite w-14 sm:w-20 h-auto object-contain"
      })
    }),
    v.jsx("div",
    {
      className:"pigeon-fly-r2l",
      "aria-hidden":!0,
      children:v.jsx("img",
      {
        src:mf,
        alt:"",
        className:"pigeon-sprite w-12 sm:w-16 h-auto object-contain opacity-90"
      })
    })
  ]
}),
aS=({
  onOpen:e,
  opening:t
})=>v.jsxs("div",
{
  className:`min-h-screen w-full flex flex-col items-center justify-center relative bg-cover bg-center px-6 overflow-hidden ${t?"opacity-0 scale-95 pointer-events-none":"opacity-100"}`,
  style:{
    backgroundImage:`url(${lS})`,
    transition:"all 2.2s cubic-bezier(0.4, 0, 0.2, 1)"
  },
  children:[
    v.jsx(v0,
    {
      
    }),
    v.jsx("div",
    {
      className:"absolute inset-0 bg-gradient-to-b from-white/70 via-white/45 to-white/70 backdrop-blur-[2px] pointer-events-none"
    }),
    v.jsx("button",
    {
      onClick:e,
      "aria-label":"Open invitation",
      className:`relative z-10 group ${t?"scale-0 opacity-0 filter blur-md pointer-events-none":"animate-logo-slow-zoom cursor-pointer"}`,
      style:{
        transition:"all 2.2s cubic-bezier(0.4, 0, 0.2, 1)"
      },
      children:v.jsx("div",
      {
        className:"relative flex items-center justify-center",
        children:v.jsx("img",
        {
          src:sS,
          alt:"Wedding Monogram Logo",
          className:"w-60 sm:w-72 md:w-84 h-auto object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.25)] transition-transform duration-700 group-hover:scale-105"
        })
      })
    }),
    v.jsxs("div",
    {
      className:`relative z-10 mt-10 text-center animate-fade-up delay-700 ${t?"opacity-0":""}`,
      style:{
        transition:"opacity 1.2s ease-out"
      },
      children:[
        v.jsx("h2",
        {
          className:"font-script text-4xl sm:text-5xl text-rose-deep [text-shadow:_0_2px_10px_rgba(255,255,255,0.9)]",
          children:"You're Invited"
        }),
        v.jsx("p",
        {
          className:"mt-2 text-rose-deep/90 italic tracking-wide font-serif-display text-lg [text-shadow:_0_1px_6px_rgba(255,255,255,0.9)]",
          children:"Tap the logo to open your invitation"
        })
      ]
    })
  ]
}),
uS="/assets/beach-bg-TuFh8NEu.png",
cS="/assets/IMG_1107-hmv0Lgfl.PNG",
dS="/assets/IMG_1102-CdJZQwns.PNG",
fS="/assets/IMG_1104-pZp4rE3T.PNG",
pS="/assets/IMG_1105-CxmZn5Nq.PNG",
hS="/assets/IMG_1106-8KJrA-kX.PNG",
mS="/assets/IMG_1103-Bu6IKOtj.PNG",
gS=new Date("2026-10-27T00:00:00+05:30").getTime(),
gf=()=>{
  const e=Math.max(0,
  gS-Date.now());
  return{
    days:Math.floor(e/864e5),
    hours:Math.floor(e/36e5%24),
    minutes:Math.floor(e/6e4%60),
    seconds:Math.floor(e/1e3%60)
  }
},
vS=()=>{
  const[
    e,
    t
  ]=w.useState(gf());
  w.useEffect(()=>{
    const r=setInterval(()=>t(gf()),
    1e3);
    return()=>clearInterval(r)
  },
  [
    
  ]);
  const n=[
    {
      v:e.days,
      l:"Days"
    },
    {
      v:e.hours,
      l:"Hours"
    },
    {
      v:e.minutes,
      l:"Minutes"
    },
    {
      v:e.seconds,
      l:"Seconds"
    }
  ];
  return v.jsx("div",
  {
    className:"flex justify-center gap-3 sm:gap-6",
    children:n.map(r=>v.jsxs("div",
    {
      className:"flex flex-col items-center min-w-[68px] sm:min-w-[90px]",
      children:[
        v.jsx("div",
        {
          className:"w-full aspect-square rounded-2xl bg-white/80 border-2 border-amber-200/60 shadow-soft flex items-center justify-center backdrop-blur-md",
          children:v.jsx("span",
          {
            className:"font-cinzel text-2xl sm:text-4xl text-rose-deep tabular-nums",
            children:String(r.v).padStart(2,
            "0")
          })
        }),
        v.jsx("span",
        {
          className:"mt-2 text-xs sm:text-sm tracking-widest uppercase text-sage-deep",
          children:r.l
        })
      ]
    },
    r.l))
  })
},
yS=({
  title:e,
  description:t,
  day:n,
  date:r,
  time:o,
  venue:i,
  dressCode:s,
  bg:l,
  tint:a="bg-cream"
})=>v.jsx("div",
{
  className:"w-full max-w-5xl mx-auto px-2 sm:px-4 my-6 sm:my-10",
  children:v.jsxs("article",
  {
    className:`relative w-full min-h-screen rounded-3xl sm:rounded-[2rem] border-0 shadow-2xl overflow-hidden flex flex-col items-center justify-start pt-12 sm:pt-16 md:pt-20 pb-16 px-4 sm:px-8 select-none isolate ${l?"":a}`,
    children:[
      l&&v.jsxs(v.Fragment,
      {
        children:[
          v.jsx("img",
          {
            src:l,
            alt:e,
            loading:"lazy",
            className:"absolute inset-0 w-full h-full object-cover object-center",
            width:1920,
            height:1080
          }),
          v.jsx("div",
          {
            className:"absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-black/80 via-black/45 to-transparent pointer-events-none",
            "aria-hidden":!0
          })
        ]
      }),
      v.jsxs("div",
      {
        className:"relative z-10 w-full max-w-[95%] sm:max-w-xl mx-auto text-center text-white px-2 overflow-visible",
        children:[
          v.jsx("h3",
          {
            className:"font-script text-4xl sm:text-6xl md:text-7xl text-white [text-shadow:_0_3px_12px_rgba(0,0,0,0.95),_0_1px_4px_rgba(0,0,0,0.9)] leading-normal pt-2 sm:pt-4 pb-1 whitespace-nowrap max-w-full overflow-visible",
            children:e
          }),
          v.jsx("p",
          {
            className:"mt-1 italic text-xs sm:text-base md:text-xl text-amber-100 font-serif-display whitespace-nowrap max-w-full overflow-visible [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]",
            children:t
          }),
          v.jsxs("div",
          {
            className:"my-4 flex items-center justify-center gap-3",
            children:[
              v.jsx("span",
              {
                className:"h-px w-10 bg-amber-200/80 shadow-md"
              }),
              v.jsx("span",
              {
                className:"text-amber-300 text-lg [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]",
                children:"❀"
              }),
              v.jsx("span",
              {
                className:"h-px w-10 bg-amber-200/80 shadow-md"
              })
            ]
          }),
          v.jsxs("div",
          {
            className:"space-y-4 w-full",
            children:[
              v.jsxs("div",
              {
                className:"flex items-center justify-center gap-3 sm:gap-6 text-center",
                children:[
                  v.jsxs("div",
                  {
                    className:"flex-1 min-w-0",
                    children:[
                      v.jsx("div",
                      {
                        className:"font-cinzel text-[11px] sm:text-xs text-amber-300 font-bold tracking-widest [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]",
                        children:"DATE"
                      }),
                      v.jsxs("div",
                      {
                        className:"font-serif-display text-base sm:text-xl font-semibold mt-0.5 text-white truncate [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]",
                        children:[
                          n,
                          " · ",
                          r
                        ]
                      })
                    ]
                  }),
                  v.jsx("div",
                  {
                    className:"h-9 w-px bg-amber-200/50 shadow-md shrink-0",
                    "aria-hidden":!0
                  }),
                  v.jsxs("div",
                  {
                    className:"flex-1 min-w-0",
                    children:[
                      v.jsx("div",
                      {
                        className:"font-cinzel text-[11px] sm:text-xs text-amber-300 font-bold tracking-widest [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]",
                        children:"TIME"
                      }),
                      v.jsx("div",
                      {
                        className:"font-serif-display text-base sm:text-xl font-semibold mt-0.5 text-white truncate [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]",
                        children:o
                      })
                    ]
                  })
                ]
              }),
              v.jsxs("div",
              {
                children:[
                  v.jsx("div",
                  {
                    className:"font-cinzel text-[11px] sm:text-xs text-amber-300 font-bold tracking-widest [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]",
                    children:"VENUE"
                  }),
                  v.jsx("div",
                  {
                    className:"font-serif-display text-base sm:text-xl font-semibold mt-0.5 text-white [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]",
                    children:i
                  })
                ]
              })
            ]
          }),
          s&&v.jsxs("div",
          {
            className:"mt-4 pt-3 border-t border-white/30 max-w-sm mx-auto",
            children:[
              v.jsxs("span",
              {
                className:"font-cinzel text-[11px] sm:text-xs text-amber-300 font-bold tracking-widest [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]",
                children:[
                  "DRESS CODE:",
                  " "
                ]
              }),
              v.jsx("span",
              {
                className:"font-serif-display italic text-sm sm:text-base text-amber-100 font-medium [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]",
                children:s
              })
            ]
          })
        ]
      })
    ]
  })
});
var xi={
  
};
(function e(t,
n,
r,
o){
  var i=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),
  s=typeof Path2D=="function"&&typeof DOMMatrix=="function",
  l=function(){
    if(!t.OffscreenCanvas)return!1;
    try{
      var C=new OffscreenCanvas(1,
      1),
      b=C.getContext("2d");
      b.fillRect(0,
      0,
      1,
      1);
      var _=C.transferToImageBitmap();
      b.createPattern(_,
      "no-repeat")
    }catch{
      return!1
    }return!0
  }();
  function a(){
    
  }function u(C){
    var b=n.exports.Promise,
    _=b!==void 0?b:t.Promise;
    return typeof _=="function"?new _(C):(C(a,
    a),
    null)
  }var c=function(C,
  b){
    return{
      transform:function(_){
        if(C)return _;
        if(b.has(_))return b.get(_);
        var I=new OffscreenCanvas(_.width,
        _.height),
        F=I.getContext("2d");
        return F.drawImage(_,
        0,
        0),
        b.set(_,
        I),
        I
      },
      clear:function(){
        b.clear()
      }
    }
  }(l,
  new Map),
  f=function(){
    var C=Math.floor(16.666666666666668),
    b,
    _,
    I={
      
    },
    F=0;
    return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(b=function(V){
      var W=Math.random();
      return I[
        W
      ]=requestAnimationFrame(function z(K){
        F===K||F+C-1<K?(F=K,
        delete I[
          W
        ],
        V()):I[
          W
        ]=requestAnimationFrame(z)
      }),
      W
    },
    _=function(V){
      I[
        V
      ]&&cancelAnimationFrame(I[
        V
      ])
    }):(b=function(V){
      return setTimeout(V,
      C)
    },
    _=function(V){
      return clearTimeout(V)
    }),
    {
      frame:b,
      cancel:_
    }
  }(),
  m=function(){
    var C,
    b,
    _={
      
    };
    function I(F){
      function V(W,
      z){
        F.postMessage({
          options:W||{
            
          },
          callback:z
        })
      }F.init=function(z){
        var K=z.transferControlToOffscreen();
        F.postMessage({
          canvas:K
        },
        [
          K
        ])
      },
      F.fire=function(z,
      K,
      ne){
        if(b)return V(z,
        null),
        b;
        var se=Math.random().toString(36).slice(2);
        return b=u(function(re){
          function le(ce){
            ce.data.callback===se&&(delete _[
              se
            ],
            F.removeEventListener("message",
            le),
            b=null,
            c.clear(),
            ne(),
            re())
          }F.addEventListener("message",
          le),
          V(z,
          se),
          _[
            se
          ]=le.bind(null,
          {
            data:{
              callback:se
            }
          })
        }),
        b
      },
      F.reset=function(){
        F.postMessage({
          reset:!0
        });
        for(var z in _)_[
          z
        ](),
        delete _[
          z
        ]
      }
    }return function(){
      if(C)return C;
      if(!r&&i){
        var F=[
          "var CONFETTI, SIZE = {}, module = {};",
          "("+e.toString()+")(this, module, true, SIZE);",
          "onmessage = function(msg) {",
          "  if (msg.data.options) {",
          "    CONFETTI(msg.data.options).then(function () {",
          "      if (msg.data.callback) {",
          "        postMessage({ callback: msg.data.callback });",
          "      }",
          "    });",
          "  } else if (msg.data.reset) {",
          "    CONFETTI && CONFETTI.reset();",
          "  } else if (msg.data.resize) {",
          "    SIZE.width = msg.data.resize.width;",
          "    SIZE.height = msg.data.resize.height;",
          "  } else if (msg.data.canvas) {",
          "    SIZE.width = msg.data.canvas.width;",
          "    SIZE.height = msg.data.canvas.height;",
          "    CONFETTI = module.exports.create(msg.data.canvas);",
          "  }",
          "}"
        ].join(`
`);
        try{
          C=new Worker(URL.createObjectURL(new Blob([
            F
          ])))
        }catch(V){
          return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",
          V),
          null
        }I(C)
      }return C
    }
  }(),
  d={
    particleCount:50,
    angle:90,
    spread:45,
    startVelocity:45,
    decay:.9,
    gravity:1,
    drift:0,
    ticks:200,
    x:.5,
    y:.5,
    shapes:[
      "square",
      "circle"
    ],
    zIndex:100,
    colors:[
      "#26ccff",
      "#a25afd",
      "#ff5e7e",
      "#88ff5a",
      "#fcff42",
      "#ffa62d",
      "#ff36ff"
    ],
    disableForReducedMotion:!1,
    scalar:1
  };
  function S(C,
  b){
    return b?b(C):C
  }function x(C){
    return C!=null
  }function y(C,
  b,
  _){
    return S(C&&x(C[
      b
    ])?C[
      b
    ]:d[
      b
    ],
    _)
  }function h(C){
    return C<0?0:Math.floor(C)
  }function p(C,
  b){
    return Math.floor(Math.random()*(b-C))+C
  }function g(C){
    return parseInt(C,
    16)
  }function E(C){
    return C.map(k)
  }function k(C){
    var b=String(C).replace(/[
      ^0-9a-f
    ]/gi,
    "");
    return b.length<6&&(b=b[
      0
    ]+b[
      0
    ]+b[
      1
    ]+b[
      1
    ]+b[
      2
    ]+b[
      2
    ]),
    {
      r:g(b.substring(0,
      2)),
      g:g(b.substring(2,
      4)),
      b:g(b.substring(4,
      6))
    }
  }function N(C){
    var b=y(C,
    "origin",
    Object);
    return b.x=y(b,
    "x",
    Number),
    b.y=y(b,
    "y",
    Number),
    b
  }function P(C){
    C.width=document.documentElement.clientWidth,
    C.height=document.documentElement.clientHeight
  }function M(C){
    var b=C.getBoundingClientRect();
    C.width=b.width,
    C.height=b.height
  }function D(C){
    var b=document.createElement("canvas");
    return b.style.position="fixed",
    b.style.top="0px",
    b.style.left="0px",
    b.style.pointerEvents="none",
    b.style.zIndex=C,
    b
  }function A(C,
  b,
  _,
  I,
  F,
  V,
  W,
  z,
  K){
    C.save(),
    C.translate(b,
    _),
    C.rotate(V),
    C.scale(I,
    F),
    C.arc(0,
    0,
    1,
    W,
    z,
    K),
    C.restore()
  }function H(C){
    var b=C.angle*(Math.PI/180),
    _=C.spread*(Math.PI/180);
    return{
      x:C.x,
      y:C.y,
      wobble:Math.random()*10,
      wobbleSpeed:Math.min(.11,
      Math.random()*.1+.05),
      velocity:C.startVelocity*.5+Math.random()*C.startVelocity,
      angle2D:-b+(.5*_-Math.random()*_),
      tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,
      color:C.color,
      shape:C.shape,
      tick:0,
      totalTicks:C.ticks,
      decay:C.decay,
      drift:C.drift,
      random:Math.random()+2,
      tiltSin:0,
      tiltCos:0,
      wobbleX:0,
      wobbleY:0,
      gravity:C.gravity*3,
      ovalScalar:.6,
      scalar:C.scalar,
      flat:C.flat
    }
  }function B(C,
  b){
    b.x+=Math.cos(b.angle2D)*b.velocity+b.drift,
    b.y+=Math.sin(b.angle2D)*b.velocity+b.gravity,
    b.velocity*=b.decay,
    b.flat?(b.wobble=0,
    b.wobbleX=b.x+10*b.scalar,
    b.wobbleY=b.y+10*b.scalar,
    b.tiltSin=0,
    b.tiltCos=0,
    b.random=1):(b.wobble+=b.wobbleSpeed,
    b.wobbleX=b.x+10*b.scalar*Math.cos(b.wobble),
    b.wobbleY=b.y+10*b.scalar*Math.sin(b.wobble),
    b.tiltAngle+=.1,
    b.tiltSin=Math.sin(b.tiltAngle),
    b.tiltCos=Math.cos(b.tiltAngle),
    b.random=Math.random()+2);
    var _=b.tick++/b.totalTicks,
    I=b.x+b.random*b.tiltCos,
    F=b.y+b.random*b.tiltSin,
    V=b.wobbleX+b.random*b.tiltCos,
    W=b.wobbleY+b.random*b.tiltSin;
    if(C.fillStyle="rgba("+b.color.r+", "+b.color.g+", "+b.color.b+", "+(1-_)+")",
    C.beginPath(),
    s&&b.shape.type==="path"&&typeof b.shape.path=="string"&&Array.isArray(b.shape.matrix))C.fill(G(b.shape.path,
    b.shape.matrix,
    b.x,
    b.y,
    Math.abs(V-I)*.1,
    Math.abs(W-F)*.1,
    Math.PI/10*b.wobble));
    else if(b.shape.type==="bitmap"){
      var z=Math.PI/10*b.wobble,
      K=Math.abs(V-I)*.1,
      ne=Math.abs(W-F)*.1,
      se=b.shape.bitmap.width*b.scalar,
      re=b.shape.bitmap.height*b.scalar,
      le=new DOMMatrix([
        Math.cos(z)*K,
        Math.sin(z)*K,
        -Math.sin(z)*ne,
        Math.cos(z)*ne,
        b.x,
        b.y
      ]);
      le.multiplySelf(new DOMMatrix(b.shape.matrix));
      var ce=C.createPattern(c.transform(b.shape.bitmap),
      "no-repeat");
      ce.setTransform(le),
      C.globalAlpha=1-_,
      C.fillStyle=ce,
      C.fillRect(b.x-se/2,
      b.y-re/2,
      se,
      re),
      C.globalAlpha=1
    }else if(b.shape==="circle")C.ellipse?C.ellipse(b.x,
    b.y,
    Math.abs(V-I)*b.ovalScalar,
    Math.abs(W-F)*b.ovalScalar,
    Math.PI/10*b.wobble,
    0,
    2*Math.PI):A(C,
    b.x,
    b.y,
    Math.abs(V-I)*b.ovalScalar,
    Math.abs(W-F)*b.ovalScalar,
    Math.PI/10*b.wobble,
    0,
    2*Math.PI);
    else if(b.shape==="star")for(var ee=Math.PI/2*3,
    Ne=4*b.scalar,
    Oe=8*b.scalar,
    $e=b.x,
    Be=b.y,
    Ye=5,
    ot=Math.PI/Ye;
    Ye--;
    )$e=b.x+Math.cos(ee)*Oe,
    Be=b.y+Math.sin(ee)*Oe,
    C.lineTo($e,
    Be),
    ee+=ot,
    $e=b.x+Math.cos(ee)*Ne,
    Be=b.y+Math.sin(ee)*Ne,
    C.lineTo($e,
    Be),
    ee+=ot;
    else C.moveTo(Math.floor(b.x),
    Math.floor(b.y)),
    C.lineTo(Math.floor(b.wobbleX),
    Math.floor(F)),
    C.lineTo(Math.floor(V),
    Math.floor(W)),
    C.lineTo(Math.floor(I),
    Math.floor(b.wobbleY));
    return C.closePath(),
    C.fill(),
    b.tick<b.totalTicks
  }function Z(C,
  b,
  _,
  I,
  F){
    var V=b.slice(),
    W=C.getContext("2d"),
    z,
    K,
    ne=u(function(se){
      function re(){
        z=K=null,
        W.clearRect(0,
        0,
        I.width,
        I.height),
        c.clear(),
        F(),
        se()
      }function le(){
        r&&!(I.width===o.width&&I.height===o.height)&&(I.width=C.width=o.width,
        I.height=C.height=o.height),
        !I.width&&!I.height&&(_(C),
        I.width=C.width,
        I.height=C.height),
        W.clearRect(0,
        0,
        I.width,
        I.height),
        V=V.filter(function(ce){
          return B(W,
          ce)
        }),
        V.length?z=f.frame(le):re()
      }z=f.frame(le),
      K=re
    });
    return{
      addFettis:function(se){
        return V=V.concat(se),
        ne
      },
      canvas:C,
      promise:ne,
      reset:function(){
        z&&f.cancel(z),
        K&&K()
      }
    }
  }function $(C,
  b){
    var _=!C,
    I=!!y(b||{
      
    },
    "resize"),
    F=!1,
    V=y(b,
    "disableForReducedMotion",
    Boolean),
    W=i&&!!y(b||{
      
    },
    "useWorker"),
    z=W?m():null,
    K=_?P:M,
    ne=C&&z?!!C.__confetti_initialized:!1,
    se=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,
    re;
    function le(ee,
    Ne,
    Oe){
      for(var $e=y(ee,
      "particleCount",
      h),
      Be=y(ee,
      "angle",
      Number),
      Ye=y(ee,
      "spread",
      Number),
      ot=y(ee,
      "startVelocity",
      Number),
      qn=y(ee,
      "decay",
      Number),
      wi=y(ee,
      "gravity",
      Number),
      Kt=y(ee,
      "drift",
      Number),
      Si=y(ee,
      "colors",
      E),
      gl=y(ee,
      "ticks",
      Number),
      Ue=y(ee,
      "shapes"),
      dn=y(ee,
      "scalar"),
      vl=!!y(ee,
      "flat"),
      bi=N(ee),
      Zn=$e,
      mo=[
        
      ],
      Ei=C.width*bi.x,
      go=C.height*bi.y;
      Zn--;
      )mo.push(H({
        x:Ei,
        y:go,
        angle:Be,
        spread:Ye,
        startVelocity:ot,
        color:Si[
          Zn%Si.length
        ],
        shape:Ue[
          p(0,
          Ue.length)
        ],
        ticks:gl,
        decay:qn,
        gravity:wi,
        drift:Kt,
        scalar:dn,
        flat:vl
      }));
      return re?re.addFettis(mo):(re=Z(C,
      mo,
      K,
      Ne,
      Oe),
      re.promise)
    }function ce(ee){
      var Ne=V||y(ee,
      "disableForReducedMotion",
      Boolean),
      Oe=y(ee,
      "zIndex",
      Number);
      if(Ne&&se)return u(function(ot){
        ot()
      });
      _&&re?C=re.canvas:_&&!C&&(C=D(Oe),
      document.body.appendChild(C)),
      I&&!ne&&K(C);
      var $e={
        width:C.width,
        height:C.height
      };
      z&&!ne&&z.init(C),
      ne=!0,
      z&&(C.__confetti_initialized=!0);
      function Be(){
        if(z){
          var ot={
            getBoundingClientRect:function(){
              if(!_)return C.getBoundingClientRect()
            }
          };
          K(ot),
          z.postMessage({
            resize:{
              width:ot.width,
              height:ot.height
            }
          });
          return
        }$e.width=$e.height=null
      }function Ye(){
        re=null,
        I&&(F=!1,
        t.removeEventListener("resize",
        Be)),
        _&&C&&(document.body.contains(C)&&document.body.removeChild(C),
        C=null,
        ne=!1)
      }return I&&!F&&(F=!0,
      t.addEventListener("resize",
      Be,
      !1)),
      z?z.fire(ee,
      $e,
      Ye):le(ee,
      $e,
      Ye)
    }return ce.reset=function(){
      z&&z.reset(),
      re&&re.reset()
    },
    ce
  }var J;
  function Q(){
    return J||(J=$(null,
    {
      useWorker:!0,
      resize:!0
    })),
    J
  }function G(C,
  b,
  _,
  I,
  F,
  V,
  W){
    var z=new Path2D(C),
    K=new Path2D;
    K.addPath(z,
    new DOMMatrix(b));
    var ne=new Path2D;
    return ne.addPath(K,
    new DOMMatrix([
      Math.cos(W)*F,
      Math.sin(W)*F,
      -Math.sin(W)*V,
      Math.cos(W)*V,
      _,
      I
    ])),
    ne
  }function R(C){
    if(!s)throw new Error("path confetti are not supported in this browser");
    var b,
    _;
    typeof C=="string"?b=C:(b=C.path,
    _=C.matrix);
    var I=new Path2D(b),
    F=document.createElement("canvas"),
    V=F.getContext("2d");
    if(!_){
      for(var W=1e3,
      z=W,
      K=W,
      ne=0,
      se=0,
      re,
      le,
      ce=0;
      ce<W;
      ce+=2)for(var ee=0;
      ee<W;
      ee+=2)V.isPointInPath(I,
      ce,
      ee,
      "nonzero")&&(z=Math.min(z,
      ce),
      K=Math.min(K,
      ee),
      ne=Math.max(ne,
      ce),
      se=Math.max(se,
      ee));
      re=ne-z,
      le=se-K;
      var Ne=10,
      Oe=Math.min(Ne/re,
      Ne/le);
      _=[
        Oe,
        0,
        0,
        Oe,
        -Math.round(re/2+z)*Oe,
        -Math.round(le/2+K)*Oe
      ]
    }return{
      type:"path",
      path:b,
      matrix:_
    }
  }function j(C){
    var b,
    _=1,
    I="#000000",
    F='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
    typeof C=="string"?b=C:(b=C.text,
    _="scalar"in C?C.scalar:_,
    F="fontFamily"in C?C.fontFamily:F,
    I="color"in C?C.color:I);
    var V=10*_,
    W=""+V+"px "+F,
    z=new OffscreenCanvas(V,
    V),
    K=z.getContext("2d");
    K.font=W;
    var ne=K.measureText(b),
    se=Math.ceil(ne.actualBoundingBoxRight+ne.actualBoundingBoxLeft),
    re=Math.ceil(ne.actualBoundingBoxAscent+ne.actualBoundingBoxDescent),
    le=2,
    ce=ne.actualBoundingBoxLeft+le,
    ee=ne.actualBoundingBoxAscent+le;
    se+=le+le,
    re+=le+le,
    z=new OffscreenCanvas(se,
    re),
    K=z.getContext("2d"),
    K.font=W,
    K.fillStyle=I,
    K.fillText(b,
    ce,
    ee);
    var Ne=1/_;
    return{
      type:"bitmap",
      bitmap:z.transferToImageBitmap(),
      matrix:[
        Ne,
        0,
        0,
        Ne,
        -se*Ne/2,
        -re*Ne/2
      ]
    }
  }n.exports=function(){
    return Q().apply(this,
    arguments)
  },
  n.exports.reset=function(){
    Q().reset()
  },
  n.exports.create=$,
  n.exports.shapeFromPath=R,
  n.exports.shapeFromText=j
})(function(){
  return typeof window<"u"?window:typeof self<"u"?self:this||{
    
  }
}(),
xi,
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
    r
  ]=w.useState("yes"),
  [
    o,
    i
  ]=w.useState(""),
  [
    s,
    l
  ]=w.useState(""),
  [
    a,
    u
  ]=w.useState(""),
  [
    c,
    f
  ]=w.useState(""),
  m=d=>{
    d.preventDefault(),
    t(!0),
    y0({
      particleCount:120,
      spread:85,
      origin:{
        y:.6
      },
      colors:[
        "#7dd3fc",
        "#fbbf24",
        "#ffffff",
        "#0284c7"
      ]
    })
  };
  return v.jsxs("div",
  {
    className:"bg-white/95 backdrop-blur-md rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-12 shadow-xl max-w-2xl mx-auto mt-8 border-0 text-center select-none",
    children:[
      v.jsx("div",
      {
        className:"flex justify-center mb-2",
        children:v.jsx("span",
        {
          className:"w-12 h-12 rounded-full bg-amber-100/80 flex items-center justify-center text-amber-600 shadow-inner",
          children:v.jsx(Bw,
          {
            className:"w-6 h-6 fill-amber-500/20"
          })
        })
      }),
      v.jsx("p",
      {
        className:"font-cinzel text-xs text-amber-800 font-bold tracking-[0.35em] uppercase mb-2",
        children:"KINDLY RESPOND"
      }),
      v.jsx("h3",
      {
        className:"font-serif-display text-3xl sm:text-4xl font-bold tracking-wider text-cyan-950",
        children:"RSVP & BLESSINGS"
      }),
      v.jsx("div",
      {
        className:"w-16 h-px bg-amber-300 mx-auto my-3"
      }),
      e?v.jsxs("div",
      {
        className:"py-8 space-y-4 animate-fade-in",
        children:[
          v.jsx($w,
          {
            className:"w-16 h-16 text-emerald-500 mx-auto animate-bounce"
          }),
          v.jsxs("h4",
          {
            className:"font-serif-display text-2xl font-semibold text-foreground",
            children:[
              "Thank You, ",
              o||"Dear Guest",
              "!"
            ]
          }),
          v.jsx("p",
          {
            className:"font-serif-display text-base text-foreground/80 max-w-md mx-auto",
            children:n==="yes"?`Your RSVP response (${a||"1 Guest"}) has been received with joy. We look forward to celebrating our special day with you!`:"Thank you for letting us know. Your warm wishes mean the world to us!"
          }),
          v.jsx($s,
          {
            variant:"outline",
            onClick:()=>t(!1),
            className:"mt-4 rounded-full border-amber-300 text-sage-deep hover:bg-amber-50 font-serif-display text-xs tracking-widest uppercase",
            children:"Edit RSVP Response"
          })
        ]
      }):v.jsxs("form",
      {
        onSubmit:m,
        className:"mt-6 space-y-5 text-left",
        children:[
          v.jsxs("div",
          {
            children:[
              v.jsx("label",
              {
                className:"block font-cinzel text-xs text-sage-deep tracking-widest uppercase mb-3 text-center",
                children:"WILL YOU BE JOINING US? *"
              }),
              v.jsxs("div",
              {
                className:"grid grid-cols-2 gap-3",
                children:[
                  v.jsx("button",
                  {
                    type:"button",
                    onClick:()=>r("yes"),
                    className:`py-3 px-4 rounded-2xl font-serif-display text-sm font-medium transition-all duration-300 border ${n==="yes"?"bg-amber-50 border-amber-400 text-rose-deep shadow-sm font-semibold":"bg-white/50 border-slate-200 text-foreground/70 hover:bg-slate-50"}`,
                    children:"Joyfully Accept ✨"
                  }),
                  v.jsx("button",
                  {
                    type:"button",
                    onClick:()=>r("no"),
                    className:`py-3 px-4 rounded-2xl font-serif-display text-sm font-medium transition-all duration-300 border ${n==="no"?"bg-amber-50 border-amber-400 text-rose-deep shadow-sm font-semibold":"bg-white/50 border-slate-200 text-foreground/70 hover:bg-slate-50"}`,
                    children:"Regretfully Decline 💐"
                  })
                ]
              })
            ]
          }),
          v.jsxs("div",
          {
            className:"grid grid-cols-1 sm:grid-cols-2 gap-4",
            children:[
              v.jsxs("div",
              {
                children:[
                  v.jsxs("label",
                  {
                    className:"flex items-center gap-1.5 font-cinzel text-xs text-sage-deep tracking-widest uppercase mb-2",
                    children:[
                      v.jsx(Qw,
                      {
                        className:"w-3.5 h-3.5"
                      }),
                      " YOUR FULL NAME *"
                    ]
                  }),
                  v.jsx("input",
                  {
                    type:"text",
                    required:!0,
                    placeholder:"e.g. Ananya Sharma",
                    value:o,
                    onChange:d=>i(d.target.value),
                    className:"w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-foreground font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm"
                  })
                ]
              }),
              v.jsxs("div",
              {
                children:[
                  v.jsxs("label",
                  {
                    className:"flex items-center gap-1.5 font-cinzel text-xs text-sage-deep tracking-widest uppercase mb-2",
                    children:[
                      v.jsx(Ww,
                      {
                        className:"w-3.5 h-3.5"
                      }),
                      " PHONE / WHATSAPP *"
                    ]
                  }),
                  v.jsx("input",
                  {
                    type:"tel",
                    required:!0,
                    placeholder:"+91 98765 43210",
                    value:s,
                    onChange:d=>l(d.target.value),
                    className:"w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-foreground font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm"
                  })
                ]
              })
            ]
          }),
          n==="yes"&&v.jsxs("div",
          {
            children:[
              v.jsxs("label",
              {
                className:"flex items-center gap-1.5 font-cinzel text-xs text-sage-deep tracking-widest uppercase mb-2",
                children:[
                  v.jsx(Gw,
                  {
                    className:"w-3.5 h-3.5"
                  }),
                  " NUMBER OF GUESTS ATTENDING *"
                ]
              }),
              v.jsx("input",
              {
                type:"text",
                required:!0,
                placeholder:"e.g. 2 Guests",
                value:a,
                onChange:d=>u(d.target.value),
                className:"w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-foreground font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm"
              })
            ]
          }),
          v.jsxs("div",
          {
            children:[
              v.jsxs("label",
              {
                className:"flex items-center gap-1.5 font-cinzel text-xs text-sage-deep tracking-widest uppercase mb-2",
                children:[
                  v.jsx(Uw,
                  {
                    className:"w-3.5 h-3.5"
                  }),
                  " BLESSINGS & NOTES FOR COUPLE"
                ]
              }),
              v.jsx("textarea",
              {
                rows:3,
                placeholder:"Write your blessings or travel arrival notes here...",
                value:c,
                onChange:d=>f(d.target.value),
                className:"w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-foreground font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm resize-none"
              })
            ]
          }),
          v.jsx("div",
          {
            className:"pt-2 text-center",
            children:v.jsxs($s,
            {
              type:"submit",
              size:"lg",
              className:"w-full sm:w-auto gradient-gold text-white border-0 hover:scale-105 transition-all duration-300 rounded-full px-10 py-6 shadow-gold font-serif-display text-base font-semibold",
              children:[
                v.jsx(Hw,
                {
                  className:"mr-2 h-4 w-4"
                }),
                " Send RSVP Response"
              ]
            })
          })
        ]
      })
    ]
  })
},
No="Veerdency Luxury Resort",
bS=[
  {
    title:"Haldi",
    description:"A joyful splash of turmeric, love and blessings",
    day:"Mon",
    date:"October 26, 2026",
    time:"12:00 PM onwards",
    venue:No,
    dressCode:"Yellow / Festive Indian attire",
    icon:"🌼",
    bg:dS,
    dark:!0
  },
  {
    title:"Sundowner Sangeet",
    description:"An evening of song, dance and laughter under the setting sun",
    day:"Mon",
    date:"October 26, 2026",
    time:"05:30 PM onwards",
    venue:No,
    dressCode:"Festive cocktail — vibrant and twinkling",
    icon:"🎶",
    bg:fS,
    dark:!0
  },
  {
    title:"Baarat Swagat & Varmala",
    description:"The grand welcome of the baarat and exchange of garlands",
    day:"Tue",
    date:"October 27, 2026",
    time:"11:00 AM onwards",
    venue:No,
    dressCode:"Indian festive — bright and joyous",
    icon:"🐎",
    bg:pS,
    dark:!0
  },
  {
    title:"Phera",
    description:"The sacred seven vows around the holy fire",
    day:"Tue",
    date:"October 27, 2026",
    time:"01:30 PM onwards",
    venue:No,
    dressCode:"Indian formal — silks, sherwanis and timeless elegance",
    icon:"🔥",
    bg:hS,
    dark:!0
  },
  {
    title:"Reception",
    description:"An elegant evening to celebrate our union with loved ones",
    day:"Tue",
    date:"October 27, 2026",
    time:"07:00 PM onwards",
    venue:No,
    dressCode:"Black tie / Indo-western elegance",
    icon:"🥂",
    bg:mS,
    dark:!0
  }
],
ES=()=>{
  const[
    e,
    t
  ]=w.useState(!1);
  return v.jsxs("main",
  {
    className:"relative animate-fade-in w-full min-h-screen bg-beach-vertical",
    children:[
      v.jsxs("section",
      {
        className:"relative min-h-screen w-full overflow-hidden",
        children:[
          v.jsx(v0,
          {
            
          }),
          v.jsxs("div",
          {
            className:"absolute inset-0 overflow-hidden",
            children:[
              v.jsx("img",
              {
                src:cS,
                alt:"Khushi and Pranay wedding illustration",
                className:"absolute inset-0 w-full h-full object-cover animate-hero-video-zoom origin-center",
                width:1920,
                height:1080
              }),
              v.jsx("div",
              {
                className:"absolute inset-0 bg-gradient-to-tr from-cyan-500/15 via-transparent to-amber-200/20 mix-blend-overlay animate-hero-sunlight pointer-events-none"
              }),
              v.jsx("div",
              {
                className:"absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cyan-900/30 via-teal-500/10 to-transparent mix-blend-soft-light animate-hero-water-ripple pointer-events-none"
              })
            ]
          }),
          v.jsx("div",
          {
            className:"absolute inset-0 bg-gradient-to-b from-cream/25 via-transparent to-transparent pointer-events-none"
          }),
          v.jsxs("div",
          {
            className:"relative z-10 min-h-screen flex flex-col items-center pt-8 sm:pt-14 px-6 text-center space-y-2 sm:space-y-3",
            children:[
              v.jsx("div",
              {
                className:"text-rose-deep animate-fade-up",
                children:v.jsx("p",
                {
                  className:"font-serif-display italic text-xs sm:text-sm tracking-widest text-amber-900",
                  children:"‖ Shree Ganeshaya Namah ‖"
                })
              }),
              v.jsxs("p",
              {
                className:"max-w-md font-serif-display text-xs sm:text-base text-slate-800 leading-normal animate-fade-up delay-200",
                children:[
                  "By the grace of god and the blessings of our elders, ",
                  v.jsx("br",
                  {
                    
                  }),
                  "solicit your gracious presence on the auspicious occasion of ",
                  v.jsx("br",
                  {
                    
                  }),
                  "the wedding celebration of their daughter,"
                ]
              }),
              v.jsxs("div",
              {
                className:"space-y-0.5 animate-fade-up delay-300",
                children:[
                  v.jsx("h1",
                  {
                    className:"font-script text-5xl sm:text-7xl md:text-8xl text-rose leading-normal pt-1 overflow-visible",
                    children:"Shruti"
                  }),
                  v.jsx("p",
                  {
                    className:"font-serif-display text-xs sm:text-base text-slate-700",
                    children:"(D/O Smt. Rajeshwari & Shri Rameshchand Sharma)"
                  })
                ]
              }),
              v.jsx("p",
              {
                className:"font-script text-2xl sm:text-3xl text-amber-800 italic",
                children:"with"
              }),
              v.jsxs("div",
              {
                className:"space-y-0.5 animate-fade-up delay-400",
                children:[
                  v.jsx("h1",
                  {
                    className:"font-script text-5xl sm:text-7xl md:text-8xl text-rose leading-normal pt-1 overflow-visible",
                    children:"Karan"
                  }),
                  v.jsx("p",
                  {
                    className:"font-serif-display text-xs sm:text-base text-slate-700 pb-4",
                    children:"(S/O Smt. Sunita & Shri Kailashchand Kapoor)"
                  })
                ]
              })
            ]
          })
        ]
      }),
      v.jsx("section",
      {
        className:"relative py-12 px-6 bg-gradient-to-b from-white/70 via-white/40 to-white/70 backdrop-blur-sm",
        children:v.jsxs("div",
        {
          className:"relative max-w-3xl mx-auto text-center",
          children:[
            v.jsx("div",
            {
              className:"mb-6",
              children:v.jsx(xS,
              {
                revealed:e,
                onRevealed:()=>t(!0)
              })
            }),
            v.jsx("div",
            {
              className:`transition-all duration-700 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-4 pointer-events-none h-0 overflow-hidden"}`,
              "aria-hidden":!e,
              children:v.jsx(vS,
              {
                
              })
            })
          ]
        })
      }),
      v.jsx("section",
      {
        className:"relative py-10 px-6 bg-gradient-to-b from-white/70 via-white/40 to-white/70 backdrop-blur-sm text-center",
        children:v.jsxs("div",
        {
          className:"relative max-w-4xl mx-auto",
          children:[
            v.jsx("h2",
            {
              className:"font-script text-5xl sm:text-6xl text-cyan-950",
              children:"Events Schedule"
            }),
            v.jsx(Jl,
            {
              
            })
          ]
        })
      }),
      v.jsx("section",
      {
        className:"relative py-8 px-4 sm:px-8 bg-gradient-to-b from-white/70 via-white/40 to-white/70 backdrop-blur-sm",
        children:v.jsx("div",
        {
          className:"grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 max-w-7xl mx-auto",
          children:bS.map(n=>v.jsx(yS,
          {
            ...n
          },
          n.title))
        })
      }),
      v.jsx("section",
      {
        className:"relative py-14 px-6 bg-gradient-to-b from-white/70 via-white/40 to-white/70 backdrop-blur-sm",
        children:v.jsxs("div",
        {
          className:"relative max-w-3xl mx-auto text-center",
          children:[
            v.jsx("p",
            {
              className:"font-cinzel text-xs text-amber-800 font-bold tracking-[0.35em] uppercase mb-2",
              children:"WITH LOVE & BLESSINGS"
            }),
            v.jsx("h2",
            {
              className:"font-script text-3xl sm:text-5xl md:text-6xl text-cyan-950 pt-1 leading-normal whitespace-nowrap overflow-visible",
              children:"The Sharma & Kapoor Family"
            }),
            v.jsx(Jl,
            {
              
            }),
            v.jsx("p",
            {
              className:"font-serif-display italic text-lg sm:text-xl text-slate-800 max-w-xl mx-auto mb-8",
              children:"Eagerly awaiting your gracious presence to celebrate our joy!"
            }),
            v.jsxs("div",
            {
              className:"bg-white/95 backdrop-blur-md border-0 rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-10 shadow-xl max-w-2xl mx-auto space-y-6",
              children:[
                v.jsxs("div",
                {
                  children:[
                    v.jsx("p",
                    {
                      className:"font-cinzel text-xs text-amber-800 font-bold tracking-widest uppercase mb-2",
                      children:"ELDERS & PARENTS"
                    }),
                    v.jsxs("p",
                    {
                      className:"font-serif-display text-xl sm:text-2xl text-slate-900 font-semibold",
                      children:[
                        "Smt. Rajeshwari & Shri Rameshchand Sharma ",
                        v.jsx("br",
                        {
                          
                        }),
                        v.jsx("span",
                        {
                          className:"text-base font-normal text-slate-700",
                          children:"Smt. Sunita & Shri Kailashchand Kapoor"
                        })
                      ]
                    })
                  ]
                }),
                v.jsx("div",
                {
                  className:"flex items-center justify-center gap-3 my-3",
                  children:v.jsx("span",
                  {
                    className:"h-px w-20 bg-amber-300"
                  })
                }),
                v.jsxs("div",
                {
                  children:[
                    v.jsx("p",
                    {
                      className:"font-cinzel text-xs text-amber-800 font-bold tracking-widest uppercase mb-2",
                      children:"WITH BEST COMPLIMENTS FROM"
                    }),
                    v.jsx("p",
                    {
                      className:"font-serif-display text-lg sm:text-xl text-slate-800 font-medium",
                      children:"Aditya · Ananya · Kunal & Near & Dear Family"
                    })
                  ]
                })
              ]
            })
          ]
        })
      }),
      v.jsx("section",
      {
        className:"relative py-12 px-6 bg-gradient-to-b from-white/70 via-white/40 to-white/70 backdrop-blur-sm",
        children:v.jsxs("div",
        {
          className:"relative max-w-4xl mx-auto text-center",
          children:[
            v.jsx("p",
            {
              className:"font-cinzel text-xs text-amber-800 font-bold tracking-[0.35em] uppercase mb-3",
              children:"DESTINATION VENUE"
            }),
            v.jsx("h2",
            {
              className:"font-script text-5xl sm:text-6xl text-cyan-950 pt-1 leading-snug",
              children:"Where We Celebrate"
            }),
            v.jsx(Jl,
            {
              
            }),
            v.jsxs("div",
            {
              className:"bg-white/95 backdrop-blur-md border-0 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 shadow-xl max-w-3xl mx-auto mt-6",
              children:[
                v.jsx("h3",
                {
                  className:"font-serif-display text-2xl sm:text-3xl text-slate-900 font-bold",
                  children:"Veerdency Luxury Resort"
                }),
                v.jsx("p",
                {
                  className:"font-serif-display text-base text-slate-700 mt-1 mb-6",
                  children:"Devanahalli, Off International Airport Road, Bengaluru, Karnataka"
                }),
                v.jsx("div",
                {
                  className:"rounded-2xl overflow-hidden border-2 border-gold-soft/50 shadow-md transition-all duration-300 hover:shadow-xl",
                  children:v.jsx("iframe",
                  {
                    title:"Venue map",
                    src:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4607.220678671859!2d77.6909378!3d13.2238362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1d4b9e3c087d%3A0xafe3786dc3fbed1c!2sVeerdency%20Resort!5e1!3m2!1sen!2sin!4v1779545649651!5m2!1sen!2sin",
                    className:"w-full h-[320px] sm:h-[360px]",
                    loading:"lazy"
                  })
                }),
                v.jsx("a",
                {
                  href:"https://maps.app.goo.gl/w1sNtfKpgABMT6bAA?g_st=iw",
                  target:"_blank",
                  rel:"noreferrer",
                  className:"inline-block mt-6",
                  children:v.jsxs($s,
                  {
                    size:"lg",
                    className:"gradient-gold text-white border-0 hover:scale-105 transition-all duration-300 rounded-full px-8 shadow-gold",
                    children:[
                      v.jsx(Vw,
                      {
                        className:"mr-2 h-4 w-4"
                      }),
                      " Open in Google Maps"
                    ]
                  })
                })
              ]
            }),
            v.jsx(SS,
            {
              
            })
          ]
        })
      }),
      v.jsxs("footer",
      {
        className:"relative bg-cover bg-center py-16 px-6 text-center text-white overflow-hidden shadow-2xl",
        style:{
          backgroundImage:`url(${uS})`
        },
        children:[
          v.jsx("div",
          {
            className:"absolute inset-0 bg-gradient-to-t from-cyan-950/75 via-black/40 to-cyan-950/65 pointer-events-none"
          }),
          v.jsxs("div",
          {
            className:"relative z-10",
            children:[
              v.jsx("p",
              {
                className:"font-cinzel text-xs tracking-[0.4em] text-amber-200 [text-shadow:_0_2px_8px_rgba(0,0,0,0.9)]",
                children:"WITH LOVE"
              }),
              v.jsx("h3",
              {
                className:"font-script text-5xl sm:text-6xl text-white mt-2 [text-shadow:_0_3px_12px_rgba(0,0,0,0.95)]",
                children:"Shruti & Karan"
              }),
              v.jsx("div",
              {
                className:"my-4 flex items-center justify-center",
                children:v.jsx("span",
                {
                  className:"h-px w-20 bg-amber-200/80 shadow-md"
                })
              }),
              v.jsx("p",
              {
                className:"font-serif-display text-lg italic text-amber-100 [text-shadow:_0_2px_8px_rgba(0,0,0,0.9)]",
                children:"27th October 2026"
              }),
              v.jsx("p",
              {
                className:"mt-2 font-cinzel text-xs tracking-widest text-amber-200/90 [text-shadow:_0_2px_6px_rgba(0,0,0,0.9)]",
                children:"#ShrutiWedsKaran"
              })
            ]
          })
        ]
      })
    ]
  })
},
Jl=()=>v.jsx("div",
{
  className:"my-3 flex items-center justify-center gap-3",
  children:v.jsx("span",
  {
    className:"h-px w-20 bg-amber-400/80 shadow-sm"
  })
}),
vf=[
  {
    fill:"url(#whitePetalGrad)",
    stroke:"rgba(203, 213, 225, 0.5)"
  },
  {
    fill:"url(#skyPetalGrad)",
    stroke:"rgba(14, 165, 233, 0.4)"
  },
  {
    fill:"url(#seafoamPetalGrad)",
    stroke:"rgba(2, 132, 199, 0.4)"
  },
  {
    fill:"url(#pureWhiteGrad)",
    stroke:"rgba(226, 232, 240, 0.6)"
  }
],
CS=({
  colorIdx:e,
  size:t
})=>{
  const n=vf[
    e%vf.length
  ];
  return v.jsxs("svg",
  {
    width:t,
    height:t*1.4,
    viewBox:"0 0 24 34",
    fill:"none",
    xmlns:"http://www.w3.org/2000/svg",
    className:"drop-shadow-sm",
    children:[
      v.jsxs("defs",
      {
        children:[
          v.jsxs("linearGradient",
          {
            id:"whitePetalGrad",
            x1:"0%",
            y1:"0%",
            x2:"100%",
            y2:"100%",
            children:[
              v.jsx("stop",
              {
                offset:"0%",
                stopColor:"#ffffff",
                stopOpacity:"0.95"
              }),
              v.jsx("stop",
              {
                offset:"70%",
                stopColor:"#e0f2fe",
                stopOpacity:"0.85"
              }),
              v.jsx("stop",
              {
                offset:"100%",
                stopColor:"#bae6fd",
                stopOpacity:"0.75"
              })
            ]
          }),
          v.jsxs("linearGradient",
          {
            id:"skyPetalGrad",
            x1:"0%",
            y1:"0%",
            x2:"100%",
            y2:"100%",
            children:[
              v.jsx("stop",
              {
                offset:"0%",
                stopColor:"#7dd3fc",
                stopOpacity:"0.9"
              }),
              v.jsx("stop",
              {
                offset:"60%",
                stopColor:"#38bdf8",
                stopOpacity:"0.8"
              }),
              v.jsx("stop",
              {
                offset:"100%",
                stopColor:"#0284c7",
                stopOpacity:"0.7"
              })
            ]
          }),
          v.jsxs("linearGradient",
          {
            id:"seafoamPetalGrad",
            x1:"0%",
            y1:"0%",
            x2:"100%",
            y2:"100%",
            children:[
              v.jsx("stop",
              {
                offset:"0%",
                stopColor:"#e0f2fe",
                stopOpacity:"0.95"
              }),
              v.jsx("stop",
              {
                offset:"50%",
                stopColor:"#38bdf8",
                stopOpacity:"0.8"
              }),
              v.jsx("stop",
              {
                offset:"100%",
                stopColor:"#0d9488",
                stopOpacity:"0.7"
              })
            ]
          }),
          v.jsxs("linearGradient",
          {
            id:"pureWhiteGrad",
            x1:"0%",
            y1:"0%",
            x2:"100%",
            y2:"100%",
            children:[
              v.jsx("stop",
              {
                offset:"0%",
                stopColor:"#ffffff",
                stopOpacity:"0.98"
              }),
              v.jsx("stop",
              {
                offset:"100%",
                stopColor:"#f1f5f9",
                stopOpacity:"0.85"
              })
            ]
          })
        ]
      }),
      v.jsx("path",
      {
        d:"M 12,2 C 19,7 24,16 22,24 C 20,30 14,33 12,34 C 10,33 4,30 2,24 C 0,16 5,7 12,2 Z",
        fill:n.fill,
        stroke:n.stroke,
        strokeWidth:"0.8"
      }),
      v.jsx("path",
      {
        d:"M 12,6 C 12,18 12,26 12,31",
        stroke:"rgba(255, 255, 255, 0.45)",
        strokeWidth:"0.6",
        strokeLinecap:"round"
      })
    ]
  })
},
kS=({
  size:e,
  color:t
})=>v.jsx("svg",
{
  width:e,
  height:e,
  viewBox:"0 0 24 24",
  fill:t,
  xmlns:"http://www.w3.org/2000/svg",
  className:"animate-pulse drop-shadow-md",
  children:v.jsx("path",
  {
    d:"M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
  })
}),
PS=({
  count:e=36
})=>v.jsx("div",
{
  className:"pointer-events-none fixed inset-0 z-10 overflow-hidden",
  children:Array.from({
    length:e
  }).map((t,
  n)=>{
    const r=n%3===0,
    o=Math.random()*100,
    i=r?7+Math.random()*9:11+Math.random()*13,
    s=Math.random()*10,
    l=r?4+Math.random()*4:5+Math.random()*4,
    a=[
      "#fbbf24",
      "#ffffff",
      "#38bdf8",
      "#fef08a"
    ],
    u=a[
      n%a.length
    ];
    return v.jsx("div",
    {
      className:"absolute animate-float-petal opacity-85",
      style:{
        left:`${o}%`,
        top:"-10vh",
        animationDuration:`${i}s`,
        animationDelay:`${s}s`
      },
      children:r?v.jsx(kS,
      {
        size:l,
        color:u
      }):v.jsx(CS,
      {
        colorIdx:n,
        size:l
      })
    },
    n)
  })
}),
NS=({
  play:e,
  src:t="/audio/background.mp3"
})=>{
  const n=w.useRef(null),
  [
    r,
    o
  ]=w.useState(!1);
  return w.useEffect(()=>{
    const i=n.current;
    i&&(i.volume=.45,
    i.loop=!0,
    e&&!r?i.play().catch(()=>{
      
    }):i.pause())
  },
  [
    e,
    r
  ]),
  v.jsxs(v.Fragment,
  {
    children:[
      v.jsx("audio",
      {
        ref:n,
        src:t,
        preload:"auto"
      }),
      e&&v.jsx("button",
      {
        type:"button",
        "aria-label":r?"Unmute background music":"Mute background music",
        onClick:()=>o(i=>!i),
        className:"fixed bottom-5 right-5 z-50 h-11 w-11 rounded-full bg-foreground/80 text-cream backdrop-blur shadow-elegant flex items-center justify-center hover:scale-105 transition",
        children:r?v.jsx(Yw,
        {
          className:"h-5 w-5"
        }):v.jsx(Kw,
        {
          className:"h-5 w-5"
        })
      })
    ]
  })
},
TS=()=>{
  const[
    e,
    t
  ]=w.useState(!1),
  [
    n,
    r
  ]=w.useState(!1);
  w.useEffect(()=>{
    document.title="Shruti & Karan - Wedding Invitation",
    (document.querySelector('meta[name="description"]')||(()=>{
      const s=document.createElement("meta");
      return s.setAttribute("name",
      "description"),
      document.head.appendChild(s),
      s
    })()).setAttribute("content",
    "")
  },
  [
    
  ]);
  const o=()=>{
    r(!0),
    setTimeout(()=>t(!0),
    2200)
  };
  return v.jsxs("div",
  {
    className:"relative min-h-screen",
    children:[
      v.jsx(PS,
      {
        
      }),
      v.jsx(NS,
      {
        play:n||e
      }),
      v.jsx(ES,
      {
        
      }),
      !e&&v.jsx("div",
      {
        className:"fixed inset-0 z-50",
        children:v.jsx(aS,
        {
          onOpen:o,
          opening:n
        })
      })
    ]
  })
},
RS=()=>{
  const e=rm();
  return w.useEffect(()=>{
    console.error("404 Error: User attempted to access non-existent route:",
    e.pathname)
  },
  [
    e.pathname
  ]),
  v.jsx("div",
  {
    className:"flex min-h-screen items-center justify-center bg-muted",
    children:v.jsxs("div",
    {
      className:"text-center",
      children:[
        v.jsx("h1",
        {
          className:"mb-4 text-4xl font-bold",
          children:"404"
        }),
        v.jsx("p",
        {
          className:"mb-4 text-xl text-muted-foreground",
          children:"Oops! Page not found"
        }),
        v.jsx("a",
        {
          href:"/",
          className:"text-primary underline hover:text-primary/90",
          children:"Return to Home"
        })
      ]
    })
  })
},
MS=new yy,
jS=()=>v.jsx(wy,
{
  client:MS,
  children:v.jsxs(oS,
  {
    children:[
      v.jsx(_1,
      {
        
      }),
      v.jsx(Dx,
      {
        
      }),
      v.jsx(ix,
      {
        children:v.jsxs(nx,
        {
          children:[
            v.jsx(Xa,
            {
              path:"/",
              element:v.jsx(TS,
              {
                
              })
            }),
            v.jsx(Xa,
            {
              path:"*",
              element:v.jsx(RS,
              {
                
              })
            })
          ]
        })
      })
    ]
  })
});
Bh(document.getElementById("root")).render(v.jsx(jS,
{
  
}))
});
export default _S();

