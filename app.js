/* ===== BiteCount: data layer (localStorage acts as the database) ===== */
const K='bitecount_db_v3', KS='bitecount_session_v2', KC='bitecount_cart_v2', KT='bitecount_theme';
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const fmt12=t=>{const[h,m]=t.split(':').map(Number);return((h+11)%12+1)+':'+pad(m)+' '+(h<12?'AM':'PM')};
const peso=n=>'₱'+Number(n).toLocaleString('en-PH');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STAT=['Placed','Preparing','Ready','Picked up'];
const sc=s=>s.replace(' ','');
const COLORS=[['#E65100','Orange'],['#2E7D32','Green'],['#6D4C41','Brown'],['#B23A48','Red'],['#00796B','Teal'],['#5E4B8B','Purple']];
const defSettings=(g='',m='')=>({cutoff:'09:30',accepting:true,ignoreClock:true,capacity:15,slots:['11:30','11:45','12:00','12:15','12:30','12:45','13:00'],payments:{cash:true,gcash:g,maya:m}});

function seed(){
  const t=today();
  const db={nextNo:1,
    users:[
      {id:1,name:'Demo Student',email:'student@demo.ph',password:'student123',role:'student'},
      {id:2,name:'Lita Cabrera',email:'owner@demo.ph',password:'owner123',role:'owner'},
      {id:3,name:'Maria Santos',email:'maria@demo.ph',password:'maria123',role:'student'},
      {id:4,name:'Jun Reyes',email:'jun@demo.ph',password:'jun123',role:'student'},
      {id:5,name:'Ana Lim',email:'ana@demo.ph',password:'ana123',role:'student'},
      {id:6,name:'Ramon Dela Cruz',email:'snack@demo.ph',password:'snack123',role:'owner'},
      {id:7,name:'Joy Villareal',email:'cool@demo.ph',password:'cool123',role:'owner'}],
    shops:[
      {id:1,ownerId:2,name:"Nanay Lita's Kitchen",desc:'Home-style Filipino lunch plates, cooked fresh every morning.',tags:['Meals','Rice and Extras'],color:'#E65100',settings:defSettings('0917 123 4567','0918 123 4567')},
      {id:2,ownerId:6,name:'Banilad Snack Corner',desc:'Merienda favorites and quick bites between classes.',tags:['Snacks','Sandwiches'],color:'#2E7D32',settings:defSettings('0917 222 3344','')},
      {id:3,ownerId:7,name:'Cool Down Corner',desc:'Cold drinks and halo-halo for hot afternoons.',tags:['Drinks','Desserts'],color:'#00796B',settings:defSettings('','0919 555 6677')}],
    menu:[
      {id:1,shopId:1,name:'Chicken Adobo with Rice',category:'Meals',price:65,limit:40,available:true,featured:true,desc:'Soy-vinegar braised chicken with steamed rice.'},
      {id:2,shopId:1,name:'Pork Sinigang',category:'Meals',price:70,limit:30,available:true,featured:false,desc:'Sour tamarind broth, pork, kangkong and radish, with rice.'},
      {id:3,shopId:1,name:'Tinolang Manok',category:'Meals',price:65,limit:30,available:true,featured:false,desc:'Ginger chicken soup with sayote and malunggay, with rice.'},
      {id:4,shopId:1,name:'Beef Tapsilog',category:'Meals',price:75,limit:25,available:true,featured:false,desc:'Beef tapa, garlic rice and a fried egg.'},
      {id:5,shopId:1,name:'Lechon Kawali with Puso',category:'Meals',price:80,limit:20,available:true,featured:true,desc:'Crispy pork belly with hanging rice.'},
      {id:6,shopId:2,name:'Pancit Canton',category:'Snacks',price:45,limit:0,available:true,featured:true,desc:'Stir-fried noodles with vegetables.'},
      {id:7,shopId:2,name:'Vegetable Lumpia (4 pcs)',category:'Snacks',price:35,limit:0,available:true,featured:false,desc:'Crispy spring rolls with sweet chili dip.'},
      {id:8,shopId:2,name:'Banana Cue',category:'Snacks',price:15,limit:0,available:true,featured:false,desc:'Caramelized saba banana on a stick.'},
      {id:9,shopId:3,name:'Buko Juice',category:'Drinks',price:25,limit:0,available:true,featured:false,desc:'Fresh coconut water with strips of meat.'},
      {id:10,shopId:3,name:'Iced Tea',category:'Drinks',price:20,limit:0,available:true,featured:false,desc:'House-brewed, lightly sweet.'},
      {id:11,shopId:3,name:'Halo-halo',category:'Desserts',price:50,limit:20,available:true,featured:true,desc:'Shaved ice, sweet beans, leche flan and ube.'},
      {id:12,shopId:1,name:'Pork BBQ Skewers with Rice',category:'Meals',price:70,limit:30,available:true,featured:false,desc:'Two grilled pork skewers glazed in sweet marinade, with rice.'},
      {id:13,shopId:1,name:'Crispy Fried Chicken with Rice',category:'Meals',price:75,limit:30,available:true,featured:true,desc:'Golden fried chicken thigh and steamed rice.'},
      {id:14,shopId:1,name:'Pork Sisig with Rice',category:'Meals',price:85,limit:20,available:true,featured:false,desc:'Sizzling chopped pork with onions and calamansi.'},
      {id:15,shopId:1,name:'Bicol Express',category:'Meals',price:70,limit:20,available:true,featured:false,desc:'Pork in spicy coconut milk and chili, with rice.'},
      {id:16,shopId:1,name:'Paksiw na Bangus',category:'Meals',price:65,limit:15,available:true,featured:false,desc:'Milkfish simmered in vinegar and ginger, with rice.'},
      {id:17,shopId:1,name:'Plain Rice',category:'Rice and Extras',price:15,limit:0,available:true,featured:false,desc:'One cup of steamed rice.'},
      {id:18,shopId:1,name:'Garlic Rice',category:'Rice and Extras',price:20,limit:0,available:true,featured:false,desc:'Fried rice with toasted garlic.'},
      {id:19,shopId:1,name:'Fried Egg',category:'Rice and Extras',price:15,limit:0,available:true,featured:false,desc:'Sunny-side up or over easy.'},
      {id:20,shopId:2,name:'Siomai (4 pcs)',category:'Snacks',price:30,limit:0,available:true,featured:true,desc:'Steamed pork dumplings with soy-calamansi dip.'},
      {id:21,shopId:2,name:'Turon (2 pcs)',category:'Snacks',price:20,limit:0,available:true,featured:false,desc:'Banana and jackfruit in crisp caramelized wrapper.'},
      {id:22,shopId:2,name:'Cheese Fries',category:'Snacks',price:40,limit:0,available:true,featured:false,desc:'Crinkle fries with cheese powder.'},
      {id:23,shopId:2,name:'Fish Balls (cup)',category:'Snacks',price:20,limit:0,available:true,featured:false,desc:'Street-style with sweet and spicy sauce.'},
      {id:24,shopId:2,name:'Kikiam (5 pcs)',category:'Snacks',price:25,limit:0,available:true,featured:false,desc:'Fried fish and pork rolls with dip.'},
      {id:25,shopId:2,name:'Siopao Asado',category:'Buns and Sandwiches',price:30,limit:30,available:true,featured:false,desc:'Steamed bun with sweet pork filling.'},
      {id:26,shopId:2,name:'Ham and Cheese Sandwich',category:'Buns and Sandwiches',price:35,limit:25,available:true,featured:false,desc:'Toasted bread, ham, cheese and mayo.'},
      {id:27,shopId:2,name:'Beef Empanada',category:'Buns and Sandwiches',price:25,limit:25,available:true,featured:false,desc:'Baked pastry with seasoned ground beef.'},
      {id:28,shopId:3,name:'Mango Shake',category:'Drinks',price:40,limit:0,available:true,featured:true,desc:'Cebu dried-mango flavor, blended with ice.'},
      {id:29,shopId:3,name:'Calamansi Juice',category:'Drinks',price:25,limit:0,available:true,featured:false,desc:'Fresh-squeezed, served cold.'},
      {id:30,shopId:3,name:"Sago't Gulaman",category:'Drinks',price:20,limit:0,available:true,featured:false,desc:'Brown sugar syrup, tapioca pearls and jelly.'},
      {id:31,shopId:3,name:'Milk Tea with Pearls',category:'Drinks',price:45,limit:0,available:true,featured:false,desc:'Classic milk tea with chewy pearls.'},
      {id:32,shopId:3,name:'Bottled Water',category:'Drinks',price:15,limit:0,available:true,featured:false,desc:'500 ml purified water.'},
      {id:33,shopId:3,name:'Leche Flan',category:'Desserts',price:35,limit:20,available:true,featured:false,desc:'Creamy caramel custard slice.'},
      {id:34,shopId:3,name:'Mais con Yelo',category:'Desserts',price:40,limit:20,available:true,featured:false,desc:'Sweet corn, shaved ice and milk.'}],
    orders:[]};
  const mk=(uid,slot,lines,status,pay)=>{
    const items=lines.map(([id,qty])=>{const m=db.menu.find(x=>x.id===id);return{menuId:id,name:m.name,price:m.price,qty}});
    const shopId=db.menu.find(x=>x.id===lines[0][0]).shopId;
    db.orders.push({id:db.nextNo,code:'BC-'+String(db.nextNo).padStart(4,'0'),userId:uid,shopId,date:t,slot,items,total:items.reduce((a,i)=>a+i.price*i.qty,0),status,payment:pay==='gcash'?{method:'GCash',ref:'7301948265',paid:true}:pay==='maya'?{method:'Maya',ref:'MY4417820',paid:true}:{method:'Cash',ref:'',paid:status==='Picked up'},createdAt:new Date().toISOString()});
    db.nextNo++;};
  mk(3,'11:30',[[1,1]],'Preparing','gcash');
  mk(4,'11:30',[[4,1]],'Placed');
  mk(5,'11:45',[[1,1],[2,1]],'Placed','maya');
  mk(3,'12:00',[[5,1]],'Placed');
  mk(4,'12:00',[[6,1],[7,1]],'Placed');
  mk(5,'12:15',[[10,1],[11,1]],'Placed','maya');
  return db;
}
function loadDB(){const r=store.get(K);if(r){try{const d=JSON.parse(r);if(d&&d.users&&d.menu&&d.shops)return d}catch(e){}}return seed()}
let db=loadDB();
const save=()=>store.set(K,JSON.stringify(db));
save();
let sessionId=Number(store.get(KS))||null;
let cart={shop:null,lines:[]};try{const c=JSON.parse(store.get(KC)||'null');if(c&&Array.isArray(c.lines))cart=c}catch(e){}
const saveCart=()=>{if(!cart.lines.length)cart.shop=null;store.set(KC,JSON.stringify(cart))};
const me=()=>db.users.find(u=>u.id===sessionId)||null;
const isOwner=u=>u&&u.role==='owner';
const myShop=()=>{const u=me();return u?db.shops.find(s=>s.ownerId===u.id):null};
const shopOf=id=>db.shops.find(s=>s.id===id);
const ui={pay:'',ref:'',cat:'All',q:'',sq:'',tag:'All',curShop:null,date:today(),slot:'',stat:'All',editId:null,delId:null,reset:false,lastOrder:null,next:null,switchTo:null};

