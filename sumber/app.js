const $ = selector => document.querySelector(selector);
const pages = [...document.querySelectorAll('.page')];
const music = $('audio');
const toggle = $('#music');
const loader = $('.loader');
const locate = $('#locate');
let page = 0, task;
music.volume = .45;
function soundState() {
  toggle.setAttribute('aria-pressed', String(!music.paused));
  toggle.setAttribute('aria-label', music.paused ? 'Putar musik' : 'Jeda musik');
}
function play() { music.play().catch(soundState); }
music.onplay = music.onpause = soundState;
toggle.onclick = () => music.paused ? play() : music.pause();
function resetLocation() {
  clearInterval(task);
  $('.venue-actions').hidden = $('.hint').hidden = false;
  loader.hidden = true;
}
function show(id) {
  resetLocation();
  page = pages.findIndex(el => el.id === id);
  pages.forEach((el,i) => el.hidden = i !== page);
  $('nav').hidden = page === 0;
  if (!page) { music.pause(); music.currentTime = 0; }
  window.scrollTo(0,0);
  pages[page].querySelector('h1,h2').focus({preventScroll:true});
}
$('#open').onclick = () => { play(); show('invite'); };
$('#previous').onclick = () => show(pages[Math.max(0,page-1)].id);
document.querySelectorAll('[data-next]').forEach(el => el.onclick = () => show(el.dataset.next));
const target = Date.parse('2027-02-20T08:00:00+07:00');
function tick(){
  const left = Math.max(0,Math.floor((target-Date.now())/1000));
  const values = [Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];
  document.querySelectorAll('.clock b').forEach((el,i)=>el.textContent=String(values[i]).padStart(2,'0'));
}
tick();setInterval(tick,1000);
locate.onclick = () => {
  $('.venue-actions').hidden = $('.hint').hidden = true;
  loader.hidden = false;
  const steps = ['Mencari lokasi resepsi…','Mengecek saldo Ilham…','Menghitung ulang jumlah tamu…','Mengalihkan rute…'];
  const start = performance.now();
  let index = -1;
  const step = () => {
    const elapsed = performance.now() - start;
    if (elapsed >= 3800) {show('joke');return;}
    $('progress').value = Math.min(99,elapsed/36);
    const next = Math.floor(elapsed/950);
    if(index!==next){index=next;$('.loader p').textContent=steps[index];}
  };
  step();task=setInterval(step,60);
  loader.scrollIntoView({block:'nearest'});
};
$('#gift').onclick = () => $('#coupon').showModal();

const envelope = $('#envelope');
const jokes = {
  parking: ['“Kiri… kiri… hop! Pas!”', 'Terima kasih. Motornya sudah kami keluarkan. Ilham juga baru tahu kalau hari ini dia jadi tukang parkir.'],
  class: ['“Dari kami sekelas.”', 'Ilham sudah terharu lihat nama kalian di amplop. Terus Sinta nanya, “Ini per orang atau udah total?”'],
  million: ['“Sin, jangan bilang ini prank dulu.”', 'Lima menit lalu Ilham cuma iseng bikin undangan. Sekarang dia sudah tanya harga sewa gedung.'],
  wish: ['Aamiin, tapi sebentar…', 'Awalnya “semoga kalian bahagia”. Kok tiga paragraf berikutnya tentang kamu sama dia?']
};
let lastChoice;
function chooseAgain() {
  envelope.classList.remove('opened');
  $('#pick').hidden = false;
  $('#reply').hidden = true;
  envelope.scrollTop = 0;
  if (envelope.open) lastChoice.focus({preventScroll:true});
}
document.querySelectorAll('.envelope-link').forEach(button => {
  button.onclick = () => { chooseAgain(); envelope.showModal(); envelope.scrollTop = 0; };
});
envelope.querySelectorAll('.dismiss').forEach(button => button.onclick = () => envelope.close());
$('#retry').onclick = chooseAgain;
envelope.querySelectorAll('[data-choice]').forEach(button => {
  button.onclick = () => {
    lastChoice = button;
    const [title, text] = jokes[button.dataset.choice];
    $('#chosen').textContent = button.textContent;
    $('#punch').textContent = title;
    $('#message').textContent = text;
    $('#pick').hidden = true;
    $('#reply').hidden = false;
    envelope.classList.add('opened');
    $('#punch').focus({preventScroll:true});
    envelope.scrollTop = 0;
  };
});
