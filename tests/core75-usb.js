// Run in an isolated browser test page after app.js. No physical HID access.
(async()=>{
  const keyboard=Object.assign(new EventTarget(),{
    productName:'URX Core75',vendorId:0x36b0,productId:0x3130,opened:true,
    collections:[{usagePage:0xff60,usage:0x61}]
  });
  const reads=[];
  function receive(bytes){
    const event=new Event('inputreport');
    keyboard.dispatchEvent(Object.assign(event,{device:keyboard,reportId:0,data:new DataView(bytes.buffer)}));
  }
  keyboard.sendReport=async(report,request)=>{
    const reply=request.slice();
    reads.push([...request.slice(0,5)].join(','));
    if(request[0]===1) reply[2]=13;
    else if(request[1]===3)reply[3]=[0,175,1,115][request[2]];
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
  document.title='PASS Core75 USB '+reads.length+' reports';
})().catch(error=>document.title='FAIL '+error.message);
