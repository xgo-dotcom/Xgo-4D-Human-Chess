
const fs=require("fs"),path=require("path");let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL",m))};
const dir=__dirname,html=fs.readFileSync(path.join(dir,"index.html"),"utf8");
ok(fs.readdirSync(dir).length===9,"9 files");
for(const s of["Xgo 4D Human Chess","v1000.0","A$20/month","By Joel Garland","Time Portal","How it works — picture guide","AI-generated illustration","not a photograph","no real online","All Rights Reserved","Ground Plaza","Sky Board","Portal Board","Timeline","Sound"])
 ok(html.includes(s),"includes "+s);
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,"")),"no external urls except Stripe/PayPal subscription");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'), 'subscription-only Stripe+PayPal buttons present');
const icon=fs.readFileSync(path.join(dir,"icon.webp"));
ok(html.includes("data:image/webp;base64,"+icon.toString("base64")),"icon embedded byte-for-byte");
const logic=html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const mod={exports:{}};new Function("module","exports",logic)(mod,mod.exports);
const L=mod.exports,b=L.startBoard();
let count=0;for(const l of b)for(const r of l)for(const p of r)if(p)count++;
ok(count===32,"32 human pieces");
ok(b[0][7][4].t==="k"&&b[0][0][3].t==="q","king/queen setup");
const wm=L.legalMoves(b,"w");ok(wm.length>=20,"white opening moves "+wm.length);
ok(wm.some(m=>m.z===0&&m.Z===1),"pawn can climb layer");
ok(L.portalMoves(b,"w").length>0,"portal moves exist");
ok(L.portalMoves(b,"w").every(m=>m.portal&&m.X===m.x&&m.Y===m.y&&m.Z!==m.z),"portal same square other layer");
// rook slides up layers
const rb=Array.from({length:3},()=>Array.from({length:8},()=>Array(8).fill(null)));
rb[0][7][0]={t:"r",c:"w"};rb[0][7][7]={t:"k",c:"w"};rb[2][0][7]={t:"k",c:"b"};
ok(L.legalMoves(rb,"w").some(m=>m.Z===2&&m.X===0&&m.Y===7),"rook climbs to layer 3");
// knight leaps between layers
rb[0][7][0]={t:"n",c:"w"};
ok(L.legalMoves(rb,"w").some(m=>m.Z===1),"knight leaps layer");
// bishop diagonal between layers
rb[0][7][0]={t:"b",c:"w"};
ok(L.legalMoves(rb,"w").some(m=>m.Z===2&&m.X===2&&m.Y===5),"bishop 3D diagonal");
// check detection
rb[0][7][0]={t:"q",c:"w"};rb[0][0][7]={t:"k",c:"b"};rb[2][0][7]=null;
ok(L.attacked(rb,"b")===true,"queen gives check up file");
ok(L.attacked(rb,"w")===false,"white not in check");
// bot returns legal move + portal token use path
for(const d of["easy","normal","hard"]){const m=L.botMove(b,d,3);ok(!!m,"bot "+d);
 ok(L.legalMoves(b,"b").concat(L.portalMoves(b,"b")).some(x=>x.x===m.x&&x.y===m.y&&x.z===m.z&&x.X===m.X&&x.Y===m.Y&&x.Z===m.Z),"bot move legal "+d)}
ok(L.evaluate(b)===0,"start material level");
ok(L.QUIZ.length===4&&L.QUIZ.every(q=>q.o[q.a]),"quiz valid");
for(const id of["board","mini","scrub","portal","hint","undo","newGame","sound","diff","moves","quizBox"])
 ok(html.includes('id="'+id+'"'),"id "+id);

// bottom horizontal scroll wheel (no left rail)
ok(!/rail/i.test(html),"no left rail markup/css/js");
ok(!html.includes("margin-left:74px"),"content not offset by rail");
for(const s of['class="dock" id="dock"',"position:fixed;left:0;right:0;bottom:0","overflow-x:auto","overflow-y:hidden","-webkit-overflow-scrolling:touch","touch-action:pan-x","main{width:100%","padding:14px 14px 118px",".dock button span{display:inline",".dock button.active", 'addEventListener("wheel"',"e.preventDefault();dock.scrollLeft+=e.deltaY","{passive:false}",'scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})',"aria-current"])
 ok(html.includes(s),"dock includes "+s);
const pages=[...html.matchAll(/\["(play|guide|rules|time|history|quiz|help)","[^"]+","([^"]+)"\]/g)];
ok(pages.length===7,"7 dock icons, got "+pages.length);
for(const m of pages)ok(html.includes('<section id="'+m[1]+'"'),"separate page for "+m[2]);
ok(new Set(pages.map(m=>m[1])).size===7,"dock pages unique");
console.log(pass+" passed, "+fail+" failed");process.exit(fail?1:0);
