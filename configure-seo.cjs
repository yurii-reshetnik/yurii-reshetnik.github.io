const fs=require('node:fs'),path=require('node:path');
const base=process.argv[2]?.replace(/\/$/,'');
if(!base||!/^https:\/\/[^\s<>"]+$/.test(base))throw new Error('Usage: node configure-seo.cjs https://YOUR-USERNAME.github.io');
const root=__dirname, pages=['index.html','biography.html','academic.html','professional.html','sources.html','media.html','chnu-profile.html','chnu-lecture.html','chnu-internship.html','chnu-fintech.html','chnu-digital-finance.html','chnu-education-program.html','defep.html','uman.html','nuk-council.html','nuk-lecture.html','odesa.html'];
const url=(en,page)=>base+'/'+(en?'en/':'')+(page==='index.html'?'':page);
const list=[];
for(const en of [false,true])for(const page of pages){
const name=(en?'en/':'')+page, f=path.join(root,name);
let html=fs.readFileSync(f,'utf8');
const a=url(false,page), b=url(true,page), current=en?b:a;
const markup='<!-- SEO_URLS --><link rel="canonical" href="'+current+'"><link rel="alternate" hreflang="uk" href="'+a+'"><link rel="alternate" hreflang="en" href="'+b+'"><link rel="alternate" hreflang="x-default" href="'+a+'"><meta property="og:url" content="'+current+'">'+(fs.existsSync(path.join(root,'assets/portrait.webp'))?'<meta property="og:image" content="'+base+'/assets/portrait.webp">':'')+'<!-- SEO_END -->';
html=html.replace(/<!-- SEO_URLS -->(?:[\s\S]*?<!-- SEO_END -->)?/,markup);fs.writeFileSync(f,html);list.push('<url><loc>'+current+'</loc></url>');
}
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+list.join('')+'</urlset>\n');
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
console.log('Configured SEO for '+base+' ('+list.length+' pages)');
