let saldo=parseInt(localStorage.getItem('nc_saldo')||'0');
let nominalPilih=25000, serverAktif='V1';
let sudahLogin=localStorage.getItem('nc_login')=='1';
let negaraPilih='Indonesia', layananPilih=null, hargaPilih=0;

const NEGARA_GRID=["Indonesia","Afganistan","Afrika Selatan","Albania","Aljair","Amerika Serikat","Angola","Anguilla","Antigua dan Barbuda","Argentina","Armenia","Austria","Azerbaijan","Bahama","Bahrain","Bangladesh","Barbados","Belanda","Belarus","Belgia","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia","Botswana","Brasil","Brunei","Bulgaria","Burkina Faso","Burundi","Kamboja","Kamerun","Kanada","Chad","Chile","China","Kolombia","Komoro","Kongo","Kosta Rika","Kroasia","Kuba","Siprus","Ceko","Denmark","Djibouti","Dominika","Republik Dominika","Ekuador","Mesir","El Salvador","Guinea Khatulistiwa","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finlandia","Prancis","Gabon","Gambia","Georgia","Jerman","Ghana","Yunani","Grenada","Guatemala","Guinea","Guyana","Haiti","Honduras","Hong Kong","Hungaria","Islandia","India","Iran","Irak","Irlandia","Israel","Italia","Jamaika","Jepang","Yordania","Kazakhstan","Kenya","Kiribati","Korea Selatan","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lituania","Luksemburg","Madagaskar","Malawi","Malaysia","Maladewa","Mali","Malta","Mauritania","Mauritius","Meksiko","Moldova","Monako","Mongolia","Montenegro","Maroko","Mozambik","Myanmar","Namibia","Nauru","Nepal","Selandia Baru","Nikaragua","Niger","Nigeria","Makedonia","Norwegia","Oman","Pakistan","Palau","Palestina","Panama","Papua Nugini","Paraguay","Peru","Filipina","Polandia","Portugal","Qatar","Rumania","Rusia","Rwanda","Saint Kitts","Saint Lucia","Saint Vincent","Samoa","San Marino","Sao Tome","Arab Saudi","Senegal","Serbia","Seychelles","Sierra Leone","Singapura","Slovakia","Slovenia","Kepulauan Solomon","Somalia","Spanyol","Sri Lanka","Sudan","Suriname","Swedia","Swiss","Taiwan","Tajikistan","Tanzania","Thailand","Timor Leste","Togo","Tonga","Trinidad","Tunisia","Turki","Turkmenistan","Uganda","Ukraina","Uni Emirat Arab","Inggris","Uruguay","Uzbekistan","Vanuatu","Venezuela","Vietnam","Yaman","Zambia","Zimbabwe"];

