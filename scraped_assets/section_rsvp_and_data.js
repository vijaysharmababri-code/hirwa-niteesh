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
