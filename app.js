document.getElementById("year").textContent = new Date().getFullYear();
fetch("/api/me").then(r => r.ok ? r.json() : null).then(user => {
  if (!user) return;
  const account = document.getElementById("account");
  account.innerHTML = `<span class="discord-btn small" style="cursor:default">مرحباً، ${escapeHtml(user.username)}</span> <a class="ghost-btn" style="padding:10px 13px" href="/api/logout">خروج</a>`;
}).catch(() => {});
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
