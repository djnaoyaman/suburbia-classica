'use strict';
const {readFileSync}=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const read=f=>readFileSync(URLForFile(f),'utf8');
function URLForFile(file){return require('node:path').join(__dirname,'..',file)}
const loader=read('mina-measure.js');
const host='https://djnaoyaman.github.io',consent='mina:consent:suburbia_classica:v1';
function target(){return {listeners:{},addEventListener(e,fn){(this.listeners[e]??=[]).push(fn)},fire(e,arg={}){(this.listeners[e]||[]).forEach(fn=>fn(arg))},append(...xs){(this.elements??=[]).push(...xs)},setAttribute(k,v){this[k]=v},focus(){},textContent:''}}
function store(entries={}){return {entries,getItem(k){return this.entries[k]??null},setItem(k,v){this.entries[k]=v}}}
function mock(path,config={}){
 const location=new URL(path,host);
 const panel=target(),tags=[],doc=Object.assign(target(),{cookie:'',prerendering:false,head:{appendChild(s){tags.push(s)}},querySelector(x){return x==='[data-mina-consent]'?panel:null},createElement(tag){return Object.assign(target(),{tag})}});
 const env=Object.assign(target(),{URL,URLSearchParams,location,document:doc,navigator:{},localStorage:store({[consent]:'granted'}),sessionStorage:store()},config);
 env.window=env.self=env.top=env;
 vm.createContext(env);
 function run(){vm.runInContext(loader,env);}
 run();run();
 const events=()=>JSON.parse(JSON.stringify((env.dataLayer||[]).filter(x=>x[0]==='event').map(x=>[x[1],x[2]])));
 function click(href,extra={}){const anchor={href:{baseVal:href},getAttribute(k){return k==='href'?href:null},hasAttribute(){return false}};doc.fire('click',{target:{closest(){return anchor}},...extra})}
 return {env,doc,panel,events,tags,click}
}
const root='/suburbia-classica/', map=read('sitemap.xml');
const pages=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>new URL(x[1]).pathname);
const ids=new Set();
for(const p of [...pages,root+'index.html']){
 const s=mock(p+'?example=PRIVATE_VALUE#PRIVATE_VALUE');
 assert.equal(s.tags.length,1);
 assert.equal(s.tags[0].src,'https://www.googletagmanager.com/gtm.js?id=GTM-5C8NB8QH');
 assert.equal(s.tags[0].referrerPolicy,'no-referrer');
 s.env.fire('pageshow');s.env.fire('popstate');s.doc.fire('visibilitychange');
 s.doc.fire('input',{target:{value:'PRIVATE_VALUE'}});s.click('https://example.com/?q=PRIVATE_VALUE');
 assert.equal(s.events().length,p.startsWith(root+'songs/')&&!p.endsWith('/index.html')?2:1);
 const [ev,params]=s.events()[0];
 assert.equal(ev,'page_view');assert.equal(params.site_id,'suburbia_classica');assert.equal(params.site_category,'music');assert.equal(params.content_group,'music_guide');
 assert.equal(params.page_location,host+(p===root+'index.html'?root:p));assert.equal(params.page_referrer,'');assert.equal(params.send_to,'G-H8FLV1B8H1');
 assert.equal(params.content_id,p===root+'songs/index.html'?'song_index':(p.slice(p.lastIndexOf('/')+1).replace(/\.html$/,'')||'index'));
 ids.add(params.content_id);
 assert(!JSON.stringify(s.env.dataLayer).includes('PRIVATE_VALUE'));
 assert.equal(s.env.dataLayer[0][2].ad_storage,'denied');
 assert.equal(s.env.dataLayer[1][1].send_page_view,false);
}
assert.equal(ids.size,79);
const blocked=[
 ...['search.html','japan.html','japan/','japan/index.html','404.html','staging/index.html','?preview=1','?qa=1','?test=true','?mina_no_track=1','?gtm_debug=1'].map(p=>[root+p]),
 ['/'],['/kentaro-ballpark/'],['http://127.0.0.1:8000'+root],['http://djnaoyaman.github.io'+root],['https://example.org'+root],
 [root,{navigator:{webdriver:true}}],[root,{'ga-disable-G-H8FLV1B8H1':true}],[root,{navigator:{globalPrivacyControl:true}}],[root,{navigator:{doNotTrack:'1'}}],[root,{gtag(){}}],[root,{google_tag_manager:{}}],[root,{localStorage:store()}],[root,{localStorage:store({[consent]:'denied'})}],[root,{localStorage:store({[consent]:'granted','mina:production':'1'})}],[root,{sessionStorage:store({mina_internal:'1'})}],[root,{localStorage:{getItem(){throw Error('denied')}}}]];
for(const [path,opts] of blocked){
 const s=mock(path,opts);
 assert.equal(s.events().length,0,path);assert.equal(s.tags.length,0,path);
}
for(const p of pages){
 const html=read(p.slice(root.length)||'index.html');
 assert.equal((html.match(/data-mina-consent/g)||[]).length,1);
 assert.equal((html.match(/src="\/suburbia-classica\/mina-measure.js"/g)||[]).length,1);
 assert(!/googletagmanager|google-analytics|gtag\(|noindex/i.test(html));
}
assert(!/googletagmanager|google-analytics|gtag\(|data-mina-consent|mina-measure/i.test(read('404.html')));
const player=mock(root+'#/song/fur-elise');
assert.deepEqual(player.events().map(ev=>ev[0]),['page_view','music_article_view']);
assert.equal(player.events()[0][1].page_location,host+root+'songs/fur-elise.html');
player.env.fire('hashchange');
assert.equal(player.events().length,2);
player.env.location.hash='#/song/moonlight';
player.env.fire('hashchange');
assert.equal(player.events().length,4);
assert(player.env.minaTrack('music_play',{item_id:'moonlight',search_term:'PRIVATE_VALUE'}));
assert(!player.env.minaTrack('music_play',{item_id:'PRIVATE_VALUE'}));
assert(!JSON.stringify(player.events()).includes('PRIVATE_VALUE'));
player.env.location.hash='#/timeline';
player.env.fire('hashchange');
assert.equal(player.events().length,6);
player.env.location.hash='#/';
player.env.fire('hashchange');
assert.equal(player.events().length,7);
player.env.location.hash='#/?q=PRIVATE_VALUE';
player.env.fire('hashchange');
assert.equal(player.events().length,7);
const s=mock(root,{localStorage:store()});
assert.equal(s.events().length,0);
s.panel.elements[0].fire('click');
const b=s.panel.elements[1].elements.filter(x=>x.tag==='button');
b[0].fire('click');
assert.equal(s.events().length,1);assert.equal(s.env.localStorage.getItem(consent),'granted');
b[1].fire('click');
assert.equal(s.events().length,1);assert(s.env['ga-disable-G-H8FLV1B8H1']);assert.equal(s.env.localStorage.getItem(consent),'denied');
const st=mock(root);st.env.localStorage.setItem(consent,'denied');st.env.fire('storage');assert(st.env['ga-disable-G-H8FLV1B8H1']);
const failure=mock(root);failure.tags[0].onerror();assert(failure.env['ga-disable-G-H8FLV1B8H1']);
console.log('PASS: 79 unique pages plus index.html alias, 1 PV per page, '+blocked.length+' exclusions, denial/failure. All tests offline.');