/* ===== queries ===== */
const ordersOn=(d,shopId)=>db.orders.filter(o=>o.date===d&&o.status!=='Cancelled'&&(!shopId||o.shopId===shopId));
const orderedQty=(menuId,d)=>ordersOn(d).reduce((a,o)=>a+o.items.filter(i=>i.menuId===menuId).reduce((b,i)=>b+i.qty,0),0);
const left=(m,d=today())=>m.limit>0?Math.max(0,m.limit-orderedQty(m.id,d)):Infinity;
const slotCount=(slot,d,shopId)=>ordersOn(d,shopId).filter(o=>o.slot===slot).length;
const isOpen=shop=>!!shop&&shop.settings.accepting&&(shop.settings.ignoreClock||nowHM()<shop.settings.cutoff);
const cartQty=id=>(cart.lines.find(c=>c.id===id)||{qty:0}).qty;
const cartCount=()=>cart.lines.reduce((a,c)=>a+c.qty,0);
const cartTotal=()=>cart.lines.reduce((a,c)=>{const m=db.menu.find(x=>x.id===c.id);return a+(m?m.price*c.qty:0)},0);
const shopMenu=id=>db.menu.filter(m=>m.shopId===id);

/* ===== small UI parts ===== */
function tally(n){
  n=Math.max(0,n);const cap=40;const shown=Math.min(n,cap);let h='';
  for(let g=0;g<Math.floor(shown/5);g++)h+=svgTally(5);
  if(shown%5)h+=svgTally(shown%5);
  return h+(n>cap?'<b class="small">+'+(n-cap)+'</b>':'');
}
function svgTally(k){
  let l='';for(let i=0;i<Math.min(k,4);i++)l+=`<line x1="${5+i*7}" y1="3" x2="${5+i*7}" y2="29"/>`;
  if(k===5)l+='<line x1="1" y1="24" x2="33" y2="8"/>';
  return `<svg width="${k>=4?34:8+k*7}" height="32" viewBox="0 0 ${k>=4?34:8+k*7} 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">${l}</svg>`;
}
const logo=`<img src="blob:https://www.messenger.com/36545a79-b63e-4f6b-a7d3-03cb8cf3c686" alt="BiteCount logo">`;
const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2600)};
const statusPill=shop=>isOpen(shop)?'':'<span class="pill bad">Closed</span>';
const payOpts=shop=>{const p=(shop.settings&&shop.settings.payments)||{cash:true,gcash:'',maya:''};const o=[];if(p.cash)o.push({k:'cash',label:'Cash',sub:'Pay at pickup'});if(p.gcash)o.push({k:'gcash',label:'GCash',sub:'E-wallet',num:p.gcash});if(p.maya)o.push({k:'maya',label:'Maya',sub:'E-wallet',num:p.maya});return o.length?o:[{k:'cash',label:'Cash',sub:'Pay at pickup'}]};
const payOptsRaw=shop=>(shop.settings&&shop.settings.payments)||{cash:true,gcash:'',maya:''};
const payLine=o=>{const p=o.payment||{method:'Cash',ref:'',paid:false};return p.method==='Cash'?(p.paid?'Cash · paid':'Cash · pay at pickup'):`${p.method} · paid · ref ${p.ref}`};

