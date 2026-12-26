// Builds index.html from apps.json. Run: node build.mjs <site folder> [public address for a preview]
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const [,,site,base='']=process.argv, here=path.dirname(new URL(import.meta.url).pathname);
const apps=JSON.parse(fs.readFileSync(path.join(here,'apps.json'),'utf8'));
const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const label={web:'Any browser',android:'Android',windows:'Windows'}, list=(a,t='ul')=>`<${t}>${a.map(x=>`<li>${h(x)}</li>`).join('')}</${t}>`;
for(const a of apps) if(a.file){const b=fs.readFileSync(path.join(site,'downloads',a.file));a.sha=crypto.createHash('sha256').update(b).digest('hex');a.size=b.length<1e6?Math.round(b.length/1e3)+' KB':(b.length/1e6).toFixed(1).replace('.0','')+' MB'}
const act=a=>a.soon?'<span class="soon">No download yet</span>':a.file?`<a class="go" href="${base}downloads/${a.file}" download>Download <small>${a.size}</small></a>`:`<a class="go" href="${/^https/.test(a.open)?a.open:base+a.open}">${h(a.button)}</a>`;
const facts=a=>[label[a.on[0]],a.version&&(a.on[0]==='web'?'':'Version '+a.version),a.beta&&'Beta',a.soon&&'In testing'].filter(Boolean).join(' · ');
const tile=a=>`<li class="tile ${a.fit||'screen'}" data-on="${a.on}" data-find="${h([a.name,a.kind,a.line,...a.about,label[a.on[0]]].join(' ').toLowerCase())}" style="--c:${a.colour};view-transition-name:t-${a.id}">
<div class="pic"><img src="img/${a.img}" alt="" loading="lazy"></div>
<div class="txt"><h3><button type="button" data-open="${a.id}">${h(a.name)}</button></h3><p>${h(a.line)}</p><p class="facts">${h(facts(a))}</p><div class="acts">${act(a)}<span class="more" aria-hidden="true">Details</span></div></div></li>`;
const dlg=a=>`<dialog id="${a.id}" aria-labelledby="h-${a.id}" style="--c:${a.colour}"><header><img src="img/${a.icon}" alt="" width="64" height="64"><div><h2 id="h-${a.id}">${h(a.name)}</h2><p>${h(facts(a))}</p></div><button type="button" class="x" aria-label="Close">×</button></header><div class="body"><p class="lead">${h(a.line)}</p>${list(a.about)}<h3>Good to know</h3>${list(a.know)}${a.steps?`<h3>How to install</h3>${list(a.steps,'ol')}`:''}${a.needs?`<p class="facts">Needs ${h(a.needs)}.</p>`:''}${a.sha?`<details><summary>Check the file is genuine</summary><p>SHA-256 of ${h(a.file)}:</p><code>${a.sha}</code></details>`:''}</div><footer>${act(a)}<button type="button" class="copy" data-link="${a.id}">Copy link</button></footer></dialog>`;
const out=fs.readFileSync(path.join(here,'template.html'),'utf8').replace('<!--TILES-->',()=>apps.map(tile).join('\n')).replace('<!--DIALOGS-->',()=>apps.map(dlg).join('\n')).replaceAll('<!--N-->',apps.length).replace('<!--PREVIEW-->',base?'<p class="preview">Preview. The buttons work once the site is published.</p>':'');
fs.writeFileSync(path.join(site,'index.html'),out);
