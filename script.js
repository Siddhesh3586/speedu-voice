'use strict';
const $ = id => document.getElementById(id);
const state = { voice: true, listening: false, speaking: false };
const SITES = [
  ['portfolio', 'https://siddhesh3586.github.io/', 'Portfolio'],
  ['rakshacam', 'https://siddhesh3586.github.io/rakshacam-cctv/', 'RakshaCam CCTV'],
  ['cctv', 'https://siddhesh3586.github.io/rakshacam-cctv/', 'RakshaCam CCTV'],
  ['clipforge', 'https://siddhesh3586.github.io/clipforge-clipping/', 'ClipForge'],
  ['viralcut', 'https://siddhesh3586.github.io/viralcut-ai/', 'VIRALCUT AI'],
  ['sidstore', 'https://siddhesh3586.github.io/sidstore-ecommerce/', 'SidStore'],
  ['expense', 'https://siddhesh3586.github.io/expense-tracker/', 'Expense Tracker'],
  ['habit', 'https://siddhesh3586.github.io/habit-tracker/', 'Habit Tracker'],
  ['resume', 'https://siddhesh3586.github.io/resume-builder/', 'Resume Builder'],
  ['invoice', 'https://siddhesh3586.github.io/invoice-generator/', 'Invoice Generator'],
  ['quiz', 'https://siddhesh3586.github.io/quiz-app/', 'Quiz App'],
  ['stock', 'https://siddhesh3586.github.io/stock-watchlist/', 'Stock Watchlist'],
  ['emi', 'https://siddhesh3586.github.io/emi-calculator/', 'EMI Calculator'],
  ['movie', 'https://siddhesh3586.github.io/movie-watchlist/', 'Movie Watchlist'],
  ['recipe', 'https://siddhesh3586.github.io/recipe-finder/', 'Recipe Finder'],
  ['pomodoro', 'https://siddhesh3586.github.io/pomodoro-timer/', 'Pomodoro Timer'],
  ['prompt', 'https://siddhesh3586.github.io/ai-prompt-library/', 'AI Prompt Library'],
  ['github', 'https://github.com/Siddhesh3586', 'GitHub profile'],
  ['instagram', 'https://www.instagram.com/sid.onlyfriends_/', 'Instagram'],
  ['gmail', 'https://mail.google.com/', 'Gmail'],
  ['whatsapp', 'https://web.whatsapp.com/', 'WhatsApp Web']
];
const JOKES = [
  'Programmer apni biwi se bola: tum meri life ki semicolon ho, tumhare bina sab error lagta hai!',
  'Wi-Fi aur biwi mein kya common hai? Dono ke signal kabhi-kabhi bina wajah chale jaate hain!',
  'Teacher: Beta, bada hoke kya banoge? Student: Sir, pehle chhota toh rehne do, homework hi bahut hai!',
  'Gym trainer bola: kal se diet pakki. Maine bola: bhai, kal toh roz aata hai!'
];
const MOTIVATION = [
  'Bhai, tu roz kuch naya bana raha hai. Yahi consistency ek din sabko hairaan karegi. Lage reh!',
  'Slow progress bhi progress hai. Rukna mat, bas chalte reh.',
  'Tera portfolio khud bol raha hai tu kitna serious hai. Ab bas khud pe bharosa rakh.'
];

function toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),3200); }
setInterval(()=>{ $('clock').textContent=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}); },1000);

function addMsg(text, who){
  const div=document.createElement('div');
  div.className='msg '+who;
  div.textContent=text;
  const small=document.createElement('small');
  small.textContent=(who==='me'?'Siddhesh':'Speedu')+' · '+new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  div.append(small);
  $('messages').append(div);
  $('messages').scrollTop=$('messages').scrollHeight;
}
function speak(text){
  if(!state.voice || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text.replace(/[🎙⚡✅📝⏰🚀🔥😄]/g,''));
  u.lang=/[\u0900-\u097F]/.test(text)?'hi-IN':'en-IN';
  u.rate=1.02;
  u.onstart=()=>{ state.speaking=true; $('orbBtn').classList.add('speaking'); };
  u.onend=u.onerror=()=>{ state.speaking=false; $('orbBtn').classList.remove('speaking'); };
  speechSynthesis.speak(u);
}
function reply(text, speakText){
  addMsg(text,'speedu');
  speak(speakText||text);
}