/* ===== router ===== */
const route=()=>(location.hash||'#home').slice(1)||'home';
const go=r=>{if(location.hash==='#'+r)render();else location.hash='#'+r};
const OWNER_ROUTES=['staff','staff-orders','staff-menu','staff-setup','staff-database'];

function nav(r){
  const u=me();const L=(h,t,on)=>`<a href="#${h}" class="${on??r===h?'on':''}">${t}</a>`;
  let links;
  if(isOwner(u))links=L('staff','Dashboard',OWNER_ROUTES.includes(r))+L('shops','Canteens',r==='shops'||r.startsWith('shop-'));
  else links=L('home','Home')+L('shops','Canteens',r==='shops'||r.startsWith('shop-'))+(u?L('orders','My orders'):'');
  const cartBtn=(!u||u.role==='student')?`<a class="btn ghost sm" href="#cart">Cart${cartCount()?' ('+cartCount()+')':''}</a>`:'';
  const auth=u?`<span class="small muted uname">${esc(u.name)} · ${isOwner(u)?'shop owner':'student'}</span><button class="btn ghost sm" data-act="logout">Log out</button>`:`<a class="btn sm" href="#login">Log in</a>`;
  return `<header class="top"><div class="wrap"><a class="brand" href="#home">${logo}<span>Bite<b>Count</b></span></a><nav class="nav" aria-label="Main">${links}</nav><div class="bar-r">${cartBtn}${auth}<button class="btn ghost sm" data-act="theme" aria-label="Toggle light or dark theme"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></button></div></div></header>`;
}

/* ===== shop cards (student browsing) ===== */
function shopCard(s){
  const items=shopMenu(s.id).filter(m=>m.available);
  const from=items.length?Math.min(...items.map(m=>m.price)):null;
  const n=ordersOn(today(),s.id).length;
  return `<a class="card shopcard" href="#shop-${s.id}"><div class="shopimg" style="background:${esc(s.color)}"><span class="initial">${esc(s.name.trim()[0]||'B').toUpperCase()}</span>${statusPill(s).replace('pill good','pill good').replace('pill bad','pill bad')}</div>
  <div class="body"><h3>${esc(s.name)}</h3><p class="muted small">${esc(s.desc)}</p><div class="row" style="gap:6px">${s.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
  <div class="row sp small muted"><span>${items.length} dish${items.length===1?'':'es'}${from!==null?' · from '+peso(from):''}</span><span>${n} pre-order${n===1?'':'s'} today</span></div></div></a>`;
}
function shopList(){
  const q=ui.sq.trim().toLowerCase();
  const list=db.shops.filter(s=>(ui.tag==='All'||s.tags.includes(ui.tag))&&(!q||(s.name+' '+s.desc+' '+s.tags.join(' ')+' '+shopMenu(s.id).map(m=>m.name).join(' ')).toLowerCase().includes(q)));
  return list.length?list.map(shopCard).join(''):'<p class="muted">No canteens match that search.</p>';
}
const allTags=()=>['All',...new Set(db.shops.flatMap(s=>s.tags))];
const tagChips=()=>allTags().map(c=>`<button class="chip ${ui.tag===c?'on':''}" data-act="tag" data-v="${esc(c)}">${esc(c)}</button>`).join('');

