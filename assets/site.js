const CONFIG = {
  founding: { total: 100, claimed: null },          // set to the real number of launch sign-ups; null hides the counter
  offerEnds: 'January 2027',                         // replace with the exact end date once agreed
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
  privacy:'https://sentraix.com/privacy', terms:'https://sentraix.com/terms', team:'https://sentraix.com/company'
};
const ext = (href, text, cls='tcta') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const ms = (href=LINKS.saas) => `<a class="ms" href="${href}" target="_blank" rel="noopener"><span class="g" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span><b>Microsoft</b><small>Available on Azure Marketplace</small></span></a>`;
const cta2 = (a='Start testing free', b='Book a demo') => `<a class="btn" href="/start" data-track="cta_start">${a}</a><a class="btn outline" href="/contact">${b}</a>`;

const NI = {'It finds the real workflows':'map','It writes the test cases':'code','It runs them in a real browser':'play','It shows its work':'evidence','Adaptive maintenance':'adapt','Scheduled and on-demand runs':'calendar','Governance boundaries':'shield','SaaS or your Azure':'cloud','Scope comes before execution':'lock','Evidence comes before confidence':'evidence','People come before permission':'decide','Access':'lock','Data':'report','Operations':'adapt','Cost':'coin','Map the journeys that carry revenue':'journey','Spend less time repairing brittle tests':'adapt','Put untested paths on the table':'eye','Explore beyond the happy path':'map','Investigate rather than count':'bug','Explain findings in customer terms':'chat','Activation that completes':'people','Billing that grants the right access':'card','Permissions that hold':'lock','Access and credentials':'lock','Infrastructure':'cloud','Incidents':'bug','Paperwork':'report','Curious by design':'eye','Honest about evidence':'evidence','People own the decision':'decide','Fit':'browser','Priorities':'journey','Deployment':'cloud','Microsoft Azure Marketplace':'cloud','AI-Coder':'code','Delivery partners':'people'};
const notes = (items) => `<ol class="notes">${items.map(([h,p],i)=>`<li class="rv">${NI[h]?`<span class="num ico">${di(NI[h])}</span>`:`<span class="num">${String(i+1).padStart(2,'0')}</span>`}<div><h3>${h}</h3><p class="sec">${p}</p></div></li>`).join('')}</ol>`;
const bullets = (items) => `<ul>${items.map(t=>`<li>${icon('dash')}<span>${t}</span></li>`).join('')}</ul>`;

/* ---------- departments ---------- */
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


/* ---------- HOME ---------- */
const MODEL = {
  saas:{t:'We run TestAIx for you. Connect your staging app and start testing the same day.', l:ext(LINKS.saas,'Get TestAIx SaaS on Marketplace'), a:'saas'},
  azure:{t:'TestAIx runs as a managed application in your own Azure subscription, next to the systems it tests. Plan for access, infrastructure and who operates it.', l:ext(LINKS.managed,'Deploy in your Azure'), a:'azure'}
};

/* ---------- TESTAIX ---------- */
/* ---------- GOVERNED AUTONOMY ---------- */
/* ---------- AZURE ---------- */
/* ---------- USE CASES / SOLUTIONS ---------- */
/* ---------- PRICING ---------- */