const LAYANAN_GRID=[["WhatsApp",5644,19701620,25],["Telegram",2844,19506954,25],["Instagram",800,19018120,15],["Facebook",797,18323380,21],["TikTok/Douyin",407,16506221,13],["Shopee",1609,18277100,15],["Google 76%",1572,37431,4],["Google Chat",457,301,4],["Google Messen...",4940,37431,4],["Google, Youtube...",784,37431,4],["Google Voice",4940,12002,4],["1688",2769,12196,4],["1xBet",4160,427,4],["66game",4024,124,3],["888casino",4639,78,2],["89acres",3322,464,3],["90app",3569,12196,3],["Ace2three",4409,12002,3],["AdaModal",1865,42258,3],["Adani",2769,12196,3],["Adda52",1812,427,3],["Alfa",7904,32379,3],["Alfagift",7069,7072739,3],["Alfamidi",1944,1127986,3],["Alfursan",2172,9005,3],["Alibaba",3903,1397504,3],["Aliexpress",2674,321094,3],["Alipay",2094,321094,3],["Amazon",2412,249086,3],["BIGO LIVE",2622,249086,3],["Bilibili",2444,124,3],["Binance",3730,4145,5],["BIP",1555,124,3],["Bolt",2624,268434,3],["Booking Com",3109,5821500,3],["Bukalapak",2264,730292,3],["Bumble",2654,1120256,3],["DANA",3000,124,3],["Dent",817,124,3],["Ezbuy",2680,124,3],["Facet",7952,490338,3],["GoPay",3000,124,3],["Gojek",1597,18170670,15],["Grab",3500,124,3],["Instagram",800,19018120,15],["KakaoTalk",3000,124,3],["Lazada",3800,124,3],["Line",3000,124,3],["LinkedIn",4000,124,3],["OVO",3000,124,3],["PayPal",6000,124,3],["Pinterest",3000,124,3],["Reddit",3000,124,3],["RedBook",780,124,3],["Revolut",3730,124,3],["ShopeePay",1609,124,3],["Signal",2500,124,3],["Snapchat",3200,124,3],["Spotify",3500,124,3],["Steam",4000,124,3],["Tinder",4000,124,3],["Tokopedia",3800,124,3],["Traveloka",4000,124,3],["Twitch",3500,124,3],["Twitter / X",3500,124,3],["Uber",3500,124,3],["WeChat",3500,124,3],["Wise",5000,124,3],["Yahoo",210,124,3],["Yandex",622,124,3],["Yalla",1555,124,3],["Yango",2864,124,3],["Zepeto",2715,124,3],["Zepto",2735,124,3],["Zoho",422,4070145,3],["Zomato",6220,456543,3],["Zupee",1960,47460,3],["ZUS Coffee",2330,1794059,3],["Quark",3109,124,3]];

