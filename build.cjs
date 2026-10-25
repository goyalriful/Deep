const esbuild = require('esbuild');
const fs = require('fs');
esbuild.buildSync({entryPoints:['src/App.jsx'],bundle:true,minify:true,outfile:'assets/app.js',define:{'process.env.NODE_ENV':'"production"'}});
const css = fs.readFileSync('assets/app.css','utf8');
const js = fs.readFileSync('assets/app.js','utf8').replace(/<\/script/gi,'<\\/script');
fs.writeFileSync('index.html',fs.readFileSync('index.template.html','utf8').replace('__CSS__',()=>css).replace('__JS__',()=>js));
console.log('Built standalone index.html');