/* notes + reminders */
function load(key){ try{ return JSON.parse(localStorage.getItem(key)||'[]'); }catch(e){ return []; } }
function save(key,val){ try{ localStorage.setItem(key,JSON.stringify(val)); }catch(e){} }
function renderLists(){
  const notes=load('speedu-notes'), rems=load('speedu-reminders');
  $('notesList').innerHTML=notes.length?'':'<li class="muted">Abhi koi note nahi. Bol: “Note karo…”</li>';
  notes.slice().reverse().forEach(n=>{ const li=document.createElement('li'); li.textContent=n; $('notesList').append(li); });
  $('remindersList').innerHTML=rems.length?'':'<li class="muted">Abhi koi reminder nahi. Bol: “5 minute mein yaad dilao…”</li>';
  rems.slice().reverse().forEach(r=>{ const li=document.createElement('li');
    li.textContent=r.text+' — '+new Date(r.at).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
    $('remindersList').append(li); });
}
function checkReminders(){
  const now=Date.now(); let rems=load('speedu-reminders'); let changed=false;
  rems=rems.filter(r=>{
    if(r.at<=now){ changed=true; reply('⏰ Reminder bhai: '+r.text); toast('⏰ '+r.text); return false; }
    return true;
  });
  if(changed){ save('speedu-reminders',rems); renderLists(); }
}
setInterval(checkReminders,10000);

function openSite(url,name){
  reply('Khul gaya bhai ✅ '+name+' naye tab mein khol diya hai.');
  window.open(url,'_blank','noopener');
}
function cleanQuery(s){
  return s.replace(/(google|youtube|pe|par|search|karo|kar|chalao|chala|bajao|play|do|please|bhai)/gi,' ').replace(/\s+/g,' ').trim();
}


/* Hindi voice recognition often returns Devanagari — map it to the
   Roman Hinglish keywords the commands below understand. */
const DEVANAGARI_MAP = [
  ['पोर्टफोलियो','portfolio'],['रक्षाकैम','rakshacam'],['सीसीटीवी','cctv'],
  ['क्लिपफोर्ज','clipforge'],['वायरलकट','viralcut'],['सिडस्टोर','sidstore'],
  ['एक्सपेंस','expense'],['हैबिट','habit'],['रिज्यूमे','resume'],
  ['इनवॉइस','invoice'],['क्विज़','quiz'],['क्विज','quiz'],['स्टॉक','stock'],
  ['ईएमआई','emi'],['मूवी','movie'],['रेसिपी','recipe'],['पोमोडोरो','pomodoro'],
  ['प्रॉम्प्ट','prompt'],['गिटहब','github'],['इंस्टाग्राम','instagram'],
  ['जीमेल','gmail'],['व्हाट्सएप','whatsapp'],['यूट्यूब','youtube'],['गूगल','google'],
  ['स्पीडू','speedu'],['वेबसाइट','website'],['वेबसाईट','website'],
  ['खोलो','kholo'],['खोल','kholo'],['दिखाओ','dikhao'],['चलाओ','chalao'],['चला','chala'],
  ['बजाओ','bajao'],['गाना','gaana'],['सर्च','search'],['खोजो','search'],
  ['नोट','note'],['लिखो','likho'],['बनाओ','banao'],['करो','karo'],['कर','kar'],
  ['याद दिलाओ','yaad dilao'],['रिमाइंडर','reminder'],
  ['मिनट','minute'],['सेकंड','second'],['घंटे','ghante'],['घंटा','ghante'],
  ['जोक','joke'],['मजाक','mazak'],['हंसाओ','hasao'],['सुनाओ','sunao'],
  ['समय','samay'],['बजे','baje'],['तारीख','tarikh'],['आज','aaj'],['दिन','din'],
  ['हिसाब','hisaab'],['गुणा','guna'],['जोड़','jod'],['घटा','ghata'],['भाग','bhaag'],
  ['मेरी','meri'],['मेरा','mera'],['सारी','saari'],['सब','sab'],
  ['नमस्ते','namaste'],['कौन','kaun'],['तुम','tum'],['धन्यवाद','dhanyavad'],
  ['शुक्रिया','shukriya'],['मस्त','mast'],['बढ़िया','badhiya'],['भाई','bhai'],
  ['को','ko'],['पे','pe'],['पर','par'],['में','mein'],['प्रेरणा','motivation'],['हिम्मत','himmat'],['थक गया','thak gaya']
];
function normalizeSpeech(s){
  let out = s.replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d));
  for(const [hi, roman] of DEVANAGARI_MAP) out = out.split(hi).join(' '+roman+' ');
  return out.replace(/\s+/g,' ').trim();
}

