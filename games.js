// The one list of Iramala Games. The home page draws its cards from it, and every game loads it
// to show "More from Iramala Games", so publishing this file updates them all.
// To add a game: one more entry in GAMES, and the two-line block from the README in its page.
//   web: its subdomain of iramala.com.   kind: who it is for, 'solo', 'pair' (any two people) or 'group'.   langs: the languages it can be played in.
//   icon: a 64 by 64 drawing in two strokes, the shape (filled in pink) and the details.
//   tag: what it is, in three or four words.   about: one or two sentences for the home page.
//   old and moved: only for games born on irreflexiones.com. While moved is false, links go to the old address.
window.IRAMALA=(()=>{
const HOME='https://iramala.com/';
const GAMES=[
 {web:'books',old:'libros',moved:true,kind:'solo',langs:'en es',name:{en:'Which book is it?',es:'¿De qué libro es?'},
  icon:['M12 6H52V58H12Q6 58 6 52V12Q6 6 12 6Z','M6 52Q6 46 12 46H52M20 17H42M20 26H34'],
  tag:{en:'Five quotes a day',es:'Cinco frases al día'},
  about:{en:'Five quotes from famous books. Name the book, or take the four options and fewer points.',es:'Cinco frases de libros famosos. Di el libro, o mira las cuatro opciones y gana menos puntos.'}},
 {web:'films',old:'peliculas',moved:true,kind:'solo',langs:'en es',name:{en:'Which film is it?',es:'¿De qué película es?'},
  icon:['M6 28H58V58H6ZM5 16 54 5 57 15 8 27Z','M17 14 25 23M31 10 39 19M44 8 51 16M27 37 38 43 27 50Z'],
  tag:{en:'Five quotes a day',es:'Cinco frases al día'},
  about:{en:'Five lines from films you have probably seen. Or have said you’ve seen.',es:'Cinco frases de películas que seguramente has visto. O has dicho que has visto.'}},
 {web:'whereabouts',old:'whereabouts',moved:true,kind:'solo',langs:'en es',name:{en:'Whereabouts',es:'Whereabouts'},
  icon:['M32 4C46 4 54 14 54 26 54 40 32 60 32 60S10 40 10 26C10 14 18 4 32 4ZM32 17A9 9 0 1 0 32 35 9 9 0 1 0 32 17Z',''],
  tag:{en:'Daily geography',es:'Geografía cada día'},
  about:{en:'Five questions about maps, capitals, rivers and mountains, with a leaderboard to climb.',es:'Cinco preguntas de mapas, capitales, ríos y montañas, con una clasificación para picarse.'}},
 {web:'mrandmrs',old:'party',moved:true,kind:'group',langs:'en es',name:{en:'Mr and Mrs',es:'Mr and Mrs'},
  icon:['M22 24A17 17 0 1 0 22 58 17 17 0 1 0 22 24ZM22 32A9 9 0 1 1 22 50 9 9 0 1 1 22 32ZM44 24A17 17 0 1 0 44 58 17 17 0 1 0 44 24ZM44 32A9 9 0 1 1 44 50 9 9 0 1 1 44 32Z','M37 14 41 7H47L51 14 44 23Z'],
  tag:{en:'For couples',es:'Para parejas'},
  about:{en:'For couples. Find out how well you know each other, in front of everyone.',es:'Para parejas. Descubrid cuánto os conocéis, delante de todos.'}},
 {web:'dilemmas',old:'dilemmas',moved:true,kind:'group',langs:'en es',name:{en:'Dilemmas',es:'Dilemmas'},
  icon:['M29 10H35V50H46V58H18V50H29ZM4 36H26Q24 46 15 46 6 46 4 36ZM38 36H60Q58 46 49 46 40 46 38 36Z','M10 16H54M15 16 6 36M15 16 24 36M49 16 40 36M49 16 58 36'],
  tag:{en:'For arguing',es:'Para discutir'},
  about:{en:'One reads, the rest argue. Once you’ve made up your mind, there’s a twist.',es:'Uno lee y los demás discuten. Cuando ya lo tienes claro, la cosa se complica.'}},
 {web:'singroulette',old:'singroulette',moved:true,kind:'group',langs:'en es',name:{en:'SingRoulette',es:'SingRoulette'},
  icon:['M44 4A16 16 0 1 1 44 36 16 16 0 1 1 44 4ZM29 27 37 35 13 58Q9 61 6 58 3 55 6 51Z','M32 12 52 32M44 4 60 20M29 20 44 35'],
  tag:{en:'Karaoke roulette',es:'Karaoke al azar'},
  about:{en:'Say how the night is going, pull the lever and sing whatever comes up.',es:'Di cómo va la noche, tira de la palanca y canta lo que salga.'}},
 {web:'humroulette',old:'humroulette',moved:true,kind:'group',langs:'en es',name:{en:'HumRoulette',es:'HumRoulette'},
  icon:['M4 36H14Q18 36 18 40V54Q18 58 14 58H10Q4 58 4 50ZM60 36H50Q46 36 46 40V54Q46 58 50 58H54Q60 58 60 50Z','M7 36V32A25 25 0 0 1 57 32V36'],
  tag:{en:'Hum it, guess it',es:'Para tararear'},
  about:{en:'Headphones on. Only you can hear the song, so hum it until someone gets it.',es:'Ponte los auriculares. Solo tú oyes la canción: tararéala hasta que alguien la saque.'}},
 {web:'lasthandup',old:'lasthandup',moved:true,kind:'group',langs:'en es',name:{en:'Last Hand Up',es:'Last Hand Up'},
  icon:['M20 60V46L7 33Q5 26 12 27L20 34V15Q23 10 27 15V28 9Q31 4 35 9V28 12Q39 7 43 12V30 19Q47 14 51 19V42Q50 50 44 54V60Z',''],
  tag:{en:'For owning up',es:'Para confesar'},
  about:{en:'Never done it? Hand down. The last one up has some explaining to do.',es:'¿No lo has hecho nunca? Baja la mano. El último tendrá que dar explicaciones.'}},
 {web:'movieroulette',old:'movieroulette',moved:true,kind:'group',langs:'en es',name:{en:'MovieRoulette',es:'MovieRoulette'},
  icon:['M12 26H52L46 60H18ZM12 26Q4 18 14 14 16 4 26 8 34 2 40 8 52 6 51 15 60 20 52 26Z','M25 26 27 60M39 26 37 60'],
  tag:{en:'Film charades',es:'Películas con mímica'},
  about:{en:'Film charades. It only picks films that everyone in the room should know.',es:'Películas con mímica. Solo salen las que debería conocer todo el mundo en la sala.'}},
 {web:'youfirst',kind:'pair',langs:'en es',name:{en:'You First',es:'Tú primero'},
  icon:['M8 6H40V32H22L12 42V32H8ZM28 24H58V50H52V60L42 50H28Z',''],
  tag:{en:'A talk for two',es:'Conversación para dos'},
  about:{en:'Questions for two that start easy and get closer. One asks, the other goes first.',es:'Preguntas para dos que empiezan fáciles y se van acercando. Una persona pregunta y la otra contesta primero.'}},
 {web:'sayswho',kind:'solo',langs:'en es',name:{en:'Says Who?',es:'¿Quién lo dice?'},
  icon:['M6 6H58V44H30L16 58V44H6Z','M24 20Q24 13 32 13 40 14 40 20 39 25 32 27V30M32 37V37.5'],
  tag:{en:'Ten questions, your topics',es:'Diez preguntas a tu gusto'},
  about:{en:'Pick your topics and answer ten questions. Each answer tells you why, and who says so.',es:'Elige tus temas y contesta diez preguntas. Cada respuesta te cuenta el porqué y quién lo dice.'}},
 {web:'onreflection',kind:'solo',langs:'en es',name:{en:'On Reflection',es:'Pensándolo bien'},
  icon:['M32 36Q10 38 8 16 28 14 32 36ZM32 28Q34 8 56 8 56 28 32 28Z','M32 60V28M14 60H50M18 24 32 36M46 16 32 28'],
  tag:{en:'One good thought a day',es:'Una buena idea al día'},
  about:{en:'Not quite a game. A card a day: cross out the first thought, keep the second, and do one small good thing.',es:'Más que un juego, una tarjeta al día: tacha el primer pensamiento, quédate con el segundo y haz una cosa buena, aunque sea pequeña.'}},
 {web:'actnatural',kind:'group',langs:'en es',name:{en:'Act Natural',es:'Disimula'},
  icon:['M4 18Q18 11 32 19 46 11 60 18 63 46 46 48 37 48 32 39 27 48 18 48 1 46 4 18ZM12 28Q19 21 27 31 18 36 12 28ZM52 28Q45 21 37 31 46 36 52 28Z',''],
  tag:{en:'Find the impostor',es:'A por el impostor'},
  about:{en:'Pass the phone round. Everyone sees the secret word except the impostor, who has to act natural.',es:'Pasad el móvil. Todos ven la palabra secreta menos el impostor, que tiene que disimular.'}},
 {web:'doibite',kind:'group',langs:'en es',name:{en:'Do I Bite?',es:'¿Muerdo?'},
  icon:['M8 26Q8 4 32 4 54 6 56 26L62 38 56 41 57 52Q52 58 42 56L42 62H18V52Q8 42 8 26Z','M14 12H40V32H14ZM20 22H34'],
  tag:{en:'Guess who you are',es:'Adivina quién eres'},
  about:{en:'Everyone knows who or what you are except you. Ask yes or no questions until you work it out.',es:'Todo el mundo sabe quién o qué eres menos tú. Haz preguntas de sí o no hasta que lo descubras.'}},
 {web:'pulltheotherone',kind:'group',langs:'en es',name:{en:'Pull the Other One',es:'¡Anda ya!'},
  icon:['M18 4H38V34Q40 40 52 42 60 44 60 54V58H18Z','M18 50H60M38 24H29M38 14H29'],
  tag:{en:'True or false',es:'¿Verdad o mentira?'},
  about:{en:'Very strange stories, or your own. Did it happen, or did somebody make it up? Vote in teams.',es:'Historias rarísimas, o las vuestras. ¿Ha pasado o se lo ha inventado alguien? Votad por equipos.'}},
];
for(const g of GAMES){
 g.host=g.old&&!g.moved?g.old+'.irreflexiones.com':g.web+'.iramala.com';
 g.link=lang=>`https://${g.host}/`+(lang==='es'&&g.langs.includes('es')?'?lang=es':'');
}
const draw=(g,w=4)=>`<svg viewBox="-4 -4 74 74" aria-hidden="true"><path d="${g.icon[0]}" fill="#ff4f7b" fill-rule="evenodd" transform="translate(4 4)"/><path d="${g.icon.join('')}" fill="none" stroke="#1f49d8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
return{HOME,GAMES,draw};
})();
// "More from Iramala Games", inside each game.
(()=>{try{
const {HOME,GAMES,draw}=IRAMALA,place=document.getElementById('more-games')||document.getElementById('juegos');
if(!place||place.shadowRoot)return;
const root=place.attachShadow({mode:'open'}),here=g=>[g.web+'.iramala.com',g.old+'.irreflexiones.com'].includes(location.hostname);
const el=(t,p,...h)=>{const e=Object.assign(document.createElement(t),p);e.append(...h);return e};
const css=`
section{container-type:inline-size;padding:16px 5px 20px 0;font-size:16px;line-height:1.25;color:#1a1f4d}
p{margin:0 0 10px;font-weight:700}
p a{color:inherit;font-family:"Alfa Slab One",Rockwell,serif;font-weight:400;text-decoration-color:#ff4f7b;text-decoration-thickness:3px;text-underline-offset:3px}
p.count{margin:12px 0 0;font-size:14px;font-weight:500}
p.count a{font-family:inherit}
div{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:10px}
div a{display:grid;grid-template-columns:40px minmax(0,1fr);gap:0 8px;align-items:center;min-height:76px;padding:8px;border-radius:3px;text-decoration:none;color:#1a1f4d;background:#d9e1ff}
div a:nth-child(4n+2),div a:nth-child(4n+3){background:#ffd7e0}
svg{width:40px;height:40px;grid-row:1/3}
b{font-weight:700;align-self:end}
span{font-size:14px;font-weight:500;align-self:start}
b:lang(en),b:lang(es){overflow-wrap:break-word}
@container (max-width:400px){
div{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
div a{grid-template-columns:30px minmax(0,1fr);gap:0 6px;padding:8px 5px}
svg{width:30px;height:30px}
b{font-size:15px;letter-spacing:-.01em}
}
a:hover b{text-decoration:underline;text-decoration-color:#ff4f7b;text-decoration-thickness:3px}
a:focus-visible{outline:4px solid #ff4f7b;outline-offset:3px}`;
const paint=()=>{
 const lang=document.documentElement.lang==='es'?'es':'en',speaks=g=>g.langs.split(' ').includes(lang);
 // Games in the language of the page go first.
 const list=GAMES.filter(g=>!here(g)).sort((a,b)=>speaks(b)-speaks(a)).map(g=>{
  const a=el('a',{href:g.link(lang)},el('b',{textContent:g.name[lang],lang:speaks(g)?lang:'en'}),el('span',{textContent:g.tag[lang]}));
  a.insertAdjacentHTML('afterbegin',draw(g));return a});
 root.replaceChildren(el('style',{textContent:css}),el('section',{ariaLabel:lang==='es'?'Otros juegos':'Other games'},el('p',{},lang==='es'?'Más juegos de ':'More from ',el('a',{href:HOME+(lang==='es'?'?lang=es':''),textContent:'Iramala Games'})),el('div',{},...list),el('p',{className:'count'},el('a',{href:HOME+'privacy.html'+(lang==='es'?'?lang=es':''),textContent:lang==='es'?'Qué contamos':'What we count'}))));
};
paint();
// Games with a language switch change the page's lang: the list follows.
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}catch(e){console.warn('games.js',e)}})();
// The visit counter: totals only. No cookies, no code for each visitor, no IP address kept. See privacy.html.
// A game calls IRAMALA.count('start') and IRAMALA.count('finish'); opening the page is counted here.
(()=>{
const API='https://fqqyeixrelyexbejjgxw.supabase.co/rest/v1/rpc/ig_count',KEY='sb_publishable_IS9UKTfkIWks5pdz035TVw_KiXOTd__'; // a public key: it can only add one to a total
const host=location.hostname,mine=/(^|\.)iramala\.com$/,game=host.replace(/^www\./,'')==='iramala.com'?'home':host.split('.')[0];
const off=()=>!mine.test(host)||navigator.webdriver||navigator.globalPrivacyControl||/(^|; )nocount=1/.test(document.cookie);
const send=(event,more)=>{if(!off())fetch(API,{method:'POST',keepalive:true,headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_game:game,p_event:event,...more})}).catch(()=>{})};
IRAMALA.count=event=>send(event);
IRAMALA.counting=on=>{if(on===undefined)return!off();document.cookie=`nocount=${on?0:1}; domain=iramala.com; path=/; max-age=${on?0:31536000}; secure; samesite=lax`;if(!on)try{localStorage.removeItem('ig-days')}catch(e){}};
if(off())return;
send('view');
// The browser remembers two dates, the first visit and the last, and forgets them after 90 days. Only "first time" or "been before" is sent.
try{
 const today=new Date().toLocaleDateString('sv'),old=(localStorage.getItem('ig-days')||'').split(' '),valid=old.length===2&&Date.now()-Date.parse(old[0])<90*864e5,first=valid?old[0]:today;
 if(valid&&old[1]===today)return;
 localStorage.setItem('ig-days',first+' '+today);
 let from='';try{from=new URL(document.referrer).hostname.replace(/^www\./,'')}catch(e){}
 send('visit',{p_source:from,p_back:first<today});
}catch(e){}
})();
