let saldo = parseInt(localStorage.getItem('nc_saldo')||'0');
let nominalPilih = 25000;
let serverAktif = 'V1';

const NEGARA = ["Indonesia","Amerika Serikat","Malaysia","Singapura","Thailand","Vietnam","Filipina","India","Pakistan","Bangladesh","Brazil","Meksiko","Kolombia","Argentina","Chile","Peru","Venezuela","Inggris","Jerman","Prancis","Belanda","Spanyol","Italia","Portugal","Rusia","Ukraina","Polandia","Turki","Arab Saudi","Uni Emirat Arab","Qatar","Kuwait","Mesir","Nigeria","Kenya","Afrika Selatan","Australia","Selandia Baru","Jepang","Korea Selatan","China","Hong Kong","Taiwan","Kanada","Kamboja","Myanmar","Laos","Brunei","Timor Leste","Nepal","Sri Lanka","Mongolia","Kazakhstan","Uzbekistan","Kyrgyzstan","Tajikistan","Turkmenistan","Afghanistan","Iran","Irak","Israel","Yordania","Lebanon","Yaman","Oman","Bahrain","Georgia","Armenia","Azerbaijan","Belarus","Moldova","Rumania","Hungaria","Ceko","Slovakia","Austria","Swiss","Belgia","Swedia","Norwegia","Denmark","Finlandia","Irlandia","Yunani","Bulgaria","Kroasia","Serbia","Bosnia","Albania","Makedonia","Montenegro","Islandia","Estonia","Latvia","Lituania","Slovenia","Luksemburg","Malta","Siprus","Maroko","Aljazair","Tunisia","Libya","Sudan","Ethiopia","Ghana","Pantai Gading","Senegal","Kamerun","Angola","Zambia","Zimbabwe","Madagaskar","Uganda","Tanzania","Mozambik","Botswana","Namibia","Mauritius","Ekuador","Bolivia","Paraguay","Uruguay","Guyana","Suriname","Belize","Guatemala","Honduras","El Salvador","Nikaragua","Kosta Rika","Panama","Kuba","Haiti","Republik Dominika","Jamaika","Trinidad","Bahama","Fiji","Papua Nugini","Samoa","Tonga","Vanuatu","Kepulauan Solomon","Maladewa","Bhutan","Liechtenstein","Monako","Andorra","San Marino","Vatikan","Palestina","Somalia","Djibouti","Eritrea","Chad","Niger","Mali","Burkina Faso","Guinea","Sierra Leone","Liberia","Togo","Benin","Kongo","Gabon","Guinea Khatulistiwa","Republik Afrika Tengah","Burundi","Rwanda","Malawi","Lesotho","Eswatini","Komoro","Seychelles","Sao Tome","Cabo Verde","Mauritania","Gambia","Guinea-Bissau","Kaledonia Baru","Polinesia Prancis","Guam","Puerto Riko","Bermuda","Greenland","Kepulauan Faroe","Gibraltar","Isle of Man","Jersey","Guernsey","Aruba","Curacao","Sint Maarten","Kepulauan Virgin","Kepulauan Cayman","Montserrat","Anguilla","Saint Kitts","Antigua","Dominika","Saint Lucia","Grenada","Barbados","Saint Vincent","Kosovo","Makau"];

const LAYANAN = [["WhatsApp",4444],["Telegram",2894],["Instagram",800],["Shopee",1409],["Gojek",1897],["Facebook",797],["WhatsApp Business",4500],["Google / Gmail",4000],["TikTok",3000],["Tokopedia",3800],["Lazada",3800],["DANA",3000],["OVO",3000],["GoPay",3000],["PayPal",6000],["Binance",5500],["Bybit",5500],["OKX",5500],["Indodax",5000],["Pintu",5000],["Twitter / X",3500],["Discord",2800],["Signal",2500],["Line",3000],["WeChat",3500],["KakaoTalk",3000],["Snapchat",3200],["Pinterest",3000],["Reddit",3000],["LinkedIn",4000],["YouTube",3500],["Netflix",5000],["Spotify",3500],["Apple ID",4500],["Microsoft",4000],["Steam",4000],["Roblox",3500],["Free Fire",3500],["Mobile Legends",3500],["PUBG",3500],["Amazon",4500],["Alibaba",4500],["AliExpress",4000],["eBay",4000],["Temu",4000],["Tinder",4000],["Bumble",4000],["Zoom",3500],["ChatGPT / OpenAI",5000],["Claude",5000],["Gemini",5000],["Uber",3500],["Airbnb",4500],["Traveloka",4000],["Wise",5000],["Revolut",5000],["Payoneer",5000],["Twitch",3500],["OnlyFans",6000],["SMS Verifikasi Lainnya",2500]];

