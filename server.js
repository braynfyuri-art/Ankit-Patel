const express=require("express");
const http=require("http");
const {Server}=require("socket.io");
const path=require("path");
const app=express(), server=http.createServer(app), io=new Server(server,{cors:{origin:"*"}});
app.use(express.static(path.join(__dirname,"public")));
const players=new Map();
const PORT=process.env.PORT||3000;
function spawn(){return {x:(Math.random()-.5)*700,z:(Math.random()-.5)*700}}
io.on("connection",s=>{
 s.on("join",d=>{
  const p=spawn(); players.set(s.id,{id:s.id,name:(d&&d.name)||"Player",x:p.x,z:p.z,hp:100,armor:50,kills:0});
 });
 s.on("move",d=>{
  const p=players.get(s.id); if(!p)return;
  p.x=Math.max(-430,Math.min(430,p.x+(Number(d.x)||0)));
  p.z=Math.max(-430,Math.min(430,p.z+(Number(d.z)||0)));
 });
 s.on("shoot",d=>{
  const a=players.get(s.id); if(!a)return;
  let best=null,bd=55;
  for(const [id,b] of players){if(id===s.id)continue;
   const dx=b.x-a.x,dz=b.z-a.z,dist=Math.hypot(dx,dz);
   if(dist<bd){best=b;bd=dist}
  }
  if(best){best.hp-=25;if(best.hp<=0){a.kills++;best.hp=100;const q=spawn();best.x=q.x;best.z=q.z} io.to(s.id).emit("hit",{hp:a.hp})}
 });
 s.on("disconnect",()=>players.delete(s.id));
});
setInterval(()=>io.emit("snapshot",{players:[...players.values()]}),50);
server.listen(PORT,()=>console.log("PRAYAGRAJ BATTLE server on "+PORT));
