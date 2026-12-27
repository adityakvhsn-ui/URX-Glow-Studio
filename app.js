(() => {
  'use strict';
  const VID=0x36B0, PID_USB=0x3130, PID_24G=0x3002, RAW_PAGE=0xFF60, RAW_USAGE=0x61, COUNT=82;
  const nativeNames=['None','Solid colour','Alphas/modifiers','Vertical gradient','Horizontal gradient','Breathing','Saturation band','Brightness band','Pinwheel saturation','Pinwheel brightness','Spiral saturation','Spiral brightness','Colour cycle','Cycle left to right','Cycle up and down','Cycle out/in','Dual cycle out/in','Rainbow chevron','Rainbow pinwheel','Rainbow spiral','Dual beacon','Rainbow beacon','Rainbow pinwheels','Flower blooming','Raindrops','Jellybean raindrops','Hue breathing','Hue pendulum','Hue wave','Pixel flow','Digital rain','Reactive simple','Reactive','Reactive wide','Reactive multiwide','Reactive cross','Reactive multicross','Reactive nexus','Reactive multinexus','Splash','Multisplash','Solid splash','Solid multisplash','Starlight','Dual-hue starlight','Dual-saturation starlight','Riverflow','PaletteFX · Gradient','PaletteFX · Flow','PaletteFX · Ripple','PaletteFX · Sparkle','PaletteFX · Vortex','PaletteFX · Reactive'];
  const nativeIds=nativeNames.map((_,i)=>i===46?47:i===47?48:i===48?49:i===49?50:i===50?51:i===51?52:i);
  // Keep separate library entries for the two existing PaletteFX aliases of slot 52.
  nativeIds[52]=153;
  const firmwareId=id=>id===153?52:id;
  const nativeDesc=['Turn all LEDs off','One consistent colour','Different colour for modifier keys','Colour fades from top to bottom','Colour fades from left to right','Whole keyboard gently pulses','A moving band changes saturation','A moving band changes brightness','Three rotating blades change saturation','Three rotating blades change brightness','A spiral changes saturation','A spiral changes brightness','Whole keyboard cycles through the spectrum','Rainbow moves horizontally','Rainbow moves vertically','Colour waves move inward','Two colour waves meet at centre','A chevron rainbow sweeps across the board','Rainbow rotates around the keyboard centre','Rainbow spirals around the centre','Two rotating colour beacons','A narrow rainbow rotates around the centre','Two rainbow pinwheels rotate','Two colour waves bloom outwards','Individual keys flash in the chosen hue','Random keys flash in varied colours','A breathing pulse slowly shifts hue','A hue wave swings from side to side','A hue wave travels across the board','Random-colour pulses flow through the key field','Falling columns of light','The pressed key flashes in the chosen colour','The pressed key briefly changes hue','A circular glow spreads from the pressed key','Several keypresses create circular waves','The pressed key lights its row and column','Multiple row and column reactions','A cross-shaped pulse travels from the key','Several cross-shaped pulses spread at once','A full-spectrum wave expands from a pressed key','Multiple full-spectrum waves expand','A single-colour wave expands from a pressed key','Multiple single-colour waves expand','Random keys sparkle in the selected colour','Sparks shift slightly around the selected hue','Sparks vary in saturation','A flowing wave of brightness crosses the board','Soft palette gradients drift','Colours move across the keys','Soft rings expand from keypresses','Fine points sparkle across the board','A slow spiral pulls colour inward','The pressed key glows with the palette'];
  const nativeEffects=nativeNames.map((name,i)=>[name,nativeIds[i],nativeDesc[i]||'Firmware lighting effect','Native','native',name.toLowerCase().replace(/[^a-z0-9]+/g,'-')]);
  const studioRows=[
    ['Dual Breathing','Two complementary colours breathe out of phase','Motion','breathe'],['Colour Wipe','A colour band wipes across and resets','Motion','wipe'],['Spectrum Breath','The spectrum shifts with a soft breathing pulse','Motion','breathe'],['Candlelight','A warm candle flickers gently','Nature','candle'],['Pixel Snow','Tiny cool-white pixels drift and shimmer','Nature','snow'],['Snowfall','Soft flakes fall at varied speeds','Nature','snow'],['Frost','Icy highlights spread and recede','Nature','frost'],['Heatwave','Warm distortion bands shimmer upward','Nature','heat'],['Spectrum Bounce','A rainbow pulse bounces between the edges','Motion','bounce'],['Pendulum','A glowing point swings side to side','Motion','pendulum'],['Spiral Rainbow','A dense rainbow spiral rotates across the keys','Motion','spiral'],['Reactive Afterglow','Pressed keys leave a long, soft afterglow','Reactive','afterglow'],['Tap Spark','Each keypress creates a sharp sparkle','Reactive','spark'],['Rainbow Ripple','A rainbow ripple expands from each keypress','Reactive','ripple'],['Reactive Edge','A keypress lights the nearest keyboard edges','Reactive','edge'],['Reactive Row','A keypress illuminates its whole row','Reactive','row'],['Reactive Column','A keypress illuminates its column','Reactive','column'],['Reactive Neighbours','Nearby keys glow around each press','Reactive','neighbours'],['Reactive Burst','A burst of light radiates from each pressed key','Reactive','burst'],['Reactive Dots','Small dots travel outwards from each press','Reactive','dots'],['Reactive Fade','Pressed keys fade through the selected palette','Reactive','fade'],['Reactive Echo','Each press sends several fading echoes','Reactive','echo'],['Reactive Glow','A soft halo follows recently pressed keys','Reactive','glow'],['Reactive Spectrum','Pressed keys trigger a full-spectrum flash','Reactive','spectrum'],
    ['Sparkle Burst','Short clusters of bright sparkles appear and fade','Party','sparkle'],['Confetti','Colourful confetti lights pop across the keys','Party','confetti'],['Fireworks','Colourful bursts expand and fade','Party','fireworks'],['Scanner','A focused light bar scans from side to side','Motion','scanner'],['Dual Scanner','Two light bars sweep in opposite directions','Motion','scanner2'],['Heartbeat','A double-beat pulse with a soft resting glow','Motion','heartbeat'],['Pulse Rings','Concentric rings pulse outward from the centre','Motion','rings'],['Sonar','A sonar ring sweeps through a deep-water palette','Motion','sonar'],['Radar','A rotating beam with a bright leading edge','Motion','radar'],['Orbit','Small points orbit around the keyboard centre','Motion','orbit'],['Orbit Dots','Two orbital dots circle in opposite directions','Motion','orbit2'],['Helix','Two intertwining colour strands travel vertically','Motion','helix'],['DNA Twist','A double helix twists across the keyboard','Motion','dna'],['Tide','A calm tidal gradient rolls up and down','Nature','tide'],['Ocean Current','Layered currents flow like underwater ribbons','Nature','current'],['Waterfall','Vertical streams cascade down the layout','Nature','waterfall'],['Ripple Field','Overlapping water ripples pass across the keys','Motion','ripplefield'],['Checkerboard','A shifting checkerboard of alternating colours','Geometric','checker'],['Moving Stripes','Diagonal bands travel across the keyboard','Geometric','stripes'],['Diagonal Rainbow','A full-spectrum diagonal colour sweep','Geometric','diagonal'],['Matrix Sweep','Columns illuminate in a coordinated sequence','Geometric','matrix'],['Gradient Pulse','A multi-colour gradient gently expands and contracts','Motion','gradientpulse'],['Colour Bars','Bold vertical bars move at different speeds','Geometric','bars'],['Equalizer','Audio-style bars bounce rhythmically','Music','equalizer'],['Wave Interference','Intersecting waves create moving interference patterns','Geometric','interference'],['Moiré','Fine overlapping wave bands create a moiré pattern','Geometric','moire'],['Kaleidoscope','Symmetric colour segments rotate and fold','Geometric','kaleidoscope'],['Vortex','A spiralling vortex pulls colour toward its centre','Motion','vortex'],['Light Tunnel','Nested rings create a travelling tunnel illusion','Motion','tunnel'],['Light Chase','A chain of bright pixels chases around the keys','Party','chase'],['Theatre Chase','Alternating groups of keys chase in sequence','Party','theatre'],['Comet Trails','Several short comet trails cross the board','Motion','comet'],['Aurora Curtain','Soft northern-light ribbons drift across the keys','Nature','aurora'],['Comet','A bright comet travels with a fading tail','Motion','comet1'],['Twin Comets','Two comets sweep in opposite directions','Motion','comet2'],['Meteor Shower','Random meteors streak across the keys','Nature','meteor'],['Fire','Warm flame flickers upward from the bottom row','Nature','fire'],['Embers','Glowing embers rise and fade','Nature','embers'],['Lava Lamp','Slow liquid blobs drift and merge','Nature','lava'],['Plasma','Layered plasma waves flow through the layout','Motion','plasma'],['Nebula','Cloud-like colour fields bloom and drift','Nature','nebula'],['Galaxy','A rotating galactic spiral with a luminous core','Nature','galaxy'],['Starfield','A field of stars twinkles at different depths','Nature','stars'],['Twinkle','Gentle independent highlights sparkle across the board','Nature','twinkle']
  ];
  // Preserve legacy profile IDs, but route their reactive labels through the key-driven engine.
  const studioEffects=studioRows.map(([n,d,c,style],i)=>{
    if(c==='Reactive'){
      const slot=KeyLight.legacy.indexOf(style);
      if(slot<0)throw Error('Missing key response for '+n);
      style='key-'+(24+slot);
    }
    return [n,200+i,d,c,'studio',style];
  });
  const keyEffects=KeyLight.catalog.map(([name,info],i)=>[name,4000+i,info,'Reactive','studio','key-'+i]);
  const collection=CorePatterns.catalog.map(([name,group],i)=>[
    name,i<CorePatterns.expansionStart?1000+i:2000+i-CorePatterns.expansionStart,CorePatterns.description(i)||(group==='Signal'?'Signal-style collection':'F75 collection · '+group),group,'studio','core-'+i
  ]);
  const prismEffects=Prism.catalog.map(({name,info},i)=>[name,3000+i,info,'Prism','studio','prism-'+i]);
  const effects=[...prismEffects,...keyEffects,...collection,...nativeEffects,...studioEffects];
  const palettes=[
    ["Aurora",["#00ffaf","#00dbff","#1664ff","#861aff","#ff4de0"],"Mint, teal, sky and violet"],
    ["Arctic Ice",["#9dffff","#00dbff","#1268ff","#869fff","#ffffff"],"Glacier blue and crisp white"],
    ["Sakura",["#ffd7ed","#ff7cc7","#ff2196","#ff4870","#ffa7bf"],"Cherry blossom and hot pink"],
    ["Sunset",["#ffdf36","#ff7924","#ff164b","#ef00cb","#5913ff"],"Peach, coral, magenta and dusk"],
    ["Deep Ocean",["#00ffc3","#00dfff","#007aff","#122cff","#140081"],"Lagoon, cyan and midnight blue"],
    ["Ember",["#fff684","#ffbc00","#ff782e","#ff1400","#bf2055"],"Sparks, orange and ruby"],
    ["Cyberpunk",["#00fff5","#00a6ff","#6414ff","#e000ff","#ff0062"],"Electric cyan and neon fuchsia"],
    ["Lavender Dream",["#f1ccff","#b672ff","#697fff","#f57eff","#ffd4ec"],"Soft violet, periwinkle and rose"],
    ["Enchanted Forest",["#c8ff34","#51ff14","#00f270","#00afa1","#9dffe0"],"Jade, emerald and moonlit mint"],
    ["Royal Amethyst",["#ecbfff","#c22aff","#8000ff","#5400f0","#ffd700"],"Regal purple with champagne accents"],
    ["Cotton Candy",["#5ceaff","#a57aff","#ff69b4","#ff168d","#a2ffff"],"Baby blue, pink and pastel violet"],
    ["Toxic Neon",["#eeff00","#7bff00","#00ff5e","#00e7ca","#b300ff"],"Acid lime, green and ultraviolet"],
    ["Champagne Gold",["#fff7bb","#ffff00","#ffdb48","#ff9e00","#ffe865"],"Lemon yellow, bright gold and champagne"],
    ["Dracula",["#ff348e","#ce34ff","#6537ff","#00ff8d","#ffff36"],"Rose, indigo, mint and yellow"],
    ["Nord",["#74ffee","#13caff","#4388ff","#455ade","#e8f4ff"],"Polar teal, cobalt and ice"],
    ["Moonlight",["#343655","#7881bc","#b8d6ff","#ffffff","#97a5df"],"Silver, white and graphite"],
    ["Redline",["#ffded1","#ff795b","#ff1709","#ff2946","#b60049"],"Crimson, ruby and warm white"],
    ["Citrus Pop",["#ffff38","#b6ff00","#35ff18","#ffbc00","#ff4a29"],"Lemon, lime and tangerine"],
    ["Custom colour",["#e6a995","#e6a995","#e6a995","#e6a995","#e6a995"],"Pick a single colour"]
  ];
  const keys=['Esc','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12','Del','`','1','2','3','4','5','6','7','8','9','0','-','=','⌫','Tab','Q','W','E','R','T','Y','U','I','O','P','[',']','\\','Pg↑','Caps','A','S','D','F','G','H','J','K','L',';',"'",'Enter','Pg↓','Shift','Z','X','C','V','B','N','M',',','.','/','Shift','↑','End','Ctrl','Win','Alt','Space','Alt','Fn','Ctrl','←','↓','→','◉'];
  const ledCoords=[[0,10],[17,10],[32,10],[47,10],[62,10],[79,10],[94,10],[109,10],[124,10],[141,10],[156,10],[171,10],[186,10],[206,10],[0,20],[15,20],[30,20],[45,20],[60,20],[75,20],[90,20],[105,20],[120,20],[135,20],[150,20],[165,20],[180,20],[200,20],[224,20],[4,30],[20,30],[35,30],[50,30],[65,30],[80,30],[95,30],[110,30],[125,30],[140,30],[155,30],[170,30],[185,30],[204,30],[224,30],[6,40],[24,40],[39,40],[54,40],[69,40],[84,40],[99,40],[114,40],[129,40],[144,40],[159,40],[174,40],[199,40],[224,40],[8,50],[28,50],[43,50],[58,50],[73,50],[88,50],[103,50],[118,50],[133,50],[148,50],[163,50],[183,50],[203,50],[224,50],[0,60],[20,60],[40,60],[90,60],[145,60],[165,60],[188,60],[203,60],[224,60],[224,10]];
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const state={receiver:null,testing:false,device:null,connected:false,transport:'usb',selectedEffect:3000,selectedPalette:19,customColour:'#e6a995',brightness:255,studioBrightness:255,boost:true,speed:112,hueSat:Array.from({length:COUNT},()=>[0,0]),keyBrightness:Array(COUNT).fill(153),selectedKey:0,filter:'All',query:'',streamTimer:0,streamTask:null,streamEpoch:0,screenStream:null,screenTimer:0,screenBusy:false,screenSourceId:'',screenSmoothing:68,screenMode:'map',screenColors:null,screenSmoothed:null,screenPreviousEffect:null,effectSwitch:0,effectQueue:Promise.resolve(),wirelessMusicReady:false,musicRhythm:'gradient',musicAmplitude:50,musicBackground:'white',musicBackgroundBrightness:100,preMusicEffect:null,micStream:null,audioContext:null,analyser:null,audioBins:null,pressed:new Map()};
  const LS='urx-glow-studio-v1';
  const saved=(()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch{return {}}})();

  const effectsEl=$('#effects'),palettesEl=$('#palettes');
  const toHex=(h,s,v=255)=>{h=h/255*360;s/=255;v/=255;let c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c,r=0,g=0,b=0;if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];return '#'+[r,g,b].map(n=>Math.round((n+m)*255).toString(16).padStart(2,'0')).join('')};
  const toHs=hex=>{let r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255,max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,h=0;if(d){if(max===r)h=((g-b)/d)%6;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return [Math.round(h/360*255),max?Math.round(d/max*255):0]};
  function showToast(msg,error=false){let old=$('.toast');if(old)old.remove();let t=document.createElement('div');t.className='toast'+(error?' error':'');t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),3600)}
  const groups=['All','Prism','New 300','Native','Motion','Reactive','Nature','Geometric','Party','Music','F75','Signal','Original','Ambient','Organic','Cinematic','Rhythm'];
  const sortedEffects=[...prismEffects,...keyEffects,...nativeEffects,...studioEffects,...collection];
  const cards=new Map();
  const filters=$('#effect-filters');
  for(const name of groups){
    const button=document.createElement('button');
    button.className='filter-chip';button.dataset.filter=name;button.textContent=name;
    button.onclick=()=>{state.filter=name;renderEffects()};
    filters.append(button);
  }
  function matchesGroup(e){
    switch(state.filter){
      case 'All':return true;
      case 'New 300':return e[1]>=2000&&e[1]<3000;
      case 'F75':return e[1]>=1000&&e[1]<1200;
      case 'Original':return e[4]==='studio'&&e[1]<1000;
      default:return e[3]===state.filter;
    }
  }
  function motionCard(e){
    const button=document.createElement('button');
    button.className='effect-card';
    button.dataset.effect=e[1];
    button.innerHTML='<span class="effect-art" aria-hidden="true">'+ '<i></i>'.repeat(5)+'</span><b></b><small></small><em></em>';
    button.querySelector('b').textContent=e[0];
    button.querySelector('small').textContent=e[1]>=2000&&e[1]<4000?e[2]+' · '+e[3]:e[2];
    button.querySelector('em').textContent=e[4]==='native'?'On-keyboard effect':e[1]>=4000?'Keypress · Live USB':e[5].startsWith('key-')?'Original · Keypress':'Live USB stream';
    button.onclick=()=>selectEffect(e[1]);
    return button;
  }
  let lastList,selectedCard;
  function renderEffects(){
    describe();
    const active=activeEffect();
    $('#current-motion').textContent=active?.[0]||'Per-key lighting';
    $('#effect-kind').textContent=active?.[4]==='studio'?'LIVE USB':'ON KEYBOARD';
    const key=state.filter+'|'+state.query;
    if(key!==lastList){
      lastList=key;
      for(const button of filters.children)button.classList.toggle('selected',button.dataset.filter===state.filter);
      const list=sortedEffects.filter(e=>matchesGroup(e)&&(!state.query||[e[0],e[2],e[3]].join(' ').toLowerCase().includes(state.query)));
      for(const e of list)if(!cards.has(e))cards.set(e,motionCard(e));
      effectsEl.replaceChildren(...list.map(e=>cards.get(e)));
      if(!list.length)effectsEl.textContent='No effects match. Try All or clear your search.';
      $('#effect-count').textContent=list.length+' effects';
      effectsEl.scrollTop=0;
    }
    selectedCard?.classList.remove('selected');
    selectedCard=cards.get(active);
    selectedCard?.classList.add('selected');
  }
  for(const b of $$('[data-jump]'))b.onclick=()=>{
    const section=$(b.dataset.jump);
    (section.hidden?$('.stage'):section).scrollIntoView({block:'start'});
  };
  function rgbHex(rgb){return '#'+rgb.map(x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,'0')).join('')}
  // Target colours stay in the editor. Calibrate once at the output boundary.
  const references = [
    ['#ff0000','#ff0000'], ['#ff8000','#ff3500'], ['#ffff00','#ff5700'],
    ['#00ff00','#00ff00'], ['#00ffff','#00ffff'], ['#0000ff','#0000ff'],
    ['#8000ff','#aa00ff'], ['#ff00ff','#ff0059'], ['#ff69b4','#ff0056'],
    ['#ffffff','#ff5a89']
  ];
  palettes.push(['Core75 calibrated',references.map(pair=>pair[0]),'Your ten reference colours']);
  const channels = hex => hex.slice(1).match(/../g).map(x=>parseInt(x,16));
  const mixRgb = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*t);
  // Keep measured values available. A named reference can be adjusted without changing other primaries.
  const names=['Red','Orange','Yellow','Green','Cyan','Blue','Purple','Magenta','Pink','White','Gold'];
  references.push(['#ffd700','#ff4c00']);
  const original=references.map(pair=>pair[1]);
  const tuned=[...original];
  tuned[8]='#ff095c';tuned[9]='#ff6596';tuned[10]='#ff5100';
  const outputKey='core75-led-references-v1';
  let white,pink,ring;
  const [pinkHue,pinkSat]=toHs(references[8][0]);
  const magentaHue=toHs(references[7][0])[0];
  function rebuildMap(){
    white=channels(references[9][1]);pink=channels(references[8][1]);
    ring=[0,1,10,2,3,4,5,6,7].map(i=>[toHs(references[i][0])[0],channels(references[i][1])]);
    ring.push([255,ring[0][1]]);
  }
  let stored=[];
  try{stored=JSON.parse(localStorage.getItem(outputKey)||'[]');if(Array.isArray(stored))stored.updated121=localStorage.getItem('core75-updated-stops-121')}catch{}
  // Retire the previous preset values, preserving individually tuned outputs.
  if(Array.isArray(stored)&&!stored.updated121){
    for(const [i,old] of [[6,'#c200ff'],[8,'#ff226b'],[10,'#ff4608']]){
      if(stored[i]===old)stored[i]=tuned[i];
    }
    try{
      localStorage.setItem(outputKey,JSON.stringify(stored));
      localStorage.setItem('core75-updated-stops-121','1');
    }catch{}
  }
  // Upgrade earlier defaults once. Preserve manual tweaks and subsequent Original selections.
  try{
    if(Array.isArray(stored)&&!localStorage.getItem('core75-bright-130')){
      for(const i of [8,9])if(stored[i]===original[i])stored[i]=tuned[i];
      localStorage.setItem(outputKey,JSON.stringify(stored));
      localStorage.setItem('core75-bright-130','1');
    }
  }catch{}
  references.forEach((pair,i)=>pair[1]=/^#[a-f0-9]{6}$/i.test(stored?.[i])?stored[i]:tuned[i]);
  rebuildMap();
  const anchor=$('#anchor');
  names.forEach((name,i)=>anchor.add(new Option(name,i)));
  anchor.value='6';
  function showAnchor(){
    const hex=references[+anchor.value][1];
    $('#output-color').value=hex;$('#led-hex').textContent=hex.toUpperCase();
  }
  function changeOutput(hex){
    references[+anchor.value][1]=hex;
    rebuildMap();showAnchor();
    try{localStorage.setItem(outputKey,JSON.stringify(references.map(p=>p[1])))}catch{showToast('Unable to save colour settings.',true)}
  }
  anchor.onchange=showAnchor;showAnchor();
  $('#output-color').oninput=e=>changeOutput(e.target.value);
  $('#restore').onclick=()=>changeOutput(original[+anchor.value]);
  $('#tuned').onclick=()=>changeOutput(tuned[+anchor.value]);
  async function solid(hex){
    if(state.selectedEffect!==1001)await selectEffect(1001);
    state.customColour=hex;
    palettes[18][1]=Array(5).fill(hex);
    state.filter='All';state.query='';$('#effect-search').value='';
    mix=settings();refreshLayout(layout);
    await selectPalette(18);
    renderEffects();
  }
  $('#sample').onclick=()=>solid(references[+anchor.value][0]);
  $('#base-hex').onchange=e=>{
    if(/^#?[0-9a-f]{6}$/i.test(e.target.value.trim()))solid('#'+e.target.value.trim().slice(-6));
    else{updatePaletteLabel();showToast('Enter a six-digit hex colour.',true)}
  };
  for(const i of [6,4,1,5,10,8,9]){
    const b=document.createElement('button');
    b.title=names[i];b.setAttribute('aria-label',names[i]);b.style.background=references[i][0];
    b.onclick=()=>{anchor.value=String(i);showAnchor();solid(references[i][0])};
    $('.quick').append(b);
  }





  function toDeviceColour(hex){


    const rgb=channels(hex), value=Math.max(...rgb)/255;
    const [h,s]=toHs(hex);
    const end=ring.findIndex(([hue])=>hue>=Math.max(1,h));
    const [a,left]=ring[end-1];
    const [b,right]=ring[end];
    const vivid=mixRgb(left,right,(h-a)/(b-a));
    // Pink is inside the magenta-red sector. Blend to it at its measured saturation.
    const weight=Math.max(0,Math.min((h-magentaHue)/(pinkHue-magentaHue),(255-h)/(255-pinkHue)));
    const middle=mixRgb(mixRgb(white,vivid,pinkSat/255),pink,weight);
    const output=s<=pinkSat?mixRgb(white,middle,s/pinkSat):mixRgb(middle,vivid,(s-pinkSat)/(255-pinkSat));
    return rgbHex(output.map(x=>x*value));
  }

  // HID rounds the hue. Prefer known references, then refine a nearby match on readback.
  function fromDeviceColour(hex){

    const target=channels(hex);
    let best=hex,error=Infinity;
    function check(candidate){
      const data=channels(toHex(...toHs(toDeviceColour(candidate))));
      const diff=data.reduce((sum,v,i)=>sum+(v-target[i])**2,0);
      if(diff<error){error=diff;best=candidate}
    }
    for(const [candidate] of references){check(candidate);if(!error)return best}
    check(hex);
    for(let step=32;step>=1 && error;step/=2){
      const [h,s]=toHs(best);
      const radius=step===32?128:step*2;
      for(let i=-radius;i<=radius;i+=step)
        for(let j=-radius;j<=radius;j+=step)
          check(toHex((h+i+255)%255,Math.max(0,Math.min(255,s+j))));
    }
    return best;
  }
  palettes.push(["Crimson light",["#ff4190","#fe001a","#ff421f","#ff8360","#ffe0cf"],"Red light with a warm white centre"]);
  const firstNew=palettes.length;
  palettes.push(
    ["Afterglow",["#ffaf45","#ff512f","#ff006a","#d500ff","#6500ff"],"Amber to electric violet"],
    ["Laser Lagoon",["#002fff","#009dff","#00ffed","#00ff81","#bdff00"],"Blue through jade to lime"],
    ["Cherry Voltage",["#ff0021","#ff2b72","#ff74cb","#9810ff","#3022ff"],"Cherry, fuchsia and indigo"],
    ["Solar Flare",["#fffac2","#ffff00","#ffb82b","#ff3b00","#ff1f70"],"White heat to scarlet"],
    ["Ultraviolet",["#2900cf","#7000ff","#bb00ff","#f92aff","#ffacff"],"Indigo and orchid"],
    ["Miami Ice",["#00ffd4","#00aaff","#5640ff","#ff008c","#ff8547"],"Pool blue and bright coral"],
    ["Dragon Fruit",["#90ff00","#00ff6a","#fff8bf","#ff56a3","#fc0040"],"Lime rind and pink flesh"],
    ["Blue Hour",["#16009d","#273aff","#0089ff","#00edff","#c0ffff"],"Cobalt through sky blue"],
    ["Mango Sorbet",["#ff4200","#ff9530","#ffd900","#ffff88","#ff9edd"],"Mango, lemon and guava"],
    ["Cosmic Dust",["#4132ff","#00eaff","#f4fcff","#dc39ff","#6e00fc"],"A white star between cyan and violet"],
    ["Reef Break",["#00c4ff","#00ffb2","#afff43","#ffa52b","#ff4343"],"Aqua, chartreuse and coral"],
    ["Inferno",["#bc1854","#ff0012","#ff671d","#ffba00","#ffff40"],"Ruby and golden flame"],
    ["Orchid Mist",["#7d00ff","#f700ff","#ffa3cf","#fff0ca","#4affee"],"Orchid, blush and mint"],
    ["Hyperdrive",["#ff004d","#ffbe00","#41ff00","#00efff","#5900ff"],"High contrast spectrum"],
    ["Electric Mint",["#0068ff","#00baff","#00ffbb","#66ff44","#edff71"],"Cool blue into fresh green"],
    ["Velvet Night",["#3000ad","#6c00ff","#d300fc","#ff0061","#ff371e"],"Deep violet to vermilion"],
    ["Peach Soda",["#ff175f","#ff6345","#ffbc54","#fff398","#ff9edd"],"Raspberry, peach and cream"],
    ["Polar Lights",["#00ff54","#00ffef","#006aff","#7700ff","#fe00b3"],"Emerald, glacial blue and pink"],
    ["Honeydew",["#00a883","#00ff71","#a0ff00","#ffff1a","#ffb000"],"Jade, melon and golden amber"],
    ["Lava Lamp",["#ff2600","#ff0096","#7b00ff","#003aff","#00ffd9"],"Red, magenta and deep blue"]
  );
  const firstUser = palettes.length;
  // 1.6 stored user sets immediately after Crimson light. Only translate
  // indices from that schema, keeping embedded palette copies intact.
  if(!saved.paletteVersion){
    const migrate=i=>Number.isInteger(i)&&i>=firstNew?i+firstUser-firstNew:i;
    saved.selectedPalette=migrate(saved.selectedPalette);
    for(const entry of Object.values(saved.mixes||{})){
      if(!entry||typeof entry!=='object')continue;
      if(entry.palette<firstNew&&entry.palette!==18&&!entry.mix?.colors)delete entry.stops;
      entry.palette=migrate(entry.palette);
    }
    if(Array.isArray(saved.profiles))for(const p of saved.profiles)if(p)p.selectedPalette=migrate(p.selectedPalette);
  }
  function validSet(p){
    return Array.isArray(p) && typeof p[0]==='string' && p[0].trim().length>0 &&
      p[0].length<=32 && Array.isArray(p[1]) && p[1].length===5 &&
      p[1].every(c=>typeof c==='string' && /^#[a-f0-9]{6}$/i.test(c));
  }
  function restoreSet(p){
    if(!validSet(p))return 19;
    const match=palettes.findIndex(([name,c],i)=>i>=firstUser && name===p[0] && c.join()===p[1].join());
    if(match>=0)return match;
    return palettes.push([p[0],[...p[1]],'Personal palette'])-1;
  }
  if(Array.isArray(saved.userSets))saved.userSets.forEach(restoreSet);
  const paletteIndex=i=>Number.isInteger(i)&&palettes[i]?i:19;
  const editor=$('#palette-editor'), titleField=$('#set-name');
  const fields=Array.from({length:5},(_,i)=>{
    const label=document.createElement('label');
    const picker=document.createElement('input'), hex=document.createElement('input');
    picker.type='color';hex.maxLength=7;hex.spellcheck=false;
    picker.setAttribute('aria-label','Colour '+(i+1));hex.setAttribute('aria-label','HEX '+(i+1));
    picker.oninput=()=>{hex.value=picker.value.toUpperCase();previewSet()};
    hex.oninput=()=>{if(/^#?[a-f0-9]{6}$/i.test(hex.value))picker.value='#'+hex.value.slice(-6);previewSet()};
    label.append(picker,hex);$('#set-fields').append(label);
    return {picker,hex};
  });
  function previewSet(){
    $('#set-strip').style.background='linear-gradient(90deg,'+fields.map(f=>f.picker.value).join(',')+')';
  }
  let editing=-1;
  function fillEditor(i){
    editing=i>=firstUser?i:-1;
    const [name,colours]=palettes[i]||palettes[state.selectedPalette];
    titleField.value=editing<0?'':name;
    fields.forEach(({picker,hex},k)=>{picker.value=hex.value=colours[k%colours.length].toUpperCase()});
    $('#remove-set').hidden=editing<0;
    $('#store-set').textContent=editing<0?'Save palette':'Update palette';
    previewSet();
  }
  $('#new-set').onclick=()=>{editing=-1;titleField.value='';$('#remove-set').hidden=true;$('#store-set').textContent='Save palette';titleField.focus()};
  $('#store-set').onclick=()=>{
    const name=titleField.value.trim();
    const colors=fields.map(f=>'#'+f.hex.value.trim().replace(/^#/,'').toUpperCase());
    if(!validSet([name,colors]))return showToast('Enter a name and five six-digit HEX colours.',true);
    if(palettes.some(([n],i)=>i!==editing&&n.toLowerCase()===name.toLowerCase()))
      return showToast('Choose another palette name.',true);
    const i=editing<0?palettes.length:editing;
    palettes[i]=[name,colors,'Personal palette'];
    $('#palette-search').value='';
    $('[data-set="mine"]').click();
    selectPalette(i);
  };
  $('#remove-set').onclick=()=>{
    if(editing<firstUser || !confirm('Remove this palette? Saved profiles retain their colours.'))return;
    palettes.splice(editing,1);
    for(const item of Object.values(bank)){
      if(item?.palette===editing)item.palette=19;
      else if(item?.palette>editing)item.palette--;
    }
    for(const profile of saved.profiles||[]){
      if(profile?.selectedPalette===editing)profile.selectedPalette=19;
      else if(profile?.selectedPalette>editing)profile.selectedPalette--;
    }
    selectPalette(19);
  };
  // Keep the key preview on screen while browsing either collection.
  for(let i=0;i<23;i++){
    const strand=document.createElementNS('http://www.w3.org/2000/svg','path');
    strand.setAttribute('d',`M0 ${76-i*1.8} C165 ${103-i*5.3} 162 ${-72+i*8.6} 308 ${51+i*.65} S455 ${64-i*4} 520 40`);
    strand.setAttribute('opacity',String(.65-i*.022));
    $('.light-trails g').append(strand);
  }
  function showLibrary(colours){
    $('#motion-library').hidden=colours;
    $('#palette-library').hidden=!colours;
    $('#effects-tab').setAttribute('aria-pressed',String(!colours));
    $('#palettes-tab').setAttribute('aria-pressed',String(colours));
  }
  $('#effects-tab').onclick=()=>showLibrary(false);
  $('#palettes-tab').onclick=()=>showLibrary(true);
  $('#open-colours').onclick=$('#palette-jump').onclick=()=>{
    showLibrary(true);
    const section=$('.effects-panel');
    const desk=$('.live-desk');
    const header=getComputedStyle(desk).position==='sticky'?desk.offsetHeight+14:12;
    const top=section.getBoundingClientRect().top;
    if(top>innerHeight-290||top<header)window.scrollBy({top:top-header,behavior:'instant'});
    $('#palettes-tab').focus({preventScroll:true});
  };
  let paletteFilter='all';
  function filterPalettes(){
    const q=$('#palette-search').value.trim().toLowerCase();
    let count=0;
    for(const card of palettesEl.children){
      const i=+card.dataset.palette;
      const group=i>=firstUser?'mine':i>=firstNew?'new':'classic';
      card.hidden=(paletteFilter!=='all'&&paletteFilter!==group)||!palettes[i].join(' ').toLowerCase().includes(q);
      if(!card.hidden)count++;
    }
    $('#palette-count').textContent=count+(count===1?' palette':' palettes');
    $('#palette-empty').hidden=count!==0;
  }
  $('#palette-search').oninput=filterPalettes;
  for(const b of $$('#palette-filters button'))b.onclick=()=>{
    paletteFilter=b.dataset.set;
    for(const item of $$('#palette-filters button')){
      item.classList.toggle('selected',item===b);
      item.setAttribute('aria-pressed',String(item===b));
    }
    filterPalettes();
    palettesEl.scrollTop=0;
  };
  function swatches(host,colors){
    host.replaceChildren(...colors.map(hex=>{
      const bar=document.createElement('i');
      bar.style.background=hex;
      return bar;
    }));
  }
  function renderPalettes(){
    const top=palettesEl.scrollTop;
    const focus=palettesEl.contains(document.activeElement);
    palettesEl.replaceChildren();
    palettes.forEach(([name,c,desc],i)=>{
      const button=document.createElement('button');
      button.className='palette-card'+(!mix.colors&&state.selectedPalette===i?' selected':'');
      button.dataset.palette=i;button.title=desc;
      button.setAttribute('aria-pressed',String(button.classList.contains('selected')));
      const strip=document.createElement('span');strip.className='palette-colors';
      swatches(strip,c);
      const label=document.createElement('small');label.textContent=name;
      button.append(strip,label);button.onclick=()=>selectPalette(i);palettesEl.append(button);
    });
    filterPalettes();
    palettesEl.scrollTop=top;
    if(focus)palettesEl.querySelector('.selected')?.focus({preventScroll:true});
    updatePaletteLabel();fillEditor(state.selectedPalette);
    if(state.selectedPalette>=firstUser)editor.open=true;
  }
  function updatePaletteLabel(){
    const colors=paletteStops();
    $('#palette-name').textContent=mix.colors?(theme()&&theme().colors.join()===colors.join()?activeEffect()[0]:'Custom mix'):palettes[state.selectedPalette][0];
    swatches($('#palette-preview'),colors);
    const desk=$('.live-desk');
    for(const [name,i] of [['left',0],['middle',Math.floor(colors.length/2)],['right',colors.length-1]]){
      desk.style.setProperty('--'+name,colors[i]);
    }
    $('#custom-palette-colour').value=state.customColour;
    $('#base-hex').value=state.customColour.toUpperCase();
  }
  function paletteStops(){return mix.colors||(palettes[state.selectedPalette]||palettes[10])[1]}
  function blendHex(a,b,t){let x=a.slice(1).match(/../g).map(v=>parseInt(v,16)),y=b.slice(1).match(/../g).map(v=>parseInt(v,16));return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('')}
  let sampledStops,sampledSharpness,curve;
  function paletteCurve(){
    const stops=paletteStops();
    if(stops!==sampledStops||mix.sharpness!==sampledSharpness){
      sampledStops=stops;sampledSharpness=mix.sharpness;
      curve=PaletteCurve.compile(stops,mix.sharpness);
    }
    return curve;
  }
  function gradientAt(pos){return paletteCurve()(phase?wrap(pos+phase):pos)}
  function showTransition(){
    const ramp=paletteCurve();
    $('#palette-ramp').style.background='linear-gradient(90deg,'+Array.from({length:141},(_,i)=>ramp(i/140)).join(',')+')';
    $('#palette-sharpness').value=mix.sharpness;
    $('#sharp-value').textContent=mix.sharpness+'%';
    for(const b of $$('[data-blend]'))b.setAttribute('aria-pressed',String(+b.dataset.blend===mix.sharpness));
  }
  for(const b of $$('[data-blend]'))b.onclick=()=>{
    const slider=$('#palette-sharpness');
    slider.value=b.dataset.blend;
    slider.dispatchEvent(new Event('input'));
  };
  $('#palette-sharpness').oninput=e=>{
    mix.sharpness=+e.target.value;
    showTransition();renderKeyboard();drawField();persist();
  };
  // Lift dim frames without moving black, changing hue or exceeding the LED limit.
  function frameLevel(hex,level){
    const v=Math.min(1,Math.max(0,level*Math.max(...channels(hex))/255));
    return state.boost?PaletteCurve.lift(v):v;
  }
  function frameRgb(hex,level){
    const rgb=channels(hex),peak=Math.max(...rgb);
    if(!peak)return rgb;
    const scale=state.brightness*frameLevel(hex,level)/peak;
    return rgb.map(c=>Math.round(c*scale));
  }
  function previewColor(i,t=performance.now()){if(state.screenColors?.[i])return state.screenColors[i];const e=effects.find(x=>x[1]===state.selectedEffect);if(e&&e[4]==='studio'){const [c,v]=effectCell(i,t,e[5]);return rgbHex(frameRgb(c,v))}if(state.selectedEffect===999)return toHex(...state.hueSat[i],Math.round(state.keyBrightness[i]*state.brightness/255));let h=state.hueSat[i][0],s=state.hueSat[i][1];if(!s){const p=paletteStops(),j=i%p.length,scale=state.brightness/255;return '#'+p[j].slice(1).match(/../g).map(n=>Math.round(parseInt(n,16)*scale).toString(16).padStart(2,'0')).join('')}return toHex(h,s,state.brightness)}
  const keyNodes=[];
  let boardVisible=true;
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    boardVisible=entry.isIntersecting;
    if(boardVisible)renderKeyboard();
  }).observe($('#keyboard-preview'));
  function renderKeyboard(){
    if(!boardVisible||document.hidden||$('#page-studio').hidden||$('.keyboard-panel').hidden)return;
    if(!keyNodes.length){
      const host=$('#keyboard-preview'),starts=[0,14,28,43,57,71,81];
      const widths={27:2,28:1.5,41:1.5,43:1.75,55:2.25,57:2.25,68:1.75,71:1.25,72:1.25,73:1.25,74:6.25};
      for(let r=0;r<6;r++){
        const row=document.createElement('div');row.className='board-row';
        const indices=Array.from({length:starts[r+1]-starts[r]},(_,j)=>starts[r]+j);
        if(!r)indices.push(81);
        for(const i of indices){
          const k=document.createElement('button');k.className='cap';k.textContent=keys[i];
          k.style.flex=String(widths[i]||1);k.title=keys[i]+' · LED '+(i+1);
          if([1,5,9,13].includes(i))k.style.marginLeft='1.15%';
          if(i===78)k.style.marginLeft='4%';
          if(i===81)k.style.borderRadius='50%';
          k.onclick=()=>{if(activeEffect()?.[3]==='Reactive'){fireKey(i,true);return}state.selectedKey=i;selectPage('keys');renderKeys()};
          row.append(k);keyNodes[i]=k;
        }
        host.append(row);
      }
    }
    const now=performance.now();
    keyNodes.forEach((k,i)=>{
      const color=previewColor(i,now);
      if(k.dataset.rgb===color)return;
      k.dataset.rgb=color;
      k.style.setProperty('--key',color);
      const [r,g,b]=channels(color);
      k.style.color=r*.25+g*.65+b*.1>145?'#15141b':'#fff';
    });
  }
  document.addEventListener('visibilitychange',renderKeyboard);
  function renderKeys(){const host=$('#key-grid');host.innerHTML='';for(let i=0;i<COUNT;i++){let b=document.createElement('button');b.className='key-swatch'+(i===state.selectedKey?' selected':'');b.textContent=keys[i]||String(i+1);b.title=`LED ${i+1}`;b.style.background=previewColor(i);b.onclick=()=>{state.selectedKey=i;updateKeyEditor();renderKeys()};host.append(b)}updateKeyEditor()}
  function updateKeyEditor(){const i=state.selectedKey;$('#selected-key-title').textContent=`${keys[i]||'LED'} · LED ${i+1}`;$('#key-color').value=previewColor(i);$('#key-brightness').value=state.keyBrightness[i];$('#key-brightness-value').textContent=Math.round(state.keyBrightness[i]/255*100)+'%'}
  function setConnection(ok,label=''){$('#receiver-panel').hidden=true;$('#apply-look').textContent='Apply to keyboard';state.connected=ok;const viaWireless=ok&&state.transport==='2.4g';$('#rail-status').textContent=viaWireless?'Core75 · 2.4 GHz':ok?'Core75 connected':'Not connected';$('#rail-status').previousElementSibling.classList.toggle('online',ok);$('#connect-usb').hidden=ok;$('#connect-wireless').hidden=ok;$('#disconnect').hidden=!ok;$('#preview-status').textContent=viaWireless?'Connected · 2.4 GHz':ok?'Connected · USB':'Preview mode';$('#transport-label').textContent=viaWireless?'VIA HID · 2.4G':'VIA HID · USB';$('#footer-message').textContent=viaWireless?'2.4 GHz VIA · experimental':ok?'Connected over USB HID':(label||'A softer glow starts here.')}
  function reports(device=state.device){return device?.collections?.find(c=>Number(c.usagePage)===RAW_PAGE&&Number(c.usage)===RAW_USAGE)}
  const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  function exchange(packet,timeout=850,match=null,retries=0){return new Promise((resolve,reject)=>{const dev=state.device;if(!dev?.opened)return reject(new Error('Connect the keyboard first.'));let done=false,attempt=0,timer,odd='';const cmd=packet[0],label=cmd===1?'VIA protocol check':cmd===8?'VIA read':cmd===7?'VIA write':cmd===9?'VIA save':`HID command 0x${cmd.toString(16)}`,request=Array.from(packet.slice(0,8),b=>b.toString(16).padStart(2,'0')).join(' ');function finish(err,data){if(done)return;done=true;clearTimeout(timer);dev.removeEventListener('inputreport',onInput);err?reject(err):resolve(data)}function onInput(e){if(e.device!==dev)return;const data=new Uint8Array(e.data.buffer.slice(e.data.byteOffset,e.data.byteOffset+e.data.byteLength));const reply=Array.from(data.slice(0,8),b=>b.toString(16).padStart(2,'0')).join(' ');if(e.reportId!==0||data.byteLength!==32){odd=`report ID ${e.reportId}, ${data.byteLength} bytes (${reply})`;return}if(match&&!match(data)){odd=reply;return}finish(null,data)}async function send(){attempt++;timer=setTimeout(()=>{if(attempt<=retries)send().catch(finish);else finish(new Error(`No reply to ${label} request ${request} from ${dev.productName||'device'}; VID ${dev.vendorId.toString(16)}, PID ${dev.productId.toString(16)}.${odd?` Ignored an unexpected reply: ${odd}.`:''}`))},timeout);try{await dev.sendReport(0,packet)}catch(e){finish(e)}}dev.addEventListener('inputreport',onInput);send().catch(finish)})}
  function packet(cmd,a=0,b=0,c=0,d=0){const p=new Uint8Array(32);p[0]=cmd;p[1]=a;p[2]=b;p[3]=c;p[4]=d;return p}
  async function viaGet(channel,value){return exchange(packet(0x08,channel,value),1000,r=>r[0]===0x08&&r[1]===channel&&r[2]===value,1)}
  async function writePacket(p,match){const dev=state.device;if(!dev?.opened)throw new Error('Connect the keyboard first.');if(state.transport==='2.4g')return state.receiver.write(p);return exchange(p,1000,match)}
  async function viaSet(channel,value,val){const p=packet(0x07,channel,value,val);await writePacket(p,r=>r[0]===0x07&&r[1]===channel&&r[2]===value)}
  async function viaSave(channel){const p=packet(0x09,channel);await writePacket(p,r=>r[0]===0x09&&r[1]===channel)}
  async function checkViaProtocol(){let reply;try{reply=await exchange(packet(0x01),1000,r=>r[0]===0x01||r[0]===0xFF,3)}catch(e){const mode='For USB, set the rear switch to OFF/center and connect the cable directly.';throw new Error(`${e.message} ${mode} Close other apps that may be using the keyboard (URX HUB, VIA, Vial, another Studio window), then replug and retry. Core75 must be running VIA firmware; VIAL firmware does not answer VIA.`)}if(reply[0]===0xFF)throw new Error('The device replied with an unsupported VIA command. Confirm the Core75 is running VIA firmware, not VIAL firmware.');const version=(reply[1]<<8)|reply[2];if(version<9)throw new Error(`Unsupported VIA protocol version ${version}. Update the Core75 firmware to a VIA build (protocol 9 or newer).`);if(version!==13)console.warn(`Core75 reports VIA protocol ${version}; Studio was written for 13 and will continue.`)}
  async function customGet(id,start=0,count=1){
    const request=packet(0x08,0,id,start,count);
    return exchange(request,1000,reply=>{
      if(reply[0]!==0x08 || reply[1]!==0 || reply[2]!==id)return false;
      // Core75 status (03) returns a value at byte 3, not a key offset.
      // Colour (01) and brightness (02) blocks must still match their start key.
      return id===3 || reply[3]===start;
    },1);
  }
  async function customSet(id,start=0,count=1,bytes=[]){const p=packet(0x07,0,id,start,count);p.set(bytes,5);return writePacket(p,r=>r[0]===0x07&&r[1]===0&&r[2]===id&&r[3]===start)}
  async function customSetFast(id,start,count,bytes){if(!state.device?.opened)return;const p=packet(0x07,0,id,start,count);p.set(bytes,5);if(state.transport==='2.4g')return state.receiver.write(p,16);await state.device.sendReport(0,p)}
  const wrap=n=>n-Math.floor(n);




  function meanColour(stops){
    const rgb=stops.map(channels);
    return rgbHex([0,1,2].map(i=>rgb.reduce((sum,c)=>sum+c[i],0)/rgb.length));
  }
  // Each sampled frame has one clock, one set of orbit positions and one palette phase.
  let lastTime,orbit=[],phase=0,mean;
  let reaction=[];
  function effectCell(i,now,style,points=physical){
    if(now!==lastTime||mean==null&&style==='prism-9'){
      lastTime=now;
      if(style.startsWith('key-'))reaction=KeyLight.frame(now,points,rate(),mix.decay);
      phase=wrap(mix.phase/100+now*mix.cycle/500000);
      mean=style==='prism-9'?meanColour(paletteStops()):null;
      orbit=Array.from({length:mix.dots},(_,j)=>{
        const a=6.283185*j/mix.dots+now*.00003*mix.dotSpeed*(1+.34*Math.sin(j*83));
        return [mix.dotX/100+Math.cos(a)*(.12+.32*wrap(j*.618+.78)),
          mix.dotY/100+Math.sin(a*1.01)*(.22+.24*wrap(j*.379+.51))];
      });
    }
    const u=points[i][0]/224,v=(points[i][1]-10)/50;
    let hex,b;
    if(style.startsWith('key-')){
      const [q,z]=KeyLight.sample(+style.slice(4),i,u,v,reaction,mix.spread,mix.idle);
      hex=gradientAt(q);b=z;
    }else if(style.startsWith('prism-')){
      const id=+style.slice(6);
      const [q,z]=Prism.sample(id,u,v,(clockOffset+now*rate())/1000,mix.shape);
      hex=gradientAt(q);b=z;
      if(id===9)hex=blendHex(mean,hex,mix.shape[1]/100);
    }else if(style.startsWith('core-')){
      [hex,b]=pattern(+style.slice(5),i,now,points);
    }else [hex,b]=legacyCell(i,now,style,u,v);
    const cut=layout.gap/100;
    b=Math.max(0,(b-cut)/(1-cut));
    if(orbit.length){
      let opacity=0;
      for(const [x,y] of orbit)opacity=Math.max(opacity,1-Math.hypot(u-x,(v-y)*.48)*100/mix.radius);
      if(opacity>0){hex=blendHex(hex,mix.dotColor,opacity);b+=(1-b)*opacity}
    }
    return [hex,b];
  }
  function legacyCell(i,now,style,u,v){const x=u*14,y=v*5,t=(clockOffset+now*rate())/1000,d=Math.hypot(u-.5,v-.5),n=state.audioBins?state.audioBins[Math.min(state.audioBins.length-1,Math.floor(u*state.audioBins.length))]/255:0;let q=(u+t*.08)%1,z=.5;
    if(['gradient','wipe','scanner','scanner2','chase','theatre','bars','matrix','waterfall'].includes(style))z=style==='scanner'||style==='scanner2'||style==='chase'||style==='theatre'?Math.max(0,1-Math.abs(u-((t*.18)%1))*12):style==='bars'||style==='matrix'||style==='waterfall'?Math.max(0,Math.sin((x+(style==='waterfall'?y:t*5))*1.5)*.5+.5):.7;
    if(['breathe','candle','heartbeat','lava','plasma','nebula','embers','fire','aurora','stars','twinkle','sparkle','confetti','fireworks','meteor','snow','frost'].includes(style)){let wave=Math.sin(t*(style==='heartbeat'?5:2.1)+i*1.8);z=style==='candle'||style==='fire'||style==='embers'?Math.max(.14,.55+wave*.17+Math.sin(t*13+i*37)*.18):style==='snow'||style==='frost'||style==='stars'||style==='twinkle'||style==='sparkle'||style==='confetti'||style==='meteor'||style==='fireworks'?Math.max(.08,Math.pow(Math.max(0,Math.sin(t*(style==='snow'?1.3:3)+i*11.3)),10)):.48+wave*.38;q=style==='fire'||style==='embers'?Math.max(0,Math.min(1,.9-v*.7+wave*.08)):style==='frost'?Math.max(0,Math.min(1,.75+wave*.15)):q}
    if(['rings','sonar','ripplefield'].includes(style))z=Math.max(.07,1-wrap(d*3.4-t*.7)*1.1);
    if(['spiral','vortex','orbit','orbit2','helix','dna','galaxy','kaleidoscope','tunnel'].includes(style)){q=(d*2+Math.atan2(v-.5,u-.5)/6.283+t*.13+1)%1;z=.38+.5*(.5+.5*Math.sin(t*2+d*22))}
    if(['bounce','pendulum','comet','comet1','comet2','spectrum','diagonal','stripes','current','tide','heat','heatwave','interference','moire','gradientpulse'].includes(style)){let a=(u+v*.55+t*.16)%1;z=.3+.68*Math.max(0,.5+.5*Math.sin((style==='pendulum'||style==='bounce'?Math.sin(t)*5:a*9-t*6)+v*4)) ;q=a}
    if(style==='equalizer'){z=n>.09&&v>1-n?Math.max(.12,n):.08;q=u}
    if(['checker','stripes','diagonal','moire','interference'].includes(style))z=(Math.sin((x+y*1.7+t*5)*2.1)>.15)?.82:.18;
    if(style==='sonar'||style==='radar')z=Math.max(.12,Math.sin(Math.atan2(v-.5,u-.5)*4-t*2)>.9?.95:.16);
    if(state.audioBins&&['equalizer','bars','heartbeat','pulse','spectrum'].includes(style))z=Math.max(.1,n*(.55+.45*Math.sin(t*8+i)));
    if(style==='equalizer'&&state.analyser){const colors={off:'#000000',white:'#ffffff',red:'#ff3333',orange:'#ff8a24',yellow:'#ffe34d',green:'#45d483',blue:'#52a9ff',purple:'#b77bff'};const background=colors[state.musicBackground]??'#ffffff';const bgLevel=state.musicBackground==='off'?0:state.musicBackgroundBrightness/100;const gain=.35+state.musicAmplitude/30;const energy=Math.max(0,Math.min(1,n*gain));const lit=energy>.035&&v>1-energy;let hex=background;if(lit){if(state.musicRhythm==='green-yellow-red')hex=energy<.45?'#36d17a':energy<.76?'#ffd84d':'#f04b4b';else if(state.musicRhythm==='rainbow')hex=toHex(Math.round(((u+t*.12)%1)*255),255);else if(state.musicRhythm==='reverse-rainbow')hex=toHex(Math.round((1-((u+t*.12)%1))*255),255);else if(state.musicRhythm==='spectrum-cycle')hex=toHex(Math.round(((u+t*.28)%1)*255),255);else hex=gradientAt((u+t*.035)%1)}const level=Math.max(bgLevel,lit?Math.max(.16,energy):0);return [hex,Math.max(0,Math.min(1,level))]}
    if(style==='snow'||style==='meteor'||style==='waterfall'||style==='matrix')q=(q+v*.48+t*.12)%1;
    return [gradientAt(q),Math.max(.05,Math.min(1,z))];}
  // Keep USB cadence independent of window painting. Only one tick can wait for the page.
  function cadence(callback,ms){
    let worker,backup,closed=false;
    function fallback(){
      if(worker)worker.terminate();
      if(!closed&&!backup)backup=setInterval(callback,ms);
    }
    const source=`let waiting=false;
      onmessage=e=>{
        if(e.data==='done'){waiting=false;return}
        setInterval(()=>{if(!waiting){waiting=true;postMessage(1)}},e.data);
      };`;
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    try{
      worker=new Worker(url);
      worker.onmessage=()=>{if(!closed){worker.postMessage('done');callback()}};
      worker.onerror=fallback;
      worker.postMessage(ms);
    }catch{fallback()}finally{URL.revokeObjectURL(url)}
    return ()=>{closed=true;worker?.terminate();clearInterval(backup)};
  }
  async function stopStream(){state.streamEpoch++;if(state.streamTimer){state.streamTimer();state.streamTimer=0}const active=state.streamTask;if(active)try{await active}catch{}}
  function startStream(){stopStream();state.wirelessMusicReady=false;const epoch=state.streamEpoch;state.streamTimer=cadence(()=>{const fx=effects.find(x=>x[1]===state.selectedEffect);if(!fx||fx[4]!=='studio')return;const wirelessMusic=state.transport==='2.4g'&&fx[5]==='equalizer'&&!!state.analyser;if(state.connecting||!state.connected||(state.transport==='2.4g'&&!wirelessMusic)){renderKeyboard();return}if(state.streamTask)return;let task;task=(async()=>{if(state.analyser)state.analyser.getByteFrequencyData(state.audioBins);const frameTime=performance.now(),colors=[],levels=[];for(let i=0;i<COUNT;i++){if(epoch!==state.streamEpoch)return;const [hex,level]=effectCell(i,frameTime,fx[5]);colors.push(...toHs(toDeviceColour(hex)));levels.push(Math.round(255*frameLevel(hex,level)))}for(let start=0;start<COUNT;start+=13){if(epoch!==state.streamEpoch)return;await customSetFast(1,start,Math.min(13,COUNT-start),colors.slice(start*2,(start+13)*2))}for(let start=0;start<COUNT;start+=27){if(epoch!==state.streamEpoch)return;await customSetFast(2,start,Math.min(27,COUNT-start),levels.slice(start,start+27))}if(epoch===state.streamEpoch)renderKeyboard()})().catch(e=>{if(epoch===state.streamEpoch){if(state.streamTimer)state.streamTimer();state.streamTimer=0;showToast('Lighting stream stopped: '+e.message,true)}}).finally(()=>{if(state.streamTask===task)state.streamTask=null});state.streamTask=task},state.transport==='2.4g'?320:50)}
  async function readDevice(){remember();const b=await viaGet(3,1);state.brightness=b[3]??82;const e=await viaGet(3,2);state.selectedEffect=e[3]===255?(state.selectedEffect>=200?state.selectedEffect:999):e[3];const s=await viaGet(3,3);state.speed=s[3]??112;if(activeEffect()?.[4]==='studio')state.speed=bank[state.selectedEffect]?.speed??112;else{mix=settings();refreshLayout(defaults)}await customGet(3);for(let start=0;start<COUNT;start+=13){const n=Math.min(13,COUNT-start),r=await customGet(1,start,n);for(let j=0;j<n;j++)state.hueSat[start+j]=toHs(fromDeviceColour(toHex(r[5+j*2],r[6+j*2])))}for(let start=0;start<COUNT;start+=27){const n=Math.min(27,COUNT-start),r=await customGet(2,start,n);for(let j=0;j<n;j++)state.keyBrightness[start+j]=r[5+j]}
    // Restore Studio's slider only after all reads, and only for an active USB stream.
    if(state.transport==='usb'&&activeEffect()?.[4]==='studio'&&state.brightness!==state.studioBrightness){
      await viaSet(3,1,state.studioBrightness);
      state.brightness=state.studioBrightness;
    }
    state.filter='All';renderMixer();renderPalettes();renderEffects();syncControls();renderKeyboard();renderKeys();const fx=effects.find(x=>x[1]===state.selectedEffect);if(fx?.[4]==='studio')startStream()}
  function syncControls(){$('#boost').checked=state.boost;$('#screen-smoothing').value=state.screenSmoothing;$('#screen-smoothing-value').textContent=state.screenSmoothing+'%';$('#screen-mode').value=state.screenMode;$('#brightness').value=state.brightness;$('#brightness-value').textContent=Math.round(state.brightness/255*100)+'%';$('#speed').value=state.speed;$('#speed-value').textContent=Math.round(state.speed/255*100)+'%';$('#music-rhythm').value=state.musicRhythm;$('#music-amplitude').value=state.musicAmplitude;$('#music-amplitude-value').textContent=state.musicAmplitude+'%';$('#music-background-mode').value=state.musicBackground;$('#music-background-brightness').value=state.musicBackgroundBrightness;$('#music-background-brightness-value').textContent=state.musicBackgroundBrightness+'%';updatePaletteLabel();renderEffects()}
  async function selectEffect(id){if(state.screenStream)await stopScreenSync(false);const switchId=++state.effectSwitch;remember();if(id!==state.selectedEffect)clearReaction();clearTimeout(window.st);clearTimeout(window.bt);state.selectedEffect=id;mixTab='motion';recall();renderEffects();renderKeyboard();const fx=effects.find(e=>e[1]===id);await stopStream();if(switchId!==state.effectSwitch)return;const transition=async()=>{if(switchId!==state.effectSwitch)return;if(fx?.[4]==='studio'){if(state.receiver?.mode==='silent'){startStream();showToast('Studio effects need USB. Choose Native to test the dongle.')}else if(state.transport==='2.4g'&&state.connected&&fx[5]==='equalizer'&&state.analyser){try{await viaSet(3,2,255);if(switchId!==state.effectSwitch)return;startStream();$('#preview-status').textContent='Music sync · 2.4G low rate';showToast('Music sync is running over 2.4 GHz in low-bandwidth mode.')}catch(e){showToast(e.message,true)}}else if(state.transport==='2.4g'&&state.connected){showToast('This Studio effect needs USB. Music Sync supports a reduced-rate wireless Equalizer.');$('#preview-status').textContent='Studio preview · USB needed'}else if(state.connected){try{await viaSet(3,1,state.brightness);if(switchId!==state.effectSwitch)return;await viaSet(3,2,255);if(switchId!==state.effectSwitch)return;startStream();$('#preview-status').textContent='Live effect · USB';showToast(fx[0]+' is running. Keep the studio open.')}catch(e){showToast(e.message,true)}}else{startStream();showToast('Connect to the keyboard to stream this custom effect.')}}else{if(state.micStream)stopMusic();$('#preview-status').textContent=state.receiver?.mode==='silent'?'Keyboard unconfirmed':state.connected?'Keyboard mode':'Preview mode';if(state.connected){try{await viaSet(3,2,firmwareId(id));if(switchId===state.effectSwitch){await viaSet(3,1,state.brightness);if(switchId===state.effectSwitch)await viaSet(3,3,state.speed)}if(switchId===state.effectSwitch)showToast((fx?.[0]||'Lighting effect')+(state.transport==='2.4g'?' sent to receiver.':' applied.'))}catch(e){showToast(e.message,true)}}}};const queued=state.effectQueue.then(transition,transition);state.effectQueue=queued.catch(()=>{});await queued;persist()}
  async function selectPalette(i){mix.colors=undefined;state.selectedPalette=i;renderMixer();renderPalettes();renderKeyboard();if(effects.find(e=>e[1]===state.selectedEffect)?.[4]==='studio')startStream();persist()}
  async function applyLook(){if(state.receiver?.mode==='silent')return testReceiver();if(state.screenStream)await stopScreenSync(false);if(!state.connected){showToast('Connect the Core75 to apply this look.',true);return}const fx=effects.find(e=>e[1]===state.selectedEffect);if(fx?.[4]==='studio'&&state.transport==='2.4g'){showToast('Custom Studio effects need USB for smooth live lighting. Native effects still work over 2.4 GHz.',true);return}try{await viaSet(3,1,state.brightness);if(fx?.[4]==='studio'){await stopStream();await viaSet(3,2,255);startStream()}else{await stopStream();await viaSet(3,2,state.selectedEffect===999?255:firmwareId(state.selectedEffect))}await viaSet(3,3,state.speed);await viaSave(3);showToast(fx?.[4]==='studio'?'Streaming over USB. Keep Studio open.':state.transport==='2.4g'?'Save request sent to receiver.':'Keyboard lighting saved.')}catch(e){showToast(e.message,true)}}
  async function saveKeyColours(){if(state.screenStream)await stopScreenSync(false);if(!state.connected){showToast('Connect the Core75 to save key colours.',true);return}if(state.transport==='2.4g'){showToast('Saving 82 per-key colours needs USB; wireless VIA writes are experimental.',true);return}await stopStream();try{await viaSet(3,2,255);for(let start=0;start<COUNT;start+=13){const n=Math.min(13,COUNT-start),bytes=[];for(let i=start;i<start+n;i++)bytes.push(...toHs(toDeviceColour(toHex(...state.hueSat[i]))));await customSet(1,start,n,bytes)}for(let start=0;start<COUNT;start+=27){const n=Math.min(27,COUNT-start);await customSet(2,start,n,state.keyBrightness.slice(start,start+n))}await customSet(5,0,0);await viaSave(3);showToast('Per-key colours saved to the keyboard.');renderKeyboard()}catch(e){showToast(e.message,true)}}
  const isDesktop=()=>!!window.urxDesktop?.isDesktop;
  async function openViaDevice(dev){if(dev.opened)return;try{await dev.open()}catch(e){if(dev.opened)return;throw new Error(`Could not open the keyboard's VIA interface (${e?.message||e?.name||'unknown error'}). Close other apps that use it (URX HUB, VIA, Vial, another Studio window or tab), then unplug, replug and try again.`)}}
  async function findViaDevice(transport,productId){
    const label=transport==='2.4g'?'2.4 GHz receiver':'USB keyboard';
    const granted=async()=>(await navigator.hid.getDevices().catch(()=>[])).filter(d=>d.vendorId===VID&&d.productId===productId&&reports(d));
    let found=await granted();
    if(found.length)return found.find(d=>d.opened)||found[0];
    let picked=[];
    try{picked=await navigator.hid.requestDevice({filters:[{vendorId:VID,productId,...(isDesktop()?{}:{usagePage:RAW_PAGE})}]})}catch(e){if(e?.name!=='NotFoundError')throw e}
    found=picked.filter(d=>d.vendorId===VID&&d.productId===productId&&reports(d));
    if(!found.length)found=await granted();
    if(found.length)return found.find(d=>d.opened)||found[0];
    if(picked.length)throw new Error(`The selected Core75 ${label} entry is not the VIA interface. Choose the other URX entry in the picker, or replug the keyboard and try again.`);
    if(transport==='2.4g')throw Error('Select the Core75 receiver with the dongle plugged in and the keyboard in 2.4G mode.');
    throw new Error(`No Core75 ${label} was found. Check the cable (use a data cable, directly into the PC), the rear switch (OFF/center for USB, 2.4G for the receiver), then choose the URX device in the picker.`);
  }
  function showReceiver(result){
    const silent=result.mode==='silent';
    const values=result.values;
    remember();
    if(!silent){
      if(values[1]!==undefined)state.brightness=values[1];
      if(values[3]!==undefined)state.speed=values[3];
      if(nativeIds.includes(values[2])&&values[2]!==153){
        state.selectedEffect=values[2];
        mix=settings();refreshLayout(defaults);
      }
    }
    showLibrary(false);state.filter='Native';state.query='';$('#effect-search').value='';
    setConnection(!silent);
    $('#receiver-panel').hidden=false;
    $('#receiver-title').textContent=silent?'Receiver detected · Keyboard unconfirmed':'2.4 GHz lighting available';
    $('#receiver-hint').textContent=silent?
      'Wake the keyboard, set the rear switch to 2.4G and press Fn + R. Retry, or pick a Native effect and click Send to receiver to test it. Check the keys for a change.':
      (result.version===null?'Lighting controls replied. ':'VIA '+result.version+' replied. ')+
      (Object.keys(values).length<3?'Some settings could not be read. ':'')+'Use Native effects for wireless lighting. Full Studio effects need USB.';
    $('#retry-receiver').hidden=!silent;
    if(silent){
      $('#rail-status').textContent='Receiver only';
      $('#transport-label').textContent='2.4G · No reply';
      $('#preview-status').textContent='Keyboard unconfirmed';
      $('#footer-message').textContent='Receiver open · No keyboard reply';
      $('#disconnect').hidden=false;
      $('#connect-wireless').hidden=true;
      $('#apply-look').textContent='Send to receiver';
    }
    renderMixer();renderPalettes();syncControls();renderKeyboard();
    if(activeEffect()?.[4]==='studio')startStream();
  }
  async function testReceiver(){
    const radio=state.receiver,fx=activeEffect();
    if(state.connecting||state.testing)return;
    if(fx?.[4]!=='native'){
      showLibrary(false);state.filter='Native';state.query='';$('#effect-search').value='';renderEffects();
      showToast('Select a Native effect, then click Send to receiver.');return;
    }
    state.testing=true;$('#apply-look').disabled=true;
    try{
      await radio.tryNative(firmwareId(fx[1]),state.brightness,state.speed);
      if(state.receiver===radio)showToast('Sent to the dongle. Check the keyboard for a change. Delivery is unconfirmed.');
    }catch(e){showToast(e.message,true)}
    finally{state.testing=false;$('#apply-look').disabled=false}
  }
  async function connect(transport){
    if(!('hid'in navigator)){showToast('WebHID needs a Chromium browser such as Chrome or Edge.',true);return}
    if(state.connecting||state.testing)return;
    state.connecting=true;
    let candidate=null;
    const wireless=transport==='2.4g',productId=wireless?PID_24G:PID_USB;
    try{
      if(state.device)await disconnect();
      $('#connect-usb').disabled=$('#connect-wireless').disabled=true;
      $('#connect-wireless').textContent=wireless?'Checking 2.4G…':'Connect 2.4G';
      candidate=await findViaDevice(transport,productId);
      state.device=candidate;state.transport=transport;
      await openViaDevice(candidate);
      if(!reports(candidate)||candidate.vendorId!==VID||candidate.productId!==productId)
        throw Error('Select the matching Core75 VIA interface.');
      if(wireless){
        const radio=CoreReceiver.create(candidate);
        state.receiver=radio;
        $('#preview-status').textContent='Checking receiver · Tap a key to wake';
        const result=await radio.probe();
        if(state.receiver!==radio||!candidate.opened)return;
        await stopStream();
        if(state.receiver===radio&&candidate.opened)showReceiver(result);
        return;
      }
      await delay(150);
      await checkViaProtocol();
      await stopStream();
      await delay(100);
      try{await readDevice();showToast('Core75 connected over USB.')}
      catch(e){syncControls();showToast('Connected, but the keyboard did not provide its current lighting values. You can still try applying a look. '+e.message,true)}
      if(state.device===candidate&&candidate.opened)setConnection(true);
    }catch(e){
      state.receiver?.close();state.receiver=null;
      if(candidate?.opened)try{await candidate.close()}catch{}
      state.device=null;state.transport='usb';setConnection(false);
      showToast(e.message||'Could not connect to the keyboard.',true);
    }finally{
      state.connecting=false;
      $('#connect-wireless').textContent='Connect 2.4G';
      $('#connect-usb').disabled=$('#connect-wireless').disabled=false;
    }
  }
  async function disconnect(){
    clearTimeout(window.bt);clearTimeout(window.st);state.effectSwitch++;
    state.receiver?.close();state.receiver=null;
    const dev=state.device;state.device=null;state.connected=false;
    await stopScreenSync(false);await stopStream();stopMusic();
    try{if(dev?.opened)await dev.close()}catch{}
    state.transport='usb';setConnection(false);
  }
  $('#retry-receiver').onclick=()=>connect('2.4g');
  function selectPage(page){$$('.page').forEach(p=>p.hidden=p.id!==`page-${page}`);$$('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===page));$('#page-title').textContent=({studio:'Lighting studio',music:'Music sync',screen:'Screen sync',keys:'Per-key colour',profiles:'Profiles'})[page];renderKeyboard()}
  async function toggleMusic(){if(state.screenStream)await stopScreenSync(false);if(state.micStream){const restore=state.preMusicEffect;state.preMusicEffect=null;stopMusic();if(restore!==null)await selectEffect(restore);else{const native=effects.find(e=>e[0]==='PaletteFX · Flow');await selectEffect(native[1])}return}if(!navigator.mediaDevices?.getUserMedia){showToast('Microphone sync requires a secure local page in Chrome or Edge.',true);return}try{const eq=effects.find(e=>e[0]==='Equalizer');state.preMusicEffect=state.selectedEffect===eq[1]?null:state.selectedEffect;state.micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});state.audioContext=new AudioContext();const source=state.audioContext.createMediaStreamSource(state.micStream);state.analyser=state.audioContext.createAnalyser();state.analyser.fftSize=256;state.audioBins=new Uint8Array(state.analyser.frequencyBinCount);source.connect(state.analyser);$('#music-sync').textContent='Stop mic sync';await selectEffect(eq[1]);showToast('Music sync is listening locally. Audio is not recorded.')}catch(e){state.preMusicEffect=null;stopMusic();showToast(`Could not start microphone sync: ${e.message}`,true)}}
  function stopMusic(){if(state.micStream){state.micStream.getTracks().forEach(t=>t.stop());state.micStream=null}if(state.audioContext){state.audioContext.close().catch(()=>{});state.audioContext=null}state.analyser=null;state.audioBins=null;$('#music-sync').textContent='Enable mic sync'}
  async function refreshScreenSources(){if(!window.urxDesktop?.isDesktop)return;const select=$('#screen-source');const previous=state.screenSourceId;try{const sources=await window.urxDesktop.getScreenSources();select.innerHTML=sources.map(s=>'<option value="'+String(s.id).replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">'+String(s.name).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'</option>').join('');if(sources.some(s=>s.id===previous))select.value=previous;else if(sources.length){select.selectedIndex=0;state.screenSourceId=select.value}$('#screen-status').textContent=sources.length?'Choose the display to follow, then start capture.':'No displays are available.'}catch(e){$('#screen-status').textContent='Could not list displays: '+e.message}}
  function averageScreenRgb(data,w,h,x0=0,y0=0,x1=w,y1=h){let r=0,g=0,b=0,n=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const k=(y*w+x)*4;r+=data[k];g+=data[k+1];b+=data[k+2];n++}return n?[r/n,g/n,b/n]:[0,0,0]}
  async function sendScreenFrame(){if(!state.screenStream||state.screenBusy)return;const video=$('#screen-video'),canvas=$('#screen-canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});if(video.readyState<2||!state.connected)return;state.screenBusy=true;try{ctx.drawImage(video,0,0,canvas.width,canvas.height);const data=ctx.getImageData(0,0,canvas.width,canvas.height).data,colors=[];const ambient=state.screenMode==='ambient'?averageScreenRgb(data,canvas.width,canvas.height):null;for(let i=0;i<COUNT;i++){let rgb=ambient;if(!rgb){const [lx,ly]=ledCoords[i],cx=Math.max(0,Math.min(canvas.width-1,Math.round(lx/224*(canvas.width-1)))),cy=Math.max(0,Math.min(canvas.height-1,Math.round(ly/60*(canvas.height-1))));rgb=averageScreenRgb(data,canvas.width,canvas.height,Math.max(0,cx-1),Math.max(0,cy-1),Math.min(canvas.width,cx+2),Math.min(canvas.height,cy+2))}const previous=state.screenSmoothed?.[i],amount=previous?1-state.screenSmoothing/100*.88:1;const smooth=previous?rgb.map((v,k)=>previous[k]+(v-previous[k])*amount):rgb;state.screenSmoothed??=[];state.screenSmoothed[i]=smooth;const hex=toDeviceColour(rgbHex(smooth));state.screenColors??=[];state.screenColors[i]=toDeviceColour(rgbHex(smooth.map(v=>v*state.brightness/255)));colors.push(...toHs(hex))}for(let start=0;start<COUNT;start+=13){if(!state.screenStream)return;await customSetFast(1,start,Math.min(13,COUNT-start),colors.slice(start*2,(start+13)*2))}renderKeyboard();$('#screen-status').textContent='Syncing screen colours · '+(state.transport==='usb'?'USB':'2.4 GHz')}catch(e){showToast('Screen sync stopped: '+e.message,true);await stopScreenSync(true)}finally{state.screenBusy=false}}
  async function startScreenSync(){if(state.screenStream){await stopScreenSync(true);return}if(!state.connected){showToast('Connect the Core75 before starting Screen Sync.',true);return}if(state.transport!=='usb'){showToast('Screen Sync needs USB for smooth per-key colour updates.',true);return}if(!navigator.mediaDevices?.getDisplayMedia){showToast('Screen capture is not available in this browser. Try the Windows app or a Chromium browser.',true);return}try{if(window.urxDesktop?.isDesktop){state.screenSourceId=$('#screen-source').value;if(!state.screenSourceId)throw new Error('Choose a display source first.');await window.urxDesktop.selectScreenSource(state.screenSourceId)}state.screenPreviousEffect=state.selectedEffect;await stopStream();if(state.micStream)stopMusic();state.screenStream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:10,max:15}},audio:false});const video=$('#screen-video');video.srcObject=state.screenStream;await video.play();state.screenSmoothed=null;state.screenColors=null;await viaSet(3,1,state.brightness);await viaSet(3,2,255);for(let start=0;start<COUNT;start+=27)await customSetFast(2,start,Math.min(27,COUNT-start),Array(Math.min(27,COUNT-start)).fill(255));$('#screen-start').hidden=true;$('#screen-stop').hidden=false;$('#screen-status').textContent='Screen capture is active · colours are processed locally';$('#preview-status').textContent='Screen Sync · USB';state.screenStream.getVideoTracks()[0]?.addEventListener('ended',()=>stopScreenSync(true),{once:true});state.screenTimer=cadence(()=>sendScreenFrame(),125);await sendScreenFrame();showToast('Screen Sync is following your display.')}catch(e){await stopScreenSync(true);showToast('Could not start screen sync: '+e.message,true)}}
  async function stopScreenSync(restore=true){if(state.screenTimer){state.screenTimer();state.screenTimer=0}const stream=state.screenStream;state.screenStream=null;if(stream)stream.getTracks().forEach(t=>t.stop());const video=$('#screen-video');if(video)video.srcObject=null;state.screenSmoothed=null;state.screenColors=null;$('#screen-start').hidden=false;$('#screen-stop').hidden=true;$('#screen-status').textContent='Screen sync is stopped.';renderKeyboard();const previous=state.screenPreviousEffect;state.screenPreviousEffect=null;if(restore&&previous!==null&&state.connected)await selectEffect(previous)}
  function persist(){try{remember();localStorage.setItem(LS,JSON.stringify({paletteVersion:2,mixes:bank,boost:state.boost,studioBrightness:state.studioBrightness,userSets:palettes.slice(firstUser),layout,selectedEffect:state.selectedEffect,selectedPalette:state.selectedPalette,customColour:state.customColour,brightness:state.brightness,speed:state.speed,hueSat:state.hueSat,keyBrightness:state.keyBrightness,profiles:saved.profiles||[],musicRhythm:state.musicRhythm,musicAmplitude:state.musicAmplitude,musicBackground:state.musicBackground,musicBackgroundBrightness:state.musicBackgroundBrightness,screenSmoothing:state.screenSmoothing,screenMode:state.screenMode}))}catch{showToast('Could not save local settings.',true)}}
  function currentProfile(name){return {name,mix:structuredClone(mix),boost:state.boost,layout:{...layout},paletteCopy:state.selectedPalette>=firstUser?palettes[state.selectedPalette]:null,selectedEffect:state.selectedEffect,selectedPalette:state.selectedPalette,customColour:state.customColour,brightness:state.brightness,speed:state.speed,hueSat:state.hueSat.map(pair=>pair.slice()),keyBrightness:state.keyBrightness.slice()}}
  function useProfile(p){const retired=p.selectedEffect>=1216&&p.selectedEffect<=1515;remember();clearReaction();stopStream();refreshLayout(p.layout||defaults);state.selectedEffect=effects.some(e=>e[1]===p.selectedEffect)?p.selectedEffect:48;state.selectedPalette=p.paletteCopy?restoreSet(p.paletteCopy):paletteIndex(p.selectedPalette);state.customColour=p.customColour??state.customColour;if(state.selectedPalette===18)palettes[18][1]=Array(5).fill(state.customColour);state.brightness=p.brightness??255;state.boost=p.boost!==false;if(activeEffect()?.[4]==='studio')state.studioBrightness=state.brightness;state.speed=p.speed??112;if(p.hueSat?.length===COUNT)state.hueSat=p.hueSat.map(pair=>pair.slice());if(p.keyBrightness?.length===COUNT)state.keyBrightness=p.keyBrightness.slice();mix=settings(p.mix);if(p.mix&&!p.mix.colors)mix.colors=undefined;refreshLayout(layout);clockOffset=0;renderMixer();state.filter='All';renderEffects();syncControls();renderPalettes();renderKeyboard();renderKeys();persist();showToast(retired?'Effect retired. Colours and settings restored. Choose a motion before applying.':'Profile loaded into preview. Use Apply to send it to the board.')}
  function renderProfiles(){listPresets();const list=saved.profiles||[];$('#profile-list').innerHTML=list.length?list.map((p,i)=>`<div class="profile-row"><span class="profile-info"><i class="profile-dot" style="background:linear-gradient(100deg,${Array.isArray(p.mix?.colors)&&p.mix.colors.every(validHex)?p.mix.colors.join(','):validSet(p.paletteCopy)?p.paletteCopy[1].join(','):palettes[p.selectedPalette]?.[1].join(',')||'#888,#aaa'})"></i><span><b>${p.name.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</b><small>${effects.find(e=>e[1]===p.selectedEffect)?.[0]||'Custom look'} · ${p.mix?.colors?'Custom colours':palettes[p.selectedPalette]?.[0]||'Palette'}</small></span></span><span class="profile-actions"><button data-load="${i}">Load</button><button data-delete="${i}">Delete</button></span></div>`).join(''):'<div class="notice">No saved profiles yet. Save your first lighting look above.</div>';$$('[data-load]').forEach(b=>b.onclick=()=>useProfile(list[+b.dataset.load]));$$('[data-delete]').forEach(b=>b.onclick=()=>{list.splice(+b.dataset.delete,1);saved.profiles=list;persist();renderProfiles()})}
  $('#music-rhythm').onchange=e=>{state.musicRhythm=e.target.value;persist()};$('#music-amplitude').oninput=e=>{state.musicAmplitude=+e.target.value;$('#music-amplitude-value').textContent=state.musicAmplitude+'%';persist()};$('#music-background-mode').onchange=e=>{state.musicBackground=e.target.value;persist()};$('#music-background-brightness').oninput=e=>{state.musicBackgroundBrightness=+e.target.value;$('#music-background-brightness-value').textContent=state.musicBackgroundBrightness+'%';persist()};
  $('#connect-usb').onclick=()=>connect('usb');$('#connect-wireless').onclick=()=>connect('2.4g');$('#disconnect').onclick=disconnect;$('#apply-look').onclick=applyLook;$('#music-sync').onclick=toggleMusic;$('#screen-start').onclick=startScreenSync;$('#screen-stop').onclick=()=>stopScreenSync(true);$('#screen-refresh').onclick=refreshScreenSources;$('#screen-source').onchange=e=>{state.screenSourceId=e.target.value};$('#screen-mode').onchange=e=>{state.screenMode=e.target.value;persist()};$('#screen-smoothing').oninput=e=>{state.screenSmoothing=+e.target.value;$('#screen-smoothing-value').textContent=state.screenSmoothing+'%';persist()};
  if('hid'in navigator)navigator.hid.addEventListener('disconnect',e=>{if(e.device&&e.device===state.device)disconnect().then(()=>showToast('The keyboard was disconnected. Plug it back in and press Connect.',true))});
  $('#effect-search').oninput=e=>{state.query=e.target.value.trim().toLowerCase();renderEffects()};
  $('#custom-palette-colour').oninput=e=>{state.customColour=e.target.value;palettes[18][1]=Array(5).fill(state.customColour);state.selectedPalette=18;mix.colors=undefined;renderMixer();renderPalettes();renderKeyboard();if(effects.find(x=>x[1]===state.selectedEffect)?.[4]==='studio')startStream();persist()};

  $('#pick-white').onclick=()=>{anchor.value='9';showAnchor();return solid('#ffffff')};
  $('#pick-pink').onclick=()=>{anchor.value='8';showAnchor();return solid('#ff69b4')};
  $('#boost').onchange=e=>{state.boost=e.target.checked;renderKeyboard();drawField();persist()};
  $('#brightness').oninput=e=>{state.brightness=+e.target.value;syncParam('brightness',state.brightness);if(activeEffect()?.[4]==='studio')state.studioBrightness=state.brightness;$('#brightness-value').textContent=Math.round(state.brightness/255*100)+'%';renderKeyboard();if(state.connected&&(state.transport==='usb'||activeEffect()?.[4]==='native')){clearTimeout(window.bt);window.bt=setTimeout(()=>viaSet(3,1,state.brightness).catch(e=>showToast(e.message,true)),120)}persist()};
  $('#speed').oninput=e=>{const prev=rate();state.speed=+e.target.value;clockOffset+=performance.now()*(prev-rate());syncParam('speed',state.speed);$('#speed-value').textContent=Math.round(state.speed/255*100)+'%';if(state.connected&&activeEffect()?.[4]==='native'){clearTimeout(window.st);window.st=setTimeout(()=>viaSet(3,3,state.speed).catch(e=>showToast(e.message,true)),120)}persist()};
  $('#key-color').oninput=e=>{state.hueSat[state.selectedKey]=toHs(e.target.value);renderKeys();renderKeyboard();persist()};$('#key-brightness').oninput=e=>{state.keyBrightness[state.selectedKey]=+e.target.value;$('#key-brightness-value').textContent=Math.round(+e.target.value/255*100)+'%';renderKeys();renderKeyboard();persist()};$('#save-keys').onclick=saveKeyColours;
  $('#all-keys').onclick=()=>{const hs=toHs($('#key-color').value);state.hueSat=Array.from({length:COUNT},()=>[...hs]);state.keyBrightness.fill(+$('#key-brightness').value);renderKeys();renderKeyboard();persist()};
  $$('.nav').forEach(n=>n.onclick=()=>selectPage(n.dataset.page));$('#save-profile').onclick=()=>{let name=prompt('Name this lighting look:');if(!name?.trim())return;saved.profiles=saved.profiles||[];saved.profiles.push(currentProfile(name.trim().slice(0,48)));persist();renderProfiles();showToast('Profile saved on this PC.')};
  $('#export-profiles').onclick=()=>{const blob=new Blob([JSON.stringify({version:2,userSets:palettes.slice(firstUser),profiles:saved.profiles||[]},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='urx-glow-profiles.json';a.click();URL.revokeObjectURL(a.href)};$('#import-profiles').onclick=()=>$('#profile-file').click();$('#profile-file').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text()),incoming=Array.isArray(d)?d:d.profiles;if(!Array.isArray(incoming))throw Error('That file does not contain URX profiles.');if(Array.isArray(d.userSets))d.userSets.forEach(restoreSet);renderPalettes();saved.profiles=[...(saved.profiles||[]),...incoming.filter(p=>p&&typeof p.name==='string')];persist();renderProfiles();showToast('Profiles imported.')}catch(x){showToast(x.message,true)}e.target.value=''};
  const defaults={zoom:1,gap:0,offset:0,vertical:0,rotation:0,mirror:false};
  const layout={...defaults};
  const matrix=$('#matrix'),ctx=matrix.getContext('2d');
  matrix.width=48;matrix.height=18;
  const surface=Array.from({length:matrix.width*matrix.height},(_,i)=>[224*(i%matrix.width)/(matrix.width-1),10+50*Math.floor(i/matrix.width)/(matrix.height-1)]);
  const nearest=surface.map(([x,y])=>{
    let best=Infinity,index=0;
    ledCoords.forEach(([u,v],i)=>{const d=(u-x)**2+2*(v-y)**2;if(d<best){best=d;index=i}});
    return index;
  });
  let physical,field;
  function transform(points){
    const fold=n=>1-Math.abs(1-((n%2)+2)%2);
    const angle=layout.rotation*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
    return points.map(([x,y])=>{
      const u=(x/224-.5)*layout.zoom*(layout.mirror?-1:1),v=((y-10)/50-.5)*layout.zoom;
      return [224*fold(.5+(u*c-v*s+layout.offset/100)*mix.repeats),10+50*fold(.5+u*s+v*c+layout.vertical/100)];
    });



  }
  function refreshLayout(source){
    for(const key of Object.keys(defaults)){
      const input=$('#'+key);
      if(key==='mirror'){input.checked=source.mirror===true;layout.mirror=input.checked;continue}
      input.value=Number.isFinite(source[key])?source[key]:defaults[key];
      layout[key]=+input.value;
      $('#'+key+'-value').textContent=input.value;
    }
    physical=transform(ledCoords);field=transform(surface);
  }

  for(const key of Object.keys(defaults))$('#'+key).oninput=e=>{
    refreshLayout({...layout,[key]:key==='mirror'?e.target.checked:+e.target.value});syncParam(key,layout[key]);syncPad();if($('#mix-mirror'))$('#mix-mirror').checked=layout.mirror;persist();
  };
  function pattern(id,i,now,points=physical){
    const reactive=CorePatterns.catalog[id][1]==='Reactive';
    const [hex,b,sat]=CorePatterns.render(id,i,reactive?now:clockOffset+now*rate(),points,reactive?rate():1,state.pressed,gradientAt,state.audioBins);

    return [sat?blendHex(hex,'#ffffff',sat):hex,b];
  }
  const activeEffect=()=>effects.find(e=>e[1]===state.selectedEffect);
  const bank=saved.mixes && typeof saved.mixes==='object' ? {...saved.mixes} : {};
  const theme=()=>Prism.catalog[state.selectedEffect-3000];
  const validHex=c=>typeof c==='string'&&/^#[a-f0-9]{6}$/i.test(c);
  const bounded=(v,d,min,max)=>Number.isFinite(v)?Math.min(max,Math.max(min,v)):d;
  const hostSlots=[...Array.from({length:14},(_,i)=>i),...Array.from({length:15},(_,i)=>i+15),
    31,34,...Array.from({length:13},(_,i)=>35+i),49,50,51,4,51,80,64,91,36];
  function settings(src={}){
    const spec=theme(),colors=src?.colors;
    return {
      colors:Array.isArray(colors)&&[5,10].includes(colors.length)&&colors.every(validHex)?colors.slice():spec?.colors.slice(),
      shape:spec?.controls.map(([,d,lo,hi],i)=>Math.round(bounded(src?.shape?.[i],d,lo,hi))),
      sharpness:bounded(src?.sharpness,PaletteCurve.defaultSharpness,0,100),
      decay:bounded(src?.decay,1550,200,4000),spread:bounded(src?.spread,100,35,200),idle:bounded(src?.idle,3,0,60),
      phase:bounded(src?.phase,0,0,100),cycle:bounded(src?.cycle,0,-100,100),
      repeats:Math.round(bounded(src?.repeats,1,1,8)),
      dots:Math.round(bounded(src?.dots,0,0,40)),radius:bounded(src?.radius,6,1,24),
      dotSpeed:bounded(src?.dotSpeed,30,0,100),dotColor:validHex(src?.dotColor)?src.dotColor:'#ffffff',
      dotX:bounded(src?.dotX,50,0,100),dotY:bounded(src?.dotY,50,0,100)
    };
  }
  let mix=settings(),mixTab='motion',clockOffset=0;
  refreshLayout(saved.layout||defaults);
  const rate=()=>state.speed*1.466/112;
  function remember(){
    if(!activeEffect())return;
    bank[state.selectedEffect]={mix:structuredClone(mix),layout:{...layout},speed:state.speed,
      brightness:state.brightness,boost:state.boost,palette:state.selectedPalette,
      custom:state.customColour,stops:paletteStops().slice()};
  }
  function recall(reset=false){
    const entry=reset?null:bank[state.selectedEffect];
    mix=settings(entry?.mix);
    clockOffset=0;
    state.speed=bounded(entry?.speed,112,0,255);
    state.boost=entry?.boost??true;
    if(activeEffect()?.[4]==='studio'){
      state.brightness=state.studioBrightness=bounded(entry?.brightness,255,0,255);
    }else if(entry||reset)state.brightness=bounded(entry?.brightness,255,0,255);
    state.selectedPalette=paletteIndex(entry?.palette??(state.selectedEffect===1200?20:19));
    state.customColour=validHex(entry?.custom)?entry.custom:'#e6a995';
    palettes[18][1]=Array(5).fill(state.customColour);
    if(entry&&!entry.mix?.colors){
      mix.colors=undefined;
      if(validSet(['saved',entry.stops])&&entry.stops.join()!==paletteStops().join())mix.colors=entry.stops.slice();
    }
    refreshLayout(entry?.layout||defaults);
    renderPalettes();
    syncControls();
    renderMixer();
  }
  function control(label,key,val,lo,hi,onChange,step=1){
    const box=document.createElement('div');
    box.innerHTML='<label class="mix-param"><span></span><input type="number"></label><input type="range">';
    box.querySelector('span').textContent=label;
    const [num,slider]=box.querySelectorAll('input');
    for(const el of [num,slider]){
      Object.assign(el,{min:lo,max:hi,step,value:val});
      el.setAttribute('aria-label',label+(el===num?' value':''));
      el.dataset.param=key;
      el.oninput=()=>{
        if(!el.validity.valid||!el.value)return;
        (el===num?slider:num).value=el.value;
        onChange(+el.value);syncPad();
        renderKeyboard();drawField();persist();
      };
      el.onchange=()=>{num.value=slider.value};
    }
    $('#mix-params').append(box);
  }
  function linked(label,key){
    const src=$('#'+key);
    control(label,key,+src.value,+src.min,+src.max,v=>{
      src.value=v;src.dispatchEvent(new Event('input'));
    },+src.step||1);
  }
  function syncPad(){
    const pad=$('#xy-pad');
    if(!pad)return;
    const dots=mixTab==='dots';
    pad.style.setProperty('--px',(dots?mix.dotX:layout.offset+50)+'%');
    pad.style.setProperty('--py',(dots?mix.dotY:layout.vertical+50)+'%');
  }
  function positionPad(dots){
    const pad=document.createElement('div');
    pad.id='xy-pad';pad.title=dots?'Drag the centre of the orbit':'Drag to set both offsets';
    $('#mix-params').append(pad);
    function drag(event){
      const rect=pad.getBoundingClientRect();
      const percent=f=>Math.round(100*Math.min(1,Math.max(0,f)));
      const x=percent((event.clientX-rect.left)/rect.width),y=percent((event.clientY-rect.top)/rect.height);
      if(dots){
        mix.dotX=x;mix.dotY=y;syncParam('dotX',x);syncParam('dotY',y);
      }else{
        refreshLayout({...layout,offset:x-50,vertical:y-50});
        syncParam('offset',layout.offset);syncParam('vertical',layout.vertical);
      }
      syncPad();renderKeyboard();drawField();
    }
    pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);drag(e)};
    pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))drag(e)};
    pad.onlostpointercapture=persist;
    syncPad();
  }
  function renderMixer(){
    lastTime=undefined;
    const fx=activeEffect(),host=fx?.[4]==='studio',spec=theme();
    const colors=$('#mix-colors'),params=$('#mix-params');
    $('#mix-title').textContent=fx?.[0]||'Per-key lighting';
    colors.replaceChildren();params.replaceChildren();
    $('#mix-tabs').hidden=colors.hidden=!host;
    $('#transition-control').hidden=!host||state.selectedEffect===1000;
    if(host)showTransition();
    $('#mix-reset').hidden=!fx;
    $('#mix-note').textContent=host?'Saved locally for this effect · Live output via USB':'Firmware controls the animation on the board.';
    if(!host){
      if(!fx){params.textContent='Choose a motion or use Per-key colour.';return}
      const i=nativeEffects.indexOf(fx);
      if(i>4)linked('Firmware speed','speed');
      linked('Brightness','brightness');
      params.insertAdjacentHTML('beforeend','<p>Switch to a Studio version to edit colours, position and dots. Keep the app open for live effects.</p><button id="to-studio">Edit in Studio →</button>');
      $('#to-studio').onclick=()=>selectEffect(1000+hostSlots[i]);
      return;
    }
    paletteStops().forEach((c,i)=>{
      const label=document.createElement('label');
      label.innerHTML='<input type="color"><input type="text" maxlength="7" spellcheck="false">';
      const [picker,hex]=label.querySelectorAll('input');
      picker.setAttribute('aria-label','Colour '+(i+1));
      hex.setAttribute('aria-label','Hex '+(i+1));
      picker.value=c;hex.value=c.toUpperCase();
      picker.oninput=()=>{
        mix.colors=paletteStops().slice();mix.colors[i]=picker.value;hex.value=picker.value.toUpperCase();
        showTransition();updatePaletteLabel();const chosen=$('.palette-card.selected');
        chosen?.classList.remove('selected');chosen?.setAttribute('aria-pressed','false');
        renderKeyboard();drawField();persist();
      };
      hex.onchange=()=>{
        const h='#'+hex.value.trim().replace(/^#/,'');
        if(validHex(h)){picker.value=h;picker.oninput()}
        else{hex.value=picker.value.toUpperCase();showToast('Enter six hex digits.',true)}
      };
      colors.append(label);
    });
    for(const b of $$('#mix-tabs button'))b.setAttribute('aria-pressed',String(b.dataset.tab===mixTab));
    const knob=(label,key,lo=0,hi=100)=>control(label,key,mix[key],lo,hi,v=>mix[key]=v);
    if(mixTab==='motion'){
      if(![1000,1001,1002,1003,1004].includes(state.selectedEffect))linked('Effect speed','speed');
      spec?.controls.forEach(([name,,lo,hi],i)=>control(name,'shape'+i,mix.shape[i],lo,hi,v=>mix.shape[i]=v));
      if(fx[5].startsWith('key-')){
        control('Fade after release · ms','decay',mix.decay,200,4000,v=>mix.decay=v,50);
        knob('Spread %','spread',35,200);knob('Idle glow %','idle',0,60);
      }
      if(fx[3]==='Reactive')$('#mix-note').textContent='Type with Studio focused or tap the preview keys to test.';
      if(state.selectedEffect!==1000){
        knob('Palette offset %','phase');
        knob('Colour speed ±','cycle',-100);
      }
      if(state.selectedEffect===1000)$('#mix-note').textContent='Off is a black canvas. Add moving lights in Dots.';
      if(state.selectedEffect===3009)$('#mix-note').textContent='Tint mix at zero uses the palette average. For a live screen average, use Screen sync.';
    }else if(mixTab==='position'){
      positionPad(false);
      linked('X offset %','offset');linked('Y offset %','vertical');linked('Rotation °','rotation');
      control('Horizontal repeats','repeats',mix.repeats,1,8,v=>{mix.repeats=v;refreshLayout(layout)});
      linked('Scale','zoom');linked('Dark gap %','gap');
      params.insertAdjacentHTML('beforeend','<label class="mix-param">Mirror horizontally<input id="mix-mirror" type="checkbox"></label>');
      $('#mix-mirror').checked=layout.mirror;
      $('#mix-mirror').onchange=()=>$('#mirror').click();
    }else{
      positionPad(true);
      knob('Number of dots','dots',0,40);knob('Dot size','radius',1,24);knob('Dot speed','dotSpeed');
      knob('Orbit centre X %','dotX');knob('Orbit centre Y %','dotY');
      params.insertAdjacentHTML('beforeend','<label class="mix-param">Dot colour<input type="color" id="dot-color"></label>');
      $('#dot-color').value=mix.dotColor;
      $('#dot-color').oninput=e=>{mix.dotColor=e.target.value;renderKeyboard();drawField();persist()};
      $('#mix-note').textContent='Independent orbit layer · Set dots to zero to switch it off.';
    }
  }
  for(const b of $$('#mix-tabs button'))b.onclick=()=>{mixTab=b.dataset.tab;renderMixer()};
  $('#mix-reset').onclick=()=>{
    recall(true);persist();renderKeyboard();drawField();
    if(state.connected){
      $('#brightness').dispatchEvent(new Event('input'));
      if(activeEffect()?.[4]==='native')$('#speed').dispatchEvent(new Event('input'));
    }
  };
  function syncParam(key,value){
    for(const input of $$('[data-param="'+key+'"]'))if(document.activeElement!==input)input.value=value;
  }

  function describe(){
    const fx=activeEffect(),custom=fx?.[4]==='studio';
    $('#preview-name').textContent=fx?.[0]||'Per-key lighting';
    $('#test-key').hidden=fx?.[3]!=='Reactive';
    $('#boost').disabled=fx?.[4]!=='studio';
    $('#fx-name').textContent=fx?.[0]||'Per-key lighting';
    $('#fx-info').textContent=fx?.[4]==='studio'?fx[2]+' · '+(fx[3]==='Reactive'?'Type with Studio focused':'USB streaming'):'Keyboard mode · illustrative preview';
    $('#geometry').hidden=!custom;
    $('#map-tab').disabled=!custom;
    if(!custom)tabs(false);
  }
  function tabs(map){
    $('#map-options').hidden=!map;$('#fx-options').hidden=map;
    $('#map-tab').setAttribute('aria-pressed',String(map));$('#fx-tab').setAttribute('aria-pressed',String(!map));
  }
  $('#map-tab').onclick=()=>tabs(true);$('#fx-tab').onclick=()=>tabs(false);
  $('#layout-reset').onclick=()=>{refreshLayout({...layout,offset:0,vertical:0,rotation:0,mirror:false});mix.repeats=1;refreshLayout(layout);renderMixer();persist()};
  $('#show-keys').onclick=e=>{
    const p=$('.keyboard-panel');p.hidden=!p.hidden;$('.stage').hidden=!p.hidden;e.target.textContent=p.hidden?'Keyboard preview':'Effect canvas';renderKeyboard();drawField();
  };
  $('#console-toggle').onclick=()=>{$('#console-log').hidden=!$('#console-log').hidden};
  function drawField(){
    if($('.stage').hidden||$('#page-studio').hidden||document.hidden)return;
    const now=performance.now(),fx=activeEffect(),id=fx?.[5]?.startsWith('core-')?Number(fx[5].slice(5)):-1;
    const dense=(id>=0||fx?.[3]==='Prism')&&fx?.[3]!=='Reactive'&&id!==164&&!state.screenColors;
    const frame=ctx.createImageData(matrix.width,matrix.height);
    const cells=new Map();
    for(let i=0;i<surface.length;i++){
      const k=dense?i:nearest[i];
      if(!cells.has(k)){
        let rgb;
        if(dense||(!state.screenColors&&fx?.[4]==='studio')){
          const [c,b]=effectCell(k,now,fx[5],dense?field:physical);
          rgb=frameRgb(c,b);
        }else rgb=channels(previewColor(k,now));
        cells.set(k,rgb);
      }
      frame.data.set(cells.get(k),i*4);frame.data[i*4+3]=255;
    }
    ctx.putImageData(frame,0,0);
    if(!$('#console-log').hidden)$('#console-log').textContent=$('#preview-status').textContent+' · '+$('#footer-message').textContent;
  }
  const presets=$('#preset-choice');
  function listPresets(){
    presets.replaceChildren(new Option('Load a saved look…',''));
    (saved.profiles||[]).forEach((p,i)=>presets.add(new Option(p.name,String(i))));
  }
  presets.onchange=()=>{if(presets.value!=='')useProfile(saved.profiles[+presets.value])};
  $('#preset-add').onclick=()=>$('#save-profile').click();
  $('#preset-save').onclick=()=>{
    if(!presets.value)return $('#save-profile').click();
    const i=+presets.value;saved.profiles[i]=currentProfile(saved.profiles[i].name);
    persist();renderProfiles();presets.value=String(i);showToast('Preset updated.');
  };
  $('#preset-delete').onclick=()=>{
    if(!presets.value||!confirm('Delete this preset?'))return;
    saved.profiles.splice(+presets.value,1);persist();renderProfiles();
  };
  $('#fx-reset').onclick=()=>{
    $('#mix-reset').click();
  };
  // Use physical key codes when available so Shift + 1, for example, still lights 1.
  const codeLabels={Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',
    Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Space:'Space',PageUp:'Pg↑',PageDown:'Pg↓'};
  function keyIndex(e){
    const labels={Backspace:'⌫',Delete:'Del',CapsLock:'Caps',Control:'Ctrl',Meta:'Win',' ':'Space',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',PageUp:'Pg↑',PageDown:'Pg↓',Escape:'Esc'};
    const name=codeLabels[e.code]||(/^(Key[A-Z]|Digit[0-9])$/.test(e.code)?e.code.slice(-1):labels[e.key]||e.key);
    return e.location===2&&keys.includes(name)?keys.lastIndexOf(name):keys.findIndex(k=>k.toLowerCase()===name.toLowerCase());
  }
  function fireKey(i,preview=false){
    const now=performance.now();
    if(!preview)state.pressed.set(i,now);
    CorePatterns.tap(i,now);KeyLight.tap(i,now,preview);
    lastTime=undefined;
    if(activeEffect()?.[3]==='Reactive'){renderKeyboard();drawField()}
  }
  function clearReaction(){
    state.pressed.clear();KeyLight.clear();CorePatterns.clearTaps();lastTime=undefined;
  }
  $('#test-key').onclick=()=>fireKey(keys.indexOf('G'),true);
  window.addEventListener('keydown',e=>{
    if(e.repeat||e.isComposing||e.target.closest?.('textarea,select,[contenteditable="true"],input:not([type=range]):not([type=checkbox])'))return;
    const i=keyIndex(e);if(i<0)return;
    fireKey(i);
  });
  window.addEventListener('keyup',e=>{
    const i=keyIndex(e);
    if(i>=0&&state.pressed.delete(i))KeyLight.release(i,performance.now());
  });
  window.addEventListener('blur',()=>{state.pressed.clear();KeyLight.release(null,performance.now())});
  renderEffects();renderPalettes();renderKeyboard();renderKeys();renderProfiles();syncControls();setConnection(false);$('#screen-source-picker').hidden=!window.urxDesktop?.isDesktop;if(!window.urxDesktop?.isDesktop)$('#screen-status').textContent='Choose a display in the browser prompt when you start capture.';$('#screen-smoothing').value=state.screenSmoothing;$('#screen-smoothing-value').textContent=state.screenSmoothing+'%';$('#screen-mode').value=state.screenMode;if(window.urxDesktop?.isDesktop)refreshScreenSources();
  if(window.urxDesktop?.isDesktop){const note=$('#notice')?.lastElementChild;if(note)note.textContent+=' The Windows app keeps lighting active when minimized or closed to the tray; use the tray menu Quit option to stop it.'}
  if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js?build=24').catch(()=>{});
  if(saved.selectedEffect!==undefined){if(saved.selectedEffect>=1216&&saved.selectedEffect<=1515){showToast('The previous effect was retired. Choose one from New 300.');saved.selectedEffect=0}state.selectedEffect=effects.some(e=>e[1]===saved.selectedEffect)?saved.selectedEffect:1200;state.selectedPalette=paletteIndex(saved.selectedPalette);state.customColour=saved.customColour??'#e6a995';if(state.selectedPalette===18)palettes[18][1]=Array(5).fill(state.customColour);state.studioBrightness=saved.studioBrightness??255;state.boost=saved.boost!==false;state.brightness=activeEffect()?.[4]==='studio'?state.studioBrightness:(saved.brightness??255);state.speed=saved.speed??112;state.musicRhythm=saved.musicRhythm??'gradient';state.musicAmplitude=saved.musicAmplitude??50;state.musicBackground=saved.musicBackground??'white';state.musicBackgroundBrightness=saved.musicBackgroundBrightness??100;state.screenSmoothing=saved.screenSmoothing??68;state.screenMode=saved.screenMode??'map';if(saved.hueSat?.length===COUNT)state.hueSat=saved.hueSat;if(saved.keyBrightness?.length===COUNT)state.keyBrightness=saved.keyBrightness;mix=settings(bank[state.selectedEffect]?.mix);if(bank[state.selectedEffect]&&!bank[state.selectedEffect].mix?.colors)mix.colors=undefined;refreshLayout(layout);renderEffects();syncControls();renderPalettes();renderKeyboard();renderKeys();if(effects.find(x=>x[1]===state.selectedEffect)?.[4]==='studio')startStream()}
  else startStream();
  renderMixer();
  drawField();setInterval(drawField,66);
})();
