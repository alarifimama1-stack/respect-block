module.exports=(req,res)=>{res.setHeader("Set-Cookie","rb_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0");res.writeHead(302,{Location:"/"});res.end();};
