// Run in an isolated browser test page after app.js. No physical HID access.
(async()=>{
  const keyboard=Object.assign(new EventTarget(),{
    productName:'URX Core75',vendorId:0x36b0,productId:0x3130,opened:true,
    collections:[{usagePage:0xff60,usage:0x61}]
  });
  let batch=[],lastFrame;
  let frames=0,peak=0,deviceMode=1;
  keyboard.close=async()=>{keyboard.opened=false};
  keyboard.open=async()=>{keyboard.opened=true};const seen=new Set(),reads=[];
  function receive(bytes){
    const event=new Event('inputreport');
    keyboard.dispatchEvent(Object.assign(event,{device:keyboard,reportId:0,data:new DataView(bytes.buffer)}));
  }
  keyboard.sendReport=async(report,request)=>{
    if(request[0]===7&&request[1]===0){
      if(request[2]===1&&request[3]===0)batch=[];
      batch.push(...request);
      if(request[2]===2&&request[3]===81)lastFrame=batch.join();
      if(request[2]===2)peak=Math.max(peak,...request.slice(5));
      if(request[2]===1&&request[3]===0){frames++;seen.add(request[5]+','+request[6])}return;
    }
    const reply=request.slice();
    reads.push([...request.slice(0,5)].join(','));
    if(request[0]===1) reply[2]=13;
    else if(request[1]===3)reply[3]=[0,175,deviceMode,115][request[2]];
    else if(request[2]===3)reply.set([8,0,3,1,1,0,0,0]);
    else{
      const stale=request.slice();stale[3]++;receive(stale);
      reply.fill(156,5);
    }
    receive(reply);
  };
  Object.defineProperty(navigator,'hid',{value:{getDevices:async()=>[keyboard]}});
  await document.querySelector('#connect-usb').onclick();
  const message=document.querySelector('.toast')?.textContent;
  if(!reads.includes('8,0,3,0,1')||!reads.includes('8,0,1,78,4')||
     !reads.includes('8,0,2,81,1')||reads.length!==16||
     message!=='Core75 connected over USB.'||document.querySelector('#brightness').value!=='175')
    throw Error(message+' / reports '+reads.length);
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  if(document.querySelectorAll('.cap').length!==82)throw Error('keyboard layout');
  Object.defineProperty(document,'hidden',{value:true});
  document.dispatchEvent(new Event('visibilitychange'));
  for(const color of ['Purple','Gold','Pink']){
    const before=frames;
    await document.querySelector('[aria-label="'+color+'"]').onclick();
    await wait(550);
    if(frames-before<3)throw Error(color+' frame count '+(frames-before));
  }
  if(seen.size!==3)throw Error('colours '+[...seen]);
  const $=selector=>document.querySelector(selector);
  const all=()=>document.querySelectorAll('[data-effect]').length;
  const icons=[...document.querySelectorAll('.effect-card .effect-art')];
  if(icons.length!==all()||icons.some(icon=>icon.children.length!==5||icon.outerHTML!==icons[0].outerHTML))
    throw Error('Effect cards must share one five-bar icon');
  if(all()!==685)throw Error('catalogue size '+all());
  if(!reads.includes('7,3,1,255,0'))throw Error('Studio brightness not sent');
  for(const shade of ['white','pink']){
    peak=0;await $('#pick-'+shade).onclick();await wait(350);
    if(peak!==255)throw Error(shade+' peak '+peak);
  }
  $('[data-filter="New 300"]').click();
  if(all()!==300)throw Error('expansion filter '+all());
  if($('[data-effect="1216"]')||$('[data-effect="1515"]'))throw Error('retired effects present');
  const newCard=$('[data-effect="2000"]');
  await newCard.onclick();
  await wait(300);
  if(!$('#preview-name').textContent.includes('Newton Cradle'))throw Error('preview name');
  if($('.live-desk').getBoundingClientRect().top>$('.effects-panel').getBoundingClientRect().top)throw Error('preview position');
  $('#show-keys').click();
  if($('.stage').hidden)throw Error('canvas toggle');
  $('#show-keys').click();
  if($('.keyboard-panel').hidden)throw Error('board toggle');
  $('#boost').click();
  if($('#boost').checked)throw Error('midtones');
  $('[data-filter="All"]').click();
  await $('[data-effect="2299"]').onclick();
  await wait(250);
  if(!$('#preview-name').textContent.includes('Chasing Shadows'))throw Error('last effect');
  $('#brightness').value='222';$('#brightness').dispatchEvent(new Event('input'));
  await wait(200);
  await $('#disconnect').onclick();
  deviceMode=255;reads.length=0;
  await $('#connect-usb').onclick();
  if(reads[16]!=='7,3,1,222,0'||$('#brightness').value!=='222')throw Error('reconnect brightness '+reads[16]);
  $('[data-filter="Prism"]').click();
  if(all()!==24)throw Error('Prism count');
  const select=id=>$('[data-effect="'+id+'"]').onclick();
  const change=(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))};
  const param=k=>$('input[type=range][data-param="'+k+'"]');
  await select(3011);
  change(param('speed'),0);
  async function assertUSBChange(action,label){
    await wait(180);
    const before=lastFrame;
    action();
    await wait(180);
    if(!lastFrame||before===lastFrame)throw Error(label+' did not change USB output');
  }
  await assertUSBChange(()=>change(param('shape0'),7),'Comet count');
  await assertUSBChange(()=>change($('#mix-colors input'), '#ff00dd'),'Palette');
  $('[data-tab="position"]').click();
  change(param('offset'),-22);
  await assertUSBChange(()=>change(param('rotation'),45),'Rotation');
  $('[data-tab="dots"]').click();
  await assertUSBChange(()=>change(param('dots'),9),'Dot layer');
  change(param('dotSpeed'),72);
  await wait(350);
  const n=frames;
  await select(3012);
  if(param('shape0').value!=='7'||param('speed').value==='0')throw Error('leaked settings');
  change(param('shape0'),13);
  await select(3011);
  if($('#mix-colors input').value!=='#ff00dd'||param('speed').value!=='0'||param('shape0').value!=='7')throw Error('motion recall');
  $('[data-tab="dots"]').click();
  if(param('dots').value!=='9'||param('dotSpeed').value!=='72')throw Error('dots recall');
  $('[data-tab="position"]').click();
  if(param('rotation').value!=='45'||param('offset').value!=='-22')throw Error('position recall');
  await wait(350);
  if(frames<n+3)throw Error('Prism streaming stopped');
  $('#mix-reset').click();
  if(param('offset').value!=='0')throw Error('reset');
  await select(3012);
  if(param('shape0').value!=='13')throw Error('reset changed another effect');
  await select(3000);
  change(param('speed'),0);
  change($('#palette-sharpness'),0);
  await assertUSBChange(()=>change($('#palette-sharpness'),100),'Sharpness');
  $('[data-filter="Reactive"]').click();
  if(all()<24)throw Error('Missing key responses');
  await select(4000);
  change(param('decay'),800);
  await assertUSBChange(()=>$('#test-key').click(),'Preview tap');
  await wait(1000);
  await assertUSBChange(()=>document.querySelectorAll('.cap')[41].click(),'Virtual key');
  if($('#page-studio').hidden)throw Error('Virtual tap left preview');
  await select(4001);
  if(param('decay').value!=='1550')throw Error('Release settings leaked');
  await select(4000);
  if(param('decay').value!=='800')throw Error('Release recall');
  $('[data-filter="Prism"]').click();
  await select(3000);
  if($('#palette-sharpness').value!=='100')throw Error('Sharpness recall');
  document.title='PASS '+frames+' frames '+[...seen];
})().catch(error=>document.title='FAIL '+error.message);