function fmt(n){return 'Rp '+n.toLocaleString('id-ID')}
function toggleMenu(){let m=document.getElementById('menuBurger');m.style.display=(m.style.display=='none'||m.style.display==''?'block':'none')}
function updateHeader(){
  let h=document.getElementById('headerKanan');
  // MENU CUMA MUNCUL KALO UDAH LOGIN
  let mp=document.getElementById('menuPills');
  if(mp) mp.style.display=sudahLogin?'flex':'none';

  // Sembunyikan / tampilkan tombol Panel Owner cuma buat admin
  let pill=document.getElementById('btnOwnerPill');
  ...
  if(sudahLogin){
    h.innerHTML='<div class="pill-saldo">🧾 Rp <span id="saldoTop">'+saldo.toLocaleString('id-ID')+'</span></div><button class="btn-outline" style="padding:9px 12px" onclick="logout()">↗</button><button class="btn-outline" style="padding:9px 12px;font-size:18px" onclick="toggleMenu()">☰</button>';
    document.getElementById('heroGuest').style.display='none';
    document.getElementById('heroLogin').style.display='block';
  }else{
    h.innerHTML='<button class="btn-outline" style="padding:9px 16px" onclick="show(\'akun\')">Masuk</button><button class="btn-red" style="padding:9px 16px" onclick="show(\'akun\')">Daftar</button><button class="btn-outline" style="padding:9px 12px;font-size:18px" onclick="toggleMenu()">☰</button>';
    document.getElementById('heroGuest').style.display='block';
    document.getElementById('heroLogin').style.display='none';
  }
}
function logout(){sudahLogin=false;localStorage.removeItem('nc_login');updateHeader();refresh();show('home');alert('Kamu sudah keluar.')}
function refresh(){
  let s=saldo.toLocaleString('id-ID');
  let t=document.getElementById('saldoTop');if(t)t.innerText=s;
  document.getElementById('saldoTop2').innerText=s;
  document.getElementById('saldoMenu').innerText=fmt(saldo);
  let h=document.getElementById('saldoHero');if(h)h.innerText=fmt(saldo);
  document.getElementById('saldoAkun').innerText=fmt(saldo);
  localStorage.setItem('nc_saldo',saldo);
}
function show(id,el){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.menu-pills button').forEach(b=>b.classList.remove('active'));
  if(el)el.classList.add('active');
  document.getElementById('menuBurger').style.display='none';
  window.scrollTo(0,0);
}
function showTab(id,el){
  ['tabRingkasan','tabCustomer','tabTransaksi','tabDeposit','tabModal','tabCS','tabAkun'].forEach(t=>document.getElementById(t).style.display='none');
  document.getElementById(id).style.display='block';
  document.querySelectorAll('.owner-tabs button').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
}
function pilihServer(s,el){
  serverAktif=s;
  document.querySelectorAll('.server').forEach(x=>x.classList.remove('active'));
  el.classList.add('active');
  let info=document.getElementById('serverInfo');if(info)info.innerHTML='Server aktif: <b>'+s+'</b> - '+(s=='V1'?'Harga normal':s=='V2'?'Stok paling lengkap':'Harga paling terjangkau');
}
function bendera(n){
  let m={'Indonesia':'🇮🇩','Amerika Serikat':'🇺🇸','Jepang':'🇯🇵','Korea Selatan':'🇰🇷','Singapura':'🇸🇬','Malaysia':'🇲🇾','Thailand':'🇹🇭','Vietnam':'🇻🇳','Filipina':'🇵🇭','India':'🇮🇳','China':'🇨🇳','Inggris':'🇬🇧','Jerman':'🇩🇪','Prancis':'🇫🇷','Australia':'🇦🇺','Kanada':'🇨🇦','Brasil':'🇧🇷','Rusia':'🇷🇺','Turki':'🇹🇷','Arab Saudi':'🇸🇦','Uni Emirat Arab':'🇦🇪'};
  return m[n]||'🏳️';
}
function renderNegara(list){
  document.getElementById('gridNegara').innerHTML=list.map(n=>`<div class="negara-item ${n==negaraPilih?'active':''}" onclick="pilihNegara('${n}',this)">${bendera(n)} ${n.toLowerCase()}</div>`).join('');
  document.getElementById('jmlNegara').innerText=list.length+' negara';
}
function renderLayanan(list){
  document.getElementById('gridLayanan').innerHTML=list.map(l=>`<div class="layanan-item ${l[0]==layananPilih?'active':''}" onclick="pilihLayanan('${l[0]}',${l[1]},this)"><b>${l[0]}</b><br><small>mulai Rp ${l[1].toLocaleString('id-ID')}</small><br><small>stok ${l[2].toLocaleString('id-ID')} • ${l[3]} harga</small></div>`).join('');
  document.getElementById('jmlLayanan').innerText=list.length+' layanan';
  document.getElementById('layananKosong').style.display=list.length?'none':'block';
}
function pilihNegara(n,el){negaraPilih=n;document.querySelectorAll('.negara-item').forEach(x=>x.classList.remove('active'));el.classList.add('active');updateBar()}
function pilihLayanan(nama,harga,el){layananPilih=nama;hargaPilih=harga;document.querySelectorAll('.layanan-item').forEach(x=>x.classList.remove('active'));el.classList.add('active');updateBar()}
function filterNegaraGrid(){let q=document.getElementById('cariNegara').value.toLowerCase();renderNegara(NEGARA_GRID.filter(n=>n.toLowerCase().includes(q)))}
function filterLayananGrid(){let q=document.getElementById('cariLayanan').value.toLowerCase();renderLayanan(LAYANAN_GRID.filter(l=>l[0].toLowerCase().includes(q)))}
function updateBar(){
  let bar=document.getElementById('barBeli');bar.style.display='block';
  document.getElementById('barNama').innerText=layananPilih?layananPilih:'Pilih layanan dulu';
  document.getElementById('barNegara').innerText=negaraPilih;
  document.getElementById('barHarga').innerText=layananPilih?fmt(hargaPilih):'Rp 0';
  document.getElementById('barSaldo').innerText=fmt(saldo);
  document.getElementById('saldoAkun').innerText=fmt(saldo);
}
function beliNomorDariBar(){if(!layananPilih){alert('Pilih layanan dulu!');return}beliNomor()}
function beliNomor(){
  let nama=layananPilih, harga=hargaPilih, negara=negaraPilih;
  if(!nama){alert('Pilih layanan dulu');return}
  if(saldo<harga){alert('Saldo tidak cukup! Isi saldo dulu.');show('saldo');return}
  saldo-=harga;refresh();updateBar();
  let nomor='+62 812-'+Math.floor(Math.random()*9000+1000)+'-'+Math.floor(Math.random()*9000+1000);
  document.getElementById('hasilNomor').innerHTML=`<div class="card" style="background:#0F0A0A"><b>Nomor Kamu: ${nomor}</b><br><span class="muted">Negara: ${negara} • Layanan: ${nama} • Server ${serverAktif} • Menunggu OTP...</span><br><br><b id="otpTxt">⏳ Mencari OTP...</b><br><br><button class="btn-outline" onclick="batalOrder(${harga},this)">Batalkan & Kembalikan Saldo</button></div>`;
  let card=`<div class="card"><b>${nama} (${negara})</b><br><span class="muted">${nomor} • ${fmt(harga)}</span></div>`;
  document.getElementById('riwayatOrder').innerHTML=card+document.getElementById('riwayatOrder').innerHTML;
  document.getElementById('pesananTerakhir').innerHTML=card;
  setTimeout(()=>{let otp=Math.floor(100000+Math.random()*900000);let el=document.getElementById('otpTxt');if(el)el.innerHTML=`✅ OTP Kamu: <span style="color:#FACC15;font-size:20px">${otp}</span> <button onclick="navigator.clipboard.writeText('${otp}');alert('OTP tersalin!')">Salin</button>`},5000);
}
function batalOrder(harga,btn){saldo+=harga;refresh();updateBar();btn.parentElement.innerHTML='<b>Dibatalkan. Saldo dikembalikan.</b>';alert('Saldo kembali '+fmt(harga))}
function pilihNominal(n,el){nominalPilih=n;document.getElementById('nominal').value=n;document.getElementById('nomTxt').innerText=fmt(n);document.getElementById('btnNom').innerText=n.toLocaleString('id-ID');document.querySelectorAll('.nom-grid button').forEach(c=>c.classList.remove('active'));el.classList.add('active')}
function buatQR(){
  let nom=parseInt(document.getElementById('nominal').value||nominalPilih);
  if(nom<10000){alert('Minimal Rp 10.000');return}
  let biaya=Math.round(nom*0.015)+3, total=nom+biaya;
  let kode='3ae5d59-'+Math.floor(Math.random()*9000+1000);
  let detik=14*60+39;
  document.getElementById('qrArea').innerHTML=`<div class="card"><div class="sb"><b>Pembayaran QRIS</b><span class="badge-gold" id="timerQR">14:39</span></div><p class="muted">● Live - status dicek otomatis tiap detik</p><div class="row-between"><span>Saldo diterima</span><b>${fmt(nom)}</b></div><div class="row-between"><span>Biaya layanan QRIS</span><b>${fmt(biaya)}</b></div><div class="row-between"><span>Total bayar</span><b class="gold">${fmt(total)}</b></div><div style="text-align:center;background:#fff;padding:16px;border-radius:16px;margin:12px 0"><img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=NOKOSCEPAT-${kode}" style="width:200px;height:200px"><br><small style="color:#000">ID DEPOSIT ${kode}</small></div><div class="row-btn"><button class="btn-outline" onclick="konfirmasiDeposit(${nom},'${kode}')">↻ Cek sekarang</button><button class="btn-red" onclick="show('beli')">Beli nomor sekarang</button></div><br><button class="btn-outline full" onclick="document.getElementById('qrArea').innerHTML=''">✕ Batal</button><p class="muted" style="text-align:center">QRIS dibuat. Scan dan bayar sebelum waktu habis.</p></div>`;
  let iv=setInterval(()=>{detik--;let m=Math.floor(detik/60), s=detik%60;let el=document.getElementById('timerQR');if(!el){clearInterval(iv);return}el.innerText=m+':'+(s<10?'0'+s:s);if(detik<=0){clearInterval(iv);el.innerText='Habis'}},1000);
}
function konfirmasiDeposit(nom,kode){
  document.getElementById('qrArea').innerHTML='<p style="text-align:center">⏳ Mengecek pembayaran...</p>';
  setTimeout(()=>{saldo+=nom;refresh();updateBar();document.getElementById('qrArea').innerHTML=`<div class="card-gold" style="text-align:center">✅ Deposit Berhasil! Saldo +${fmt(nom)}</div>`;document.getElementById('riwayatDeposit').innerHTML=`<div class="row-between"><span><b>${fmt(nom)}</b><br><small class="muted">Baru saja • QRIS</small></span><span><span class="badge-green">Masuk</span> <button class="btn-outline" style="padding:6px 10px">Bayar</button></span></div>`+document.getElementById('riwayatDeposit').innerHTML},2000);
}
function kirimChat(){
  let v=document.getElementById('chatInput').value;if(!v)return;
  document.getElementById('chatOut').innerHTML+=`<div class="chat-bubble" style="background:#7F1D1D;text-align:right;margin-left:40px">${v}</div><div class="chat-bubble">Halo! Untuk <b>${v}</b>, coba cek di menu Panduan. Kalau OTP belum masuk, tunggu sampai masa tunggu habis lalu batalkan, saldo kembali otomatis.</div>`;
  document.getElementById('chatInput').value='';
}
function setLoginMode(mode,el){
  let isDaftar=mode=='daftar';
  document.getElementById('btnLogin').innerText=isDaftar?'Buat akun':'Masuk';
  document.getElementById('judulAkun').innerText=isDaftar?'Daftar akun baru':'Masuk ke akunmu';
  document.getElementById('descAkun').innerText=isDaftar?'Email dan nama harus unik — tidak boleh sama dengan akun lain. Saldo bisa diisi kapan saja lewat QRIS.':'Masuk dengan email yang kamu pakai saat daftar.';
  document.getElementById('namaLabel').style.display=isDaftar?'block':'none';
  document.getElementById('namaLogin').style.display=isDaftar?'block':'none';
  document.getElementById('konfirmLabel').style.display=isDaftar?'block':'none';
  document.getElementById('konfirmLogin').style.display=isDaftar?'block':'none';
  document.querySelectorAll('.tabs-login button').forEach(b=>b.classList.remove('active'));el.classList.add('active');
}
function login(){
  let e=document.getElementById('emailLogin').value, p=document.getElementById('passLogin').value;
  if(!e){alert('Isi email dulu');return}
  if(!p||p.length<6){alert('Password minimal 6 karakter');return}
  let nama=document.getElementById('namaLogin').value||'MASUK';
  if(document.getElementById('btnLogin').innerText=='Buat akun'){if(!nama){alert('Isi nama dulu');return}alert('Akun berhasil dibuat! Selamat datang '+nama)}else{alert('Berhasil masuk.')}
  sudahLogin=true;localStorage.setItem('nc_login','1');
  document.getElementById('namaUser').innerText=nama.toUpperCase();
  updateHeader();refresh();show('home',document.querySelectorAll('.menu-pills button')[0]);
}
function beliCepat(nama,harga){show('beli');layananPilih=nama;hargaPilih=harga;renderLayanan(LAYANAN_GRID);updateBar();alert('Dipilih: '+nama+' - '+fmt(harga)+' (Server '+serverAktif+')')}

try{
  renderNegara(NEGARA_GRID);
  renderLayanan(LAYANAN_GRID);
  updateHeader();
  refresh();
  updateBar();
  let pop=document.getElementById('populer');
  if(pop) pop.innerHTML=LAYANAN_GRID.slice(0,6).map(l=>`<div class="stat" onclick="beliCepat('${l[0]}',${l[1]})"><b>${l[0]}</b><br><span class="gold">${fmt(l[1])}</span><br><small class="muted">stok tersedia • ${l[3]} pilihan harga</small></div>`).join('');
}catch(e){ console.log('Init error:',e); }
