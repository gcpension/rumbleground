// Copies the web game (../public) into www/ for the native app.
// - the service worker is left out: the app ships its files inside the bundle
// - Firebase (online play) is loaded from the live site, because /__/firebase/* only exists on Firebase Hosting
const fs=require("fs"),path=require("path");
const SITE="https://krav-hadgalim.web.app";
const src=path.join(__dirname,"..","public"),dst=path.join(__dirname,"www");
fs.rmSync(dst,{recursive:true,force:true});
fs.cpSync(src,dst,{recursive:true,filter:p=>!/(^|[\\/])(sw\.js|stats\.html)$/.test(p)});
const ix=path.join(dst,"index.html");
let h=fs.readFileSync(ix,"utf8");const n=(h.match(/src="\/__\/firebase\//g)||[]).length;
h=h.replace(/src="\/__\/firebase\//g,'src="'+SITE+'/__/firebase/');fs.writeFileSync(ix,h);
console.log("www ready:",fs.readdirSync(dst).length,"entries; firebase scripts pointed at the live site:",n);
