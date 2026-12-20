const CONFIG = {
  founding: { total: 100, claimed: null },          // set to the real number of launch sign-ups; null hides the counter
  offerEnds: 'January 2027',                         // replace with the exact end date once agreed
  forms: { endpoint: null },                         // POST url for every email form (JSON body: {list, email, name, ...}); null = fallback to contact page
  journeyCheck: { live: false, opens: 'December 18, 2026' },
  starterKitOpens: 'January 15, 2027',
  handles: {
    x:        { url: 'https://x.com/Croaky369', label: '@Croaky369', live: true },
    linkedin: { url: null, label: 'Croaky by SentrAIx', live: false },
    company:  { url: null, label: 'SentrAIx on LinkedIn', live: false },
    reddit:   { url: null, label: 'u/CaptainCroak', live: false },
    github:   { url: null, label: 'github.com/croakysentraix', live: false },
    youtube:  { url: null, label: '@CroakyQA', live: false },
    anurag:   { url: 'https://www.linkedin.com/in/anurag-vasishtha-82b6713a2', label: 'Anurag Vasishtha', live: true }
  }
};

/* ---------- UI icons (simple, 24px, used only in UI chrome) ---------- */
const IC = {
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  left:'<path d="m15 5-7 7 7 7"/>', right:'<path d="m9 5 7 7-7 7"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  dash:'<path d="M6 12h12"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.2"/><path d="m15.2 15.2 5.3 5.3"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;
const tickBox = () => `<span class="tick">${icon('check')}</span>`;
const special = (t) => `<p class="special">${tickBox()}<span>${t}</span></p>`;

/* ---------- hand-drawn helpers ---------- */
let _seed = 7;
const rnd = () => { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; };
const j = (a=1.4) => +((rnd() - .5) * 2 * a).toFixed(1);
let _dly = 0;
const dly = (step=.07) => { const v = _dly; _dly = Math.min(_dly + step, 2.4); return v.toFixed(2); };
const P = (d, cls='ink', anim=true, extra='') => `<path d="${d}" class="${cls}${anim?' draw':''}" pathLength="100" ${anim?`style="--d:${dly()}s"`:''} ${extra}/>`;
/* pencil double stroke: a confident line plus a faint second pass */
const PP = (d, cls='ink') => P(d, cls) + `<path d="${d}" class="ink2" transform="translate(${j(1.2)} ${j(1.2)})"/>`;
const wl = (x1,y1,x2,y2,a=2) => `M${x1} ${y1} Q${((x1+x2)/2+j(a)).toFixed(1)} ${((y1+y2)/2+j(a)).toFixed(1)} ${x2} ${y2}`;
const rr = (x,y,w,h,r=8) => { const o=()=>j(1.2); return `M${x+r} ${y+o()} L${x+w-r+o()} ${y+o()} Q${x+w} ${y} ${x+w+o()} ${y+r} L${x+w+o()} ${y+h-r} Q${x+w} ${y+h} ${x+w-r} ${y+h+o()} L${x+r+o()} ${y+h+o()} Q${x} ${y+h} ${x+o()} ${y+h-r} L${x+o()} ${y+r+2} Q${x+1} ${y-1} ${x+r+4} ${y+1}`; };
const circ = (cx,cy,r,turn=1.08) => { let d='', n=22; for (let i=0;i<=n;i++){ const a=-1.9+(i/n)*Math.PI*2*turn, rr2=r*(1+(rnd()-.5)*.06); const x=(cx+Math.cos(a)*rr2).toFixed(1), y=(cy+Math.sin(a)*rr2).toFixed(1); d+= (i?' L':'M')+x+' '+y; } return d; };
const scrib = (x,y,w,lines=3,gap=12) => { let d=''; for(let i=0;i<lines;i++){ const ww=w*(i==lines-1?.6:.85+rnd()*.15); d+=` M${x} ${y+i*gap} Q${x+ww*.3} ${y+i*gap-2} ${x+ww*.55} ${y+i*gap} T${x+ww} ${y+i*gap}`;} return d; };
const T = (x,y,s,size=22,cls='',rot=0,anchor='start') => `<text x="${x}" y="${y}" font-size="${size}" class="appear ${cls}" style="--d:${dly(.05)}s" text-anchor="${anchor}" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''}>${s}</text>`;
const tick = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${P(circ(0,0,15),'okline')}${P('M-7 0 L-2 6 L8 -6','okline')}</g>`;
const cross = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-8 -8 L8 8','red')}${P('M8 -8 L-8 8','red')}</g>`;
const arrowTo = (d,cls='ink') => P(d,cls) ;
const head = (x,y,ang=0,cls='ink') => `<path d="M-9 -6 L0 0 L-9 6" class="${cls}" transform="translate(${x} ${y}) rotate(${ang})"/>`;
const sk = (vb, inner, label, extra='') => { return `<svg class="sketch" viewBox="${vb}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'} ${extra}><g filter="url(#rough)">${inner}</g></svg>`; };
const start = (seed) => { _seed = seed; _dly = 0; };

/* browser window frame */
const browser = (x,y,w,h,label='') => `${P(rr(x,y,w,h,10))}<path d="${rr(x,y,w,h,10)}" class="paper" style="opacity:.0"/>${P(wl(x+4,y+24,x+w-4,y+24,1.5),'ink thin')}${['','',''].map((_,i)=>`<circle cx="${x+14+i*11}" cy="${y+12}" r="2.6" class="navyfill appear" style="--d:${dly(.02)}s"/>`).join('')}${label?T(x+w/2,y+h/2+6,label,24,'',0,'middle'):''}`;

/* the TestAIx buddy: a little browser-window character */
function buddy(x,y,s=1,o={}) {
  const legs = o.walk ? `<g class="sway" style="animation-duration:.55s">${'<path d="M-5 -18 L-9 0 M-9 0 L-14 0" class="ink"/>'}</g><g class="sway" style="animation-duration:.55s;animation-delay:-.27s">${'<path d="M5 -18 L9 0 M9 0 L14 0" class="ink"/>'}</g>`
    : `<path d="M-5 -18 L-8 0 M-8 0 L-13 0 M5 -18 L8 0 M8 0 L13 0" class="ink"/>`;
  const arms = o.wave ? `<path d="M-10 -36 L-22 -26" class="ink"/><g class="sway" style="transform-origin:10px -36px;animation-duration:1s"><path d="M10 -36 L22 -54" class="ink"/></g>`
    : o.flag ? `<path d="M-10 -36 L-22 -26 M10 -36 L22 -46" class="ink"/><path d="M22 -46 L22 -80" class="ink"/><path d="M22 -80 L44 -74 L22 -66" class="red" style="fill:var(--pencil-soft)"/>`
    : o.clip ? `<path d="M-10 -36 L-18 -24 M10 -36 L18 -26" class="ink"/><path d="${rr(12,-40,22,28,3)}" class="ink" style="fill:#fff"/><path d="M16 -32 h14 M16 -26 h10 M16 -20 h12" class="ink thin"/>`
    : o.mag ? `<path d="M-10 -36 L-20 -26 M10 -36 L24 -30" class="ink"/><circle cx="32" cy="-36" r="8" class="ink" style="fill:rgba(255,255,255,.6)"/><path d="M27 -30 L22 -25" class="ink thick"/>`
    : `<path d="M-10 -36 L-22 -26 M10 -36 L22 -26" class="ink"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${o.walk?'bob':''}" style="animation-duration:.55s">
    ${legs}
    <path d="M-10 -42 Q-11 -30 -9 -19 Q0 -16 9 -19 Q11 -30 10 -42 Z" class="ink hatch" style="fill:url(#hatch)"/>
    ${arms}
    <path d="${rr(-24,-80,48,38,8)}" class="ink" style="fill:#fff"/>
    <path d="M-22 -71 L22 -71" class="ink thin"/>
    <circle cx="-17" cy="-75.5" r="1.6" style="fill:#1E293B"/><circle cx="-12" cy="-75.5" r="1.6" style="fill:#1E293B"/><circle cx="-7" cy="-75.5" r="1.6" style="fill:#1E293B"/>
    <ellipse cx="-8" cy="-58" rx="2.3" ry="3.2" class="eye" style="fill:#1E293B"/><ellipse cx="8" cy="-58" rx="2.3" ry="3.2" class="eye" style="fill:#1E293B"/>
    <path d="${o.worried?'M-6 -48 Q0 -52 6 -48':'M-7 -51 Q0 -45 7 -51'}" class="ink"/>
  </g></g>`;
}

/* a person, drawn loosely */
function person(x,y,s=1,o={}) {
  const hair = o.hair==='long' ? '<path d="M-14 -122 Q-16 -138 0 -140 Q16 -138 15 -122 Q16 -110 14 -102" class="ink"/>'
    : o.hair==='bun' ? '<path d="M-13 -124 Q-10 -139 4 -137 Q15 -134 13 -122" class="ink"/><circle cx="2" cy="-142" r="6" class="ink" style="fill:#fff"/>'
    : '<path d="M-13 -122 Q-12 -137 1 -138 Q14 -137 14 -124 Q8 -130 -2 -128 Q-9 -127 -13 -122" class="ink hatch" style="fill:url(#hatch)"/>';
  let arms = '<path d="M-18 -98 Q-26 -78 -22 -60 M18 -98 Q26 -78 22 -60" class="ink"/>';
  let prop = '';
  if (o.mug) { arms = '<path d="M-18 -98 Q-26 -78 -22 -60 M18 -98 Q30 -86 26 -76" class="ink"/>'; prop = `<path d="${rr(24,-86,14,15,3)}" class="ink" style="fill:#fff"/><path d="M38 -82 q6 1 0 7" class="ink thin"/><path d="M29 -92 q-3 -5 1 -9 M34 -92 q-3 -5 1 -9" class="ink thin steam"/>`; }
  if (o.laptop) { arms = '<path d="M-18 -98 Q-24 -82 -16 -74 M18 -98 Q24 -82 16 -74" class="ink"/>'; prop = `<path d="M-30 -74 L26 -74 L34 -96 L-22 -96 Z" class="ink" style="fill:#fff"/><path d="M-36 -74 L32 -74" class="ink thick"/><text x="-8" y="-80" font-size="12" class="ui" style="fill:var(--primary)">&lt;/&gt;</text>`; }
  if (o.mag) { arms = '<path d="M-18 -98 Q-26 -78 -22 -60 M18 -98 Q30 -96 34 -110" class="ink"/>'; prop = `<circle cx="42" cy="-122" r="12" class="ink" style="fill:rgba(255,255,255,.6)"/><path d="M35 -113 L30 -106" class="ink thick"/>`; }
  if (o.point) { arms = '<path d="M-18 -98 Q-26 -78 -22 -60 M18 -98 Q34 -104 46 -112" class="ink"/>'; }
  if (o.headset) prop += '<path d="M-15 -122 Q0 -142 15 -122" class="ink"/><path d="M-16 -120 v8 M16 -120 v8 Q14 -104 4 -104" class="ink"/>';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-120" r="14" class="ink" style="fill:#fff"/>${hair}
    ${o.glasses?'<circle cx="-5" cy="-120" r="3.5" class="ink thin"/><circle cx="6" cy="-120" r="3.5" class="ink thin"/><path d="M-1.5 -120 h4" class="ink thin"/>':'<circle cx="-5" cy="-120" r="1.5" style="fill:#1E293B"/><circle cx="5" cy="-120" r="1.5" style="fill:#1E293B"/>'}
    <path d="M-4 -112 Q0 -110 4 -112" class="ink thin"/>
    <path d="M-18 -100 Q0 -106 18 -100 L21 -54 L-21 -54 Z" class="ink" style="fill:${o.shirt||'#fff'}"/>
    ${arms}
    <path d="M-12 -54 L-14 -4 M12 -54 L14 -4 M-14 -4 L-22 -2 M14 -4 L22 -2" class="ink"/>
    ${prop}
  </g>`;
}
function bug(x,y,s=1,red=true){ const c=red?'red':'ink'; return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="9" ry="12" class="${c}" style="fill:${red?'var(--pencil-soft)':'#fff'}"/><path d="M0 -12 V12 M-9 -4 h-7 M9 -4 h7 M-9 4 h-7 M9 4 h7 M-8 -10 l-5 -6 M8 -10 l5 -6" class="${c}"/></g>`; }

/* ---------- illustrations ---------- */
const ART = {};

ART.hero = () => { start(11);
  const sx=[60,330,600,870], labels=['Sign up','Pick a plan','Checkout','Dashboard'];
  return sk('0 0 1160 400', `
    ${sx.map((x,i)=>`<g>${browser(x,40,200,150)}${T(x+18,96,labels[i],26)}${P(scrib(x+18,124,i==3?90:150,i==3?1:3,14),'ink thin')}</g>`).join('')}
    <path d="${rr(888,138,104,30,14)}" class="ink" style="fill:var(--pencil-soft)"/>
    <text x="900" y="159" font-size="16" class="ui" style="fill:var(--primary)">Plan: Free</text>
    <path d="M110 362 C 300 354, 420 370, 560 360 S 820 354, 1010 364" class="ink2" style="stroke-dasharray:4 9;opacity:.8;stroke-width:2"/>
    <g class="stamp" style="animation-name:st1">${tick(250,52)}</g>
    <g class="stamp" style="animation-name:st2">${tick(520,52)}</g>
    <g class="stamp" style="animation-name:st3">${tick(790,52)}</g>
    <g class="walker" style="offset-path:path('M160 360 L 960 360')">${buddy(0,0,1.75,{walk:1,mag:1})}</g>
    <path d="M876 128 C 860 160, 910 184, 960 180 C 1010 178, 1022 146, 992 128 C 960 110, 900 118, 884 134" class="red ring" pathLength="100"/>
    <g class="late">
      <path d="M1000 120 Q 1030 96 1046 80" class="red"/><path d="M1038 82 L1047 79 L1046 89" class="red"/>
      <text x="1010" y="64" font-size="27" class="red-t" transform="rotate(-4 1010 64)">paid, but still Free?</text>
    </g>
    <g class="later">
      ${person(1086,400,1.05,{mug:1,glasses:1})}
      <path d="${rr(970,236,150,54,14)}" class="ink" style="fill:#fff"/><path d="M1060 290 L1068 304 L1074 290" class="ink" style="fill:#fff"/>
      <text x="984" y="270" font-size="23">holding the release</text>
    </g>
  `, 'The TestAIx buddy walks a signup, plan, payment and dashboard journey. It checks the first three steps, then circles a dashboard that still shows the Free plan. An engineer holds the release.');
};

ART.gaps = () => { start(21); return sk('0 0 640 420', `
  ${browser(30,60,230,170)}${T(50,116,'Payment',26)}${P(scrib(50,144,170,3,16),'ink thin')}
  ${browser(380,60,230,170)}${T(400,116,'Your account',26)}${P(scrib(400,144,150,2,16),'ink thin')}
  ${P('M262 150 C 300 130, 340 170, 378 150','ink')}${head(378,150,0)}
  ${tick(150,262,.9)}${tick(500,262,.9)}
  ${T(105,306,'unit tests',22)}${T(455,306,'unit tests',22)}
  <path d="M300 250 L312 290 L298 316 L312 350" class="red draw" pathLength="100" style="--d:1s"/>
  ${bug(322,214,1.3)}
  ${T(240,400,'the bug lives in the handoff',28,'red-t',-2)}
`, 'Two screens, payment and account, each passing their own unit tests, with a bug hiding in the handoff between them'); };

ART.eng = () => { start(31); return sk('0 0 560 400', `
  ${person(150,370,1.35,{laptop:1,glasses:1})}
  ${buddy(390,370,1.5,{clip:1})}
  ${T(330,120,'regression run',24)}${T(330,150,'42 of 42 journeys',24)}
  ${P('M330 160 Q 360 170 380 196','ink thin')}
  ${T(60,60,'merged at 4:55 pm',22,'',-3)}${P('M150 70 Q 160 100 150 130','ink thin')}
`, 'An engineer with a laptop next to the TestAIx buddy holding a clipboard showing a full regression run passing'); };

ART.qa = () => { start(41); return sk('0 0 560 400', `
  ${person(170,370,1.35,{mag:1,hair:'bun'})}
  ${P('M260 120 Q 330 120 360 80','ink')}${P('M260 120 Q 330 130 380 150','ink')}${P('M260 120 Q 320 150 350 220','red')}
  ${T(372,74,'happy path',22)}${T(390,158,'retry',22)}${T(330,248,'card declined?',24,'red-t',-3)}
  ${buddy(470,370,1.2,{clip:1})}${T(420,300,'×200 reruns',22)}
`, 'A QA tester with a magnifying glass exploring an unusual path while the buddy handles two hundred reruns'); };

ART.product = () => { start(51); return sk('0 0 560 400', `
  ${P(rr(240,60,290,190,6))}
  ${[['sign up',80],['first value',130],['upgrade',180]].map(([t,y],i)=>`<path d="${rr(262,y-24,150,34,4)}" class="ink" style="fill:${i==2?'#FFF6D9':'#fff'}"/>${T(274,y,t,22)}${tick(450,y-8,.7)}`).join('')}
  ${T(250,44,'journeys we promised',22)}
  ${person(130,370,1.35,{point:1,hair:'long'})}
`, 'A product manager pointing at the journeys promised to customers, each one checked'); };

ART.lead = () => { start(61); return sk('0 0 560 400', `
  ${P('M280 110 L280 330','ink thick')}${P('M180 330 L380 330','ink thick')}${P('M150 150 L410 120','ink thick')}
  ${P('M150 150 L120 220 L190 220 Z','ink')}${P('M410 120 L380 190 L450 190 Z','ink')}
  ${T(124,246,'ship',26)}${T(386,214,'wait',26)}
  <path d="${rr(126,182,58,30,3)}" class="ink" style="fill:#fff"/><path d="${rr(132,170,58,30,3)}" class="ink" style="fill:#fff"/>
  ${T(140,192,'evidence',16)}
  ${T(300,380,'decide with the facts on the table',24,'',-1)}
  <circle cx="280" cy="104" r="7" class="navyfill"/>
`, 'A balance scale tipping toward ship because the evidence is on that side'); };

ART.support = () => { start(71); return sk('0 0 560 400', `
  ${person(140,370,1.35,{headset:1,hair:'long'})}
  ${[0,1,2].map(i=>`<path d="${rr(270+i*12,90+i*58,220,46,5)}" class="ink" style="fill:#fff"/>${T(286+i*12,120+i*58,'"I paid but..."',22)}${P(wl(276+i*12,113+i*58,480+i*12,113+i*58,3),'red')}`).join('')}
  ${T(300,300,'caught before customers saw it',23,'ok-t',-2)}
`, 'A support agent with a headset next to three crossed-out tickets that never arrived'); };

ART.sec = () => { start(81); return sk('0 0 560 400', `
  ${P('M60 330 L500 330','ink')}
  ${[80,130,180,230,280,330,380,430,480].map(x=>P(`M${x} 330 L${x} 230`,'ink')).join('')}
  ${P('M70 260 L490 260 M70 300 L490 300','ink thin')}
  ${buddy(280,322,1.2)}
  <path d="${rr(330,140,170,60,6)}" class="ink" style="fill:#fff"/>${T(346,178,'staging only',24)}${P('M400 200 L404 230','ink')}
  ${T(60,120,'test logins only',22,'',-2)}${T(60,152,'no deletes',22,'red-t',-2)}
`, 'The buddy working inside a fence with signs saying staging only, test logins only and no deletes'); };

/* how-it-works slides, drawn for the navy panel */
ART.s1 = () => { start(91); return sk('0 0 520 340', `
  ${browser(30,40,300,170)}${T(50,98,'staging.yourapp.com',22)}
  ${P('M330 130 C 380 130, 380 220, 410 230','ink')}
  ${buddy(440,300,1.3,{wave:1})}
  ${T(40,260,'staging only',22)}${tick(190,252,.6)}
  ${T(40,296,'test cards only',22)}${tick(210,288,.6)}
  ${T(40,330,'delete things',22)}${cross(190,322,.7)}
`, 'A browser pointed at a staging URL, connected to the buddy, with scope rules'); };
ART.s2 = () => { start(101); const N=[[260,50],[120,130],[260,140],[400,130],[70,230],[190,240],[330,240],[450,230]]; const E=[[0,1],[0,2],[0,3],[1,4],[1,5],[2,6],[3,7]];
  return sk('0 0 520 340', `${E.map(([a,b])=>P(wl(N[a][0],N[a][1],N[b][0],N[b][1],6),'ink thin')).join('')}${N.map(([x,y],i)=>P(circ(x,y,i==5?20:16),i==5?'red':'ink')).join('')}${buddy(420,330,1)}${T(60,320,'11 pages, 38 tests drafted',24)}`,'A hand-drawn map of app pages connected together, explored by the buddy'); };
ART.s3 = () => { start(111); return sk('0 0 520 340', `
  ${P('M60 220 C 60 120, 460 120, 460 220 C 460 300, 60 300, 60 220','ink')}
  <g class="walker" style="animation:lap 6s linear infinite;offset-path:path('M60 220 C 60 120, 460 120, 460 220 C 460 300, 60 300, 60 220')">${buddy(0,0,.9,{walk:1})}</g>
  ${T(200,226,'lap 37',30)}${T(40,60,'every journey, every night',24)}
`, 'The buddy running laps around a track, rerunning journeys'); };
ART.s4 = () => { start(121); return sk('0 0 520 340', `
  ${[0,1,2].map(i=>`<path d="${rr(40+i*150,40,130,96,5)}" class="ink" style="fill:#2A3850"/>${P(scrib(56+i*150,74,90,2,18),'ink thin')}`).join('')}
  ${P(circ(405,88,74),'red')}
  ${person(130,330,1,{glasses:1})}${person(250,330,1,{point:1,hair:'long'})}
  ${T(330,210,'that one. why?',28,'red-t',-3)}
`, 'Two teammates reviewing screenshots from a run, one circled in red'); };

ART.price = () => { start(131); return sk('0 0 560 420', `
  ${P('M280 20 L280 70','ink')}
  <path d="M220 70 L340 70 L370 100 L340 160 L220 160 L190 100 Z" class="ink" style="fill:#fff"/>
  <circle cx="210" cy="100" r="5" class="ink"/>
  <text x="238" y="100" font-size="17" class="ui" style="fill:var(--text-3)">$299</text>${P('M232 96 Q258 86 284 90','red')}<text x="236" y="132" font-size="32" class="ui" style="fill:var(--ok)">$99</text><text x="240" y="152" font-size="13" class="ui" style="fill:var(--text-2)">a month, Team</text>
  ${[60,120,180,240,300,360,420,480].map((x,i)=>person(x,400,.78,{hair:['long','bun','short'][i%3],glasses:i%4==1,mug:i==6})).join('')}
  ${T(330,200,'Croaky ate the old price',26,'red-t',-3)}
`, 'One price tag hanging over a row of eight teammates'); };

ART.saas = () => { start(141); return sk('0 0 420 260', `${P('M80 180 Q40 180 44 140 Q48 106 86 110 Q94 60 150 64 Q196 30 246 70 Q300 60 310 110 Q356 112 352 150 Q348 182 310 180 Z')}${buddy(200,170,.9)}${T(210,232,'we run it for you',24,'',0,'middle')}`,'A cloud with the buddy inside'); };
ART.azure = () => { start(151); return sk('0 0 420 260', `${P(rr(40,40,340,160,10))}${T(56,74,'your Azure',22)}${buddy(150,180,.9)}${P(rr(240,110,110,60,6))}${T(254,148,'your app',22)}${P('M184 150 L238 142','ink thin')}${T(210,236,'it runs next to your app',24,'',0,'middle')}`,'A box labeled your Azure containing the buddy and your app'); };

ART.wave = () => { start(161); return sk('0 0 300 260', `${buddy(120,250,2.6,{flag:1})}${T(150,30,'start with one journey',26,'',-4,'middle')}`,'The buddy holding a flag'); };
ART.pin = () => { start(171); return sk('0 0 560 380', `
  ${P('M40 300 C 140 260, 200 320, 300 280 S 460 240, 520 270','ink thin')}${P('M60 200 C 160 170, 260 220, 360 180 S 480 150, 520 170','ink thin')}
  <path d="M260 230 C 230 196, 222 180, 222 162 A38 38 0 0 1 298 162 C 298 180, 290 196, 260 230 Z" class="ink" style="fill:var(--pencil-soft)"/>${P(circ(260,160,12),'ink')}
  ${T(310,140,'Aurora, Illinois',28)}${T(310,172,'est. 2025',24)}${buddy(420,330,1.1,{wave:1})}
`, 'A map pin on Aurora, Illinois, with the buddy waving'); };
ART.chat = () => { start(181); return sk('0 0 560 380', `
  <path d="${rr(30,40,330,90,18)}" class="ink" style="fill:#fff"/><path d="M80 130 L70 156 L110 130" class="ink" style="fill:#fff"/>${T(52,94,'does this replace our testers?',24)}
  <path d="${rr(170,180,360,90,18)}" class="ink" style="fill:#EDF0F6"/><path d="M470 270 L490 296 L440 270" class="ink" style="fill:#EDF0F6"/>${T(192,234,'no. it gives them their time back.',24)}
  ${buddy(500,370,.9)}
`, 'Two speech bubbles: a question about replacing testers and the answer no'); };
ART.paper = (word='plain words') => { start(191); return sk('0 0 560 380', `
  <path d="${rr(150,30,260,320,6)}" class="ink" style="fill:#fff"/>${P(scrib(180,90,190,8,26),'ink thin')}
  ${P(circ(360,280,46),'red')}${T(360,288,word,22,'red-t',-12,'middle')}
`, 'A page of text with a red stamp'); };
ART.plane = () => { start(201); return sk('0 0 560 380', `
  ${P('M40 320 C 140 300, 120 220, 220 230 S 320 160, 380 120','ink2')}
  <path d="M380 120 L500 70 L440 170 L420 136 Z" class="ink" style="fill:#fff"/>${P('M420 136 L500 70','ink thin')}
  ${T(60,90,'tell us which journey keeps',24,'',-2)}${T(60,122,'you up before a release',24,'',-2)}
`, 'A paper airplane carrying a message'); };
ART.team = () => { start(211); return sk('0 0 560 380', `
  ${person(110,360,1.15,{laptop:1})}${person(230,360,1.15,{mag:1,hair:'bun'})}${person(350,360,1.15,{point:1,hair:'long'})}${person(470,360,1.15,{mug:1,glasses:1})}
  ${T(120,70,'eng',24)}${T(220,70,'QA',24)}${T(336,70,'product',24)}${T(450,70,'leadership',24)}
  ${P('M120 80 Q 280 30 470 80','ink thin')}
`, 'Engineering, QA, product and leadership side by side'); };

ART.handoff = () => { start(221); return sk('0 0 560 300', `
  ${buddy(110,270,1.6,{clip:1})}
  ${P('M190 170 C 250 120, 330 120, 380 160')}<path d="M370 150 L382 162 L366 168" class="ink"/>
  ${T(240,110,'here is what happened',24)}
  ${person(450,280,1.25,{mug:1,glasses:1})}
  ${T(330,40,'and here is my call',24,'red-t',-3)}
`, 'The buddy hands a clipboard of evidence to a teammate, who makes the call'); };

/* ---------- hero stage: hand-drawn journey driven by the run card ---------- */
ART.heroStage = () => { start(301);
  const X=[30,210,390,570], Y=[86,56,86,56], L=['Sign up','Pick a plan','Checkout','Dashboard'];
  return sk('0 38 760 374', `
    <path d="M60 396 C 200 386, 300 402, 420 392 S 620 384, 730 396" class="ink2" style="stroke-dasharray:3 9;opacity:.9;stroke-width:2"/>
    ${X.map((x,i)=>`<g>${browser(x,Y[i],160,124)}${T(x+16,Y[i]+60,L[i],25)}${P(scrib(x+16,Y[i]+86,i==3?60:120,i==3?1:2,14),'ink thin')}</g>`).join('')}
    <path d="${rr(588,166,98,28,13)}" class="ink" style="fill:var(--pencil-soft)"/>
    <text x="600" y="185" font-size="14" class="ui" style="fill:#1E293B">Plan: Free</text>
    ${[0,1,2].map(i=>`<g class="hs-stamp" data-stamp="${i}">${tick(X[i]+150,Y[i]+4,.85)}</g>`).join('')}
    <path class="red hs-ring" pathLength="100" d="M576 156 C 560 188, 610 210, 662 206 C 710 202, 716 166, 684 152 C 650 136, 596 142, 582 160"/>
    <g class="hs-note"><path d="M548 238 Q 572 230 584 204" class="red"/><path d="M577 207 L585 201 L588 211" class="red"/><text x="544" y="250" font-size="26" class="red-t" text-anchor="end" transform="rotate(-3 544 250)">paid, still Free?</text></g>
    <g data-walker class="hs-walker">${buddy(110,396,1.7,{walk:1,mag:1})}</g>
  `, 'Illustration: the TestAIx buddy walks a signup, plan, payment and dashboard journey, ticks the first three steps and circles a dashboard that still shows the Free plan.');
};

/* ---------- duotone icon set: 32px grid, navy line on a warm tint, one accent ---------- */
const DI = {
  journey:'<path class="t" d="M5 24c4-9 9 1 13-6s8-7 9-12"/><circle class="t" cx="5" cy="24" r="3"/><circle class="t" cx="27" cy="6" r="3"/><path d="M5 24c4-9 9 1 13-6s8-7 9-12"/><circle cx="5" cy="24" r="3"/><circle class="a" cx="27" cy="6" r="3"/>',
  browser:'<rect class="t" x="4" y="6" width="24" height="20" rx="3"/><rect x="4" y="6" width="24" height="20" rx="3"/><path d="M4 11h24"/><circle class="a" cx="8" cy="8.5" r="1"/><path d="M9 17h8M9 21h12"/>',
  adapt:'<circle class="t" cx="16" cy="16" r="10"/><path d="M25 12a10 10 0 0 0-17-3M7 20a10 10 0 0 0 17 3"/><path d="M8 4v5h5M24 28v-5h-5"/><circle class="a" cx="16" cy="16" r="2.5"/>',
  evidence:'<rect class="t" x="4" y="9" width="24" height="17" rx="3"/><rect x="4" y="9" width="24" height="17" rx="3"/><path d="M11 9l2-3h6l2 3"/><circle cx="16" cy="17.5" r="4.5"/><circle class="a" cx="24" cy="13" r="1.3"/>',
  decide:'<path class="t" d="M9 15V8a2 2 0 0 1 4 0v6-9a2 2 0 0 1 4 0v9-7a2 2 0 0 1 4 0v8-4a2 2 0 0 1 4 0v8c0 5-4 9-9 9h-1c-4 0-6-2-8-5l-4-6a2 2 0 0 1 3-2l3 3"/><path d="M9 15V8a2 2 0 0 1 4 0v6-9a2 2 0 0 1 4 0v9-7a2 2 0 0 1 4 0v8-4a2 2 0 0 1 4 0v8c0 5-4 9-9 9h-1c-4 0-6-2-8-5l-4-6a2 2 0 0 1 3-2l3 3"/>',
  map:'<path class="t" d="M4 8l7-3 10 3 7-3v19l-7 3-10-3-7 3z"/><path d="M4 8l7-3 10 3 7-3v19l-7 3-10-3-7 3zM11 5v19M21 8v19"/><circle class="a" cx="16" cy="15" r="2"/>',
  play:'<rect class="t" x="4" y="5" width="24" height="22" rx="4"/><rect x="4" y="5" width="24" height="22" rx="4"/><path class="a" d="M13 11l8 5-8 5z"/>',
  bug:'<rect class="t" x="10" y="10" width="12" height="15" rx="6"/><rect x="10" y="10" width="12" height="15" rx="6"/><path d="M12 10a4 4 0 0 1 8 0M16 14v11M5 17h5M22 17h5M6 11l4 2M26 11l-4 2M6 24l4-2M26 24l-4-2"/><circle class="a" cx="26" cy="6" r="2"/>',
  report:'<path class="t" d="M8 4h12l6 6v18H8z"/><path d="M8 4h12l6 6v18H8zM20 4v6h6"/><path d="M12 22v-4M16 22v-7M20 22v-5"/><circle class="a" cx="12" cy="13" r="1.3"/>',
  shield:'<path class="t" d="M16 4l10 4v7c0 7-4 11-10 13-6-2-10-6-10-13V8z"/><path d="M16 4l10 4v7c0 7-4 11-10 13-6-2-10-6-10-13V8z"/><path class="a2" d="M11.5 16l3 3 6-6"/>',
  lock:'<rect class="t" x="6" y="14" width="20" height="14" rx="3"/><rect x="6" y="14" width="20" height="14" rx="3"/><path d="M10 14v-3a6 6 0 0 1 12 0v3"/><circle class="a" cx="16" cy="21" r="2"/>',
  card:'<rect class="t" x="3" y="8" width="26" height="17" rx="3"/><rect x="3" y="8" width="26" height="17" rx="3"/><path d="M3 13h26M8 20h6"/><circle class="a" cx="24" cy="20" r="1.6"/>',
  cart:'<path class="t" d="M7 9h21l-3 10H10z"/><path d="M3 5h4l3 14h15l3-10H8"/><circle cx="12" cy="25" r="2"/><circle class="a" cx="23" cy="25" r="2"/>',
  health:'<path class="t" d="M16 27S4 20 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15z"/><path d="M16 27S4 20 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15z"/><path class="a2" d="M8 15h4l2-4 3 7 2-3h5"/>',
  umbrella:'<path class="t" d="M3 15a13 13 0 0 1 26 0z"/><path d="M3 15a13 13 0 0 1 26 0zM16 15v9a3 3 0 0 1-6 0"/><circle class="a" cx="16" cy="4" r="1.3"/>',
  plane:'<path class="t" d="M4 17l8-2 8-10 3 1-4 9 7-1 2 3-9 3-4 9-3-1 1-8-7 0z"/><path d="M4 17l8-2 8-10 3 1-4 9 7-1 2 3-9 3-4 9-3-1 1-8-7 0z"/>',
  saas:'<rect class="t" x="4" y="5" width="24" height="7" rx="2"/><rect x="4" y="5" width="24" height="7" rx="2"/><rect x="4" y="14" width="24" height="7" rx="2"/><path d="M10 26h12"/><circle class="a" cx="8" cy="8.5" r="1.2"/><circle cx="8" cy="17.5" r="1.2"/>',
  bank:'<path class="t" d="M4 12L16 5l12 7z"/><path d="M4 12L16 5l12 7zM6 12v11M12 12v11M20 12v11M26 12v11M3 26h26"/><circle class="a" cx="16" cy="9" r="1.2"/>',
  people:'<circle class="t" cx="12" cy="11" r="5"/><circle cx="12" cy="11" r="5"/><path d="M3 27c1-5 5-8 9-8s8 3 9 8"/><circle cx="23" cy="10" r="3.5"/><path class="a2" d="M22 18c4 0 6 3 7 7"/>',
  code:'<rect class="t" x="3" y="6" width="26" height="20" rx="3"/><rect x="3" y="6" width="26" height="20" rx="3"/><path d="M12 13l-4 3 4 3M20 13l4 3-4 3"/><path class="a2" d="M17 12l-2 8"/>',
  chart:'<rect class="t" x="4" y="4" width="24" height="24" rx="3"/><path d="M4 28h24M8 22l6-6 4 3 8-9"/><circle class="a" cx="26" cy="10" r="2"/>',
  headset:'<path class="t" d="M6 18a10 10 0 0 1 20 0v5h-5v-7h5"/><path d="M6 18a10 10 0 0 1 20 0M6 17h5v8H6zM21 17h5v8h-5zM26 25c0 3-3 4-7 4"/><circle class="a" cx="17" cy="29" r="1.4"/>',
  calendar:'<rect class="t" x="4" y="7" width="24" height="21" rx="3"/><rect x="4" y="7" width="24" height="21" rx="3"/><path d="M4 13h24M10 4v6M22 4v6"/><circle class="a" cx="20" cy="21" r="2.5"/>',
  cloud:'<path class="t" d="M9 25h15a6 6 0 0 0 1-12 8 8 0 0 0-15 2 5 5 0 0 0-1 10z"/><path d="M9 25h15a6 6 0 0 0 1-12 8 8 0 0 0-15 2 5 5 0 0 0-1 10z"/><circle class="a" cx="16" cy="19" r="1.6"/>',
  plug:'<path class="t" d="M10 12h12v5a6 6 0 0 1-12 0z"/><path d="M10 12h12v5a6 6 0 0 1-12 0zM13 12V5M19 12V5M16 23v6"/><circle class="a" cx="16" cy="17" r="1.4"/>',
  branch:'<circle class="t" cx="9" cy="7" r="3"/><circle cx="9" cy="7" r="3"/><circle cx="9" cy="25" r="3"/><circle class="a" cx="23" cy="12" r="3"/><path d="M9 10v12M23 15c0 5-5 6-9 7"/>',
  chat:'<path class="t" d="M4 7h24v15H14l-7 6v-6H4z"/><path d="M4 7h24v15H14l-7 6v-6H4z"/><path d="M9 13h14"/><path class="a2" d="M9 17h8"/>',
  mobile:'<rect class="t" x="9" y="3" width="14" height="26" rx="3"/><rect x="9" y="3" width="14" height="26" rx="3"/><circle class="a" cx="16" cy="24" r="1.4"/>',
  rocket:'<path class="t" d="M16 3c6 4 7 11 4 18h-8c-3-7-2-14 4-18z"/><path d="M16 3c6 4 7 11 4 18h-8c-3-7-2-14 4-18zM12 21l-4 4 1-7M20 21l4 4-1-7M14 26h4"/><circle class="a" cx="16" cy="12" r="2"/>',
  eye:'<path class="t" d="M3 16s5-9 13-9 13 9 13 9-5 9-13 9S3 16 3 16z"/><path d="M3 16s5-9 13-9 13 9 13 9-5 9-13 9S3 16 3 16z"/><circle cx="16" cy="16" r="4"/><circle class="a" cx="16" cy="16" r="1.4"/>',
  coin:'<circle class="t" cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="11"/><path d="M19 12c-1-1-2-1.5-3.5-1.5-2 0-3 1-3 2.3 0 3.4 7 1.7 7 5.2 0 1.4-1.4 2.5-3.5 2.5-1.6 0-3-.6-3.8-1.6M16 8v2.5M16 21.5V24"/>',
  flag:'<path class="t" d="M7 5h16l-3 5 3 5H7z"/><path d="M7 28V5h16l-3 5 3 5H7"/><circle class="a" cx="7" cy="28" r="1.5"/>'
};
const di = (n, cls='') => `<svg class="dico ${cls}" viewBox="0 0 32 32" aria-hidden="true">${(DI[n]||'').replace(/<(path|circle|rect)(?![^>]*class=)/g,'<$1 class="l"')}</svg>`;

/* ---------- crisp product screen mockups ---------- */
const uiWin = (title, body, right='') => `<div class="ui" aria-hidden="true"><div class="ui-bar"><span class="ui-dots"><i></i><i></i><i></i></span><span class="ui-title">${title}</span><span class="ui-r">${right}</span></div><div class="ui-body">${body}</div></div>`;
const UI = {
  connect: () => uiWin('New application', `
    <div class="ui-f"><label>Application URL</label><div class="ui-in">https://staging.acme.test</div></div>
    <div class="ui-f"><label>Test logins</label><div class="ui-row"><span class="ui-av">A</span>admin@acme.test<span class="ui-tag">Admin</span></div><div class="ui-row"><span class="ui-av">M</span>member@acme.test<span class="ui-tag">Member</span></div></div>
    <div class="ui-f"><label>Scope</label>
      <div class="ui-sw on">Staging environment only</div><div class="ui-sw on">Test card numbers only</div><div class="ui-sw off">Delete workspaces</div></div>
    <div class="ui-btn">Start exploring</div>`, 'Step 1 of 2'),
  explore: () => uiWin('Acme Cloud, explored', `
    <div class="ui-stats"><div><b>11</b><span>pages</span></div><div><b>2</b><span>roles</span></div><div><b>38</b><span>test cases drafted</span></div></div>
    <div class="ui-list">${[['Sign up and create workspace','Onboarding',6],['Upgrade to Pro','Billing',9],['Invite a teammate','Permissions',7],['Cancel and downgrade','Billing',5],['Reset password','Account',4]].map(([t,g,n])=>`<div class="ui-li"><span>${t}<small>${g}</small></span><span class="ui-count">${n} tests</span></div>`).join('')}</div>`, 'Explored 4 min ago'),
  run: () => uiWin('Run #218, upgrade to Pro', `
    <div class="ui-run">${[['Open /signup','0.8s','ok'],['Create workspace as member','2.1s','ok'],['Choose the Pro plan','1.4s','ok'],['Pay with test card 4242','3.2s','ok'],['Expect plan badge "Pro"','30s','bad'],['Open Pro export','skipped','skip']].map(([t,s,c])=>`<div class="ui-step ${c}"><i></i><span>${t}</span><small>${s}</small></div>`).join('')}</div>
    <div class="ui-foot"><span>Chrome 130, member role</span><span class="ui-pill bad">1 failure</span></div>`, '<span class="ui-pill">Staging</span>'),
  investigate: () => uiWin('Step 5, what happened', `
    <div class="ui-cmp"><div><small>Expected</small><div class="ui-shot"><span class="ui-badge good">Plan: Pro</span><i></i><i></i></div></div><div><small>Found after 30s</small><div class="ui-shot bad"><span class="ui-badge badb">Plan: Free</span><i></i><i></i></div></div></div>
    <div class="ui-log"><span>200 POST /billing/charge</span><span>200 GET /account</span><span class="x">entitlement.plan = "free"</span></div>
    <div class="ui-hint">Payment succeeded, the account plan never changed. Check the billing webhook.</div>`, 'Evidence'),
  release: () => uiWin('Release 4.12 review', `
    <div class="ui-rel">${[['Sign up and create workspace','ok'],['Upgrade to Pro','bad'],['Invite a teammate','ok'],['Cancel and downgrade','ok']].map(([t,c])=>`<div class="ui-rl ${c}"><i></i>${t}<span>${c=='ok'?'Passed':'Needs review'}</span></div>`).join('')}</div>
    <div class="ui-decide"><span class="ui-av big">QA</span><div><b>Release owner: QA lead</b><small>3 passed, 1 held for billing</small></div></div>
    <div class="ui-btns"><span class="ui-btn">Hold release</span><span class="ui-btn ghost">Ship anyway</span></div>`, 'Today, 10:40')
};

const LINKS = {
  app:'https://app.testaix.sentraix.com',
  saas:'https://marketplace.microsoft.com/en-us/product/sentraixllc-aurora.smarttestaixsaas3?tab=Overview',
  managed:'https://marketplace.microsoft.com/en-us/product/sentraixllc-aurora.smarttestaixmanapp2?tab=Overview',
  tour:'https://www.youtube.com/embed/BpFJGGc6UbI?rel=0',
  contact:'https://sentraix.com/contact', security:'https://sentraix.com/security',
  privacy:'https://sentraix.com/privacy', terms:'https://sentraix.com/terms', disclaimer:'https://sentraix.com/disclaimer', team:'https://sentraix.com/company'
};
const ext = (href, text, cls='tcta') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const ms = (href=LINKS.saas) => `<a class="ms" href="${href}" target="_blank" rel="noopener"><span class="g" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span><b>Microsoft</b><small>Available on Azure Marketplace</small></span></a>`;
const cta2 = (a='Start testing free', b='Book a demo') => `<a class="btn" href="/start" data-track="cta_start">${a}</a><a class="btn outline" href="/contact">${b}</a>`;

function pageHero({crumb, title, lead, art, actions, lockup}) {
  return `<section class="page-hero"><div class="wrap grid2">
    <div class="rv">
      ${crumb?`<div class="crumb"><a href="/">Home</a> / ${crumb}</div>`:''}
      ${lockup?`<div class="lockup"><img src="/assets/img/1b0daaa37c39.svg" alt="TestAIx"/><span>by SentrAIx</span></div>`:''}
      <h1>${title}</h1>
      <p class="sec-a">${lead}</p>
      <div class="actions">${actions ?? cta2()}</div>
    </div>
    <div class="rv">${art||''}</div>
  </div></section>`;
}
function ctaBand(title='Pick the journey that worries you most. Start there.', text='The free plan is free forever: two applications and enough credits for 50 real test cases. No card, no time limit.', actions) {
  return `<section class="section"><div class="wrap cta-band">
    <div class="rv"><h1>${title}</h1><p class="sec-a" style="margin-top:20px">${text}</p><div class="actions">${actions ?? cta2()}</div></div>
    <div class="rv" style="max-width:360px;justify-self:center">${ART.wave()}</div>
  </div></section>`;
}
const NI = {'It finds the real workflows':'map','It writes the test cases':'code','It runs them in a real browser':'play','It shows its work':'evidence','Adaptive maintenance':'adapt','Scheduled and on-demand runs':'calendar','Governance boundaries':'shield','SaaS or your Azure':'cloud','Scope comes before execution':'lock','Evidence comes before confidence':'evidence','People come before permission':'decide','Access':'lock','Data':'report','Operations':'adapt','Cost':'coin','Map the journeys that carry revenue':'journey','Spend less time repairing brittle tests':'adapt','Put untested paths on the table':'eye','Explore beyond the happy path':'map','Investigate rather than count':'bug','Explain findings in customer terms':'chat','Activation that completes':'people','Billing that grants the right access':'card','Permissions that hold':'lock','Access and credentials':'lock','Infrastructure':'cloud','Incidents':'bug','Paperwork':'report','Curious by design':'eye','Honest about evidence':'evidence','People own the decision':'decide','Fit':'browser','Priorities':'journey','Deployment':'cloud','Microsoft Azure Marketplace':'cloud','AI-Coder':'code','Delivery partners':'people'};
const notes = (items) => `<ol class="notes">${items.map(([h,p],i)=>`<li class="rv">${NI[h]?`<span class="num ico">${di(NI[h])}</span>`:`<span class="num">${String(i+1).padStart(2,'0')}</span>`}<div><h3>${h}</h3><p class="sec">${p}</p></div></li>`).join('')}</ol>`;
const bullets = (items) => `<ul>${items.map(t=>`<li>${icon('dash')}<span>${t}</span></li>`).join('')}</ul>`;

/* ---------- departments ---------- */
const DEPTS = [
  {id:'eng', ic:'code', tab:'Engineering', art:'eng', head:'Merge at 4:55 pm and still sleep well.',
   body:'TestAIx reruns your critical journeys on demand or on a schedule, so a broken checkout shows up in a test run instead of a support queue.',
   list:['Tests adapt when a button moves, instead of failing on a stale selector','Every failure comes with screenshots, steps and diagnostics','AI test case generation is unlimited on every plan'],
   ok:'Today runs start from TestAIx or on a schedule. CI/CD hooks are on the roadmap.'},
  {id:'qa', ic:'eye', tab:'QA and test', art:'qa', head:'Less clicking. More testing.',
   body:'Hand TestAIx the regression grind. Spend the hours on exploratory work and the odd questions only someone who knows the product would think to ask.',
   list:['Reruns, selector fixes and evidence capture are handled','You review what changed before anything is accepted'],
   ok:'No per-seat pricing, so every tester on the team gets access.'},
  {id:'product', ic:'journey', tab:'Product', art:'product', head:'Know the journeys you promised still work.',
   body:'Signup, first value, upgrade, invite. Read the result of every critical journey in plain language before a release goes out, without asking engineering for a status update.',
   list:['Results described by journey, not by test file','Open the evidence yourself, no screen share needed'],
   ok:'Product managers can join the release review at no extra cost.'},
  {id:'lead', ic:'chart', tab:'Leadership', art:'lead', head:'Ship with the facts on the table.',
   body:'Release decisions come with evidence instead of "it should be fine". And because pricing follows usage, a growing QA team never turns into a budget debate.',
   list:['A clear record of what ran, what failed and what was skipped','Hosted SaaS or your own Azure subscription'],
   ok:'Plans from free to $999 a month, published on the pricing page.'},
  {id:'support', ic:'headset', tab:'Support', art:'support', head:'Fewer "I paid but..." tickets.',
   body:'The bugs that reach support tend to live in the handoffs between screens. TestAIx walks those handoffs before customers do.',
   list:['Payment to access, invite to permissions, signup to workspace','Recurring complaints can become journeys that get tested every release'],
   ok:'Your team hears about a broken upgrade before a customer does.'},
  {id:'security', ic:'shield', tab:'Security', art:'sec', head:'Boundaries first, automation second.',
   body:'Environments, test logins, data and blocked actions are agreed before anything runs. When TestAIx reaches the edge of that scope, it stops and asks a person.',
   list:['TLS 1.2 or higher in transit and logical tenant isolation','SOC 2 Type 2 preparation in progress, CSA STAR Level 1 self-assessment published'],
   ok:'Customer data is not used to train AI models.'}
];

/* ---------- how it works ---------- */
const STEPS = [
  ['Point it at your app','Share a staging URL, a couple of test logins and the ground rules. You decide what it may touch and what it must never do.','s1'],
  ['It maps the territory','TestAIx explores pages, roles and flows like a new user would, then drafts test cases from what it found.','s2'],
  ['It walks the journeys, again and again','Real browser runs through signup, billing, invites and permissions, including declined cards and expired sessions.','s3'],
  ['Your team reads the evidence','Each run comes back with screenshots, steps and diagnostics. Your people decide what a failure means and whether to ship.','s4']
];
function carousel() {
  return `<div class="car rv on-navy" data-car>
    <div class="car-view">${STEPS.map(([h,p,a],i)=>`<div class="slide" data-slide="${i}" ${i?'hidden':''} role="group" aria-roledescription="slide" aria-label="Step ${i+1} of 4">
      <div><span class="step-n">Step ${i+1} of 4</span><h3>${h}</h3><p>${p}</p></div><div class="sk">${ART[a]()}</div></div>`).join('')}</div>
    <div class="car-ctrl"><div class="dots" role="tablist" aria-label="Choose a step">${STEPS.map((_,i)=>`<button type="button" data-go="${i}" aria-label="Step ${i+1}" ${i?'':'aria-current="true"'}></button>`).join('')}</div>
      <div class="arrows"><button class="arrow" type="button" data-prev aria-label="Previous step">${icon('left')}</button><button class="arrow" type="button" data-next aria-label="Next step">${icon('right')}</button></div></div>
  </div>`;
}

/* ---------- workspace preview ---------- */
const WS = [
  {t:'Sign up and create a workspace', s:'Onboarding, roles', ok:1, bad:-1, steps:['open /signup','create workspace "Acme QA"','expect owner = test user','found owner = test user'], note:'Workspace created with the right owner and default roles. Nothing to review.'},
  {t:'Pay and upgrade to Pro', s:'Billing, entitlement', ok:0, bad:3, steps:['choose Pro plan','pay with test card','expect plan = "Pro"','found plan = "Free" after 30s'], note:'Payment went through, the upgrade didn\'t. Billing needs to check the entitlement step before this ships.', by:'QA lead, 10:14 am'},
  {t:'Invite a teammate', s:'Invitations, permissions', ok:1, bad:-1, steps:['invite member@acme.test','accept as member','open /admin/billing','expect 403, found 403'], note:'The new member can\'t reach admin billing. The boundary held.'},
  {t:'Cancel and downgrade', s:'Subscription change', ok:1, bad:-1, steps:['cancel Pro','advance to period end','expect plan = "Free"','found plan = "Free"'], note:'Pro features were removed at the end of the period, as expected.'}
];
function evidenceHTML(w){ return `<div class="h2" style="font-size:22px">${w.t}</div>
  <div class="shots">${[0,1,2,3].map(i=>`<div class="shot ${i===w.bad?'bad':''}"><i></i></div>`).join('')}</div>
  <div class="log">${w.steps.map((s,i)=>`<span class="${i===w.bad?'x':''}">${i+1}. ${s}</span>`).join('')}</div>
  <div class="ev-note">${w.note}${w.by?`<span class="by">${w.by}</span>`:''}</div>`; }


const LIFE = [
  {tab:'Connect', icon:'plug', ui:'connect', head:'Point it at staging and set the rules', body:'Share a URL, a couple of test logins and what is off limits. It takes about as long as onboarding a new contractor, minus the laptop.', who:'Your team, about 10 minutes'},
  {tab:'Explore', icon:'map', ui:'explore', head:'It learns your app the way a new user would', body:'TestAIx walks pages, roles and flows, then drafts test cases from what it found. You keep the ones that matter and drop the rest.', who:'TestAIx, with your review'},
  {tab:'Run', icon:'play', ui:'run', head:'Real journeys, in a real browser, every time', body:'Signup, billing, invites and permissions run end to end, including declined cards and expired sessions. On demand or on a schedule.', who:'TestAIx'},
  {tab:'Investigate', icon:'bug', ui:'investigate', head:'When something breaks, you see exactly where', body:'Expected and actual screens side by side, the steps that led there and the network clues. A failure arrives as a lead, not a puzzle.', who:'TestAIx, then your engineers'},
  {tab:'Release', icon:'flag', ui:'release', head:'A person makes the call, with the facts in front of them', body:'Every journey in one review: what passed, what failed and what was skipped. Hold or ship, and everyone can see why.', who:'Your release owner'}
];
const MQ = [
  ['browser','"Buy now" became "Upgrade"','Checkout test updated',0],['adapt','Settings moved into a side menu','Navigation steps re-mapped',0],['card','New field: billing country','Payment test now fills it',0],
  ['lock','Admin page now needs 2FA','Flagged: needs a test login with 2FA',1],['map','New page found: /reports','3 test cases drafted',0],['people','Invite modal redesigned','Invite test updated',0],
  ['bug','Promo code field removed','Flagged: was this intentional?',1],['chart','Dashboard loads 2s slower','Noted in the run report',0]
];
const IND = [
  ['bank','Fintech and payments',['Add payee','Transfer','Confirmation'],'A transfer that shows "sent" but never settles is a trust problem, not a UI bug.'],
  ['saas','B2B SaaS',['Sign up','Pay','Unlock plan'],'Payment, subscription state and access have to agree, every release.'],
  ['cart','E-commerce',['Search','Cart','Checkout'],'Promo codes, tax and shipping rules change weekly. Checkout has to survive all of it.'],
  ['health','Healthcare',['Book','Intake form','Patient portal'],'Patients notice when a booking disappears. Test with authorized, synthetic data only.'],
  ['umbrella','Insurance',['Quote','Underwrite','Policy issued'],'Long, branching forms are where edge cases hide. Let TestAIx walk every branch.'],
  ['plane','Travel and booking',['Search','Hold seat','Pay and confirm'],'Inventory holds and payment timeouts are hard to test by hand and easy to break.']
];
const STORY = [
  ['10:02','branch','A billing change gets merged','An engineer ships a small refactor to the payment webhook. Unit tests pass. Code review looks fine.','Engineering'],
  ['10:20','play','TestAIx walks the upgrade journey','The scheduled staging run signs up a new member, picks Pro and pays with a test card.','TestAIx'],
  ['10:31','evidence','It catches the gap','Payment succeeds, but the account still says Free after 30 seconds. Screenshots and network clues go to the release review.','TestAIx'],
  ['10:40','decide','The QA lead holds the release','One look at the evidence is enough. No meeting, no argument about whether it is real.','QA lead'],
  ['11:15','code','The fix is a one-line change','The engineer sees the webhook never updated the plan. Fixed, reviewed, merged.','Engineering'],
  ['14:05','rocket','The rerun passes. It ships.','All four journeys pass. The release goes out the same afternoon, and support never hears about it.','Whole team']
];

/* ---------- HOME ---------- */
function homePage() {
  return `
  <section class="hero hero3"><div class="wrap h3-grid">
    <div class="h3-copy">
      <div class="lockup"><img src="/assets/img/1b0daaa37c39.svg" alt="TestAIx"/><span>by SentrAIx</span></div>
      <h1 class="giant">Know your revenue flows work before you ship.</h1>
      <p class="sec-a">TestAIx walks signup, billing and permissions like a real customer on every release, brings screenshots and network evidence, and leaves the ship call to your team.</p>
      <form class="url-start" data-url-start><label for="hero-url" class="sr">Your app's staging URL</label><input id="hero-url" name="url" placeholder="staging.yourapp.com" autocomplete="url"/><button class="btn" type="submit" data-track="hero_url">Start free</button></form>
      <div class="actions" style="margin-top:14px"><a class="tcta" href="/evidence-pack" data-track="hero_evidence">See a sample evidence pack</a><span class="small">No card. Free forever plan.</span></div>
      <div class="h3-proof">${special('No per-seat pricing')}<span class="h3-sep" aria-hidden="true"></span>${ext(LINKS.tour,'Watch the product tour','tcta sm')}</div>
    </div>
    <div class="h3-visual" data-stage>
      <div class="hp-bar"><span class="ui-dots"><i></i><i></i><i></i></span><span class="hp-url">staging.acme.test</span><span class="hp-live"><i></i>Live run</span></div>
      <div class="hp-body">
        <div class="hp-art" data-boil>${ART.heroStage()}</div>
        <div class="runcard" aria-hidden="true">
          <div class="rc-top"><b>Run #218</b><span class="rc-chip" data-chip>Running</span></div>
          <p class="rc-sub">Upgrade to Pro</p>
          <ol class="rc-steps">${['Sign up','Choose Pro','Pay by card','Pro unlocks'].map((t,i)=>`<li data-s="${i}"><span class="st-ic"></span><span>${t}</span></li>`).join('')}</ol>
          <div class="rc-ev" data-rcev><div class="rc-thumbs"><i></i><i class="bad"></i></div><p>Expected Pro. Found Free after 30s.</p></div>
          <div class="rc-call" data-call><span class="rc-label">Your call</span>
            <div class="rc-btns"><span class="btn compact" data-hold>Hold release</span><span class="btn outline compact">Ship</span></div></div>
          <div class="rc-foot"><span class="track"><i data-prog></i></span><span class="small" data-time>0 of 4</span></div>
        </div>
      </div>
      <p class="rc-note hp-note">Held. Billing is on it.<small>QA lead, 10:40 am</small></p>
    </div>
  </div></section>

  <section class="section tight white"><div class="wrap proof rv">
    <span class="small">Teams testing with TestAIx</span>
    <div class="logos">
      <a href="https://creditlink.com" target="_blank" rel="noopener"><img src="/assets/img/560e3b2ceff5.svg" alt="CreditLink"/></a>
      <a href="https://outflo.io" target="_blank" rel="noopener"><img src="/assets/img/b5031a5d8ca4.webp" alt=""/>OutFlo</a>
      <a href="https://filtrat.io" target="_blank" rel="noopener"><img src="/assets/img/2aa17139abc5.svg" alt=""/>filtrat.io</a>
      <a href="https://kaiaai.ai" target="_blank" rel="noopener"><img src="/assets/img/2520565912c1.svg" alt=""/>KaiaAI</a>
      <a href="https://www.ai-coder.ai" target="_blank" rel="noopener">AI-Coder</a><span>GoBro</span>
      <a href="https://www.formidium.com" target="_blank" rel="noopener">Formidium</a>
      <a href="https://trycoolie.ai" target="_blank" rel="noopener">Coolie</a>
    </div>
    <div style="margin-left:auto">${ms()}</div>
  </div></section>

  ${homeProbe()}

  <section class="section"><div class="wrap">
    <div class="rv head-row"><h1>A testing buddy built for teams that ship every week</h1><p class="sec-a">Four things TestAIx does on every release, so your people don't have to.</p></div>
    <div class="pillars">${[
      ['journey','Walks real journeys','Signup to paid, invite to permissions. TestAIx moves through your app like a customer, in a real browser.'],
      ['adapt','Keeps tests current','When a button moves or a label changes, affected tests are revisited instead of breaking. You approve the change.'],
      ['evidence','Brings evidence','Every run returns screenshots, steps and network clues. Nobody has to trust a summary.'],
      ['decide','Leaves the call to you','TestAIx never ships anything. A named person on your team holds or releases.']
    ].map(([i,h,t])=>`<div class="pillar rv">${di(i)}<p class="h2">${h}</p><p class="long">${t}</p></div>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap grid-5-7">
    <div class="rv">
      <h1>Every check was green. The upgrade still broke.</h1>
      <p class="sec-a" style="margin-top:22px">Unit tests look at each screen on its own. Customers move between them, and that's where the painful bugs hide: payment to access, invite to permissions, signup to a usable workspace.</p>
      <p class="sec" style="margin-top:18px">TestAIx tests the whole path in a real browser with your test accounts. It's the check that sits between your unit tests and your customers.</p>
    </div>
    <div class="rv sketch-card">${ART.gaps()}</div>
  </div></section>

  <section class="section navy"><div class="wrap">
    <div class="grid-7-5"><div class="rv">
      <h1>We build tools for QA teams. We don't build replacements for them.</h1>
      <p class="sec-a" style="margin-top:22px">Testing needs people who ask awkward questions and are willing to say "not yet". TestAIx takes the reruns, the broken selectors and the screenshot collecting, so your people have time for that.</p>
    </div><div class="rv">${ART.handoff()}</div></div>
    <div class="grid2" style="margin-top:56px;align-items:start">
      <div class="rv"><p class="sec-b" style="color:#fff">TestAIx handles</p>
        <ol class="notes" style="border-color:#3B4A63">${['Clicking through the same forty screens before each release','Fixing tests when a button moves or a label changes','Overnight and scheduled reruns','Collecting screenshots and step logs'].map((t,i)=>`<li style="border-color:#3B4A63;padding:16px 0;grid-template-columns:1fr"><p class="sec">${t}</p></li>`).join('')}</ol></div>
      <div class="rv"><p class="sec-b" style="color:#fff">Your team keeps</p>
        <ol class="notes" style="border-color:#3B4A63">${['Deciding which journeys matter this sprint','Spotting the edge case nobody wrote down','Working out if a failure is a real bug','The release call. Always.'].map((t,i)=>`<li style="border-color:#3B4A63;padding:16px 0;grid-template-columns:1fr"><p class="sec">${t}</p></li>`).join('')}</ol></div>
    </div>
    <div class="rv" style="margin-top:56px;display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between">
      <p class="quote" style="color:#fff;max-width:32em">That's why there's no per-seat plan. Adding a tester to your team should never add a line to your bill.</p>
      <a class="btn on-dark" href="/pricing">See how pricing works</a>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="rv" style="max-width:820px"><h1>One release. Everyone can read it.</h1>
    <p class="sec-a" style="margin-top:20px">Engineering runs TestAIx day to day. Everyone else gets answers without asking for a screen share.</p></div>
    <div class="rv" style="margin-top:40px">
      <div class="tabs2" role="tablist" aria-label="Choose a team" data-tabs2>${DEPTS.map((d,i)=>`<button type="button" role="tab" id="t-${d.id}" aria-controls="p-${d.id}" aria-selected="${i==0}" tabindex="${i?-1:0}">${d.tab}</button>`).join('')}</div>
      ${DEPTS.map((d,i)=>`<div class="dept-panel" role="tabpanel" id="p-${d.id}" aria-labelledby="t-${d.id}" ${i?'hidden':''}>
        <div>${di(d.ic,'lg')}<p class="h2">${d.head}</p><p class="sec" style="margin-top:14px">${d.body}</p>${bullets(d.list)}<div style="margin-top:26px">${special(d.ok)}</div></div>
        <div class="sketch-card" data-redraw>${ART[d.art]()}</div></div>`).join('')}
    </div>
  </div></section>

  <section class="section white" id="lifecycle"><div class="wrap">
    <div class="rv head-row"><h1>From merge to release, it keeps watch</h1><p class="sec-a">Five moments in a release. TestAIx does the legwork in the middle three.</p></div>
    <div class="life rv">
      <div class="tabs2" role="tablist" aria-label="Release stages" data-tabs2>${LIFE.map((s,i)=>`<button type="button" role="tab" id="lt-${i}" aria-controls="lp-${i}" aria-selected="${i==0}" tabindex="${i?-1:0}"><span class="lt-n">${i+1}</span>${s.tab}</button>`).join('')}</div>
      ${LIFE.map((s,i)=>`<div class="life-panel" role="tabpanel" id="lp-${i}" aria-labelledby="lt-${i}" ${i?'hidden':''}>
        <div class="life-copy">${di(s.icon,'lg')}<p class="h2">${s.head}</p><p class="sec">${s.body}</p><p class="who-does">${s.who}</p></div>
        <div class="life-shot">${UI[s.ui]()}</div></div>`).join('')}
    </div>
  </div></section>

  <section class="section tight adapt-band"><div class="wrap">
    <div class="rv head-row"><h1 class="h1">Your app changes every sprint. Your tests keep up.</h1><p class="sec-a">A few of the small changes TestAIx handled in one week, so nobody had to rewrite a selector.</p></div>
  </div>
  <div class="marquee" aria-label="Examples of test updates">${[0,1].map(k=>`<div class="mq-track" ${k?'aria-hidden="true"':''}>${MQ.map(([ic,t,s,flag])=>`<div class="mq-card">${di(ic)}<div><b>${t}</b><span>${s}</span></div>${flag?'<em>Sent for review</em>':'<em class="ok">Updated</em>'}</div>`).join('')}</div>`).join('')}</div>
  </section>

  <section class="section white" id="industries"><div class="wrap">
    <div class="rv head-row"><h1>Where a broken journey costs the most</h1><p class="sec-a">Every product has a path where money, trust or safety changes hands. That's where TestAIx starts.</p></div>
    <div class="inds">${IND.map(([ic,h,steps,note])=>`<div class="ind rv">${di(ic)}<p class="h2">${h}</p><div class="path">${steps.map(s=>`<span>${s}</span>`).join('<i aria-hidden="true"></i>')}</div><p class="long">${note}</p></div>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="rv" style="max-width:760px;margin-bottom:40px"><h1>What release day looks like</h1><p class="sec-a" style="margin-top:20px">Pick a journey to see what your team would review. This is an illustrative preview.</p></div>
    <div class="ws rv" data-ws>
      <div class="ws-top">Release 4.12, staging<span class="small">4 journeys, 1 needs review</span></div>
      <div class="ws-body"><div class="ws-list">${WS.map((w,i)=>`<button class="jrow" type="button" data-j="${i}" aria-pressed="${i==1}"><span><b>${w.t}</b><small>${w.s}</small></span><span class="pill ${w.ok?'ok':'bad'}">${w.ok?'Passed':'Needs review'}</span></button>`).join('')}</div>
      <div class="ws-ev" aria-live="polite" data-ev></div></div>
    </div>
  </div></section>

  <section class="section navy story"><div class="wrap">
    <div class="rv head-row"><span class="eyebrow">A release day, told in timestamps</span><h1>Nobody outside the team ever knew.</h1></div>
    <div class="story-grid"><ol class="tl">${STORY.map(([t,ic,h,p,who],i)=>`<li class="rv"><span class="tl-time">${t}</span><span class="tl-dot">${di(ic)}</span><div><p class="h2">${h}</p><p class="sec">${p}</p><span class="tl-who ${who=='TestAIx'?'bot':''}">${who}</span></div></li>`).join('')}</ol><div class="story-art"><div class="sticky-art">${ART.s4()}<p class="small" style="color:#9AA4B6;margin-top:10px">10:31, the screenshot that held the release</p></div></div></div>
    <p class="small rv" style="color:#9AA4B6;margin-top:28px">An illustrative release day based on the kind of failure TestAIx is built to catch.</p>
  </div></section>

  <section class="section white"><div class="wrap grid-7-5">
    <div class="rv sketch-card" style="background:var(--bg)">${ART.price()}</div>
    <div class="rv">
      <span class="offer-kicker"><b>Founding 100</b>Until ${CONFIG.offerEnds}</span>
      <h1>Priced per app and execution. Your whole team is free.</h1>
      <p class="sec-a" style="margin-top:20px">For the next ${CONFIG.founding.total} users: Team is $99 a month (was $299) and Individual is $39 (was $99). The free plan stays free forever. Invite your testers, your developers and the PM who keeps asking if it's safe to ship.</p>
      <div style="margin-top:26px">${special('No per-seat fees on any plan')}</div>
      <div class="actions"><a class="btn" href="/pricing">Claim a Founding 100 spot</a><a class="tcta" href="/qa-cost-calculator">Calculate your cost vs per-seat tools</a></div>
    </div>
  </div></section>

  <section class="section white" id="flows"><div class="wrap">
    <div class="rv head-row"><h1>The flows that make you money</h1><p class="sec-a">One page per flow: what breaks, how TestAIx tests it and what your reviewer sees.</p></div>
    <div class="tools">${FLOWS.map(f=>`<a class="tool rv" href="/flows/${f.k}">${di(f.ic,'lg')}<p class="h2">${f.short}</p><p class="long">${f.breaks[0][0]}.</p><span class="gate">See the flow</span></a>`).join('')}</div>
  </div></section>
  <section class="section tight"><div class="wrap cmp-strip rv">
    <p class="sec-b">Coming from Playwright scripts, a QA contractor or another AI testing tool?</p>
    <div class="actions" style="margin:0">${go('vs/playwright','vs Playwright','btn outline compact')}${go('vs/manual-qa-contractor','vs a QA contractor','btn outline compact')}${go('compare','All comparisons','tcta')}</div>
  </div></section>
  <section class="section" id="free-tools"><div class="wrap">
    <div class="rv head-row"><h1>Free tools from Croaky. No sales call.</h1><p class="sec-a">Find your riskiest journey in three minutes, or let Croaky walk it for real on your staging app.</p></div>
    ${toolsGrid()}
  </div></section>
  ${croakyBlock('home')}
  <section class="section"><div class="wrap">${capture({list:'the-croak'})}</div></section>

  <section class="section white"><div class="wrap grid-5-7">
    <div class="rv">
      <h1>Run it our way, or inside your Azure.</h1>
      <p class="sec-a" style="margin-top:20px">Both options are published on Microsoft Azure Marketplace.</p>
      <div style="margin-top:30px" class="toggle" role="group" aria-label="Deployment model" data-toggle>
        <button type="button" data-m="saas" aria-pressed="true">Hosted SaaS</button><button type="button" data-m="azure" aria-pressed="false">Your Azure</button>
      </div>
      <p class="sec" style="margin-top:22px" data-mtext></p>
      <div class="actions" data-mlink></div>
    </div>
    <div class="rv sketch-card" data-mart></div>
  </div></section>

  <section class="section white"><div class="wrap">
    <div class="rv head-row"><h1>Where TestAIx fits today, and what's next</h1><p class="sec-a">We'd rather tell you now than in week three of a pilot.</p></div>
    <div class="fits rv">
      <div class="fit-col"><p class="fit-h"><span class="dotg"></span>Works today</p>${[['browser','Any browser-based web app you\'re authorized to test'],['cloud','Hosted SaaS or your own Azure subscription'],['people','Your whole team, with no seat licenses'],['calendar','On-demand and scheduled runs']].map(([i,t])=>`<div class="fit">${di(i)}<span>${t}</span></div>`).join('')}</div>
      <div class="fit-col"><p class="fit-h"><span class="doto"></span>On the roadmap</p>${[['mobile','Native iOS and Android apps'],['branch','CI/CD and Git triggers'],['report','Jira and ticket sync'],['chat','Slack and Teams alerts']].map(([i,t])=>`<div class="fit soon">${di(i)}<span>${t}</span></div>`).join('')}</div>
      <div class="fit-col never"><p class="fit-h"><span class="dotr"></span>Not planned, ever</p><div class="fit">${di('people')}<span>Replacing your QA team</span></div><p class="long" style="margin-top:14px">TestAIx is a tool for testers. People own the release decision. That's the whole point of SentrAIx.</p></div>
    </div>
  </div></section>

  <section class="section navy" id="sentraix"><div class="wrap">
    <div class="grid2" style="align-items:end">
      <div class="rv"><span class="eyebrow">The company behind TestAIx</span><h1>SentrAIx. AI that keeps watch, people who make the call.</h1></div>
      <div class="rv"><p class="sec-a">We build AI products around one rule: the software does the watchful, repetitive work, and accountable people make the decisions. TestAIx is the first product built on that rule. It won't be the last.</p></div>
    </div>
    <div class="family2 rv">
      <div class="fam-parent"><span class="fam-logo"><img src="/assets/img/54d9d28a0f85.svg" alt="SentrAIx"/></span><span>Parent company, Aurora, Illinois</span></div>
      <div class="fam-lines" aria-hidden="true"><i></i><i></i></div>
      <div class="fam-kids">
        <a class="fam-kid" href="/testaix"><span class="fam-logo"><img src="/assets/img/1b0daaa37c39.svg" alt="TestAIx"/></span><b>AI testing for web apps</b><span class="fam-live">Live on Azure Marketplace</span></a>
        <a class="fam-kid next" href="/contact?interest=Partnership"><span class="fam-q">Product two</span><b>In the workshop</b><span class="small" style="color:#9AA4B6">Tell us what you'd want watched next</span></a>
      </div>
    </div>
    <div class="principles">${[
      ['Keep watch, never take over','Our products observe, run and report. They don\'t make the final decision.'],
      ['Show the evidence','Every claim comes with what was actually seen, so nobody has to trust a summary.'],
      ['Price for teams, not heads','No seat licenses. Tools that help people shouldn\'t charge more for each person they help.'],
      ['Say what it can\'t do yet','Limits go on the website, not in week three of a pilot.']
    ].map(([h,t])=>`<div class="rv"><p class="h2" style="color:#fff">${h}</p><p class="sec" style="margin-top:8px">${t}</p></div>`).join('')}</div>
  </div></section>
  ${vsHomeSection()}
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Questions before you start</h1></div><div class="faq rv">${HOME_FAQ.map(([q,a])=>`<details><summary>${q}</summary><p class="sec">${a}</p></details>`).join('')}</div></div></section>
  ${ctaBand('Release like someone checked. Because someone did.')}`;
}
const MODEL = {
  saas:{t:'We run TestAIx for you. Connect your staging app and start testing the same day.', l:ext(LINKS.saas,'Get TestAIx SaaS on Marketplace'), a:'saas'},
  azure:{t:'TestAIx runs as a managed application in your own Azure subscription, next to the systems it tests. Plan for access, infrastructure and who operates it.', l:ext(LINKS.managed,'Deploy in your Azure'), a:'azure'}
};

/* ---------- TESTAIX ---------- */
function productPage() {
  return pageHero({crumb:'TestAIx', lockup:true, title:'Your testing buddy, for every release.', lead:'One product that learns how your web app works, runs the journeys your customers depend on and brings back evidence your team can read in minutes.', art:`<div class="sketch-card">${ART.hero()}</div>`}) + `
  <section class="section white" id="overview"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>Test the outcome a customer cares about.</h1><p class="sec-a" style="margin-top:20px">A login page that loads is a start. A customer who signs up, pays and gets what they paid for is the thing worth checking.</p></div>
    <div>${notes([
      ['It finds the real workflows','TestAIx explores navigation, roles and multi-step journeys, then shows you the map so you can agree on what matters.'],
      ['It writes the test cases','Test cases are grounded in how your app actually behaves. Generation is unlimited on every plan.'],
      ['It runs them in a real browser','End to end, including declined cards, missing data and blocked roles.'],
      ['It shows its work','Screenshots, step logs and diagnostics for every run, so a failure arrives with context.']])}</div>
  </div></section>
  <section class="section" id="how-it-works"><div class="wrap">
    <div class="rv" style="max-width:760px;margin-bottom:40px"><h1>How it works</h1><p class="sec-a" style="margin-top:20px">Four steps. Your team owns the first one and the last one.</p></div>${carousel()}
  </div></section>
  <section class="section white" id="capabilities"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>What it does well today</h1><p class="sec-a" style="margin-top:20px">Built for web applications, with the controls a QA lead would ask for.</p><div style="margin-top:28px">${special('No per-seat pricing on any plan.')}</div></div>
    <div>${notes([
      ['Adaptive maintenance','When a button moves or a label changes, TestAIx revisits the affected tests instead of failing on a stale selector. Your team reviews what changed.'],
      ['Scheduled and on-demand runs','Run before a release or on a daily schedule on paid plans. Scale adds a priority queue.'],
      ['Governance boundaries','Environments, test identities and blocked actions are set before execution and respected during it.'],
      ['SaaS or your Azure','Hosted by us, or deployed as a managed application in your subscription.']])}
    <p class="long rv" style="margin-top:24px">Web applications today. Native mobile and integrations with CI/CD, version control, project management and chat tools are on the roadmap.</p></div>
  </div></section>
  ${ctaBand()}`;
}

/* ---------- GOVERNED AUTONOMY ---------- */
function governancePage() {
  return pageHero({crumb:'Governed autonomy', title:'The AI runs the tests. Your team makes the call.', lead:'You set the boundaries before anything runs. TestAIx works inside them, and when it reaches an edge, it asks a person instead of guessing.', art:`<div class="sketch-card">${ART.sec()}</div>`}) + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>Three rules we built it around</h1></div>
    <div>${notes([
      ['Scope comes before execution','Agree on the environment, test logins, data and allowed actions first. Irreversible operations stay blocked unless you say otherwise.'],
      ['Evidence comes before confidence','A confident explanation is not proof. You see what ran, what it observed and what it skipped.'],
      ['People come before permission','A named person on your team owns approvals and the release decision. TestAIx never ships anything.']])}</div>
  </div></section>
  <section class="section"><div class="wrap grid-7-5">
    <div class="rv sketch-card">${ART.s4()}</div>
    <div class="rv"><h1>When something looks off, it asks.</h1><p class="sec-a" style="margin-top:20px">Uncertain results are flagged for review, with the screenshots and steps attached. Nobody has to take the AI's word for anything.</p></div>
  </div></section>
  <section class="section white" id="starter-kit"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><span class="eyebrow">Free starter kit</span><h1>Governed autonomy, as a file you can copy</h1><p class="sec-a" style="margin-top:18px">Templates for environments, test identities and blocked actions, like "no workspace deletion" and "test cards only". Open source on GitHub from ${CONFIG.starterKitOpens}.</p>
      <div class="actions">${CONFIG.handles.github.url?ext(CONFIG.handles.github.url,'Get it on GitHub','btn'):`<a class="btn" href="/governed-autonomy?section=kit-notify">Tell me when it's live</a>`}</div></div>
    <div class="rv"><pre class="code"><code>${KIT_YAML.replace(/</g,'&lt;')}</code></pre><p class="small" style="margin-top:8px">Preview. Field names may change before release.</p></div>
  </div></section>
  <section class="section" id="kit-notify"><div class="wrap">${capture({list:'starter-kit', title:'Get the starter kit when it ships', text:'We\'ll email you the GitHub link, plus The Croak once a week.', button:'Notify me'})}</div></section>
  ${ctaBand()}`;
}

/* ---------- AZURE ---------- */
function azurePage() {
  return pageHero({crumb:'Azure deployment', title:'Run it our way, or inside your Azure.', lead:'Hosted SaaS gets you started fastest. The Azure Managed Application puts TestAIx in your own subscription when infrastructure control matters.', art:`<div class="sketch-card">${ART.azure()}</div>`}) + `
  <section class="section white"><div class="wrap grid2" style="align-items:start">
    <div class="rv card" style="background:var(--bg)">${ART.saas()}<p class="h2" style="margin-top:18px">Hosted SaaS</p><p class="sec" style="margin-top:8px">We run the infrastructure. You bring the app and the test scope.</p><div class="actions" style="margin-top:22px">${ext(LINKS.saas,'View on Marketplace')}</div></div>
    <div class="rv card" style="background:var(--bg)">${ART.azure()}<p class="h2" style="margin-top:18px">Azure Managed Application</p><p class="sec" style="margin-top:8px">TestAIx in your tenant, with more control over network, identity and data.</p><div class="actions" style="margin-top:22px">${ext(LINKS.managed,'View on Marketplace')}</div></div>
  </div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>Agree on these first</h1><p class="sec-a" style="margin-top:20px">A short conversation up front saves weeks later.</p><div style="margin-top:28px">${ms()}</div></div>
    <div>${notes([['Access','Identity, network and application access for the test environment.'],['Data','Which test data is used and where evidence is stored.'],['Operations','Who owns configuration and monitoring.'],['Cost','Plan, infrastructure and usage costs for your model.']])}</div>
  </div></section>
  ${ctaBand()}`;
}

/* ---------- USE CASES / SOLUTIONS ---------- */
function useCasesPage() {
  return pageHero({crumb:'Use cases', title:'Made for the people who sign off on releases.', lead:'Engineering, QA and product look at a release from different angles. TestAIx gives them the same evidence to look at.', art:`<div class="sketch-card">${ART.team()}</div>`}) + `
  <section class="section white"><div class="wrap">
    <div class="grid2" style="align-items:start">${[
      ['Engineering leaders','Keep changes, critical journeys and release review connected while your team ships quickly.','/solutions/engineering','For engineering leaders'],
      ['QA and test leaders','Hand the repetitive runs to TestAIx and give testers time for the questions that need a person.','/solutions/qa','For QA leaders'],
      ['B2B SaaS teams','Test the journeys customers pay for: onboarding, subscriptions, tenants and permissions.','/solutions/b2b-saas','For B2B SaaS'],
      ['Founders of AI-built apps','Shipped with Lovable, Bolt, Cursor or Replit? Check signup, payment and permissions before your first paying user.','/solutions/ai-builders','For AI-built apps'],
      ['Everyone else in the room','Product, support, security and leadership can all open the same run and see what happened.','/','See the team view']
    ].map(([h,p,href,l])=>`<div class="rv" style="border-top:1px solid var(--border);padding-top:26px"><p class="h2">${h}</p><p class="sec" style="margin-top:10px">${p}</p><div style="margin-top:16px"><a class="tcta" href="${href}">${l}</a></div></div>`).join('')}</div>
  </div></section>
  ${ctaBand('Bring one real workflow. We\'ll show you where testing helps.','A thirty-minute call is usually enough to tell whether TestAIx fits.', `<a class="btn" href="/contact">Start a conversation</a>`)}`;
}
const PILOT = [['Pick one journey','Something that matters, such as signup to paid.'],['Agree what good looks like','And what is off limits during the pilot.'],['Time it','Note setup, run and investigation time.'],['Review it together','Look at results and limitations, then decide.']];
function solution({crumb,title,lead,art,head,items,note=''}) {
  return pageHero({crumb:`<a href="/use-cases">Use cases</a> / ${crumb}`, title, lead, art:`<div class="sketch-card">${ART[art]()}</div>`}) + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>${head}</h1>${note?`<div style="margin-top:28px">${special(note)}</div>`:''}</div><div>${notes(items)}</div></div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Run a pilot that proves something</h1><p class="sec-a" style="margin-top:20px">One workflow, a clear baseline and an honest review.</p></div><div>${notes(PILOT)}</div></div></section>
  ${ctaBand('Bring one real workflow. We\'ll show you where testing helps.','We\'ll tell you honestly if TestAIx isn\'t the right tool yet.', `<a class="btn" href="/contact">Start a conversation</a><a class="btn outline" href="/start">Start testing free</a>`)}`;
}
const SOL = {
  engineering:()=>solution({crumb:'Engineering leaders', title:'Ship the change. Know what it touched.', lead:'Keep testing tied to delivery as the app evolves, so release meetings start from evidence.', art:'eng', head:'A clearer release conversation, without a bigger pile of test results',
    items:[['Map the journeys that carry revenue','Start with activation, access, billing and retention.'],['Spend less time repairing brittle tests','Changed workflows get revisited instead of breaking the suite.'],['Put untested paths on the table','Passes, failures and skipped paths in the same discussion.']]}),
  qa:()=>solution({crumb:'QA and test leaders', title:'Your judgment, with more hours to use it.', lead:'TestAIx takes the reruns and selector repairs. Your testers get time back for exploratory work, which people do far better than software.', art:'qa', head:'Good testing still runs on curiosity', note:'No per-seat pricing. Growing the team never changes the plan price.',
    items:[['Explore beyond the happy path','Missing data, odd sequences, a different role.'],['Investigate rather than count','Use the run evidence to dig into failures.'],['Explain findings in customer terms','Which journey breaks, and what it costs the business.']]}),
  b2b:()=>solution({crumb:'B2B SaaS', title:'Protect the journeys customers pay for.', lead:'Onboarding, billing, entitlements and permissions. The bugs that cost you customers usually hide in the handoffs between them.', art:'gaps', head:'In SaaS, the risk lives between screens',
    items:[['Activation that completes','A signup should end in a usable workspace in the expected state.'],['Billing that grants the right access','Payment, subscription status and product access should agree.'],['Permissions that hold','Role and organization boundaries tested within an agreed scope.']]})
};

/* ---------- PRICING ---------- */

function pricingPage() {
  return `
<section class="offer-hero"><div class="wrap offer-grid">
  <div class="rv">
    <span class="offer-kicker"><b>Founding 100</b>Until ${CONFIG.offerEnds}</span>
    <h1>Captain Croak ate our prices.</h1>
    <p class="sec-a">For the next 100 users, Team drops from $299 to $99 a month and Individual from $99 to $39. The free plan stays free forever. Still no per-seat fees.</p>
    <div class="actions"><a class="btn" href="/start">Start free forever</a><a class="btn outline" href="/pricing?section=plans">Claim a Founding 100 spot</a></div>
    <div class="offer-meta"><p class="special"><span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span>Only for the next 100 users</span></p><span class="chip-date"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>Ends ${CONFIG.offerEnds}</span></div>
  </div>
  <div class="rv">
    <div class="stage-c" data-croak-stage>
      <svg viewBox="0 0 520 440" role="img" aria-label="Captain Croak, the TestAIx frog, licks two price tags. Team drops from $299 to $99 a month and Individual from $99 to $39. Croaky says: Prices eaten. Now come test me out.">
        <g class="tagA">
          <path class="str" d="M130 0 V70"/>
          <path class="tagbox" d="M58 82 Q58 70 70 70 H190 Q202 70 202 82 V206 Q202 218 190 218 H70 Q58 218 58 206 Z"/>
          <circle cx="130" cy="84" r="5" fill="none" stroke="#C9CFDA" stroke-width="2"/>
          <text class="plan" x="130" y="112" text-anchor="middle">Team</text>
          <text class="old oldA" x="130" y="152" text-anchor="middle">$299</text>
          <path class="slash slashA" pathLength="100" d="M86 146 Q130 128 176 132"/>
          <text class="new newA" x="122" y="200" text-anchor="middle">$99</text>
          <text class="per perA" x="166" y="199">/mo</text>
        </g>
        <g class="tagB">
          <path class="str" d="M390 0 V70"/>
          <path class="tagbox" d="M318 82 Q318 70 330 70 H450 Q462 70 462 82 V206 Q462 218 450 218 H330 Q318 218 318 206 Z"/>
          <circle cx="390" cy="84" r="5" fill="none" stroke="#C9CFDA" stroke-width="2"/>
          <text class="plan" x="390" y="112" text-anchor="middle">Individual</text>
          <text class="old oldB" x="390" y="152" text-anchor="middle">$99</text>
          <path class="slash slashB" pathLength="100" d="M354 146 Q390 128 428 132"/>
          <text class="new newB" x="382" y="200" text-anchor="middle">$39</text>
          <text class="per perB" x="420" y="199">/mo</text>
        </g>
        <path class="tongue tongueA" pathLength="100" d="M258 330 Q190 270 140 146"/>
        <path class="tongue tongueB" pathLength="100" d="M262 330 Q330 270 382 146"/>
        <defs><radialGradient id="spot" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#F3EFE5" stop-opacity=".22"/><stop offset="1" stop-color="#F3EFE5" stop-opacity="0"/></radialGradient></defs><ellipse cx="260" cy="350" rx="170" ry="120" fill="url(#spot)"/><ellipse cx="260" cy="430" rx="120" ry="10" fill="rgba(0,0,0,.28)"/>
        <g class="croak"><image href="${CROAKY}" x="135" y="262" width="250" height="176.6"/></g>
        <g class="bubble">
          <path d="M346 232 Q346 222 356 222 H508 Q518 222 518 232 V288 Q518 298 508 298 H392 L376 316 L380 298 H356 Q346 298 346 288 Z"/>
          <text x="360" y="254" font-size="20">Prices: eaten.</text>
          <text x="360" y="282" font-size="20">Come test me out.</text>
        </g>
      </svg>
      <div class="stage-foot"><span>Captain Croak, the bug-eating frog inside TestAIx</span><button class="replay" type="button" data-replay>Do it again</button></div>
    </div>
  </div>
</div></section>

<section class="section tight" id="plans" style="padding-top:0"><div class="wrap">
  <div class="spots rv" data-spots><div class="big"><span data-spots-left>100</span> left</div><div><p class="sec" data-spots-text style="margin-bottom:10px">Founding 100 spots claimed</p><div class="bar"><i data-spots-bar></i></div></div><a class="btn compact" href="/start">Claim a spot</a></div>
  <div class="lplans">
    <article class="lplan rv">
      <span class="ribbon2 free">Free forever</span>
      <h3>Free</h3><p class="who">Run 50 real test cases on your app. No card, no time limit.</p>
      <div class="pricebox"><span class="now">$0</span><small>Free forever</small></div>
      <p class="special"><span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span>No per-seat fees</span></p>
      <a class="btn outline" href="/start">Create free account</a>
      <ul><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>2 applications</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>15 pages explored a month</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>500 execution credits a month (50 test cases)</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Extra credits: upgrade to Individual</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>5 execution runs</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Limited AI test case generation</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Community support</span></li></ul>
    </article>
    <article class="lplan rv">
      <span class="ribbon2 sale">Launch price</span>
      <h3>Individual</h3><p class="who">For one engineer or tester getting started.</p>
      <div class="pricebox"><span class="was">$99<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M2 30 Q50 6 98 12"/></svg></span><span class="now">$39</span><small>USD a month <span class="save">Save $60 a month</span></small></div>
      <p class="special"><span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span>No per-seat fees</span></p>
      <a class="btn outline" href="/start?plan=Individual">Get Individual at $39</a>
      <ul><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>3 projects</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>100 pages explored a month</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>500 execution credits a month (50 test cases)</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Daily scheduled runs</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Unlimited AI test case generation</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Regular support</span></li></ul>
    </article>
    <article class="lplan rec rv">
      <span class="ribbon2">Most teams start here</span>
      <h3>Team</h3><p class="who">For product and QA teams reviewing releases together.</p>
      <div class="pricebox"><span class="was">$299<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M2 30 Q50 6 98 12"/></svg></span><span class="now">$99</span><small>USD a month <span class="save">Save $200 a month</span></small></div>
      <p class="special"><span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span>No per-seat fees</span></p>
      <a class="btn" href="/start?plan=Team">Get Team at $99</a>
      <ul><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>10 projects</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>300 pages explored a month</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>1,000 execution credits (100 test cases)</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Extra credits at $25 per 1,000</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Unlimited executions</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Unlimited AI test case generation</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Priority support</span></li></ul>
    </article>
    <article class="lplan rv">
      <span class="ribbon2" style="background:var(--secondary)">Custom</span>
      <h3>Enterprise</h3><p class="who">For larger apps, stricter reviews or your own Azure.</p>
      <div class="pricebox"><span class="now" style="font-size:40px">Custom</span><small>Priced on your requirements</small></div>
      <p class="special"><span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span>No per-seat fees</span></p>
      <a class="btn secondary" href="/contact?interest=Pricing&plan=Enterprise">Talk to sales</a>
      <ul><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Unlimited projects</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Pages and credits sized to your requirements</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Unlimited executions and a priority queue</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Hosted SaaS or an Azure Managed Application in your subscription</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Help with your security review</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Priority support and dedicated onboarding</span></li></ul>
    </article>
  </div>
  <div class="credit-note rv"><img src="${CROAKY}" alt=""/><p><b style="color:var(--text)">Croaky's fine print.</b> Credits are how we count the work the AI does when it runs your tests. One test run uses 10 credits, so 1,000 credits cover 100 test cases. Launch prices apply to the next 100 users who sign up before January 2027. Prices in USD per month; confirm taxes and any Azure deployment costs before purchase.</p></div>
</div></section>

<section class="section navy"><div class="wrap grid2">
  <div class="rv"><h1>Why there's still no per-seat plan</h1></div>
  <div class="rv"><p class="sec-a">TestAIx exists to give QA teams better tools. Charging per tester would turn every new hire into a budget debate and push people to share logins or skip the release review.</p><p class="sec" style="margin-top:18px">So even at launch prices, the price follows usage. Testers, developers, product managers and support leads all look at the same evidence.</p></div>
</div></section>

<section class="section white"><div class="wrap">
  <div class="rv" style="max-width:760px;margin-bottom:36px"><h1>Every limit, in plain view</h1><p class="sec-a" style="margin-top:20px">Launch prices shown. Ten execution credits run one test case.</p></div>
  <div class="table-wrap rv" role="region" aria-label="Plan comparison" tabindex="0"><table>
    <thead><tr><th scope="col">Included</th><th scope="col">Free</th><th scope="col">Individual</th><th scope="col">Team</th><th scope="col">Enterprise</th></tr></thead><tbody>
    <tr><th scope="row">Monthly price</th><td>$0, forever</td><td>$39 (was $99)</td><td>$99 (was $299)</td><td>Custom</td></tr>
    <tr><th scope="row">Seats</th><td>No per-seat fees</td><td>No per-seat fees</td><td>No per-seat fees</td><td>No per-seat fees</td></tr>
    <tr><th scope="row">Applications or projects</th><td>2 applications</td><td>3 projects</td><td>10 projects</td><td>Unlimited</td></tr>
    <tr><th scope="row">Pages explored a month</th><td>15</td><td>100</td><td>300</td><td>Set to your needs</td></tr>
    <tr><th scope="row">Execution credits a month</th><td>500</td><td>500</td><td>1,000</td><td>Set to your needs</td></tr>
    <tr><th scope="row">Equivalent test cases</th><td>50</td><td>50</td><td>100</td><td>Set to your needs</td></tr>
    <tr><th scope="row">Execution runs</th><td>5 runs</td><td>Daily scheduled runs</td><td>Unlimited</td><td>Unlimited, priority queue</td></tr>
    <tr><th scope="row">Extra 1,000 credits</th><td>Upgrade to Individual</td><td class="na">Talk to us</td><td>$25</td><td>Custom rate</td></tr>
    <tr><th scope="row">AI test case generation</th><td>Limited</td><td>Unlimited</td><td>Unlimited</td><td>Unlimited</td></tr>
    <tr><th scope="row">Deployment</th><td>Hosted SaaS</td><td>Hosted SaaS</td><td>Hosted SaaS</td><td>Hosted SaaS or your Azure</td></tr>
    <tr><th scope="row">Support</th><td>Community</td><td>Regular</td><td>Priority</td><td>Priority, dedicated onboarding</td></tr>
    </tbody></table></div>
</div></section>

<section class="section"><div class="wrap grid-5-7" style="align-items:start">
  <div class="rv"><h1>Launch pricing questions</h1></div>
  <div class="faq rv">
    <details open><summary>How long does launch pricing last?</summary><p class="sec">Until ${CONFIG.offerEnds}, and only for the next 100 users who sign up. When either runs out, the launch prices come off this page.</p></details>
    <details><summary>Is the free plan really free forever?</summary><p class="sec">Yes. Two applications, 15 pages explored, 500 execution credits (50 test cases) and 5 execution runs, with no card and no end date. Need more credits? Upgrade to Individual.</p></details>
    <details><summary>What happened to the Scale plan?</summary><p class="sec">It's now Enterprise. Larger teams get unlimited projects and allowances set to their needs, priced after a short conversation with sales.</p></details>
    <details><summary>Do you charge per seat?</summary><p class="sec">No. There are no seat licenses on any plan, including launch pricing. Adding testers, developers or product managers doesn't change the price.</p></details>
    <details><summary>Does unlimited generation mean unlimited execution?</summary><p class="sec">No. Writing test cases is unlimited on paid plans and limited on Free. Running them uses execution credits from your allowance.</p></details>
    <details><summary>What do Founding 100 members get besides the price?</summary><p class="sec">An invite to The Pond, our private community: monthly roadmap votes, office hours with Anurag every second Thursday and early access to new features.</p></details>
    <details><summary>Who is Captain Croak?</summary><p class="sec">The bug-eating frog inside TestAIx. He walks your app's journeys, catches what breaks and shows your team the evidence. You decide what ships. <a class="tcta sm" href="/croaky">Meet Croaky</a></p></details>
  </div>
</div></section>

<section class="section navy"><div class="wrap croak-cta">
  <img src="${CROAKY}" alt="Captain Croak"/>
  <div class="rv">
    <span class="hand-quote">"I eat bugs for a living. Bring me yours."</span>
    <p class="sec-a" style="margin-top:22px;max-width:30em">Start on the free plan today, or lock in launch pricing while it lasts. 100 users, until January 2027.</p>
    <div class="actions"><a class="btn on-dark" href="/start">Test Croaky out free</a><a class="btn ghost-dark" href="/contact?interest=Pricing&plan=Enterprise">Talk to sales</a></div>
  </div>
</div></section>
`;
}

/* ---------- FAQ ---------- */
const FAQ = [{c:'Product',q:'What is AppAIx?',a:'AppAIx is the second SentrAIx product: an AI app builder for internal tools. Describe the app, an agent plans it with you, writes the code and hosts it with SSO, roles and approvals. It is open to existing SentrAIx customers first; new customers can talk to sales or the founder.'},
  {c:'Product', q:'What is Probe?', a:'Probe is the exploratory testing feature in TestAIx. It tries odd inputs, repeated actions and half-finished flows, checks what the app shows afterwards, retries each issue to filter out false alarms and reports what it found with steps, a severity and evidence. Your team decides what is a bug. See /probe.'},
  {c:'Product', q:'Does TestAIx replace our QA team?', a:'No, and it isn\'t meant to. Your testers bring context, skepticism and the release call. TestAIx takes on the repetitive runs, test upkeep and evidence capture so they have more time for that work.'},
  {c:'Pricing', q:'Do you charge per seat?', a:'No. There are no seat licenses on any plan. You pay for applications or projects, pages explored and execution credits, so adding testers, developers or product managers doesn\'t change the price.'},
  {c:'Product', q:'What is TestAIx?', a:'The first product from SentrAIx. It explores your web application, drafts and runs test cases across real user journeys and shows your team the evidence before a release.'},
  {c:'Product', q:'Which applications can we test?', a:'Browser-based web applications that you are authorized to test. We review authentication, environment access and constraints with you before onboarding.'},
  {c:'Product', q:'What happens when a test fails?', a:'You get the steps, screenshots and diagnostics for that run. Your team investigates the behavior against the intended outcome and decides what it means.'},
  {c:'Product', q:'Does a failed test always mean a bug?', a:'No. The cause could be the application, the environment, the test data or the test itself. Look at the evidence before assigning blame.'},
  {c:'Product', q:'Does a passing test mean a release is safe?', a:'A pass describes one execution. Review the scope, skipped paths and remaining risk before you decide.'},
  {c:'Product', q:'What does adaptive maintenance mean?', a:'When the app changes, TestAIx can revisit affected tests instead of failing on a stale selector. Your team reviews those changes.'},
  {c:'Product', q:'Can we test code written by AI assistants?', a:'Yes. TestAIx checks the running application, whoever wrote the code. Keep code review and unit tests alongside it.'},
  {c:'Product', q:'Are mobile apps and CI/CD integrations available?', a:'Not yet. Native mobile testing and integrations with CI/CD, version control, project management and chat tools are on the roadmap.'},
  {c:'Security', q:'Is our data used to train AI models?', a:'No. SentrAIx\'s published security policy states that customer data is not used for model training.'},
  {c:'Security', q:'Is SentrAIx SOC 2 certified?', a:'Not yet. SOC 2 Type 2 preparation is in progress. CSA STAR Level 1 is a self-assessment and is not a SOC 2 certification.'},
  {c:'Security', q:'Should we use production data?', a:'Prefer authorized, representative test data. Agree sensitivity, permissions and retention before any evaluation.'},
  {c:'Security', q:'Can we request security documentation?', a:'Yes. Bring your requirements and we\'ll walk through what\'s available and where the gaps are.'},
  {c:'Fit', q:'Can we choose where it runs?', a:'Yes. Use hosted SaaS, or deploy TestAIx as an Azure Managed Application in your own subscription.'},
  {c:'Fit', q:'Can we start with a single workflow?', a:'Yes, and we recommend it. A narrow evaluation tells you whether TestAIx is useful before you expand.'},
  {c:'Fit', q:'What should we bring to a first call?', a:'Your application type, the journeys that worry you, your current testing bottleneck, a deployment preference and rough usage.'},
  {c:'Getting started', q:'How do we get access?', a:'Read the responsible use notice, confirm you\'re authorized to test the systems you\'ll submit, then continue to the TestAIx app.'},
  {c:'Pricing', q:'Can I start free?', a:'Yes, and it stays free forever. The free plan includes 2 applications, 15 pages explored a month, 500 execution credits (50 test cases), 5 execution runs, limited AI test case generation and community support.'},
  {c:'Pricing', q:'Does unlimited generation mean unlimited execution?', a:'No. Writing test cases is unlimited on paid plans and limited on Free. Running them always uses execution credits from your allowance.'},
  {c:'Pricing', q:'What does "unlimited executions" mean?', a:'Team and Enterprise don\'t cap the number of runs. Included credits and extra-credit rates still apply, and Enterprise adds a priority queue.'},
  {c:'Pricing', q:'What is the Founding 100 offer?', a:'For the next 100 users, until '+CONFIG.offerEnds+': Individual is $39 a month (was $99) and Team is $99 a month (was $299). Enterprise is priced on your requirements. Founding users also get an invite to The Pond.'},
  {c:'Pricing', q:'What happened to the Scale plan?', a:'It became Enterprise: unlimited projects and allowances sized to your needs, priced after a short call with sales.'},
  {c:'Product', q:'Who is Croaky?', a:'Captain Croak is the bug-eating frog inside TestAIx. He walks your journeys, eats the bugs and shows your team the evidence. He never ships anything, and he is on the QA team\'s side. Meet him at /croaky.'},
  {c:'Pricing', q:'Can Individual buy extra credits?', a:'An extra-credit rate hasn\'t been set for Individual. If you expect more than 500 credits a month, talk to us first.'},
  {c:'Pricing', q:'Do prices include Azure infrastructure?', a:'Confirm infrastructure, deployment responsibilities and any separate Azure costs with us for your chosen model.'}
];
const faqItem = f => `<details data-cat="${f.c}"><summary>${f.q}</summary><p class="sec">${f.a}</p></details>`;
function qnaPage() {
  const cats=['All','Product','Pricing','Fit','Security','Getting started'];
  return pageHero({crumb:'QnA', title:'Questions teams actually ask us.', lead:'Fit, pricing, security and getting started. Search below, or bring your question to a call.', art:`<div class="sketch-card">${ART.chat()}</div>`}) + `
  <section class="section white"><div class="wrap" style="max-width:920px">
    <div class="faq-tools">
      <div class="fld"><label for="faq-q">Search questions</label><input id="faq-q" type="search" placeholder="Try: seats, Azure, evidence"/></div>
      <div class="tabs" role="group" aria-label="Filter by topic">${cats.map((c,i)=>`<button class="tab" type="button" data-cat="${c}" aria-pressed="${i==0}">${c}</button>`).join('')}</div>
    </div>
    <div class="faq" data-faq>${FAQ.map(faqItem).join('')}</div>
    <p class="sec" id="faq-empty" hidden style="margin-top:22px">No matching questions. Try another word, or <a class="tcta" href="/contact">ask us directly</a>.</p>
  </div></section>${ctaBand()}`;
}

/* ---------- SECURITY ---------- */
function securityPage() {
  return pageHero({crumb:'Security', title:'Security answers, before you have to ask.', lead:'Where TestAIx stands today, including what\'s still in progress. Bring your review and we\'ll go through it with you.', art:`<div class="sketch-card">${ART.sec()}</div>`}) + `
  <section class="section white"><div class="wrap">
    <div class="honest rv">
      <div><span class="state">Self-assessment</span><h3>CSA STAR Level 1</h3><p class="long">Published self-assessment. Not an independent certification.</p></div>
      <div><span class="state">In progress</span><h3>SOC 2 Type 2 preparation</h3><p class="long">Underway. Ask us for the current status.</p></div>
      <div><span class="state">Hosting</span><h3>Microsoft Azure, US East</h3><p class="long">Or your own Azure subscription as a managed application.</p></div>
    </div>
    <div class="rv" style="margin-top:40px;display:grid;gap:14px">${special('TLS 1.2 or higher for traffic to and from the service')}${special('Logical tenant isolation and least-privilege access')}${special('Customer data is not used to train AI models')}</div>
  </div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>Bring these to your review</h1><p class="sec-a" style="margin-top:20px">We'd rather answer hard questions early.</p><div class="actions">${ext(LINKS.security,'Read the published security statement')}</div></div>
    <div>${notes([['Access and credentials','How test logins are stored and used.'],['Data','Retention and which test data is allowed.'],['Infrastructure','Who owns deployment and operations.'],['Incidents','Reporting and vulnerability disclosure.'],['Paperwork','The contractual and security documents you need.']])}</div>
  </div></section>
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Common questions</h1></div><div class="faq rv">${FAQ.filter(f=>f.c=='Security').map(faqItem).join('')}<details><summary>Does framework alignment mean certification?</summary><p class="sec">No. Self-assessments and framework mappings are different from independent certifications. Ask for the evidence your requirements call for.</p></details></div></div></section>
  ${ctaBand('Let\'s go through your requirements.','Bring your questionnaire. We\'ll tell you what we have and what we don\'t have yet.', `<a class="btn" href="/contact?interest=Security%20review">Start a security conversation</a>`)}`;
}

/* ---------- COMPANY ---------- */
function companyPage() {
  return companyHero() + croakyBlock('company') + companyRest();
}
function companyHero() {
  return pageHero({crumb:'About SentrAIx', title:'AI that keeps watch. People who make the call.', lead:'SentrAIx builds AI products for the watchful, repetitive work that wears teams down, and leaves every decision with the people accountable for it. TestAIx is the first.', art:`<div class="sketch-card">${ART.pin()}</div>`});
}
function companyRest() {
  return `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>Why the name</h1></div>
    <div class="rv"><p class="sec-a">A sentry keeps watch so everyone else can get on with their work. A sentry doesn't run the place. That's the job we want our AI to do.</p><p class="sec" style="margin-top:18px">SentrAIx was founded in 2025 in Aurora, Illinois. TestAIx applies the idea to software releases: it keeps watch over the journeys your customers depend on, and your team decides what ships. More products will follow, built the same way.</p></div>
  </div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>How we work</h1></div>
    <div>${notes([['Curious by design','We ask useful questions and challenge our own assumptions, the way good testers do.'],['Honest about evidence','A conclusion should match what was observed. We say what we don\'t know.'],['People own the decision','Our products help people decide. They don\'t decide for them.']])}</div>
  </div></section>
  <section class="section white"><div class="wrap"><div class="founder rv">
    <div style="width:140px;height:140px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center;font-size:44px;font-weight:600">AV</div>
    <div><span class="eyebrow">Founder and CEO</span><h1 style="font-size:40px">Anurag Vasishtha</h1><p class="sec-a" style="margin-top:12px">Leads the company's vision for intelligent products and governed application testing.</p><div class="actions" style="margin-top:20px">${ext(LINKS.team,'Meet the team')}${CONFIG.handles.anurag.url?ext(CONFIG.handles.anurag.url,'Anurag on LinkedIn'):''}${CONFIG.handles.company.url?ext(CONFIG.handles.company.url,'SentrAIx on LinkedIn'):''}</div></div>
  </div></div></section>
  ${ctaBand()}`;
}

/* ---------- CONTACT ---------- */
function contactPage(params) {
  const axC = /appaix/i.test((params && params.get('product')) || '');
  return pageHero({crumb:'Contact', title: axC ? 'Tell us the app your team keeps asking for.' : 'Tell us the journey that worries you.', lead: axC ? 'AppAIx is open to existing SentrAIx customers first. New to SentrAIx? Tell us about the app and you can talk to sales or to the founder directly.' : 'Bring the workflow that needs more confidence. We\'ll start there and tell you honestly whether TestAIx can help.', art:`<div class="sketch-card">${ART.plane()}</div>`, actions:`<a class="btn" href="/contact?section=form">Write your brief</a><a class="btn outline" href="tel:+13124681384">Call +1 (312) 468-1384</a>`}) + `
  <section class="section white" id="form"><div class="wrap contact">
    <div class="rv"><p class="h2">A useful first call covers</p>${notes([['Fit','Whether your application suits TestAIx today.'],['Priorities','Which journeys to test first.'],['Deployment','Hosted SaaS or your Azure.']])}<p class="sec" style="margin-top:24px">Aurora, Illinois, USA<br/><a class="tcta" href="tel:+13124681384">+1 (312) 468-1384</a></p></div>
    <form class="form rv" id="brief-form" novalidate>
      <p class="h2">${axC ? 'What app would you like to build?' : 'What would you like to test or build?'}</p>
      <div class="row2"><label class="fld">Your name<input name="name" autocomplete="name" required placeholder="Full name"/></label><label class="fld">Work email<input name="email" type="email" autocomplete="email" required placeholder="you@company.com"/></label></div>
      <div class="row2"><label class="fld">Company<input name="company" autocomplete="organization" required placeholder="Company name"/></label><label class="fld">Product<select name="product"><option>TestAIx</option><option>AppAIx</option><option>Both</option><option>Not sure yet</option></select></label></div>
      <label class="fld">Interested in<select name="interest"><option>Product demo</option><option>Pricing</option><option>AppAIx early access</option><option>Talk to the founder</option><option>Azure deployment</option><option>Security review</option><option>Partnership</option><option>Comparison correction</option></select></label>
      <label class="fld">The journey, app or bottleneck<textarea name="message" required placeholder="${axC ? 'For example: a leave request app for 40 people, with manager approval and Entra sign-in.' : 'For example: after billing releases, upgrades sometimes don\'t unlock Pro features.'}"></textarea></label>
      <p class="long" data-err hidden style="color:var(--pencil)">Please fill in every field and use a valid work email.</p>
      <div><button class="btn" type="submit">Prepare my brief</button></div>
      <p class="long">This page prepares your brief in the browser. Nothing is sent until you submit it on the SentrAIx contact page.</p>
      <div class="brief" id="brief" hidden><p class="sec-b">Your brief is ready</p><textarea id="brief-out" readonly aria-label="Prepared brief"></textarea>
        <div class="actions" style="margin-top:0"><button class="btn outline compact" type="button" id="copy-brief">Copy brief</button>${ext(LINKS.contact,'Open the SentrAIx contact page')}</div><p class="long" id="copy-status" aria-live="polite"></p></div>
    </form>
  </div></section>`;
}

/* ---------- PARTNERS ---------- */
function partnersPage() {
  return pageHero({crumb:'Partners', title:'One customer problem, solved together.', lead:'We work with platforms and delivery teams to get TestAIx running where customers need it, with clear ownership at every step.', art:`<div class="sketch-card">${ART.team()}</div>`}) + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>Who we work with</h1><div style="margin-top:28px">${ms()}</div></div>
    <div>${notes([['Microsoft Azure Marketplace','Two published ways to deploy TestAIx: hosted SaaS and an Azure Managed Application.'],['AI-Coder','Application testing inside AI-Coder\'s Azure environment.'],['Delivery partners','Talk to us about scope, customer needs and who owns what.']])}<div class="actions"><a class="btn" href="/contact?interest=Partnership">Start a partner conversation</a></div></div>
  </div></section>${ctaBand()}`;
}

/* ---------- BLOG ---------- */
const POSTS = {
  'governed-autonomous-testing': {cat:'Strategy', author:'Anurag Vasishtha', date:'Updated November 18, 2026', title:'Governed autonomy starts with a boundary', dek:'Set scope, evidence and ownership before an AI touches your app.', art:'sec', pull:'Uncertainty is a reason to investigate, never a reason to guess.',
    s:[['Start with intent','Before choosing automation, name the decision it should support. "Can this user upgrade?" is more useful than "Can the agent click the checkout button?" The outcome tells your team what a good test has to observe.'],
       ['Define a safe scope','Choose authorized environments, suitable test identities and the actions that are allowed. Treat credentials, data and irreversible operations as explicit parts of the plan. Start small rather than broad and unbounded.'],
       ['Agree when a person steps in','Decide which outcomes need review, who owns that review and what evidence they need. Don\'t treat an agent\'s confident explanation as proof.'],
       ['Keep evidence tied to the claim','Record what ran and what it observed. Keep a failed test separate from a confirmed defect until someone has looked.'],
       ['Revisit the policy as the app changes','A new role, payment flow or integration can change the risk. Update permissions and review points alongside the scenarios.']]},
  'validate-ai-generated-code': {cat:'Engineering', author:'Anurag Vasishtha', date:'Updated November 18, 2026', tool:'checklist', title:'AI wrote it. What proves it works?', dek:'A release checklist for code your team didn\'t write line by line.', art:'eng', pull:'Faster code generation doesn\'t remove the need to understand a change.',
    s:[['Review intent before implementation','Ask what should change for the user and what must stay true. Review the generated code against those expectations, including authorization, data handling and error behavior.'],
       ['Use layers of checks','Static analysis and unit tests answer some questions. End-to-end runs answer others. A unit test can pass while the billing-to-entitlement flow still fails.'],
       ['Try the awkward cases','Expired sessions, missing data, declined payments and permission boundaries expose assumptions the happy path hides.'],
       ['Review the evidence before release','Which critical journeys ran? What failed? What hasn\'t been tested? Keep uncertainty visible instead of squeezing it into one percentage.'],
       ['Learn from production without relying on it','Feed real incidents into your testing priorities. Monitoring teaches you a lot, but it can\'t stand in for checking a journey before customers reach it.']]},
  'b2b-saas-testing': {cat:'B2B SaaS', author:'Captain Croak, with the SentrAIx team', date:'Updated November 18, 2026', tool:'field-guide', title:'The risk lives between the screens', dek:'A business-first guide to testing onboarding, billing and permissions.', art:'gaps', pull:'A payment confirmation is one observation, not the whole story.',
    s:[['Define the business outcome','For onboarding, the outcome might be an activated workspace with the right owner. For billing, a subscription with the right entitlement. Write it down before turning it into checks.'],
       ['Choose representative journeys','Start with paths that affect customer value or access: signup, invitations, role changes, plan changes and cancellation.'],
       ['Test boundaries on purpose','Use agreed test organizations and roles to probe tenant and permission boundaries. Check what should be allowed and what should be refused.'],
       ['Connect payment to entitlement','Check that subscription status and product access agree after a payment. Then try a declined card, a retry, a downgrade and a cancellation.'],
       ['Keep an evidence trail','Tie each result to a journey and an expected outcome. The goal is a release decision you can defend.']]}
};
const UPCOMING = ['How to test AI-generated code before you ship it','12 bugs that live between screens','Governed autonomy: what an AI tester should never be allowed to do','Testing Stripe-style billing journeys on staging with test cards','AI test automation tools for small QA teams, priced per app, not per seat'];
function blogsPage() {
  return pageHero({crumb:'Blog', title:'Notes for teams shipping with AI in the loop.', lead:'Practical ideas on testing AI-written code, governed autonomy and the bugs that live between screens. Written by Anurag and the SentrAIx team, with interruptions from Croaky.', art:`<div class="sketch-card">${ART.paper('field notes')}</div>`, actions:`<a class="btn" href="/blogs?section=subscribe">Get new posts in The Croak</a>`}) + `
  <section class="section white"><div class="wrap"><div class="posts">${Object.entries(POSTS).map(([k,p])=>`<a class="post rv" href="/blogs/${k}"><div class="cov">${ART[p.art]()}</div><span class="small">${p.cat} · ${p.date}</span><span class="h2">${p.title}</span><span class="sec">${p.dek}</span><span class="small">By ${p.author}</span></a>`).join('')}</div></div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Coming next</h1><p class="sec-a" style="margin-top:18px">A new post every two weeks.</p></div><ol class="notes rv">${UPCOMING.map((t,i)=>`<li><span class="num">${String(i+1).padStart(2,'0')}</span><div><h3>${t}</h3></div></li>`).join('')}</ol></div></section>
  <section class="section white" id="subscribe"><div class="wrap">${capture({list:'the-croak', title:'Get new posts in The Croak', text:'One email a week. New posts, Croaky\'s catch of the week and the next Bug Hunt Live.'})}</div></section>`;
}
function postPage(k) { const p=POSTS[k]; const tool=p.tool?TOOLS.find(t=>t[0]===p.tool):null;
  return pageHero({crumb:`<a href="/blogs">Blog</a> / ${p.cat}`, title:p.title, lead:p.dek, art:`<div class="sketch-card">${ART[p.art]()}</div>`, actions:`<a class="btn outline" href="/blogs">All posts</a>`}) + `
  <section class="section white"><div class="wrap"><article class="prose"><p class="byline">By <b>${p.author}</b> · ${p.date}</p>${summarizeButtons()}${p.s.map(([h,t],i)=>`<h2>${h}</h2><p>${t}</p>${i==1?`<p class="pull">${p.pull}</p>`:''}${i==2&&tool?`<a class="inline-tool" href="/${tool[0]}">${di(tool[1])}<span><b>${tool[2]}</b><small>${tool[5]?tool[4]:''}</small></span></a>`:''}`).join('')}
  <div class="post-croak">${croakyImg('cap-frog','')}<p><b>Croaky says:</b> want me to walk these journeys on your staging app? <a class="tcta sm" href="/journey-check">Run a Journey Check</a></p></div></article>
  <div style="max-width:900px;margin:56px auto 0">${capture({list:'the-croak', title:'Liked this? Get The Croak', text:'One email a week with new posts, Croaky\'s catch of the week and the next Bug Hunt Live.'})}</div></div></section>${ctaBand()}`; }

/* ---------- LEGAL ---------- */
function legal({crumb,title,lead,word,sections,link,linkText,extra=''}) {
  return pageHero({crumb,title,lead,art:`<div class="sketch-card">${ART.paper(word)}</div>`, actions: extra?`<a class="btn" href="/start">Create a free account</a>`:`<a class="btn outline" href="/contact">Contact SentrAIx</a>`}) + `
  <section class="section white" id="start"><div class="wrap"><article class="prose"><p class="small">${extra?'Before you open TestAIx':'Effective January 1, 2026'}</p>
  ${sections.map(([h,t])=>`<h2>${h}</h2><p>${t}</p>`).join('')}
  <p class="long" style="margin-top:36px">This page is a plain-language summary. ${ext(link,linkText,'tcta sm')} before using the service.</p>${extra}</article></div></section>`; }
const privacyPage=()=>legal({crumb:'Privacy',title:'Your information, handled plainly.',lead:'What SentrAIx collects, why, and the choices you have.',word:'privacy',link:LINKS.privacy,linkText:'Read the full privacy policy',sections:[['What we collect','Information you give us, such as contact details and messages, plus usage data collected through cookies or analytics.'],['How we use it','To respond to you, improve the service and send communications you have agreed to receive.'],['Sharing and security','We don\'t sell or rent personal data. Trusted service providers may help run the business, with reasonable security measures in place.'],['Your choices','Contact SentrAIx to update or delete your personal information.']]});
const termsPage=()=>legal({crumb:'Terms',title:'A clear basis for working together.',lead:'The responsibilities on both sides, before you get started.',word:'terms',link:LINKS.terms,linkText:'Read the full terms of service',sections:[['Lawful use','Use the website and testing services lawfully and in line with the applicable terms.'],['Your account','Keep your credentials safe. You\'re responsible for activity through your account.'],['Intellectual property','SentrAIx and its licensors keep ownership of their content, software and intellectual property.'],['Liability and changes','The published terms limit liability for indirect, incidental and consequential damages, and allow updated terms to be posted.']]});
const disclaimerPage=()=>legal({crumb:'Responsible use',title:'Test with purpose. Start with permission.',lead:'Only submit applications and systems you are authorized to test.',word:'permission',link:LINKS.disclaimer,linkText:'Read the full responsible use notice',sections:[['Authorization','Only submit applications and systems you have explicit permission to test.'],['Compliance and data','Follow the laws, contracts and company policies that apply to you. Use sensitive or regulated data only with proper authority and consent.'],['Operational impact','Automated tests can generate traffic, change data and affect performance. Plan the environment and take responsibility for test activity.'],['Responsibility','The published notice limits liability for misuse or unauthorized activity.']],
  extra:`<label class="consent"><input type="checkbox" id="auth-ok"/> I confirm I'm authorized to test the systems I submit.</label><a class="btn" id="app-link" href="${LINKS.app}" target="_blank" rel="noopener" aria-disabled="true">Continue to TestAIx</a>`});

/* =====================================================================
   GROWTH PLAN LAYER: Croaky, lead magnets, The Croak, The Pond, events
   Everything a developer has to switch on lives in CONFIG.
   ===================================================================== */

const CROAKY = "/assets/img/15abf3df9d45.png";
const croakyImg = (cls='', alt='Captain Croak, the TestAIx frog') => `<img class="croaky-img ${cls}" src="${CROAKY}" alt="${alt}"/>`;
const go = (path, text, cls='btn') => `<a class="${cls}" href="/${path}">${text}</a>`;
const track = (name) => `data-track="${name}"`;

/* ---------- shared email capture ---------- */
function capture({list, title='Get The Croak', text='One email a week from Croaky: a real bug pattern, one tip for testing AI-written code, what\'s new and the next Bug Hunt Live. No daily drip.', button='Get The Croak', fields=false, dark=false, compact=false}) {
  return `<form class="capture ${dark?'dark':''} ${compact?'compact':''} rv" data-capture="${list}" novalidate>
    ${compact?'':`<div class="cap-copy">${croakyImg('cap-frog','')}<div><p class="h2">${title}</p><p class="long">${text}</p></div></div>`}
    <div class="cap-row">
      ${fields?`<label class="fld"><span class="sr">First name</span><input name="name" autocomplete="given-name" placeholder="First name"/></label>`:''}
      <label class="fld"><span class="sr">Work email</span><input name="email" type="email" autocomplete="email" required placeholder="Enter your email"/></label>
      <button class="btn" type="submit" ${track('capture_'+list)}>${button}</button>
    </div>
    <p class="cap-status long" aria-live="polite"></p>
  </form>`;
}

/* ---------- handles ---------- */
const CHANNELS = [
  ['x','X','Daily jokes, replies to QA news and the weekly news roast.','chat'],
  ['linkedin','LinkedIn','Bug of the Week, Field Guide cards and memes, three times a week.','people'],
  ['reddit','Reddit','Helpful answers in r/QualityAssurance, r/softwaretesting and r/Playwright.','chat'],
  ['github','GitHub','Free templates: journey specs, governance rule files and the release checklist.','code'],
  ['youtube','YouTube','Bug Hunt Live replays and 60-second journey walkthroughs.','play']
];
const channelCard = ([k,name,job,ic]) => { const h = CONFIG.handles[k];
  const inner = `${di(ic)}<div><b>${name}</b><span class="ch-handle">${h.label}</span><span class="long">${job}</span></div><em class="${h.live?'live':''}">${h.live?'Live':'Coming soon'}</em>`;
  return h.url ? `<a class="channel rv" href="${h.url}" target="_blank" rel="noopener" ${track('channel_'+k)}>${inner}</a>` : `<div class="channel soon rv">${inner}</div>`; };

/* ---------- Croaky illustrations (hand-drawn, same ink as the rest of the site) ---------- */
ART.croakyHome = () => { start(401); return sk('0 0 560 380', `
  ${P(rr(40,40,200,140,10))}${T(60,84,'#bug-jar',24)}${P(scrib(60,110,150,3,16),'ink thin')}
  ${P('M250 150 C 300 120, 330 150, 360 190','ink')}${head(360,190,60)}
  ${bug(90,250,1.3)}${bug(170,290,1.1)}${bug(130,330,.9)}
  ${T(330,80,'every bug is food',28,'red-t',-4)}
  ${P(rr(330,250,190,90,8))}${T(346,284,'ships: 0',24)}${T(346,316,'bugs eaten: lots',24)}
`, 'Hand-drawn notes from Croaky: a bug jar, three bugs and a tally that reads ships zero, bugs eaten lots'); };
ART.deploy = () => { start(411); return sk('0 0 520 300', `
  ${P(rr(170,90,180,110,12))}<circle cx="260" cy="145" r="34" class="red" style="fill:var(--pencil-soft)"/>${T(260,152,'DEPLOY',18,'red-t',0,'middle')}
  ${P('M150 70 L370 220','red')}${P('M370 70 L150 220','red')}
  ${T(260,250,'Croaky is not allowed near this button.',24,'',0,'middle')}
  ${T(260,282,'People ship. Croaky reports.',22,'red-t',-1,'middle')}
`, 'A deploy button crossed out, with a note that Croaky is not allowed near it'); };
ART.pond = () => { start(421); return sk('0 0 560 360', `
  ${P('M60 240 C 60 170, 500 170, 500 240 C 500 310, 60 310, 60 240','ink')}
  ${P('M110 250 q20 -10 40 0 M210 266 q20 -10 40 0 M330 252 q20 -10 40 0 M420 268 q16 -8 32 0','ink thin')}
  ${[120,210,300,390].map((x,i)=>person(x,200,.62,{hair:['long','bun','short','long'][i],glasses:i==2,laptop:i==1})).join('')}
  ${T(60,60,'roadmap vote: CI/CD triggers?',24,'',-2)}${T(330,110,'office hours, 2nd Thursday',22,'red-t',-3)}
`, 'Founding users gathered around a pond, voting on the roadmap'); };
ART.mail = () => { start(431); return sk('0 0 560 360', `
  <path d="${rr(70,60,420,250,12)}" class="ink" style="fill:#fff"/>${P('M70 70 L280 200 L490 70','ink')}
  ${T(100,250,'1. catch of the week',22)}${T(100,278,'2. one AI-code tip',22)}${T(300,250,'3. what\'s new',22)}${T(300,278,'4. The Pond',22)}
  ${T(300,40,'every week, no drip',26,'red-t',-3)}
`, 'An envelope listing the four parts of The Croak'); };
ART.scorecard = () => { start(441); return sk('0 0 560 360', `
  ${P(rr(60,50,440,260,10))}
  ${[['onboarding',.8],['billing',.3],['permissions',.6],['invites',.45],['roles',.7]].map(([t,v],i)=>`${T(84,98+i*44,t,22)}${P(`M230 ${92+i*44} L${230+240*v} ${92+i*44}`, v<.4?'red':'okline')}`).join('')}
  ${P(circ(420,140,42),'red')}${T(250,36,'I can smell billing from here',24,'red-t',-3)}
`, 'A hand-drawn risk scorecard with billing circled in red'); };
ART.checklist = () => { start(451); return sk('0 0 560 360', `
  <path d="${rr(150,30,260,310,6)}" class="ink" style="fill:#fff"/>
  ${[0,1,2,3,4,5].map(i=>`${P(rr(176,74+i*42,22,22,3),'ink')}${i<4?P(`M180 ${86+i*42} l6 7 l12 -14`,'okline'):''}${P(scrib(212,86+i*42,150,1,0),'ink thin')}`).join('')}
  ${T(420,90,'AI wrote it.',24,'red-t',-4)}${T(420,120,'who checked?',24,'red-t',-4)}
`, 'A printed release checklist with four of six boxes ticked'); };
ART.event = () => { start(461); return sk('0 0 560 360', `
  ${P(rr(60,60,300,190,10))}<circle cx="86" cy="84" r="7" class="redfill"/>${T(102,91,'LIVE',20,'red-t')}
  ${P(scrib(90,140,240,3,22),'ink thin')}
  ${person(440,330,1.1,{point:1,glasses:1})}
  ${T(70,300,'bring your staging app',24,'',-2)}
`, 'A livestream window with a presenter pointing at it'); };

/* ---------- Field Guide bestiary ---------- */
const BUGS = [
  ['The Ghost Upgrade','Billing to access','The payment succeeds and the receipt arrives. The account still says Free.','Croaky pays with a test card, then checks the plan badge and a Pro-only feature, not just the receipt.'],
  ['The Proration Bug','Mid-cycle plan changes','Upgrades halfway through a month charge the full price, or nothing at all.','Croaky upgrades on day 15 with a test clock and compares the invoice to what the plan page promised.'],
  ['The Role Leak','Permissions','A member opens an admin URL directly and the page loads.','Croaky logs in as each role and tries the doors it should not be able to open.'],
  ['The Expired Invite','Invitations','The invite link expires before the email reaches a slow inbox.','Croaky sends an invite, waits, and opens the link from a fresh session.'],
  ['The Double Charge','Checkout retries','A timeout makes the customer click Pay again, and both payments go through.','Croaky slows the network on the payment step and clicks twice.'],
  ['The Orphan Workspace','Signup to first value','Signup says success, but the workspace was never created.','Croaky finishes signup and checks that the dashboard actually has a workspace with the right owner.'],
  ['The Silent Downgrade','Cancellation','Cancelling removes Pro features today instead of at the end of the paid period.','Croaky cancels, then checks access before and after the period ends.'],
  ['The Timezone Trap','Trials and renewals','Trials end a day early for anyone east of the server.','Croaky runs the same journey with test accounts in different time zones.'],
  ['The Coupon Loophole','Promo codes','A code applies twice, or stacks with a code it should not.','Croaky tries every code on the agreed test list, twice, in different orders.'],
  ['The Reusable Reset','Password reset','A reset link works a second time, long after it was used.','Croaky uses the reset link, logs out and tries the same link again.'],
  ['The Tenant Bleed','Multi-tenant search','Search in one test organization returns records from another.','Croaky searches from two test organizations and compares what comes back.'],
  ['The Sticky Session','Logout','Logging out in one tab leaves the other tab fully signed in.','Croaky opens two tabs, logs out in one and keeps clicking in the other.']
];
const FREE_CARDS = 3;
const bugCard = ([n,hab,hide,catch_],i,locked) => `<article class="fcard rv ${locked?'locked':''}">
  <div class="fc-top"><span class="fc-no">No. ${String(i+1).padStart(2,'0')}</span>${sk('0 0 60 60', bug(30,30,1.6, i%3!==1), '')}</div>
  <p class="h2">${n}</p><p class="fc-hab">Habitat: ${hab}</p>
  ${locked?`<p class="long">In the full guide.</p>`:`<p class="long"><b>How it hides.</b> ${hide}</p><p class="long"><b>How Croaky catches it.</b> ${catch_}</p>`}
</article>`;

/* ---------- Journey Risk Scorecard ---------- */
const SC_Q = [
  ['onboarding','Before each release, does anyone walk signup all the way to a usable workspace?'],
  ['invites','Do you open real invite emails and click the links, including from a fresh browser?'],
  ['billing','After a test payment, do you check that the plan and access actually changed?'],
  ['billing','Do you test declined cards, retries and downgrades, not just the happy path?'],
  ['permissions','Do you check that a member cannot open admin pages by typing the URL?'],
  ['roles','Do you test every role in your app, not only the admin account?'],
  ['invites','Do you test invites that expire, get resent or go to someone who already has an account?'],
  ['onboarding','When a test fails, do you get screenshots and steps, or just a red cross?']
];
const SC_AREAS = {onboarding:'Onboarding', billing:'Billing', permissions:'Permissions', invites:'Invites', roles:'Roles'};

/* ---------- Release checklist ---------- */
const CHECK = [
  ['Before you review the code',['Write down what should change for the user, in one sentence','List what must stay true: access, billing, data','Name the flows this change touches','Check AI-written code was read by someone who did not prompt it']],
  ['Before you merge',['Unit tests pass and cover the changed logic','Generated code checked for authorization, data handling and error paths','No secrets or real customer data in prompts, code or test data','Migrations can be rolled back']],
  ['Before you release',['The touched flows ran end to end on staging','Billing, invites and permissions rerun if anything near them changed','Awkward cases tried: expired session, declined card, missing data, wrong role','Failures have screenshots and steps, not just a status','Skipped paths are written down, not hidden','Support knows what changed and what to watch for','A named person made the release call']]
];

/* ---------- governed autonomy starter kit preview ---------- */
const KIT_YAML = `# testaix-scope.yml (starter kit preview)
environments:
  allowed: [staging.yourapp.com]
  blocked: [app.yourapp.com]
identities:
  - role: admin
    login: admin@yourapp.test
  - role: member
    login: member@yourapp.test
payments:
  cards: test_only
blocked_actions:
  - delete_workspace
  - change_billing_owner
  - send_email_to_real_customers
escalate_to_human_when:
  - an action is outside this file
  - a result is uncertain
release_owner: qa-lead@yourapp.test`;

/* ---------- THE CROAKY PAGE ---------- */
function croakyPage() {
  return `
  <section class="croaky-hero"><div class="wrap ch-grid">
    <div class="rv">
      <span class="offer-kicker"><b>Pro-QA, forever</b>Lives inside TestAIx</span>
      <h1 class="giant">Meet Captain Croak.</h1>
      <p class="sec-a">Croaky is the bug-eating frog in a blue tied mask who walks your app's journeys, eats the bugs he finds and brings your QA team the evidence. He's the testers' sidekick, never their replacement.</p>
      <div class="actions">${go('start','Test Croaky out free')}${go('the-croak','Get The Croak','btn outline')}</div>
      <p class="hand-line">"I eat bugs for a living. Bring me yours."</p>
    </div>
    <div class="rv ch-stage">
      <div class="ch-frog">${croakyImg('big')}</div>
      <div class="ch-bubble b1">Found three in your checkout. Delicious.</div>
      <div class="ch-bubble b2">Two were in the proration logic.</div>
      <div class="ch-bubble b3">Your QA lead decides what ships. Not me.</div>
    </div>
  </div></section>

  <section class="section white"><div class="wrap">
    <div class="rv head-row"><h1>Croaky's code</h1><p class="sec-a">Five rules he never breaks. They are the same promises TestAIx makes, with more frog.</p></div>
    <div class="rules">${[
      ['bug','Every bug is food','He hunts bugs between the screens: payment to access, invite to permissions, signup to a usable workspace.'],
      ['heart','He roasts the pain, never the person','Flaky tests, Friday deploys and "works on my machine" are fair game. Testers are not.'],
      ['flag','He never ships anything','Croaky finds and reports. People decide. He is not allowed near the deploy button, and he knows why.'],
      ['people','He is pro-QA','Replacing QA teams is not planned, ever. Croaky works for your testers, and he is cheaper than a coffee machine.'],
      ['evidence','He brings receipts','Every claim ends with a screenshot, a step log or a real finding. No "trust me".']
    ].map(([i,h,t])=>`<div class="rule rv">${di(i)}<p class="h2">${h}</p><p class="long">${t}</p></div>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap grid2">
    <div class="rv sketch-card">${ART.deploy()}</div>
    <div class="rv"><h1>The testers' buddy, not their replacement</h1>
      <p class="sec-a" style="margin-top:20px">Croaky takes the reruns, the broken selectors and the screenshot collecting. Your testers keep the curiosity, the edge cases and the release call.</p>
      <div class="split-list">
        <div><p class="sec-b">Croaky handles</p>${bullets(['The 40-screen click-through before every release','Overnight reruns','Fixing tests when a button moves','Collecting the evidence'])}</div>
        <div><p class="sec-b">Your QA team keeps</p>${bullets(['Deciding what matters this sprint','The edge case nobody wrote down','Calling a failure a real bug','Hold or ship. Always.'])}</div>
      </div>
    </div>
  </div></section>

  <section class="section navy" id="where-i-live"><div class="wrap">
    <div class="rv head-row"><span class="eyebrow">This is where I live</span><h1>Find Croaky online</h1><p class="sec-a">Humor and QA pain from Croaky. Product and strategy from Anurag and the SentrAIx team.</p></div>
    <div class="channels">${CHANNELS.map(channelCard).join('')}
      <a class="channel rv" href="/the-croak">${di('report')}<div><b>The Croak</b><span class="ch-handle">Weekly email</span><span class="long">Croaky's catch of the week, one tip and the next live event.</span></div><em class="live">Join</em></a>
      <a class="channel rv" href="/the-pond">${di('people')}<div><b>The Pond</b><span class="ch-handle">Private community</span><span class="long">For the Founding 100: roadmap votes, the #bug-jar and office hours.</span></div><em class="live">Request invite</em></a>
    </div>
  </div></section>

  <section class="section white"><div class="wrap">
    <div class="rv head-row"><h1>What Croaky posts</h1><p class="sec-a">A taste of the feed. Real findings come from staging apps and synthetic data only.</p></div>
    <div class="posts-row">${[
      ['Monday','Bug of the Week','The Ghost Upgrade. Paid for Pro, still on Free. I found it in 30 seconds. It took the customer three support tickets.'],
      ['Wednesday','Field Guide card','No. 04, The Expired Invite. Habitat: slow inboxes. Diet: your onboarding funnel.'],
      ['Friday','Deploy joke','Friday deploy? Bold. I will be at the pond. Call me when the rollback finishes.'],
      ['Any day','News roast','Another tool says it "replaces QA". Sure. And I replace the pond. Ribbit.']
    ].map(([d,k,t])=>`<article class="social rv"><div class="so-top">${croakyImg('so-av','')}<div><b>Captain Croak</b><span>${CONFIG.handles.x.label} · ${d}</span></div><em>${k}</em></div><p>${t}</p></article>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap grid2">
    <div class="rv"><span class="eyebrow">Inside the product</span><h1>He shows up right after your first run</h1><p class="sec-a" style="margin-top:20px">When your first journey finishes in TestAIx, Croaky reports back with what he ate and the evidence for each one.</p><div class="actions">${go('start','Start free and meet him')}</div></div>
    <div class="rv">${uiWin('Run #1, signup to workspace', `
      <div class="ui-decide">${croakyImg('ui-frog','')}<div><b>I walked your signup. Here is what I ate.</b><small>2 findings, 1 skipped step, 14 screenshots</small></div></div>
      <div class="ui-rel"><div class="ui-rl bad"><i></i>Verification email link opens a 404<span>BLOCKER</span></div><div class="ui-rl bad"><i></i>Workspace name allows 0 characters<span>DEFECT</span></div><div class="ui-rl ok"><i></i>Owner role assigned correctly<span>Passed</span></div></div>
      <div class="ui-btns"><span class="ui-btn">Open evidence</span><span class="ui-btn ghost">Mark as expected</span></div>`, 'Illustrative')}</div>
  </div></section>

  ${fieldGuideTeaser()}
  <section class="section white"><div class="wrap">${capture({list:'the-croak', title:'Get The Croak', text:'Croaky\'s weekly email. One real bug pattern, one tip for testing AI-written code, what\'s new in TestAIx and the next Bug Hunt Live.'})}</div></section>`;
}

function croakyBlock(where='home') {
  return `<section class="section ${where==='home'?'white':''}"><div class="wrap live-block">
    <div class="rv lb-frog">${croakyImg('mid')}<p class="hand-line">this is where I live</p></div>
    <div class="rv">
      <span class="eyebrow">Meet the bug-eating frog inside TestAIx</span>
      <h1>Captain Croak, the QA team's sidekick.</h1>
      <p class="sec-a" style="margin-top:18px">Croaky walks your journeys, eats the bugs and hands your testers the evidence. He jokes about flaky tests and Friday deploys, never about testers, and he is not allowed near the deploy button.</p>
      <div class="mini-channels">${CHANNELS.map(([k,name,,ic])=>{const h=CONFIG.handles[k];return h.url?`<a href="${h.url}" target="_blank" rel="noopener" ${track('channel_'+k)}>${di(ic)}<span>${name}<small>${h.label}</small></span></a>`:`<span class="soon">${di(ic)}<span>${name}<small>Coming soon</small></span></span>`}).join('')}</div>
      <div class="actions">${go('croaky','Meet Croaky')}${go('the-croak','Get The Croak','btn outline')}</div>
    </div>
  </div></section>`;
}

/* ---------- FREE TOOLS / RESOURCES HUB ---------- */
const TOOLS = [
  ['qa-maturity','journey','QA Maturity Index','Hop through 8 levels with Croaky. Get your team\'s QA maturity score, level and a plan. Testers can earn a certificate.','No signup'],
  ['release-readiness-score','chart','Release readiness score','Twelve questions about the release in front of you. A score out of 100 and what to fix first.','No signup'],
  ['qa-cost-calculator','coin','QA cost calculator','Per-seat tool vs a QA contractor vs TestAIx, with your own numbers.','No signup'],
  ['critical-flow-mapper','map','Critical flow mapper','Pick your app type. Get the ten flows to test first, ranked.','No signup'],
  ['test-case-writer','code','Test case writer','Paste a user story. Get plain-English test cases, unhappy paths included.','No signup'],
  ['release-postmortem-template','report','Release postmortem template','Fill it in, download it for Word or as Markdown.','No signup'],
  ['checklist','flag','The 15-point release checklist','For B2B SaaS teams shipping AI-written code.','Read free, email for the PDF'],
  ['scorecard','journey','Journey Risk Scorecard','Eight questions. Which journey in your app breaks next?','No signup'],
  ['journey-check','browser','Croaky\'s Journey Check','Paste a staging URL. Croaky walks signup or checkout and returns a scored evidence report.','Free account'],
  ['field-guide','bug','Croaky\'s Field Guide to Bugs','Twelve bugs that live between screens, illustrated.','Three cards free, email for all 12'],
  ['governed-autonomy?section=starter-kit','shield','Governed autonomy starter kit','Scope files for environments, test identities and blocked actions.','Open on GitHub, '+CONFIG.starterKitOpens]
];
function toolsGrid(skip='') {
  return `<div class="tools">${TOOLS.filter(t=>t[0]!==skip).map(([k,ic,h,t,gate])=>`<a class="tool rv" href="/${k}" ${track('tool_'+k)}>${di(ic,'lg')}<p class="h2">${h}</p><p class="long">${t}</p><span class="gate">${gate}</span></a>`).join('')}</div>`;
}
function resourcesPage() {
  return pageHero({crumb:'Free tools', title:'Free tools from Croaky. No sales call.', lead:'Check your riskiest journey, print the release checklist or run a real Journey Check on your staging app. Every tool is free, and most need no signup.', art:`<div class="sketch-card">${ART.croakyHome()}</div>`, actions:`${go('scorecard','Take the 3-minute scorecard')}${go('journey-check','Run a Journey Check','btn outline')}`}) + `
  <section class="section white" id="tools"><div class="wrap">${toolsGrid()}</div></section>
  <section class="section"><div class="wrap">
    <div class="rv head-row"><h1>From the blog</h1><p class="sec-a">Notes on testing AI-written code, governed autonomy and the bugs between screens.</p></div>
    <div class="posts">${Object.entries(POSTS).map(([k,p])=>`<a class="post rv" href="/blogs/${k}"><div class="cov">${ART[p.art]()}</div><span class="small">${p.cat} · ${p.author}</span><span class="h2">${p.title}</span><span class="sec">${p.dek}</span></a>`).join('')}</div>
    <div class="actions">${go('blogs','All posts','btn outline')}</div>
  </div></section>
  <section class="section white"><div class="wrap">${capture({list:'the-croak'})}</div></section>`;
}

function journeyCheckPage(params) {
  const live = CONFIG.journeyCheck.live;
  return pageHero({crumb:'<a href="/resources">Free tools</a> / Journey Check', title:'Croaky\'s Journey Check', lead:'Paste a staging URL. Croaky walks your signup or checkout in a real browser and returns two scores, a "fix first" list and a screenshot for every step. It runs on the TestAIx free plan.', art:`<div class="sketch-card">${ART.hero()}</div>`, actions:''}) + `
  <section class="section white" id="run"><div class="wrap grid2" style="align-items:start">
    <form class="form rv" data-jc novalidate>
      <p class="h2">${live?'Run your Journey Check':'Opens '+CONFIG.journeyCheck.opens}</p>
      <label class="fld">Staging URL<input name="url" type="url" required placeholder="https://staging.yourapp.com" value="${params.get('url')||''}"/></label>
      <div class="fld"><span>Which journey?</span><div class="toggle" role="group" aria-label="Journey" data-jc-journey><button type="button" aria-pressed="true" data-v="signup">Signup</button><button type="button" aria-pressed="false" data-v="checkout">Checkout</button></div></div>
      <label class="fld">Work email<input name="email" type="email" required autocomplete="email" placeholder="you@company.com"/></label>
      <label class="consent" style="margin:4px 0 0"><input type="checkbox" name="auth" required/> I'm authorized to test this application, and it is a staging or test environment.</label>
      <button class="btn" type="submit" ${track('journey_check_submit')}>${live?'Run my Journey Check free':'Save my spot for '+CONFIG.journeyCheck.opens.replace(', 2026','')}</button>
      <p class="cap-status long" aria-live="polite"></p>
      <p class="long">Staging URLs only. The usual TestAIx scope rules apply: test logins, test cards and no destructive actions.</p>
    </form>
    <div class="rv">${uiWin('Journey Check, sample report', `
      <div class="ui-stats" style="grid-template-columns:1fr 1fr"><div><b>62<small style="font-size:14px">/100</small></b><span>Journey Health</span></div><div><b>88<small style="font-size:14px">/100</small></b><span>Evidence Coverage</span></div></div>
      <p style="font-weight:600;margin:4px 0 -4px">Croaky ate these first</p>
      <div class="ui-rel"><div class="ui-rl bad"><i></i>Pro plan not applied after payment<span>BLOCKER</span></div><div class="ui-rl bad"><i></i>Declined card shows a blank page<span>DEFECT</span></div><div class="ui-rl bad"><i></i>Receipt email has the wrong plan name<span>DEFECT</span></div><div class="ui-rl ok"><i></i>Signup to workspace<span>Passed</span></div></div>
      <div class="ui-foot"><span>14 screenshots, 31 steps</span><span class="ui-pill">Sample data</span></div>`, 'Sample')}</div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="rv head-row"><h1>What you get back</h1><p class="sec-a">The same shape every time, so you can compare runs.</p></div>
    ${notes([['Two scores','Journey Health shows whether the journey works. Evidence Coverage shows how much of it Croaky could see.'],['A "fix first" list','Every finding is tagged BLOCKER or DEFECT, with the step it happened on.'],['Screenshots per step','Open any step to see what Croaky saw, and why he flagged it.'],['Your free plan','The check runs on the TestAIx free plan, so you can rerun it after the fix.']])}
  </div></section>
  <section class="section white"><div class="wrap">${toolsGrid('journey-check')}</div></section>`;
}

function scorecardPage() {
  return pageHero({crumb:'<a href="/resources">Free tools</a> / Scorecard', title:'Which journey in your app breaks next?', lead:'Eight questions, about three minutes. You get a score across onboarding, billing, permissions, invites and roles, plus Croaky\'s honest opinion. No signup to see it.', art:`<div class="sketch-card">${ART.scorecard()}</div>`, actions:`<a class="btn" href="/scorecard?section=quiz">Start the scorecard</a>`}) + `
  <section class="section white" id="quiz"><div class="wrap sc-wrap">
    <form class="sc rv" data-scorecard>
      ${SC_Q.map(([a,q],i)=>`<fieldset class="sc-q"><legend><span class="sc-n">${i+1} of ${SC_Q.length}</span><span class="sc-area">${SC_AREAS[a]}</span>${q}</legend>
        <div class="tabs">${[['2','Yes'],['1','Sometimes'],['0','No']].map(([v,l])=>`<label class="tab sc-opt"><input type="radio" name="q${i}" value="${v}" required/>${l}</label>`).join('')}</div></fieldset>`).join('')}
      <div><button class="btn" type="submit" ${track('scorecard_submit')}>Show my score</button><p class="cap-status long" aria-live="polite"></p></div>
    </form>
    <div class="sc-result" data-sc-result hidden></div>
  </div></section>`;
}

function checklistPage() {
  return pageHero({crumb:'<a href="/resources">Free tools</a> / Release checklist', title:'The 15-point release checklist', lead:'For B2B SaaS teams shipping code they didn\'t write line by line, without a big QA bench. Tick it in your browser, or get the printable PDF with Croaky on the cover.', art:`<div class="sketch-card">${ART.checklist()}</div>`, actions:`<a class="btn" href="/checklist?section=pdf">Email me the PDF</a>${CONFIG.handles.github.url?ext(CONFIG.handles.github.url,'Markdown copy on GitHub','btn outline'):''}`}) + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>15 checks, three stops</h1><p class="sec-a" style="margin-top:18px">Between a prompt and a customer. Ticks are saved in this browser only.</p><p class="long" style="margin-top:18px">Based on our post <a class="tcta sm" href="/blogs/validate-ai-generated-code">AI wrote it. What proves it works?</a></p></div>
    <div class="ck rv" data-checklist>${CHECK.map(([h,items],g)=>`<div class="ck-group"><p class="h2">${h}</p>${items.map((t,i)=>`<label class="ck-item"><input type="checkbox" data-ck="${g}-${i}"/><span>${t}</span></label>`).join('')}</div>`).join('')}
      <div class="ck-last">${croakyImg('ck-frog','')}<p><b>Want me to check the journeys for you? Free.</b><br/>${go('journey-check','Run a Journey Check','tcta')}</p></div>
    </div>
  </div></section>
  <section class="section" id="pdf"><div class="wrap">${capture({list:'checklist-pdf', title:'Get the printable PDF', text:'Two pages, Croaky on the cover, ready for the wall next to your deploy button. We\'ll also send you The Croak. Unsubscribe any time.', button:'Email me the PDF', fields:true})}</div></section>`;
}

function fieldGuideTeaser() {
  return `<section class="section"><div class="wrap">
    <div class="rv head-row"><span class="eyebrow">Croaky's Field Guide to Bugs</span><h1>Twelve bugs that live between screens</h1><p class="sec-a">One card a week on LinkedIn. The full illustrated guide goes to your inbox.</p></div>
    <div class="fcards">${BUGS.slice(0,3).map((b,i)=>bugCard(b,i,false)).join('')}</div>
    <div class="actions">${go('field-guide','See all twelve')}</div>
  </div></section>`;
}
function fieldGuidePage() {
  return pageHero({crumb:'<a href="/resources">Free tools</a> / Field Guide', title:'Croaky\'s Field Guide to Bugs', lead:'An illustrated bestiary of twelve bugs that live between screens: where each one lives, how it hides and how Croaky catches it. Three cards are free here. The full guide is free by email.', art:`<div class="sketch-card">${ART.croakyHome()}</div>`, actions:`<a class="btn" href="/field-guide?section=get">Get the full guide</a>`}) + `
  <section class="section white"><div class="wrap">
    <div class="fcards">${BUGS.map((b,i)=>bugCard(b,i,i>=FREE_CARDS)).join('')}</div>
  </div></section>
  <section class="section" id="get"><div class="wrap">${capture({list:'field-guide', title:'Get all twelve cards', text:'The full Field Guide as a PDF, plus a new card every week in The Croak. Found a bug that deserves a card? Members of The Pond get cards named after their finds.', button:'Send me the guide', fields:true})}</div></section>`;
}

/* ---------- THE CROAK ---------- */
function croakPage() {
  return pageHero({crumb:'The Croak', title:'The Croak. One email a week, from a frog.', lead:'A real bug pattern with a screenshot, one tip for testing AI-written code, what\'s new in TestAIx and the next live event. No daily drip, ever.', art:`<div class="sketch-card">${ART.mail()}</div>`, actions:`<a class="btn" href="/the-croak?section=join">Get The Croak</a>`}) + `
  <section class="section white"><div class="wrap grid2" style="align-items:start">
    <div class="rv"><h1>What's in every issue</h1>${notes([['Croaky\'s catch of the week','One real bug pattern from staging, with the screenshot.'],['One tip for AI-written code','Something you can try before your next release.'],['What\'s new','A TestAIx feature, a roadmap vote result and the Founding 100 count.'],['The Pond','An invite, plus the next Bug Hunt Live date.']])}</div>
    <div class="rv"><div class="mail-mock"><div class="mm-head"><b>The Croak, issue 1</b><span>From Captain Croak</span></div>
      <p class="mm-h">Catch of the week: The Ghost Upgrade</p><p>Payment went through. Receipt arrived. The account still said Free. Unit tests passed because each screen was fine on its own. I ate it in 30 seconds.</p>
      <p class="mm-h">One tip</p><p>When an AI writes your billing webhook, test the journey after it, not just the function.</p>
      <p class="mm-h">What's new</p><p>Founding 100 pricing: Team $99 a month (was $299). Until ${CONFIG.offerEnds}.</p>
      <p class="mm-h">The Pond</p><p>Bug Hunt Live is on the calendar. Bring a staging app.</p>
      <p class="mm-sign">Ribbit,<br/>Croaky<span>and Anurag, who keeps me away from the deploy button</span></p></div><p class="small" style="margin-top:10px">Sample issue</p></div>
  </div></section>
  <section class="section" id="join"><div class="wrap">${capture({list:'the-croak', fields:true})}</div></section>`;
}

/* ---------- THE POND ---------- */
function pondPage() {
  return pageHero({crumb:'The Pond', title:'The Pond. Where the Founding 100 hang out.', lead:'A small private community for founding TestAIx users and invited QA leads. Vote on the roadmap, share your finds in the #bug-jar and get time with the founder.', art:`<div class="sketch-card">${ART.pond()}</div>`, actions:`<a class="btn" href="/the-pond?section=join">Request an invite</a>${go('pricing','Join the Founding 100','btn outline')}`}) + `
  <section class="section white"><div class="wrap">
    <div class="rv head-row"><h1>Why join</h1><p class="sec-a">Founding users shape what TestAIx builds next.</p></div>
    <div class="rules">${[
      ['flag','Monthly roadmap vote','Native mobile, CI/CD and Git triggers, Jira sync, Slack and Teams alerts. You pick the order.'],
      ['bug','The #bug-jar','Share what you found. Croaky posts Bug of the Week every Monday.'],
      ['calendar','Office hours with Anurag','Every second Thursday. Bring a question, a failed run or a feature idea.'],
      ['rocket','Early access','New features land here first, before anyone else sees them.'],
      ['report','A card named after you','Share a great find and it becomes a Field Guide card with your bug\'s name on it.']
    ].map(([i,h,t])=>`<div class="rule rv">${di(i)}<p class="h2">${h}</p><p class="long">${t}</p></div>`).join('')}</div>
  </div></section>
  <section class="section"><div class="wrap grid2" style="align-items:start">
    <div class="rv"><h1>Pond rules</h1>${notes([['Staging only','Screenshots come from staging apps and synthetic data.'],['No customer data','Ever. Not even blurred.'],['No selling','Ask for help, share finds, skip the pitch.']])}</div>
    <form class="form rv" id="join" data-capture="the-pond" novalidate>
      <p class="h2">Request an invite</p>
      <div class="row2"><label class="fld">Your name<input name="name" autocomplete="name" required placeholder="Full name"/></label><label class="fld">Work email<input name="email" type="email" autocomplete="email" required placeholder="you@company.com"/></label></div>
      <div class="row2"><label class="fld">Company<input name="company" autocomplete="organization" placeholder="Company"/></label><label class="fld">Your role<select name="role"><option>QA or test</option><option>Engineering</option><option>Product</option><option>Leadership</option><option>Other</option></select></label></div>
      <div class="cap-row"><button class="btn" type="submit" ${track('pond_request')}>Request an invite</button></div>
      <p class="cap-status long" aria-live="polite"></p>
      <p class="long">Founding 100 users get an invite automatically. Others are invited as space opens.</p>
    </form>
  </div></section>`;
}

/* ---------- EVENTS ---------- */
const EVENTS = [
  ['Dec 16, 2026','Bug Hunt Live 1','LinkedIn Live, 30 minutes','Croaky and Anurag walk a volunteer\'s staging app live and show what TestAIx finds.'],
  ['Jan 20, 2027','Bug Hunt Live 2','LinkedIn Live, 30 minutes','Second hunt. Theme: billing and plan changes.'],
  ['Jan 28, 2027','Chicago QA breakfast','Aurora or Naperville, IL. 20 to 30 people','Free breakfast for QA folks in the western suburbs, with one 15-minute live Journey Check. Croaky stickers included.'],
  ['Feb 17, 2027','Bug Hunt Live 3','LinkedIn Live, 30 minutes','Third hunt, plus "What Croaky ate in 90 days".']
];
function eventsPage() {
  return pageHero({crumb:'Events', title:'Bug Hunt Live. Bring your staging app.', lead:'Once a month, Croaky and Anurag walk a volunteer\'s staging app live, in 30 minutes, and show what TestAIx finds. Plus an in-person QA breakfast near Chicago.', art:`<div class="sketch-card">${ART.event()}</div>`, actions:`<a class="btn" href="/events?section=volunteer">Volunteer your app</a>`}) + `
  <section class="section white"><div class="wrap">
    <ol class="events">${EVENTS.map(([d,h,w,t])=>`<li class="rv"><span class="ev-date">${d}</span><div><p class="h2">${h}</p><p class="ev-where">${w}</p><p class="long">${t}</p></div></li>`).join('')}</ol>
    <p class="small rv" style="margin-top:16px">Dates can move. The Croak always has the latest.</p>
  </div></section>
  <section class="section" id="volunteer"><div class="wrap">${capture({list:'bug-hunt-volunteer', title:'Volunteer your staging app, or get reminders', text:'Leave your email and we\'ll send the next date and the volunteer form. Staging apps and synthetic data only.', button:'Count me in', fields:true})}</div></section>`;
}

/* ---------- CASE STUDIES ---------- */
function storiesPage() {
  return pageHero({crumb:'Customer stories', title:'Stories from the Founding 100', lead:'Our first customer stories are being written with the teams below. We\'d rather wait for real results than publish made-up ones.', art:`<div class="sketch-card">${ART.team()}</div>`, actions:`${go('pricing','Join the Founding 100')}${go('the-croak','Get them first in The Croak','btn outline')}`}) + `
  <section class="section white"><div class="wrap">
    <div class="rv head-row"><h1>Teams testing with TestAIx</h1><p class="sec-a">First case study planned for February 2027, along with "What Croaky ate in 90 days", our anonymized look at what founding users found.</p></div>
    <div class="logos rv" style="margin-top:8px">
      <span><img src="/assets/img/560e3b2ceff5.svg" alt="CreditLink"/></span><span><img src="/assets/img/b5031a5d8ca4.webp" alt=""/>OutFlo</span><span><img src="/assets/img/2aa17139abc5.svg" alt=""/>filtrat.io</span><span><img src="/assets/img/2520565912c1.svg" alt=""/>KaiaAI</span><span>AI-Coder</span><span>GoBro</span><span>Formidium</span><span>Coolie</span>
    </div>
  </div></section>`;
}

/* ---------- SIGNUP (replaces the old disclaimer-first flow) ---------- */
function startPage(params) {
  const plan = params.get('plan') || 'Free', journey = params.get('journey');
  const paid = plan==='Individual' ? '$39 a month (was $99)' : plan==='Team' ? '$99 a month (was $299)' : null;
  return `<section class="section"><div class="wrap start-grid">
    <div class="rv">
      <div class="lockup"><img src="/assets/img/1b0daaa37c39.svg" alt="TestAIx"/><span>by SentrAIx</span></div>
      <h1>${paid?`Start ${plan} at the Founding 100 price`:'Start free. Free forever.'}</h1>
      <p class="sec-a" style="margin-top:18px">${paid?`${plan} is ${paid} for the next ${CONFIG.founding.total} users, until ${CONFIG.offerEnds}. No per-seat fees.`:'Two applications and 500 execution credits, enough for 50 real test cases. No card, no time limit.'}${journey?` We'll start you on your ${SC_AREAS[journey]?.toLowerCase()||journey} journey.`:''}</p>
      <ul class="checks" style="margin-top:24px">${(paid?['Everything in Free','Daily or unlimited runs','Unlimited AI test case generation','An invite to The Pond']:['2 applications','15 pages explored a month','500 execution credits (50 test cases)','5 execution runs','Community support and Croaky']).map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>
    </div>
    <form class="form rv" data-start novalidate>
      <div class="cap-copy">${croakyImg('cap-frog','')}<div><p class="h2">Create your account</p><p class="long">One quick check before Croaky gets to work.</p></div></div>
      <label class="consent"><input type="checkbox" id="auth-ok"/> I'm authorized to test the applications I'll submit, and I'll use staging environments and test data. <a class="tcta sm" href="/disclaimer">Responsible use</a></label>
      <a class="btn" id="app-link" href="${LINKS.app}" target="_blank" rel="noopener" aria-disabled="true" ${track('signup_'+plan.toLowerCase())}>${paid?`Continue with ${plan}`:'Create my free account'}</a>
      <p class="long">Already have an account? ${ext(LINKS.app,'Log in','tcta sm')}</p>
      ${paid?'':`<p class="long">Want more? ${go('pricing','See Founding 100 pricing','tcta sm')}</p>`}
    </form>
  </div></section>`;
}

/* ---------- Croaky helper (on-site assistant, answers from QnA) ---------- */
const HELPER_EXTRA = [{q:'What is AppAIx? app builder internal tool Lovable Emergent', a:'AppAIx is our second product. You describe an internal app, an agent plans it with you, writes the code and hosts it with SSO, roles and two-person approval. It is open to SentrAIx customers first. New here? Ask for access on the contact page and pick AppAIx.'},
  {q:'What is Probe? exploratory testing edge cases break my app', a:'Probe is my favourite part of TestAIx. I try empty fields, odd dates, very long text, saving twice and cancelling halfway, then check whether the app still behaves. Every finding comes with steps and evidence. See /probe.'},
  {q:'How much does TestAIx cost? Price of the team plan, individual plan and enterprise', a:'Founding 100 pricing, until '+CONFIG.offerEnds+': Free is $0 forever, Individual is $39 a month (was $99), Team is $99 a month (was $299) and Enterprise is custom. No per-seat fees on any plan. See /pricing.'},
  {q:'What free tools do you have? Journey check scorecard checklist field guide', a:'Four, all free: Journey Check, the Journey Risk Scorecard, the AI-code release checklist and my Field Guide to Bugs. See /resources.'},
  {q:'How do I join the community, newsletter or Bug Hunt Live?', a:'The Croak is my weekly email (/the-croak). The Pond is the Founding 100 community (/the-pond). Bug Hunt Live is monthly on LinkedIn Live (/events).'}
];
const HELPER_STARTERS = ['Do you charge per seat?','Can I start free?','Does TestAIx replace our QA team?','Who is Croaky?'];
function helperHTML() {
  return `<button class="hlp-btn" type="button" aria-expanded="false" aria-controls="hlp" ${track('helper_open')}>${croakyImg('hlp-av','')}<span>Ask Croaky</span></button>
  <div class="hlp" id="hlp" role="dialog" aria-label="Ask Croaky" hidden>
    <div class="hlp-top">${croakyImg('hlp-av','')}<div><b>Ask Croaky</b><small>Answers from our QnA. Humans for everything else.</small></div><button type="button" class="hlp-x" aria-label="Close">×</button></div>
    <div class="hlp-log" aria-live="polite"><div class="hlp-msg bot">Ribbit. Ask me about pricing, the free plan, security or what I eat.</div></div>
    <div class="hlp-chips">${HELPER_STARTERS.map(q=>`<button type="button" class="tab">${q}</button>`).join('')}</div>
    <form class="hlp-form"><label class="sr" for="hlp-q">Your question</label><input id="hlp-q" placeholder="Type a question" autocomplete="off"/><button class="btn compact" type="submit">Ask</button></form>
  </div>`;
}

/* =====================================================================
   TEARDOWN LAYER: free tools, Flows cluster, evidence pack, compare hub,
   bug library, AI-builders page, agent helpers
   ===================================================================== */
const PRICES = { free:{apps:2, credits:500, price:0}, individual:{apps:3, credits:500, price:39, was:99}, team:{apps:10, credits:1000, price:99, was:299, extra:25} };
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const toolHero = (crumb, title, lead, art) => pageHero({crumb:`<a href="/resources">Free tools</a> / ${crumb}`, title, lead, art:`<div class="sketch-card">${art}</div>`, actions:`<a class="btn" href="/${location.pathname.slice(1)}?section=tool">Use the tool</a>`});
const privacyNote = `<p class="small tool-note">${icon('check')} Runs in your browser. Nothing you type is sent anywhere unless you ask for the emailed report.</p>`;
const download = (name, text, type='text/markdown') => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();}, 500); };

/* ---------- extra sketches ---------- */
ART.gauge = () => { start(501); return sk('0 0 560 360', `
  ${P('M100 280 A180 180 0 0 1 460 280','ink thick')}
  ${[0,1,2,3,4,5,6].map(i=>{const a=Math.PI*(1-i/6), x1=280+Math.cos(a)*180, y1=280-Math.sin(a)*180, x2=280+Math.cos(a)*160, y2=280-Math.sin(a)*160; return P(`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`,'ink');}).join('')}
  ${P('M280 280 L380 170','red')}<circle cx="280" cy="280" r="9" class="redfill"/>
  ${T(110,320,'not yet',22)}${T(410,320,'ship it',22,'ok-t')}${T(300,60,'ready to release?',26,'red-t',-3,'middle')}
`, 'A hand-drawn release readiness gauge'); };
ART.coins = () => { start(511); return sk('0 0 560 360', `
  ${[0,1,2,3,4,5,6,7].map(i=>person(70+i*40,330,.5,{hair:['long','bun','short'][i%3]})).join('')}
  ${[0,1,2,3,4,5,6,7].map(i=>P(circ(70+i*40,170,13),'ink')).join('')}${T(110,130,'per seat',24,'',-2)}
  ${P('M380 170 L380 330','ink')}${P(circ(450,190,30),'okline')}${T(450,198,'$99',22,'ok-t',0,'middle')}${T(400,130,'per app',24,'ok-t',-2)}
`, 'Eight coins above eight people, against one coin for the whole team'); };
ART.flowmap = () => { start(521); const N=[[90,90,'signup'],[260,70,'pay'],[430,100,'upgrade'],[160,220,'invite'],[340,230,'roles'],[480,250,'reset']];
  return sk('0 0 560 330', `${[[0,1],[1,2],[0,3],[3,4],[2,4],[4,5]].map(([a,b])=>P(wl(N[a][0],N[a][1],N[b][0],N[b][1],8),'ink thin')).join('')}
  ${N.map(([x,y,t],i)=>`${P(circ(x,y,30),i==1?'red':'ink')}${T(x,y+6,t,20,i==1?'red-t':'',0,'middle')}`).join('')}${T(60,310,'test the money paths first',24,'red-t',-2)}`, 'A hand-drawn map of the flows in an app, with payment circled'); };
ART.story = () => { start(531); return sk('0 0 560 360', `
  <path d="${rr(60,40,280,120,10)}" class="ink" style="fill:#fff"/>${T(80,80,'As a member,',22)}${T(80,108,'I want to upgrade',22)}${T(80,136,'so I get exports.',22)}
  ${P('M340 110 C 390 110, 400 180, 420 200','ink')}${head(420,200,60)}
  <path d="${rr(250,210,270,120,10)}" class="ink" style="fill:#fff"/>
  ${[0,1,2].map(i=>`${P(rr(270,232+i*30,16,16,3),'ink')}${P(`M273 ${240+i*30} l5 6 l9 -11`,'okline')}${P(scrib(298,240+i*30,190,1,0),'ink thin')}`).join('')}
`, 'A user story turning into a checklist of test cases'); };
ART.postmortem = () => { start(541); return sk('0 0 560 360', `
  <path d="${rr(140,30,280,300,6)}" class="ink" style="fill:#fff"/>${T(160,70,'Postmortem',26)}
  ${['10:02 merged','10:31 caught','10:40 held','14:05 shipped'].map((t,i)=>`<circle cx="176" cy="${112+i*44}" r="6" class="${i==1?'redfill':'navyfill'}"/>${T(194,118+i*44,t,22)}`).join('')}
  ${T(430,250,'no blame,',24,'red-t',-5)}${T(430,280,'just fixes',24,'red-t',-5)}
`, 'A postmortem page with a short timeline'); };

/* ---------- 1. Release readiness score ---------- */
const RR_Q = [
  ['Flows','The flows touched by this release are written down by name'],
  ['Flows','Signup to first value ran end to end on staging'],
  ['Flows','Billing or plan changes ran end to end, if this release touches money'],
  ['Flows','Each role your app has was checked, not only admin'],
  ['Evidence','Failures come with screenshots and steps'],
  ['Evidence','Skipped or untested paths are listed, not hidden'],
  ['Evidence','Someone looked at test results, not just the green badge'],
  ['Process','Code written by AI tools was read by a person who did not prompt it'],
  ['Process','There is a rollback plan you could run in 15 minutes'],
  ['Process','Support knows what changed and what to watch for'],
  ['Ownership','One named person makes the ship or hold call'],
  ['Ownership','Nobody is shipping on a Friday afternoon without a reason']
];
function readinessPage() {
  return toolHero('Release readiness score','Is this release ready to ship?','Twelve questions about the release in front of you. Get a score out of 100, the weak spots by area and Croaky\'s verdict. Free, no signup.', ART.gauge()) + `
  <section class="section white" id="tool"><div class="wrap sc-wrap">
    <form class="sc rv" data-quiz="readiness">
      ${RR_Q.map(([a,q],i)=>`<fieldset class="sc-q"><legend><span class="sc-n">${i+1} of ${RR_Q.length}</span><span class="sc-area">${a}</span>${q}</legend>
        <div class="tabs">${[['2','Yes'],['1','Partly'],['0','No']].map(([v,l])=>`<label class="tab sc-opt"><input type="radio" name="q${i}" value="${v}"/>${l}</label>`).join('')}</div></fieldset>`).join('')}
      <div><button class="btn" type="submit" data-track="readiness_submit">Score my release</button><p class="cap-status long" aria-live="polite"></p></div>
      ${privacyNote}
    </form>
    <div class="sc-result" data-quiz-result hidden></div>
  </div></section>
  <section class="section"><div class="wrap">${toolsGrid('release-readiness-score')}</div></section>`;
}

/* ---------- 2. QA cost calculator ---------- */
function costPage() {
  const f = (id, label, val, min, max, step, hint, pre='') => `<label class="fld cc-f" for="${id}"><span>${label}</span><span class="cc-in">${pre?`<em>${pre}</em>`:''}<input id="${id}" type="number" inputmode="decimal" value="${val}" min="${min}" max="${max}" step="${step}"/></span>${hint?`<small>${hint}</small>`:''}</label>`;
  return toolHero('QA cost calculator','What does testing your app really cost?','Compare a per-seat testing tool, a QA contractor and TestAIx for your team. You type your own numbers, we apply our published prices.', ART.coins()) + `
  <section class="section white" id="tool"><div class="wrap cc">
    <form class="form rv cc-form" data-cost>
      <p class="h2">Your team</p>
      ${f('cc-people','People who need access','8',1,500,1,'Testers, developers, PMs and support leads')}
      ${f('cc-apps','Apps or projects to test','2',1,50,1)}
      ${f('cc-runs','Test case runs a month','120',0,100000,10,'One run of one test case. Ten credits each on TestAIx.')}
      <p class="h2" style="margin-top:8px">What you compare against</p>
      ${f('cc-seat','Per-seat tool price, per person a month','50',0,2000,1,'Use the quote you have. We don\'t guess other vendors\' prices.','$')}
      ${f('cc-rate','QA contractor hourly rate','45',0,500,1,'','$')}
      ${f('cc-hours','Contractor hours a week','10',0,80,1,'Manual regression before releases')}
      ${privacyNote}
    </form>
    <div class="cc-out rv" aria-live="polite" data-cost-out></div>
  </div></section>
  <section class="section"><div class="wrap">${toolsGrid('qa-cost-calculator')}</div></section>`;
}
function testaixPlanFor(apps, runs) {
  const credits = runs * 10;
  if (apps <= PRICES.free.apps && credits <= PRICES.free.credits) return {name:'Free', monthly:0, note:'Fits the free plan.'};
  if (apps <= PRICES.individual.apps && credits <= PRICES.individual.credits) return {name:'Individual', monthly:PRICES.individual.price, note:'Founding 100 price.'};
  if (apps <= PRICES.team.apps) { const extra = Math.max(0, Math.ceil((credits - PRICES.team.credits)/1000)); return {name:'Team', monthly:PRICES.team.price + extra*PRICES.team.extra, note: extra?`Founding 100 price plus ${extra} block${extra>1?'s':''} of 1,000 extra credits at $25.`:'Founding 100 price.'}; }
  return {name:'Enterprise', monthly:null, note:'More than 10 apps. Enterprise is priced on your requirements.'};
}

/* ---------- 3. Critical flow mapper ---------- */
const APP_TYPES = {saas:'B2B SaaS', fintech:'Fintech or payments', ecom:'E-commerce', market:'Marketplace', health:'Healthcare portal', aibuilt:'AI-built MVP (Lovable, Bolt, Cursor, Replit)'};
const FEATURES = [['subs','Subscriptions or paid plans'],['trial','Free trials'],['team','Teams and invites'],['roles','More than one user role'],['sso','SSO or social login'],['coupons','Coupons or promo codes'],['uploads','File uploads'],['email','Emails users must click (verify, invite, reset)'],['tenants','Several customer organizations in one app'],['money','Users send or receive money']];
const FLOW_LIB = [
  ['Signup to first value',['*'],[],'signup-onboarding',10,'If new users never reach the product, nothing else matters.'],
  ['Login and session expiry',['*'],[],'password-reset-sso',7,'Every user hits it every day.'],
  ['Password reset',['*'],['email'],'password-reset-sso',6,'Locked-out users become support tickets fast.'],
  ['SSO and social login',[],['sso'],'password-reset-sso',8,'One provider change can lock out a whole customer.'],
  ['Email verification link',[],['email'],'signup-onboarding',7,'Links expire, land in spam or open the wrong account.'],
  ['Pay and unlock the plan',['saas','aibuilt'],['subs'],'billing-subscriptions',10,'Payment succeeds, access doesn\'t change. The classic.'],
  ['Upgrade, downgrade and proration',[],['subs'],'upgrade-downgrade',9,'Mid-cycle changes are where invoices go wrong.'],
  ['Trial to paid conversion',[],['trial'],'billing-subscriptions',9,'Trials quietly die when the end date is off by a day.'],
  ['Cancel and access removal',[],['subs'],'upgrade-downgrade',7,'Customers keep or lose features at the wrong time.'],
  ['Invite a teammate',[],['team'],'invites-roles-permissions',8,'Expired or resent invites strand new users.'],
  ['Role and permission boundaries',[],['roles'],'invites-roles-permissions',9,'A member opening an admin page is a security problem.'],
  ['Tenant isolation in search and lists',[],['tenants'],'invites-roles-permissions',10,'One customer seeing another\'s data ends deals.'],
  ['Checkout with tax and shipping',['ecom','market'],[],'checkout',10,'Every broken checkout is lost revenue, today.'],
  ['Promo codes and discounts',[],['coupons'],'checkout',7,'Codes stack, apply twice or fail silently.'],
  ['Declined card and retry',['ecom','market','saas'],['subs','money'],'checkout',8,'The retry is where double charges hide.'],
  ['Send money and confirm',['fintech'],['money'],'checkout',10,'"Sent" must mean settled. Trust depends on it.'],
  ['Add payee or bank account',['fintech'],['money'],'signup-onboarding',8,'Validation gaps here become fraud or failed transfers.'],
  ['Seller listing to buyer purchase',['market'],[],'checkout',9,'Two sides of the marketplace must agree on every order.'],
  ['Book an appointment',['health'],[],'checkout',9,'Lost bookings are noticed by patients first.'],
  ['Patient intake form',['health'],['uploads'],'signup-onboarding',8,'Long forms break on save and resume.'],
  ['File upload and processing',[],['uploads'],'signup-onboarding',6,'Large or odd files fail without a clear error.'],
  ['First deploy of AI-generated flows',['aibuilt'],[],'signup-onboarding',9,'Code you didn\'t write line by line needs its paths walked.']
];
function flowMapperPage() {
  return toolHero('Critical flow mapper','What should you test first in your app?','Pick your app type and what it does. Get the ten flows most likely to cost you money or trust, ranked, with a reason for each.', ART.flowmap()) + `
  <section class="section white" id="tool"><div class="wrap grid2" style="align-items:start">
    <form class="form rv" data-mapper>
      <p class="h2">Your app</p>
      <div class="tabs" role="radiogroup" aria-label="App type">${Object.entries(APP_TYPES).map(([k,v],i)=>`<label class="tab sc-opt"><input type="radio" name="type" value="${k}" ${i?'':'checked'}/>${v}</label>`).join('')}</div>
      <p class="h2" style="margin-top:10px">It has</p>
      <div class="fm-feats">${FEATURES.map(([k,v],i)=>`<label class="ck-item"><input type="checkbox" name="f" value="${k}" ${i<4||k==='email'?'checked':''}/><span>${v}</span></label>`).join('')}</div>
      ${privacyNote}
    </form>
    <div class="rv" data-mapper-out aria-live="polite"></div>
  </div></section>
  <section class="section"><div class="wrap">${toolsGrid('critical-flow-mapper')}</div></section>`;
}

/* ---------- 4. Test case writer ---------- */
const TCW_RULES = [
  [/upgrad|plan|subscri|pro\b|premium|billing|pay|checkout|purchase|buy/i,'money'],
  [/invit|teammate|member|team/i,'invite'],
  [/role|admin|permission|access|owner/i,'roles'],
  [/log ?in|sign ?in|sso|password|reset|session/i,'auth'],
  [/sign ?up|register|onboard|create (an )?account|workspace/i,'signup'],
  [/cancel|downgrad|refund|delete|remove/i,'cancel'],
  [/upload|file|import|attach/i,'upload'],
  [/search|filter|list|report|export/i,'data']
];
const TCW_EXTRA = {
  money:[['Payment unlocks the plan','Pay with a test card. Check the plan badge and one paid-only feature, not just the receipt.'],['Declined card','Use a test card that declines. Expect a clear error and no change to the plan.'],['Double click on Pay','Click Pay twice on a slow connection. Expect exactly one charge.']],
  invite:[['Invite link works once','Accept the invite from a fresh browser. Using the same link again should not create a second account.'],['Expired invite','Open an invite after it expires. Expect a clear message and a way to request a new one.']],
  roles:[['Member cannot reach admin pages','Log in as a member and open each admin URL directly. Expect "access denied", not the page.'],['Role change takes effect','Change a user\'s role and reload. Their access should change without logging out and in.']],
  auth:[['Wrong password','Expect a clear error, no hint about which part was wrong, and no lockout after one try.'],['Reset link used twice','Use a reset link, then try it again. The second use should fail.']],
  signup:[['Duplicate email','Sign up with an email that already has an account. Expect a helpful message, not a second account.'],['Lands in a usable state','After signup, the user sees their workspace with the right owner and default settings.']],
  cancel:[['Access after cancel','Cancel, then check access before and after the paid period ends.'],['Undo window','If there is an undo or grace period, check it actually restores the previous state.']],
  upload:[['Large and odd files','Upload the largest allowed file and one just over the limit. Expect a clear error for the second.']],
  data:[['Other customers\' data','Search and filter from two test organizations. Results must never cross over.']]
};
function parseStory(s) {
  const t = s.replace(/\s+/g,' ').trim();
  const m = t.match(/as an? ([^,]+?),? i (?:want|need|would like) (?:to )?(.+?)(?:,? so (?:that )?(.+?))?[.!]?$/i);
  return m ? {actor:m[1].trim(), action:m[2].trim(), why:(m[3]||'').trim()} : {actor:'user', action:t.replace(/[.!]$/,''), why:''};
}
function writeCases(story, crit) {
  const {actor, action, why} = parseStory(story);
  const tags = [...new Set(TCW_RULES.filter(([re])=>re.test(story)).map(([,k])=>k))];
  const cases = [
    ['Happy path', `Log in as a ${actor}. ${action.charAt(0).toUpperCase()+action.slice(1)}. Expect it to succeed${why?` and the ${actor} to ${why}`:''}. Capture a screenshot of the final screen.`],
    ['Wrong or missing input', `Try to ${action} with a required field empty or invalid. Expect a clear error next to the field, and nothing saved.`],
    ['Not allowed', `Log in as a user who should not be able to ${action}. Expect the option to be hidden or refused, not just greyed out.`],
    ['Back, refresh, retry', `Halfway through, press back or refresh, then finish. Expect no duplicate records and no stuck state.`]
  ];
  tags.forEach(k => (TCW_EXTRA[k]||[]).forEach(c => cases.push(c)));
  crit.split('\n').map(x=>x.replace(/^[-*\d.\s]+/,'').trim()).filter(Boolean).forEach(x => cases.push(['Acceptance: '+x.slice(0,48)+(x.length>48?'...':''), `Check that ${x.charAt(0).toLowerCase()+x.slice(1)}. Record what you saw.`]));
  return {actor, action, tags, cases};
}
function testWriterPage() {
  return toolHero('Test case writer','Turn a user story into test cases','Paste a user story and any acceptance criteria. Get plain-English test cases, including the unhappy paths people forget. Copy them or download them as Markdown.', ART.story()) + `
  <section class="section white" id="tool"><div class="wrap grid2" style="align-items:start">
    <form class="form rv" data-tcw>
      <label class="fld">User story<textarea name="story" rows="4">As a member, I want to upgrade to the Pro plan so that I can export reports.</textarea></label>
      <label class="fld">Acceptance criteria (optional, one per line)<textarea name="crit" rows="4">Pro features unlock right after payment
The receipt email shows the Pro plan</textarea></label>
      <button class="btn" type="submit" data-track="tcw_submit">Write my test cases</button>
      <p class="small">Pattern-based, not AI: it reads the story's structure and keywords and applies a library of common failure cases. TestAIx writes cases from your running app instead.</p>
      ${privacyNote}
    </form>
    <div class="rv" data-tcw-out aria-live="polite"></div>
  </div></section>
  <section class="section"><div class="wrap">${toolsGrid('test-case-writer')}</div></section>`;
}

/* ---------- 5. Release postmortem template ---------- */
function postmortemPage() {
  return toolHero('Release postmortem template','A release postmortem you can fill in','Write it while it\'s fresh. Fill in the blanks, watch the document build itself, then download it for Word or as Markdown. Blameless by design.', ART.postmortem()) + `
  <section class="section white" id="tool"><div class="wrap pm">
    <form class="form rv" data-pm>
      <div class="row2"><label class="fld">Incident title<input name="title" value="Paid upgrades stayed on Free"/></label><label class="fld">Date<input name="date" type="date"/></label></div>
      <div class="row2"><label class="fld">Severity<select name="sev"><option>SEV1, customers blocked</option><option selected>SEV2, a key flow broken</option><option>SEV3, minor or caught early</option></select></label><label class="fld">Owner<input name="owner" placeholder="Name of the release owner"/></label></div>
      <label class="fld">Customer impact<textarea name="impact" rows="2">Customers who upgraded between 9:00 and 12:05 kept Free plan access. 4 support tickets.</textarea></label>
      <div class="fld"><span>Timeline</span><div data-pm-rows></div><button type="button" class="btn outline compact" data-pm-add>Add a timeline entry</button></div>
      <label class="fld">Root cause<textarea name="cause" rows="2">The billing webhook refactor stopped updating the account plan after a successful payment.</textarea></label>
      <label class="fld">What caught it, and what should have<textarea name="caught" rows="2">Support tickets caught it. An end-to-end upgrade run on staging would have caught it before release.</textarea></label>
      <label class="fld">Action items (one per line, "owner: action")<textarea name="actions" rows="3">Engineering: add the upgrade journey to pre-release runs
QA lead: add billing to the release checklist</textarea></label>
      ${privacyNote}
    </form>
    <div class="rv pm-out">
      <div class="pm-doc" data-pm-doc></div>
      <div class="actions" style="margin-top:16px"><button class="btn" type="button" data-pm-doc-dl data-track="pm_download_doc">Download for Word</button><button class="btn outline" type="button" data-pm-md-dl>Download Markdown</button><button class="btn outline" type="button" data-pm-copy>Copy</button></div>
      <p class="cap-status long" data-pm-status aria-live="polite"></p>
    </div>
  </div></section>
  <section class="section"><div class="wrap">${toolsGrid('release-postmortem-template')}</div></section>`;
}

/* ---------- Flows cluster ---------- */
const FLOWS = [
  {k:'signup-onboarding', ic:'people', t:'Signup and onboarding testing', short:'Signup and onboarding', lead:'Trials die quietly when signup works but the first useful screen doesn\'t. Test the whole path from "Create account" to first value.',
   breaks:[['Verification link lands on a 404','The email arrives, the link is wrong, and the user never comes back.'],['Workspace never created','Signup says success but the account has nothing in it.'],['Wrong owner or defaults','The new user isn\'t the owner, or settings start in the wrong state.'],['Duplicate account on retry','A slow form plus a second click creates two accounts.'],['Onboarding steps skip or repeat','Refresh mid-way and the checklist resets or jumps ahead.']],
   steps:['Sign up with a fresh test email','Open the verification email and click the link from a new browser','Complete each onboarding step, refreshing once halfway','Check the workspace, owner and default settings'],
   test:`Sign up as a new user with a test email.
Open the verification email and click the link.
Expect to land on the workspace, signed in.
Expect the new user to be the workspace owner.
Refresh during onboarding step 2.
Expect to stay on step 2, not start over.`,
   faq:[['How long does a signup test take to set up?','About ten minutes: a staging URL, a test email inbox and the rules for what TestAIx may touch.'],['Can TestAIx read verification emails?','It works with test inboxes you provide for staging. It never uses real customer inboxes.'],['What if signup uses a CAPTCHA?','Turn it off or use a test key on staging. TestAIx doesn\'t bypass CAPTCHAs.'],['Does it test onboarding emails too?','It checks that emails arrive and their links work, within the test inboxes you set up.'],['Is this only for B2B SaaS?','No. Any web app with a signup journey works, including AI-built apps.']]},
  {k:'billing-subscriptions', ic:'card', t:'Billing and subscription testing', short:'Billing and subscriptions', lead:'Payment succeeded. Plan stayed Free. Test the path from checkout to access, whichever billing provider your staging app uses.',
   breaks:[['Payment succeeds, plan stays Free','The charge goes through but access never changes.'],['Proration is wrong','Mid-cycle upgrades charge the full price, or nothing.'],['Webhook retried twice','A retry creates a second subscription or a second charge.'],['Downgrade keeps premium features','The customer pays less and keeps everything.'],['Invoice email missing or wrong','The receipt shows the old plan, or never arrives.']],
   steps:['Choose a paid plan as a test user','Pay with a test-mode card','Check the plan badge and one paid-only feature','Change plan mid-cycle and compare the invoice to the pricing page'],
   test:`Log in as a member on the Free plan.
Choose the Pro plan and pay with a test card.
Expect the plan badge to read "Pro" within 30 seconds.
Expect the Export button to work.
Expect a receipt email that names the Pro plan.`,
   faq:[['Does it work with Stripe, Chargebee or Paddle?','TestAIx tests through the browser, so it works with whichever provider your staging app uses, as long as staging runs in test mode.'],['Will it charge real cards?','No. Test cards only. Real payment methods are blocked in your scope rules.'],['Can it test proration?','Yes, if your staging billing supports test clocks or time travel. Otherwise it checks the invoice amounts it can see.'],['What counts as an execution?','One run of one test case uses 10 credits, so a five-step billing test run once is 10 credits.'],['Who approves a billing test change?','A named person on your team. TestAIx proposes changes and never ships anything.']]},
  {k:'invites-roles-permissions', ic:'lock', t:'Invites, roles and permissions testing', short:'Invites, roles and permissions', lead:'The invite that gave admin to everyone. Test every role, every invite state and every door that should stay shut.',
   breaks:[['Member opens admin pages','Typing the admin URL directly loads the page.'],['Invite expires too soon','The link dies before the email reaches a slow inbox.'],['Invite grants the wrong role','Everyone joins as admin, or as nothing.'],['Role change needs a re-login','Access doesn\'t change until the user signs out.'],['Tenant data leaks','Search in one organization returns another\'s records.']],
   steps:['Log in as each test role','Try every admin URL directly as a member','Send, resend and expire an invite, then accept from a fresh browser','Search from two test organizations and compare results'],
   test:`Log in as member@yourapp.test.
Open /admin/billing directly.
Expect "Access denied", not the billing page.
Invite new@yourapp.test as a viewer.
Accept from a fresh browser.
Expect the viewer cannot edit any project.`,
   faq:[['How many roles can I test?','As many as you create test logins for. Most teams start with admin, member and viewer.'],['Does it test tenant isolation?','Yes, with two or more test organizations you set up on staging.'],['Can it find permission bugs I didn\'t list?','It tries the admin URLs it discovers while exploring, then reports what loaded.'],['Is this a security test?','It checks your app\'s intended permissions. It isn\'t a penetration test.'],['Who sees the results?','Your whole team. There are no seat licenses.']]},
  {k:'checkout', ic:'cart', t:'Checkout testing', short:'Checkout', lead:'Every broken checkout is revenue lost today. Test cart to confirmation, including the declined card and the second click on "Pay".',
   breaks:[['Double charge on retry','A timeout plus a second click charges twice.'],['Promo codes stack','A code applies twice or combines with one it shouldn\'t.'],['Tax or shipping wrong','The total changes between cart and payment.'],['Declined card shows a blank page','The customer has no idea what happened.'],['Confirmation never arrives','The order exists, the email doesn\'t.']],
   steps:['Add items and go to checkout','Apply each test promo code, twice','Pay with a declining test card, then a working one','Check the order record and confirmation email'],
   test:`Add two items to the cart.
Apply code WELCOME10. Apply it again.
Expect the discount once.
Pay with the declining test card.
Expect a clear error and the cart intact.
Pay with the working test card.
Expect one order and one confirmation email.`,
   faq:[['Does it work for marketplaces?','Yes. Test both sides with separate buyer and seller test logins.'],['Can it test shipping rules?','It checks totals against the addresses you give it in the test data.'],['Will it place real orders?','No. Staging and test payment methods only.'],['What about slow networks?','It can retry steps on a slow connection to catch double submits.'],['How often should checkout run?','Before every release, plus a daily scheduled run on paid plans.']]},
  {k:'upgrade-downgrade', ic:'adapt', t:'Plan upgrade and downgrade testing', short:'Upgrades and downgrades', lead:'Customers change plans mid-month. Test that access, invoices and limits all change together, and at the right time.',
   breaks:[['Downgrade removes access early','Features vanish today instead of at period end.'],['Upgrade limits don\'t lift','The plan says Team, the limits still say Free.'],['Proration surprise','The invoice doesn\'t match the pricing page.'],['Cancel keeps billing','The subscription ends, the charges don\'t.'],['Reactivation fails','A cancelled customer can\'t come back.']],
   steps:['Upgrade a test account mid-cycle','Check limits and features straight away','Downgrade and check access before and after period end','Cancel, then reactivate'],
   test:`Log in as an owner on the Team plan.
Downgrade to Individual.
Expect Team features to remain until the period ends.
Advance to the period end on staging.
Expect the project limit to drop to 3.`,
   faq:[['Can it advance time?','If your staging billing supports test clocks. Otherwise it checks what it can see today.'],['Does it check limits, not just badges?','Yes. Tests can try to exceed a limit and expect the right message.'],['What about annual plans?','Same journeys, with the annual test prices you configure.'],['Can I approve test changes?','Yes. A named person on your team approves changes before they become part of the suite.'],['Is there a free way to start?','Yes. The free plan includes 50 test cases\' worth of credits.']]},
  {k:'password-reset-sso', ic:'key', t:'Password reset and SSO login testing', short:'Password reset and SSO', lead:'Locked-out users become tickets fast. Test login, reset, session expiry and SSO before a provider change locks out a customer.',
   breaks:[['Reset link works twice','A used link still logs someone in.'],['Session survives logout','Another tab stays signed in.'],['SSO redirect loops','The provider sends users back and forth forever.'],['Wrong account after reset','The reset logs into a different account.'],['Expired session loses work','The user is logged out mid-form with no warning.']],
   steps:['Request a reset and use the link','Try the same link again','Log out in one tab and keep clicking in another','Sign in through each SSO test connection'],
   test:`Request a password reset for member@yourapp.test.
Open the link and set a new password.
Open the same link again.
Expect "This link has expired".
Log out in tab one.
Expect tab two to ask for login on the next click.`,
   faq:[['Does it work with Okta, Entra ID or Google?','With SSO test connections on staging, yes. Use a development instance of your identity provider.'],['Will it see real passwords?','No. Test logins only, set up in your scope.'],['Can it test MFA?','Only where your staging setup provides test codes. It never bypasses real MFA.'],['How do sessions get tested?','By opening several tabs and checking what happens after logout or expiry.'],['Is login testing on the free plan?','Yes, within the free plan\'s credits.']]}
];
function flowsHubPage() {
  return pageHero({crumb:'Flows', title:'Test the flows that make you money', lead:'Signup, billing, invites, checkout, plan changes and login. One page per flow: what breaks, how TestAIx tests it, a sample test and what your reviewer sees.', art:`<div class="sketch-card">${ART.flowmap()}</div>`, actions:`${go('critical-flow-mapper','Find your top 10 flows')}${go('start','Start free','btn outline')}`}) + `
  <section class="section white"><div class="wrap"><div class="tools">${FLOWS.map(f=>`<a class="tool rv" href="/flows/${f.k}">${di(f.ic,'lg')}<p class="h2">${f.short}</p><p class="long">${f.breaks[0][0]}. ${f.breaks[1][0]}. And three more.</p><span class="gate">See the flow</span></a>`).join('')}</div></div></section>`;
}
function flowPage(f) {
  return pageHero({crumb:'<a href="/flows">Flows</a> / '+f.short, title:f.t, lead:f.lead, art:`<div class="sketch-card">${ART.gaps()}</div>`, actions:`<a class="btn" href="/journey-check" data-track="flow_cta_${f.k}">Test your ${f.short.toLowerCase().split(' ')[0]} flow free</a><a class="btn outline" href="/evidence-pack">See a sample evidence pack</a>`}) + `
  <section class="section white"><div class="wrap">
    <div class="rv head-row"><h1>What breaks</h1><p class="sec-a">Five failure modes we see in this flow. Every one passes unit tests.</p></div>
    <div class="fcards">${f.breaks.map(([h,t],i)=>`<article class="fcard rv"><div class="fc-top"><span class="fc-no">No. ${String(i+1).padStart(2,'0')}</span>${sk('0 0 60 60', bug(30,30,1.6,true), '')}</div><p class="h2">${h}</p><p class="long">${t}</p></article>`).join('')}</div>
  </div></section>
  <section class="section"><div class="wrap grid2" style="align-items:start">
    <div class="rv"><h1>How TestAIx tests it</h1>${notes(f.steps.map((s,i)=>[s,['TestAIx records a screenshot for this step.','Each step\'s network calls are kept with the run.','Uncertain results are flagged for a person.','The reviewer sees expected and actual side by side.'][i]]))}</div>
    <div class="rv"><p class="sec-b">A sample test, in plain English</p><pre class="code plain"><code>${f.test}</code></pre><p class="small" style="margin-top:8px">No framework, no selectors. TestAIx keeps it working when the UI changes, and asks before changing it.</p></div>
  </div></section>
  <section class="section white"><div class="wrap grid2">
    <div class="rv"><h1>What your reviewer sees</h1><p class="sec-a" style="margin-top:18px">Screenshots per step, the network clues and a clear expected-versus-found line. A named person holds or releases. TestAIx never ships anything.</p><div class="actions">${go('evidence-pack','Click through a sample evidence pack')}</div></div>
    <div class="rv">${UI.investigate()}</div>
  </div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>${f.short} testing questions</h1></div><div class="faq rv">${f.faq.map(([q,a])=>`<details><summary>${q}</summary><p class="sec">${a}</p></details>`).join('')}</div></div></section>
  ${ctaBand(`Test your ${f.short.toLowerCase()} flow free.`, 'The free plan is free forever: two applications and enough credits for 50 real test cases.')}`;
}

/* ---------- Evidence pack (interactive sample) ---------- */
const EP = [
  {s:'Open /signup', t:'0.8s', ok:1, scr:['Create your workspace','Work email','Workspace name'], net:['200 GET /signup'], note:'Page loaded with the expected form.'},
  {s:'Create workspace as member@acme.test', t:'2.1s', ok:1, scr:['Workspace created','Acme QA','Owner: member@acme.test'], net:['201 POST /workspaces','200 GET /dashboard'], note:'Owner assigned correctly.'},
  {s:'Choose the Pro plan', t:'1.4s', ok:1, scr:['Choose a plan','Free $0','Pro $49 (Acme\'s price)'], net:['200 GET /plans'], note:'Pro plan selected.'},
  {s:'Pay with test card ending 4242', t:'3.2s', ok:1, scr:['Payment received','Pro plan','Receipt sent'], net:['200 POST /billing/charge','200 POST /webhooks/billing'], note:'Charge succeeded in test mode.'},
  {s:'Expect plan badge "Pro"', t:'30s', ok:0, scr:['Dashboard','Plan: Free','Exports locked'], net:['200 GET /account','entitlement.plan = "free"'], note:'Expected "Pro". Found "Free" after 30 seconds. The webhook returned 200, but the account plan never changed.'},
  {s:'Open Pro-only export', t:'skipped', ok:-1, scr:['Skipped','',''], net:[], note:'Skipped because step 5 failed. Listed so nobody assumes it passed.'}
];
function evidencePage() {
  return pageHero({crumb:'Evidence pack', title:'Click through a real-looking evidence pack', lead:'This is what your team gets after every run: each step, what TestAIx saw, the network clues and a decision that belongs to a person. Sample data from a fictional app.', art:`<div class="sketch-card">${ART.filmstrip ? ART.filmstrip() : ART.s4()}</div>`, actions:`<a class="btn" href="/evidence-pack?section=pack">Open the pack</a>${go('start','Start free','btn outline')}`}) + `
  <section class="section white" id="pack"><div class="wrap">
    <div class="ep rv" data-ep>
      <div class="ep-top"><b>Run #218 · Upgrade to Pro</b><span class="small">staging.acme.test · Chrome · member role</span><span class="pill bad" data-ep-status>Needs your call</span></div>
      <div class="ep-body">
        <ol class="ep-steps">${EP.map((e,i)=>`<li><button type="button" data-ep-i="${i}" aria-pressed="${i===4}" class="${e.ok===1?'ok':e.ok===0?'bad':'skip'}"><i></i><span>${i+1}. ${e.s}</span><small>${e.t}</small></button></li>`).join('')}</ol>
        <div class="ep-view" data-ep-view aria-live="polite"></div>
      </div>
      <div class="ep-decide"><span class="ui-av big">QA</span><div><b>Release owner: QA lead</b><small data-ep-decided>No decision yet</small></div><div class="ep-btns"><button type="button" class="btn compact" data-ep-hold>Hold release</button><button type="button" class="btn outline compact" data-ep-ship>Ship anyway</button></div></div>
    </div>
    <p class="small" style="margin-top:12px">Illustrative sample. Acme Cloud and its $49 Pro plan are fictional.</p>
  </div></section>
  ${ctaBand('Get an evidence pack for your own app.', 'Run your first journey on the free plan. No card, no time limit.')}`;
}

/* ---------- Compare hub ---------- */
const VS = [
  {k:'playwright', t:'TestAIx vs writing Playwright tests yourself', short:'Writing Playwright yourself', date:'November 18, 2026',
   lead:'Playwright is an excellent framework. The question is whether your team has the hours to write and maintain the tests. Here\'s an honest comparison.',
   rows:[['Who writes the tests','Your engineers, in code','TestAIx drafts them from your running app; you approve'],['Upkeep when the UI changes','Someone updates selectors','TestAIx revisits affected tests and asks before changing them'],['Evidence','Traces and screenshots, if you configure them','Screenshots, steps and network clues on every run'],['Cost','Free framework, paid in engineering hours','Free plan, then $39 or $99 a month at launch, no seats'],['Control and flexibility','Total. Anything code can do','Within web journeys and your scope rules'],['CI/CD','First-class','On the roadmap; runs start from TestAIx or a schedule today']],
   when:['You have engineers with time to own a test suite','You need custom logic, mocks or non-browser checks','You test in CI on every commit today'],
   us:['You ship weekly with zero to three QA people','You want signup, billing and permissions covered this week','You want evidence a non-engineer can read'],
   migrate:['Keep your existing Playwright tests running','Point TestAIx at the flows nobody covers yet, usually billing and permissions','Compare what each catches over two releases','Keep both, or retire what you don\'t need']},
  {k:'manual-qa-contractor', t:'TestAIx vs hiring a manual QA contractor', short:'A manual QA contractor', date:'November 18, 2026',
   lead:'A good contractor brings judgment and curiosity, and TestAIx doesn\'t replace that. It does take the repetitive pre-release click-through off their plate.',
   rows:[['Pre-release regression','Hours of clicking each release','Runs on demand or on a schedule'],['Exploratory testing','Strong. People are good at this','Not the goal. TestAIx frees time for it'],['Evidence','Notes and screenshots, varies by person','Same format every run'],['Cost','Hourly, grows with release frequency','Flat monthly plan, no seats'],['Availability','Working hours and time zones','Whenever you run it'],['Judgment on what matters','Yes','No. Your team decides']],
   when:['You need exploratory testing and product judgment','Your app changes so much that scripted checks don\'t help yet','You need someone to talk to customers about bugs'],
   us:['The same flows get clicked through every release','You release more often than a contractor can keep up with','You want the contractor\'s hours spent on harder problems'],
   migrate:['List the flows your contractor repeats every release','Run those in TestAIx for two releases','Move the contractor\'s hours to exploratory work','Keep both. That\'s the point of no seat pricing']}
];
const VS_NEXT = ['mabl','QA Wolf','Momentic','testRigor','TestMu AI (Kane AI)','Octomind'];

/* ---------- competitor comparisons (checked December 8, 2026) ---------- */
const VS_DATE = 'December 8, 2026';
const VS_US = {price:'Free, then $39 a month (Individual) or $99 a month for the whole team at launch', model:'Flat monthly plan per team. No seats, no agents, no metered steps', free:'Free forever: 2 apps, 15 pages explored, 50 test cases. Tests stay private', make:'Croaky explores your running app and drafts journey tests. Your team approves', platforms:'Web journeys in a real browser'};
const VS_COMP = [
  {k:'testmu-ai', sh:{price:'$19',note:'per agent a month',pay:'Per agent',free:'7-day trial',freeK:'trial',make:'You describe, KaneAI writes',covers:'Web and real devices'}, unit:'per agent', meterCap:'per agent, per session', name:'TestMu AI (KaneAI)', short:'TestMu AI', t:'TestAIx vs TestMu AI (KaneAI)',
   lead:'TestMu AI, formerly LambdaTest, is a large testing cloud with KaneAI, an agent that writes tests from plain language. TestAIx does one job: it proves your signup, billing and permission journeys work before each release, for one flat team price.',
   verdict:'Pick TestAIx when a small team needs its revenue journeys checked before every release without counting agents or sessions. Pick TestMu AI when you need a very large grid of browsers, operating systems and real phones.',
   wins:[['One price for the team','$99 a month at launch covers everyone. KaneAI is priced per agent, and the testing cloud per parallel session.'],['A free plan that stays free','TestAIx has a free forever plan. KaneAI has a 7-day trial.'],['Results anyone can read','Every run comes back with screenshots, steps and plain-English notes your product and support people can follow.']],
   them:{price:'KaneAI Starter $19 per agent a month (local authoring through the Kane CLI only). Pro $99 and Max $199 per agent a month', model:'KaneAI per agent per month. Live and automation testing per parallel session', free:'7-day KaneAI trial. Free tiers for live and automation testing on the cloud', make:'You describe tests in plain language and KaneAI writes and runs them', platforms:'Linux, Windows, macOS browsers and real devices. Mobile authoring on Max'},
   when:['You need many browser, OS and real-device combinations','You already run Selenium or Playwright suites on a cloud grid','Your team wants to write tests in plain language and run them at high parallel volume'],
   us:['You ship weekly with zero to three QA people','You want one predictable price for the whole team','Product, support and leadership need to read the results too','Billing, invites and permissions are the journeys that keep you up at night'],
   migrate:['Keep your cross-browser runs on TestMu AI','Point TestAIx at signup, billing and permissions','Compare what each catches over two releases','Keep both, or keep the one that caught more'],
   sources:[['TestMu AI pricing (updated November 30, 2026)','https://www.testmuai.com/pricing.md']]},
  {k:'mabl', sh:{price:'Quote',note:'ask sales for a price',pay:'Annual quote',free:'14-day trial',freeK:'trial',make:'Low-code recorder',covers:'Web, mobile, API'}, unit:'by quote', meterCap:'credits on an annual quote', name:'mabl', short:'mabl', t:'TestAIx vs mabl',
   lead:'mabl is a mature low-code platform that covers web, mobile, API and performance testing, sold on custom quotes. TestAIx is narrower and quicker to start: your critical web journeys, published prices and a free plan.',
   verdict:'Pick TestAIx when you want a price on the website and your first journeys covered this week. Pick mabl when a larger QA organisation wants web, API, mobile and performance testing from one enterprise vendor.',
   wins:[['Prices on the page','TestAIx publishes every plan. mabl asks you to request a quote.'],['Free forever, not 14 days','Start on the free plan and keep it. mabl offers a 14-day trial.'],['Croaky drafts the tests','Point TestAIx at your app and it proposes the journeys to test. You approve instead of recording.']],
   them:{price:'Not published. Request a quote', model:'Custom plans with an annual credit allocation shared across test types. Unlimited participant licenses', free:'14-day free trial', make:'Low-code test creation with auto-healing', platforms:'Web, mobile (add-on), API, accessibility and performance'},
   when:['You need API, performance and mobile testing in the same tool','Procurement prefers a large enterprise contract','You have a dedicated QA team ready to build and own a big suite'],
   us:['You want to start today without a sales call','A small team needs its revenue journeys covered first','You want a monthly price you can put on a card'],
   migrate:['List the journeys your mabl suite covers today','Run the same journeys in TestAIx for two releases','Compare cost, upkeep and what each caught','Keep what earns its place'],
   sources:[['mabl pricing page','https://www.mabl.com/pricing']]},
  {k:'qa-wolf', sh:{price:'$50',note:'a month, then $1 per extra run',pay:'Per run',free:'Free starter runs',freeK:'trial',make:'Their agents or engineers',covers:'Web, mobile, desktop'}, unit:'per run', meterCap:'per run credit', name:'QA Wolf', short:'QA Wolf', t:'TestAIx vs QA Wolf',
   lead:'QA Wolf sells two things: a self-serve platform billed in run credits, and Coverage-as-a-Service, where its own engineers build and maintain your suite. TestAIx sits in between: Croaky does the exploring and drafting, and your team keeps the decisions.',
   verdict:'Pick TestAIx when you want your own team in charge of what ships, at a flat price. Pick QA Wolf when you want an outside team to own your end-to-end suite and you have the budget for a managed contract.',
   wins:[['Runs that don\'t meter every merge','A TestAIx plan includes its credits. On QA Wolf\'s platform each extra run credit costs $1, which adds up if you test on every pull request.'],['Your team stays in charge','TestAIx proposes, your people decide. Nothing is handed to an outside vendor.'],['Free forever plan','Start free and stay free on two apps.']],
   them:{price:'Platform from $50 a month (250 credits) or $150 a month (1,500 credits), extra credits $1. Managed service quoted by sales', model:'Run credits on the platform. Managed Coverage-as-a-Service by tests under management. No per-seat fees', free:'Free runs for new teams', make:'Self-serve: QA Wolf agents. Managed: QA Wolf\'s engineers write and maintain Playwright tests', platforms:'Web. Mobile and desktop on the larger platform plan'},
   when:['You want another company to write and maintain your suite','You need mobile or desktop app testing','You want the tests as Playwright code in your repo'],
   us:['Your team wants to keep the release decision in-house','You need a flat monthly cost, not a per-run meter','You are starting with the journeys that make money'],
   migrate:['Keep the suite QA Wolf maintains','Add TestAIx on the journeys outside that contract','Compare cost per journey after a month','Decide with real numbers'],
   sources:[['QA Wolf pricing','https://www.qawolf.com/pricing'],['PricingSaaS, QA Wolf pricing changes (November 2026)','https://pricingsaas.com/companies/qawolf/diffs/2026W49']]},
  {k:'testrigor', sh:{price:'$300',note:'a month for private tests',pay:'Per parallel run',free:'Free only if tests are public',freeK:'part',make:'You write every step',covers:'Web, mobile, desktop'}, unit:'per parallel run', meterCap:'per parallel run', name:'testRigor', short:'testRigor', t:'TestAIx vs testRigor',
   lead:'testRigor lets people write tests in plain English across web, mobile and desktop. Its free plan makes every test and result public. TestAIx keeps tests private from the free plan up, and Croaky writes the first draft for you.',
   verdict:'Pick TestAIx when you want private tests on a free plan and want the first draft written for you. Pick testRigor when your manual testers want to write every step themselves in plain English across many platforms.',
   wins:[['Private from day one','TestAIx\'s free plan keeps your tests private. testRigor\'s free plan publishes tests and results.'],['Less writing for your team','Croaky explores the app and drafts the journeys. Your team reviews instead of typing every step.'],['A clear entry price','$39 or $99 a month. testRigor\'s private plans start from $300 a month, with larger plans through sales.']],
   them:{price:'Private plans from $300 a month. Pay As You Go and Enterprise through sales', model:'Priced by parallel test capacity, not users. Unlimited users', free:'Free Public Open Source plan. All tests and results are public', make:'Your team writes test steps in plain English', platforms:'Web, mobile, desktop and more'},
   when:['Manual testers want to author tests themselves in plain English','You need mobile, desktop or other non-web coverage','You run an open-source project where public tests are fine'],
   us:['Your tests and data must stay private on a free plan','You want the first draft written for you','You need a low, flat entry price'],
   migrate:['Pick three journeys from your testRigor suite','Let Croaky draft the same three','Compare upkeep over two releases','Keep the one your team trusts'],
   sources:[['testRigor plans','https://testrigor.com/sign-up/'],['PricingSaaS, testRigor pricing changes (November 2026)','https://pricingsaas.com/companies/testrigor/diffs/2026W47']]},
  {k:'momentic', sh:{price:'$0',note:'then pay per step and minute',pay:'Per step and minute',free:'$50 of usage a month',freeK:'part',make:'Plain-English steps',covers:'Web, iOS, Android'}, unit:'per step', meterCap:'per step, per minute', name:'Momentic', short:'Momentic', t:'TestAIx vs Momentic',
   lead:'Momentic is an AI testing platform for developers, priced by usage across web and mobile. TestAIx charges one flat monthly price, so a busy release week doesn\'t change your bill.',
   verdict:'Pick TestAIx when you want a fixed monthly cost and results the whole company can read. Pick Momentic when developers want high-concurrency browser and mobile tests in CI and are happy with a metered bill.',
   wins:[['A bill that doesn\'t move','TestAIx is one flat plan. Momentic meters test steps, browser minutes and AI calls, and runs pause when the balance hits zero.'],['Built for the release decision','Every run ends in an evidence pack that product and support can read, not only engineers.'],['Croaky finds the journeys','TestAIx explores your app and proposes what to test first.']],
   them:{price:'Free with $50 of usage a month. Scale $500 a month of usage. Enterprise custom', model:'Usage-based: per test step, per browser or device minute, per AI call. No seats', free:'$50 of usage each month', make:'Tests from plain-English steps, with AI that recovers broken locators', platforms:'Web, iOS and Android'},
   when:['Developers want tests running in CI on every pull request','You need iOS and Android coverage','You need many concurrent browsers'],
   us:['You want to know your testing bill before the month starts','Non-engineers need to read what was tested','You want help choosing which journeys to test first'],
   migrate:['Keep Momentic in CI for developer checks','Use TestAIx for the pre-release journey check','Compare cost per release after a month','Keep both if they cover different risks'],
   sources:[['Momentic pricing (updated November 30, 2026)','https://momentic.ai/pricing']]}
];
VS_COMP.forEach(c => VS.push(Object.assign({date:VS_DATE, rival:true, rows:[
  ['Entry price', c.them.price, VS_US.price], ['Pricing model', c.them.model, VS_US.model], ['Free plan', c.them.free, VS_US.free],
  ['How tests get made', c.them.make, VS_US.make], ['What it tests', c.them.platforms, VS_US.platforms]]}, c)));
VS_NEXT.length = 0; VS_NEXT.push('BrowserStack','Testim','Functionize');

const vsMatrix = (list = VS_COMP, cls = '') => `<div class="table-wrap vs-wrap ${cls}" role="region" aria-label="TestAIx compared with other testing tools" tabindex="0"><table class="vs-table"><thead><tr><th scope="col"></th><th scope="col" class="us"><span class="vs-pick">Croaky's pick</span>TestAIx</th>${list.map(c => `<th scope="col"><a href="/vs/${c.k}">${c.short}</a></th>`).join('')}</tr></thead><tbody>
  ${[['Entry price', 'price'], ['Pricing model', 'model'], ['Free plan', 'free'], ['What it tests', 'platforms']].map(([h, f]) => `<tr><th scope="row">${h}</th><td class="us">${VS_US[f]}</td>${list.map(c => `<td>${c.them[f]}</td>`).join('')}</tr>`).join('')}
</tbody></table></div><p class="small vs-src">Checked ${VS_DATE} from each company's public pricing page. Prices in USD. Click a name for the full comparison and sources.</p>`;


const VS_USH = {price:'$0', note:'then $99 a month for the whole team', pay:'Flat, per team', free:'Free forever, private', freeK:'yes', make:'Croaky drafts them', covers:'Web journeys'};
const vcIco = {pay:'<path d="M5 9h22v15H5z"/><path d="M5 14h22"/>', free:'<path d="M6 13h20v13H6z"/><path d="M16 13v13M6 13c0-3 4-5 10 0 6-5 10-3 10 0"/>', make:'<path d="M7 25l3-8L22 5l5 5-12 12z"/><path d="M19 8l5 5"/>', covers:'<rect x="4" y="6" width="24" height="16" rx="2"/><path d="M12 27h8M16 22v5"/>'};
const vcMark = k => k === 'yes' ? '<i class="vc-m ok" aria-label="yes">✓</i>' : k === 'part' ? '<i class="vc-m part" aria-label="with limits">~</i>' : k === 'trial' ? '<i class="vc-m no" aria-label="time-limited">⏱</i>' : '';
const vcRow = (key, label, val, mark = '') => `<div class="vc-row"><svg viewBox="0 0 32 32" aria-hidden="true">${vcIco[key]}</svg><span class="vc-l">${label}</span><span class="vc-v">${mark}${val}</span></div>`;
const vcCard = (sh, name, href, us) => `<div class="vc-card ${us ? 'us' : ''} rv">
  ${us ? `<div class="vc-top">${croakyImg('vc-frog', '')}<span class="vs-pick">Croaky's pick</span></div>` : ''}
  <p class="vc-name">${name}</p>
  <p class="vc-price">${sh.price}</p><p class="vc-note">${sh.note}</p>
  ${vcRow('pay', 'You pay', sh.pay)}${vcRow('free', 'Free plan', sh.free, vcMark(sh.freeK))}${vcRow('make', 'Tests made by', sh.make)}${vcRow('covers', 'Tests', sh.covers)}
  <a class="${us ? 'btn' : 'vc-link'}" href="${href}">${us ? 'Start free' : 'Full comparison'}</a></div>`;
const vsCards = (list = VS_COMP, more = false) => `<div class="vc-grid n${list.length + 1}">${vcCard(VS_USH, 'TestAIx', '/start', true)}${list.map(c => vcCard(c.sh, c.short, '/vs/' + c.k)).join('')}</div>
  <p class="small vs-src">Entry prices from each company's public pricing page, checked ${VS_DATE}. ${more ? '<a href="/compare">See every comparison</a>.' : 'Open a comparison for the full detail and sources.'}</p>`;
const vsHead = v => `<div class="h2h rv"><div class="h2h-head"><div class="h2h-us">${croakyImg('', '')}<span><span class="vs-pick">Croaky's pick</span>TestAIx</span></div><span class="h2h-vs">vs</span><div class="h2h-them">${v.short}</div></div>
  ${[['Price to start', s => `<b>${s.price}</b> ${s.note}`], ['You pay', s => s.pay], ['Free plan', s => vcMark(s.freeK) + s.free], ['Tests made by', s => s.make], ['Tests', s => s.covers]].map(([l, f], i) => {
    const full = [[VS_US.price, v.them.price], [VS_US.model, v.them.model], [VS_US.free, v.them.free], [VS_US.make, v.them.make], [VS_US.platforms, v.them.platforms]][i];
    return `<details class="h2h-row"><summary><span class="h2h-v us">${f(VS_USH)}</span><span class="h2h-l">${l}<em>details</em></span><span class="h2h-v">${f(v.sh)}</span></summary><div class="h2h-full"><p>${full[0]}.</p><p>${full[1]}.</p></div></details>`; }).join('')}</div>`;

const vsHomeSection = () => `<section class="section" id="compare"><div class="wrap">
    <div class="head-row rv"><h1>How TestAIx compares</h1><p class="sec-a">Other tools charge per agent, per session, per step or by quote. TestAIx is one flat price for the whole team, with a free plan that stays free and stays private.</p></div>
    <div style="margin-top:36px">${vsCards(VS_COMP.slice(0, 4), true)}</div>
    <div class="vs-chips rv">${VS_COMP.map(c => `<a class="vs-chip" href="/vs/${c.k}">TestAIx vs ${c.short}</a>`).join('')}<a class="vs-chip all" href="/compare">All comparisons</a></div>
  </div></section>`;


/* ---------- comparison motion: hero seesaw and 20x20 deck ---------- */
const PK_BUG = `<svg class="pk-bug" viewBox="0 0 40 44" aria-hidden="true"><g stroke="#C2412D" stroke-width="2.6" stroke-linecap="round" fill="none"><path class="lg1" d="M12 16 4 12M12 22 3 22M12 28 4 33"/><path class="lg2" d="M28 16 36 12M28 22 37 22M28 28 36 33"/><path d="M16 9 12 3M24 9 28 3"/></g><ellipse cx="20" cy="23" rx="9" ry="13" fill="#F6DED6" stroke="#C2412D" stroke-width="2.6"/><path d="M20 10v26" stroke="#C2412D" stroke-width="2.6"/></svg>`;
const pkCk = (cls = 'ck-idle') => `<div class="pk-ck ${cls}">${croakyImg('', '')}</div>`;
const pkFirst = t => t.split('. ')[0].replace(/\.$/, '') + '.';
const pkChips = t => t.replace(/\.$/, '').split(/,\s*| and |\. /).map(x => x.trim()).filter(x => x && x.length < 48).slice(0, 6);
const pkAmount = t => { const m = t.match(/\$\d[\d,]*/); return m ? m[0] : /quote|sales|custom/i.test(t) ? 'Quote' : 'Varies'; };

const PKV = {
  title: v => `<div class="pkv pkv-title"><div class="pk-card l">${v.short}</div><div class="pk-vs">vs</div><div class="pk-card r us">TestAIx</div>${pkCk('ck-hop')}</div>`,
  question: () => `<div class="pkv pkv-q"><div class="pk-win"><i></i><i></i><i></i>${['Sign up', 'Upgrade and pay', 'Invite and roles'].map((j, n) => `<span class="pk-jr" style="--d:${.3 + n * .35}s">${j}</span>`).join('')}</div><span class="pk-qm">?</span></div>`,
  meetThem: v => `<div class="pkv pkv-meet"><div class="pk-box them"><b>${v.short}</b><i style="--w:86%"></i><i style="--w:64%"></i><i style="--w:74%"></i><i style="--w:52%"></i></div></div>`,
  meetUs: () => `<div class="pkv pkv-meet"><div class="pk-box us"><b>TestAIx</b><i style="--w:86%"></i><i style="--w:64%"></i><i style="--w:74%"></i></div>${pkCk('ck-pop')}</div>`,
  priceThem: v => `<div class="pkv pkv-price"><div class="pk-tag them"><span>${pkAmount(v.them.price)}</span><small>${/per agent/i.test(v.them.price) ? 'per agent / month' : /credit/i.test(v.them.price) ? 'plus credits' : /usage/i.test(v.them.price) ? 'of usage' : /quote/i.test(v.them.price) ? 'ask sales' : 'to start'}</small></div></div>`,
  priceUs: () => `<div class="pkv pkv-price"><div class="pk-tag us"><s>$299</s><span>$99</span><small>whole team / month</small></div><svg class="pk-tongue" viewBox="0 0 300 200" aria-hidden="true"><path d="M60 170 Q140 40 250 70"/></svg>${pkCk('ck-gulp')}</div>`,
  meter: v => `<div class="pkv pkv-meter"><svg viewBox="0 0 220 140" aria-hidden="true"><path d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke="#CDD2E4" stroke-width="14" stroke-linecap="round"/><path class="pk-arc" d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke="#C2412D" stroke-width="14" stroke-linecap="round"/><g class="pk-needle"><path d="M110 120 L110 44" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="120" r="9" fill="#1E293B"/></g></svg><div class="pk-coins">${[0, 1, 2, 3, 4].map(n => `<i style="--d:${n * .45}s;--x:${n * 22 - 44}px">$</i>`).join('')}</div><p class="pk-cap">${v.meterCap}</p></div>`,
  flat: () => `<div class="pkv pkv-flat"><svg viewBox="0 0 260 150" aria-hidden="true"><path d="M20 20 V130 H245" fill="none" stroke="#8A93A6" stroke-width="2"/><path class="pk-line" d="M22 80 H240" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>${['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((m, n) => `<text x="${34 + n * 40}" y="146">${m}</text>`).join('')}</svg><span class="pk-flatlabel">$99 every month</span>${pkCk('ck-sit')}</div>`,
  trial: v => { const d = (v.them.free.match(/(\d+)-day/) || [])[1];
    if (d) return `<div class="pkv pkv-cal"><div class="pk-cal">${[...Array(+d)].map((_, n) => `<i style="--d:${.25 + n * (2.4 / d)}s">${n + 1}</i>`).join('')}</div><p class="pk-cap" style="--d:${.4 + 2.6}s">trial over, card please</p></div>`;
    if (/public/i.test(v.them.free)) return `<div class="pkv pkv-eye"><svg viewBox="0 0 160 100" aria-hidden="true"><path d="M10 50 Q80 -10 150 50 Q80 110 10 50Z" fill="#fff" stroke="#1E293B" stroke-width="3"/><circle class="pk-pupil" cx="80" cy="50" r="18" fill="#1E293B"/></svg><p class="pk-cap">anyone can see your tests</p></div>`;
    return `<div class="pkv pkv-meter"><div class="pk-coins big">${[0, 1, 2, 3].map(n => `<i style="--d:${n * .5}s;--x:${n * 26 - 39}px">$</i>`).join('')}</div><p class="pk-cap">a small monthly allowance, then the meter runs</p></div>`; },
  forever: () => `<div class="pkv pkv-forever"><svg viewBox="0 0 200 100" aria-hidden="true"><path class="pk-inf" d="M100 50 C70 10 20 10 20 50 C20 90 70 90 100 50 C130 10 180 10 180 50 C180 90 130 90 100 50Z" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/></svg><div class="pk-lock"><span></span></div><p class="pk-cap">free forever, private from day one</p></div>`,
  typing: () => `<div class="pkv pkv-type"><div class="pk-ed them">${['Click "Upgrade"', 'Type card number', 'Check plan says Pro', 'Check invoice exists', 'Log out and back in'].map((l, n) => `<p style="--d:${.3 + n * .55}s"><b>${n + 1}</b><span>${l}</span></p>`).join('')}</div><p class="pk-cap">someone writes every step</p></div>`,
  explore: () => `<div class="pkv pkv-explore"><svg viewBox="0 0 300 170" aria-hidden="true"><path class="pk-path" d="M40 120 C80 40 110 40 140 90 S220 140 260 50" fill="none" stroke="#FF9A85" stroke-width="3" stroke-dasharray="6 7"/></svg>${[['Sign up', 40, 120], ['Invite', 140, 90], ['Upgrade', 200, 120], ['Roles', 260, 50]].map(([t, x, y], n) => `<span class="pk-node" style="left:${x / 3}%;top:${y / 1.7}%;--d:${.4 + n * .6}s">${t}<em>✓</em></span>`).join('')}<div class="pk-ck ck-travel">${croakyImg('', '')}</div></div>`,
  chips: (t, us) => `<div class="pkv pkv-chips">${pkChips(t).map((c, n) => `<span class="pk-chip ${us ? 'us' : ''}" style="--d:${.2 + n * .25}s">${c}</span>`).join('')}${us ? pkCk('ck-idle') : ''}</div>`,
  win: (n) => `<div class="pkv pkv-win"><span class="pk-stamp">${n}</span>${pkCk('ck-hop')}<svg class="pk-check" viewBox="0 0 60 60" aria-hidden="true"><path d="M12 31 L26 45 L49 16" fill="none" stroke="#7FD483" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,
  fair: v => `<div class="pkv pkv-fair"><svg viewBox="0 0 240 160" aria-hidden="true"><path d="M120 150 V30" stroke="#1E293B" stroke-width="4"/><path d="M80 150 H160" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/><g class="pk-beam"><path d="M30 40 H210" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/><path d="M30 40 L15 80 H45Z M210 40 L195 80 H225Z" fill="#E7E9F3" stroke="#1E293B" stroke-width="3"/></g><circle cx="120" cy="30" r="6" fill="#1E293B"/></svg><span class="pk-fl l">${v.short}</span><span class="pk-fl r">TestAIx</span></div>`,
  pads: v => `<div class="pkv pkv-pads">${v.migrate.map((m, n) => `<span class="pk-pad" style="--d:${.3 + n * .7}s"><b>${n + 1}</b></span>`).join('')}<div class="pk-ck ck-pads">${croakyImg('', '')}</div></div>`,
  verdict: () => `<div class="pkv pkv-verdict">${pkCk('ck-wave')}<div class="pk-conf">${[...Array(14)].map((_, n) => `<i style="--a:${n * 26}deg;--d:${(n % 5) * .08}s"></i>`).join('')}</div></div>`
};

function vsSlides(v) {
  const S = (side, eyebrow, h, p, vis) => ({side, eyebrow, h, p, vis});
  const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  return [
    S('us', 'TestAIx vs ' + v.short, 'The whole comparison in 20 slides', 'Twenty slides, twenty seconds each. Croaky keeps it short. Pause any time, or use the arrows to skim.', PKV.title(v)),
    S('both', 'Start here', 'One question decides this', 'Who checks that sign up, billing and permissions still work before you ship? Both tools answer it differently. Here is how.', PKV.question()),
    S('them', 'Meet ' + v.short, v.name, v.lead.split('. ')[0] + '.', PKV.meetThem(v)),
    S('us', 'Meet TestAIx', 'A QA buddy for small product teams', 'TestAIx explores your running web app, drafts tests for the journeys that make money, and runs them in a real browser before each release.', PKV.meetUs()),
    S('them', 'Price to start', v.short + ': what it costs', v.them.price + '.', PKV.priceThem(v)),
    S('us', 'Price to start', 'TestAIx: what it costs', VS_US.price + '. Free plan first, no card needed.', PKV.priceUs()),
    S('them', 'How the bill works', v.short + ': it adds up as you go', v.them.model + '.', PKV.meter(v)),
    S('us', 'How the bill works', 'TestAIx: one flat line', VS_US.model + '. A busy release week does not change the bill.', PKV.flat()),
    S('them', 'Trying it free', v.short + ': the free option', v.them.free + '.', PKV.trial(v)),
    S('us', 'Trying it free', 'TestAIx: free stays free', VS_US.free + '. Upgrade only when you want more apps or runs.', PKV.forever()),
    S('them', 'Writing tests', v.short + ': how tests get made', v.them.make + '.', PKV.typing()),
    S('us', 'Writing tests', 'TestAIx: Croaky drafts them', VS_US.make + '. You review a list of journeys, not a blank editor.', PKV.explore()),
    S('them', 'Coverage', v.short + ': what it tests', v.them.platforms + '.', PKV.chips(v.them.platforms, false)),
    S('us', 'Coverage', 'TestAIx: what it tests', 'Web journeys in a real browser: sign up, log in, invites, upgrades, roles and exports. Focused on the flows that cost money when they break.', PKV.chips('Sign up, Invites, Upgrades, Roles, Exports', true)),
    S('us', 'Why teams pick TestAIx · 1 of 3', v.wins[0][0], v.wins[0][1], PKV.win(1)),
    S('us', 'Why teams pick TestAIx · 2 of 3', v.wins[1][0], v.wins[1][1], PKV.win(2)),
    S('us', 'Why teams pick TestAIx · 3 of 3', v.wins[2][0], v.wins[2][1], PKV.win(3)),
    S('them', 'Being fair', 'When ' + v.short + ' is the better pick', list(v.when), PKV.fair(v)),
    S('both', 'Not sure yet?', 'Try both, then decide', `<ol>${v.migrate.map(m => `<li>${m}</li>`).join('')}</ol>`, PKV.pads(v)),
    S('us', "Croaky's verdict", 'So which one?', v.verdict + `<span class="pk-ctas">${go('start', 'Start free')}${go('pricing', 'See pricing', 'btn outline')}</span>`, PKV.verdict())
  ];
}

const vsDeck = v => `<section class="section white" id="in-20"><div class="wrap">
  <div class="head-row rv"><h1>TestAIx vs ${v.short} in 20 slides</h1><p class="sec-a">A pecha kucha breakdown: 20 slides, 20 seconds each, about 7 minutes. It plays by itself once it scrolls into view. Pause, skim with the arrows, or swipe on a phone.</p></div>
  <div class="pk" data-pk tabindex="0" aria-roledescription="slide deck" aria-label="TestAIx vs ${v.short} in 20 slides">
    <div class="pk-bar" aria-hidden="true">${[...Array(20)].map(() => '<i><b></b></i>').join('')}</div>
    <div class="pk-stage">${vsSlides(v).map((s, n) => `<article class="pk-slide ${s.side}" data-n="${n}" aria-roledescription="slide" aria-label="${n + 1} of 20" ${n ? 'hidden' : ''}>
      <div class="pk-text"><span class="pk-eye">${s.side === 'them' ? v.short : s.side === 'us' ? 'TestAIx' : 'Both'} · ${s.eyebrow}</span><p class="pk-h">${s.h}</p><div class="pk-p">${s.p}</div></div>
      <div class="pk-vis" aria-hidden="true">${s.vis}</div></article>`).join('')}</div>
    <div class="pk-ctrl">
      <button type="button" class="pk-btn" data-pk-prev aria-label="Previous slide"><span class="flip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>
      <button type="button" class="pk-btn play" data-pk-play aria-label="Pause">Pause</button>
      <button type="button" class="pk-btn" data-pk-next aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <span class="pk-count" data-pk-count aria-live="polite">1 / 20</span>
      <span class="pk-time" data-pk-time>0:20</span>
    </div>
  </div>
</div></section>`;

const vsHeroArt = v => `<div class="sketch-card vs-hero" aria-hidden="true">
  <div class="vh-stage">
    <svg class="vh-base" viewBox="0 0 400 260"><path d="M200 230 L170 250 H230Z" fill="#E7E9F3" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/><path d="M60 252 H340" stroke="#1E293B" stroke-width="2" stroke-linecap="round" opacity=".35"/></svg>
    <div class="vh-beam"><span class="vh-them">${v.short}<small>${v.unit}</small></span><span class="vh-us">${croakyImg('', '')}<b>TestAIx</b><small>$99 flat</small></span></div>
    <span class="vh-note n1">one price</span><span class="vh-note n2">free forever</span><span class="vh-note n3">Croaky drafts</span>
  </div></div>`;

function compareHubPage() {
  return pageHero({crumb:'Compare', title:'TestAIx vs the other testing tools', lead:'One flat price for the whole team, a free plan that stays free, and Croaky drafting the tests from your running app. Here is how that stacks up against TestMu AI, mabl, QA Wolf, testRigor and Momentic, with sources and the date we checked.', art:`<div class="sketch-card">${ART.lead()}</div>`, actions:go('start','Start free')+go('pricing','See pricing','btn outline')}) + `
  <section class="section white"><div class="wrap">
    <div class="head-row rv"><h1>The short version</h1><p class="sec-a">Where each tool starts, how you pay and what you get free. Where others are stronger, the full page says so.</p></div>
    <div style="margin-top:36px">${vsCards()}</div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="head-row rv"><h1>Full comparisons</h1><p class="sec-a">Each page has the side-by-side table, when to pick the other tool, when to pick TestAIx and how to try both.</p></div>
    <div class="tools" style="margin-top:32px">${VS.map(v=>`<a class="tool rv" href="/vs/${v.k}">${di('chart','lg')}<p class="h2">TestAIx vs ${v.rival?v.short:v.short.charAt(0).toLowerCase()+v.short.slice(1)}</p><p class="long">${v.lead.split('. ')[0]}.</p><span class="gate">Last checked ${v.date}</span></a>`).join('')}</div>
    <div class="rv" style="margin-top:40px"><p class="sec-b">In research</p><p class="long" style="margin-top:6px">Comparisons with ${VS_NEXT.join(', ')}. We publish each one only after checking the other product's current public pages.</p></div>
  </div></section>
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>How we compare</h1></div><div>${notes([['We check public sources','Pricing pages, docs and product pages, opened on the date shown, linked at the bottom of each page.'],['We say where others are stronger','If you need a large real-device grid or a managed QA team, we tell you who does that well.'],['We date every page','Products and prices change. Each page shows when we last checked.'],['We fix mistakes','Spot one? Tell us and we correct it and note the change.']])}</div></div></section>
  ${ctaBand()}`;
}
function vsPage(v) {
  const name = v.rival ? v.short : v.short.charAt(0).toLowerCase() + v.short.slice(1);
  return pageHero({crumb:'<a href="/compare">Compare</a> / '+v.short, title:v.t, lead:v.lead, art:v.rival?vsHeroArt(v):`<div class="sketch-card">${ART.lead()}</div>`, actions:`${go('start','Start free')}${v.rival?go('vs/'+v.k+'?section=in-20','Watch the 20-slide breakdown','btn outline'):''}${summarizeButtons()}`}) + `
  ${v.verdict?`<section class="section tight white"><div class="wrap"><div class="vs-verdict rv">${croakyImg('vs-frog','')}<div><span class="eyebrow">Croaky's verdict</span><p class="vs-verdict-t">${v.verdict}</p></div></div></div></section>`:''}
  ${v.wins?`<section class="section white" style="padding-top:0"><div class="wrap"><div class="rv"><p class="sec-b">Why teams pick TestAIx</p></div><div class="vs-wins">${v.wins.map(([h,t],i)=>`<div class="vs-win rv"><b>${i+1}</b><p class="h2">${h}</p><p class="sec">${t}</p></div>`).join('')}</div></div></section>`:''}
  ${v.rival?vsDeck(v):''}
  <section class="section ${v.wins?'':'white'}"><div class="wrap">
    <div class="head-row rv"><h1>Side by side</h1><p class="small">Last checked ${v.date}</p></div>
    ${v.sh?`<div style="margin-top:28px">${vsHead(v)}</div>`:`<div class="table-wrap vs-wrap rv" role="region" aria-label="Comparison" tabindex="0" style="margin-top:24px"><table class="vs-table"><thead><tr><th scope="col"></th><th scope="col" class="us"><span class="vs-pick">Croaky's pick</span>TestAIx</th><th scope="col">${v.short}</th></tr></thead><tbody>${v.rows.map(([a,b,c])=>`<tr><th scope="row">${a}</th><td class="us">${c}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>`}
  </div></section>
  <section class="section ${v.wins?'white':''}"><div class="wrap grid2" style="align-items:start">
    <div class="rv card vs-choose vs-us-card"><p class="h2">${croakyImg('','')}Choose TestAIx when</p>${bullets(v.us)}<div class="actions">${go('start','Start free')}</div></div>
    <div class="rv card vs-choose"><p class="h2">Choose ${name} when</p>${bullets(v.when)}</div>
  </div></section>
  <section class="section ${v.wins?'':'white'}"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Trying both</h1></div><div>${notes(v.migrate.map((m,i)=>[m,'']))}</div></div></section>
  ${v.sources?`<section class="section tight white"><div class="wrap"><p class="small vs-sources rv">Sources, checked ${v.date}: ${v.sources.map(([l,u])=>`<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join(' · ')}. ${v.short} is a trademark of its owner. This page is our own comparison and is not endorsed by ${v.short}. Spot something out of date? <a href="/contact?interest=Comparison%20correction">Tell us</a>.</p></div></section>`:''}
  ${ctaBand()}`;
}

/* ---------- Release Day bug library ---------- */
const BUG_CAUSE = ['The payment webhook succeeds but the code that updates the account plan never runs or fails silently.','Mid-cycle math lives in two places, billing and the app, and they disagree.','Permission checks guard the menu, not the page or the API behind it.','Invite tokens get a short expiry, and email delivery is slower than anyone tested.','The Pay button stays clickable during a slow request, and the server doesn\'t de-duplicate.','The workspace is created in a background job that can fail after signup reports success.','Cancellation removes the entitlement immediately instead of at the end of the paid period.','Dates are compared in server time, not the customer\'s.','Discount rules are checked one at a time, never together.','Reset tokens are checked for expiry but not marked as used.','Search queries skip the organization filter on one code path.','Sessions are stored per tab, and logout only clears one.'];
const slug = s => s.toLowerCase().replace(/^the /,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
function bugLibraryPage() {
  return pageHero({crumb:'Release Day bug library', title:'The Release Day bug library', lead:'Bugs that pass unit tests and reach customers. Each entry: the symptom, the cause, how to test for it and how Croaky catches it. New entries every week.', art:`<div class="sketch-card">${ART.croakyHome()}</div>`, actions:go('field-guide','Get the illustrated Field Guide')}) + `
  <section class="section white"><div class="wrap"><div class="tools">${BUGS.map((b,i)=>`<a class="tool rv" href="/bugs/${slug(b[0])}">${sk('0 0 60 60', bug(30,30,1.6,i%3!==1), '')}<p class="h2">${b[0]}</p><p class="long">${b[2]}</p><span class="gate">${b[1]}</span></a>`).join('')}</div></div></section>`;
}
function bugPage(i) { const [n,hab,hide,catch_] = BUGS[i];
  return pageHero({crumb:'<a href="/bugs">Bug library</a> / '+n, title:n, lead:hide, art:`<div class="sketch-card">${ART.croakyHome()}</div>`, actions:`<a class="btn" href="/journey-check">Check your app for this</a>${summarizeButtons()}`}) + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><p class="small">Habitat: ${hab}</p><p class="small">By Captain Croak · Updated November 18, 2026</p></div>
    <div>${notes([['Symptom',hide],['Cause',BUG_CAUSE[i]],['How to test for it',catch_.replace(/^Croaky /,'').replace(/^\w/,c=>c.toUpperCase())],['How TestAIx catches it',catch_+' Every step comes with a screenshot, and a person decides what it means.']])}</div>
  </div></section>
  <section class="section"><div class="wrap">${capture({list:'the-croak', title:'One new bug a week', text:'Croaky\'s catch of the week lands in The Croak.'})}</div></section>`;
}

/* ---------- Founders of AI-built apps ---------- */
function aiBuildersPage() {
  return pageHero({crumb:'<a href="/use-cases">Teams</a> / Founders of AI-built apps', title:'AI wrote it. What proves it works?', lead:'You shipped with Lovable, Bolt, Cursor or Replit, fast. Before your first paying users, let Croaky walk signup, payment and permissions the way they will.', art:`<div class="sketch-card">${ART.checklist()}</div>`, actions:`${go('journey-check','Check my app free')}${go('checklist','Get the 15-point checklist','btn outline')}`}) + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><h1>Where AI-built apps break</h1><p class="sec-a" style="margin-top:18px">Generated code tends to nail the screen you described and miss the path between screens.</p></div>
    <div>${notes([['Payment that doesn\'t unlock anything','The checkout page works. The webhook that grants access was never wired.'],['Every user is an admin','Roles exist in the UI and nowhere else.'],['Email links that go nowhere','Verification and reset links point at localhost or an old preview URL.'],['Data shared across accounts','A missing filter shows every user\'s records.']])}</div>
  </div></section>
  <section class="section"><div class="wrap">${toolsGrid()}</div></section>
  ${ctaBand('Check your app before your first paying user does.','The free plan covers 50 real test cases. No card, no time limit.')}`;
}

/* ---------- "Summarize with AI" ---------- */
function summarizeButtons() {
  const u = encodeURIComponent('https://sentraix.com' + location.pathname);
  const q = encodeURIComponent('Summarize this page for a B2B SaaS engineering lead: ') + u;
  return `<span class="sum-ai"><span class="small">Summarize with</span><a href="https://claude.ai/new?q=${q}" target="_blank" rel="noopener">Claude</a><a href="https://chatgpt.com/?q=${q}" target="_blank" rel="noopener">ChatGPT</a><a href="https://www.perplexity.ai/search?q=${q}" target="_blank" rel="noopener">Perplexity</a></span>`;
}

/* ---------- homepage FAQ ---------- */
const HOME_FAQ = [
  ['How long does setup take?','About ten minutes: a staging URL, a couple of test logins and your rules for what TestAIx may touch.'],
  ['Is our data safe?','Use staging and test data. Traffic uses TLS 1.2 or higher, organizations are isolated, and customer data is not used to train AI models. SOC 2 Type 2 preparation is in progress.'],
  ['Can it run in our own Azure?','Yes. Use hosted SaaS, or deploy TestAIx as an Azure Managed Application in your subscription through Azure Marketplace.'],
  ['What counts as an execution?','One run of one test case uses 10 credits. The free plan\'s 500 credits cover 50 test case runs.'],
  ['How do you handle flaky tests?','When a button moves or a label changes, TestAIx revisits the affected test instead of failing on a stale selector, and flags uncertain results for a person.'],
  ['Who approves test changes?','A named person on your team. TestAIx proposes, your team approves, and TestAIx never ships anything.'],
  ['Why no per-seat pricing?','Because we\'re not replacing your testers. Add your whole team, developers and PMs included, at no extra cost.'],
  ['Does it replace our QA team?','No. It takes the repetitive pre-release runs so your testers have time for the work that needs people.']
];

const QA_AREAS=[
{n:"Strategy and ownership",fix:"Name one release owner, write down go/no-go criteria, and review one quality goal at every sprint review.",q:[
["Who decides whether a release ships?",["Whoever deploys, on gut feel","The developer who built the feature","A QA lead signs off with a checklist","A named release owner, using agreed criteria and quality data"]],
["How is QA work planned?",["It isn't, testing happens if there is time","Ad hoc, per release","Test planning is part of every sprint","Quality goals are set each quarter and tracked like product goals"]],
["Who owns quality on your team?",["Whoever gets blamed when it breaks","The QA person or team alone","QA and developers share it for each story","The whole team, with QA as coaches and toolsmiths"]],
["How are QA budget and headcount decided?",["Only after a bad incident","Fixed, rarely revisited","Reviewed yearly with engineering","Tied to risk, release pace and measured quality outcomes"]]]},
{n:"Requirements and test design",fix:"Add testable acceptance criteria to every story before development starts, and design tests from risk using boundary values and decision tables.",q:[
["Do user stories have testable acceptance criteria before development starts?",["Rarely","Sometimes, written by whoever has time","Usually, reviewed in refinement","Always, written with QA, in Given, When, Then form"]],
["How are test cases designed?",["We click around","From memory of past bugs","From requirements, with some techniques","Risk-based, using techniques like boundary values and decision tables"]],
["When does QA first see a new feature?",["When it is ready to release","When development is finished","During sprint planning","During discovery and design, before code is written"]],
["Where do test cases live?",["Nowhere, or in people's heads","Spreadsheets and docs","A test management tool","A test tool linked to stories, code and results"]]]},
{n:"Test automation coverage",fix:"List your 10 most critical user journeys and automate them end to end first. That alone usually moves a team up a level.",q:[
["What share of your critical user journeys run as automated tests?",["None","Under 25%","25% to 75%","Over 75%, kept current as the app changes"]],
["How long does a full regression take?",["Days of manual testing","A day or more","A few hours","Under an hour, mostly automated"]],
["Who maintains automated tests?",["We don't have any","One person, when they have time","The QA team, as part of each sprint","QA and developers, with tooling that keeps tests updated"]],
["How stable are your automated tests?",["We don't have any","Often flaky, people ignore failures","Mostly stable, flaky tests get fixed eventually","Stable, flaky tests are quarantined and fixed within days"]]]},
{n:"CI/CD integration",fix:"Run your automated suite on every pull request and make a failing critical test block the merge or deploy.",q:[
["Do automated tests run in your CI pipeline?",["No CI pipeline","CI exists, tests are run manually","Some tests run on every merge","The full relevant suite runs on every pull request"]],
["Do failing tests block a deploy?",["No","In theory, people override it","Yes, for some suites","Yes, critical failures always block"]],
["How often do you release to production?",["Every month or less often","Every two to four weeks","Weekly","Several times a week or on demand"]],
["How fast do developers hear about a broken test?",["Days later, from QA or customers","At the end of the sprint","Within a few hours","Within minutes, on their pull request"]]]},
{n:"Defect management",fix:"Track where each bug was found, hold a weekly 15-minute triage, and run a short root cause review on every production incident.",q:[
["Who finds most of your bugs?",["Customers","Support and sales teams","QA before release","Automated checks and QA, early in the sprint"]],
["How are bugs triaged?",["Whoever notices fixes it, or not","Occasionally, in a big batch","Weekly triage with severity and priority","Continuous triage with clear SLAs per severity"]],
["What happens after a production incident?",["We fix it and move on","We discuss it informally","A written post-mortem for big incidents","Blameless post-mortems with tests added to stop repeats"]],
["How good are your bug reports?",["Often just 'it's broken'","Inconsistent","A template with steps and expected vs actual results","Complete reports with logs, screenshots and network data attached"]]]},
{n:"Environments and test data",fix:"Give the team a production-like test environment on demand and scripted, privacy-safe test data.",q:[
["How long does it take to get a production-like test environment?",["We test in production","Days, with help from ops","Hours, with a shared staging environment","Minutes, on demand per branch"]],
["Where does test data come from?",["Copied from production as is","Created by hand each time","Seed scripts for common cases","Generated, versioned and privacy-safe"]],
["How often do tests fail because of the environment?",["All the time","Often","Sometimes","Rarely"]],
["Can tests run in parallel?",["No","Only manually, by different people","Some suites","Yes, by default"]]]},
{n:"Non-functional testing",fix:"Add a basic load test for your top flow, an automated accessibility scan, and OWASP Top 10 checks to the release checklist.",q:[
["When did you last load test a critical flow?",["Never","After an outage","Before major launches","On a schedule, with results tracked over time"]],
["How do you test security?",["We don't","An occasional external pen test","Automated scans in CI","Scans in CI plus regular pen tests and threat modelling"]],
["How do you test accessibility?",["We don't","When a customer complains","Manual checks on new features","Automated scans plus manual WCAG checks every release"]],
["How do you cover browsers and devices?",["One browser, one laptop","A few manual spot checks","A defined browser and device matrix","Automated cross-browser runs on every release"]]]},
{n:"Metrics and release confidence",fix:"Start tracking defect escape rate, automated coverage of critical journeys and mean time to detect, and share them in one monthly report.",q:[
["Can you state your defect escape rate for last quarter?",["We don't know what that is","No","Roughly","Yes, and its trend"]],
["Which quality metrics do you track?",["None","Bug counts","Pass rates and coverage","Escape rate, coverage of critical journeys, time to detect and flaky test rate"]],
["How confident is leadership in each release?",["We hold our breath","Nervous, releases often slip","Fairly confident","Confident, backed by data in every release report"]],
["Do quality metrics affect roadmap decisions?",["Never","Only after a crisis","Sometimes","Yes, quality data is reviewed with product every month"]]]}];
const QA_MODS=[
{n:"How QA works in a real team",q:[
["What is the main difference between quality assurance and testing?",["They mean exactly the same thing","QA improves the process that builds software; testing checks the product itself","Testing is done by developers, QA by testers","QA only happens after release"],1,"QA is process-focused and preventive. Testing is product-focused and finds defects."],
["In Scrum, when should testing of a user story start?",["After the sprint ends","As soon as the story is defined, during the sprint","Only in a hardening sprint","When a customer reports a bug"],1,"Testing starts with the story: reviewing acceptance criteria is already testing."],
["Why does shift-left testing save money?",["It removes the need for testers","Defects found early cost far less to fix than defects found in production","It replaces automation","It only applies to mobile apps"],1,"The later a bug is found, the more work it undoes. Early feedback is cheap."],
["A quick check that the main features work on a new build is called:",["Regression testing","Smoke testing","Load testing","Acceptance testing"],1,"A smoke test asks: is this build stable enough to test further?"],
["Which test type checks that existing features still work after a change?",["Exploratory testing","Regression testing","Usability testing","Smoke testing"],1,"Regression testing protects what already worked."]]},
{n:"Test design that finds bugs",q:[
["A field accepts ages 18 to 65. Which set is a boundary value test?",["20, 40, 60","17, 18, 65, 66","0 and 100","18 only"],1,"Test just below, on and just above each edge. Bugs cluster at boundaries."],
["Equivalence partitioning helps you:",["Test every possible input","Pick one value from each group of inputs that behave the same","Automate tests faster","Write bug reports"],1,"One value per partition gives coverage without testing everything."],
["Which technique fits a feature with many combinations of business rules?",["Decision table","Boundary values","Smoke test","Load test"],0,"Decision tables list every combination of conditions and the expected outcome."],
["With little time before a release, what do you test first?",["Features in alphabetical order","Only the newest code","The areas with the highest risk and business impact","Whatever is easiest to automate"],2,"Risk-based testing spends limited time where failure hurts most."],
["Which is a good acceptance criterion?",["The page should be fast","Users like the checkout","Given a cart over $50, when I check out, then shipping is free","Test the discount feature"],2,"It is specific, testable and has a clear expected result."]]},
{n:"Bugs, reports and communication",q:[
["The most useful part of a bug report for a developer is:",["Your opinion of the feature","Clear steps to reproduce, with expected and actual results","The tester's name","A long description of the whole app"],1,"If a developer can reproduce it on the first try, it gets fixed faster."],
["A typo in the logo on a major brand's homepage is usually:",["High severity, low priority","Low severity, high priority","Low severity, low priority","High severity, high priority"],1,"It breaks nothing (low severity) but everyone sees it (high priority)."],
["The app crashes in a rarely used internal admin report. This is usually:",["High severity, lower priority","Low severity, high priority","Not a bug","Cosmetic"],0,"A crash is severe, but few users hit it, so it can wait behind customer-facing issues."],
["A button does nothing. Where do you look first for the failed request?",["The browser DevTools network tab","The marketing site","The database backup","The CSS file"],0,"The network tab shows the request, its status code and the response."],
["Which is the best bug title?",["It doesn't work","Checkout broken!!!","Checkout: Pay button does nothing when cart has a discount code (Chrome)","Bug found by QA"],2,"Where, what, and under which condition, in one line."]]},
{n:"API and automation foundations",q:[
["A POST request that creates a resource successfully usually returns:",["201 Created","404 Not Found","500 Internal Server Error","301 Moved Permanently"],0,"201 means the resource was created. Some APIs return 200."],
["The test automation pyramid says most automated tests should be:",["End-to-end UI tests","Unit and API-level tests","Manual tests","Load tests"],1,"Lower-level tests are faster and more stable; keep UI tests for critical journeys."],
["In Playwright, the most reliable way to find a Pay button is:",["An absolute XPath","getByRole('button', { name: 'Pay' })","Its pixel position","A CSS class like .btn-3"],1,"Role-based locators follow what users see and survive layout changes."],
["A test that passes and fails with no code change is:",["Flaky","A smoke test","A regression test","A negative test"],0,"Flaky tests erode trust. Fix the cause: timing, shared data or the environment."],
["Why run tests in CI on every pull request?",["To slow developers down","To catch regressions before they reach the main branch","Because CI is free","To replace code review"],1,"Fast feedback on each change is the point of CI."]]},
{n:"AI-assisted and modern testing",q:[
["An AI assistant writes 40 test cases for your feature. What do you do?",["Run them all as they are","Check them against the requirements, cut wrong or duplicate ones, add missing edge cases","Delete them all","Ask another AI to approve them"],1,"AI speeds up drafting. A tester still owns correctness and coverage."],
["A common risk when testing an AI chatbot feature is:",["It always gives the same answer","Prompt injection, where user input overrides the bot's instructions","It cannot be tested","It has no interface"],1,"AI features need tests for injection, unsafe output and inconsistent answers."],
["WCAG is a standard for:",["Performance","Accessibility","Security","API design"],1,"The Web Content Accessibility Guidelines define how to make sites usable for everyone."],
["A load test mainly tells you:",["Whether the UI looks right","How the system behaves under expected and peak traffic","Whether the copy has typos","Which browser users prefer"],1,"Load tests reveal slowdowns and failures before real traffic does."],
["The OWASP Top 10 lists:",["The top testing tools","The most critical web application security risks","The best QA companies","The fastest browsers"],1,"Testers use it as a checklist of security risks to probe."]]},
{n:"Quality at scale and your QA career",q:[
["Defect escape rate measures:",["How many bugs testers log","The share of defects found in production instead of before release","How fast bugs are fixed","The number of test cases"],1,"It is one of the clearest signals of how well testing protects users."],
["Which is the best sign a team is ready to release?",["All tests were written","Release criteria are met and open risks are known and accepted","The deadline has arrived","Nobody has complained"],1,"Readiness is a decision backed by criteria and known risks."],
["A regression suite should be:",["Every test ever written, run by hand","Focused on critical journeys and high-risk areas, automated where possible","Run once a year","Only unit tests"],1,"A lean, automated suite that guards what matters most."],
["To move from maturity level 3 to 4, teams most often need to:",["Hire more manual testers","Automate critical user journeys and let failing tests block deploys","Stop testing","Write longer test plans"],1,"That is the jump from repeatable to automated quality."],
["The strongest QA portfolio piece is:",["A list of tools you have heard of","Real artifacts: a test plan, bug reports and working automated tests","A certificate screenshot on its own","A long CV"],1,"Employers hire on evidence of real work."]]}];
const QA_MODTIME=["2 h","2.5 h","2 h","3 h","2 h","1.5 h"];

const QA_SHORT=["Strategy","Test design","Automation","CI/CD","Defects","Environments","Non-functional","Metrics"];
const QA_LEVELS=["Reactive","Managed","Defined","Automated","Optimising"];
const QA_LDESC=["Testing happens at the end, mostly by hand. Customers find too many bugs.","A QA person or team exists, test cases live in spreadsheets, regressions take days.","A repeatable process with some automation. Tests run before releases, not on every change.","Critical journeys are automated and failing tests block deploys. Releases weekly or faster.","Risk-based, AI-assisted testing. Quality data drives roadmap decisions."];

/* ---------- QA maturity index and QA practitioner certificate ---------- */
const QA_PADS=[[13,80],[32,67],[51,54],[70,41],[87,28]];
const QA_BANDS=[[0,20],[21,40],[41,60],[61,80],[81,100]];
const qaPondArt = () => `<div class="qa-pond" data-qa-pond aria-label="The five QA maturity levels as lily pads. Choose one and Croaky hops there.">
  <svg viewBox="0 0 600 420" preserveAspectRatio="none" aria-hidden="true">
    <rect x="2" y="2" width="596" height="416" rx="10" fill="#E7E9F3"/>
    <g fill="none" stroke="#1E293B" stroke-opacity=".28" stroke-width="2" stroke-linecap="round">
      <path d="M40 330 q30 -8 60 0 t60 0"/><path d="M400 360 q30 -8 60 0 t60 0 t60 0"/><path d="M250 230 q25 -7 50 0 t50 0"/><path d="M470 150 q20 -6 40 0 t40 0"/><path d="M60 120 q20 -6 40 0 t40 0"/>
    </g>
    <g data-qa-pads></g>
  </svg>
  <div class="qa-frog" data-qa-frog>${croakyImg('', 'Croaky, the SentrAIx QA frog')}</div>
</div>
<p class="qa-pondtip" data-qa-pondtip aria-live="polite"></p>`;

function qaPage() {
  const modes = `<div class="tabs qa-modes" role="group" aria-label="Choose a challenge">
      <button class="tab" type="button" data-qa-mode="index" aria-pressed="true">QA Maturity Index, for leaders</button>
      <button class="tab" type="button" data-qa-mode="cert" aria-pressed="false">QA Practitioner certificate, for testers</button></div>`;
  return pageHero({crumb:`<a href="/resources">Free tools</a> / QA maturity`,
    title:'How mature is your team\'s QA? Hop through 8 levels and find out.',
    lead:'The SentrAIx QA Maturity Index scores your testing across 8 areas, from automation coverage to release confidence. You get a score, your level and a plan to reach the next pad. Testers can earn the SentrAIx QA Practitioner certificate too. Free, about 10 minutes, no signup.',
    art:`<div class="sketch-card">${qaPondArt()}</div>`,
    actions:`<button class="btn" type="button" data-qa-go="index">Score my team's QA</button><button class="btn outline" type="button" data-qa-go="cert">Earn my certificate</button>`}) + `
  <section class="section white" id="play"><div class="wrap">
    <div class="head-row"><h1 data-qa-title>Clear 8 levels. Get your QA maturity score.</h1><p class="sec-a" data-qa-sub>Answer for how your team works today, not how you'd like it to work.</p></div>
    ${modes}
    <div class="qa-arena">
      <aside class="qa-map">
        <div class="qa-stats"><div><b data-qa-xp>0</b><small>XP</small></div><div><b data-qa-st>0</b><small data-qa-stl>Answers</small></div><div><b data-qa-pc>0%</b><small>Done</small></div></div>
        <ol class="qa-levels" data-qa-levels></ol>
        <button class="btn outline qa-reset" type="button" data-qa-reset>Start over</button>
      </aside>
      <div class="qa-stage">
        <div class="qa-buddy"><div class="qa-buddy-img" data-qa-buddy>${croakyImg('', '')}</div><p class="qa-bubble" data-qa-say aria-live="polite"></p></div>
        <div class="sc-card qa-card" data-qa-card aria-live="polite"></div>
      </div>
    </div>
    ${privacyNote}
  </div></section>
  <section class="section" id="teams"><div class="wrap qa-teams">
    <div class="sketch-card rv">
      <span class="eyebrow">For teams</span>
      <h2 class="h2">Move up a pad with the TestAIx Team plan</h2>
      <p class="sec">TestAIx walks your critical user journeys in a real browser before every release and keeps the tests current as your app changes. The Team QA Academy comes included, so your people level up while Croaky does the repetitive work.</p>
      <table class="qa-table"><thead><tr><th>What your team gets</th><th>Price</th></tr></thead><tbody>
        <tr><td>TestAIx Team plan: 10 projects, 1,000 execution credits a month, unlimited AI test case generation, priority support, no per-seat fees</td><td>$99/mo</td></tr>
        <tr><td>Team QA Academy: the 6-module course and SentrAIx certificates for everyone on the team</td><td>Included</td></tr>
        <tr><td>QA Maturity Playbook with a 30-60-90 day plan and templates</td><td>Included</td></tr>
        <tr><td>45-minute maturity review with a SentrAIx QA lead</td><td>Included</td></tr>
        <tr><td>90-day re-assessment and progress report</td><td>Included</td></tr>
      </tbody></table>
    </div>
    <div class="qa-price rv">
      <p class="hand-line">Founding 100 price, until January 2027</p>
      <p class="qa-price-big">$99<small>/mo</small></p>
      <p><s>$299 a month</s>. One price for the whole team, however many testers you add.</p>
      <div class="actions"><a class="btn" href="/start?plan=Team">Start the Team plan</a><a class="btn outline" href="/contact?interest=QA%20maturity%20review">Book a score review</a></div>
      <p class="small">Academy, playbook, review and re-assessment come with an active Team plan subscription. Extra credits are $25 per 1,000.</p>
    </div>
  </div></section>
  <section class="section white" id="course"><div class="wrap">
    <div class="head-row rv"><h1>What the certificate covers</h1><p class="sec-a">SentrAIx Certified QA Practitioner: 6 modules, about 12 to 15 hours, hands-on labs on a practice app with planted bugs, a capstone where you test a real release, and a final exam.</p></div>
    <div class="qa-mods" data-qa-mods></div>
  </div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Questions about the index and the certificate</h1></div><div class="faq rv">${[
    ['Is the QA Maturity Index really free?','Yes. Answer 32 questions and see your score, level and three biggest gaps straight away. Leave your email if you want the full QA Maturity Guide.'],
    ['Is the certificate accredited?','It is a SentrAIx certificate. It is not an ISTQB certificate and is not accredited by an outside body.'],
    ['What does it take to earn the official certificate?','Clear all 6 knowledge levels here, complete the 6 labs, score 70% or more on the capstone and 75% or more on the final exam. The certificate you see after the quiz is a preview.'],
    ['Do I need to code?','Not for modules 1 to 3. Basic JavaScript helps in module 4, where you write your first Playwright tests.'],
    ['How do teams get the full Academy?','It comes with the TestAIx Team plan, along with the playbook, a 45-minute review with a SentrAIx QA lead and a 90-day re-assessment.'],
    ['Are my answers stored anywhere?','Only in your own browser, so you can come back and finish later. Nothing is sent to us unless you ask for the emailed guide.']
  ].map(([q,a])=>`<details><summary>${q}</summary><p class="sec">${a}</p></details>`).join('')}</div></div></section>
  <section class="section white"><div class="wrap">${capture({list:'the-croak'})}</div></section>`;
}


/* ---------- Probe: exploratory testing inside TestAIx ---------- */
const PROBE_STEPS = [
  ['Goes beyond the happy path', 'Empty fields, odd dates, very long text, saving twice, cancelling halfway. The things real people do and test plans leave out.'],
  ['Checks what happens next', 'After each action it looks again. Did the save stick? Does the total match? Did only the right record change?'],
  ['Checks its own findings', 'It tries each issue again to filter out false alarms, so your team spends less time on noise.'],
  ['Shows you the issue', 'Each issue comes with steps to reproduce and a severity, and a video where one was recorded.'],
  ['Stays inside your rules', 'It only goes where you point it, and follows the notes you give it about how the app is meant to behave.'],
  ['Tidies up after itself', 'It names the records it creates and removes them afterwards, where your app allows it.']
];
const PROBE_TRIES = ['Empty fields', 'Odd dates', 'Very long text', 'Saving twice', 'Cancelling halfway', 'Back button mid-flow'];
const probeCard = (cls = '') => `<div class="pb-card ${cls}">
  <div class="pb-card-h"><b>Issue found: Invoices</b><span class="pb-sev">Medium</span></div>
  <div class="pb-row" style="--d:.2s"><span>What it did</span><b>Deleted one line, then reloaded</b></div>
  <div class="pb-row" style="--d:.5s"><span>Expected</span><b>The total goes down</b></div>
  <div class="pb-row bad" style="--d:.8s"><span>Seen</span><b>The old total is still there</b></div>
  <div class="pb-row" style="--d:1.1s"><span>Checked again</span><b class="ok">Reproduced 2 of 2 tries</b></div>
  <div class="pb-row" style="--d:1.4s"><span>Evidence</span><b>Steps to reproduce, video</b></div>
  <p class="pb-ill">Illustrative example.</p></div>`;
const probeQuote = () => `<blockquote class="pb-quote"><p>"The probe was useful. We went through its 15 findings: 11 held up, and we're fixing those now."</p><cite>A TestAIx customer</cite></blockquote>`;
const probeScene = () => `<div class="pb-scene" aria-hidden="true">
  <div class="pb-app"><div class="pb-bar"><i></i><i></i><i></i><span>New invoice</span></div>
    <div class="pb-form">
      <label>Customer<span class="pb-in f1"><em>Acme Ltd</em><em class="x"></em></span></label>
      <label>Due date<span class="pb-in f2"><em>15/03/2027</em><em class="x">31/02/2027</em></span></label>
      <label>Note<span class="pb-in f3"><em>Thanks!</em><em class="x">aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</em></span></label>
      <div class="pb-btns"><span class="pb-save">Save</span><span class="pb-cancel">Cancel</span></div>
    </div>
    <span class="pb-click"></span>
    <div class="pb-pop"><b>Issue found</b><span>Saved twice: 2 invoices created</span></div>
  </div>
  <div class="pb-frog">${croakyImg('', '')}<svg class="pb-lens" viewBox="0 0 60 60"><circle cx="24" cy="24" r="16" fill="rgba(255,255,255,.35)" stroke="#1E293B" stroke-width="5"/><path d="M36 36 54 54" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/></svg></div>
  <span class="pb-tag t1">empty field?</span><span class="pb-tag t2">31 February?</span><span class="pb-tag t3">click twice?</span>
</div>`;

const homeProbe = () => `<section class="section pb-band" id="probe"><div class="wrap pb-grid">
  <div class="rv">
    <span class="pb-new">New in TestAIx</span><span class="eyebrow pb-eye">Probe</span>
    <h1>It tries to break your app before your customers do.</h1>
    <p class="pb-lead">Tests check what you expect to happen. Probe looks for what nobody thought to check. It uses your app like a determined tester and reports what goes wrong.</p>
    <div class="pb-mini">${PROBE_STEPS.slice(0, 3).map(([h, p]) => `<div><b>${h}</b><span>${p.split('. ')[0].replace(/\.$/,'')}.</span></div>`).join('')}</div>
    <div class="actions">${go('probe', 'See how Probe works')}${go('start', 'Start free', 'btn outline')}</div>
  </div>
  <div class="rv pb-side">${probeCard('live')}${probeQuote()}</div>
</div></section>`;

function probePage() {
  return pageHero({crumb:'<a href="/testaix">TestAIx</a> / Probe', title:'It tries to break your app before your customers do.',
    lead:'Tests check what you expect to happen. Probe looks for what nobody thought to check. It uses your app like a determined tester, then reports what went wrong with the steps to see it yourself.',
    art:`<div class="sketch-card pb-hero-art">${probeScene()}</div>`,
    actions:`${go('start', 'Start free')}${go('probe?section=finding', 'See a sample finding', 'btn outline')}`}) + `
  <section class="section white"><div class="wrap">
    <div class="head-row rv"><h1>Your tests and Probe look for different things</h1><p class="sec-a">Your test suite proves the journeys you planned still work. Probe goes looking for the ones nobody planned, the way a curious customer would.</p></div>
    <div class="pb-vs">
      <div class="pb-col rv"><p class="h2">Your tests</p><p class="sec">Follow the path you wrote down.</p>
        <ul class="pb-list">${['Sign up with a valid email', 'Create an invoice', 'Save it once', 'Check it appears'].map(t => `<li><i class="ok">✓</i>${t}</li>`).join('')}</ul></div>
      <div class="pb-col probe rv"><p class="h2">${croakyImg('', '')}Probe</p><p class="sec">Tries what people actually do.</p>
        <div class="pb-chips">${PROBE_TRIES.map((t, i) => `<span style="--d:${.15 + i * .18}s">${t}</span>`).join('')}</div>
        <p class="pb-then">Then it checks: did the save stick, does the total match, did only the right record change?</p></div>
    </div>
  </div></section>
  <section class="section" id="how-probe-works"><div class="wrap">
    <div class="head-row rv"><h1>How Probe works</h1><p class="sec-a">Six habits of a good exploratory tester, run on every release you point it at.</p></div>
    <div class="pb-steps">${PROBE_STEPS.map(([h, p], i) => `<div class="pb-step rv"><span class="pb-n">${i + 1}</span><p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}</div>
  </div></section>
  <section class="section white" id="finding"><div class="wrap pb-grid light">
    <div class="rv"><span class="eyebrow">What a finding looks like</span><h1>One issue, with everything you need to check it</h1>
      <p class="sec-a">Every finding says what Probe did, what should have happened, what it saw instead and how sure it is. Your team opens the evidence, then decides.</p>
      <div class="pb-decide">${croakyImg('', '')}<p><b>Your team decides what is a bug and what is by design.</b> I find things. You make the call. That is the deal.</p></div></div>
    <div class="rv">${probeCard()}</div>
  </div></section>
  <section class="section"><div class="wrap pb-grid">
    <div class="rv">${probeQuote()}</div>
    <div class="rv"><span class="eyebrow">Why it helps</span><p class="pb-stat"><b>11 of 15</b> findings held up for one customer's team</p><p class="sec">The ones that did not were quick to dismiss, because each came with the steps and the evidence. Less time arguing about whether a bug is real, more time fixing the ones that are.</p></div>
  </div></section>
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Questions about Probe</h1></div><div class="faq rv">${[
    ['Is Probe a separate product?', 'No. Probe is part of TestAIx and works on the applications you have already set up there.'],
    ['How is it different from my test suite?', 'Your tests check the behaviour you expect. Probe looks for behaviour nobody wrote a test for: odd inputs, repeated actions, half-finished flows, and what the app shows afterwards.'],
    ['Can I control where it goes?', 'Yes. You choose the areas it explores and give it notes about how the app is meant to behave. It stays inside those boundaries.'],
    ['Will it leave junk data behind?', 'It names the records it creates and removes them afterwards where your app allows it. Point it at a test or staging environment, as with any testing tool.'],
    ['Does it decide what is a bug?', 'No. It reports what it found with steps, a severity and evidence. Your team decides what is a bug and what is by design.'],
    ['How many false alarms should I expect?', 'Probe retries each issue before reporting it to filter out noise. Some findings will still be by design. One team found 11 of 15 findings held up.']
  ].map(([q, a]) => `<details><summary>${q}</summary><p class="sec">${a}</p></details>`).join('')}</div></div></section>
  ${ctaBand('Point Probe at the screen that scares you most.', 'Start on the free plan: two applications and enough credits for 50 real test cases. No card, no time limit.')}`;
}


/* ===== v10 sketch stages: AppAIx builds, SentrAIx family (build, check, approve) ===== */
const st2Screen = (x, y, label, kind, i) => {
  let inner = '';
  if (kind === 'form') inner = P(rr(x+16, y+44, 128, 18, 5), 'ink thin') + P(rr(x+16, y+70, 128, 18, 5), 'ink thin') + `<path d="${rr(x+16, y+98, 60, 20, 6)}" class="ink thin st2-btnfill"/>`;
  if (kind === 'list') inner = [0,1,2].map(k => P(circ(x+24, y+52+k*26, 6), 'okline') + P(scrib(x+38, y+53+k*26, 96, 1), 'ink thin')).join('');
  if (kind === 'chart') inner = [34,52,24,62,44].map((h, k) => P(`M${x+22+k*24} ${y+118} L${x+22+k*24} ${y+118-h}`, 'ink thick')).join('') + P(wl(x+14, y+120, x+146, y+120, 1), 'ink thin');
  if (kind === 'mail') inner = P(rr(x+30, y+48, 100, 60, 6), 'ink thin') + P(`M${x+32} ${y+52} L${x+80} ${y+84} L${x+128} ${y+52}`, 'ink thin');
  return `<g class="st2-scr" data-scr="${i}">${browser(x, y, 160, 132)}${T(x+16, y+0-8, label, 22)}${inner}</g>`;
};
const st2Spark = (x, y, i) => `<g class="st2-spark" data-spark="${i}">${['M0 -18 L0 -8','M0 8 L0 18','M-18 0 L-8 0','M8 0 L18 0','M-12 -12 L-6 -6','M12 12 L6 6','M12 -12 L6 -6','M-12 12 L-6 6'].map(d => `<path d="${d}" class="st2-sparkl" transform="translate(${x} ${y})"/>`).join('')}</g>`;
const st2Pencil = () => `<path d="M10 -36 L24 -30" class="ink"/><g class="st2-pen"><path d="M22 -30 L40 -54" class="st2-penl"/><path d="M40 -54 L44 -60" class="red thick"/></g>`;
const st2Badge = (c, letter) => `<g transform="translate(0 -96)"><circle r="11" style="fill:${c};stroke:none"/><text y="5" text-anchor="middle" font-size="14" class="st2-badge-t">${letter}</text></g>`;
const st2Builder = (x) => `<g class="st2-walker" data-w="b"><g transform="translate(${x} 396) scale(1.6)">${buddy(0, 0, 1, { walk: 1 }).replace(/^<g transform="translate\(0 0\) scale\(1\)">/, '<g>')}${st2Pencil()}${st2Badge('#8F83FF', 'A')}</g></g>`;
const st2Tester = (x) => `<g class="st2-walker st2-tester" data-w="t"><g transform="translate(${x} 396) scale(1.6)">${buddy(0, 0, 1, { walk: 1, mag: 1 }).replace(/^<g transform="translate\(0 0\) scale\(1\)">/, '<g>')}${st2Badge('#FF9A85', 'T')}</g></g>`;

ART.axStage = () => { start(411);
  const X = [222, 402, 582], Y = [74, 104, 74];
  return sk('0 28 760 384', `
    <path d="M40 396 C 200 386, 300 402, 420 392 S 620 384, 740 396" class="ink2" style="stroke-dasharray:3 9;opacity:.9;stroke-width:2"/>
    <g class="st2-note" transform="rotate(-4 100 130)"><path d="${rr(18, 74, 186, 118, 6)}" class="ink thin" style="fill:#FFF3C4;stroke:#E8C66A"/>
      <text x="36" y="108" font-size="21" class="st2-ink">leave requests,</text><text x="36" y="136" font-size="21" class="st2-ink">manager approves,</text><text x="36" y="164" font-size="21" class="st2-ink">weekly email</text></g>
    <path class="st2-arrow" pathLength="100" d="M206 120 C 206 118, 212 122, 218 128"/>
    ${st2Screen(X[0], Y[0], 'Request form', 'form', 0)}${st2Screen(X[1], Y[1], 'Approvals', 'list', 1)}${st2Screen(X[2], Y[2], 'Dashboard', 'chart', 2)}
    ${X.map((x, i) => st2Spark(x + 150, Y[i] + 8, i)).join('')}
    <g class="st2-db" data-db><ellipse cx="74" cy="286" rx="34" ry="10" class="ink"/><path d="M40 286 L40 330 Q74 344 108 330 L108 286" class="ink"/><path d="M40 308 Q74 320 108 308" class="ink thin"/>${T(74, 362, 'database', 20, '', 0, 'middle')}</g>
    <g class="hs-stamp" data-live><path d="${rr(586, 216, 84, 32, 8)}" class="okline" style="fill:rgba(127,212,131,.15)"/><text x="628" y="239" text-anchor="middle" font-size="18" class="ui st2-live-t">LIVE</text></g>
    ${st2Builder(150)}
  `, 'Illustration: the AppAIx builder reads a request, draws a request form, an approvals screen and a dashboard, sets up a database and the app goes live after a person approves it.');
};

ART.famStage = () => { start(523);
  const X = [196, 376, 556], Y = [74, 104, 74];
  return sk('0 28 760 384', `
    <path d="M30 396 C 200 386, 300 402, 420 392 S 620 384, 740 396" class="ink2" style="stroke-dasharray:3 9;opacity:.9;stroke-width:2"/>
    ${st2Screen(X[0], Y[0], 'Request', 'form', 0)}${st2Screen(X[1], Y[1], 'Approve', 'list', 1)}${st2Screen(X[2], Y[2], 'Email', 'mail', 2)}
    ${X.map((x, i) => st2Spark(x + 150, Y[i] + 8, i)).join('')}
    ${[0,1,2].map(i => `<g class="hs-stamp" data-stamp="${i}">${tick(X[i] + 150, Y[i] + 8, .85)}</g>`).join('')}
    <path class="red hs-ring" pathLength="100" d="M560 78 C 520 120, 560 230, 640 226 C 740 222, 744 120, 700 84 C 660 54, 590 60, 566 84"/>
    <g class="hs-note"><path d="M520 252 Q 540 246 560 228" class="red"/><text x="514" y="266" font-size="25" class="red-t" text-anchor="end" transform="rotate(-3 514 266)">no email sent?</text></g>
    <g class="st2-fixed hs-note" data-fixed><text x="514" y="266" font-size="25" class="ok-t" text-anchor="end" transform="rotate(-3 514 266)">fixed, checked again</text></g>
    ${st2Builder(100)}${st2Tester(40)}
  `, 'Illustration: the AppAIx builder draws three screens, the TestAIx buddy walks them, finds that an email is not sent, the builder fixes it, it is checked again and a person approves the release.');
};

const st2Card = (o) => `<div class="runcard" aria-hidden="true">
  <div class="rc-top"><b>${o.title}</b><span class="rc-chip" data-chip>${o.chip}</span></div>
  <p class="rc-sub">${o.sub}</p>
  <ol class="rc-steps">${o.steps.map((t, i) => `<li data-s="${i}"><span class="st-ic"></span><span>${t}</span></li>`).join('')}</ol>
  <div class="rc-ev ${o.evCls || ''}" data-rcev><div class="rc-thumbs"><i></i><i class="${o.evBad ? 'bad' : 'okt'}"></i></div><p>${o.ev}</p></div>
  <div class="rc-call" data-call><span class="rc-label">${o.ask}</span>
    <div class="rc-btns"><span class="btn compact" data-hold>${o.yes}</span><span class="btn outline compact">${o.no}</span></div></div>
  <div class="rc-foot"><span class="track"><i data-prog></i></span><span class="small" data-time>0 of 4</span></div>
</div>`;

const axStageHTML = () => `<div class="h3-visual st2 st2-ax" data-stage2="ax">
  <div class="hp-bar"><span class="ui-dots"><i></i><i></i><i></i></span><span class="hp-url">appaix.sentraix.com/new</span><span class="hp-live"><i></i>Building</span></div>
  <div class="hp-body"><div class="hp-art">${ART.axStage()}</div>
  ${st2Card({ title: 'Build #42', chip: 'Planning', sub: 'Leave requests app', steps: ['Plan agreed', 'Request form', 'Approvals', 'Dashboard'], ev: 'Preview ready at leave-requests-dev', evCls: 'okev', yes: 'Approve', no: 'Not yet', ask: 'Publish to production?' })}</div>
  <p class="rc-note hp-note">Approved. It's live.<small>Priya, IT, 11:05 am</small></p>
  <span class="st2-ex">Example</span>
</div>`;

const famStageHTML = () => `<div class="h3-visual st2 st2-fam" data-stage2="fam">
  <div class="hp-bar"><span class="ui-dots"><i></i><i></i><i></i></span><span class="hp-url">release 1.4 · leave requests</span><span class="hp-live"><i></i>Live run</span></div>
  <div class="hp-body"><div class="hp-art">${ART.famStage()}</div>
  ${st2Card({ title: 'Release 1.4', chip: 'Building', sub: 'Built with AppAIx, checked with TestAIx', steps: ['Built by AppAIx', 'Walked by TestAIx', 'Fixed, checked again', 'Approved by you'], ev: 'Approval email missing. Fixed, then passed 2 of 2 tries.', evBad: 1, yes: 'Ship it', no: 'Hold', ask: 'Your call' })}</div>
  <p class="rc-note hp-note">Shipped. Checked twice.<small>Ops lead, 4:12 pm</small></p>
  <span class="st2-ex">Example</span>
</div>`;

/* =================================================================
   SentrAIx parent brand + AppAIx (second product)
   ================================================================= */
const APP = {
  signin:'https://appaix.sentraix.com',
  request:'contact?product=AppAIx&interest=AppAIx%20early%20access',
  founder:'contact?product=AppAIx&interest=Talk%20to%20the%20founder',
  checked:'December 18, 2026'
};
const axMark = (cls = '') => `<svg class="ax-mark axv-${cls}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="axg-${cls || 'm'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55555C"/><stop offset="1" stop-color="#26262B"/></linearGradient><linearGradient id="axs-${cls || 'm'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#B9B2FF"/></linearGradient></defs><rect width="48" height="48" rx="10.5" fill="url(#axg-${cls || 'm'})"/><path d="M3 10.5A7.5 7.5 0 0 1 10.5 3H37.5A7.5 7.5 0 0 1 45 10.5" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.2"/><path d="M24 8.5 37.6 39.5h-6.1L24 21.4 16.5 39.5h-6.1Z" fill="#fff"/><path class="ax-spark" d="M24 26.6c.55 3.2 1.45 4.1 4.65 4.65-3.2.55-4.1 1.45-4.65 4.65-.55-3.2-1.45-4.1-4.65-4.65 3.2-.55 4.1-1.45 4.65-4.65Z" fill="url(#axs-${cls || 'm'})"/></svg>`;
const axLogo = (cls = '') => `<span class="ax-logo axv-${cls}">${axMark(cls)}<span class="ax-word">App<b>AI</b>x</span></span>`;
const txLogo = () => `<span class="tx-logo"><span class="tx-mark" aria-hidden="true"><svg viewBox="0 0 48 48"><rect width="48" height="48" rx="10.5" fill="#1E293B"/><circle cx="21" cy="21" r="9" fill="none" stroke="#fff" stroke-width="4"/><path d="M28 28l9 9" stroke="#FF9A85" stroke-width="5" stroke-linecap="round"/></svg></span><span class="ax-word">Test<b>AI</b>x</span></span>`;

/* AppAIx build animation: describe, plan, build, publish with approval */
const axBuild = () => `<div class="axb" aria-hidden="true">
  <div class="axb-win"><div class="axb-bar"><i></i><i></i><i></i><span>AppAIx</span></div>
    <div class="axb-body">
      <div class="axb-st s1"><p class="axb-lbl">Describe it</p><div class="axb-prompt"><span>A leave request app for our ops team, with manager approval</span></div></div>
      <div class="axb-st s2"><p class="axb-lbl">Captain Croak asks</p><div class="axb-q"><b>Who approves requests?</b><span class="c on">Line manager</span><span class="c">HR</span><span class="c">Both</span></div><div class="axb-q"><b>Sign in with?</b><span class="c on">Entra ID</span><span class="c">Google</span></div></div>
      <div class="axb-st s3"><p class="axb-lbl">Plan</p>${['Data model and roles', 'Request form', 'Approval flow and email', 'Dashboard'].map((t, i) => `<div class="axb-ph" style="--d:${i * .45}s"><i>✓</i>${t}</div>`).join('')}</div>
      <div class="axb-st s4"><p class="axb-lbl">Build</p><pre class="axb-code"><span>create table requests (…)</span><span>route POST /requests</span><span>on approve: email(employee)</span><span>schedule weekly report</span></pre><div class="axb-db"><i></i>PostgreSQL <b>ready</b></div></div>
      <div class="axb-st s5"><p class="axb-lbl">Publish</p><div class="axb-url">leave-requests.appaix.sentraix.com</div><div class="axb-env"><span>Development</span><em>→</em><span class="pr">Production</span></div><div class="axb-ok">✓ Approved by a second person</div></div>
    </div>
    <div class="axb-steps"><span>Describe</span><span>Plan</span><span>Build</span><span>Publish</span></div>
  </div>
  <div class="axb-frog">${croakyImg('', '')}</div>
</div>`;

/* Company home: build and check animation */
const axCheckBand = (dark = true) => `<div class="axc ${dark ? 'dark' : ''}" aria-hidden="true">
  <div class="axc-node a">${axMark('c1')}<b>AppAIx builds it</b><span>From a written request to a running app</span></div>
  <div class="axc-pipe"><i class="axc-pkt"></i><i class="axc-pkt p2"></i></div>
  <div class="axc-node t">${txLogo().replace('<span class="ax-word">Test<b>AI</b>x</span>', '')}<b>TestAIx checks it</b><span>Walks its journeys before each release</span></div>
  <div class="axc-pipe"><i class="axc-pkt"></i><i class="axc-pkt p2"></i></div>
  <div class="axc-node h"><span class="axc-person"><svg viewBox="0 0 40 40"><circle cx="20" cy="14" r="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7 36c2-8 8-11 13-11s11 3 13 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span><b>People approve it</b><span>Nothing ships without your call</span></div>
</div>`;

const productCard = (k) => k === 'tx' ? `<a class="pcard tx rv" href="/testaix">
    <div class="pcard-top">${txLogo()}<span class="pcard-tag">Live · Azure Marketplace</span></div>
    <p class="pcard-h">Your testing buddy for every release.</p>
    <p class="sec">It learns your web app, walks the journeys that matter and brings evidence before you ship. Probe tries to break it the way customers do.</p>
    <div class="pcard-vis">${probeCard('mini')}</div>
    <span class="pcard-cta">Meet TestAIx →</span></a>`
  : `<a class="pcard ax rv" href="/appaix">
    <div class="pcard-top">${axLogo()}<span class="pcard-tag new">New · for Sentraix customers</span></div>
    <p class="pcard-h">Describe an app. Get a working, hosted app.</p>
    <p class="sec">An agent plans it with you, builds it and hosts it, with sign-in, roles and production approvals already in place.</p>
    <div class="pcard-vis">${axBuild()}</div>
    <span class="pcard-cta">Meet AppAIx →</span></a>`;

function companyHome() {
  return `
  <section class="co-hero hero3"><div class="wrap h3-grid">
    <div class="rv">
      <span class="eyebrow">SentrAIx · governed AI agents for software teams</span>
      <h1 class="co-h1">AI that does the work. <span>People who make the call.</span></h1>
      <p class="co-lead">SentrAIx builds AI agents that do the repetitive work of shipping software, inside guardrails you set. <b>AppAIx</b> builds the internal apps your team has been waiting for. <b>TestAIx</b> checks every release before your customers do.</p>
      <div class="actions">${go('start', 'Start testing free')}${go('appaix', 'See AppAIx', 'btn outline')}<a class="tcta" href="/contact">Book a demo</a></div>
    </div>
    ${famStageHTML()}
  </div></section>
  <section class="section white"><div class="wrap">
    <div class="head-row rv"><h1>Two products. One way of working.</h1><p class="sec-a">Each product stands on its own. Use the one you need, or both. Either way, an agent does the repetitive part and a person approves what ships.</p></div>
    <div class="rv co-family mini">
      <div class="co-parent"><img class="co-p-logo" src="${(document.querySelector('.brand img')||{}).src||''}" alt="SentrAIx"/><span>The parent company</span></div>
      <div class="co-lines"><i></i><i></i></div>
      <div class="co-kids"><a href="/appaix" class="co-kid ax">${axLogo('k1')}<span>Builds internal apps</span></a><a href="/testaix" class="co-kid tx">${txLogo()}<span>Tests every release</span></a></div>
    </div>

    <div class="pcards">${productCard('ax')}${productCard('tx')}</div>
  </div></section>

  <section class="section tight white"><div class="wrap proof rv">
    <span class="small">Teams working with SentrAIx</span>
    <div class="logos"><a href="https://creditlink.com" target="_blank" rel="noopener">CreditLink</a><a href="https://outflo.io" target="_blank" rel="noopener">OutFlo</a><a href="https://filtrat.io" target="_blank" rel="noopener">filtrat.io</a><a href="https://kaiaai.ai" target="_blank" rel="noopener">KaiaAI</a><a href="https://www.ai-coder.ai" target="_blank" rel="noopener">AI-Coder</a><a href="https://www.formidium.com" target="_blank" rel="noopener">Formidium</a><a href="https://trycoolie.ai" target="_blank" rel="noopener">Coolie</a></div>
    <div style="margin-left:auto">${ms()}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="head-row rv"><h1>What we believe</h1><p class="sec-a">A sentry keeps watch so others can work. It does not run the place. That is the idea behind the name, and behind both products.</p></div>
    <div class="co-beliefs">${[['Agents do the repetitive work', 'Writing the internal tool nobody has time for. Walking the same checkout for the hundredth time. That is agent work.', 'adapt'], ['Every result comes with evidence', 'A plan you can read before AppAIx builds. Steps and screenshots for every TestAIx finding. No black boxes.', 'evidence'], ['People approve what ships', 'A second person can be required to approve an AppAIx release. Your team decides what counts as a TestAIx bug.', 'decide']].map(([h, p, ic]) => `<div class="co-belief rv">${di(ic, 'lg')}<p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}</div>
  </div></section>

  <section class="section co-dark"><div class="wrap">
    <div class="head-row rv"><h1>Build it. Check it. Then ship it.</h1><p class="sec-a">AppAIx turns a request into a running app. TestAIx walks that app's journeys before each release. Same sign-in rules, same Azure tenant, same rule that people approve what ships.</p></div>
    <div class="rv" style="margin-top:36px">${axCheckBand()}</div>
    <p class="small co-note rv">The two products work well together today. Each is bought and used on its own.</p>
  </div></section>

  <section class="section white"><div class="wrap grid2 co-azure">
    <div class="rv"><span class="eyebrow">Built for Azure</span><h1>Runs in our cloud, or in yours.</h1><p class="sec-a">Hosted SaaS, or deployed into your own Azure subscription. Entra ID sign-in for your people. TestAIx is live on Azure Marketplace today.</p><div class="actions">${go('azure', 'Azure deployment', 'btn outline')}</div></div>
    <div class="rv co-facts">${[['No training on your data', 'Customer data is not used to train AI models.'], ['CSA STAR Level 1', 'Self-assessment published.'], ['SOC 2 Type 2', 'In preparation. We say so plainly.']].map(([h, p]) => `<div><b>${h}</b><span>${p}</span></div>`).join('')}<a class="tcta" href="/security">Read our security page</a></div>
  </div></section>

  <section class="section"><div class="wrap co-croak rv">
    ${croakyImg('co-frog', 'Captain Croak, the SentrAIx mascot')}
    <div><span class="eyebrow">Meet the mascot</span><p class="h2">Captain Croak eats bugs for a living. He also asks the three questions that start your first AppAIx app.</p><div class="actions">${go('croaky', 'Meet Croaky', 'btn outline')}${go('the-croak', 'Get his weekly email', 'tcta')}</div></div>
  </div></section>

  <section class="section white" id="sitemap"><div class="wrap"><div class="head-row rv"><h1>Everything here, sorted by product</h1><p class="sec-a">New here? TestAIx pages are about testing your app before each release. AppAIx pages are about building internal apps. Company, security and pricing pages cover both.</p></div>${siteMap()}</div></section>
  <section class="section"><div class="wrap co-close rv">
    <h1>Start with one journey, or one app.</h1>
    <div class="actions">${go('start', 'Start testing free')}${go(APP.request, 'Talk to us about AppAIx', 'btn outline')}</div>
  </div></section>`;
}

/* ---------------- AppAIx data ---------------- */
const AX_BUILDS = [['Team poll', 'Quick votes with results your team can see.', 'chart'], ['Intake form', 'Requests land in one place with an owner and a status.', 'report'], ['KPI dashboard', 'The numbers your leaders ask for, refreshed on a schedule.', 'chart'], ['Tracker', 'Projects, assets or vendors, with roles on who can edit.', 'map'], ['Weekly email report', 'A summary that sends itself every Monday.', 'calendar'], ['File-upload portal', 'Partners send files without email attachments.', 'cloud'], ['Booking sheet', 'Rooms, kit or time slots, without double bookings.', 'calendar']];
const AX_STEPS = [['Describe it', 'Write what your team needs in plain words. Not sure where to start? Captain Croak asks three questions and fills in the project for you.'], ['Plan it together', 'The agent proposes phases and asks multiple-choice questions about the parts that matter. You read the plan before anything is built.'], ['Watch it build', 'It writes the code, sets up the database and gives you a live preview address while it works.'], ['Publish when ready', 'Move from Development to Production. If you require it, a second person approves every production release.']];
const AX_CTRL = [['Single sign-on', 'Entra ID, Okta, Google or any OIDC provider.', 'lock'], ['Roles', 'Org Admin, Creator, project Owner, Editor and Viewer, plus private workspaces.', 'people'], ['Two-person approval', 'A second person can be required to approve every production release.', 'decide'], ['Audit log', 'Who changed what, and when, for every app.', 'report'], ['Sealed secrets', 'Keys and passwords stay sealed, never written into the code.', 'shield'], ['Azure identity', 'Entra sign-in and Azure workload identity for your apps.', 'cloud']];
const AX_CONNECT = ['Outside APIs through a credential gate', 'SFTP for partners', 'App mailboxes', 'GitHub and Azure DevOps', 'Jira tickets', 'REST API', 'Jobs and schedules', 'SQLite, JSON files or PostgreSQL'];
const AX_FAQ = [
  ['What is AppAIx?', 'AppAIx is an AI app builder from SentrAIx for internal tools. You describe the app, an agent plans it with you, writes the code, runs it and hosts it with sign-in, roles and approvals in place.'],
  ['Who can get AppAIx today?', 'AppAIx is open to existing SentrAIx customers first. If you are new to SentrAIx, talk to our sales team or book time with the founder and we will set you up.'],
  ['How much does it cost?', 'Pricing is not public yet. Usage is measured in credits, and you can set credit budgets per organization, project, agent and app. Talk to us for early access pricing.'],
  ['What can I build?', 'Internal apps: intake forms, trackers, approval flows, dashboards, booking sheets, file portals and scheduled email reports. It writes real code, not drag-and-drop screens.'],
  ['Who can use the apps I build?', 'The people you allow. Apps sign in through your identity provider and use roles, so a viewer cannot edit and only approved people can publish.'],
  ['Where is my data?', 'Each app has its own database: SQLite, JSON files or PostgreSQL. You can download your data at any time. Ask us about running inside your own Azure.'],
  ['Can IT control who publishes?', 'Yes. Roles decide who can create and publish, and a second person can be required to approve every production release. Everything lands in the audit log.'],
  ['Does AppAIx test the apps it builds?', 'No. AppAIx builds and runs apps. To check an app before each release, use TestAIx, our testing product.']
];

/* Fit check questionnaire */
const AX_FIT = [
  ['Who will use the app?', [['People inside our company', 'ax', 2], ['Our customers or the public', 'pub', 2], ['Both', 'ax', 1]]],
  ['What does your IT or security team need before an app goes live?', [['SSO, roles and an approval step', 'ax', 3], ['Some basics, we can sort them later', 'pub', 1], ['Nothing formal', 'pub', 2]]],
  ['Does it need a native mobile app?', [['No, a web app is fine', 'ax', 1], ['Yes, iOS or Android', 'mob', 3]]],
  ['How should it connect to your other systems?', [['Partner SFTP, mailboxes, APIs or scheduled jobs', 'ax', 2], ['A few public APIs', 'pub', 1], ['It stands alone', 'pub', 1]]],
  ['Are you already a SentrAIx customer?', [['Yes, we use TestAIx', 'ax', 2], ['Not yet', 'new', 0]]]
];

const axHeroCta = () => `${go(APP.request, 'Request access')}${go('appaix/how-it-works', 'See how it works', 'btn outline')}`;
const axBand = (title = 'What is the app your team keeps asking for?', text = 'AppAIx is open to existing SentrAIx customers first. New to SentrAIx? Talk to our sales team or book time with the founder.') => `<section class="section ax-band"><div class="wrap ax-band-in rv">
  <div>${axMark('band')}<h1>${title}</h1><p class="sec-a">${text}</p></div>
  <div class="actions">${go(APP.request, 'Request access')}${go(APP.founder, 'Talk to the founder', 'btn outline')}<a class="tcta" href="${APP.signin}" target="_blank" rel="noopener">Already a customer? Sign in</a></div></div></section>`;

function appaixPage() {
  return `
  <section class="ax-hero hero3"><div class="wrap h3-grid">
    <div class="rv">
      <div class="crumb"><a href="/">SentrAIx</a> / AppAIx</div>
      ${axLogo('big')}
      <span class="ax-pill">New · open to SentrAIx customers first</span>
      <h1 class="ax-h1">Describe the app. AppAIx builds it.</h1>
      <p class="ax-lead">AppAIx is an AI app builder for internal tools. Tell it what your team needs in plain words. An agent plans it with you, writes the code, runs it and hosts it, with your sign-in rules and approvals already in place.</p>
      <div class="actions">${axHeroCta()}</div>
      <p class="small ax-signin">Already have an account? <a href="${APP.signin}" target="_blank" rel="noopener">Sign in to AppAIx</a></p>
    </div>
    ${axStageHTML()}
  </div></section>

  <section class="section white"><div class="wrap">
    <div class="ax-hook rv">
      <p class="ax-hook-q">"It's a simple app. Why is it month four of the engineering queue?"</p>
      <div class="ax-hook-cols"><div><b>Today</b><span>A request sits in the backlog. Someone builds a spreadsheet workaround that holds real data, with no sign-in and no audit trail.</span></div><div><b>With AppAIx</b><span>The person who needs the tool describes it. IT keeps control of sign-in, roles and who can publish. The app runs on a proper database with its own address.</span></div></div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="head-row rv"><h1>What teams build with AppAIx</h1><p class="sec-a">Operations, finance and IT teams start here. Each of these is a starter in the app.</p></div>
    <div class="ax-builds">${AX_BUILDS.map(([h, p, ic], i) => `<div class="ax-build rv" style="--i:${i}">${di(ic)}<p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}<div class="ax-build more rv"><p class="h2">Your idea here</p><p class="sec">If you can describe it, start there.</p>${go(APP.request, 'Tell us the app', 'tcta')}</div></div>
  </div></section>

  <section class="section white" id="how"><div class="wrap">
    <div class="head-row rv"><h1>From a sentence to a running app in four steps</h1><p class="sec-a">You stay in the loop at every step. Nothing goes to production until you say so.</p></div>
    <div class="ax-steps">${AX_STEPS.map(([h, p], i) => `<div class="ax-step rv"><span class="ax-n">${i + 1}</span><p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}</div>
    <div class="ax-croak rv">${croakyImg('', '')}<p><b>Not sure where to start?</b> Captain Croak asks three questions and fills in the project for you. He is a frog, but he is very organised.</p></div>
  </div></section>

  <section class="section ax-dark" id="enterprise"><div class="wrap">
    <div class="head-row rv"><h1>Ready for your IT team on day one</h1><p class="sec-a">The controls a security reviewer asks about come built in, on every app.</p></div>
    <div class="ax-ctrl">${AX_CTRL.map(([h, p, ic]) => `<div class="ax-c rv">${di(ic)}<p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}</div>
    <div class="actions rv" style="margin-top:28px">${go('appaix/enterprise', 'See every control', 'btn')}</div>
  </div></section>

  <section class="section white"><div class="wrap grid2" style="align-items:start">
    <div class="rv"><span class="eyebrow">Connects to your systems</span><h1>Apps that talk to the rest of your stack</h1><p class="sec-a">Real internal tools need more than a form. AppAIx apps can send and receive mail, pick up partner files and run on a schedule.</p></div>
    <div class="rv"><div class="ax-chips">${AX_CONNECT.map((c, i) => `<span style="--d:${i * .12}s">${c}</span>`).join('')}</div>
      <div class="ax-spend"><b>Spend you can control</b><span>Set credit budgets per organization, project, agent and app, so a long build can't use up what a running app needs.</span></div></div>
  </div></section>

  <section class="section" id="compare"><div class="wrap">
    <div class="head-row rv"><h1>AppAIx, Lovable or Emergent?</h1><p class="sec-a">All three turn a description into an app. They are built for different jobs. Here is the honest version.</p></div>
    ${axCompareCards()}
  </div></section>

  <section class="section white" id="fit"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv"><span class="eyebrow">Two-minute fit check</span><h1>Is AppAIx the right builder for this app?</h1><p class="sec-a">Five questions. We'll tell you honestly, even when the answer is another tool.</p></div>
    <div class="sc-card ax-fit rv" data-ax-fit></div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="head-row rv"><div><span class="eyebrow">Works with TestAIx</span><h1>Built it with AppAIx? Check it with TestAIx.</h1></div><div><p class="sec-a">AppAIx builds and runs the app. TestAIx walks its journeys before you publish. Same sign-in rules, same Azure tenant, same rule that people approve what ships.</p><div class="actions">${go('testaix', 'Meet TestAIx', 'btn outline')}</div></div></div><div class="st2-sec">${famStageHTML()}</div>
  </div></section>

  <section class="section white" id="faq"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>Questions about AppAIx</h1></div><div class="faq rv">${AX_FAQ.map(([q, a]) => `<details><summary>${q}</summary><p class="sec">${a}</p></details>`).join('')}</div></div></section>
  ${axBand()}`;
}

function appaixHowPage() {
  const shots = [
    ['New project', 'Start blank, pick a starter or let Captain Croak ask three questions and fill in the project for you.', `<div class="axs-new"><span class="on">Ask Croaky</span><span>Blank</span><span>Starter: Intake form</span></div>`],
    ['Plan mode', 'The agent proposes phases and asks multiple-choice questions about the parts that matter: who approves, who can see what, what gets emailed. You read and adjust the plan before it builds.', `<div class="axs-plan">${['Data model and roles', 'Request form', 'Approval flow', 'Weekly report'].map((t, i) => `<p style="--d:${i * .4}s"><i>✓</i>${t}</p>`).join('')}</div>`],
    ['Build', 'It writes the code, creates the database and gives you a live preview address you can click through while it works.', `<div class="axs-build"><span class="u">preview · leave-requests-dev.appaix.sentraix.com</span><i style="--w:92%"></i><i style="--w:70%"></i><i style="--w:84%"></i></div>`],
    ['Preview and publish', 'Try it in Development. When it is right, publish to Production. If your organization requires it, a second person approves first.', `<div class="axs-pub"><span>Development</span><em>→</em><span class="pr">Production</span><b>✓ Approved by Priya (IT)</b></div>`],
    ['Run', 'Apps keep working after launch: scheduled jobs, a database, file storage, SFTP drop folders and app mailboxes.', `<div class="axs-run">${['Jobs', 'Schedules', 'Database', 'Files', 'SFTP', 'Mail'].map((c, i) => `<span style="--d:${i * .15}s">${c}</span>`).join('')}</div>`]
  ];
  return pageHero({crumb:'<a href="/appaix">AppAIx</a> / How it works', title:'How AppAIx turns a request into a running app', lead:'Five stages, each one visible to you. You approve the plan, try the preview and decide when it goes to production.', art:`<div class="sketch-card" style="padding:0;overflow:hidden">${axBuild()}</div>`, actions:`${go(APP.request, 'Request access')}${go('appaix/enterprise', 'Enterprise controls', 'btn outline')}`}) + `
  <section class="section st2-sec"><div class="wrap"><div class="head-row rv"><h1>Watch one build, start to finish</h1><p class="sec-a">A sticky note becomes a hosted app with a database, and a person approves it before it goes live.</p></div>${axStageHTML()}</div></section>
  <section class="section white"><div class="wrap ax-how">${shots.map(([h, p, v], i) => `<div class="ax-how-row rv"><div><span class="ax-n">${i + 1}</span><h1>${h}</h1><p class="sec-a">${p}</p></div><div class="ax-how-vis" aria-hidden="true"><span class="ax-ex">Example</span>${v}</div></div>`).join('')}</div></section>
  <section class="section"><div class="wrap grid-5-7" style="align-items:start"><div class="rv"><h1>What you control at each step</h1></div><div>${notes([['Before it builds', 'You read the plan and answer its questions.'], ['While it builds', 'A live preview address you can click through.'], ['Before production', 'Optional second-person approval for every release.'], ['After launch', 'Roles, audit log and credit budgets per app.']])}</div></div></section>
  ${axBand()}`;
}

function appaixEnterprisePage() {
  const rows = [
    ['Sign-in and SSO', 'Entra ID, Okta, Google or any OIDC provider. People sign in to every app with the account they already use.'],
    ['Roles', 'Org Admin, Creator, project Owner, Editor and Viewer. Private workspaces for work in progress.'],
    ['Production approval', 'Require a second person to approve every production release.'],
    ['Audit log', 'Who changed what, and when, across projects and apps.'],
    ['Secrets and connections', 'Secrets are sealed and never written into the code. Outside APIs go through a credential gate.'],
    ['Data', 'SQLite, JSON files or PostgreSQL per app. Download your data at any time.'],
    ['Azure identity', 'Entra sign-in and Azure workload identity for apps that reach Azure resources.'],
    ['Budgets and limits', 'Credit budgets per organization, project, agent and app.']
  ];
  return pageHero({crumb:'<a href="/appaix">AppAIx</a> / Enterprise controls', title:'Answers for your IT and security reviewer', lead:'AppAIx is built so the person who needs the app can describe it, and the person who owns security can still say yes with confidence.', art:`<div class="sketch-card ax-shield-art" aria-hidden="true">${axMark('sh')}<div class="ax-locks">${['SSO', 'Roles', 'Approval', 'Audit', 'Secrets'].map((t, i) => `<span style="--d:${i * .3}s">${t}</span>`).join('')}</div></div>`, actions:`${go('contact?product=AppAIx&interest=Security%20review', 'Start a security review')}${go(APP.request, 'Request access', 'btn outline')}`}) + `
  <section class="section white"><div class="wrap"><div class="ax-ent">${rows.map(([h, p], i) => `<div class="ax-ent-row rv"><span class="ax-n">${i + 1}</span><p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}</div></div></section>
  ${axBand('Bring your security questionnaire.', 'We will answer it in writing and walk your reviewer through the controls on a call.')}`;
}

/* ---------------- AppAIx vs Lovable / Emergent ---------------- */
const AX_VS = {
  lovable:{name:'Lovable', t:'AppAIx vs Lovable',
    lead:'Lovable is a popular AI app builder for founders and product teams who want a polished app fast, with public self-serve plans. AppAIx is built for internal tools that an IT team has to approve.',
    verdict:'Pick AppAIx when the app is for people inside your company and IT needs SSO, roles, an approval step and an audit trail on day one. Pick Lovable when you are building a customer-facing app or prototype and want to sign up today on a public plan.',
    them:{price:'Free plan, Pro from $25 a month, Business from $50 a month, Enterprise custom', model:'Credits spent per prompt, heavier builds use more', access:'Public self-serve sign-up', gov:'SSO from Business. SCIM, audit logs and publishing controls on Enterprise', built:'Web apps and prototypes', hosting:'Hosted by Lovable. Deploy on your own AWS in private preview for some Enterprise customers'},
    when:['You are building a customer-facing app or a prototype', 'You want to sign up today on a public plan', 'A large community and template library matter to you'],
    sources:[['Lovable plans (docs)', 'https://docs.lovable.dev/introduction/subscription-plans'], ['Superblocks, Lovable pricing 2026', 'https://www.superblocks.com/blog/lovable-dev-pricing'], ['Softr, Lovable pricing guide', 'https://v2.softr.io/blog/lovable-pricing'], ['Superblocks, Lovable Enterprise review', 'https://www.superblocks.com/blog/lovable-enterprise']]},
  emergent:{name:'Emergent', t:'AppAIx vs Emergent',
    lead:'Emergent is an agentic app builder that designs, codes and publishes full-stack web and mobile apps from chat, with public credit plans. AppAIx is built for internal tools that run under your company\'s sign-in, roles and approvals.',
    verdict:'Pick AppAIx when the app runs inside your company and IT wants SSO, two-person production approval, SFTP and mailboxes, and Azure identity. Pick Emergent when you need a native mobile app or want to start today on a public self-serve plan.',
    them:{price:'Free with 10 credits a month, Standard $20 a month, Pro $200 a month, Enterprise custom', model:'Monthly credit allowance, top-ups as needed', access:'Public self-serve sign-up', gov:'Enterprise adds user-level credit limits, audit logs and self-hosted database support', built:'Full-stack web and mobile apps', hosting:'Hosted by Emergent, with code export'},
    when:['You need a native iOS or Android app', 'You want to sign up today on a public plan', 'You plan to export the code and host it yourself later'],
    sources:[['Emergent pricing', 'https://emergent.sh/pricing'], ['UsagePricing, Emergent pricing', 'https://www.usagepricing.com/blueprint/emergent'], ['eesel, Emergent AI pricing 2026', 'https://www.eesel.ai/blog/emergent-ai-pricing'], ['Dupple, Emergent review', 'https://dupple.com/reviews/emergent']]}
};
const AX_US = {price:'Not public yet. Talk to us for early access pricing', model:'Credits, with budgets per organization, project, agent and app', access:'Open to SentrAIx customers first. New customers talk to sales or the founder', gov:'SSO (Entra ID, Okta, Google, OIDC), roles, two-person production approval, audit log and sealed secrets on every app', built:'Internal web apps with jobs, schedules, SFTP and app mailboxes', hosting:'Hosted by SentrAIx on Azure, with Entra sign-in and Azure workload identity'};
const AX_ROWS = [['Who it is for', 'built'], ['Getting access', 'access'], ['Price', 'price'], ['How usage is charged', 'model'], ['IT and security controls', 'gov'], ['Where it runs', 'hosting']];
const axCompareCards = () => `<div class="ax-cmp">
  <div class="ax-cmp-card us rv"><div class="vc-top">${croakyImg('vc-frog', '')}<span class="vs-pick">Croaky's pick for internal apps</span></div>${axLogo('cmp')}<ul>${['Built for internal tools IT has to approve', 'SSO, roles, audit log and sealed secrets on every app', 'A second person can approve each production release', 'SFTP, app mailboxes, jobs and schedules', 'Credit budgets per project, agent and app', 'Runs on Azure with Entra sign-in'].map(t => `<li><i>✓</i>${t}</li>`).join('')}</ul>${go(APP.request, 'Request access', 'btn')}</div>
  ${['lovable', 'emergent'].map(k => { const v = AX_VS[k]; return `<div class="ax-cmp-card rv"><p class="ax-cmp-name">${v.name}</p><p class="sec">${v.lead.split('. ')[0]}.</p><p class="ax-cmp-l">Stronger when</p><ul class="them">${v.when.map(t => `<li>${t}</li>`).join('')}</ul><a class="vc-link" href="/appaix/vs-${k}">Full comparison</a></div>`; }).join('')}
</div><p class="small vs-src">Competitor details from their public pricing pages and independent reviews, checked ${APP.checked}.</p>`;

function appaixVsPage(k) {
  const v = AX_VS[k];
  return pageHero({crumb:`<a href="/appaix">AppAIx</a> / vs ${v.name}`, title:v.t, lead:v.lead, art:`<div class="sketch-card" style="padding:0;overflow:hidden">${axBuild()}</div>`, actions:axHeroCta()}) + `
  <section class="section tight white"><div class="wrap"><div class="vs-verdict rv">${croakyImg('vs-frog', '')}<div><span class="eyebrow">Croaky's verdict</span><p class="vs-verdict-t">${v.verdict}</p></div></div></div></section>
  <section class="section"><div class="wrap">
    <div class="head-row rv"><h1>Side by side</h1><p class="small">Last checked ${APP.checked}</p></div>
    <div class="h2h rv" style="margin-top:24px"><div class="h2h-head"><div class="h2h-us">${axMark('h2')}<span><span class="vs-pick">Croaky's pick</span>AppAIx</span></div><span class="h2h-vs">vs</span><div class="h2h-them">${v.name}</div></div>
      ${AX_ROWS.map(([l, f]) => `<div class="ax-row"><span class="h2h-v us">${AX_US[f]}</span><span class="h2h-l">${l}</span><span class="h2h-v">${v.them[f]}</span></div>`).join('')}</div>
  </div></section>
  <section class="section white"><div class="wrap grid2" style="align-items:start">
    <div class="rv ax-cmp-card us"><div class="vc-top">${croakyImg('vc-frog', '')}<p class="h2">Choose AppAIx when</p></div><ul>${['The app is for people inside your company', 'IT needs SSO, roles, approvals and an audit log before go-live', 'The app has to pick up partner files, send mail or run on a schedule', 'You want spend capped per project and per app', 'You already run on Azure and Entra ID'].map(t => `<li><i>✓</i>${t}</li>`).join('')}</ul><div class="actions">${go(APP.request, 'Request access')}</div></div>
    <div class="rv ax-cmp-card"><p class="h2">Choose ${v.name} when</p><ul class="them">${v.when.map(t => `<li>${t}</li>`).join('')}</ul></div>
  </div></section>
  <section class="section tight white"><div class="wrap"><p class="small vs-sources rv">Sources, checked ${APP.checked}: ${v.sources.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join(' · ')}. ${v.name} is a trademark of its owner. This page is our own comparison and is not endorsed by ${v.name}. Spot something out of date? <a href="/contact?interest=Comparison%20correction">Tell us</a>.</p></div></section>
  ${axBand()}`;
}

function operationsPage() {
  return pageHero({crumb:'Solutions / Operations', title:'Stop waiting on the engineering queue for internal tools.', lead:'Operations, finance and IT teams describe the app they need. AppAIx builds and hosts it, with the sign-in, roles and approvals your IT team expects.', art:`<div class="sketch-card" style="padding:0;overflow:hidden">${axBuild()}</div>`, actions:axHeroCta()}) + `
  <section class="section st2-sec"><div class="wrap"><div class="head-row rv"><h1>From a request to a running app</h1><p class="sec-a">The person who needs the tool describes it. IT approves before it goes live.</p></div>${axStageHTML()}</div></section>
  <section class="section white"><div class="wrap"><div class="head-row rv"><h1>The apps operations teams ask for</h1><p class="sec-a">Each one is a starter in AppAIx.</p></div><div class="ax-builds" style="margin-top:28px">${AX_BUILDS.map(([h, p, ic]) => `<div class="ax-build rv">${di(ic)}<p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}</div></div></section>
  ${axBand()}`;
}

/* ---------- pricing with product tabs ---------- */
function pricingFamily(params) {
  const ax = /appaix/i.test(params.get('product') || '');
  return `<section class="section tight"><div class="wrap"><div class="px-tabs" role="tablist" aria-label="Choose a product">
    <button class="tx" role="tab" aria-selected="${!ax}" data-px-tab="tx">TestAIx</button>
    <button class="ax" role="tab" aria-selected="${ax}" data-px-tab="ax">${axMark('pt')}AppAIx</button></div>
    <p class="px-shared">No per-seat pricing, on either product.</p></div></section>
  <div data-px="tx" ${ax ? 'hidden' : ''}>${pricingPage(params)}</div>
  <div data-px="ax" ${ax ? '' : 'hidden'}>
    <section class="section"><div class="wrap"><div class="ax-price rv">${axLogo('pr')}
      <p class="big">Early access pricing, on request.</p>
      <p class="sec-a">AppAIx is priced on usage, measured in credits. Plans and prices are not public yet. AppAIx is open to existing SentrAIx customers first, and new customers can talk to sales or to the founder directly.</p>
      <div class="actions" style="justify-content:center">${go(APP.request, 'Talk to sales', 'btn')}${go(APP.founder, 'Talk to the founder', 'btn outline')}</div>
      <p class="small">Already a SentrAIx customer? <a href="${APP.signin}" target="_blank" rel="noopener">Sign in to AppAIx</a></p></div>
      <div class="grid-5-7" style="margin-top:48px;align-items:start"><div class="rv"><h1>What you can control</h1></div><div>${notes([['Credits', 'Usage is measured in credits, so you pay for building and running, not for seats.'], ['Budgets', 'Set credit budgets per organization, project, agent and app.'], ['No per-seat fees', 'Everyone who needs an app can use it.']])}</div></div>
    </div></section>${axBand()}</div>`;
}
/* ---------- security: product controls for both ---------- */
function securityFamily(params) {
  const rows = [['Single sign-on', 'Microsoft Entra ID sign-in', 'Entra ID, Okta, Google or any OIDC provider'], ['Roles', 'Team roles in the workspace', 'Org Admin, Creator, project Owner, Editor, Viewer'], ['Approval before release', 'Your team makes the release call', 'Optional two-person approval for production'], ['Audit trail', 'Evidence for every run and finding', 'Audit log of who changed what'], ['Secrets', 'Test credentials kept out of reports', 'Sealed secrets and a credential gate for outside APIs'], ['Where it runs', 'Hosted SaaS or your Azure subscription', 'Hosted on Azure, with Azure workload identity'], ['Your data', 'Not used to train AI models', 'Download any app\'s data at any time']];
  return securityPage(params).replace('Where TestAIx stands today', 'Where SentrAIx stands today, for TestAIx and AppAIx') + `
  <section class="section white" id="product-controls"><div class="wrap"><div class="rv"><h1>Product controls</h1><p class="sec-a">The controls each product gives your team.</p>
  <div style="overflow-x:auto"><table class="sec-tbl"><thead><tr><th>Control</th><th class="txh">TestAIx</th><th class="axh">AppAIx</th></tr></thead><tbody>${rows.map(([a, b, c]) => `<tr><th>${a}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>
  <div class="actions">${go('contact?interest=Security%20review', 'Start a security review')}${go('appaix/enterprise', 'AppAIx enterprise controls', 'btn outline')}</div></div></div></section>`;
}


const REG = {"tx": {"name": "TestAIx", "tag": "Tests every release", "home": "testaix", "product": [["testaix", "TestAIx overview", "Your testing buddy for every release", "browser"], ["testaix/product", "How TestAIx works", "Connect, explore, run, review", "journey"], ["probe", "Probe", "Tries to break your app before customers do", "bug", "New"], ["flows", "Flows", "Signup, billing, permissions, checkout", "map"], ["evidence-pack", "Sample evidence pack", "Click through a real run", "evidence"], ["testaix/product?section=capabilities", "Integrations", "CI pipelines, CLI and evidence", "plug"], ["governed-autonomy", "Governed autonomy", "Boundaries and human sign-off", "decide"], ["compare", "Compare TestAIx", "vs TestMu AI, mabl, QA Wolf and more", "chart"]], "solutions": [["solutions/engineering", "Engineering leaders", "Merge and still sleep well", "code"], ["solutions/qa", "QA and test teams", "More time for real testing", "bug"], ["solutions/b2b-saas", "B2B SaaS release testing", "Signup to paid to permissions", "saas"], ["solutions/ai-builders", "Founders of AI-built apps", "Test what Lovable, Bolt or Cursor wrote", "rocket"], ["use-cases", "Product, support and leaders", "Everyone who cares about a release", "people"]], "tools": [["qa-maturity", "QA Maturity Index", "8 levels, a score and a certificate", "flag"], ["release-readiness-score", "Release readiness score", "12 questions, a score out of 100", "chart"], ["qa-cost-calculator", "QA cost calculator", "Per-seat tools vs a QA hire vs TestAIx", "coin"], ["critical-flow-mapper", "Critical flow mapper", "The 10 flows to test first", "map"], ["test-case-writer", "Test case writer", "User story to test cases", "report"], ["release-postmortem-template", "Postmortem template", "Fill in, download for Word", "report"], ["scorecard", "Journey risk scorecard", "Three minutes, one risk score", "shield"], ["checklist", "Release checklist", "What proves AI-written code works", "evidence"], ["journey-check", "Journey Check", "Croaky walks your signup, free", "journey"]], "learn": [["qna", "TestAIx questions", "Testing, pricing, data and fit", "chat"], ["case-studies", "Customer stories", "Teams testing with TestAIx", "people"], ["bugs", "Release Day bug library", "Bugs that reach customers", "bug"], ["the-croak", "The Croak", "A weekly QA email from Croaky", "calendar"], ["events", "Bug Hunt Live", "Monthly, on LinkedIn Live", "play"], ["the-pond", "The Pond", "For the Founding 100", "people"]], "pricing": "pricing?product=testaix", "signin": "https://app.testaix.sentraix.com", "cta": ["start", "Start free"], "extra_keys": ["start", "field-guide", "testaix/solutions", "testaix/free-tools", "testaix/product"]}, "ax": {"name": "AppAIx", "tag": "Builds internal apps", "home": "appaix", "product": [["appaix", "AppAIx overview", "Describe an app. Get a working, hosted app.", "rocket", "New"], ["appaix/how-it-works", "How AppAIx works", "Describe, plan, build, publish", "journey"], ["appaix/enterprise", "Enterprise controls", "SSO, roles, approvals, audit log", "lock"], ["appaix/vs-lovable", "AppAIx vs Lovable", "Which builder fits which job", "chart"], ["appaix/vs-emergent", "AppAIx vs Emergent", "Which builder fits which job", "chart"]], "solutions": [["solutions/operations", "Operations teams", "Internal tools without the queue", "calendar"], ["solutions/finance", "Finance teams", "Approvals, trackers and reports", "bank"], ["solutions/it", "IT and platform owners", "Say yes to internal apps, safely", "shield"]], "tools": [["appaix/tools/backlog-cost", "Backlog cost calculator", "What the internal tool queue costs you", "coin"], ["appaix/tools/app-spec-writer", "App spec writer", "One sentence to a one-page app spec", "report"], ["appaix/tools/it-approval-checklist", "IT approval checklist", "What IT checks before an app goes live", "shield"], ["appaix/tools/spreadsheet-risk-check", "Spreadsheet risk check", "Which spreadsheet should become an app first", "chart"], ["appaix/fit-check", "AppAIx fit check", "Five questions, an honest answer", "decide"]], "learn": [["appaix/faq", "AppAIx questions", "Access, pricing, data and control", "chat"]], "pricing": "pricing?product=appaix", "signin": "https://appaix.sentraix.com", "cta": ["contact?product=AppAIx&interest=AppAIx%20early%20access", "Request access"], "extra_keys": ["appaix/solutions", "appaix/free-tools"]}, "shared": {"platform": [["azure", "Azure deployment", "Runs in our cloud or yours", "cloud"], ["security", "Security", "Controls for both products", "shield"], ["pricing", "Pricing", "Both products, no per-seat fees", "coin"]], "industries": [["industries/b2b-saas", "B2B SaaS", "What each product does for SaaS teams", "saas"], ["industries/fintech", "Fintech", "Money movement and back office", "bank"], ["industries/ecommerce", "E-commerce", "Checkout and store operations", "cart"]], "company": [["company", "About SentrAIx", "AI that does the work, people who decide", "eye"], ["partners", "Partners", "Marketplace and delivery", "people"], ["blogs", "Blog", "Notes from both product teams", "report"], ["croaky", "Meet Captain Croak", "Our bug-eating mascot", "bug"], ["contact", "Contact", "Sales, the founder, support", "headset"]]}};

/* ===== v11: site organisation by product ===== */
const PNAME = {tx:'TestAIx', ax:'AppAIx'};
const pLogo = (p, cls='') => p === 'ax' ? axLogo(cls) : txLogo();
const pKeyOf = (href) => href.split('?')[0];
const PAGE_PRODUCT = (() => { const m = {}; ['tx','ax'].forEach(p => { const r = REG[p]; [...r.product, ...r.solutions, ...r.tools, ...r.learn].forEach(i => m[pKeyOf(i[0])] = p); r.extra_keys.forEach(k => m[k] = p); }); return m; })();
const productOf = (key) => PAGE_PRODUCT[key] || (key.startsWith('appaix') ? 'ax' : (key.startsWith('vs/') || key.startsWith('testaix') || key.startsWith('flows/')) ? 'tx' : null);
const regCard = (i, p) => `<a class="rg-card ${p} rv" href="/${i[0]}">${di(i[3])}<span><b>${i[1]}${i[4] ? ` <i class="m-new">${i[4]}</i>` : ''}</b><span>${i[2]}</span></span><em aria-hidden="true">→</em></a>`;
const regGrid = (items, p) => `<div class="rg-grid">${items.map(i => regCard(i, p)).join('')}</div>`;
const pChip = (p) => `<span class="pchip ${p}">${p === 'ax' ? axMark('chip') : '<span class="tx-dot"></span>'}${PNAME[p]}</span>`;

/* product sub-navigation bar */
function pbarHTML(p, key) {
  const r = REG[p];
  const links = p === 'tx'
    ? [['testaix','Overview'],['testaix/product','How it works'],['probe','Probe'],['flows','Flows'],['compare','Compare'],['testaix/solutions','Solutions'],['testaix/free-tools','Free tools'],[r.pricing,'Pricing']]
    : [['appaix','Overview'],['appaix/how-it-works','How it works'],['appaix/enterprise','Enterprise'],['appaix?section=compare','Compare'],['appaix/solutions','Solutions'],['appaix/free-tools','Free tools'],[r.pricing,'Pricing']];
  return `<nav class="pbar ${p}" aria-label="${PNAME[p]} pages"><div class="wrap pbar-in">
    <a class="pbar-brand" href="/${r.home}">${p === 'ax' ? axMark('pb') : '<span class="tx-mark"><svg viewBox="0 0 48 48"><rect width="48" height="48" rx="10.5" fill="#1E293B"/><circle cx="21" cy="21" r="9" fill="none" stroke="#fff" stroke-width="4"/><path d="M28 28l9 9" stroke="#FF9A85" stroke-width="5" stroke-linecap="round"/></svg></span>'}<b>${PNAME[p]}</b><span>${r.tag}</span></a>
    <div class="pbar-links">${links.map(([h, t]) => `<a href="/${h}" ${h === key ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</div>
    <div class="pbar-cta"><a class="pbar-si" href="${r.signin}" target="_blank" rel="noopener">Sign in</a><a class="pbar-btn" href="/${r.cta[0]}">${r.cta[1]}</a></div>
  </div></nav>`;
}

/* hub pages */
function productHub(p, kind) {
  const r = REG[p], n = PNAME[p];
  const T = {
    solutions: [`${n} solutions`, p === 'tx' ? 'TestAIx checks the journeys your customers depend on before every release. Pick the page written for your team.' : 'AppAIx builds the internal apps your team keeps asking for, with the controls IT expects. Pick the page written for your team.'],
    tools: [`Free ${n} tools`, p === 'tx' ? 'Free tools for release confidence and QA. No sales call, and most need no signup.' : 'Free tools for teams waiting on internal apps, and for the IT owner who has to approve them. No sales call.']
  }[kind];
  const items = kind === 'solutions' ? r.solutions : r.tools;
  return `<section class="hub-hero ${p}"><div class="wrap"><div class="crumb"><a href="/">SentrAIx</a> / <a href="/${r.home}">${n}</a> / ${kind === 'solutions' ? 'Solutions' : 'Free tools'}</div>
    ${pLogo(p, 'hub')}<h1>${T[0]}</h1><p class="sec-a">${T[1]}</p></div></section>
  <section class="section white"><div class="wrap">${regGrid(items, p)}
    ${kind === 'solutions' ? `<div class="hub-sub rv"><p class="h2">By industry, both products</p>${regGrid(REG.shared.industries, 'both')}</div>` : ''}
    ${kind === 'tools' && p === 'tx' ? `<div class="hub-sub rv"><p class="h2">Learn and community</p>${regGrid(r.learn, p)}</div>` : ''}
    <p class="hub-other rv">Looking for ${p === 'tx' ? 'AppAIx' : 'TestAIx'}? ${go((p === 'tx' ? 'appaix' : 'testaix') + '/' + (kind === 'solutions' ? 'solutions' : 'free-tools'), `See ${p === 'tx' ? 'AppAIx' : 'TestAIx'} ${kind === 'solutions' ? 'solutions' : 'free tools'}`, 'tcta')}</p>
  </div></section>
  ${kind === 'tools' ? `<section class="section"><div class="wrap">${capture(p === 'tx' ? {list:'the-croak'} : {list:'appaix-updates', title:'AppAIx updates', text:'Early access news, new starter apps and tips from the AppAIx team. One email a month.', button:'Get AppAIx updates'})}</div></section>` : (p === 'ax' ? axBand() : ctaBand())}`;
}

function allToolsHub() {
  return `<section class="hub-hero"><div class="wrap"><div class="crumb"><a href="/">SentrAIx</a> / Free tools</div><h1>Free tools, sorted by product</h1><p class="sec-a">Every free tool on this site belongs to one product. Testing and release tools are TestAIx. Internal app and IT approval tools are AppAIx.</p>
    <div class="actions"><a class="btn" href="/resources?section=tx-tools" style="background:var(--tx)">TestAIx tools</a><a class="btn" href="/resources?section=ax-tools" style="background:var(--ax);border-color:var(--ax)">AppAIx tools</a></div></div></section>
  <section class="section white" id="tx-tools"><div class="wrap"><div class="hub-head rv">${txLogo()}<p class="sec-a">For testing and release confidence</p></div>${regGrid(REG.tx.tools, 'tx')}</div></section>
  <section class="section" id="ax-tools"><div class="wrap"><div class="hub-head rv">${axLogo('hub2')}<p class="sec-a">For internal apps and the IT owner who approves them</p></div>${regGrid(REG.ax.tools, 'ax')}</div></section>
  <section class="section white"><div class="wrap"><div class="hub-head rv"><p class="h2">Learn and community</p></div>${regGrid([...REG.tx.learn, ...REG.ax.learn, REG.shared.company[2]], 'both')}</div></section>`;
}

/* site map by product, used on the home page and the 404 */
const siteMap = () => `<div class="smap">${['tx','ax'].map(p => { const r = REG[p]; return `<div class="smap-col ${p} rv"><a class="smap-h" href="/${r.home}">${pLogo(p, 'sm')}<span>${r.tag}</span></a>
  ${[['Product', r.product], ['Solutions', r.solutions], ['Free tools', r.tools]].map(([h, l]) => `<div class="smap-g"><p>${h}</p>${l.map(i => `<a href="/${i[0]}">${i[1]}</a>`).join('')}</div>`).join('')}
  <div class="smap-g"><p>Get started</p><a href="/${r.pricing}">${PNAME[p]} pricing</a><a href="/${r.cta[0]}">${r.cta[1]}</a><a href="${r.signin}" target="_blank" rel="noopener">Sign in to ${PNAME[p]}</a></div></div>`; }).join('')}
  <div class="smap-col both rv"><p class="smap-h2">Both products</p>${[['Platform', REG.shared.platform], ['By industry', REG.shared.industries], ['Company', REG.shared.company]].map(([h, l]) => `<div class="smap-g"><p>${h}</p>${l.map(i => `<a href="/${i[0]}">${i[1]}</a>`).join('')}</div>`).join('')}</div></div>`;

/* industries: what each product does */
const INDUSTRY = {
  'b2b-saas': {name:'B2B SaaS', lead:'Your customers pay for signup, billing and permissions to work. Your own team runs on spreadsheets nobody owns. Each product takes one side.',
    tx:['Signup and onboarding', 'Plan upgrades and billing', 'Roles and permissions', 'Team invites'], ax:['Customer onboarding tracker', 'Discount approval flow', 'Renewal risk dashboard', 'Support escalation intake'], txLink:'solutions/b2b-saas'},
  'fintech': {name:'Fintech', lead:'Money movement has to work for customers every release, and the back office needs tools with approvals and an audit trail. Each product takes one side.',
    tx:['Account opening steps', 'Payments and transfers', 'Statements and limits', 'Admin roles'], ax:['Exception review queue', 'Reconciliation tracker', 'Vendor onboarding with approvals', 'Weekly risk report email'], txLink:'flows'},
  'ecommerce': {name:'E-commerce', lead:'Search to checkout has to work on every release, and store operations need small tools that keep changing. Each product takes one side.',
    tx:['Search to cart', 'Checkout and payment', 'Discount codes', 'Orders and returns'], ax:['Returns approval portal', 'Supplier file drop over SFTP', 'Stock alert dashboard', 'Promo calendar booking'], txLink:'flows'}
};
function industryPage(k) {
  const d = INDUSTRY[k];
  return pageHero({crumb:`Industries / ${d.name}`, title:`${d.name}: test what customers use, build what your team needs.`, lead:d.lead, art:`<div class="sketch-card ind-art"><div class="ind-split"><div class="tx">${txLogo()}<span>Customer journeys</span></div><div class="ax">${axLogo('ind')}<span>Internal apps</span></div></div></div>`, actions:`${go('testaix', 'See TestAIx', 'btn')}${go('appaix', 'See AppAIx', 'btn outline')}`}) + `
  <section class="section white"><div class="wrap ind-cols">
    <div class="ind-col tx rv">${pChip('tx')}<h1>What TestAIx checks before each release</h1><ul>${d.tx.map(t => `<li>${t}</li>`).join('')}</ul><p class="sec">TestAIx walks these journeys like a customer, brings evidence and leaves the ship call to your team.</p><div class="actions">${go(d.txLink, 'See how', 'btn outline')}${go('start', 'Start testing free')}</div></div>
    <div class="ind-col ax rv">${pChip('ax')}<h1>What AppAIx builds for your team</h1><ul>${d.ax.map(t => `<li>${t}</li>`).join('')}</ul><p class="sec">Describe the app, AppAIx builds and hosts it with sign-in, roles and production approval.</p><div class="actions">${go('appaix', 'See how', 'btn outline')}${go(APP.request, 'Request access', 'btn ax-btn')}</div></div>
  </div></section>
  <section class="section"><div class="wrap"><div class="head-row rv"><h1>Using both?</h1><p class="sec-a">Build the internal tool with AppAIx, then let TestAIx walk it before you publish. Same sign-in rules and the same rule that people approve what ships.</p></div><div class="st2-sec">${famStageHTML()}</div></div></section>`;
}

/* AppAIx solutions: finance and IT */
function axSolutionPage(o) {
  return pageHero({crumb:`<a href="/appaix/solutions">AppAIx solutions</a> / ${o.crumb}`, title:o.title, lead:o.lead, art:`<div class="sketch-card" style="padding:0;overflow:hidden">${axBuild()}</div>`, actions:axHeroCta()}) + `
  <section class="section white"><div class="wrap"><div class="head-row rv"><h1>${o.head}</h1><p class="sec-a">${o.sub}</p></div><div class="ax-builds" style="margin-top:28px">${o.items.map(([h, p, ic]) => `<div class="ax-build rv">${di(ic)}<p class="h2">${h}</p><p class="sec">${p}</p></div>`).join('')}</div></div></section>
  ${o.extra || ''}
  <section class="section white"><div class="wrap"><div class="head-row rv"><h1>Free tools for this</h1><p class="sec-a">No sales call.</p></div>${regGrid(o.tools.map(i => REG.ax.tools[i]), 'ax')}</div></section>
  ${axBand()}`;
}
const AX_SOL = {
  finance: () => axSolutionPage({crumb:'Finance', title:'Finance tools with approvals and an audit trail, without the queue.', lead:'Spend approvals, exception trackers and month-end checklists usually live in spreadsheets. Describe the tool, AppAIx builds and hosts it with sign-in, roles and a record of who changed what.', head:'Apps finance teams ask for', sub:'Each of these can start from one sentence.',
    items:[['Spend approval form', 'Requests route to the right approver with a clear status.', 'coin'], ['Invoice exception tracker', 'Owners, due dates and notes in one place.', 'report'], ['Month-end close checklist', 'Tasks by owner, with progress the controller can see.', 'calendar'], ['Budget vs actual dashboard', 'Refreshed on a schedule, shared with the right roles.', 'chart'], ['Vendor onboarding portal', 'Vendors upload files, finance approves.', 'cloud'], ['Weekly cash email', 'A summary that sends itself every Monday.', 'calendar']], tools:[0, 3, 1]}),
  it: () => axSolutionPage({crumb:'IT and platform owners', title:'Say yes to internal apps without losing control.', lead:'Teams will build tools either way. AppAIx gives you SSO, roles, two-person production approval, an audit log, sealed secrets and budgets on every app, so the answer can be yes.', head:'What IT controls on every app', sub:'Set once for the organization.',
    items:[['Single sign-on', 'Entra ID, Okta, Google or any OIDC provider.', 'lock'], ['Roles', 'Org Admin, Creator, project Owner, Editor, Viewer.', 'people'], ['Production approval', 'A second person approves every release, if you require it.', 'decide'], ['Audit log', 'Who changed what, and when.', 'report'], ['Secrets and connections', 'Sealed secrets and a credential gate for outside APIs.', 'shield'], ['Budgets', 'Credit limits per organization, project, agent and app.', 'coin']],
    extra:`<section class="section"><div class="wrap grid2" style="align-items:center"><div class="rv"><h1>Bring your security questionnaire</h1><p class="sec-a">We answer in writing and walk your reviewer through the controls.</p><div class="actions">${go('contact?product=AppAIx&interest=Security%20review', 'Start a security review')}${go('appaix/enterprise', 'All enterprise controls', 'btn outline')}</div></div><div class="rv">${regCard(REG.ax.tools[2], 'ax')}</div></div></section>`, tools:[2, 4, 3]})
};

/* ---------- AppAIx lead magnets ---------- */
const axToolHero = (crumb, title, lead) => `<section class="hub-hero ax tool-hero"><div class="wrap"><div class="crumb"><a href="/">SentrAIx</a> / <a href="/appaix">AppAIx</a> / <a href="/appaix/free-tools">Free tools</a> / ${crumb}</div>${pChip('ax')}<h1>${title}</h1><p class="sec-a">${lead}</p></div></section>`;
const moreAxTools = (skip) => `<section class="section"><div class="wrap"><div class="head-row rv"><h1>More free AppAIx tools</h1><p class="sec-a">For teams waiting on internal apps, and the IT owner who approves them.</p></div>${regGrid(REG.ax.tools.filter(i => i[0] !== skip), 'ax')}</div></section>`;
const axCapture = (list, title, text) => capture({list, title, text, button:'Email it to me'});

function backlogCostPage() {
  const f = (n, l, v, h) => `<label class="fld">${l}<input type="number" min="0" step="any" name="${n}" value="${v}"/>${h ? `<span class="small">${h}</span>` : ''}</label>`;
  return axToolHero('Backlog cost calculator', 'What is the internal tool queue costing you?', 'Five numbers about the tools your team is waiting for. You get an estimate of the hours and money the workarounds cost each quarter. It is your numbers, not ours.') + `
  <section class="section white"><div class="wrap grid2 tool-grid" style="align-items:start">
    <form class="form rv" data-bc novalidate><p class="h2">Your queue</p>
      ${f('n', 'Internal tool requests waiting', 12, 'Forms, trackers, dashboards, approvals')}
      ${f('weeks', 'Average weeks each one has waited', 10)}
      ${f('people', 'People affected per request', 5)}
      ${f('hrs', 'Hours each person loses per week to the workaround', 2, 'Copying between sheets, chasing approvals, rebuilding reports')}
      ${f('rate', 'Loaded cost per hour (USD)', 45)}
    </form>
    <div class="tool-out rv" data-bc-out aria-live="polite"></div>
  </div></section>
  <section class="section"><div class="wrap">${axCapture('appaix-backlog-cost', 'Email me this estimate', 'We send your numbers back as a one-page summary you can forward to your manager. One follow-up email from the AppAIx team, no drip.')}</div></section>
  ${moreAxTools('appaix/tools/backlog-cost')}${axBand()}`;
}

function specWriterPage() {
  return axToolHero('App spec writer', 'Turn one sentence into a one-page app spec.', 'Describe the internal app your team needs. You get screens, roles, data, approvals and notifications on one page, ready to share with IT or to paste into AppAIx.') + `
  <section class="section white"><div class="wrap grid2 tool-grid" style="align-items:start">
    <form class="form rv" data-sw novalidate><p class="h2">Describe the app</p>
      <label class="fld">What should it do?<textarea name="desc" required placeholder="For example: a leave request form for the ops team, the line manager approves, HR gets a weekly email report.">A leave request form for the ops team, the line manager approves, HR gets a weekly email report.</textarea></label>
      <div class="row2"><label class="fld">Who uses it?<select name="users"><option>Our team</option><option>The whole company</option><option>Our team and outside partners</option></select></label>
      <label class="fld">Sign-in<select name="sso"><option>Microsoft Entra ID</option><option>Okta</option><option>Google</option><option>Another OIDC provider</option></select></label></div>
      <label class="fld">Approvals<select name="appr"><option>One approver</option><option>Two steps</option><option>No approvals</option></select></label>
      <div><button class="btn ax-btn" type="submit">Write my spec</button></div>
    </form>
    <div class="tool-out rv" data-sw-out><p class="sec">Your spec appears here.</p></div>
  </div></section>
  <section class="section"><div class="wrap">${axCapture('appaix-spec', 'Email me the spec', 'We send the spec to your inbox, and the AppAIx team replies once about whether AppAIx can build it.')}</div></section>
  ${moreAxTools('appaix/tools/app-spec-writer')}${axBand()}`;
}

const ITC = [
  ['Identity', [['People sign in through our identity provider (SSO)', 1], ['Multi-factor sign-in is enforced by our identity provider', 0], ['Leavers lose access when their account is disabled', 1]]],
  ['Access', [['Roles are defined: who views, edits and approves', 1], ['Admin rights are limited to named people', 1]]],
  ['Change control', [['Development and production are separate', 1], ['Production releases need a second person to approve', 1], ['Every change is recorded in an audit log', 1]]],
  ['Data', [['We know where the app data is stored', 1], ['We can export all of the data at any time', 1], ['Retention is agreed with the data owner', 0], ['The app holds only the personal data it needs', 0]]],
  ['Secrets and integrations', [['No passwords or keys are written into the code', 1], ['Calls to outside APIs use approved credentials', 1], ['Partner file transfers use SFTP, not email', 1]]],
  ['Cost and ownership', [['A budget cap is set for the app', 1], ['There is a named business owner', 0], ['There is a named technical owner', 0]]]
];
function itChecklistPage() {
  let n = 0;
  return axToolHero('IT approval checklist', 'What should IT check before an internal app goes live?', '18 checks across identity, access, change control, data, secrets and ownership. Tick what is true for the app in front of you, then download the checklist for your review file. Checks marked "Built into AppAIx" are controls AppAIx gives every app.') + `
  <section class="section white"><div class="wrap grid-7-5 tool-grid" style="align-items:start">
    <div class="itc rv" data-itc>${ITC.map(([g, items]) => `<fieldset class="itc-g"><legend>${g}</legend>${items.map(([t, b]) => `<label class="itc-i"><input type="checkbox" data-i="${n++}"/><span>${t}</span>${b ? '<em>Built into AppAIx</em>' : ''}</label>`).join('')}</fieldset>`).join('')}</div>
    <div class="tool-out sticky-out rv" data-itc-out aria-live="polite"></div>
  </div></section>
  <section class="section"><div class="wrap">${axCapture('appaix-it-checklist', 'Email me the checklist', 'A clean copy for your review file, plus the AppAIx security summary. One email, no drip.')}</div></section>
  ${moreAxTools('appaix/tools/it-approval-checklist')}${axBand('Bring your security questionnaire.', 'We answer it in writing and walk your reviewer through the controls on a call.')}`;
}

const SRC_Q = ['More than five people edit it', 'It holds customer, staff or money data', 'People use it to approve things', 'Only one person knows how it works', 'There is no record of who changed what'];
function sheetRiskPage() {
  return axToolHero('Spreadsheet risk check', 'Which spreadsheet should become an app first?', 'List the spreadsheets that run real work. Five yes or no questions each. You get a risk score per sheet and the one to turn into a proper app first.') + `
  <section class="section white"><div class="wrap"><div class="src rv" data-src>
    <div class="src-head"><span>Spreadsheet</span>${SRC_Q.map(q => `<span>${q}</span>`).join('')}</div>
    <div data-src-rows></div>
    <button class="btn outline compact" type="button" data-src-add>Add a spreadsheet</button>
  </div><div class="tool-out rv" data-src-out aria-live="polite" style="margin-top:24px"></div></div></section>
  <section class="section"><div class="wrap">${axCapture('appaix-sheet-risk', 'Email me the results', 'Your scores as a short summary, and one note from the AppAIx team on turning your riskiest sheet into an app.')}</div></section>
  ${moreAxTools('appaix/tools/spreadsheet-risk-check')}${axBand()}`;
}

function fitCheckPage() {
  return axToolHero('Fit check', 'Is AppAIx the right builder for this app?', 'Five questions. We tell you honestly, even when the answer is another tool.') + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start">
    <div class="rv">${notes([['Takes two minutes', 'Five multiple-choice questions.'], ['Honest answer', 'If Lovable or Emergent fits better, we say so.'], ['Next step', 'Existing customers can request access. New customers talk to sales or the founder.']])}</div>
    <div class="sc-card ax-fit rv" data-ax-fit></div>
  </div></section>
  <section class="section"><div class="wrap">${axCapture('appaix-fit', 'Email me my result', 'Your answers and result, plus one reply from the AppAIx team.')}</div></section>
  ${moreAxTools('appaix/fit-check')}`;
}

function appaixFaqPage() {
  return axToolHero('Questions', 'Questions about AppAIx', 'Access, pricing, data and control. For TestAIx questions, see the TestAIx page.') + `
  <section class="section white"><div class="wrap grid-5-7" style="align-items:start"><div class="rv">${regCard(REG.ax.tools[4], 'ax')}<p class="hub-other">Looking for TestAIx? ${go('qna', 'TestAIx questions', 'tcta')}</p></div><div class="faq rv">${AX_FAQ.map(([q, a]) => `<details><summary>${q}</summary><p class="sec">${a}</p></details>`).join('')}</div></div></section>${axBand()}`;
}

const PAGES = {
  '':{t:'SentrAIx: AI agents for software teams',d:'SentrAIx builds governed AI agents for software teams. AppAIx builds and hosts internal apps from a plain description. TestAIx walks your customer journeys before every release.',r:companyHome},
  'testaix':{t:'TestAIx: AI testing for every release | SentrAIx',d:'TestAIx walks signup, billing and permissions like a real customer on every release, brings the evidence and leaves the ship call to your team. No per-seat pricing.',r:homePage},
  'testaix/product':{t:'TestAIx | How it works',d:'How TestAIx explores, runs and reports on your web application, and how it plugs into your CI pipeline.',r:productPage},
  'appaix':{t:'AppAIx: build internal apps by describing them',d:'AppAIx is an AI app builder for internal tools. Describe the app, an agent plans it with you, writes the code and hosts it with SSO, roles and approvals in place.',r:appaixPage},
  'appaix/how-it-works':{t:'How AppAIx works: describe, plan, build, publish',d:'How AppAIx turns a plain description into a running, hosted internal app: Captain Croak setup, plan mode, live preview, approval and publish.',r:appaixHowPage},
  'appaix/enterprise':{t:'AppAIx enterprise controls: SSO, roles, audit',d:'AppAIx enterprise controls: SSO with Entra ID, Okta or Google, roles, two-person production approval, audit log, sealed secrets and Azure identity.',r:appaixEnterprisePage},
  'appaix/vs-lovable':{t:'AppAIx vs Lovable: which AI app builder fits internal tools',d:'AppAIx vs Lovable, compared honestly: who each is for, access, pricing model, IT controls and where apps run. Checked December 18, 2026.',r:()=>appaixVsPage('lovable')},
  'appaix/vs-emergent':{t:'AppAIx vs Emergent: which AI app builder fits internal tools',d:'AppAIx vs Emergent, compared honestly: who each is for, access, pricing model, IT controls and where apps run. Checked December 18, 2026.',r:()=>appaixVsPage('emergent')},

  'testaix/solutions':{t:'TestAIx solutions by team | SentrAIx',d:'TestAIx for engineering leaders, QA teams, B2B SaaS and founders of AI-built apps: test the journeys customers depend on before every release.',r:()=>productHub('tx','solutions')},
  'appaix/solutions':{t:'AppAIx solutions by team | SentrAIx',d:'AppAIx for operations, finance and IT teams: internal apps built from a plain description, with SSO, roles and production approval.',r:()=>productHub('ax','solutions')},
  'testaix/free-tools':{t:'Free TestAIx tools for QA and release teams | SentrAIx',d:'Free TestAIx tools: QA Maturity Index, release readiness score, QA cost calculator, critical flow mapper, test case writer and more.',r:()=>productHub('tx','tools')},
  'appaix/free-tools':{t:'Free AppAIx tools for internal apps and IT approval | SentrAIx',d:'Free AppAIx tools: backlog cost calculator, app spec writer, IT approval checklist, spreadsheet risk check and the AppAIx fit check.',r:()=>productHub('ax','tools')},
  'appaix/tools/backlog-cost':{t:'Internal tool backlog cost calculator, free | AppAIx',d:'Estimate what the internal tool queue costs your team each quarter, from five of your own numbers. Free, no signup needed.',r:backlogCostPage},
  'appaix/tools/app-spec-writer':{t:'Free app spec writer: one sentence to a one-page spec | AppAIx',d:'Describe an internal app and get a one-page spec with screens, roles, data, approvals and notifications. Download it or share it with IT.',r:specWriterPage},
  'appaix/tools/it-approval-checklist':{t:'IT approval checklist for internal apps, free | AppAIx',d:'18 checks IT should make before an internal app goes live: identity, access, change control, data, secrets and ownership. Download for your review file.',r:itChecklistPage},
  'appaix/tools/spreadsheet-risk-check':{t:'Spreadsheet risk check: which sheet should become an app | AppAIx',d:'Score the spreadsheets that run real work on five questions and find the one to turn into a proper internal app first. Free.',r:sheetRiskPage},
  'appaix/fit-check':{t:'Is AppAIx right for this app? Free fit check | AppAIx',d:'Five questions and an honest answer on whether AppAIx, Lovable or Emergent fits the app you want to build.',r:fitCheckPage},
  'appaix/faq':{t:'AppAIx questions: access, pricing, data and control | SentrAIx',d:'Answers about AppAIx: who can get access, how usage is measured, where data lives and how IT controls who publishes.',r:appaixFaqPage},
  'solutions/finance':{t:'For finance teams | AppAIx by SentrAIx',d:'Spend approvals, exception trackers and month-end checklists as hosted internal apps with sign-in, roles and an audit log.',r:AX_SOL.finance},
  'solutions/it':{t:'For IT and platform owners | AppAIx by SentrAIx',d:'Say yes to internal apps without losing control: SSO, roles, two-person production approval, audit log, sealed secrets and budgets on every AppAIx app.',r:AX_SOL.it},
  'industries/b2b-saas':{t:'SentrAIx for B2B SaaS: TestAIx and AppAIx',d:'For B2B SaaS teams: TestAIx checks signup, billing and permissions before each release, and AppAIx builds the internal tools your team runs on.',r:()=>industryPage('b2b-saas')},
  'industries/fintech':{t:'SentrAIx for fintech: TestAIx and AppAIx',d:'For fintech teams: TestAIx checks money movement journeys before each release, and AppAIx builds back-office tools with approvals and an audit trail.',r:()=>industryPage('fintech')},
  'industries/ecommerce':{t:'SentrAIx for e-commerce: TestAIx and AppAIx',d:'For e-commerce teams: TestAIx checks search to checkout before each release, and AppAIx builds store operations tools like returns approval and supplier file drops.',r:()=>industryPage('ecommerce')},
  'solutions/operations':{t:'For operations teams | AppAIx by SentrAIx',d:'Stop waiting on the engineering queue for internal tools. AppAIx builds and hosts the apps operations, finance and IT teams ask for, with SSO and approvals.',r:operationsPage},
  'probe':{t:'Probe: exploratory testing in TestAIx | SentrAIx',d:'Probe tries to break your app before your customers do: odd inputs, repeated actions and half-finished flows, each finding with steps, severity and evidence.',r:probePage},
  'governed-autonomy':{t:'Governed autonomy | SentrAIx',d:'TestAIx works inside boundaries you set, and people own the release call.',r:governancePage},
  'azure':{t:'Azure deployment | TestAIx',d:'Hosted SaaS or an Azure Managed Application in your subscription.',r:azurePage},
  'use-cases':{t:'Use cases | TestAIx',d:'How engineering leads, QA leads and B2B SaaS teams use TestAIx to check signup, billing and permission journeys before every release.',r:useCasesPage},
  'solutions/engineering':{t:'For engineering leaders | TestAIx',d:'TestAIx for engineering leaders: AI-explored journey tests that run before each release, so the team ships weekly without breaking billing or roles.',r:SOL.engineering},
  'solutions/qa':{t:'For QA and test leaders | TestAIx',d:'TestAIx for QA and test leads: hand the repetitive regression runs to Croaky and keep your people on the judgement calls.',r:SOL.qa},
  'solutions/b2b-saas':{t:'For B2B SaaS teams | TestAIx',d:'Test onboarding, billing and permissions end to end.',r:SOL.b2b},
  'pricing':{t:'Pricing | SentrAIx: TestAIx and AppAIx',d:'SentrAIx pricing for TestAIx and AppAIx. No per-seat pricing on either product. TestAIx has a free plan; AppAIx early access pricing is on request.',r:pricingFamily},
  'qna':{t:'TestAIx questions | SentrAIx',d:'Answers about TestAIx: how it explores your app, pricing and credits, security, data handling and whether it fits your team.',r:qnaPage},
  'security':{t:'Security | SentrAIx',d:'How SentrAIx handles security for TestAIx and AppAIx: sign-in, roles, approvals, audit, secrets, data and where we are on assurance.',r:securityFamily},
  'company':{t:'About SentrAIx',d:'SentrAIx builds governed AI agents for software teams: TestAIx checks every release and AppAIx builds internal apps. Founded in 2025 in Aurora, Illinois.',r:companyPage},
  'contact':{t:'Contact | SentrAIx',d:'Talk to the TestAIx team about a demo, Enterprise pricing, a pilot or a partnership. We reply within one business day.',r:contactPage},
  'partners':{t:'Partners | SentrAIx',d:'SentrAIx partners: Microsoft Azure Marketplace listing and delivery partners who help teams roll out TestAIx.',r:partnersPage},
  'blogs':{t:'Blog | SentrAIx',d:'Practical notes on testing AI-written code, release decisions and the SaaS journeys that break most often.',r:blogsPage},
  'privacy':{t:'Privacy | SentrAIx',d:'A plain-English summary of how SentrAIx collects, uses and protects personal data on this site and in TestAIx.',r:privacyPage},
  'terms':{t:'Terms | SentrAIx',d:'A plain-English summary of the terms for using the SentrAIx website and the TestAIx product.',r:termsPage},
  'croaky':{t:'Meet Captain Croak | TestAIx by SentrAIx',d:'Croaky, the bug-eating frog inside TestAIx. Pro-QA, forever. Find him on X, LinkedIn, Reddit, GitHub and YouTube.',r:croakyPage},
  'resources':{t:'Free tools by product: TestAIx and AppAIx | SentrAIx',d:'Every free SentrAIx tool, sorted by product: TestAIx tools for testing and releases, AppAIx tools for internal apps and IT approval.',r:allToolsHub},
  'journey-check':{t:'Croaky\'s Journey Check | TestAIx',d:'Free scan: paste a staging URL and Croaky walks signup or checkout, then returns a scored evidence report.',r:journeyCheckPage},
  'scorecard':{t:'Journey Risk Scorecard | TestAIx',d:'Eight questions, three minutes: find the journey in your app most likely to break.',r:scorecardPage},
  'checklist':{t:'AI wrote it. What proves it works? Release checklist | TestAIx',d:'A free 15-point release checklist for AI-written code: the journeys, roles and billing checks to run before you ship.',r:checklistPage},
  'field-guide':{t:'Croaky\'s Field Guide to Bugs | TestAIx',d:'Twelve bugs that live between screens, and how to catch them.',r:fieldGuidePage},
  'the-croak':{t:'The Croak, a weekly email from Croaky | TestAIx',d:'One email a week: a real bug pattern, a tip for testing AI-written code and what\'s new.',r:croakPage},
  'the-pond':{t:'The Pond, the Founding 100 community | TestAIx',d:'A private community for founding TestAIx users: roadmap votes, the bug jar and founder office hours.',r:pondPage},
  'events':{t:'Bug Hunt Live and QA meetups | TestAIx',d:'Monthly live bug hunts on real staging apps, and a Chicago-area QA breakfast.',r:eventsPage},
  'case-studies':{t:'Customer stories | TestAIx',d:'How Founding 100 teams use TestAIx to catch billing, signup and permission bugs before release.',r:storiesPage},
  'qa-maturity':{t:'QA Maturity Index and QA Practitioner certificate, free | SentrAIx',d:'Score your team\'s QA maturity across 8 areas in 10 minutes with Croaky, and earn the SentrAIx QA Practitioner certificate.',r:qaPage},
  'release-readiness-score':{t:'Release readiness score, free tool | TestAIx',d:'Twelve questions, a score out of 100 and what to fix before you ship.',r:readinessPage},
  'qa-cost-calculator':{t:'QA cost calculator: per-seat tools vs a QA hire vs TestAIx',d:'Compare test automation cost with your own numbers.',r:costPage},
  'critical-flow-mapper':{t:'Critical flow mapper: what to test in your SaaS app | TestAIx',d:'Pick your app type and get the ten flows to test first.',r:flowMapperPage},
  'test-case-writer':{t:'Free test case writer: user story to test cases | TestAIx',d:'Paste a user story, get plain-English test cases including unhappy paths.',r:testWriterPage},
  'release-postmortem-template':{t:'Release postmortem template, free download | TestAIx',d:'Fill in a blameless release postmortem and download it for Word or as Markdown.',r:postmortemPage},
  'flows':{t:'Flow testing: signup, billing, permissions, checkout | TestAIx',d:'Test the flows that make you money: signup, billing, upgrades, invites, permissions, checkout and password reset.',r:flowsHubPage},
  'evidence-pack':{t:'Sample evidence pack | TestAIx',d:'Click through a sample TestAIx run: steps, screenshots, network clues and a human decision.',r:evidencePage},
  'compare':{t:'TestAIx vs TestMu AI, mabl, QA Wolf, testRigor and Momentic | SentrAIx',d:'Side-by-side comparisons of TestAIx with TestMu AI, mabl, QA Wolf, testRigor and Momentic: pricing, free plans and what each tool tests, checked December 2026.',r:compareHubPage},
  'bugs':{t:'Release Day bug library | TestAIx',d:'Bugs that pass unit tests and reach customers, and how to test for them.',r:bugLibraryPage},
  'solutions/ai-builders':{t:'Testing AI-built apps (Lovable, Bolt, Cursor, Replit) | TestAIx',d:'Check signup, payment and permissions before your first paying user.',r:aiBuildersPage},
  'start':{t:'Start free | TestAIx by SentrAIx',d:'Create your free TestAIx account. Free forever: 2 apps, 15 pages explored and 50 test cases. No card needed.',r:startPage},
  'disclaimer':{t:'Responsible use | SentrAIx',d:'Read how to use TestAIx responsibly before you connect it to an app: test environments, accounts and data.',r:disclaimerPage}
};
FLOWS.forEach(f=>PAGES['flows/'+f.k]={t:f.t+' | TestAIx',d:f.lead,r:()=>flowPage(f)});
VS.forEach(v=>PAGES['vs/'+v.k]={t:v.t+' (2026)',d:v.rival?`${v.t}: pricing, free plans and how tests get made, side by side, plus a 20-slide breakdown. Checked ${v.date}.`:v.lead,r:()=>vsPage(v)});
BUGS.forEach((b,i)=>PAGES['bugs/'+slug(b[0])]={t:b[0]+': '+b[1]+' bug | TestAIx',d:b[2],r:()=>bugPage(i)});
Object.keys(POSTS).forEach(k=>PAGES['blogs/'+k]={t:POSTS[k].title+' | SentrAIx',d:POSTS[k].dek,r:()=>postPage(k)});
const ALIASES={"testaix/probe":"probe","testaix/governed-autonomy":"governed-autonomy","testaix/integrations":"testaix/product?section=capabilities","testaix/faq":"qna","testaix/tools":"testaix/free-tools","appaix/tools":"appaix/free-tools","free-tools":"resources","industries":"industries/b2b-saas","solutions":"testaix/solutions","appaix/vs":"appaix?section=compare","vs/lovable":"appaix/vs-lovable","vs/emergent":"appaix/vs-emergent","solutions/ops":"solutions/operations","croak":"croaky","testaix-vs-testmu":"vs/testmu-ai","vs/testmu":"vs/testmu-ai","vs/kaneai":"vs/testmu-ai","vs/lambdatest":"vs/testmu-ai","vs/qawolf":"vs/qa-wolf","testaix-vs-mabl":"vs/mabl","testaix-vs-qa-wolf":"vs/qa-wolf","testaix-vs-testrigor":"vs/testrigor","testaix-vs-momentic":"vs/momentic","qa-maturity-index":"qa-maturity","certification":"qa-maturity?mode=cert","qa-certificate":"qa-maturity?mode=cert","product":"testaix","how-it-works":"testaix?section=how-it-works","capabilities":"testaix?section=capabilities","product/workflow-discovery":"testaix?section=overview","product/release-evidence":"testaix?section=capabilities","product/governance":"governed-autonomy","tools":"resources","vs":"compare","flow-testing":"flows","newsletter":"the-croak","community":"the-pond","signup":"start","faq":"qna","careers":"company","cohort-1":"pricing","resources/governed-autonomous-testing":"blogs/governed-autonomous-testing","resources/validate-ai-generated-code":"blogs/validate-ai-generated-code","resources/b2b-saas-testing":"blogs/b2b-saas-testing","resources/b2b-saas-end-to-end-testing":"blogs/b2b-saas-testing"};

(() => {
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const main = $('#main'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false, cleanup = [];

/* nav */
const items = $('#nav-items'), mb = $('#menu-btn');
const closeMenus = (ex) => $$('.nav-trigger').forEach(b => { if (b !== ex) { b.setAttribute('aria-expanded','false'); $('#'+b.getAttribute('aria-controls')).hidden = true; } });
$$('.nav-trigger').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const o = b.getAttribute('aria-expanded') === 'true'; closeMenus(b); b.setAttribute('aria-expanded', String(!o)); $('#'+b.getAttribute('aria-controls')).hidden = o; }));
document.addEventListener('click', e => { if (!e.target.closest('.nav-group')) closeMenus(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenus(); items.classList.remove('open'); mb.setAttribute('aria-expanded','false'); } });
mb.addEventListener('click', () => { const o = items.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); mb.textContent = o ? 'Close' : 'Menu'; });

/* motion toggle */
const mt = $('#motion-toggle');
mt.addEventListener('click', () => { paused = !paused; document.body.classList.toggle('paused', paused); mt.setAttribute('aria-pressed', String(paused)); mt.textContent = paused ? 'Play animations' : 'Pause animations'; });

/* reveal + sketch drawing */
function reveal() {
  const els = $$('.rv, svg.sketch', main).filter(e => !e.closest('[hidden]'));
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('seen')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { threshold: .15 });
  els.forEach(e => io.observe(e));
  // reveal anything the visitor has already scrolled past, even after a fast jump
  let tk = 0; const sweep = () => { tk = 0; const lim = innerHeight; els.forEach(e => { if (!e.classList.contains('seen') && e.getBoundingClientRect().top < lim) { e.classList.add('seen'); io.unobserve(e); } }); };
  const onScroll = () => { if (!tk) tk = requestAnimationFrame(sweep); };
  addEventListener('scroll', onScroll, {passive: true}); addEventListener('beforeprint', () => els.forEach(e => e.classList.add('seen')));
  cleanup.push(() => { io.disconnect(); removeEventListener('scroll', onScroll); });
}
const redraw = (root) => $$('svg.sketch', root).forEach(s => { s.classList.remove('seen'); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('seen'))); });

/* hand-drawn "boil" on the hero sketch */
function boil() {
  const host = $('[data-boil]', main); if (!host) return;
  const g = $('svg.sketch > g', host); g.setAttribute('filter', 'url(#boil)');
  const turb = $('#boil feTurbulence'); const seeds = [2, 5, 9]; let i = 0;
  const id = setInterval(() => { if (paused || reduce.matches || document.hidden) return; i = (i + 1) % 3; turb.setAttribute('seed', seeds[i]); }, 170);
  cleanup.push(() => clearInterval(id));
}


/* hero run: the hand-drawn buddy and the run card share one timeline */
function heroRun() {
  const st = $('[data-stage]', main); if (!st) return;
  const walker = $('[data-walker]', st), stamps = $$('[data-stamp]', st), ring = $('.hs-ring', st), note = $('.hs-note', st);
  const steps = $$('.rc-steps li', st), chip = $('[data-chip]', st), ev = $('[data-rcev]', st), call = $('[data-call]', st), hold = $('[data-hold]', st), rnote = $('.rc-note', st), prog = $('[data-prog]', st), tm = $('[data-time]', st);
  let gen = 0, vis = true; const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; }, { threshold: .25 }); io.observe(st);
  const alive = g => g === gen;
  const wait = async (ms, g) => { const end = Date.now() + ms; while (Date.now() < end) { if (!alive(g)) throw 0; await new Promise(r => setTimeout(r, 80)); while ((paused || !vis || document.hidden) && alive(g)) await new Promise(r => setTimeout(r, 200)); } };
  const walkTo = x => { walker.style.transform = `translate(${x}px,0px)`; };
  const setStep = (i, s) => { steps[i].className = s; };
  const progress = n => { prog.style.width = (n * 25) + '%'; tm.textContent = `${n} of 4`; };
  const reset = () => { walker.style.transition = 'none'; walkTo(0); void walker.getBoundingClientRect(); walker.style.transition = ''; stamps.forEach(s => s.classList.remove('on')); ring.classList.remove('on'); note.classList.remove('on'); steps.forEach(s => s.className = ''); chip.className = 'rc-chip'; chip.textContent = 'Running'; ev.classList.remove('on'); call.classList.remove('on'); hold.classList.remove('press'); rnote.classList.remove('on'); progress(0); st.classList.remove('walking'); };
  const final = () => { walkTo(540); stamps.forEach(s => s.classList.add('on')); ring.classList.add('on'); note.classList.add('on'); [0,1,2].forEach(i => setStep(i,'ok')); setStep(3,'bad'); chip.className = 'rc-chip held'; chip.textContent = 'Held by QA lead'; ev.classList.add('on'); call.classList.add('on'); rnote.classList.add('on'); progress(4); };
  async function loop(g) { for (;;) {
    reset(); await wait(700, g);
    setStep(0,'run'); await wait(1100, g); setStep(0,'ok'); stamps[0].classList.add('on'); progress(1); await wait(500, g);
    for (const [i, x] of [[1,180],[2,360]]) { setStep(i,'run'); st.classList.add('walking'); walkTo(x); await wait(1450, g); st.classList.remove('walking'); await wait(450, g); setStep(i,'ok'); stamps[i].classList.add('on'); progress(i + 1); await wait(450, g); }
    setStep(3,'run'); st.classList.add('walking'); walkTo(540); await wait(1450, g); st.classList.remove('walking'); await wait(900, g);
    setStep(3,'bad'); ring.classList.add('on'); progress(4); chip.className = 'rc-chip warn'; chip.textContent = 'Needs your call'; await wait(700, g);
    note.classList.add('on'); ev.classList.add('on'); await wait(1100, g); call.classList.add('on'); await wait(1700, g);
    hold.classList.add('press'); chip.className = 'rc-chip held'; chip.textContent = 'Held by QA lead'; await wait(250, g); hold.classList.remove('press'); rnote.classList.add('on');
    await wait(5000, g);
  } }
  const startRun = () => { gen++; if (reduce.matches) { final(); return; } loop(gen).catch(() => {}); };
  startRun(); cleanup.push(() => { gen++; io.disconnect(); });
}

/* tabs 2 (departments) */
function tabs2() {
  $$('[data-tabs2]', main).forEach(list => {
  const tabs = $$('[role="tab"]', list);
  const select = (t, focus) => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; const p = $('#' + x.getAttribute('aria-controls')); p.hidden = !on; if (on) redraw(p); }); if (focus) t.focus(); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => select(t)); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); select(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true); } }); });
  });
}

/* carousel */
function carousel() {
  $$('[data-car]', main).forEach(c => {
    const slides = $$('[data-slide]', c), dots = $$('[data-go]', c); let n = 0;
    const go = (k) => { n = (k + slides.length) % slides.length; slides.forEach((s, i) => { s.hidden = i !== n; if (i === n) redraw(s); }); dots.forEach((d, i) => i === n ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')); };
    $('[data-prev]', c).addEventListener('click', () => go(n - 1)); $('[data-next]', c).addEventListener('click', () => go(n + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
    c.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(n + 1); if (e.key === 'ArrowLeft') go(n - 1); });
  });
}

/* workspace */
function workspace() {
  const ws = $('[data-ws]', main); if (!ws) return; const ev = $('[data-ev]', ws);
  const pick = i => { $$('.jrow', ws).forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); ev.innerHTML = evidenceHTML(WS[i]); };
  $$('.jrow', ws).forEach((b, i) => b.addEventListener('click', () => pick(i))); pick(1);
}

/* deployment toggle */
function toggle() {
  const t = $('[data-toggle]', main); if (!t) return;
  const set = m => { $$('button', t).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === m))); $('[data-mtext]', main).textContent = MODEL[m].t; $('[data-mlink]', main).innerHTML = MODEL[m].l; const a = $('[data-mart]', main); a.innerHTML = ART[MODEL[m].a](); redraw(a); };
  $$('button', t).forEach(b => b.addEventListener('click', () => set(b.dataset.m))); set('saas');
}

/* pricing */
function calc() {
  const r = $('#credits', main); if (!r) return; const f = n => '$' + n.toLocaleString('en-US');
  const u = () => { const c = +r.value, team = 299 + Math.max(0, Math.ceil((c - 1000) / 1000)) * 25, scale = 999 + Math.max(0, Math.ceil((c - 5000) / 1000)) * 20;
    $('#credits-out', main).textContent = c.toLocaleString('en-US'); $('[data-cost="team"]', main).textContent = f(team); $('[data-cost="scale"]', main).textContent = f(scale);
    $('[data-est="team"]', main).classList.toggle('win', team < scale); $('[data-est="scale"]', main).classList.toggle('win', scale < team); };
  r.addEventListener('input', u); u();
}

/* faq */
function faq() {
  const list = $('[data-faq]', main); if (!list) return; const q = $('#faq-q', main), empty = $('#faq-empty', main); let cat = 'All';
  const apply = () => { const t = q.value.trim().toLowerCase(); let n = 0; $$('details', list).forEach(d => { const ok = (cat === 'All' || d.dataset.cat === cat) && (!t || d.textContent.toLowerCase().includes(t)); d.hidden = !ok; if (ok) n++; }); empty.hidden = n > 0; };
  q.addEventListener('input', apply);
  $$('.tab[data-cat]', main).forEach(b => b.addEventListener('click', () => { cat = b.dataset.cat; $$('.tab[data-cat]', main).forEach(x => x.setAttribute('aria-pressed', String(x === b))); apply(); }));
}

/* contact */
function form(params) {
  const f = $('#brief-form', main); if (!f) return;
  const interest = params.get('interest'), plan = params.get('plan'), product = params.get('product');
  if (product) [...f.product.options].forEach(o => { if (o.text.toLowerCase() === product.toLowerCase()) f.product.value = o.text; });
  if (interest) [...f.interest.options].forEach(o => { if (o.text === interest) f.interest.value = o.text; });
  if (plan) f.message.value = `We're interested in the ${plan} plan. `;
  f.addEventListener('submit', e => { e.preventDefault(); const err = $('[data-err]', f);
    if (!f.checkValidity()) { err.hidden = false; f.reportValidity(); return; } err.hidden = true; const v = n => f[n].value.trim();
    $('#brief-out', f).value = `Name: ${v('name')}\nEmail: ${v('email')}\nCompany: ${v('company')}\nProduct: ${f.product.value}\nInterested in: ${f.interest.value}\n\nDetails:\n${v('message')}`;
    $('#brief', f).hidden = false; $('#brief-out', f).focus(); });
  $('#copy-brief', f).addEventListener('click', async () => { const s = $('#copy-status', f); try { await navigator.clipboard.writeText($('#brief-out', f).value); s.textContent = 'Copied. Paste it into the SentrAIx contact page.'; } catch { $('#brief-out', f).select(); s.textContent = 'Select the text and copy it.'; } });
}
function consent() {
  const c = $('#auth-ok', main), a = $('#app-link', main); if (!c) return;
  const s = () => a.setAttribute('aria-disabled', String(!c.checked)); c.addEventListener('change', s); s();
  a.addEventListener('click', e => { if (!c.checked) e.preventDefault(); });
}

/* ---------- growth layer: analytics hook ---------- */
window.dataLayer = window.dataLayer || [];
const emit = (event, data={}) => { try { window.dataLayer.push({ event, page: location.pathname, ...data }); } catch {} };
document.addEventListener('click', e => { const t = e.target.closest('[data-track]'); if (t) emit('click', { id: t.dataset.track }); });

/* ---------- email captures (The Croak, gated PDFs, waitlists, The Pond) ---------- */
async function sendLead(payload) {
  if (!CONFIG.forms.endpoint) return 'fallback';
  const r = await fetch(CONFIG.forms.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!r.ok) throw new Error('send failed'); return 'sent';
}
const DONE = {
  'the-croak':'You\'re in. The Croak lands once a week. Ribbit.',
  'checklist-pdf':'On its way. Check your inbox for the checklist PDF.',
  'field-guide':'On its way. Check your inbox for the full Field Guide.',
  'the-pond':'Request received. We\'ll email your invite as space opens.',
  'journey-check-waitlist':'Your spot is saved. We\'ll email you the day Journey Check opens.',
  'scorecard-report':'Sent. Your full report is on its way.'
};
function bindCaptures(root) {
  $$('form[data-capture]', root).forEach(f => {
    if (f._bound) return; f._bound = true;
    f.addEventListener('submit', async e => {
      e.preventDefault(); const st = $('.cap-status', f); const em = f.email;
      if (!em.value || !em.checkValidity() || !f.checkValidity()) { st.textContent = 'Please enter a valid work email.'; em.focus(); return; }
      const data = Object.fromEntries(new FormData(f)); const list = f.dataset.capture;
      const btn = $('button[type=submit]', f); btn.disabled = true;
      try {
        const res = await sendLead({ list, ...data, page: location.pathname });
        emit('lead', { list });
        if (res === 'sent') { st.textContent = DONE[list] || 'Thanks, you\'re on the list.'; f.reset(); }
        else { window.open(LINKS.contact, '_blank', 'noopener'); st.textContent = 'Email sign-up is being connected. We opened our contact page in a new tab so you can leave your email there.'; }
      } catch { st.textContent = 'That didn\'t go through. Please try again in a minute.'; }
      btn.disabled = false;
    });
  });
}

/* ---------- Founding 100 counter + Croaky price slash ---------- */
function founding() {
  $$('[data-spots]', main).forEach(m => {
    const { total, claimed } = CONFIG.founding;
    if (claimed === null) { m.hidden = true; return; }
    const left = Math.max(0, total - claimed);
    $('[data-spots-left]', m).textContent = left;
    $('[data-spots-text]', m).textContent = `${claimed} of ${total} Founding 100 spots claimed`;
    setTimeout(() => { $('[data-spots-bar]', m).style.width = (claimed / total * 100) + '%'; }, 300);
  });
  const stage = $('[data-croak-stage]', main); if (!stage) return;
  const play = () => { stage.classList.remove('play'); void stage.offsetWidth; stage.classList.add('play'); };
  if (reduce.matches) stage.classList.add('play');
  else { const so = new IntersectionObserver(es => { if (es[0].isIntersecting) { play(); so.disconnect(); } }, { threshold: .4 }); so.observe(stage); cleanup.push(() => so.disconnect()); }
  $('[data-replay]', stage)?.addEventListener('click', play);
  const pio = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) x.target.classList.add('seen'); }), { threshold: .2 });
  $$('.lplan', main).forEach(p => pio.observe(p)); cleanup.push(() => pio.disconnect());
}

/* ---------- Journey Risk Scorecard ---------- */
function scorecard() {
  const f = $('[data-scorecard]', main); if (!f) return; const out = $('[data-sc-result]', main);
  f.addEventListener('submit', e => {
    e.preventDefault(); const st = $('.cap-status', f);
    const ans = SC_Q.map((_, i) => f[`q${i}`].value);
    const miss = ans.findIndex(v => v === ''); if (miss > -1) { st.textContent = `Question ${miss + 1} still needs an answer.`; $$('.sc-q', f)[miss].scrollIntoView({ block: 'center' }); return; }
    st.textContent = '';
    const area = {}; SC_Q.forEach(([a], i) => { area[a] = area[a] || [0, 0]; area[a][0] += +ans[i]; area[a][1] += 2; });
    const score = Math.round(ans.reduce((s, v) => s + +v, 0) / (SC_Q.length * 2) * 100);
    const pct = Object.entries(area).map(([a, [g, t]]) => [a, Math.round(g / t * 100)]).sort((x, y) => x[1] - y[1]);
    const worst = pct[0][0], W = SC_AREAS[worst].toLowerCase();
    const band = score < 40 ? ['High risk', `Your ${W} journey is untested. I can smell it from here.`] : score < 70 ? ['Patchy', `Some journeys are covered. ${SC_AREAS[worst]} is where I'd look first.`] : ['Well watched', `Respect. I'd still check ${W} after the next big change.`];
    out.innerHTML = `<div class="sc-card">
      <div class="sc-head"><div><span class="eyebrow">Your Journey Risk Score</span><p class="sc-big">${score}<small>/100</small></p><p class="sec-b">${band[0]}</p></div>${croakyImg('sc-frog','')}</div>
      <p class="hand-line">"${band[1]}"</p>
      <div class="sc-bars">${pct.map(([a, p]) => `<div class="sc-bar ${a === worst ? 'worst' : ''}"><span>${SC_AREAS[a]}</span><div class="track"><i style="width:${p}%"></i></div><b>${p}%</b></div>`).join('')}</div>
      <div class="actions"><a class="btn" href="/start?journey=${worst}" data-track="scorecard_start">Start free with ${W} first</a><a class="btn outline" href="/journey-check">Let Croaky walk it</a></div>
      ${capture({ list: 'scorecard-report', title: 'Email me the full report', text: 'Your score, what each answer means and three tests to add this week.', button: 'Send my report', compact: false })}
    </div>`;
    const hid = document.createElement('input'); hid.type = 'hidden'; hid.name = 'score'; hid.value = score; $('form', out).appendChild(hid);
    out.hidden = false; $$('.rv', out).forEach(x => x.classList.add('seen')); bindCaptures(out); emit('scorecard', { score, worst }); out.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
  });
}

/* ---------- checklist ticks (this browser only) ---------- */
function checklist() {
  const c = $('[data-checklist]', main); if (!c) return; let saved = {};
  try { saved = JSON.parse(localStorage.getItem('croaky-checklist') || '{}'); } catch {}
  $$('[data-ck]', c).forEach(b => { b.checked = !!saved[b.dataset.ck]; b.addEventListener('change', () => { saved[b.dataset.ck] = b.checked; try { localStorage.setItem('croaky-checklist', JSON.stringify(saved)); } catch {} }); });
}

/* ---------- Journey Check ---------- */
function journeyCheck() {
  const f = $('[data-jc]', main); if (!f) return; let journey = 'signup';
  $$('[data-jc-journey] button', f).forEach(b => b.addEventListener('click', () => { journey = b.dataset.v; $$('[data-jc-journey] button', f).forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
  f.addEventListener('submit', async e => {
    e.preventDefault(); const st = $('.cap-status', f);
    if (!f.url.checkValidity() || !f.url.value) { st.textContent = 'Please enter the full staging URL, starting with https://'; return; }
    if (!f.email.checkValidity() || !f.email.value) { st.textContent = 'Please enter a valid work email.'; return; }
    if (!f.auth.checked) { st.textContent = 'Please confirm you are authorized to test this application.'; return; }
    emit('journey_check', { journey });
    if (CONFIG.journeyCheck.live) { const u = new URL(LINKS.app); u.searchParams.set('journey_check', journey); u.searchParams.set('url', f.url.value); window.open(u.toString(), '_blank', 'noopener'); st.textContent = 'Opening TestAIx. Create your free account and Croaky starts walking.'; return; }
    try { const r = await sendLead({ list: 'journey-check-waitlist', email: f.email.value, url: f.url.value, journey });
      if (r === 'sent') st.textContent = DONE['journey-check-waitlist'];
      else { window.open(LINKS.contact, '_blank', 'noopener'); st.textContent = 'Email sign-up is being connected. We opened our contact page so you can leave your details there.'; }
    } catch { st.textContent = 'That didn\'t go through. Please try again in a minute.'; }
  });
}

/* ---------- Ask Croaky helper ---------- */
/* ---------- release readiness quiz ---------- */
function readiness() {
  const f = $('[data-quiz="readiness"]', main); if (!f) return; const out = $('[data-quiz-result]', main);
  f.addEventListener('submit', e => { e.preventDefault(); const st = $('.cap-status', f);
    const ans = RR_Q.map((_, i) => (f[`q${i}`].value)); const miss = ans.findIndex(v => v === '');
    if (miss > -1) { st.textContent = `Question ${miss + 1} still needs an answer.`; $$('.sc-q', f)[miss].scrollIntoView({ block: 'center' }); return; } st.textContent = '';
    const cat = {}; RR_Q.forEach(([c], i) => { cat[c] = cat[c] || [0, 0]; cat[c][0] += +ans[i]; cat[c][1] += 2; });
    const score = Math.round(ans.reduce((s, v) => s + +v, 0) / (RR_Q.length * 2) * 100);
    const pct = Object.entries(cat).map(([c, [g, t]]) => [c, Math.round(g / t * 100)]).sort((a, b) => a[1] - b[1]);
    const gaps = RR_Q.map((q, i) => [q, +ans[i]]).filter(([, v]) => v < 2).sort((a, b) => a[1] - b[1]).slice(0, 4);
    const band = score >= 80 ? ['Ready to ship', 'Looks good. Go on, ship it. I\'ll be at the pond.'] : score >= 55 ? ['Ship with care', `Close. Fix the ${pct[0][0].toLowerCase()} gaps first, or I'll be eating bugs on Monday.`] : ['Hold the release', 'Not yet. I can hear the support tickets from here.'];
    out.innerHTML = `<div class="sc-card"><div class="sc-head"><div><span class="eyebrow">Release readiness</span><p class="sc-big">${score}<small>/100</small></p><p class="sec-b">${band[0]}</p></div>${croakyImg('sc-frog', '')}</div>
      <p class="hand-line">"${band[1]}"</p>
      <div class="sc-bars">${pct.map(([c, p]) => `<div class="sc-bar ${c === pct[0][0] && p < 100 ? 'worst' : ''}"><span>${c}</span><div class="track"><i style="width:${p}%"></i></div><b>${p}%</b></div>`).join('')}</div>
      ${gaps.length ? `<div><p class="sec-b">Fix these first</p>${bullets(gaps.map(([[c, q], v]) => `${v === 0 ? 'Not done' : 'Partly done'}: ${q.charAt(0).toLowerCase() + q.slice(1)}`))}</div>` : ''}
      <div class="actions"><a class="btn" href="/checklist">Get the 15-point checklist</a><a class="btn outline" href="/start">Let Croaky run the flows</a></div>
      ${capture({ list: 'readiness-report', title: 'Email me this report', text: 'Your score, the gaps and the checklist, ready to forward to your team.', button: 'Send my report' })}</div>`;
    out.hidden = false; $$('.rv', out).forEach(x => x.classList.add('seen')); bindCaptures(out); emit('readiness', { score });
    out.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); });
}

/* ---------- QA cost calculator ---------- */
function costCalc() {
  const f = $('[data-cost]', main); if (!f) return; const out = $('[data-cost-out]', main);
  const v = id => Math.max(0, +$('#' + id, f).value || 0);
  const draw = () => {
    const people = Math.max(1, v('cc-people')), apps = Math.max(1, v('cc-apps')), runs = v('cc-runs');
    const seat = v('cc-seat') * people * 12, qa = v('cc-rate') * v('cc-hours') * 52, plan = testaixPlanFor(apps, runs);
    const tx = plan.monthly === null ? null : plan.monthly * 12, max = Math.max(seat, qa, tx || 0, 1);
    const bar = (label, val, cls, sub) => `<div class="cc-row ${cls}"><div class="cc-lab"><b>${label}</b><small>${sub}</small></div><div class="cc-track"><i style="width:${val === null ? 0 : Math.max(2, val / max * 100)}%"></i></div><b class="cc-val">${val === null ? 'Talk to sales' : money(val)}</b></div>`;
    const save = tx === null ? '' : `<p class="cc-save">${tx <= Math.min(seat, qa) ? `About <b>${money(Math.min(seat, qa) - tx)}</b> a year less than the cheaper alternative.` : 'At these numbers another option costs less. Tell us your setup and we\'ll be honest about fit.'}</p>`;
    out.innerHTML = `<p class="eyebrow">Yearly cost, your numbers</p>
      ${bar('Per-seat testing tool', seat, 'seat', `${people} people × $${v('cc-seat')} × 12 months`)}
      ${bar('QA contractor', qa, 'qa', `${v('cc-hours')} hours a week × $${v('cc-rate')} × 52 weeks`)}
      ${bar('TestAIx ' + plan.name, tx, 'tx', `${runs * 10} credits a month · ${plan.note}`)}
      ${save}
      <p class="hand-line">"${people} people, and I still don't charge per head."</p>
      <div class="actions"><a class="btn" href="/start?plan=${plan.name === 'Enterprise' ? 'Free' : plan.name}">Start with ${plan.name === 'Enterprise' ? 'the free plan' : plan.name}</a>${plan.name === 'Enterprise' ? `<a class="btn outline" href="/contact?interest=Pricing&plan=Enterprise">Talk to sales</a>` : ''}</div>
      <p class="small">TestAIx at Founding 100 prices (Individual $39, Team $99 a month, extra Team credits $25 per 1,000). Excludes taxes and any Azure costs. A contractor and TestAIx do different jobs; many teams keep both.</p>`;
  };
  $$('input', f).forEach(i => i.addEventListener('input', draw)); f.addEventListener('submit', e => e.preventDefault()); draw();
}

/* ---------- critical flow mapper ---------- */
function flowMapper() {
  const f = $('[data-mapper]', main); if (!f) return; const out = $('[data-mapper-out]', main);
  const draw = () => {
    const type = f.type.value, feats = $$('input[name=f]:checked', f).map(x => x.value);
    const ranked = FLOW_LIB.map(([n, types, need, link, w, why]) => {
      const typeHit = types.includes('*') || types.includes(type), featHit = need.some(x => feats.includes(x));
      if (!typeHit && !featHit) return null;
      return [n, link, w + (typeHit && !types.includes('*') ? 2 : 0) + (featHit ? 1 : 0), why];
    }).filter(Boolean).sort((a, b) => b[2] - a[2]).slice(0, 10);
    out.innerHTML = `<div class="fm-out"><p class="eyebrow">Your top ${ranked.length} flows to test first</p><p class="sec-b">${APP_TYPES[type]}</p>
      <ol class="fm-list">${ranked.map(([n, link, w, why], i) => `<li><span class="fm-n">${i + 1}</span><div><b>${n}</b><span class="long">${why}</span><a class="tcta sm" href="/flows/${link}">How to test it</a></div><em class="${w >= 10 ? 'hi' : w >= 8 ? 'mid' : ''}">${w >= 10 ? 'Revenue risk' : w >= 8 ? 'High' : 'Medium'}</em></li>`).join('')}</ol>
      <div class="actions"><button type="button" class="btn outline compact" data-fm-copy>Copy as a checklist</button><a class="btn compact" href="/journey-check">Let Croaky walk the first one</a></div><p class="small" data-fm-st aria-live="polite"></p></div>`;
    $('[data-fm-copy]', out).addEventListener('click', async () => { const txt = `Flows to test first (${APP_TYPES[type]})\n` + ranked.map(([n, , , why], i) => `${i + 1}. [ ] ${n}: ${why}`).join('\n') + '\n\nMade with the SentrAIx critical flow mapper';
      try { await navigator.clipboard.writeText(txt); $('[data-fm-st]', out).textContent = 'Copied.'; } catch { $('[data-fm-st]', out).textContent = 'Copy failed. Select the list and copy it.'; } });
    emit('flow_mapper', { type });
  };
  f.addEventListener('change', draw); draw();
}

/* ---------- test case writer ---------- */
function testWriter() {
  const f = $('[data-tcw]', main); if (!f) return; const out = $('[data-tcw-out]', main);
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const run = () => { const story = f.story.value.trim();
    if (story.length < 8) { out.innerHTML = '<p class="long">Write a user story first, for example "As a member, I want to invite a teammate so we can share projects."</p>'; return; }
    const r = writeCases(story, f.crit.value);
    const md = `# Test cases\n\nStory: ${story}\n\n` + r.cases.map(([t, b], i) => `${i + 1}. **${t}**\n   ${b}`).join('\n') + '\n\nMade with the SentrAIx test case writer';
    out.innerHTML = `<div class="tcw-out"><p class="eyebrow">${r.cases.length} test cases for: ${esc(r.actor)}</p>${r.tags.length ? `<p class="small">Detected: ${r.tags.join(', ')}</p>` : ''}
      <ol class="tcw-list">${r.cases.map(([t, b]) => `<li><b>${esc(t)}</b><span>${esc(b)}</span></li>`).join('')}</ol>
      <div class="actions"><button type="button" class="btn compact" data-tcw-dl>Download Markdown</button><button type="button" class="btn outline compact" data-tcw-copy>Copy</button></div><p class="small" data-tcw-st aria-live="polite"></p></div>`;
    $('[data-tcw-dl]', out).addEventListener('click', () => download('test-cases.md', md));
    $('[data-tcw-copy]', out).addEventListener('click', async () => { try { await navigator.clipboard.writeText(md); $('[data-tcw-st]', out).textContent = 'Copied.'; } catch { $('[data-tcw-st]', out).textContent = 'Copy failed.'; } });
    emit('test_case_writer', { n: r.cases.length });
  };
  f.addEventListener('submit', e => { e.preventDefault(); run(); }); run();
}

/* ---------- postmortem template ---------- */
function postmortem() {
  const f = $('[data-pm]', main); if (!f) return; const doc = $('[data-pm-doc]', main), rows = $('[data-pm-rows]', f);
  f.date.value = new Date().toISOString().slice(0, 10);
  const addRow = (t = '', e = '') => { const d = document.createElement('div'); d.className = 'pm-row'; d.innerHTML = `<input aria-label="Time" placeholder="10:31" value="${t}"/><input aria-label="What happened" placeholder="What happened" value="${e}"/><button type="button" aria-label="Remove entry">×</button>`; $('button', d).addEventListener('click', () => { d.remove(); draw(); }); rows.appendChild(d); };
  [['10:02', 'Billing webhook refactor merged'], ['Fri 18:40', 'Release shipped'], ['Mon 09:12', 'First support ticket: paid, still Free'], ['Mon 12:05', 'Fix merged and verified on staging']].forEach(r => addRow(...r));
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const data = () => ({ title: f.title.value || 'Untitled incident', date: f.date.value, sev: f.sev.value, owner: f.owner.value || 'Not set', impact: f.impact.value, cause: f.cause.value, caught: f.caught.value,
    tl: $$('.pm-row', rows).map(r => $$('input', r).map(i => i.value)).filter(([a, b]) => a || b), acts: f.actions.value.split('\n').map(s => s.trim()).filter(Boolean) });
  const html = d => `<h2>${esc(d.title)}</h2><p><b>Date:</b> ${esc(d.date)} · <b>Severity:</b> ${esc(d.sev)} · <b>Owner:</b> ${esc(d.owner)}</p>
    <h3>Customer impact</h3><p>${esc(d.impact)}</p><h3>Timeline</h3><ul>${d.tl.map(([a, b]) => `<li><b>${esc(a)}</b> ${esc(b)}</li>`).join('')}</ul>
    <h3>Root cause</h3><p>${esc(d.cause)}</p><h3>What caught it, and what should have</h3><p>${esc(d.caught)}</p>
    <h3>Action items</h3><ul>${d.acts.map(a => { const [o, ...r] = a.split(':'); return r.length ? `<li><b>${esc(o)}:</b> ${esc(r.join(':').trim())}</li>` : `<li>${esc(a)}</li>`; }).join('')}</ul>
    <p class="pm-foot">Blameless review: we look for what the system allowed, not who to blame.</p>`;
  const md = d => `# ${d.title}\n\n**Date:** ${d.date} · **Severity:** ${d.sev} · **Owner:** ${d.owner}\n\n## Customer impact\n${d.impact}\n\n## Timeline\n${d.tl.map(([a, b]) => `- **${a}** ${b}`).join('\n')}\n\n## Root cause\n${d.cause}\n\n## What caught it, and what should have\n${d.caught}\n\n## Action items\n${d.acts.map(a => `- [ ] ${a}`).join('\n')}\n\n_Blameless review. Template from sentraix.com._\n`;
  const draw = () => { doc.innerHTML = html(data()); };
  f.addEventListener('input', draw); f.addEventListener('submit', e => e.preventDefault());
  $('[data-pm-add]', f).addEventListener('click', () => { addRow(); draw(); $$('.pm-row input', rows).slice(-2)[0].focus(); });
  const st = $('[data-pm-status]', main), name = () => (f.title.value || 'postmortem').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50);
  $('[data-pm-doc-dl]', main).addEventListener('click', () => { download(name() + '.doc', `<html><head><meta charset="utf-8"><style>body{font-family:Calibri,Arial;font-size:11pt}h2{font-size:18pt}h3{font-size:13pt;margin-top:14pt}</style></head><body>${html(data())}</body></html>`, 'application/msword'); st.textContent = 'Downloaded. Open it in Word or Google Docs.'; emit('postmortem_download'); });
  $('[data-pm-md-dl]', main).addEventListener('click', () => { download(name() + '.md', md(data())); st.textContent = 'Downloaded as Markdown.'; });
  $('[data-pm-copy]', main).addEventListener('click', async () => { try { await navigator.clipboard.writeText(md(data())); st.textContent = 'Copied as Markdown.'; } catch { st.textContent = 'Copy failed.'; } });
  draw();
}

/* ---------- evidence pack ---------- */
function evidencePack() {
  const ep = $('[data-ep]', main); if (!ep) return; const view = $('[data-ep-view]', ep);
  const show = i => { const e = EP[i]; $$('[data-ep-i]', ep).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.epI === i)));
    view.innerHTML = `<div class="ep-shot ${e.ok === 0 ? 'bad' : e.ok === -1 ? 'skip' : ''}"><div class="ep-bar"><span class="ui-dots"><i></i><i></i><i></i></span><span>staging.acme.test</span></div>
      ${e.ok === -1 ? '<p class="ep-skip">Not run</p>' : `<p class="ep-h">${e.scr[0]}</p><span class="ep-chip">${e.scr[1]}</span><span class="ep-line">${e.scr[2]}</span><i></i><i class="w"></i>`}
      ${e.ok === 0 ? '<svg class="ep-ring" viewBox="0 0 200 80" aria-hidden="true"><path d="M20 40 C 10 10, 170 6, 184 34 C 196 62, 40 78, 24 52" fill="none" stroke="#C2412D" stroke-width="3" stroke-linecap="round"/></svg>' : ''}</div>
      <p class="ep-note ${e.ok === 0 ? 'bad' : ''}">${e.note}</p>
      ${e.net.length ? `<div class="log">${e.net.map(n => `<span class="${/free"|^5|^4/.test(n) ? 'x' : ''}">${n}</span>`).join('')}</div>` : ''}`; };
  $$('[data-ep-i]', ep).forEach(b => b.addEventListener('click', () => show(+b.dataset.epI))); show(4);
  const decide = (txt, cls) => { $('[data-ep-decided]', ep).textContent = txt; const s = $('[data-ep-status]', ep); s.textContent = cls === 'held' ? 'Held' : 'Shipped by a person'; s.className = 'pill ' + (cls === 'held' ? 'bad' : 'ok'); emit('evidence_decision', { cls }); };
  $('[data-ep-hold]', ep).addEventListener('click', () => decide('Held at ' + new Date().toTimeString().slice(0, 5) + '. Billing has the evidence.', 'held'));
  $('[data-ep-ship]', ep).addEventListener('click', () => decide('Shipped anyway, with the failure on record. Your call, not Croaky\'s.', 'ship'));
}

/* ---------- exit intent on pricing ---------- */
function exitIntent() {
  if (!$('[data-croak-stage]', main) || matchMedia('(pointer: coarse)').matches) return;
  let shown = false; try { shown = sessionStorage.getItem('croak-exit') === '1'; } catch {} if (shown) return;
  const onLeave = e => { if (e.clientY > 8 || e.relatedTarget) return; document.removeEventListener('mouseout', onLeave);
    try { sessionStorage.setItem('croak-exit', '1'); } catch {}
    const m = document.createElement('div'); m.className = 'exit-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Release checklist');
    m.innerHTML = `<div class="exit-card">${croakyImg('cap-frog', '')}<button type="button" class="hlp-x" aria-label="Close">×</button><p class="h2">Not ready? Get the 15-point release checklist.</p><p class="long">Free, printable and written for B2B SaaS teams without a big QA bench.</p>${capture({ list: 'checklist-pdf', compact: true, button: 'Send the checklist' })}<a class="tcta sm" href="/checklist">Or read it online</a></div>`;
    document.body.appendChild(m); $$('.rv', m).forEach(x => x.classList.add('seen')); bindCaptures(m);
    const close = () => m.remove(); cleanup.push(close); $('.hlp-x', m).addEventListener('click', close); m.addEventListener('click', e2 => { if (e2.target === m || e2.target.closest('a')) close(); });
    document.addEventListener('keydown', function k(e3) { if (e3.key === 'Escape') { close(); document.removeEventListener('keydown', k); } }); emit('exit_intent'); };
  document.addEventListener('mouseout', onLeave); cleanup.push(() => document.removeEventListener('mouseout', onLeave));
}

/* ---------- structured data per page (FAQ schema on money pages) ---------- */
function schema(key) {
  $('#ld-page')?.remove(); let faq = null;
  if (key.startsWith('flows/')) faq = FLOWS.find(f => 'flows/' + f.k === key)?.faq;
  else if (key === '') faq = HOME_FAQ;
  else if (key === 'pricing') faq = FAQ.filter(f => f.c === 'Pricing').map(f => [f.q, f.a]);
  if (!faq) return;
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld-page';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  document.head.appendChild(s);
}

/* ---------- homepage one-field URL form ---------- */
function urlStart() {
  const f = $('[data-url-start]', main); if (!f) return;
  f.addEventListener('submit', e => { e.preventDefault(); const u = f.url.value.trim(); emit('home_url_start');
    location.href = '/journey-check?section=run' + (u ? '&url=' + encodeURIComponent(/^https?:\/\//.test(u) ? u : 'https://' + u) : ''); });
}

bindCaptures(document.querySelector('.site-footer'));
(function helper() {
  const wrap = document.createElement('div'); wrap.className = 'hlp-wrap'; wrap.innerHTML = helperHTML(); document.body.appendChild(wrap);
  const btn = $('.hlp-btn', wrap), box = $('.hlp', wrap), log = $('.hlp-log', wrap), inp = $('#hlp-q', wrap);
  const open = (o) => { box.hidden = !o; btn.setAttribute('aria-expanded', String(o)); if (o) inp.focus(); };
  btn.addEventListener('click', () => open(box.hidden)); $('.hlp-x', wrap).addEventListener('click', () => { open(false); btn.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) { open(false); btn.focus(); } });
  const words = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !['the','and','you','does','what','can','for','our','your','how','are','with','this'].includes(w));
  const say = (t, who) => { const d = document.createElement('div'); d.className = 'hlp-msg ' + who; d.innerHTML = t; log.appendChild(d); log.scrollTop = log.scrollHeight; };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ask = q => { if (!q.trim()) return; say(esc(q), 'me'); emit('helper_question');
    const qw = words(q); let best = null, bs = 0;
    [...FAQ, ...HELPER_EXTRA].forEach(f => { const fw = words(f.q + ' ' + f.a); const s = qw.reduce((n, w) => n + (fw.some(x => x.startsWith(w) || w.startsWith(x)) ? 1 : 0), 0) / Math.max(1, qw.length); if (s > bs) { bs = s; best = f; } });
    setTimeout(() => { if (best && bs >= .5) say(`${esc(best.a).replace(/#\/([a-z-]+)/g,'<a href="/$1">/$1</a>')}<a class="hlp-more" href="/qna">More in QnA</a>`, 'bot');
      else say('I don\'t know that one yet, and I don\'t guess. Ask the humans: <a href="/contact">contact the team</a> or <a href="/the-pond">join The Pond</a>.', 'bot'); }, 350);
  };
  $$('.hlp-chips button', wrap).forEach(b => b.addEventListener('click', () => ask(b.textContent)));
  $('.hlp-form', wrap).addEventListener('submit', e => { e.preventDefault(); ask(inp.value); inp.value = ''; });
})();

/* router */

/* ---------- QA maturity index and certificate game ---------- */
function qaGame(params) {
  const root = $('[data-qa-card]', main); if (!root) return;
  const q = s => $(s, main), qa = s => $$(s, main);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const still = reduce.matches;
  const fresh = () => ({mode:'index', xp:0, streak:0, best:0, idx:{lv:0, qi:0, ans:[], done:false}, cert:{lv:0, qi:0, res:[], orders:[], picked:null, done:false, name:'', id:''}});
  let S = fresh();
  try { const v = JSON.parse(localStorage.getItem('sx-croaky') || 'null'); if (v && v.idx && v.cert) S = Object.assign(fresh(), v); } catch (e) {}
  const save = () => { try { localStorage.setItem('sx-croaky', JSON.stringify(S)); } catch (e) {} };
  const shuffle = (n, seed) => { const a = [...Array(n).keys()]; let s = seed; for (let i = n - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const areaScore = i => (S.idx.ans[i] || []).reduce((t, v) => t + (v || 0), 0);
  const total = () => Math.round(QA_AREAS.reduce((t, _, i) => t + areaScore(i), 0) * 100 / 96);
  const levelOf = sc => QA_BANDS.findIndex(([a, b]) => sc >= a && sc <= b);
  const modRight = i => (S.cert.res[i] || []).filter(Boolean).length;
  const anim = (el, c) => { if (still || !el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  const say = t => { q('[data-qa-say]').textContent = t; anim(q('[data-qa-buddy]'), 'qa-wiggle'); };
  const card = root;
  const pad = (state, mark) => `<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M20 15 L37 9 A18 12 0 1 1 33 6 Z" fill="${state}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/>${mark ? '<path d="M13 15 l5 5 l9-9" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' : ''}</svg>`;
  const dots = (n, k) => `<span class="qa-dots">${[...Array(n)].map((_, i) => `<i class="${i < k ? 'f' : i === k ? 'n' : ''}"></i>`).join('')}</span>`;

  /* hero pond */
  let frogAt = 2;
  const pond = () => {
    const you = S.idx.done ? levelOf(total()) : -1;
    q('[data-qa-pads]').innerHTML = QA_PADS.map(([x, y], i) => { const cx = x * 6, cy = y * 4.2, rx = 44 + i * 3, ry = rx * .42, p = a => (cx + rx * Math.cos(a)) + ' ' + (cy + ry * Math.sin(a));
      return `<g><ellipse cx="${cx + 3}" cy="${cy + 5}" rx="${rx}" ry="${ry}" fill="#1E293B" opacity=".08"/><path d="M${cx} ${cy} L${p(-.55)} A${rx} ${ry} 0 1 0 ${p(-.15)} Z" fill="${i === you ? '#F6DED6' : '#E6F2E2'}" stroke="${i === you ? '#C2412D' : '#1E293B'}" stroke-width="2" stroke-linejoin="round"/></g>`; }).join('');
    const host = q('[data-qa-pond]'); $$('.qa-pad', host).forEach(p => p.remove());
    QA_PADS.forEach(([x, y], i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'qa-pad'; b.style.left = x + '%'; b.style.top = y + '%'; b.dataset.qaPad = i; b.setAttribute('aria-label', 'Level ' + (i + 1) + ': ' + QA_LEVELS[i]); const s = document.createElement('span'); s.textContent = (i + 1) + ' ' + QA_LEVELS[i]; b.appendChild(s); host.appendChild(b); });
    place(false);
  };
  const place = hop => {
    const [x, y] = QA_PADS[frogAt], f = q('[data-qa-frog]'); f.style.left = x + '%'; f.style.top = y + '%'; if (hop) anim(f.firstElementChild, 'qa-hop');
    const you = S.idx.done ? levelOf(total()) : -1;
    q('[data-qa-pondtip]').innerHTML = `<b>Level ${frogAt + 1}: ${QA_LEVELS[frogAt]}.</b> ${QA_LDESC[frogAt]}${you === frogAt ? ' <b>That\'s your team.</b>' : frogAt === 2 && you < 0 ? ' Most teams land here or on pad 2.' : ''}`;
    qa('.qa-pad').forEach(p => p.classList.toggle('on', +p.dataset.qaPad === frogAt));
  };

  const mods = () => { q('[data-qa-mods]').innerHTML = QA_MODS.map((m, i) => `<div class="qa-mod"><b>${i + 1}</b><p class="h2">${m.n}</p><p class="small">${QA_MODTIME[i]} · lab ${i + 1}${S.cert.res[i] && S.cert.res[i].length === 5 && modRight(i) >= 4 ? ' · cleared' : ''}</p></div>`).join(''); };
  const stats = () => {
    const isI = S.mode === 'index';
    const pct = isI ? Math.round(S.idx.ans.filter(a => a && a.length === 4).length / 8 * 100) : Math.round(S.cert.res.filter((r, i) => r && r.length === 5 && modRight(i) >= 4).length / 6 * 100);
    q('[data-qa-xp]').textContent = S.xp; q('[data-qa-st]').textContent = isI ? S.idx.ans.flat().filter(v => v !== undefined && v !== null).length : S.streak; q('[data-qa-stl]').textContent = isI ? 'Answers' : 'Streak'; q('[data-qa-pc]').textContent = pct + '%';
  };
  const setMode = (m, quiet) => {
    S.mode = m; save();
    qa('[data-qa-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.qaMode === m)));
    q('[data-qa-title]').textContent = m === 'index' ? 'Clear 8 levels. Get your QA maturity score.' : 'Clear 6 levels. Earn your QA Practitioner certificate.';
    q('[data-qa-sub]').textContent = m === 'index' ? 'Answer for how your team works today, not how you\'d like it to work. Keys A to D work too.' : 'Each level is one course module. Get 4 of 5 right to unlock the next. Wrong answers come with an explanation, so you learn as you go.';
    render();
    if (!quiet) say(m === 'index' ? 'Ribbit! Be honest with me. Nobody sees your answers but you.' : 'Let\'s earn that certificate. 4 out of 5 clears a level!');
  };
  const map = () => {
    const isI = S.mode === 'index', list = isI ? QA_AREAS : QA_MODS, st = isI ? S.idx : S.cert;
    q('[data-qa-levels]').innerHTML = list.map((a, i) => {
      const done = isI ? (S.idx.ans[i] && S.idx.ans[i].length === 4) : (S.cert.res[i] && S.cert.res[i].length === 5 && modRight(i) >= 4);
      const open = i <= st.lv || done; let cls = 'qa-lv', em = '';
      if (done) em = isI ? areaScore(i) + '/12' : modRight(i) + '/5';
      if (i === st.lv && !st.done) cls += ' cur';
      return `<li><button type="button" class="${cls}" data-qa-lv="${i}" ${open ? '' : 'disabled'}>${pad(done ? '#B9DBB4' : open ? '#E6F2E2' : '#ECEAE4', done)}<span>${i + 1}. ${a.n}</span>${em ? `<em>${em}</em>` : ''}</button></li>`; }).join('');
    stats();
  };
  const render = () => { map(); mods(); S.mode === 'index' ? renderIndex() : renderCert(); };

  const renderIndex = () => {
    const st = S.idx; if (st.done) return results();
    const a = QA_AREAS[st.lv], qq = a.q[st.qi], cur = (st.ans[st.lv] || [])[st.qi];
    card.innerHTML = `<div class="qa-meta"><span class="sc-area">Level ${st.lv + 1} of 8 · ${a.n}</span>${dots(4, st.qi)}</div>
      <p class="qa-q">${qq[0]}</p><div class="qa-opts">${qq[1].map((o, i) => `<button type="button" class="qa-opt${cur === i ? ' was' : ''}" data-qa-o="${i}"><span>${'ABCD'[i]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="qa-row"><button class="btn outline" type="button" data-qa-back ${st.lv === 0 && st.qi === 0 ? 'disabled' : ''}>Back</button><span class="small">Press <kbd>A</kbd> to <kbd>D</kbd> to answer. Progress saves in your browser.</span></div>`;
  };
  const IREACT = ['Honest answer. That\'s the first step to fixing it.', 'Okay, a start. I\'ve seen worse ponds.', 'Nice, that\'s solid practice.', 'Ribbit! That\'s level 5 stuff.'];
  const pickIndex = o => {
    const st = S.idx, first = (st.ans[st.lv] || [])[st.qi] === undefined || (st.ans[st.lv] || [])[st.qi] === null; (st.ans[st.lv] = st.ans[st.lv] || [])[st.qi] = o;
    if (first) S.xp += 5 + o * 5; say(IREACT[o]);
    if (st.qi < 3) { st.qi++; save(); return render(); }
    save(); levelDone();
  };
  const confetti = () => { if (still) return; const cols = ['#1E293B', '#2F405C', '#C2412D', '#2E7D32', '#CDD2E4']; for (let i = 0; i < 24; i++) { const d = document.createElement('i'); d.className = 'qa-conf'; d.style.background = cols[i % 5]; d.style.setProperty('--dx', (Math.random() * 520 - 260) + 'px'); d.style.setProperty('--dy', (Math.random() * 320 - 60) + 'px'); d.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); card.appendChild(d); setTimeout(() => d.remove(), 1200); } };
  const levelDone = () => {
    const i = S.idx.lv, sc = areaScore(i); map();
    const word = sc >= 10 ? 'Strong' : sc >= 7 ? 'Solid' : sc >= 4 ? 'Room to grow' : 'Biggest opportunity';
    card.innerHTML = `<div class="qa-badge qa-pop">${sc}<small>/12</small></div><p class="h2">Level ${i + 1} cleared: ${QA_AREAS[i].n}</p><p class="sec"><b>${word}.</b> You scored ${sc} of 12 here.</p>
      <div class="qa-fb"><b>Croaky's quick win:</b> ${QA_AREAS[i].fix}</div>
      <div class="qa-row"><button class="btn" type="button" data-qa-next>${i < 7 ? 'Hop to level ' + (i + 2) + ': ' + QA_AREAS[i + 1].n : 'Reveal my QA maturity score'}</button></div>`;
    confetti(); say(i < 7 ? 'Pad cleared! ' + (7 - i) + ' to go.' : 'Last one done. Drumroll, please!');
  };
  const nextIndex = () => { const st = S.idx; if (st.lv < 7) { st.lv++; st.qi = 0; } else { st.done = true; S.xp += 50; } save(); render(); q('#play').scrollIntoView({block:'start'}); if (st.done) { frogAt = levelOf(total()); pond(); } };
  let radarObs = null;
  const results = () => {
    const sc = total(), lv = levelOf(sc);
    const weak = QA_AREAS.map((a, i) => [areaScore(i), i]).sort((x, y) => x[0] - y[0]).slice(0, 3);
    card.innerHTML = `<div class="qa-res"><div><span class="eyebrow">Your QA maturity score</span><p class="sc-big" data-qa-big>0<small>/100</small></p>
      <p><span class="qa-lvtag">Level ${lv + 1}: ${QA_LEVELS[lv]}</span></p><p class="sec">${['Testing happens late and customers find too many bugs. The fastest gains come from clear ownership and a release checklist.', 'QA exists but runs on spreadsheets and long manual regressions. Automating critical journeys is your next pad.', 'You have a repeatable process. To reach level 4, automate critical journeys and let failing tests block deploys.', 'Critical journeys are automated and gating releases. Next: risk-based, AI-assisted testing and quality data in roadmap decisions.', 'You run quality like a product. Keep benchmarking and share what works.'][lv]}</p></div>
      <div class="qa-radar" data-qa-radar></div></div>
      <div><p class="sec-b">Your three biggest gaps</p><div class="qa-gaps">${weak.map(([s, i]) => `<div class="qa-gap"><b>${QA_AREAS[i].n} · ${s}/12</b><span>${QA_AREAS[i].fix}</span></div>`).join('')}</div></div>
      <div class="qa-offer"><p class="h2">Hop up a level with TestAIx</p><p class="sec">Your biggest gap is ${QA_AREAS[weak[0][1]].n.toLowerCase()}. The TestAIx Team plan walks your critical user journeys in a real browser and keeps the tests current. $99 a month for the whole team at the Founding 100 price (was $299), with the Team QA Academy, the playbook, a review with a SentrAIx QA lead and a 90-day re-assessment included.</p>
      <div class="actions"><a class="btn" href="/start?plan=Team">Start the Team plan</a><a class="btn outline" href="/contact?interest=QA%20maturity%20review">Book a 30-minute score review</a></div></div>
      ${capture({list:'qa-maturity-guide', title:'Email me the full QA Maturity Guide', text:'Your score, your three gaps and a 30-60-90 day plan to reach the next level, ready to forward to your team.', button:'Send my guide'})}
      <div class="qa-row"><button class="btn outline" type="button" data-qa-tocert>Now certify your testers</button></div>`;
    $$('.rv', card).forEach(x => x.classList.add('seen')); bindCaptures(card); emit('qa_maturity', {score: sc, level: lv + 1});
    const el = q('[data-qa-big]'); if (still) el.firstChild.nodeValue = sc; else { const t0 = performance.now(); const tick = t => { if (!el.isConnected) return; const k = Math.max(0, Math.min(1, (t - t0) / 900)); el.firstChild.nodeValue = Math.round(sc * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
    drawRadar(); say(lv >= 3 ? 'Ribbit! You\'re ahead of most teams.' : 'Here\'s your pad. Let\'s hop up from here together!');
  };
  const drawRadar = () => {
    const s = q('[data-qa-radar]'); if (!s) return;
    const draw = () => { const W = s.clientWidth, H = s.clientHeight, cx = W / 2, cy = H / 2, R = Math.max(40, Math.min(W / 2 - 104, H / 2 - 34)), n = 8;
      const pt = (i, r) => [cx + r * Math.sin(i / n * 2 * Math.PI), cy - r * Math.cos(i / n * 2 * Math.PI)];
      let g = ''; [.25, .5, .75, 1].forEach(k => { g += `<polygon points="${QA_AREAS.map((_, i) => pt(i, R * k).join(',')).join(' ')}" fill="${k === 1 ? '#FFFFFF' : 'none'}" stroke="#1E293B" stroke-opacity=".2"/>`; });
      g += `<polygon points="${QA_AREAS.map((_, i) => pt(i, R * Math.max(.05, areaScore(i) / 12)).join(',')).join(' ')}" fill="#2E7D32" fill-opacity=".22" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>`;
      QA_AREAS.forEach((_, i) => { const [x, y] = pt(i, R * Math.max(.05, areaScore(i) / 12)); g += `<circle cx="${x}" cy="${y}" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>`; });
      QA_AREAS.forEach((a, i) => { const [x, y] = pt(i, R + 14), anc = Math.abs(x - cx) < 4 ? 'middle' : x > cx ? 'start' : 'end'; g += `<text x="${x}" y="${y + 4}" text-anchor="${anc}">${QA_SHORT[i]}</text>`; });
      s.innerHTML = `<svg role="img" aria-label="Score by area">${g}</svg>`; };
    if (radarObs) radarObs.disconnect(); radarObs = new ResizeObserver(draw); radarObs.observe(s);
  };

  const order = (i, qi) => { const k = i * 5 + qi; if (!S.cert.orders[k]) S.cert.orders[k] = shuffle(4, (k + 7) * 9973 + Date.now() % 1000); return S.cert.orders[k]; };
  const renderCert = () => {
    const st = S.cert; if (st.done) return certificate();
    const m = QA_MODS[st.lv], qq = m.q[st.qi], ord = order(st.lv, st.qi), p = st.picked;
    card.innerHTML = `<div class="qa-meta"><span class="sc-area">Level ${st.lv + 1} of 6 · ${m.n}</span>${dots(5, st.qi)}</div>
      <p class="qa-q">${esc(qq[0])}</p><div class="qa-opts">${ord.map((oi, k) => { let cl = 'qa-opt'; if (p !== null) { if (oi === qq[2]) cl += ' right'; else if (oi === p) cl += ' wrong'; } return `<button type="button" class="${cl}" data-qa-c="${oi}" ${p !== null ? 'disabled' : ''}><span>${'ABCD'[k]}</span><span>${esc(qq[1][oi])}</span></button>`; }).join('')}</div>
      ${p !== null ? `<div class="qa-fb"><b>${p === qq[2] ? 'Correct!' : 'Not quite.'}</b> ${esc(qq[3])}</div><div class="qa-row"><button class="btn" type="button" data-qa-cnext>${st.qi < 4 ? 'Next question' : 'Finish level'}</button><span class="small">or press <kbd>Enter</kbd></span></div>` : `<div class="qa-row"><span class="small">Press <kbd>A</kbd> to <kbd>D</kbd> to answer.</span></div>`}`;
  };
  const pickCert = o => {
    const st = S.cert; if (st.picked !== null) return; st.picked = o; const ok = o === QA_MODS[st.lv].q[st.qi][2]; (st.res[st.lv] = st.res[st.lv] || [])[st.qi] = ok;
    if (ok) { S.streak++; S.best = Math.max(S.best, S.streak); S.xp += 20 + Math.min(S.streak, 5) * 2; say(S.streak >= 3 ? S.streak + ' in a row! Croaky is impressed.' : 'Correct! Ribbit.'); } else { S.streak = 0; say('Close! Read why, then hop on.'); }
    save(); stats(); renderCert();
  };
  const nextCert = () => {
    const st = S.cert; st.picked = null;
    if (st.qi < 4) { st.qi++; save(); return render(); }
    save(); map(); mods();
    const r = modRight(st.lv), pass = r >= 4;
    card.innerHTML = `<div class="qa-badge qa-pop">${r}/5</div><p class="h2">${pass ? 'Level ' + (st.lv + 1) + ' cleared' : 'So close'}: ${QA_MODS[st.lv].n}</p>
      <p class="sec">${pass ? 'You unlocked the next module. Keep the streak going.' : 'You need 4 of 5 to unlock the next level. Have another go. The answers shuffle.'}</p>
      <div class="qa-row"><button class="btn" type="button" ${pass ? 'data-qa-cadvance' : 'data-qa-cretry'}>${pass ? (st.lv < 5 ? 'Hop to level ' + (st.lv + 2) + ': ' + QA_MODS[st.lv + 1].n : 'Claim my certificate') : 'Retry this level'}</button></div>`;
    if (pass) { confetti(); say('Level cleared! Ribbit ribbit!'); } else say('Every tester misses some. Try again!');
  };
  const retryCert = () => { const st = S.cert; st.res[st.lv] = []; for (let k = 0; k < 5; k++) st.orders[st.lv * 5 + k] = null; st.qi = 0; save(); render(); };
  const advanceCert = () => { const st = S.cert; if (st.lv < 5) { st.lv++; st.qi = 0; } else { st.done = true; S.xp += 100; } save(); render(); q('#play').scrollIntoView({block:'start'}); };
  const certificate = () => {
    const st = S.cert, right = QA_MODS.reduce((t, _, i) => t + modRight(i), 0);
    if (!st.id) { const d = new Date(); st.id = 'SCQP-' + d.getFullYear() + '-' + String(Math.floor(100000 + Math.random() * 899999)); st.date = d.toLocaleDateString('en-US', {year:'numeric', month:'long', day:'numeric'}); save(); }
    card.innerHTML = `<p class="h2">All 6 levels cleared. ${right} of 30 correct.</p><p class="sec">Add your name to see your certificate preview. To make it official, complete the labs, the capstone and the final exam.</p>
      <label class="qa-label" for="qa-cname">Name on certificate</label><input class="qa-input" type="text" id="qa-cname" maxlength="60" autocomplete="name" placeholder="Your full name"/>
      <div class="qa-cert">${croakyImg('qa-seal', '')}<span class="pill qa-preview">Preview</span><p class="small">SentrAIx certifies that</p><p class="qa-who" data-qa-who></p>
        <p class="sec">has cleared all six knowledge levels of the <b>SentrAIx Certified QA Practitioner</b> program: QA in real teams, test design, bug reporting, API and automation, AI-assisted testing, and quality at scale.</p>
        <dl><div><dt>Certificate ID</dt><dd>${st.id}</dd></div><div><dt>Issued</dt><dd>${st.date}</dd></div><div><dt>Score</dt><dd>${right}/30</dd></div></dl></div>
      <div class="qa-row"><button class="btn outline" type="button" data-qa-copy>Copy certificate ID</button><a class="btn" href="/start?plan=Team">Get the full Academy for your team</a><span class="small" data-qa-copied></span></div>`;
    const inp = q('#qa-cname'), who = q('[data-qa-who]'); inp.value = st.name || ''; who.textContent = st.name || 'Your name';
    inp.addEventListener('input', () => { st.name = inp.value; who.textContent = inp.value || 'Your name'; save(); });
    confetti(); say('You did it! I\'m one proud frog.');
  };

  const onClick = e => {
    const t = e.target.closest('button,a'); if (!t || !main.contains(t)) return;
    const d = t.dataset;
    if (d.qaGo) { setMode(d.qaGo); q('#play').scrollIntoView({block:'start', behavior: still ? 'auto' : 'smooth'}); return; }
    if (d.qaPad !== undefined) { frogAt = +d.qaPad; place(true); return; }
    if (d.qaMode) return setMode(d.qaMode);
    if (d.qaO !== undefined) return pickIndex(+d.qaO);
    if (d.qaC !== undefined) return pickCert(+d.qaC);
    if (d.qaLv !== undefined) { const i = +d.qaLv; if (S.mode === 'index') { S.idx.lv = i; S.idx.qi = 0; S.idx.done = false; } else { S.cert.lv = i; S.cert.qi = 0; S.cert.picked = null; S.cert.done = false; S.cert.res[i] = []; } save(); return render(); }
    if ('qaBack' in d) { const st = S.idx; if (st.qi > 0) st.qi--; else if (st.lv > 0) { st.lv--; st.qi = 3; } save(); return render(); }
    if ('qaNext' in d) return nextIndex();
    if ('qaCnext' in d) return nextCert();
    if ('qaCretry' in d) return retryCert();
    if ('qaCadvance' in d) return advanceCert();
    if ('qaTocert' in d) { setMode('cert'); q('#play').scrollIntoView({block:'start'}); return; }
    if ('qaCopy' in d) { const out = q('[data-qa-copied]'); (navigator.clipboard ? navigator.clipboard.writeText(S.cert.id) : Promise.reject()).then(() => out.textContent = 'Copied ' + S.cert.id, () => out.textContent = S.cert.id); return; }
    if ('qaReset' in d) { if (S.mode === 'index') S.idx = fresh().idx; else { S.cert = fresh().cert; S.streak = 0; } save(); render(); if (S.mode === 'index') { frogAt = 2; pond(); } say('Fresh start. Let\'s hop!'); }
  };
  const onKey = e => {
    if (e.target.matches('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return;
    const r = q('#play').getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const i = 'ABCD'.indexOf(e.key.toUpperCase());
    if (i >= 0) { const b = qa('[data-qa-card] .qa-opt')[i]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    else if (e.key === 'Enter') { const b = q('[data-qa-cnext]') || q('[data-qa-next]') || q('[data-qa-cadvance]'); if (b) { e.preventDefault(); b.click(); } }
  };
  main.addEventListener('click', onClick); document.addEventListener('keydown', onKey);
  cleanup.push(() => { main.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); if (radarObs) radarObs.disconnect(); });

  if (S.idx.done) frogAt = levelOf(total());
  pond();
  const want = params.get('mode');
  setMode(want === 'cert' || want === 'index' ? want : (S.mode || 'index'), true);
  say(S.mode === 'index' ? 'Hi, I\'m Croaky. Answer honestly and I\'ll show you your pad.' : 'Ready when you are. 4 out of 5 clears a level.');
}


/* ---------- 20x20 comparison deck ---------- */
function pkDeck() {
  const root = $('[data-pk]', main); if (!root) return;
  const slides = $$('.pk-slide', root), segs = $$('.pk-bar b', root), N = slides.length, DUR = 20000;
  const still = reduce.matches;
  let cur = 0, playing = !still, started = false, t0 = 0, acc = 0, raf = 0, seen = false;
  const btn = $('[data-pk-play]', root), cnt = $('[data-pk-count]', root), tm = $('[data-pk-time]', root);
  const show = n => {
    cur = (n + N) % N; acc = 0; t0 = performance.now();
    slides.forEach((s, i) => { const on = i === cur; s.hidden = !on; s.classList.toggle('on', false); });
    void slides[cur].offsetWidth; slides[cur].classList.add('on');
    segs.forEach((b, i) => b.style.width = i < cur ? '100%' : '0%');
    cnt.textContent = (cur + 1) + ' / ' + N; tm.textContent = '0:20';
    emit('vs_deck_slide', {slide: cur + 1});
  };
  const setPlay = p => { playing = p; root.classList.toggle('paused', !p); btn.textContent = p ? 'Pause' : 'Play'; btn.setAttribute('aria-label', p ? 'Pause' : 'Play'); t0 = performance.now(); };
  const tick = now => {
    raf = requestAnimationFrame(tick);
    if (!playing || !seen) { t0 = now; return; }
    acc += now - t0; t0 = now;
    const k = Math.min(1, acc / DUR); segs[cur].style.width = (k * 100) + '%';
    tm.textContent = '0:' + String(Math.max(0, Math.ceil((DUR - acc) / 1000))).padStart(2, '0');
    if (k >= 1) { if (cur < N - 1) show(cur + 1); else setPlay(false); }
  };
  const io = new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting && e.intersectionRatio > .45; if (seen && !started) { started = true; show(0); } }), {threshold: [0, .45, .7]});
  io.observe(root);
  const onClick = e => {
    const t = e.target.closest('button'); if (!t || !root.contains(t)) return;
    if ('pkNext' in t.dataset) show(cur + 1);
    else if ('pkPrev' in t.dataset) show(cur - 1);
    else if ('pkPlay' in t.dataset) { if (!playing && cur === N - 1 && acc >= DUR) show(0); setPlay(!playing); }
  };
  const onKey = e => { if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); } else if (e.key === ' ' && e.target === root) { e.preventDefault(); setPlay(!playing); } };
  let sx = null;
  const ts = e => { sx = e.touches[0].clientX; }, te = e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); sx = null; };
  root.addEventListener('click', onClick); root.addEventListener('keydown', onKey);
  root.addEventListener('touchstart', ts, {passive: true}); root.addEventListener('touchend', te);
  setPlay(playing); slides[0].classList.add('on'); raf = requestAnimationFrame(tick);
  cleanup.push(() => { cancelAnimationFrame(raf); io.disconnect(); });
}

function pxTabs() {
  const tabs = $$('[data-px-tab]', main); if (!tabs.length) return;
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', String(x === b)));
    $$('[data-px]', main).forEach(p => p.hidden = p.dataset.px !== b.dataset.pxTab);
    reveal(); emit('pricing_tab_' + b.dataset.pxTab);
  }));
}

/* ---------- AppAIx fit check ---------- */
function axFit() {
  const box = $('[data-ax-fit]', main); if (!box) return;
  let i = 0; const score = {ax:0, pub:0, mob:0, new:0};
  const draw = () => {
    if (i < AX_FIT.length) {
      const [q, opts] = AX_FIT[i];
      box.innerHTML = `<div class="axf-bar"><i style="width:${i / AX_FIT.length * 100}%"></i></div><p class="small">Question ${i + 1} of ${AX_FIT.length}</p><p class="axf-q">${q}</p><div class="axf-opts">${opts.map(([t], k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`;
      $$('button', box).forEach(b => b.addEventListener('click', () => { const [, key, w] = opts[+b.dataset.k]; score[key] += w; if (key === 'new') score.new = 1; i++; draw(); }));
      return;
    }
    let big, txt, cta;
    if (score.mob >= 3) { big = 'Start with a mobile-first builder.'; txt = 'AppAIx builds web apps. For a native iOS or Android app, a builder like Emergent is a better first stop. If the app is internal and a web app would do, we are happy to talk.'; cta = go(APP.request, 'Talk to us anyway', 'btn outline'); }
    else if (score.ax >= score.pub + 2) { big = 'AppAIx is a strong fit.'; txt = 'An internal app with real sign-in, roles and an approval step is exactly what AppAIx is built for. ' + (score.new ? 'You are new to SentrAIx, so the next step is a short call with sales or the founder.' : 'As a SentrAIx customer you can request access today.'); cta = go(APP.request, 'Request access') + go(APP.founder, 'Talk to the founder', 'btn outline'); }
    else if (score.pub > score.ax) { big = 'A public builder may suit this app better.'; txt = 'For a customer-facing app or a quick prototype with light IT rules, a self-serve builder like Lovable is a fine start. When your next internal tool needs SSO and approvals, come back.'; cta = go('appaix?section=compare', 'See the comparison', 'btn outline'); }
    else { big = 'AppAIx could fit. Let\'s check together.'; txt = 'Your answers land in the middle. Tell us about the app and we will tell you honestly whether AppAIx is the right tool.'; cta = go(APP.request, 'Tell us about the app'); }
    box.innerHTML = `<div class="axf-bar"><i style="width:100%"></i></div><div class="axf-res">${croakyImg('', '')}<p class="big">${big}</p><p class="sec">${txt}</p><div class="actions">${cta}</div><button type="button" class="tcta" data-restart style="background:none;border:0;cursor:pointer;padding:0;text-align:left">Start again</button></div>`;
    $('[data-restart]', box).addEventListener('click', () => { i = 0; Object.keys(score).forEach(k => score[k] = 0); draw(); });
    emit('appaix_fit_done');
  };
  draw();
}

/* header CTA swaps on AppAIx pages */
function familyHeader(key) {
  const c = $('#hdr-main'); if (!c) return;
  const ax = productOf(key) === 'ax';
  c.classList.toggle('ax-cta', ax); document.body.classList.toggle('ax-page', ax);
  c.setAttribute('href', ax ? '/' + APP.request : '/start');
  c.textContent = ax ? 'Request access' : 'Start free';
}

/* ===== v10 stage runner ===== */
function stages2() {
  $$('[data-stage2]', main).forEach(st => {
    const kind = st.dataset.stage2, q = s => $(s, st), qa = s => $$(s, st);
    const steps = qa('.rc-steps li'), chip = q('[data-chip]'), ev = q('[data-rcev]'), call = q('[data-call]'), hold = q('[data-hold]'), rnote = q('.rc-note'), prog = q('[data-prog]'), tm = q('[data-time]');
    const W = { b: q('[data-w="b"]'), t: q('[data-w="t"]') };
    let gen = 0, vis = false, fast = false;
    const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; }, { threshold: .2 }); io.observe(st);
    const alive = g => g === gen;
    const wait = async (ms, g) => { if (fast) return; const end = Date.now() + ms; while (Date.now() < end) { if (!alive(g)) throw 0; await new Promise(r => setTimeout(r, 80)); while ((paused || !vis || document.hidden) && alive(g)) await new Promise(r => setTimeout(r, 200)); } };
    const on = (s, v = true) => qa(s).forEach(e => e.classList.toggle('on', v));
    const walk = (w, x) => { if (W[w]) W[w].style.transform = `translate(${x}px,0px)`; };
    const walking = (w, v) => W[w] && W[w].classList.toggle('walking', v);
    const setStep = (i, s) => { steps[i].className = s; };
    const setChip = (c, t) => { chip.className = 'rc-chip ' + c; chip.textContent = t; };
    const progress = n => { prog.style.width = (n * 25) + '%'; tm.textContent = `${n} of 4`; };
    const instant = w => { if (!W[w]) return; W[w].style.transition = 'none'; void W[w].getBoundingClientRect(); };
    const reset = () => { ['b', 't'].forEach(w => { instant(w); walk(w, 0); W[w] && (W[w].style.transition = ''); walking(w, false); }); qa('.on').forEach(e => e.classList.remove('on')); steps.forEach(s => s.className = ''); ev.classList.remove('on'); call.classList.remove('on'); hold.classList.remove('press'); rnote.classList.remove('on'); progress(0); };
    const build = async (i, x, g) => { walking('b', true); walk('b', x); await wait(1300, g); walking('b', false); on(`[data-spark="${i}"]`); on(`[data-scr="${i}"]`); await wait(1000, g); on(`[data-spark="${i}"]`, false); };
    async function ax(g) {
      reset(); setChip('', 'Planning'); on('.st2-note'); await wait(500, g); on('.st2-arrow');
      setStep(0, 'run'); await wait(1300, g); setStep(0, 'ok'); progress(1); setChip('', 'Building');
      const xs = [140, 320, 500];
      for (let i = 0; i < 3; i++) { setStep(i + 1, 'run'); await build(i, xs[i], g); if (i === 0) on('[data-db]'); setStep(i + 1, 'ok'); progress(i + 2); await wait(300, g); }
      walking('b', true); walk('b', 470); await wait(900, g); walking('b', false);
      ev.classList.add('on'); setChip('warn', 'Waiting for approval'); await wait(1000, g); call.classList.add('on'); await wait(1500, g);
      hold.classList.add('press'); await wait(250, g); hold.classList.remove('press'); on('[data-live]'); setChip('held', 'Live'); rnote.classList.add('on');
      await wait(5200, g);
    }
    async function fam(g) {
      reset(); setChip('', 'Building'); setStep(0, 'run');
      const xb = [150, 330, 510];
      for (let i = 0; i < 3; i++) { await build(i, xb[i], g); }
      walking('b', true); walk('b', 600); await wait(1300, g); walking('b', false);
      setStep(0, 'ok'); progress(1); setChip('', 'Checking'); setStep(1, 'run'); on('.st2-tester');
      const xt = [250, 430, 610];
      walking('t', true); walk('t', xt[0]); await wait(1400, g); walking('t', false); on('[data-stamp="0"]'); await wait(500, g);
      walking('t', true); walk('t', xt[1]); await wait(1400, g); walking('t', false); on('[data-stamp="1"]'); await wait(500, g);
      walking('t', true); walk('t', xt[2]); await wait(1400, g); walking('t', false); await wait(400, g);
      setStep(1, 'bad'); progress(2); on('.hs-ring'); on('.st2-fam .hs-note:not([data-fixed])'); setChip('warn', 'Found an issue'); ev.classList.add('on'); await wait(1600, g);
      setStep(2, 'run'); on('[data-spark="2"]'); await wait(1200, g); on('[data-spark="2"]', false); on('.hs-ring', false); qa('.hs-note:not([data-fixed])').forEach(e => e.classList.remove('on')); on('[data-fixed]'); await wait(700, g);
      on('[data-stamp="2"]'); setStep(1, 'ok'); setStep(2, 'ok'); progress(3); setChip('', 'Ready for your call'); await wait(800, g);
      setStep(3, 'run'); call.classList.add('on'); await wait(1600, g);
      hold.classList.add('press'); await wait(250, g); hold.classList.remove('press'); setStep(3, 'ok'); progress(4); setChip('held', 'Shipped'); rnote.classList.add('on');
      await wait(5200, g);
    }
    const run = kind === 'ax' ? ax : fam;
    async function loop(g) { for (;;) { await run(g); if (fast) return; } }
    gen++; if (reduce.matches) { fast = true; run(gen).catch(() => {}); } else loop(gen).catch(() => {});
    cleanup.push(() => { gen++; io.disconnect(); });
  });
}


/* ===== v11 runtime: product bar, header icons, AppAIx tools ===== */
$$('[data-di]').forEach(e => { e.outerHTML = di(e.dataset.di); });
function productBar(key) {
  const p = productOf(key); document.body.dataset.product = p || 'co';
  if (!p) return;
  main.insertAdjacentHTML('afterbegin', pbarHTML(p, key));
  const hb = $('.site-header'); const bar = $('.pbar', main); if (hb && bar) bar.style.top = hb.offsetHeight + 'px';
}
const axDl = (name, text) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type:'text/markdown'})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
const axCopy = (box, getText) => { const b = $('[data-copy]', box); if (b) b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(getText()); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy the text'; } }); };
const axMoney = n => '$' + Math.round(n).toLocaleString('en-US');
function axTools() {
  /* backlog cost */
  const bc = $('[data-bc]', main);
  if (bc) { const out = $('[data-bc-out]', main);
    const calc = () => { const v = k => Math.max(0, parseFloat(bc[k].value) || 0); const weekly = v('n') * v('people') * v('hrs'); const q = weekly * 13; const cost = q * v('rate'); const waited = v('n') * v('weeks');
      out.innerHTML = `<p class="small">Your estimate</p><p class="big">${axMoney(cost)}<span> a quarter</span></p><div class="bc-rows"><div><b>${Math.round(weekly).toLocaleString('en-US')}</b><span>hours a week spent on workarounds</span></div><div><b>${Math.round(q).toLocaleString('en-US')}</b><span>hours a quarter</span></div><div><b>${Math.round(waited).toLocaleString('en-US')}</b><span>request-weeks of waiting so far</span></div></div><p class="sec">Requests x people x hours lost a week x 13 weeks x cost per hour. Only your inputs, no benchmarks.</p><div class="actions">${go(APP.request, 'Talk to us about AppAIx', 'btn ax-btn')}<button class="btn outline" type="button" data-copy>Copy summary</button></div>`;
      axCopy(out, () => `Internal tool backlog estimate\nRequests waiting: ${v('n')}\nAverage wait: ${v('weeks')} weeks\nPeople affected per request: ${v('people')}\nHours lost per person per week: ${v('hrs')}\nCost per hour: ${axMoney(v('rate'))}\n\nHours lost a week: ${Math.round(weekly)}\nHours lost a quarter: ${Math.round(q)}\nCost a quarter: ${axMoney(cost)}\n\nMade with the SentrAIx AppAIx backlog cost calculator.`); emit('appaix_backlog_calc'); };
    bc.addEventListener('input', calc); calc(); }
  /* spec writer */
  const sw = $('[data-sw]', main);
  if (sw) { const out = $('[data-sw-out]', main);
    const has = (d, ...w) => w.some(x => d.includes(x));
    const build = () => { const raw = sw.desc.value.trim(); if (!raw) { sw.desc.reportValidity(); return; } const d = raw.toLowerCase(), appr = sw.appr.value, users = sw.users.value;
      const words = raw.split(/[,.;:]/)[0].replace(/^\s*(a|an|the|we need|i need)\s+/i, '').split(/\s+/).slice(0, 7).join(' '); const title = words.charAt(0).toUpperCase() + words.slice(1);
      const screens = ['Home with what needs my attention'];
      if (has(d, 'form', 'request', 'submit', 'intake', 'apply')) screens.push('Request form');
      if (appr !== 'No approvals' || has(d, 'approv', 'sign off', 'sign-off')) screens.push('Approval queue for approvers');
      if (has(d, 'track', 'list', 'status', 'log')) screens.push('Tracker list with filters');
      if (has(d, 'dashboard', 'report', 'kpi', 'chart', 'metric')) screens.push('Dashboard with charts');
      if (has(d, 'upload', 'file', 'document', 'attach')) screens.push('File upload page');
      if (has(d, 'book', 'slot', 'calendar', 'room', 'schedule')) screens.push('Booking calendar');
      if (has(d, 'poll', 'vote', 'survey')) screens.push('Poll with live results');
      screens.push('Admin settings');
      const roles = ['Viewer: sees records they are allowed to see', 'Requester or editor: creates and updates records'];
      if (appr !== 'No approvals') roles.push(appr === 'Two steps' ? 'Approvers, two steps: first approver, then final approver' : 'Approver: approves or rejects with a comment');
      roles.push('Admin: manages roles and settings');
      if (users.includes('partners')) roles.push('Outside partner: limited access to their own records');
      const data = ['Records for each request or item, with status and owner', 'People and roles from ' + sw.sso.value, 'Change history for the audit log'];
      if (has(d, 'upload', 'file', 'document')) data.push('Uploaded files, linked to their record');
      if (has(d, 'book', 'slot', 'room')) data.push('Bookings with time slots');
      const notes2 = []; if (appr !== 'No approvals') notes2.push('Email the approver when a request is submitted', 'Email the requester when it is approved or rejected');
      if (has(d, 'weekly', 'monday', 'report', 'summary')) notes2.push('Weekly summary email on a schedule');
      if (!notes2.length) notes2.push('None to start');
      const integ = []; if (has(d, 'sftp', 'partner file', 'supplier')) integ.push('SFTP drop folder for partner files'); if (has(d, 'jira', 'ticket')) integ.push('Create Jira tickets'); if (has(d, 'api', 'crm', 'erp', 'hubspot', 'salesforce')) integ.push('Outside API through a credential gate'); if (has(d, 'email', 'mail')) integ.push('App mailbox for sending email'); if (!integ.length) integ.push('None to start');
      const md = `# ${title}\n\n## Purpose\n${raw}\n\n## Users\n${users}, signing in with ${sw.sso.value}.\n\n## Roles\n${roles.map(x => '- ' + x).join('\n')}\n\n## Screens\n${screens.map(x => '- ' + x).join('\n')}\n\n## Data\n${data.map(x => '- ' + x).join('\n')}\n\n## Approvals\n${appr}\n\n## Notifications\n${notes2.map(x => '- ' + x).join('\n')}\n\n## Integrations\n${integ.map(x => '- ' + x).join('\n')}\n\n## Controls IT will ask about\n- Sign-in through ${sw.sso.value}\n- Separate development and production\n- Second-person approval before production releases\n- Audit log of changes\n- Data export on request\n\nWritten with the free AppAIx app spec writer from SentrAIx.`;
      out.innerHTML = `<div class="sw-doc"><p class="sw-t">${title}</p>${md.split('\n## ').slice(1).map(sec => { const [h, ...rest] = sec.split('\n'); const body = rest.filter(Boolean); return `<div class="sw-s"><p class="sw-h">${h}</p>${body[0] && body[0].startsWith('- ') ? `<ul>${body.filter(l => l.startsWith('- ')).map(l => `<li>${l.slice(2)}</li>`).join('')}</ul>` : `<p>${body.join(' ')}</p>`}</div>`; }).join('')}</div>
        <div class="actions"><button class="btn ax-btn" type="button" data-dl>Download spec</button><button class="btn outline" type="button" data-copy>Copy</button>${go(APP.request, 'Ask if AppAIx can build it', 'tcta')}</div>`;
      $('[data-dl]', out).addEventListener('click', () => axDl('app-spec.md', md)); axCopy(out, () => md); emit('appaix_spec_written'); };
    sw.addEventListener('submit', e => { e.preventDefault(); build(); }); build(); }
  /* IT checklist */
  const itc = $('[data-itc]', main);
  if (itc) { const out = $('[data-itc-out]', main), boxes = $$('input', itc);
    const upd = () => { const n = boxes.filter(b => b.checked).length, t = boxes.length, pct = Math.round(n / t * 100);
      const lbl = pct === 100 ? 'Ready to approve' : pct >= 70 ? 'Close. Fix the gaps first.' : pct >= 40 ? 'Not ready yet' : 'Start here';
      const gaps = boxes.filter(b => !b.checked).map(b => b.nextElementSibling.textContent);
      out.innerHTML = `<p class="small">Checklist score</p><p class="big">${n}<span> of ${t}</span></p><div class="axf-bar"><i style="width:${pct}%"></i></div><p class="h2">${lbl}</p>${gaps.length ? `<p class="sec">Open items: ${gaps.length}</p>` : ''}<div class="actions"><button class="btn ax-btn" type="button" data-dl>Download checklist</button><button class="btn outline" type="button" onclick="print()">Print</button></div>`;
      $('[data-dl]', out).addEventListener('click', () => { let i = 0; axDl('it-approval-checklist.md', `# IT approval checklist for internal apps\n\nScore: ${n} of ${t}\n\n` + ITC.map(([g, items]) => `## ${g}\n` + items.map(([tx, b]) => `- [${boxes[i++].checked ? 'x' : ' '}] ${tx}${b ? ' (built into AppAIx)' : ''}`).join('\n')).join('\n\n') + '\n\nFrom the free AppAIx IT approval checklist by SentrAIx.'); }); };
    itc.addEventListener('change', upd); upd(); }
  /* spreadsheet risk */
  const src = $('[data-src]', main);
  if (src) { const rows = $('[data-src-rows]', src), out = $('[data-src-out]', main);
    const row = (name = '', on = []) => { const r = document.createElement('div'); r.className = 'src-row'; r.innerHTML = `<input aria-label="Spreadsheet name" placeholder="Spreadsheet name" value="${name}"/>${SRC_Q.map((q, i) => `<label class="src-yn"><input type="checkbox" ${on.includes(i) ? 'checked' : ''} aria-label="${q}"/><span>${q}</span></label>`).join('')}<button type="button" class="src-x" aria-label="Remove">×</button>`; $('.src-x', r).addEventListener('click', () => { r.remove(); upd(); }); rows.appendChild(r); };
    const upd = () => { const res = $$('.src-row', rows).map(r => ({ n: $('input', r).value.trim() || 'Untitled sheet', s: $$('.src-yn input', r).filter(c => c.checked).length })).sort((a, b) => b.s - a.s);
      if (!res.length) { out.innerHTML = ''; return; }
      const lv = s => s >= 4 ? ['High', 'hi'] : s >= 2 ? ['Medium', 'md'] : ['Low', 'lo'];
      out.innerHTML = `<div class="src-res"><div><p class="small">Turn this into an app first</p><p class="big">${res[0].n}</p><p class="sec">Risk score ${res[0].s} of 5. ${res[0].s >= 2 ? 'Real data, real approvals and no audit trail is exactly what an internal app with sign-in, roles and an audit log fixes.' : 'Your sheets look low risk today. Keep an eye on who edits them.'}</p><div class="actions">${go('appaix/tools/app-spec-writer', 'Write a spec for it', 'btn ax-btn')}</div></div><ol>${res.map(r => `<li><span>${r.n}</span><em class="${lv(r.s)[1]}">${lv(r.s)[0]} · ${r.s}/5</em></li>`).join('')}</ol></div>`; };
    row('Leave tracker', [0, 1, 2]); row('Vendor list', [1, 3]); row('Team rota', [0]);
    $('[data-src-add]', src).addEventListener('click', () => { row(); upd(); }); src.addEventListener('input', upd); src.addEventListener('change', upd); upd(); }
}

const BLOCKED = new RegExp("^\\/(compare|vs$|vs\\/(?!playwright|manual-qa-contractor)|appaix\\/vs$|appaix\\/vs-|testaix-vs-)");
for (const k of Object.keys(PAGES)) if (BLOCKED.test('/' + k)) delete PAGES[k];
function stripBlocked(root = document) {
  root.querySelectorAll('a[href]').forEach(a => { if (BLOCKED.test(a.getAttribute('href'))) (a.closest('li') || a).remove(); });
  root.querySelectorAll('main section#compare').forEach(s => s.remove()); // side-by-side competitor sections
}
// One h1 per page (search engines): later h1s become h2.xh1, styled like h1 by the copied CSS rules.
function oneH1() {
  [...main.querySelectorAll('h1')].slice(1).forEach(h => {
    const h2 = document.createElement('h2');
    for (const a of h.attributes) h2.setAttribute(a.name, a.value);
    h2.classList.add('xh1'); h2.innerHTML = h.innerHTML; h.replaceWith(h2);
  });
}
window.__SX = { PAGES, ALIASES };
function route() {
  cleanup.forEach(f => f()); cleanup = [];
  const raw = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '').replace(/^index$/, '') + location.search;
  let [key, query = ''] = raw.split('?');
  if (key in ALIASES) { const [k, q] = ALIASES[key].split('?'); key = k; query = [q, query].filter(Boolean).join('&'); }
  const params = new URLSearchParams(query), page = PAGES[key];
  closeMenus(); items.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); mb.textContent = 'Menu';
  if (!page) { main.innerHTML = `<section class="notfound"><div class="wrap">${croakyImg('', '')}<h1>Croak ate this page.</h1><p class="sec-a" style="margin:20px 0 32px">It isn\'t part of the site, or it was tasty. Try one of these instead.</p><div class="actions" style="justify-content:center"><a class="btn" href="/">SentrAIx home</a><a class="btn outline" href="/testaix">TestAIx</a><a class="btn outline" href="/appaix">AppAIx</a></div><div style="text-align:left;margin-top:48px">${siteMap()}</div></div></section>`; document.title = 'Page not found | SentrAIx'; }
  else { main.innerHTML = page.r(params); document.title = page.t; $('meta[name="description"]').setAttribute('content', page.d); }
  $$('.nav-items a, .foot a').forEach(a => a.getAttribute('href') === '/' + key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  productBar(key); reveal(); boil(); heroRun(); tabs2(); carousel(); workspace(); toggle(); calc(); faq(); form(params); consent(); bindCaptures(main); founding(); scorecard(); checklist(); journeyCheck(); readiness(); qaGame(params); pkDeck(); costCalc(); flowMapper(); testWriter(); postmortem(); evidencePack(); exitIntent(); urlStart(); axFit(); pxTabs(); stages2(); axTools(); familyHeader(key); schema(key); stripBlocked(); oneH1(); emit('page_view');
  window.scrollTo({ top: 0, behavior: 'instant' });
  const sec = params.get('section'); if (sec && /^[a-z0-9-]+$/i.test(sec)) requestAnimationFrame(() => $('#' + sec, main)?.scrollIntoView({ block: 'start' }));
  main.focus({ preventScroll: true });
}

const header = $('.site-header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 6), { passive: true });
$('#year').textContent = new Date().getFullYear();
if (location.hash.startsWith('#/')) location.replace('/' + location.hash.slice(2));
stripBlocked();
route();
})();
