/* Cutscene 01: shared cinematic canvas, no live state mutations. */
(function(root){
const portrait=new Image();portrait.src="assets/baby-bison.webp";
const shots=[
{end:5,tag:"FERMILAB / PRESENT DAY",lines:["Fermilab has been home to bison for decades.","This year, CMSDAS is getting a slightly different one."]},
{end:11,tag:"BISON INITIALIZATION",lines:["Meet BISON. An experimental AI companion","learning particle physics alongside you."]},
{end:16,tag:"ONE SCHOOL / ONE BISON",lines:["Over the next three days, you'll help it grow.","All of you. Together."]},
{end:22,tag:"BETWEEN SCHOOL ACTIVITIES",lines:["Visit BISON and interact with it.",""]},
{end:29,tag:"GLOBAL EVENTS",lines:["At special events, the entire school plays together,","unlocking abilities and deciding what BISON becomes."]},
{end:34,tag:"THE FUTURE IS YOURS",lines:["Your decisions will change its future.","And yours."]},
{end:40,tag:"BISON",lines:["","Can I be a bison?"]}
];
const ending=[{end:5,tag:"BISON",lines:["Hello, world. I have four legs.","Is this useful for particle physics?"]},{end:9,tag:"NARRATOR",lines:["Congratulations.","You are now collectively responsible for a bison."]},{end:15,tag:"INCOMING PACKAGE",lines:["BISON: That's strange.","I haven't sent anything yet."]}];
function draw(g,time,variant,after=false){
const seq=after?ending:shots;let i=seq.findIndex(s=>time<s.end);if(i<0)i=seq.length-1;const q=seq[i],start=i?seq[i-1].end:0,u=Math.max(0,Math.min(1,(time-start)/(q.end-start)));
if(!after&&i===6&&portrait.complete&&portrait.naturalWidth){g.save();g.imageSmoothingEnabled=false;g.drawImage(portrait,0,0,960,540);g.restore();return "BISON — Can I be a bison?";}
const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const txt=(s,x,y,size,c="#e7edf0",align="left")=>{g.font=(size>=28?"700 ":"500 ")+size+"px system-ui";g.textAlign=align;g.fillStyle=c;g.fillText(s,x,y)};
let sky=g.createLinearGradient(0,0,0,410);sky.addColorStop(0,"#193f59");sky.addColorStop(.6,"#d2a875");sky.addColorStop(1,"#425f42");g.fillStyle=sky;g.fillRect(0,0,960,540);
g.save();g.translate(480,240);let z=1+u*.09;g.scale(z,z);g.translate(-480,-240);
for(let j=0;j<15;j++){let x=j*75-40,h=25+(j*37)%90;r(x,350-h,62,h,"#496254")}
r(0,350,960,190,"#344d38");for(let j=0;j<120;j++){let x=(j*137)%960,y=352+(j*71)%180;r(x,y,3,7,j%2?"#54774b":"#82945d")}
for(let side of [0,1]){let x=330+side*210;r(x,90,90,260,"#c2c0aa");r(x+8,75,74,15,"#d9d2b9");for(let j=0;j<12;j++)r(x+12,105+j*19,66,9,"#4e7788")}
r(420,155,120,195,"#5c8995");for(let j=0;j<10;j++)r(425,163+j*18,110,3,"#a7b6ac");
if(!after&&(i===1||i===2||i===4||i===5||i===6)||after&&i===2){
r(160,75,640,310,"#101b20");r(172,87,616,286,"#172b29");let rows=after?["INCOMING PACKAGE","Sender ........ BISON","Origin ........ 2057","Contents ...... Software update","Delivery ...... Pending"]:i===4?["GLOBAL EVENTS","SHARED INPUT  >  COLLECTIVE RESULT","NEW CAPABILITIES  >  SHARED WORLD"]:i===5?["FUTURE TIMELINE","BISON  <---------------->  BIS-NET","COMMUNITY AUTHORIZATION REQUIRED"]:i===6?["AVATAR REQUEST","Awaiting community selection..."]:["Initializing BISON...","Knowledge ........ General","Physics experience  None","Publications ...... 0","Human supervisors . Entire CMSDAS"];
rows.forEach((line,j)=>{if(u>.08*j)txt(line,205,135+j*42,j===0?26:20,after?"#e6ad83":"#b6dfbf")});
}else if(after){BisonSprites.draw(g,420+u*90,335,3.2,variant,0,{step:Math.round(Math.sin(time*8)*2)})}
else if(i===3){r(330,245,300,112,"#243a30");["Pet","Feed","cowsay"].forEach((v,j)=>{r(345+j*90,280,80,44,"#54735b");txt(v,385+j*90,308,15,"#e6ead5","center")})}
else {r(430,270,100,72,"#c2c0aa");r(440,280,80,48,"#172b29");txt("_",480,310,24,"#b6dfbf","center");r(470,342,20,12,"#a7b6ac")}
g.restore();let vign=g.createRadialGradient(480,240,170,480,240,580);vign.addColorStop(0,"transparent");vign.addColorStop(1,"#000b");g.fillStyle=vign;g.fillRect(0,0,960,540);r(0,0,960,54,"#05070b");r(0,410,960,130,"#05070b");txt(q.tag,35,34,17,"#b8dcb6");txt(q.lines[0],480,453,25,"#f3f0e8","center");txt(q.lines[1],480,488,21,"#d2dce1","center");let fade=Math.max(0,1-u*9,(u-.92)*10);if(fade>0)r(0,54,960,356,"rgba(0,0,0,"+Math.min(1,fade)+")");return q.tag+" — "+q.lines.join(" ");
}
root.BirthFilm={shots,ending,draw};
})(globalThis);
