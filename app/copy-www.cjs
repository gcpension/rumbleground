// Copies the web game (../public) into www/ for the native app. The service worker is left out: the app ships its files inside the bundle.
const fs=require("fs"),path=require("path");
const src=path.join(__dirname,"..","public"),dst=path.join(__dirname,"www");
fs.rmSync(dst,{recursive:true,force:true});
fs.cpSync(src,dst,{recursive:true,filter:p=>!/(^|[\\/])(sw\.js|stats\.html)$/.test(p)});
console.log("www ready:",fs.readdirSync(dst).length,"entries");
