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