/* ===== views ===== */
function vHome(){
  const t=today(),os=ordersOn(t);
  const by={};os.forEach(o=>o.items.forEach(i=>by[i.name]=(by[i.name]||0)+i.qty));
  const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,4);
  const meals=os.reduce((a,o)=>a+o.items.reduce((b,i)=>b+i.qty,0),0);
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">School meal pre-ordering · UC-Banilad</p>
      <h1 style="margin-top:10px">Reserve lunch before the break starts.</h1>
      <p class="lead">Pick a canteen, choose your meal and a pickup time ahead of the day. Each canteen sees exactly how many of each dish to cook, and you spend your break eating instead of standing in line.</p>
      <div class="row" style="margin-top:22px"><a class="btn tally" href="#shops">Browse canteens</a><a class="btn ghost" href="#register">Open a canteen account</a></div>
    </div>
    <div class="herologo">${logo}</div>
  </section>
  <section class="stack"><div class="row sp"><h2>Canteens on campus</h2><a href="#shops">See all</a></div><div class="grid g3">${db.shops.slice(0,3).map(shopCard).join('')}</div></section>
  <section class="stack"><h2>How it works</h2>
    <div class="grid g3 steps">
      <div class="card"><p class="eyebrow">Step 1</p><h3>Choose a canteen and meal</h3><p class="muted" style="margin-top:6px">Open a canteen, browse its menu and add dishes to your cart before the cutoff.</p></div>
      <div class="card"><p class="eyebrow">Step 2</p><h3>Pick a pickup time</h3><p class="muted" style="margin-top:6px">Each slot has a limit, so pickups spread out and the line stays short. You get an order code.</p></div>
      <div class="card"><p class="eyebrow">Step 3</p><h3>Show your code, collect</h3><p class="muted" style="margin-top:6px">The canteen marks your order Preparing, then Ready. No ordering on the spot.</p></div>
    </div></section>`;
}

function vShops(){
  return `<section class="stack">
    <div><p class="eyebrow">${new Date().toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric'})}</p><h1 style="font-size:clamp(1.9rem,4vw,2.6rem)">Canteens</h1></div>
    <div class="row"><div class="field" style="flex:1;min-width:200px"><label for="sq">Search canteens or dishes</label><input id="sq" type="text" value="${esc(ui.sq)}" placeholder="e.g. adobo, halo-halo, snacks" autocomplete="off"></div>
      <div class="field"><label>Type</label><div class="chips" id="tagchips">${tagChips()}</div></div></div>
    <div class="grid g3" id="shopgrid">${shopList()}</div></section>`;
}

function vShop(id){
  const s=shopOf(id),u=me();
  if(!s)return `<div class="card"><p>That canteen was not found.</p><p style="margin-top:12px"><a class="btn" href="#shops">Back to canteens</a></p></div>`;
  if(ui.curShop!==id){ui.curShop=id;ui.cat='All';ui.q=''}
  const viewOnly=isOwner(u);
  const cats=['All',...new Set(shopMenu(id).map(m=>m.category))];
  const sw=ui.switchTo&&shopOf(db.menu.find(m=>m.id===ui.switchTo)?.shopId);
  return `<section class="stack">
    <a href="#shops" class="small">← All canteens</a>
    <div class="shophead" style="background:${esc(s.color)}"><div class="row sp"><h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(s.name)}</h1>${statusPill(s)}</div><p>${esc(s.desc)}</p><div class="row" style="gap:6px">${s.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div>
    ${viewOnly?`<div class="banner warn small">Shop accounts browse in view-only mode. ${myShop()&&myShop().id===id?'This is how students see your shop. Edit it under Dashboard → Menu.':''}</div>`:''}
    ${sw&&cart.shop?`<div class="banner warn stack" style="gap:10px"><span>Your cart has items from <b>${esc(shopOf(cart.shop).name)}</b>. You can only order from one canteen at a time.</span><div class="row"><button class="btn sm" data-act="newcart">Start a new cart here</button><button class="btn ghost sm" data-act="keepcart">Keep my cart</button></div></div>`:''}
    <div class="row"><div class="field" style="flex:1;min-width:200px"><label for="q">Search this menu</label><input id="q" type="text" value="${esc(ui.q)}" placeholder="Search dishes" autocomplete="off"></div>
      <div class="field"><label>Category</label><div class="chips" id="chips">${catChips(cats)}</div></div></div>
    <div class="grid g3" id="grid">${dishGrid(id,viewOnly)}</div>
  </section>
  ${(!viewOnly&&cart.shop===id&&cartCount())?cartBar():''}`;
}
const catChips=cats=>cats.map(c=>`<button class="chip ${ui.cat===c?'on':''}" data-act="cat" data-v="${esc(c)}">${esc(c)}</button>`).join('');
function dishGrid(shopId,viewOnly){
  const q=ui.q.trim().toLowerCase();
  const list=shopMenu(shopId).filter(m=>(ui.cat==='All'||m.category===ui.cat)&&(!q||(m.name+m.desc).toLowerCase().includes(q)));
  if(!list.length)return '<p class="muted">'+(shopMenu(shopId).length?'No dishes match that search.':'This canteen has not added dishes yet.')+'</p>';
  return list.map(m=>{
    const l=left(m),sold=!m.available||l===0,qty=cartQty(m.id);
    const badge=!m.available?'<span class="pill bad">Not today</span>':l===0?'<span class="pill bad">Sold out</span>':l!==Infinity?`<span class="pill ${l<=5?'Preparing':'good'}">${l} left</span>`:'<span class="pill">Made to order</span>';
    const ctl=viewOnly?'':sold?'<button class="btn sm" disabled>Unavailable</button>':qty?`<div class="step"><button data-act="dec" data-id="${m.id}" aria-label="Remove one">−</button><span>${qty}</span><button data-act="inc" data-id="${m.id}" aria-label="Add one">+</button></div>`:`<button class="btn sm" data-act="inc" data-id="${m.id}">Add to cart</button>`;
    return `<article class="card dish"><div class="stack" style="gap:6px"><div class="row sp" style="align-items:flex-start"><h3>${esc(m.name)}</h3>${badge}</div>${m.featured?'<span class="tag" style="align-self:flex-start">Bestseller</span>':''}<p class="muted small">${esc(m.desc)}</p></div><div class="row sp"><span class="price">${peso(m.price)}</span>${ctl}</div></article>`}).join('');
}
const cartBar=()=>`<div class="cartbar"><span><b>${cartCount()}</b> item${cartCount()>1?'s':''} · <b>${peso(cartTotal())}</b></span><a class="btn tally" href="#cart">Review and pick a time</a></div>`;

function vCart(){
  const u=me();
  if(isOwner(u))return `<div class="banner warn">Shop accounts do not place orders. Log in with a student account to use the cart.</div>`;
  if(!cart.lines.length||!cart.shop)return `<section class="stack"><h1 style="font-size:2.2rem">Your cart</h1><div class="card"><p>Your cart is empty.</p><p style="margin-top:12px"><a class="btn" href="#shops">Browse canteens</a></p></div></section>`;
  const shop=shopOf(cart.shop);
  const rows=cart.lines.map(c=>{const m=db.menu.find(x=>x.id===c.id);if(!m)return'';return `<tr><td>${esc(m.name)}</td><td class="n">${peso(m.price)}</td><td><div class="step"><button data-act="dec" data-id="${m.id}" aria-label="Remove one">−</button><span>${c.qty}</span><button data-act="inc" data-id="${m.id}" aria-label="Add one">+</button></div></td><td class="n">${peso(m.price*c.qty)}</td></tr>`}).join('');
  const t=today();
  const slots=shop.settings.slots.map(s=>{const n=slotCount(s,t,shop.id),full=n>=shop.settings.capacity;return `<button class="slot ${ui.slot===s?'on':''}" data-act="slot" data-v="${s}" ${full?'disabled':''}><b>${fmt12(s)}</b><span class="small muted">${full?'Full':(shop.settings.capacity-n)+' spots'}</span></button>`}).join('');
  const pm=payOpts(shop);if(!pm.find(x=>x.k===ui.pay))ui.pay=pm[0].k;
  const cur=pm.find(x=>x.k===ui.pay);
  const payCard=`<div class="card stack"><h3>Payment method</h3><div class="row">${pm.map(x=>`<button class="slot ${ui.pay===x.k?'on':''}" data-act="pay" data-v="${x.k}"><b>${x.label}</b><span class="small muted">${x.sub}</span></button>`).join('')}</div>${cur.k==='cash'?'<p class="small muted">Pay the exact amount at the counter when you pick up.</p>':`<div class="stack" style="gap:8px"><p>Send <b>${peso(cartTotal())}</b> to ${cur.label} number <b class="mono">${esc(cur.num)}</b> (${esc(shop.name)}), then enter the reference number from your receipt.</p><div class="field" style="max-width:320px"><label for="pay-ref">${cur.label} reference number</label><input id="pay-ref" type="text" value="${esc(ui.ref)}" placeholder="e.g. 7301948265" autocomplete="off"></div><p class="small muted">Demo only: no real payment is processed.</p></div>`}</div>`;
  return `<section class="stack"><div><p class="eyebrow">Ordering from</p><h1 style="font-size:2.2rem">${esc(shop.name)}</h1></div>
    <div class="tw"><table><thead><tr><th>Dish</th><th class="n">Price</th><th>Qty</th><th class="n">Subtotal</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="3"><b>Total</b></td><td class="n"><b>${peso(cartTotal())}</b></td></tr></tfoot></table></div>
    <div class="card stack"><h3>Pickup time</h3><div class="row">${slots}</div></div>
    ${payCard}
    ${isOpen(shop)?'':`<div class="banner bad">${esc(shop.name)} is closed for orders. The cutoff was ${fmt12(shop.settings.cutoff)} or the owner paused orders.</div>`}
    ${u?'':'<div class="banner warn">You need to log in as a student before placing the order. Your cart will be kept.</div>'}
    <div class="row"><button class="btn tally" data-act="place" ${isOpen(shop)?'':'disabled'}>${u?'Place pre-order':'Log in to place order'}</button><button class="btn ghost" data-act="clearcart">Clear cart</button><a class="btn ghost" href="#shop-${shop.id}">Add more dishes</a></div></section>`;
}

function vOrders(){
  const u=me();const mine=db.orders.filter(o=>o.userId===u.id).sort((a,b)=>b.id-a.id);
  const last=ui.lastOrder&&mine.find(o=>o.id===ui.lastOrder);
  return `<section class="stack"><h1 style="font-size:2.2rem">My orders</h1>
    ${last?`<div class="banner"><b>Order confirmed.</b> Show this code at ${esc(shopOf(last.shopId)?.name||'the canteen')} at ${fmt12(last.slot)}: <span class="code">${last.code}</span></div>`:''}
    ${mine.length?mine.map(o=>{const sh=shopOf(o.shopId);return `<article class="card stack" style="gap:10px"><div class="row sp"><span class="code" style="font-size:1.2rem">${o.code}</span><span class="pill ${sc(o.status)}">${o.status}</span></div>
      <p class="muted small">${esc(sh?sh.name:'Canteen')}</p><p>${o.items.map(i=>`${i.qty}× ${esc(i.name)}`).join(', ')}</p>
      <p class="small"><b>Payment:</b> ${esc(payLine(o))}</p>
      <div class="row sp"><span class="muted small">${o.date} · pickup ${fmt12(o.slot)}</span><b>${peso(o.total)}</b></div>
      ${o.status==='Placed'&&o.date===today()&&isOpen(sh)?`<div><button class="btn ghost sm" data-act="cancel" data-id="${o.id}">Cancel order</button></div>`:''}</article>`}).join(''):`<div class="card"><p>No orders yet.</p><p style="margin-top:12px"><a class="btn" href="#shops">Find a canteen</a></p></div>`}</section>`;
}

function vAuth(mode){
  const reg=mode==='register';
  return `<section class="stack" style="max-width:480px;margin-inline:auto;width:100%"><h1 style="font-size:2.2rem">${reg?'Create an account':'Log in'}</h1>
  <form class="card stack" data-form="${reg?'register':'login'}">
    ${reg?`<div class="field"><label for="f-type">I am a</label><select id="f-type" name="type"><option value="student">Student</option><option value="owner">Canteen shop owner</option></select></div>
    <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" type="text" required></div>`:''}
    <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" required></div>
    <div class="field"><label for="f-pass">Password</label><input id="f-pass" name="password" type="password" required minlength="6"></div>
    ${reg?`<div id="shopfields" class="stack" hidden><h3>Your canteen</h3>
      <div class="field"><label for="f-shop">Canteen name</label><input id="f-shop" name="shopName" type="text" placeholder="e.g. Ate Mely's Carinderia"></div>
      <div class="field"><label for="f-sdesc">Short description</label><input id="f-sdesc" name="shopDesc" type="text" placeholder="What do you serve?"></div>
      <div class="field"><label for="f-stags">Types (comma separated)</label><input id="f-stags" name="shopTags" type="text" placeholder="Meals, Drinks"></div>
      <div class="field"><label for="f-scolor">Card color</label><select id="f-scolor" name="shopColor">${COLORS.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('')}</select></div></div>`:''}
    <button class="btn" type="submit">${reg?'Create account':'Log in'}</button>
    <p class="small muted">${reg?'Already registered? <a href="#login">Log in</a>':'No account yet? <a href="#register">Create one</a>'}</p>
  </form>
  ${reg?'':`<div class="card stack small"><b>Demo accounts</b>
    <div class="row sp"><span><span class="cred">student@demo.ph</span> / <span class="cred">student123</span></span><button class="btn ghost sm" data-act="demo" data-v="student@demo.ph">Use student</button></div>
    <div class="row sp"><span><span class="cred">owner@demo.ph</span> / <span class="cred">owner123</span></span><button class="btn ghost sm" data-act="demo" data-v="owner@demo.ph">Use shop owner</button></div></div>`}</section>`;
}

/* ----- shop owner ----- */
function ownerTabs(r){const s=myShop();const T=(h,t)=>`<a href="#${h}" class="${r===h?'on':''}">${t}</a>`;return `<div><p class="eyebrow">Shop owner dashboard</p><h1 style="font-size:clamp(1.6rem,3.5vw,2.2rem)">${esc(s.name)}</h1></div><div class="tabs">${T('staff','Demand summary')+T('staff-orders','Orders')+T('staff-menu','My menu')+T('staff-setup','Shop and cutoff')+T('staff-database','Database')}</div>`}
const dateField=()=>`<div class="field" style="max-width:190px"><label for="dsel">Date</label><input id="dsel" type="date" value="${ui.date}"></div>`;

function vStaff(){
  const shop=myShop(),st=shop.settings;
  const os=ordersOn(ui.date,shop.id);
  const meals=os.reduce((a,o)=>a+o.items.reduce((b,i)=>b+i.qty,0),0);
  const sales=os.reduce((a,o)=>a+o.total,0);
  const waiting=os.filter(o=>o.status!=='Picked up').length;
  const by={};os.forEach(o=>o.items.forEach(i=>{const x=by[i.menuId]||(by[i.menuId]={name:i.name,qty:0,orders:0});x.qty+=i.qty;x.orders++}));
  const list=Object.entries(by).map(([id,x])=>({id:+id,...x})).sort((a,b)=>b.qty-a.qty);
  const mx=Math.max(1,...list.map(x=>x.qty));
  const cap=st.capacity;
  return `<section class="stack">${ownerTabs('staff')}
  ${shopMenu(shop.id).length?'':'<div class="banner warn">Your menu is empty. <a href="#staff-menu">Add your first dish</a> so students can order from you.</div>'}
  <div class="row sp">${dateField()}<div>${statusPill(shop)}</div></div>
  <div class="grid g4"><div class="card kpi"><b>${os.length}</b><span>Pre-orders</span></div><div class="card kpi"><b>${meals}</b><span>Items to prepare</span></div><div class="card kpi"><b>${peso(sales)}</b><span>Expected sales</span></div><div class="card kpi"><b>${waiting}</b><span>Not yet picked up</span></div></div>
  <h2>What to cook</h2>
  <div class="tw"><table><thead><tr><th>Dish</th><th class="n">Portions</th><th class="n">Orders</th><th style="width:34%">Share of busiest dish</th><th class="n">Left to sell</th></tr></thead><tbody>
  ${list.length?list.map(x=>{const m=db.menu.find(q=>q.id===x.id);const l=m?left(m,ui.date):Infinity;return `<tr><td><b>${esc(x.name)}</b></td><td class="n"><b>${x.qty}</b></td><td class="n">${x.orders}</td><td><div class="meter"><i style="width:${Math.round(x.qty/mx*100)}%"></i></div></td><td class="n">${l===Infinity?'no limit':l}</td></tr>`}).join(''):'<tr><td colspan="5" class="muted">No orders on this date.</td></tr>'}</tbody></table></div>
  <h2>Pickup time load</h2>
  <div class="tw"><table><thead><tr><th>Slot</th><th class="n">Orders</th><th style="width:50%">Capacity (${cap} per slot)</th></tr></thead><tbody>${st.slots.map(s=>{const n=slotCount(s,ui.date,shop.id);return `<tr><td>${fmt12(s)}</td><td class="n">${n}</td><td><div class="meter"><i class="${n>=cap*.8?'hot':''}" style="width:${Math.min(100,Math.round(n/cap*100))}%"></i></div></td></tr>`}).join('')}</tbody></table></div></section>`;
}

function vStaffOrders(){
  const shop=myShop();
  const sel=['All',...STAT,'Cancelled'];
  let os=db.orders.filter(o=>o.shopId===shop.id&&o.date===ui.date&&(ui.stat==='All'||o.status===ui.stat)).sort((a,b)=>a.slot.localeCompare(b.slot)||a.id-b.id);
  return `<section class="stack">${ownerTabs('staff-orders')}
  <div class="row">${dateField()}<div class="field" style="max-width:190px"><label for="ssel">Status</label><select id="ssel">${sel.map(s=>`<option ${ui.stat===s?'selected':''}>${s}</option>`).join('')}</select></div></div>
  <div class="tw"><table><thead><tr><th>Code</th><th>Student</th><th>Pickup</th><th>Items</th><th class="n">Total</th><th>Payment</th><th>Status</th><th>Action</th></tr></thead><tbody>
  ${os.length?os.map(o=>{const u=db.users.find(x=>x.id===o.userId);const i=STAT.indexOf(o.status);const nx=i>=0&&i<3?STAT[i+1]:null;
    return `<tr><td class="mono"><b>${o.code}</b></td><td>${esc(u?u.name:'Unknown')}</td><td>${fmt12(o.slot)}</td><td>${o.items.map(i=>`${i.qty}× ${esc(i.name)}`).join('<br>')}</td><td class="n">${peso(o.total)}</td><td>${esc(payLine(o))}</td><td><span class="pill ${sc(o.status)}">${o.status}</span></td><td>${nx?`<button class="btn sm" data-act="adv" data-id="${o.id}">Mark ${nx.toLowerCase()}</button>`:''}${o.status==='Placed'?` <button class="btn ghost sm" data-act="cancel" data-id="${o.id}">Cancel</button>`:''}</td></tr>`}).join(''):'<tr><td colspan="8" class="muted">No orders match.</td></tr>'}</tbody></table></div></section>`;
}

function vStaffMenu(){
  const shop=myShop();const menu=shopMenu(shop.id);
  const e=menu.find(m=>m.id===ui.editId)||{name:'',category:shop.tags[0]||'Meals',price:'',limit:0,available:true,featured:false,desc:''};
  const cats=[...new Set([...menu.map(m=>m.category),'Meals','Snacks','Drinks','Desserts'])];
  return `<section class="stack">${ownerTabs('staff-menu')}
  <form class="card stack" data-form="menuItem"><h3>${ui.editId?'Edit dish':'Add a dish'}</h3>
    <div class="grid g2"><div class="field"><label for="m-name">Name</label><input id="m-name" name="name" type="text" required value="${esc(e.name)}"></div>
    <div class="field"><label for="m-cat">Category (pick or type your own)</label><input id="m-cat" name="category" type="text" list="catlist" required value="${esc(e.category)}"><datalist id="catlist">${cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
    <div class="field"><label for="m-price">Price (₱)</label><input id="m-price" name="price" type="number" min="1" step="1" required value="${esc(e.price)}"></div>
    <div class="field"><label for="m-limit">Daily portion limit (0 = no limit)</label><input id="m-limit" name="limit" type="number" min="0" step="1" value="${esc(e.limit)}"></div></div>
    <div class="field"><label for="m-desc">Description</label><input id="m-desc" name="desc" type="text" value="${esc(e.desc)}"></div>
    <div class="row" style="gap:24px"><label class="chk"><input type="checkbox" name="available" ${e.available?'checked':''}> Available today</label><label class="chk"><input type="checkbox" name="featured" ${e.featured?'checked':''}> Show "Bestseller" tag</label></div>
    <div class="row"><button class="btn" type="submit">${ui.editId?'Save changes':'Add dish'}</button>${ui.editId?'<button class="btn ghost" type="button" data-act="canceledit">Cancel</button>':''}</div></form>
  <div class="tw"><table><thead><tr><th>Dish</th><th>Category</th><th class="n">Price</th><th class="n">Limit</th><th>Status</th><th>Actions</th></tr></thead><tbody>
  ${menu.length?menu.map(m=>`<tr><td><b>${esc(m.name)}</b>${m.featured?' <span class="tag">Bestseller</span>':''}</td><td>${esc(m.category)}</td><td class="n">${peso(m.price)}</td><td class="n">${m.limit||'none'}</td><td><span class="pill ${m.available?'good':'bad'}">${m.available?'Available':'Hidden'}</span></td>
   <td class="row" style="gap:6px"><button class="btn ghost sm" data-act="toggle" data-id="${m.id}">${m.available?'Hide':'Show'}</button><button class="btn ghost sm" data-act="edit" data-id="${m.id}">Edit</button>
   ${ui.delId===m.id?`<button class="btn danger sm" data-act="delyes" data-id="${m.id}">Confirm delete</button><button class="btn ghost sm" data-act="delno">Keep</button>`:`<button class="btn ghost sm" data-act="del" data-id="${m.id}">Delete</button>`}</td></tr>`).join(''):'<tr><td colspan="6" class="muted">No dishes yet. Add your first one above.</td></tr>'}</tbody></table></div></section>`;
}

function vSetup(){
  const shop=myShop(),s=shop.settings;
  return `<section class="stack">${ownerTabs('staff-setup')}
  <form class="card stack" data-form="shopProfile" style="max-width:560px"><h3>Shop profile</h3><p class="small muted">Students see this on the canteen list.</p>
    <div class="field"><label for="p-name">Canteen name</label><input id="p-name" name="name" type="text" required value="${esc(shop.name)}"></div>
    <div class="field"><label for="p-desc">Short description</label><input id="p-desc" name="desc" type="text" value="${esc(shop.desc)}"></div>
    <div class="field"><label for="p-tags">Types (comma separated)</label><input id="p-tags" name="tags" type="text" value="${esc(shop.tags.join(', '))}"></div>
    <div class="field"><label for="p-color">Card color</label><select id="p-color" name="color">${COLORS.map(c=>`<option value="${c[0]}" ${shop.color===c[0]?'selected':''}>${c[1]}</option>`).join('')}</select></div>
    <button class="btn" type="submit">Save profile</button></form>
  <form class="card stack" data-form="payments" style="max-width:560px"><h3>Payment methods</h3><p class="small muted">Students choose from the methods you turn on. Leave a number blank to stop accepting that e-wallet.</p>
    <label class="chk"><input type="checkbox" name="cash" ${payOptsRaw(shop).cash?'checked':''}> Accept cash at pickup</label>
    <div class="field"><label for="pm-g">GCash number</label><input id="pm-g" name="gcash" type="text" value="${esc(payOptsRaw(shop).gcash)}" placeholder="e.g. 0917 123 4567"></div>
    <div class="field"><label for="pm-m">Maya number</label><input id="pm-m" name="maya" type="text" value="${esc(payOptsRaw(shop).maya)}" placeholder="e.g. 0918 123 4567"></div>
    <button class="btn" type="submit">Save payment methods</button></form>
  <form class="card stack" data-form="setup" style="max-width:560px"><h3>Order cutoff and pickup slots</h3>
    <div class="field"><label for="s-cut">Order cutoff time</label><input id="s-cut" name="cutoff" type="time" required value="${s.cutoff}"></div>
    <div class="field"><label for="s-cap">Orders allowed per pickup slot</label><input id="s-cap" name="capacity" type="number" min="1" required value="${s.capacity}"></div>
    <div class="field"><label for="s-slots">Pickup slots (24-hour times, comma separated)</label><input id="s-slots" name="slots" type="text" value="${s.slots.join(', ')}"></div>
    <label class="chk"><input type="checkbox" name="accepting" ${s.accepting?'checked':''}> Accepting orders</label>
    <label class="chk"><input type="checkbox" name="ignoreClock" ${s.ignoreClock?'checked':''}> Demo mode: ignore the clock so ordering stays open all day</label>
    <button class="btn" type="submit">Save settings</button></form></section>`;
}

function vDatabase(){
  const tbl=(name,rows,cols)=>`<div class="stack" style="gap:8px"><h3 class="mono">${name} <span class="muted small">(${rows.length} rows)</span></h3><div class="tw"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>{let v=r[c];if(c==='password')v='••••••';else if(c==='items')v=v.map(i=>i.qty+'x '+i.name).join('; ');else if(c==='payment')v=payLine(r);else if(Array.isArray(v))v=v.join(', ');return `<td class="${typeof v==='number'?'n':''}">${esc(typeof v==='boolean'?(v?'true':'false'):v)}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  return `<section class="stack">${ownerTabs('staff-database')}
  <p class="muted">These are the tables behind the website, stored in this browser's local storage and shown live. Use this screen to show where the data is saved during the demo.</p>
  ${tbl('users',db.users,['id','name','email','password','role'])}${tbl('shops',db.shops,['id','ownerId','name','tags','color'])}${tbl('menu_items',db.menu,['id','shopId','name','category','price','limit','available','featured'])}${tbl('orders',db.orders,['id','code','userId','shopId','date','slot','items','total','payment','status'])}
  <div class="card stack"><h3>Sample data</h3><p class="small muted">Canteens, menu items, prices and the six orders above are sample data. Resetting restores them and removes everything entered since, including new shop accounts.</p>
  ${ui.reset?'<div class="row"><button class="btn danger" data-act="resetyes">Yes, reset all data</button><button class="btn ghost" data-act="resetno">Cancel</button></div>':'<div><button class="btn ghost" data-act="reset">Reset sample data</button></div>'}</div></section>`;
}

/* ===== render ===== */
function render(){
  let r=route();const u=me();
  if(r==='menu')r='shops';
  if(OWNER_ROUTES.includes(r)&&!(isOwner(u)&&myShop())){ui.next=r;r='login'}
  if(r==='orders'&&!(u&&u.role==='student')){ui.next='orders';r='login'}
  let body;
  if(r.startsWith('shop-'))body=vShop(+r.slice(5));
  else{const V={home:vHome,shops:vShops,cart:vCart,orders:vOrders,login:()=>vAuth('login'),register:()=>vAuth('register'),staff:vStaff,'staff-orders':vStaffOrders,'staff-menu':vStaffMenu,'staff-setup':vSetup,'staff-database':vDatabase};body=(V[r]||vHome)()}
  const y=window.scrollY;
  document.getElementById('app').innerHTML=nav(r)+`<main class="wrap">${body}</main><footer><div class="wrap">BiteCount · University of Cebu-Banilad Campus. Canteens, menus and prices are sample data.</div></footer>`;
  window.scrollTo(0,y);
}

/* ===== actions ===== */
function addQty(id,d){
  const m=db.menu.find(x=>x.id===id);if(!m)return;
  if(d>0&&cart.lines.length&&cart.shop&&cart.shop!==m.shopId){ui.switchTo=id;render();window.scrollTo(0,0);return}
  let c=cart.lines.find(x=>x.id===id);const cur=c?c.qty:0,nq=cur+d;
  if(d>0&&(!m.available||nq>left(m))){toast(left(m)===0?'Sold out':'Only '+left(m)+' left');return}
  if(nq<=0)cart.lines=cart.lines.filter(x=>x.id!==id);else if(c)c.qty=nq;else{cart.lines.push({id,qty:nq});cart.shop=m.shopId}
  if(!cart.shop&&cart.lines.length)cart.shop=m.shopId;
  saveCart();render();
}
function advance(id){const o=db.orders.find(x=>x.id===id);const i=STAT.indexOf(o.status);if(i>=0&&i<3){o.status=STAT[i+1];if(!o.payment)o.payment={method:'Cash',ref:'',paid:false};if(o.status==='Picked up'&&o.payment.method==='Cash')o.payment.paid=true;save();render();toast(o.code+' is now '+o.status)}}
function cancelOrder(id){const o=db.orders.find(x=>x.id===id);if(o){o.status='Cancelled';save();render();toast(o.code+' cancelled')}}
function placeOrder(){
  const u=me();
  if(!u){ui.next='cart';go('login');return}
  if(u.role!=='student'){toast('Only students can place orders');return}
  const shop=shopOf(cart.shop);if(!shop){toast('Your cart is empty');return}
  if(!isOpen(shop)){toast('This canteen is closed for orders');return}
  if(!ui.slot){toast('Choose a pickup time first');return}
  const t=today();
  if(slotCount(ui.slot,t,shop.id)>=shop.settings.capacity){toast('That slot just filled up. Pick another.');ui.slot='';render();return}
  const pm=payOpts(shop),chosen=pm.find(x=>x.k===ui.pay);
  if(!chosen){toast('Choose a payment method');return}
  if(chosen.k!=='cash'&&!/^[A-Za-z0-9]{6,}$/.test(ui.ref.trim())){toast('Enter the '+chosen.label+' reference number (6 or more letters or digits)');return}
  const items=[];
  for(const c of cart.lines){const m=db.menu.find(x=>x.id===c.id);
    if(!m||!m.available||c.qty>left(m)){toast((m?m.name:'An item')+' is no longer available in that amount');return}
    items.push({menuId:m.id,name:m.name,price:m.price,qty:c.qty})}
  const o={id:db.nextNo,code:'BC-'+String(db.nextNo).padStart(4,'0'),userId:u.id,shopId:shop.id,date:t,slot:ui.slot,items,total:items.reduce((a,i)=>a+i.price*i.qty,0),status:'Placed',payment:chosen.k==='cash'?{method:'Cash',ref:'',paid:false}:{method:chosen.label,ref:ui.ref.trim(),paid:true},createdAt:new Date().toISOString()};
  db.nextNo++;db.orders.push(o);save();cart={shop:null,lines:[]};saveCart();ui.lastOrder=o.id;ui.slot='';ui.pay='';ui.ref='';go('orders');
}
function afterLogin(u){sessionId=u.id;store.set(KS,u.id);const n=ui.next;ui.next=null;go(n||(isOwner(u)?'staff':'shops'))}
const parseTags=s=>[...new Set(String(s||'').split(',').map(x=>x.trim()).filter(Boolean))].slice(0,5);

const A={
  theme(){const d=document.documentElement;const cur=d.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');d.dataset.theme=cur==='dark'?'light':'dark';store.set(KT,d.dataset.theme)},
  logout(){sessionId=null;store.del(KS);go('home')},
  cat(el){ui.cat=el.dataset.v;const s=ui.curShop;document.getElementById('chips').innerHTML=catChips(['All',...new Set(shopMenu(s).map(m=>m.category))]);document.getElementById('grid').innerHTML=dishGrid(s,isOwner(me()))},
  tag(el){ui.tag=el.dataset.v;document.getElementById('tagchips').innerHTML=tagChips();document.getElementById('shopgrid').innerHTML=shopList()},
  inc(el){addQty(+el.dataset.id,1)},dec(el){addQty(+el.dataset.id,-1)},
  newcart(){const m=db.menu.find(x=>x.id===ui.switchTo);cart={shop:m.shopId,lines:[]};ui.switchTo=null;addQty(m.id,1)},
  keepcart(){ui.switchTo=null;render()},
  slot(el){ui.slot=el.dataset.v;render()},
  pay(el){ui.pay=el.dataset.v;render()},
  clearcart(){cart={shop:null,lines:[]};saveCart();render()},
  place:placeOrder,
  cancel(el){cancelOrder(+el.dataset.id)},
  adv(el){advance(+el.dataset.id)},
  demo(el){const u=db.users.find(x=>x.email===el.dataset.v);if(u)afterLogin(u)},
  edit(el){ui.editId=+el.dataset.id;render();window.scrollTo(0,0)},canceledit(){ui.editId=null;render()},
  toggle(el){const m=db.menu.find(x=>x.id===+el.dataset.id);m.available=!m.available;save();render()},
  del(el){ui.delId=+el.dataset.id;render()},delno(){ui.delId=null;render()},
  delyes(el){const id=+el.dataset.id;db.menu=db.menu.filter(x=>x.id!==id);cart.lines=cart.lines.filter(c=>c.id!==id);saveCart();ui.delId=null;save();render();toast('Dish deleted')},
  reset(){ui.reset=true;render()},resetno(){ui.reset=false;render()},
  resetyes(){db=seed();save();cart={shop:null,lines:[]};saveCart();sessionId=null;store.del(KS);ui.reset=false;ui.editId=null;go('home');toast('Sample data restored')}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(el&&A[el.dataset.act]){A[el.dataset.act](el)}});
document.addEventListener('input',e=>{
  if(e.target.id==='q'){ui.q=e.target.value;const g=document.getElementById('grid');if(g)g.innerHTML=dishGrid(ui.curShop,isOwner(me()))}
  if(e.target.id==='pay-ref')ui.ref=e.target.value;
  if(e.target.id==='sq'){ui.sq=e.target.value;const g=document.getElementById('shopgrid');if(g)g.innerHTML=shopList()}});
document.addEventListener('change',e=>{
  if(e.target.id==='dsel'&&e.target.value){ui.date=e.target.value;render()}
  if(e.target.id==='ssel'){ui.stat=e.target.value;render()}
  if(e.target.id==='f-type'){document.getElementById('shopfields').hidden=e.target.value!=='owner'}});
const FORMS={
  login(fd){const em=fd.get('email').trim().toLowerCase(),pw=fd.get('password');const u=db.users.find(x=>x.email===em&&x.password===pw);
    if(!u){toast('Email or password is incorrect');return}afterLogin(u)},
  register(fd){const em=fd.get('email').trim().toLowerCase();
    if(db.users.some(x=>x.email===em)){toast('That email is already registered. Log in instead.');return}
    const owner=fd.get('type')==='owner';
    const shopName=(fd.get('shopName')||'').trim();
    if(owner&&!shopName){toast('Enter your canteen name');return}
    const u={id:Math.max(0,...db.users.map(x=>x.id))+1,name:fd.get('name').trim(),email:em,password:fd.get('password'),role:owner?'owner':'student'};
    db.users.push(u);
    if(owner)db.shops.push({id:Math.max(0,...db.shops.map(x=>x.id))+1,ownerId:u.id,name:shopName,desc:(fd.get('shopDesc')||'').trim(),tags:parseTags(fd.get('shopTags')),color:fd.get('shopColor'),settings:defSettings()});
    save();afterLogin(u);toast('Welcome, '+u.name.split(' ')[0])},
  menuItem(fd){
    const shop=myShop();
    const rec={name:fd.get('name').trim(),category:fd.get('category').trim()||'Meals',price:Math.max(1,Number(fd.get('price'))||0),limit:Math.max(0,Math.floor(Number(fd.get('limit'))||0)),desc:fd.get('desc').trim(),available:fd.get('available')==='on',featured:fd.get('featured')==='on'};
    if(!rec.name){toast('Enter a dish name');return}
    if(ui.editId){const m=db.menu.find(m=>m.id===ui.editId&&m.shopId===shop.id);if(m)Object.assign(m,rec);toast('Dish updated')}
    else{db.menu.push({id:Math.max(0,...db.menu.map(m=>m.id))+1,shopId:shop.id,...rec});toast('Dish added')}
    ui.editId=null;save();render()},
  payments(fd){const shop=myShop();const p={cash:fd.get('cash')==='on',gcash:fd.get('gcash').trim(),maya:fd.get('maya').trim()};
    if(!p.cash&&!p.gcash&&!p.maya){toast('Accept at least one payment method');return}
    shop.settings={...shop.settings,payments:p};save();render();toast('Payment methods saved')},
  shopProfile(fd){const shop=myShop();shop.name=fd.get('name').trim()||shop.name;shop.desc=fd.get('desc').trim();shop.tags=parseTags(fd.get('tags'));shop.color=fd.get('color');save();render();toast('Shop profile saved')},
  setup(fd){
    const shop=myShop();
    const slots=fd.get('slots').split(',').map(s=>s.trim()).filter(s=>/^([01]?\d|2[0-3]):[0-5]\d$/.test(s)).map(s=>pad(+s.split(':')[0])+':'+s.split(':')[1]);
    if(!slots.length){toast('Enter at least one valid slot, like 11:30');return}
    shop.settings={...shop.settings,cutoff:fd.get('cutoff'),capacity:Math.max(1,Math.floor(Number(fd.get('capacity'))||1)),slots:[...new Set(slots)].sort(),accepting:fd.get('accepting')==='on',ignoreClock:fd.get('ignoreClock')==='on'};
    save();render();toast('Settings saved')}
};
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form;if(FORMS[f])FORMS[f](new FormData(e.target))});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
const th=store.get(KT);if(th==='light'||th==='dark')document.documentElement.dataset.theme=th;
render();