function fmt(n){return 'Rp '+n.toLocaleString('id-ID')}
function refresh(){
  document.getElementById('saldoTop').innerText = saldo.toLocaleString('id-ID');
  document.getElementById('saldoTop2').innerText = saldo.toLocaleString('id-ID');
  document.getElementById('saldoHero').innerText = fmt(saldo);
  document.getElementById('saldoAkun').innerText = fmt(saldo);
  localStorage.setItem('nc_saldo',saldo);
}
function show(id,el){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.menu-pills button').forEach(b=>b.classList.remove('active'));
  if(el) el.classList.add('active');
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
  document.getElementById('serverInfo').innerHTML='Server aktif: <b>'+s+'</b> - '+(s=='V1'?'Harga normal':s=='V2'?'Stok paling lengkap':'Harga paling terjangkau');
}
function isiDropdown(){
  document.getElementById('negara').innerHTML=NEGARA.map(n=>`<option>${n}</option>`).join('');
  document.getElementById('layanan').innerHTML=LAYANAN.map(l=>`<option value="${l[1]}">${l[0]} - ${fmt(l[1])}</option>`).join('');
  updateHarga();
}
function filterNegara(){
  let q=document.getElementById('cariNegara').value.toLowerCase();
  document.getElementById('negara').innerHTML=NEGARA.filter(n=>n.toLowerCase().includes(q)).map(n=>`<option>${n}</option>`).join('');
}
function filterLayanan(){
  let q=document.getElementById('cariLayanan').value.toLowerCase();
  document.getElementById('layanan').innerHTML=LAYANAN.filter(l=>l[0].toLowerCase().includes(q)).map(l=>`<option value="${l[1]}">${l[0]} - ${fmt(l[1])}</option>`).join('');
  updateHarga();
}
function updateHarga(){
  let el=document.getElementById('layanan');
  if(!el) return;
  document.getElementById('hargaTxt').innerText=fmt(parseInt(el.value||4444));
}
function beliCepat(nama,harga){
  show('beli');
  let sel=document.getElementById('layanan');
  for(let i=0;i<sel.options.length;i++){ if(sel.options[i].text.includes(nama)){ sel.selectedIndex=i; break; } }
  updateHarga();
  alert('Dipilih: '+nama+' - '+fmt(harga)+' (Server '+serverAktif+')');
}
function pilihNominal(n,el){
  nominalPilih=n;
  document.getElementById('nominal').value=n;
  document.getElementById('nomTxt').innerText=fmt(n);
  document.getElementById('btnNom').innerText=n.toLocaleString('id-ID');
  document.querySelectorAll('.nom-grid button').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
}
function buatQR(){
  let nom=parseInt(document.getElementById('nominal').value||nominalPilih);
  if(nom<10000){ alert('Minimal Rp 10.000'); return; }
  let kode='DEP-'+Math.floor(Math.random()*9000+1000);
  document.getElementById('qrArea').innerHTML=`<div class="card" style="text-align:center"><b>Scan QRIS Untuk Bayar</b><br><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=NOKOSINYOK-${kode}" style="margin:12px;background:#fff;padding:8px;border-radius:12px"><br><b>${fmt(nom)}</b><br><span class="muted">${kode} • Menunggu Pembayaran...</span><br><br><button class="btn-gold" onclick="konfirmasiDeposit(${nom},'${kode}')">Saya Sudah Bayar (Simulasi)</button></div>`;
}
function konfirmasiDeposit(nom,kode){
  document.getElementById('qrArea').innerHTML='<p style="text-align:center">⏳ Mengecek pembayaran... 3 detik</p>';
  setTimeout(()=>{
    saldo+=nom; refresh();
    document.getElementById('qrArea').innerHTML=`<div class="card-gold" style="text-align:center">✅ Deposit Berhasil! Saldo +${fmt(nom)}</div>`;
    document.getElementById('riwayatDeposit').innerHTML+=`<div class="row-between"><span><b>${fmt(nom)}</b><br><small class="muted">${kode} • QRIS</small></span><span class="badge-green">Masuk</span></div>`;
    document.getElementById('listDeposit').innerHTML+=`<div class="row-between"><span>customer@email.com<br><small class="muted">QRIS • ${kode}</small></span><span><b>${fmt(nom)}</b> <span class="badge-green">Masuk</span></span></div>`;
  },3000);
}
function beliNomor(){
  let sel=document.getElementById('layanan');
  let nama=sel.options[sel.selectedIndex].text.split(' - ')[0];
  let harga=parseInt(sel.value);
  let negara=document.getElementById('negara').value;
  if(saldo<harga){ alert('Saldo tidak cukup! Isi saldo dulu.'); show('saldo'); return; }
  saldo-=harga; refresh();
  let nomor='+62 812-'+Math.floor(Math.random()*9000+1000)+'-'+Math.floor(Math.random()*9000+1000);
  document.getElementById('hasilNomor').innerHTML=`<div class="card" style="background:#0F0A0A"><b>Nomor Kamu: ${nomor}</b><br><span class="muted">Negara: ${negara} • Layanan: ${nama} • Server ${serverAktif} • Menunggu OTP...</span><br><br><b id="otpTxt">⏳ Mencari OTP...</b><br><br><button class="btn-outline" onclick="batalOrder(${harga},this)">Batalkan & Kembalikan Saldo</button></div>`;
  let card=`<div class="card"><b>${nama} (${negara})</b><br><span class="muted">${nomor} • ${fmt(harga)}</span></div>`;
  document.getElementById('riwayatOrder').innerHTML = card + document.getElementById('riwayatOrder').innerHTML;
  document.getElementById('pesananTerakhir').innerHTML = card;
  setTimeout(()=>{
    let otp=Math.floor(100000+Math.random()*900000);
    let el=document.getElementById('otpTxt');
    if(el) el.innerHTML=`✅ OTP Kamu: <span style="color:#FACC15;font-size:20px">${otp}</span> <button onclick="navigator.clipboard.writeText('${otp}');alert('OTP tersalin!')">Salin</button>`;
  },5000);
}
function batalOrder(harga,btn){ saldo+=harga; refresh(); btn.parentElement.innerHTML='<b>Dibatalkan. Saldo dikembalikan.</b>'; alert('Saldo kembali '+fmt(harga)); }
function kirimChat(){
  let v=document.getElementById('chatInput').value;
  if(!v) return;
  document.getElementById('chatOut').innerHTML+=`<div class="chat-bubble" style="background:#7F1D1D;text-align:right;margin-left:40px">${v}</div><div class="chat-bubble">Halo! Untuk <b>${v}</b>, coba cek di menu Panduan. Kalau OTP belum masuk, tunggu sampai masa tunggu habis lalu batalkan, saldo kembali otomatis.</div>`;
  document.getElementById('chatInput').value='';
}
function setLoginMode(mode,el){
  let isDaftar=mode=='daftar';
  document.getElementById('btnLogin').innerText=isDaftar?'Daftar':'Masuk';
  document.getElementById('namaLabel').style.display=isDaftar?'block':'none';
  document.getElementById('namaLogin').style.display=isDaftar?'block':'none';
  document.querySelectorAll('#akun .row-btn button').forEach(b=>b.className='btn-outline');
  el.className='btn-red';
}
function login(){
  let e=document.getElementById('emailLogin').value;
  if(!e){ alert('Isi email dulu'); return; }
  alert('Selamat datang '+e);
  show('home',document.querySelectorAll('.menu-pills button')[0]);
}
isiDropdown();
refresh();
updateHarga();
document.getElementById('populer').innerHTML = LAYANAN.slice(0,6).map(l=>`<div class="stat" onclick="beliCepat('${l[0]}',${l[1]})"><b>${l[0]}</b><br><span class="gold">${fmt(l[1])}</span><br><small class="muted">Server V1 • Stok tersedia</small></div>`).join('');
