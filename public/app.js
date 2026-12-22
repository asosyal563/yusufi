import cfg from '/config.js';
const V='https://www.gstatic.com/firebasejs/10.12.5/firebase-';
const $=s=>document.querySelector(s), app=$('#app'), dlg=$('#dlg'), EMAIL='yusufbey@caglargida.local';
const h=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let S={ad:'Çağlar Gıda',slogan:"1993'ten beri güvenle",footer:'Sofranıza emek ve güven',duyuru:'',wa:'',tel:'',mail:'',adres:'',saat:'Pazartesi–Cumartesi 08:00–19:00',ac:8,kapa:19,harita:'',yol:'',kategoriler:'Bakliyat, Kahvaltılık, Yağ',m:'#1B3B2B',a:'#E0A02B',b:'#FAF6EC'};
let P=[{id:'d1',ad:'Osmancık pirinç',kat:'Bakliyat',birim:'5 kg',bilgi:'Örnek ürün'},{id:'d2',ad:'Süzme çiçek balı',kat:'Kahvaltılık',birim:'850 g',bilgi:'Örnek ürün'}];
let cart={},kat='Tümü',q='',F,db,auth;
const admin=(location.pathname+location.hash).toLowerCase().includes('yusufbey');
const wa=t=>`https://wa.me/${S.wa.replace(/\D/g,'')}?text=${encodeURIComponent(t)}`;
const theme=()=>['m','a','b'].forEach(k=>document.documentElement.style.setProperty('--'+k,S[k]));
const cats=()=>S.kategoriler.split(',').map(x=>x.trim()).filter(Boolean);
const link=(t,l)=>`<a class="btn" target="_blank" rel="noopener" href="${h(wa(t))}">${l}</a>`;
async function load(){
 if(!cfg.projectId)return;
 const {initializeApp}=await import(V+'app.js'); F=await import(V+'firestore.js'); const A=await import(V+'auth.js');
 const i=initializeApp(cfg); db=F.getFirestore(i); auth={...A,u:A.getAuth(i)};
 const s=await F.getDoc(F.doc(db,'site','ayar')); if(s.exists())Object.assign(S,s.data());
 P=(await F.getDocs(F.collection(db,'products'))).docs.map(d=>({...d.data(),id:d.id}));
}
function site(){
 const hr=+new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:'Europe/Istanbul'}).format(), day=new Date().toLocaleDateString('en-US',{weekday:'short',timeZone:'Europe/Istanbul'});
 const map=(S.harita.match(/https:\/\/www\.google\.com\/maps[^"\s<]*/)||[])[0];
 app.innerHTML=`${S.duyuru?`<div style="background:var(--a);text-align:center">${h(S.duyuru)}</div>`:''}
<header><div><b>${h(S.ad)}</b><br><small>${h(S.slogan)}</small></div><input id="ara" placeholder="Ürün ara" aria-label="Ürün ara"><button id="liste"></button></header>
<section class="hero"><h1>33 yıldır mahallenizin güvenilir gıdacısı</h1><a class="btn" href="#urunler">Ürünlere bakın</a> ${link('Merhaba, bilgi almak istiyorum.',"WhatsApp'tan yazın")}</section>
<section class="grid"><div class="card"><h3>Toptan ve kiler</h3><p>İşletmeniz ve eviniz için toplu alım.</p>${link('Toptan fiyat almak istiyorum.','Toptan fiyat sorun')}</div><div class="card"><h3>Taze ve doğal</h3><p>Günlük sofranız için seçilmiş ürünler.</p>${link('Taze ürünleri sormak istiyorum.','Taze ürün sorun')}</div></section>
<section id="urunler"><h2>Ürünlerimiz</h2><div id="tabs" class="row" style="justify-content:start"></div><div id="list" class="grid"></div></section>
<section><h2>Nasıl sipariş verilir?</h2><ol><li>Ürünleri listenize ekleyin.</li><li>Listeyi WhatsApp'tan gönderin.</li><li>Fiyat ve teslimatı birlikte netleştirelim.</li></ol></section>
<section><h2>Hakkımızda</h2><p>${h(S.ad)}, 1993 yılından bu yana 33 yıllık tecrübesiyle gıda alanında hizmet veriyor.</p><h2>Sık sorulan sorular</h2><details><summary>Online ödeme var mı?</summary>Hayır, sipariş WhatsApp üzerinden görüşülür.</details><details><summary>Teslimat yapıyor musunuz?</summary>WhatsApp'tan adresinizi yazıp sorabilirsiniz.</details></section>
<section class="grid"><div class="card"><h2>İletişim</h2><p>${h(S.adres)}<br>${h(S.tel)}<br>${h(S.mail)}<br>${h(S.saat)}<br><b>${day!='Sun'&&hr>=S.ac&&hr<S.kapa?'Şu an açık':'Şu an kapalı'}</b></p>${/^https:\/\//.test(S.yol)?`<a class="btn" href="${h(S.yol)}" target="_blank">Yol tarifi al</a> `:''}${link('Merhaba','WhatsApp\'tan yaz')}</div>${map?`<iframe src="${h(map)}" title="Harita" loading="lazy"></iframe>`:''}</section>
<footer><b>${h(S.ad)}</b><p>${h(S.footer)}<br>${h(S.tel)}</p></footer><a class="btn float" href="${h(wa('Merhaba'))}" target="_blank">WhatsApp</a>`;
 $('#ara').oninput=e=>{q=e.target.value.toLocaleLowerCase('tr');list()};
 $('#liste').onclick=basket; list();
}
const count=()=>$('#liste').textContent=`Sipariş listesi (${Object.values(cart).reduce((a,b)=>a+b,0)})`;
function list(){
 const c=['Tümü',...cats()]; if(!c.includes(kat))kat='Tümü';
 $('#tabs').innerHTML=c.map(x=>`<button data-k="${h(x)}" aria-pressed="${x==kat}" style="${x==kat?'':'background:#fff'}">${h(x)}</button>`).join('');
 $('#tabs').onclick=e=>{if(e.target.dataset.k){kat=e.target.dataset.k;list()}};
 const L=P.filter(p=>p.aktif!==false&&(kat=='Tümü'||p.kat==kat)&&(p.ad+' '+p.bilgi).toLocaleLowerCase('tr').includes(q)).sort((a,b)=>(a.sira||0)-(b.sira||0));
 $('#list').innerHTML=L.map(p=>`<article class="card">${p.img?`<img src="${h(p.img)}" alt="" onerror="this.remove()">`:''}<small>${h(p.kat)}, ${h(p.birim)}</small><h3>${h(p.ad)}</h3><p>${h(p.bilgi)}</p><button data-add="${h(p.id)}">Listeye ekle</button> ${link(p.ad+' hakkında bilgi almak istiyorum.','WhatsApp')}</article>`).join('')||'<p>Ürün bulunamadı.</p>';
 $('#list').onclick=e=>{const id=e.target.dataset.add;if(id){cart[id]=(cart[id]||0)+1;count()}};
 count();
}
function basket(){
 const items=Object.entries(cart).map(([id,n])=>[P.find(p=>p.id==id),n]);
 dlg.innerHTML=`<h2>Sipariş listesi</h2>${items.map(([p,n])=>`<div class="row"><span>${h(p.ad)} (${h(p.birim)})</span><span><button data-id="${h(p.id)}" data-d="-1">−</button> ${n} <button data-id="${h(p.id)}" data-d="1">+</button></span></div>`).join('')||'<p>Listeniz boş. Ürün ekleyin.</p>'}<div class="row">${items.length?link('Merhaba, sipariş listem:\n'+items.map(([p,n])=>`${n} x ${p.ad} (${p.birim})`).join('\n'),"WhatsApp'tan gönder"):''}<button data-x>Kapat</button></div>`;
 dlg.onclick=e=>{const d=e.target.dataset;if('x'in d)dlg.close();if(d.id){cart[d.id]+=+d.d;if(cart[d.id]<1)delete cart[d.id];count();basket()}};
 dlg.open||dlg.showModal();
}
const fail=e=>alert('İşlem yapılamadı: '+(e.code||e.message));
const shrink=f=>new Promise((ok,no)=>{if(!/^image\/(jpeg|png|webp)$/.test(f.type))return no(Error('Yalnızca JPG, PNG, WEBP'));const i=new Image();i.onload=()=>{const r=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*r;c.height=i.height*r;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.75))};i.onerror=no;i.src=URL.createObjectURL(f)});
function panel(){
 if(!db){app.innerHTML='<section>Önce config.js dosyasına Firebase bilgilerini girin.</section>';return}
 if(!auth.u.currentUser){
  app.innerHTML=`<section style="max-width:400px;margin:auto"><h2>Hoşgeldiniz Yusuf Bey</h2><form><input name="u" placeholder="Kullanıcı adı" required><input name="p" type="password" placeholder="Şifre" required><button>Giriş yap</button></form></section>`;
  $('form').onsubmit=async e=>{e.preventDefault();const f=e.target;try{if(f.u.value!='yusufbey')throw Error('Hatalı kullanıcı adı');await auth.signInWithEmailAndPassword(auth.u,EMAIL,f.p.value);panel()}catch(x){fail(x)}};return}
 const names={ad:'İşletme adı',slogan:'Slogan',footer:'Alt slogan',duyuru:'Duyuru',wa:'WhatsApp (905…)',tel:'Telefon',mail:'E-posta',adres:'Adres',saat:'Çalışma saatleri yazısı',ac:'Açılış saati (0–23)',kapa:'Kapanış saati (0–23)',harita:'Google Haritalar embed kodu',yol:'Yol tarifi linki',kategoriler:'Kategoriler (virgülle)',m:'Ana renk',a:'Vurgu rengi',b:'Arka plan'};
 app.innerHTML=`<section><h2>Ürünler</h2>${P.map(p=>`<div class="row"><span>${h(p.ad)}${p.aktif===false?' (pasif)':''}</span><span><button data-e="${h(p.id)}">Düzenle</button> <button data-s="${h(p.id)}">Sil</button></span></div>`).join('')}<button data-e="">Yeni ürün</button>
<h2>Ayarlar</h2><form id="ayar">${Object.entries(names).map(([k,l])=>`<label>${l}<input name="${k}" value="${h(S[k])}" ${'mab'.includes(k)&&k.length==1?'type="color"':''}></label>`).join('')}<button>Ayarları kaydet</button></form>
<h2>Şifre değiştir</h2><form id="pw"><input name="o" type="password" placeholder="Mevcut şifre" required><input name="n" type="password" placeholder="Yeni şifre" minlength="8" required><input name="t" type="password" placeholder="Yeni şifre tekrar" required><button>Şifreyi değiştir</button></form></section>`;
 app.onclick=async e=>{const d=e.target.dataset;if('e'in d)edit(P.find(p=>p.id==d.e)||{});if(d.s&&confirm('Ürün silinsin mi?'))try{await F.deleteDoc(F.doc(db,'products',d.s));await load();panel()}catch(x){fail(x)}};
 $('#ayar').oninput=e=>{if(e.target.type=='color')document.documentElement.style.setProperty('--'+e.target.name,e.target.value)};
 $('#ayar').onsubmit=async e=>{e.preventDefault();try{const v=Object.fromEntries(new FormData(e.target));await F.setDoc(F.doc(db,'site','ayar'),v);Object.assign(S,v);theme();alert('Ayarlar kaydedildi')}catch(x){fail(x)}};
 $('#pw').onsubmit=async e=>{e.preventDefault();const f=e.target;if(f.n.value!=f.t.value)return alert('Yeni şifreler aynı değil');try{const u=auth.u.currentUser;await auth.reauthenticateWithCredential(u,auth.EmailAuthProvider.credential(EMAIL,f.o.value));await auth.updatePassword(u,f.n.value);f.reset();alert('Şifre değiştirildi')}catch(x){fail(x)}};
}
function edit(p){
 dlg.onclick=null;
 dlg.innerHTML=`<form><input name="ad" placeholder="Ürün adı" value="${h(p.ad)}" required><select name="kat">${cats().map(c=>`<option ${c==p.kat?'selected':''}>${h(c)}</option>`).join('')}</select><input name="birim" placeholder="Birim" value="${h(p.birim)}"><textarea name="bilgi" placeholder="Kısa bilgi">${h(p.bilgi)}</textarea><input name="img" placeholder="Görsel URL" value="${h(p.img)}"><input type="file" accept="image/jpeg,image/png,image/webp"><input name="sira" type="number" placeholder="Sıra" value="${h(p.sira||0)}"><label><input type="checkbox" name="aktif" style="width:auto" ${p.aktif===false?'':'checked'}> Aktif</label><div class="row"><button>Kaydet</button><button type="button" id="vaz">Vazgeç</button></div></form>`;
 const f=dlg.querySelector('form');$('#vaz').onclick=()=>dlg.close();
 f.querySelector('[type=file]').onchange=async e=>{try{f.img.value=await shrink(e.target.files[0])}catch(x){fail(x)}};
 f.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));v.sira=+v.sira;v.aktif=f.aktif.checked;try{await F.setDoc(p.id?F.doc(db,'products',p.id):F.doc(F.collection(db,'products')),v);dlg.close();await load();panel()}catch(x){fail(x)}};
 dlg.showModal();
}
load().then(async()=>{theme();if(admin){await auth?.u.authStateReady();panel()}else site()}).catch(e=>app.textContent='Site yüklenemedi: '+e.message);