function handle(raw){
  const text=raw.trim(); if(!text) return;
  addMsg(text,'me');
  $('heard').textContent='“'+text+'”';
  const t=normalizeSpeech(text.toLowerCase());

  if(/(whatsapp).*(speedu|asli|real)|speedu ko whatsapp/.test(t)){
    reply('Asli Speedu WhatsApp pe hai bhai ⚡ WhatsApp khol raha hu, waha voice note bhej dena, main sab kaam kar dunga.');
    setTimeout(()=>window.open('https://web.whatsapp.com/','_blank','noopener'),900);
    return;
  }
  for(const [key,url,name] of SITES){
    if(t.includes(key) && /(kholo|khol|open|chalao|dikhao|website|site|page)/.test(t)){ openSite(url,name); return; }
  }
  if(/meri websites|saari websites|sab websites|my websites/.test(t)){ openSite('https://siddhesh3586.github.io/','Portfolio — saari websites yahi hain'); return; }
  if(/youtube/.test(t)){
    const q=cleanQuery(t.replace('youtube',''))||'lofi music';
    reply('YouTube pe “'+q+'” chala diya 🎵');
    window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'_blank','noopener');
    return;
  }
  if(/google|search/.test(t)){
    const q=cleanQuery(t)||'Siddhesh portfolio';
    reply('Google pe “'+q+'” search kar diya 🔍');
    window.open('https://www.google.com/search?q='+encodeURIComponent(q),'_blank','noopener');
    return;
  }
  if(/\btime\b|samay|baje|kitne baje/.test(t)){
    reply('Abhi '+new Date().toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})+' baje hain bhai ⏰');
    return;
  }
  if(/date|tarikh|tareekh|aaj ka din|day/.test(t)){
    reply('Aaj '+new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' hai 📅');
    return;
  }
  const math=t.match(/(\d+(?:\.\d+)?)\s*(guna|times|x|\*|plus|jod|\+|minus|ghata|-|bhaag|divide|\/)\s*(\d+(?:\.\d+)?)/);
  if(math){
    const a=parseFloat(math[1]), b=parseFloat(math[3]), op=math[2];
    let ans;
    if(['guna','times','x','*'].includes(op)) ans=a*b;
    else if(['plus','jod','+'].includes(op)) ans=a+b;
    else if(['minus','ghata','-'].includes(op)) ans=a-b;
    else ans=b===0?'zero se bhaag nahi hota bhai':a/b;
    reply('Hisaab ready 🧮 '+a+' '+op+' '+b+' = '+ans);
    return;
  }
  const note=t.match(/note (karo|kar|likho|banao)\s+(.+)/);
  if(note){
    const notes=load('speedu-notes'); notes.push(note[2]); save('speedu-notes',notes); renderLists();
    reply('Note kar liya bhai 📝 “'+note[2]+'”');
    return;
  }
  const rem=t.match(/(\d+)\s*(minute|min|second|sec|ghante|hour)[^]*?(yaad dilao|remind|reminder)\s*(.+)?/);
  if(rem){
    const n=Number(rem[1]);
    const ms=n*(/second|sec/.test(rem[2])?1000:/ghante|hour/.test(rem[2])?3600000:60000);
    const what=(rem[4]||'kaam hai bhai').trim();
    const rems=load('speedu-reminders'); rems.push({text:what,at:Date.now()+ms}); save('speedu-reminders',rems); renderLists();
    reply('Reminder lag gaya ⏰ '+n+' '+rem[2]+' mein yaad dila dunga: '+what);
    return;
  }
  if(/joke|hasao|mazak/.test(t)){ reply(JOKES[Math.floor(Math.random()*JOKES.length)]+' 😄'); return; }
  if(/motivat|himmat|thak gaya|give up/.test(t)){ reply(MOTIVATION[Math.floor(Math.random()*MOTIVATION.length)]+' 🔥'); return; }
  if(/^(hi|hello|hey|namaste|speedu|bhai)\b/.test(t)){
    reply('Haan bhai, Speedu hazir hai ⚡ Bol kya kaam hai? Website kholu, search karu, note banau?');
    return;
  }
  if(/kaun ho|tum kaun|who are you|tera naam/.test(t)){
    reply('Main Speedu hu — tera voice assistant ⚡ Aur mera bada bhai, asli Speedu, WhatsApp pe rehta hai jo teri websites banata hai.');
    return;
  }
  if(/thank|shukriya|dhanyavad|mast|badhiya/.test(t)){ reply('Arre bhai, ye toh mera kaam hai 😎 Aur kuch bol.'); return; }

  reply('Samajh gaya bhai, lekin ye wala kaam asli Speedu karega. Google pe search kar deta hu, ya bol “Speedu ko WhatsApp karo” toh seedha wahi bhej dunga.');
  setTimeout(()=>window.open('https://www.google.com/search?q='+encodeURIComponent(text),'_blank','noopener'),1200);
}

