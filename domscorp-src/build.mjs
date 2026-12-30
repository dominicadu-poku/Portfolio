// Builds index.html from apps.json. Run: node build.mjs <site folder> [public address for a preview]
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
const [,,site,base='']=process.argv, here=path.dirname(fileURLToPath(import.meta.url));
const apps=JSON.parse(fs.readFileSync(path.join(here,'apps.json'),'utf8'));
const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const label={web:'Browser',android:'Android',windows:'Windows'}, list=(a,t='ul')=>`<${t}>${a.map(x=>`<li>${h(x)}</li>`).join('')}</${t}>`;
for(const a of apps) if(a.file){const b=fs.readFileSync(path.join(site,'downloads',a.file));a.sha=crypto.createHash('sha256').update(b).digest('hex');a.size=b.length<1e6?Math.round(b.length/1e3)+' KB':(b.length/1e6).toFixed(1).replace('.0','')+' MB'}
const act=a=>a.soon?'<span class="soon">No download yet</span>':a.file?`<a class="go" href="${base}downloads/${a.file}" download>Download <small>${a.size}</small></a>`:`<a class="go" href="${/^https/.test(a.open)?a.open:base+a.open}">${h(a.button)}</a>`;
const facts=a=>[label[a.on[0]],a.version&&a.on[0]!=='web'&&'Version '+a.version,a.beta&&'Beta',a.soon&&'In testing'].filter(Boolean).join(', ');
// Pictures are small WebP files with fixed sizes, so the page never jumps. The first three load at once.
const pic=(a,i)=>{const load=i<3?'':' loading="lazy"';
 if(a.phone)return `<img class="ph" src="img/${a.shot}-440.webp" width="440" height="774" alt=""${load} decoding="async">`;
 if(a.shot)return `<img${a.full?' class="full"':''} src="img/${a.shot}-800.webp" srcset="img/${a.shot}-480.webp 480w, img/${a.shot}-800.webp 800w" sizes="(max-width:640px) 86vw, (max-width:1000px) 42vw, 360px" width="800" height="500" alt=""${load} decoding="async">`;
 return `<img class="ic" src="img/${a.icon}" width="112" height="112" alt="">`};
const tile=(a,i)=>`<li class="card" data-on="${a.on}" data-find="${h([a.name,a.kind,a.line,...a.about,label[a.on[0]]].join(' ').toLowerCase())}" style="--l:${a.tint[0]};--d:${a.tint[1]}">
<div class="pic">${pic(a,i)}</div>
<div class="txt"><p class="facts">${h(facts(a))}</p><h3><button type="button" data-open="${a.id}">${h(a.name)}</button></h3><p>${h(a.line)}</p></div><div class="acts">${act(a)}<span class="more" aria-hidden="true">Details</span></div></li>`;
const dlg=a=>`<dialog id="${a.id}" aria-labelledby="h-${a.id}" style="--l:${a.tint[0]};--d:${a.tint[1]}"><header><img src="img/${a.icon}" alt="" width="56" height="56" loading="lazy"><div><h2 id="h-${a.id}">${h(a.name)}</h2><p>${h(facts(a))}</p></div><button type="button" class="x" aria-label="Close">×</button></header><div class="body"><p class="lead">${h(a.line)}</p>${list(a.about)}<h3>Good to know</h3>${list(a.know)}${a.steps?`<h3>How to install</h3>${list(a.steps,'ol')}`:''}${a.needs?`<p class="facts">Needs ${h(a.needs)}.</p>`:''}${a.sha?`<details><summary>Check the file is genuine</summary><p>SHA-256 of ${h(a.file)}:</p><code>${a.sha}</code></details>`:''}</div><footer>${act(a)}<button type="button" class="copy" data-link="${a.id}">Copy link</button></footer></dialog>`;
const out=fs.readFileSync(path.join(here,'template.html'),'utf8').replace('<!--TILES-->',()=>apps.map(tile).join('\n')).replace('<!--DIALOGS-->',()=>apps.map(dlg).join('\n')).replaceAll('<!--N-->',apps.length).replace('<!--PREVIEW-->',base?'<p class="preview">Preview. The buttons open the live site.</p>':'');
fs.writeFileSync(path.join(site,'index.html'),out);
