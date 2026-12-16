const crypto = require("node:crypto");
function sign(value,secret){return crypto.createHmac("sha256",secret).update(value).digest("base64url");}
module.exports=(req,res)=>{
  const raw=(req.headers.cookie||"").split(";").map(x=>x.trim()).find(x=>x.startsWith("rb_session="));
  if(!raw)return res.status(401).json({error:"Not signed in"});
  const parts=raw.slice("rb_session=".length).split(".");
  if(parts.length!==2 || !process.env.SESSION_SECRET)return res.status(401).json({error:"Invalid session"});
  const expected=sign(parts[0],process.env.SESSION_SECRET);
  const a=Buffer.from(parts[1]),b=Buffer.from(expected);
  if(a.length!==b.length || !crypto.timingSafeEqual(a,b))return res.status(401).json({error:"Invalid session"});
  try{const user=JSON.parse(Buffer.from(parts[0],"base64url").toString());if(user.exp<Date.now())return res.status(401).json({error:"Session expired"});res.setHeader("Cache-Control","no-store");res.json({id:user.id,username:user.username,avatar:user.avatar,isOwner:user.id===process.env.ADMIN_DISCORD_ID});}catch{return res.status(401).json({error:"Invalid session"});}
};
