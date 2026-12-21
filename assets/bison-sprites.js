/* Shared pixel sprite renderer. All variants converge to the same final sprite. */
(function(root){
const variants={fluffy:{label:"Fluffy",fur:"#98683f",light:"#c3915d",dark:"#69462f"},tiny:{label:"Tiny",fur:"#b17c50",light:"#e0ae76",dark:"#805437"},shaggy:{label:"Shaggy",fur:"#674635",light:"#926a48",dark:"#453027"}};
function stage(value){return Math.min(4,Math.floor(Math.max(0,Number(value)||0)/20))}
function draw(g,x,y,scale,variant,level,options={}){
 const s=Math.max(0,Math.min(4,Math.floor(level))),v=variants[variant]||variants.fluffy,metal=s===4,dir=options.dir===-1?-1:1,step=options.step||0;
 const p=metal?{fur:"#5b6877",light:"#9daab5",dark:"#303c4b"}:v;
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(scale*dir,scale);
 function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 const tiny=!metal&&variant==="tiny",shaggy=!metal&&variant==="shaggy";
 r(-29,-7,8,4,p.dark);r(-24,-15,34,25,p.fur);
 r(tiny?-15:-19,tiny?-20:-24,tiny?24:29,tiny?26:30,p.light);
 if(!metal&&!tiny){r(-22,-20,7,9,p.light);r(-13,-27,17,5,p.light);r(-8,-28,8,3,p.light)}
 r(5,-15,22,25,p.dark);r(8,-20,17,8,p.dark);
 r(6,-26,5,9,"#e8d9b6");r(2,-26,8,3,"#e8d9b6");r(23,-25,7,4,"#e8d9b6");r(22,-25,4,10,"#e8d9b6");
 r(19,-9,tiny?6:5,tiny?6:5,s>=2?"#ff4949":"#231e18");r(19,-9,1,1,"#fff");r(19,3,11,8,metal?"#768493":"#b98c6c");
 if(shaggy){r(8,-20,18,8,p.light);r(10,-12,4,8,p.light);r(15,-12,4,5,p.light);r(-20,-8,5,14,p.dark)}
 [-19,-8,9,19].forEach((a,i)=>r(a,7,7,10+(i%2?step:-step),p.dark));
 if(s>=1){r(-13,-12,14,10,"#71848b");r(-10,-9,8,2,s>=2?"#ff6158":"#b2e5b0")}
 if(s>=2){r(3,-19,7,12,"#a3acb1");r(9,7,7,10+step,"#7d8a90");r(18,-10,8,1,"#ff6a60")}
 if(s>=3){r(-24,-15,9,23,"#667580");r(-19,-24,12,9,"#8997a1");r(-8,-29,3,10,"#79858d");r(-10,-30,7,3,"#ff5555");r(19,7,7,10-step,"#84919a")}
 if(metal){r(-18,-18,26,19,"#46525f");r(-15,-14,20,3,"#e35a53");r(7,-13,17,2,"#a7b4c0");r(19,-9,5,5,"#ff3434")}
 g.restore();
}
root.BisonSprites={variants,stage,draw};
})(globalThis);