/* voice recognition */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
if(SR){
  rec=new SR();
  rec.lang='hi-IN'; rec.interimResults=true; rec.maxAlternatives=1;
  rec.onresult=e=>{
    let interim='', final='';
    for(const r of e.results){ if(r.isFinal) final+=r[0].transcript; else interim+=r[0].transcript; }
    $('heard').textContent='“'+(final||interim)+'”';
    if(final) handle(final);
  };
  rec.onend=()=>{ state.listening=false; $('orbBtn').classList.remove('listening');
    $('orbStatus').textContent='Orb pe tap kar aur bol — Hindi ya English, dono chalega'; };
  rec.onerror=e=>{
    state.listening=false; $('orbBtn').classList.remove('listening');
    if(e.error==='not-allowed') toast('Mic permission nahi mili bhai — browser mein allow karo');
    else if(e.error==='no-speech') toast('Kuch suna nahi bhai, fir se bol');
  };
}
$('orbBtn').addEventListener('click',()=>{
  if(!rec){ toast('Is browser mein voice recognition nahi hai — Chrome/Edge try karo, ya type karo'); return; }
  if(state.listening){ rec.stop(); return; }
  try{
    rec.start(); state.listening=true;
    $('orbBtn').classList.add('listening');
    $('orbStatus').textContent='Sun raha hu bhai… bol 🎙';
  }catch(e){ /* already started */ }
});
$('typeForm').addEventListener('submit',e=>{
  e.preventDefault();
  const v=$('typeInput').value; $('typeInput').value='';
  handle(v);
});
$('chips').addEventListener('click',e=>{
  if(e.target.tagName==='BUTTON') handle(e.target.textContent);
});
$('voiceToggle').addEventListener('click',()=>{
  state.voice=!state.voice;
  $('voiceToggle').setAttribute('aria-checked',String(state.voice));
  if(!state.voice && window.speechSynthesis) speechSynthesis.cancel();
  toast(state.voice?'Speedu ki awaaz on 🔊':'Awaaz band 🔇');
});
renderLists(); checkReminders();
addMsg('Namaste bhai 🙏 Main Speedu Voice hu. Orb dabaa ke bol — “mera portfolio kholo”, “note karo…”, “joke sunao” — sab ho jayega.','speedu');
