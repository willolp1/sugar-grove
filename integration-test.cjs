const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),E=require('./engine.js'),path=require('node:path');
const load=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
class Element{constructor(){this.children=[];this.dataset={};this.style={};this.attrs={};this.listeners={};this.classList={add:(n)=>this.className+=' '+n,remove:n=>this.className=(this.className||'').replace(n,'')};this.offsetWidth=40}
append(e){this.children.push(e)}setAttribute(k,v){this.attrs[k]=v}addEventListener(k,f){this.listeners[k]=f}showModal(){this.open=true}close(){this.open=false}closest(){return this}setPointerCapture(){}}
const key='sugar-grove-v1';
function app(saved=new Map()){let nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)};get('fill').parentNode=new Element();let sandbox={Grove:E,document:{getElementById:get,createElement:()=>new Element()},localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)},navigator:{},location:{protocol:'file:'},matchMedia:()=>({matches:true}),setTimeout:(f)=>{queueMicrotask(f);return 1},clearTimeout:()=>{},console};vm.createContext(sandbox);vm.runInContext(load('game.js'),sandbox);return {get,saved,run:s=>vm.runInContext(s,sandbox),state:()=>JSON.parse(saved.get(key))}}
(async()=>{
let x=app();assert.equal(x.get('board').children.length,64);let initial=x.state();
let pair=E.possible(initial.board);x.get('hint').onclick();assert.equal(x.get('board').children.filter(t=>t.className.includes('hinted')).length,2);
await x.run('attempt('+pair.join(',')+')');let after=x.state();assert(after.score>initial.score);assert.equal(after.moves,initial.moves-1);
let bad;for(let a=0;a<64&&!bad;a++)for(let b of [a+1,a+8])if(E.adjacent(a,b)){let board=after.board.slice();E.swap(board,a,b);if(!E.matches(board).length){bad=[a,b];break}}
await x.run('attempt('+bad.join(',')+')');assert.deepEqual(x.state(),after);
let y=app(x.saved);assert.deepEqual(y.state(),after);
y.get('help').onclick();assert(y.get('modal').open);y.get('modal-primary').onclick();assert(!y.get('modal').open);
y.get('restart').onclick();y.get('modal-primary').onclick();assert.equal(y.state().score,0);assert.equal(y.state().best,after.best);
let h=E.possible(y.state().board),a=h[0],b=h[1],dx=b-a===1?30:0,dy=b-a===8?30:0,board=y.get('board'),target=board.children[a];
board.listeners.pointerdown({target,isPrimary:true,button:0,preventDefault(){},clientX:0,clientY:0,pointerId:1});
board.listeners.pointermove({pointerId:1,clientX:dx,clientY:dy});board.listeners.pointerup({pointerId:1});
for(let i=0;i<100&&y.run('busy');i++)await Promise.resolve();
assert(y.state().score>0);assert(!y.run('busy'));
let winning={...E.fresh(),score:900};let z=app(new Map([[key,JSON.stringify(winning)]]));assert(z.get('modal').open);z.get('modal-primary').onclick();assert.equal(z.state().level,2);
let losing={...E.fresh(),moves:0};z=app(new Map([[key,JSON.stringify(losing)]]));assert(z.get('modal').open);z.get('modal-primary').onclick();assert.equal(z.state().moves,24);
console.log('PASS: application state, rendering 64 simulated DOM tile buttons, hints, valid and rejected swap, pointer swipe handler, reload, help, restart, win and retry.');
const handlers={},stored=new Map(),cache={addAll:async files=>{for(const f of files){const name=f==='./'?'index.html':f.slice(2);assert(fs.existsSync(path.join(__dirname,name)),name);stored.set(f,load(name.endsWith('.png')?'manifest.webmanifest':name))}},match:async k=>stored.get(typeof k==='string'?k:k.url.split('/sugar-grove/').pop().replace(/^/,'./'))};
let oldDeleted=false,scope='https://willolp1.github.io/sugar-grove/';let sw={self:{registration:{scope},addEventListener:(type,f)=>handlers[type]=f,skipWaiting:()=>{},clients:{claim:()=>{}}},location:{origin:'https://willolp1.github.io'},caches:{open:async()=>cache,keys:async()=>['sugar-grove-cache-v0','other-app-cache'],delete:async k=>{assert.equal(k,'sugar-grove-cache-v0');oldDeleted=true}},URL,Response,fetch:async()=>{throw Error('offline')}};
vm.runInNewContext(load('sw.js'),sw);let pending;const ev={waitUntil:p=>pending=p};handlers.install(ev);await pending;assert.equal(stored.size,10);handlers.activate(ev);await pending;assert(oldDeleted);handlers.fetch({request:{method:'GET',url:scope,mode:'navigate'},respondWith:p=>pending=p});assert((await pending).includes('Sugar Grove'));handlers.fetch({request:{method:'GET',url:scope+'style.css'},respondWith:p=>pending=p});assert((await pending).includes('.tile'));
const manifest=JSON.parse(load('manifest.webmanifest'));assert.equal(manifest.display,'standalone');assert.equal(manifest.scope,'./');for(const i of manifest.icons){const b=fs.readFileSync(path.join(__dirname,i.src));assert.equal(b.readUInt32BE(16),+i.sizes.split('x')[0]);assert.equal(b.readUInt32BE(20),+i.sizes.split('x')[1])}console.log('PASS: simulated service worker precache, stale cache cleanup, offline HTML and CSS response, manifest and PNG dimensions.');
})().catch(e=>{console.error(e);process.exit(1)});