/* ---------- FAQ ---------- */
const FAQ = [{c:'Product',q:'What is AppAIx?',a:'AppAIx is the second SentrAIx product: an AI app builder for web apps. Describe the app, an agent plans it with you, writes the code and hosts it with SSO, roles and approvals. It is open to existing SentrAIx customers first; new customers can talk to sales or the founder.'},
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
  {c:'Pricing', q:'Can I start free?', a:'Yes. The free plan includes 2 applications, 15 pages explored a month, 500 execution credits (50 test cases), 5 execution runs, limited AI test case generation and community support.'},
  {c:'Pricing', q:'Does unlimited generation mean unlimited execution?', a:'No. Writing test cases is unlimited on paid plans and limited on Free. Running them always uses execution credits from your allowance.'},
  {c:'Pricing', q:'What does "unlimited executions" mean?', a:'Team and Enterprise don\'t cap the number of runs. Included credits and extra-credit rates still apply, and Enterprise adds a priority queue.'},
  {c:'Pricing', q:'What is the Founding 100 offer?', a:'For the next 100 users, until '+CONFIG.offerEnds+': Individual is $39 a month (was $99) and Team is $99 a month (was $299). Enterprise is priced on your requirements.'},
  {c:'Pricing', q:'What happened to the Scale plan?', a:'It became Enterprise: unlimited projects and allowances sized to your needs, priced after a short call with sales.'},
  {c:'Product', q:'Who is Croaky?', a:'Captain Croak is the bug-eating frog inside TestAIx. He walks your journeys, eats the bugs and shows your team the evidence. He never ships anything, and he is on the QA team\'s side. Meet him at /croaky.'},
  {c:'Pricing', q:'Can Individual buy extra credits?', a:'An extra-credit rate hasn\'t been set for Individual. If you expect more than 500 credits a month, talk to us first.'},
  {c:'Pricing', q:'Do prices include Azure infrastructure?', a:'Confirm infrastructure, deployment responsibilities and any separate Azure costs with us for your chosen model.'}
];
/* ---------- SECURITY ---------- */
/* ---------- COMPANY ---------- */
/* ---------- CONTACT ---------- */
/* ---------- PARTNERS ---------- */
/* ---------- BLOG ---------- */
/* ---------- LEGAL ---------- */
/* =====================================================================
   GROWTH PLAN LAYER: Croaky, lead magnets, The Croak, events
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
  ${T(100,250,'1. catch of the week',22)}${T(100,278,'2. one AI-code tip',22)}${T(300,250,'3. what\'s new',22)}${T(300,278,'4. Bug Hunt Live',22)}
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
/* ---------- governed autonomy starter kit preview ---------- */
/* ---------- THE CROAKY PAGE ---------- */
/* ---------- FREE TOOLS / RESOURCES HUB ---------- */
const TOOLS = [
  ['qa-maturity','journey','QA Maturity Index','Hop through 8 levels with Croaky. Get your team\'s QA maturity score, level and a plan. Testers can earn a certificate.','No signup'],
  ['release-readiness-score','chart','Release readiness score','Twelve questions about the release in front of you. A score out of 100 and what to fix first.','No signup'],
  ['qa-cost-calculator','coin','QA cost calculator','Per-seat tool vs a QA contractor vs TestAIx, with your own numbers.','No signup'],
  ['critical-flow-mapper','map','Critical flow mapper','Pick your app type. Get the ten flows to test first, ranked.','No signup'],
  ['test-case-writer','code','Test case writer','Paste a user story. Get plain-English test cases, unhappy paths included.','No signup'],
  ['release-postmortem-template','report','Release postmortem template','Fill it in, download it for Word or as Markdown.','No signup'],
  ['checklist','flag','The 15-point release checklist','For B2B SaaS teams shipping AI-written code.','No signup'],
  ['scorecard','journey','Journey Risk Scorecard','Eight questions. Which journey in your app breaks next?','No signup'],
  ['journey-check','browser','Croaky\'s Journey Check','Paste a staging URL. Croaky walks signup or checkout and returns a scored evidence report.','Free account'],
  ['field-guide','bug','Croaky\'s Field Guide to Bugs','Twelve bugs that live between screens, illustrated.','No signup'],
  ['governed-autonomy?section=starter-kit','shield','Governed autonomy starter kit','Scope files for environments, test identities and blocked actions.','Open on GitHub, '+CONFIG.starterKitOpens]
];
/* ---------- THE CROAK ---------- */
/* ---------- THE POND ---------- */
/* ---------- EVENTS ---------- */
const EVENTS = [
  ['Dec 16, 2026','Bug Hunt Live 1','LinkedIn Live, 30 minutes','Croaky and Anurag walk a volunteer\'s staging app live and show what TestAIx finds.'],
  ['Jan 20, 2027','Bug Hunt Live 2','LinkedIn Live, 30 minutes','Second hunt. Theme: billing and plan changes.'],
  ['Jan 28, 2027','Chicago QA breakfast','Aurora or Naperville, IL. 20 to 30 people','Free breakfast for QA folks in the western suburbs, with one 15-minute live Journey Check. Croaky stickers included.'],
  ['Feb 17, 2027','Bug Hunt Live 3','LinkedIn Live, 30 minutes','Third hunt, plus "What Croaky ate in 90 days".']
];
/* ---------- CASE STUDIES ---------- */
/* ---------- SIGNUP (replaces the old disclaimer-first flow) ---------- */
/* ---------- Croaky helper (on-site assistant, answers from QnA) ---------- */
const HELPER_EXTRA = [{q:'What is AppAIx? app builder web app internal tool', a:'AppAIx is our second product. You describe an app, an agent plans it with you, writes the code and hosts it with SSO, roles and two-person approval. It is open to SentrAIx customers first. New here? Ask for access on the contact page and pick AppAIx.'},
  {q:'What is Probe? exploratory testing edge cases break my app', a:'Probe is my favourite part of TestAIx. I try empty fields, odd dates, very long text, saving twice and cancelling halfway, then check whether the app still behaves. Every finding comes with steps and evidence. See /probe.'},
  {q:'How much does TestAIx cost? Price of the team plan, individual plan and enterprise', a:'Founding 100 pricing, until '+CONFIG.offerEnds+': Free is $0, Individual is $39 a month (was $99), Team is $99 a month (was $299) and Enterprise is custom. No per-seat fees on any plan. See /pricing.'},
  {q:'What free tools do you have? Journey check scorecard checklist field guide', a:'Four, all free: Journey Check, the Journey Risk Scorecard, the AI-code release checklist and my Field Guide to Bugs. See /resources.'},
  {q:'How do I get the newsletter or join Bug Hunt Live?', a:'The Croak is my weekly email (/the-croak). Bug Hunt Live is monthly on LinkedIn Live (/events).'}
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
   TEARDOWN LAYER: free tools, Flows cluster, compare hub,
   bug library, AI-builders page, agent helpers
   ===================================================================== */
const PRICES = { free:{apps:2, credits:500, price:0}, individual:{apps:3, credits:500, price:39, was:99}, team:{apps:10, credits:1000, price:99, was:299, extra:25} };
const money = n => '$' + Math.round(n).toLocaleString('en-US');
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
/* ---------- 2. QA cost calculator ---------- */
function testaixPlanFor(apps, runs) {
  const credits = runs * 10;
  if (apps <= PRICES.free.apps && credits <= PRICES.free.credits) return {name:'Free', monthly:0, note:'Fits the free plan.'};
  if (apps <= PRICES.individual.apps && credits <= PRICES.individual.credits) return {name:'Individual', monthly:PRICES.individual.price, note:'Founding 100 price.'};
  if (apps <= PRICES.team.apps) { const extra = Math.max(0, Math.ceil((credits - PRICES.team.credits)/1000)); return {name:'Team', monthly:PRICES.team.price + extra*PRICES.team.extra, note: extra?`Founding 100 price plus ${extra} block${extra>1?'s':''} of 1,000 extra credits at $25.`:'Founding 100 price.'}; }
  return {name:'Enterprise', monthly:null, note:'More than 10 apps. Enterprise is priced on your requirements.'};
}

/* ---------- 3. Critical flow mapper ---------- */
const APP_TYPES = {saas:'B2B SaaS', fintech:'Fintech or payments', ecom:'E-commerce', market:'Marketplace', health:'Healthcare portal', aibuilt:'AI-built MVP'};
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
/* ---------- 5. Release postmortem template ---------- */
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
/* ---------- Release Day bug library ---------- */
/* ---------- Apps built with AI ---------- */
/* ---------- "Summarize with AI" ---------- */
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
/* ---------- Probe: exploratory testing inside TestAIx ---------- */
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
const st2Builder = (x) => `<g class="st2-walker" data-w="b"><g transform="translate(${x} 396) scale(1.6)">${buddy(0, 0, 1, { walk: 1 }).replace(/^<g transform="translate\(0 0\) scale\(1\)">/, '<g>')}${st2Pencil()}${st2Badge('#3F3F3F', 'A')}</g></g>`;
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

/* =================================================================
   SentrAIx parent brand + AppAIx (second product)
   ================================================================= */
const APP = {
  signin:'https://appaix.sentraix.com',
  request:'appaix/start',
  founder:'contact?product=AppAIx&interest=Talk%20to%20the%20founder',
  checked:'December 18, 2026'
};
const axMark = (cls = '') => `<svg class="ax-mark axv-${cls}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="axg-${cls || 'm'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55555C"/><stop offset="1" stop-color="#26262B"/></linearGradient><linearGradient id="axs-${cls || 'm'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#B9B2FF"/></linearGradient></defs><rect width="48" height="48" rx="10.5" fill="url(#axg-${cls || 'm'})"/><path d="M3 10.5A7.5 7.5 0 0 1 10.5 3H37.5A7.5 7.5 0 0 1 45 10.5" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.2"/><path d="M24 8.5 37.6 39.5h-6.1L24 21.4 16.5 39.5h-6.1Z" fill="#fff"/><path class="ax-spark" d="M24 26.6c.55 3.2 1.45 4.1 4.65 4.65-3.2.55-4.1 1.45-4.65 4.65-.55-3.2-1.45-4.1-4.65-4.65 3.2-.55 4.1-1.45 4.65-4.65Z" fill="url(#axs-${cls || 'm'})"/></svg>`;
const axLogo = (cls = '') => `<span class="ax-logo axv-${cls}">${axMark(cls)}<span class="ax-word">App<b>AI</b>x</span></span>`;
const txLogo = () => `<span class="tx-logo"><span class="tx-mark" aria-hidden="true"><svg viewBox="0 0 128 128"><rect width="128" height="128" rx="26" fill="#3F3F3F"></rect><path d="M68.9844 17.8679C76.4066 11.1006 88.334 16.3666 88.334 26.4109V101.383C88.3339 111.245 76.7786 116.578 69.2734 110.18L30.0801 76.7683V76.7331L60.2451 100.393C67.7888 106.31 78.8415 101.001 78.9395 91.4148L79.5049 35.9782C79.5681 29.7695 72.3905 26.2742 67.542 30.153L61.7852 34.7595C59.2842 36.7602 55.5794 34.9797 55.5791 31.7771C55.5791 30.7028 56.0314 29.6776 56.8252 28.9538L68.9844 17.8679Z" fill="#fff"></path></svg></span><span class="ax-word">Test<b>AI</b>x</span></span>`;

/* AppAIx build animation: describe, plan, build, publish with approval */
/* Company home: build and check animation */
/* ---------------- AppAIx data ---------------- */
/* Fit check questionnaire */
const axBand = (title = 'What is the app your team keeps asking for?', text = 'AppAIx is open to existing SentrAIx customers first. New to SentrAIx? Talk to our sales team or book time with the founder.') => `<section class="section ax-band"><div class="wrap ax-band-in rv">
  <div>${axMark('band')}<h1>${title}</h1><p class="sec-a">${text}</p></div>
  <div class="actions"><a class="btn" href="/${APP.request}">Start building free</a>${go(APP.founder, 'Talk to the founder', 'btn outline')}<a class="tcta" href="${APP.signin}" target="_blank" rel="noopener">Already a customer? Sign in</a></div></div></section>`;

/* ---------- pricing with product tabs ---------- */
/* ---------- security: product controls for both ---------- */
const REG = {"tx": {"name": "TestAIx", "tag": "Tests every release", "home": "testaix", "product": [["testaix", "TestAIx overview", "Your testing buddy for every release", "browser"], ["testaix/product", "How TestAIx works", "Connect, explore, run, review", "journey"], ["probe", "Probe", "Tries to break your app before customers do", "bug", "New"], ["flows", "Flows", "Signup, billing, permissions, checkout", "map"], ["testaix/product?section=capabilities", "Integrations", "CI pipelines, CLI and evidence", "plug"], ["governed-autonomy", "Governed autonomy", "Boundaries and human sign-off", "decide"]], "solutions": [["solutions/b2b-saas", "SaaS, fintech and e-commerce", "The journeys customers pay through", "saas"], ["solutions/engineering", "Engineering and QA teams", "Ship weekly, keep testers on judgment", "code"], ["solutions/ai-builders", "Apps built with AI", "Check what AI wrote before users do", "rocket"]], "tools": [["qa-maturity", "QA Maturity Index", "8 levels, a score and a certificate", "flag"], ["release-readiness-score", "Release readiness score", "12 questions, a score out of 100", "chart"], ["qa-cost-calculator", "QA cost calculator", "Per-seat tools vs a QA hire vs TestAIx", "coin"], ["critical-flow-mapper", "Critical flow mapper", "The 10 flows to test first", "map"], ["test-case-writer", "Test case writer", "User story to test cases", "report"], ["release-postmortem-template", "Postmortem template", "Fill in, download for Word", "report"], ["scorecard", "Journey risk scorecard", "Three minutes, one risk score", "shield"], ["checklist", "Release checklist", "What proves AI-written code works", "evidence"], ["journey-check", "Journey Check", "Croaky walks your signup, free", "journey"]], "learn": [["qna", "TestAIx questions", "Testing, pricing, data and fit", "chat"], ["case-studies", "Customer stories", "Teams testing with TestAIx", "people"], ["bugs", "Release Day bug library", "Bugs that reach customers", "bug"], ["the-croak", "The Croak", "A weekly QA email from Croaky", "calendar"], ["events", "Bug Hunt Live", "Monthly, on LinkedIn Live", "play"]], "pricing": "pricing?product=testaix", "signin": "https://app.testaix.sentraix.com", "cta": ["start", "Start free"], "extra_keys": ["start", "field-guide", "testaix/solutions", "testaix/free-tools", "testaix/product"]}, "ax": {"name": "AppAIx", "tag": "Builds web apps", "home": "appaix", "product": [["appaix", "AppAIx overview", "Describe an app. Get a working, hosted web app.", "rocket", "New"], ["appaix/how-it-works", "How AppAIx works", "Describe, plan, build, publish", "journey"], ["appaix/enterprise", "Enterprise controls", "SSO, roles, approvals, audit log", "lock"]], "solutions": [["solutions/finance", "Fintech and finance", "Rates, invoices, contracts, budgets", "bank"], ["solutions/operations", "HR and operations", "Leave, events and a support inbox", "calendar"], ["solutions/it", "IT and platform owners", "Your storage, repository and database", "shield"]], "tools": [["appaix/tools/backlog-cost", "Backlog cost calculator", "What the app backlog costs you", "coin"], ["appaix/tools/app-spec-writer", "App spec writer", "One sentence to a one-page app spec", "report"], ["appaix/tools/it-approval-checklist", "IT approval checklist", "What IT checks before an app goes live", "shield"], ["appaix/tools/spreadsheet-risk-check", "Spreadsheet risk check", "Which spreadsheet should become an app first", "chart"], ["appaix/fit-check", "AppAIx fit check", "Five questions, an honest answer", "decide"]], "learn": [["appaix/faq", "AppAIx questions", "Access, pricing, data and control", "chat"]], "pricing": "pricing?product=appaix", "signin": "https://appaix.sentraix.com", "cta": ["appaix/start", "Start building free"], "extra_keys": ["appaix/solutions", "appaix/free-tools"]}, "shared": {"platform": [["azure", "Azure deployment", "Runs in our cloud or yours", "cloud"], ["security", "Security", "Controls for both products", "shield"], ["pricing", "Pricing", "Both products, no per-seat fees", "coin"]], "industries": [], "company": [["company", "About SentrAIx", "AI that does the work, people who decide", "eye"], ["partners", "Partners", "Marketplace and delivery", "people"], ["blogs", "Blog", "Notes from both product teams", "report"], ["croaky", "Meet Captain Croak", "Our bug-eating mascot", "bug"], ["contact", "Contact", "Sales, the founder, support", "headset"]]}};

/* ===== v11: site organisation by product ===== */
const pLogo = (p, cls='') => p === 'ax' ? axLogo(cls) : txLogo();
const pKeyOf = (href) => href.split('?')[0];
const PAGE_PRODUCT = (() => { const m = {}; ['tx','ax'].forEach(p => { const r = REG[p]; [...r.product, ...r.solutions, ...r.tools, ...r.learn].forEach(i => m[pKeyOf(i[0])] = p); r.extra_keys.forEach(k => m[k] = p); }); return m; })();
const productOf = (key) => PAGE_PRODUCT[key] || (key.startsWith('appaix') ? 'ax' : (key.startsWith('vs/') || key.startsWith('testaix') || key.startsWith('flows/')) ? 'tx' : null);
/* product sub-navigation bar */
/* hub pages */
/* site map by product, used on the home page and the 404 */
/* industries: what each product does */
/* AppAIx solutions: finance and IT */
/* ---------- AppAIx lead magnets ---------- */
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
/* contact form: no product choice (the call works out the fit); ?product= from a link is kept in a hidden field, ?interest= or ?plan= starts the message; sent by bindCaptures */
function form(params) {
  const f = $('#contact-form', main); if (!f) return;
  const p = params.get('product') || '';
  f.product.value = /appaix/i.test(p) ? 'AppAIx' : /testaix/i.test(p) ? 'TestAIx' : '';
  const interest = params.get('interest'), plan = params.get('plan');
  if (plan) f.message.value = `We're interested in the ${plan} plan. `;
  else if (interest && !/early access/i.test(interest)) f.message.value = `${interest}: `;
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

/* ---------- forms: contact, The Croak and Bug Hunt Live volunteers ----------
   Netlify Forms, like the contact form on sentraix.com: the build marks each form[data-capture] with
   data-netlify and the hidden fields, Netlify registers it at deploy, and a urlencoded POST to "/" with
   form-name delivers it. Each sign-up is in the site's Forms tab and can be emailed to the team. */
const DONE = {
  'the-croak': 'You\'re on the list for The Croak. Ribbit.',
  'bug-hunt-volunteer': 'Thanks. We\'ll email you the next date and the volunteer form.',
  'contact': 'Thanks. We\'ll reply within one business day.'
};
function bindCaptures(root) {
  $$('form[data-capture]', root).forEach(f => {
    if (f._bound) return; f._bound = true;
    f.addEventListener('submit', async e => {
      e.preventDefault(); const st = $('.cap-status', f); const em = f.email;
      if (!em.value || !em.checkValidity()) { st.textContent = 'Please enter a valid work email.'; em.focus(); return; }
      if (!f.checkValidity()) { st.textContent = 'Please fill in every field.'; f.reportValidity(); return; }
      const list = f.dataset.capture, btn = $('button[type=submit]', f); btn.disabled = true;
      const data = new FormData(f); data.set('form-name', list); data.set('page', location.pathname);
      try {
        const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() });
        if (!r.ok) throw new Error('send failed');
        emit('lead', { list }); st.textContent = DONE[list] || 'Thanks, you\'re on the list.'; f.reset();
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
    </div>`;
    out.hidden = false; $$('.rv', out).forEach(x => x.classList.add('seen')); emit('scorecard', { score, worst }); out.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
  });
}

/* ---------- checklist ticks (this browser only) ---------- */
function checklist() {
  const c = $('[data-checklist]', main); if (!c) return; let saved = {};
  try { saved = JSON.parse(localStorage.getItem('croaky-checklist') || '{}'); } catch {}
  $$('[data-ck]', c).forEach(b => { b.checked = !!saved[b.dataset.ck]; b.addEventListener('change', () => { saved[b.dataset.ck] = b.checked; try { localStorage.setItem('croaky-checklist', JSON.stringify(saved)); } catch {} }); });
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
      <div class="actions"><a class="btn outline" href="/start">Let Croaky run the flows</a></div></div>`;
    out.hidden = false; $$('.rv', out).forEach(x => x.classList.add('seen')); emit('readiness', { score });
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
      <div class="actions"><button type="button" class="btn outline compact" data-fm-copy>Copy as a checklist</button><a class="btn compact" href="/start">Start free</a></div><p class="small" data-fm-st aria-live="polite"></p></div>`;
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

/* ---------- exit intent on pricing ---------- */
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
      else say('I don\'t know that one yet, and I don\'t guess. Ask the humans: <a href="/contact">contact the team</a>.', 'bot'); }, 350);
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
      <div class="qa-row"><button class="btn outline" type="button" data-qa-tocert>Now certify your testers</button></div>`;
    $$('.rv', card).forEach(x => x.classList.add('seen')); emit('qa_maturity', {score: sc, level: lv + 1});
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



function pxTabs() {
  const tabs = $$('[data-px-tab]', main); if (!tabs.length) return;
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', String(x === b)));
    $$('[data-px]', main).forEach(p => p.hidden = p.dataset.px !== b.dataset.pxTab);
    reveal(); emit('pricing_tab_' + b.dataset.pxTab);
  }));
}

/* ---------- AppAIx fit check ---------- */
/* header CTA swaps on AppAIx pages */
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
  const hb = $('.site-header'); const bar = $('.pbar', main); if (hb && bar) bar.style.top = hb.offsetHeight + 'px';
}
// Wires up the page: everything a page shows is in its HTML; this adds the behaviour.
function route() {
  cleanup.forEach(f => f()); cleanup = [];
  const key = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '').replace(/^index$/, '');
  const params = new URLSearchParams(location.search);
  closeMenus(); items.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); mb.textContent = 'Menu';
  // The page's content is in its HTML (src/pages). A URL parameter can pick another version of it (<template data-variant>).
  const tpl = $$('template[data-variant]', main).find(t => [...new URLSearchParams(t.dataset.variant)].every(([k, v]) => params.get(k) === v));
  if (tpl) { const bar = $(':scope > .pbar', main); main.innerHTML = tpl.innerHTML; if (bar) main.prepend(bar); }
  else $$('template[data-variant]', main).forEach(t => t.remove());
  const journey = params.get('journey'), startLead = $('.start-grid .sec-a', main);
  if (journey && startLead) startLead.append(` We'll start you on your ${SC_AREAS[journey]?.toLowerCase() || journey} journey.`);
  $$('.nav-items a, .foot a').forEach(a => a.getAttribute('href') === '/' + key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  productBar(key); reveal(); boil(); heroRun(); tabs2(); carousel(); workspace(); toggle(); calc(); faq(); form(params); consent(); bindCaptures(main); founding(); checklist(); readiness(); qaGame(params); costCalc(); flowMapper(); testWriter(); postmortem(); pxTabs(); stages2(); emit('page_view');
  if (/appaix/i.test(params.get('product') || '')) $('[data-px-tab="ax"]', main)?.click();
  const sec = params.get('section'); if (sec && /^[a-z0-9-]+$/i.test(sec)) requestAnimationFrame(() => $('#' + sec, main)?.scrollIntoView({ block: 'start' }));
}

const header = $('.site-header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 6), { passive: true });
$('#year').textContent = new Date().getFullYear();
if (location.hash.startsWith('#/')) location.replace('/' + location.hash.slice(2));
route();
})();