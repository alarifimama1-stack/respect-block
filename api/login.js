const crypto = require("node:crypto");
module.exports = (req, res) => {
  const { DISCORD_CLIENT_ID, DISCORD_REDIRECT_URI } = process.env;
  if (!DISCORD_CLIENT_ID || !DISCORD_REDIRECT_URI) return res.status(500).send("Discord settings are not configured yet.");
  const state = crypto.randomBytes(24).toString("hex");
  res.setHeader("Set-Cookie", `rb_oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`);
  const params = new URLSearchParams({client_id:DISCORD_CLIENT_ID,response_type:"code",redirect_uri:DISCORD_REDIRECT_URI,scope:"identify",state});
  res.writeHead(302,{Location:`https://discord.com/oauth2/authorize?${params.toString()}`});
  res.end();
};
