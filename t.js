/* どの記事・サイトから来て、App Store に進んだかを測る（種まきの効果を見るため）。
   Cookie も localStorage も使わない。同じタブの中だけ sessionStorage で「最初の参照元」を覚える。
   送るのは：開いたページ・参照元のドメイン・?ref= の値・言語（頁の言語とブラウザの表示言語の2字）・端末の種類（iphone などの1語）・App Store を押したか。
   11/20 から：どの AI・検索から来たか（chatgpt などの1語）・utm_source の値・アプリの中のブラウザか（instagram などの1語）。
   d10 から：どこまで読んだか（h2・50・90 の1語。site_scroll）。
   11/24 から：読み込んだときに画面に出ていたか（visible・hidden・prerender の1語）と読み込みの種類（navigate など）、初めて画面に出たか（site_seen）。
   11/29 から：ブラウザの時間帯の名前（America/New_York などの1語。tz）。国ごとに数えるため。 */
(function(){
  /* 12/22（sa1130/ja-top-h1-lang-1222.md）：日本語のトップ（/）を、日本語以外のブラウザの人が開いたときだけ、h1 の字をその人の言語のトップの h1 と同じ文に替える
     （文は各言語の index.html の h1 から build.py で取ったもの・新しい訳は無い）。h1 の lang も合わせ、書体と大きさはその言語のトップと同じにする。h1 の下に行は足さない。
     替えるのは、ブラウザの一番目の言語が下の12言語のどれかの人だけ。日本語の人・言語の分からない人・12言語に無い人（H1_OTHER が空のとき）・検索のロボットは今のまま。
     HTML は変えないので、JS を動かさない読み手には日本語の h1 のまま見える。新しく送るものは無い（言語は今までの blang で分かる）。
     ちらつき：t.js が動いた時点で日本語の h1 を見えなくし、Fraunces が要る言語は書体が届いてから（待つのは 300ms まで）入れ替える。行は元の出方（mLine）でもう一度出る。
     戻すとき：H1_ON を 0 にする。 */
  try{
    var H1_ON=1, H1_OTHER='';
    var H1T={
    'en':['en',['Say bye-bye to Instagram Reels.','Just the Reels '],1,600,'4vw','8.8vw','',''],
    'de':['de',['Sag nur den Instagram Reels','Tschüss '],1,600,'4vw','8.8vw','',''],
    'es':['es',['Dile adiós','solo a los Reels de Instagram '],1,600,'4vw','8.8vw','',''],
    'pt':['pt-BR',['Diga tchau','só para os Reels do Instagram '],1,600,'4vw','8.8vw','',''],
    'it':['it',['Di’ ciao ciao','solo ai Reels di Instagram '],1,600,'4vw','8.8vw','',''],
    'id':['id',['Bilang dadah','cuma ke Reels Instagram '],1,600,'4vw','8.8vw','',''],
    'vi':['vi',['Tạm biệt Reels Instagram.','Chỉ Reels thôi nhé '],1,600,'4vw','8.8vw','',''],
    'fr':['fr',['Dites bye-bye aux Reels Instagram.','Juste aux Reels '],1,600,'3.4vw','7.8vw','',''],
    'ru':['ru',['Попрощайтесь с Reels в\u00a0Instagram.','Только с\u00a0Reels '],0,600,'3.4vw','7.8vw','',''],
    'th':['th',['โบกมือลาแค่','Reels ของ Instagram '],0,700,'4vw','8.8vw','normal',''],
    'ko':['ko',['인스타 릴스만','바이바이 '],0,700,'4.9vw','10.4vw','keep-all',''],
    'zh-hant':['zh-Hant',['只跟 IG 的 Reels','說掰掰 '],0,700,'4.4vw','10.4vw','normal','strict']};
    var H1SYS='-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI","Hiragino Sans","Hiragino Kaku Gothic ProN","Apple SD Gothic Neo","Noto Sans JP","Noto Sans KR","Noto Sans Thai",system-ui,sans-serif';
    var H1FR='"Fraunces",Georgia,"Times New Roman",serif';
    var hxP=location.pathname;
    if(H1_ON&&(hxP==='/'||hxP==='/index.html')&&String(document.documentElement.lang||'').toLowerCase()==='ja'){
      var hxL=String((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
      var hxK=/^zh-(hant|tw|hk|mo)\b/.test(hxL)?'zh-hant':hxL.split(/[-_]/)[0];
      var hxB=/bot|crawl|spider|slurp|lighthouse|headless|preview|gpt|claude|perplexity/i.test(navigator.userAgent||'')||navigator.webdriver;
      if(hxK&&hxK!=='ja'&&!H1T.hasOwnProperty(hxK)&&H1_OTHER&&!/^zh$/.test(hxK)) hxK=H1_OTHER;
      var hxT=H1T.hasOwnProperty(hxK)?H1T[hxK]:null;
      var hxH=document.querySelector('.fhero h1.serif'), hxW=hxH&&hxH.querySelector('.mwave');
      if(hxT&&hxH&&hxW&&!hxB&&!hxH.getAttribute('data-h1l')){
        hxH.setAttribute('data-h1l',hxK);
        var hxDone=0, hxShow=function(){
          if(hxDone) return; hxDone=1;
          try{
            var fr=document.createDocumentFragment(), ls=hxT[1];
            for(var hi2=0;hi2<ls.length;hi2++){
              var sp=document.createElement('span'); sp.className='ln'; sp.style.setProperty('--i',String(hi2));
              sp.appendChild(document.createTextNode(ls[hi2]));
              if(hi2===ls.length-1) sp.appendChild(hxW);
              fr.appendChild(sp);
              if(hi2<ls.length-1) fr.appendChild(document.createElement('br'));
            }
            while(hxH.firstChild) hxH.removeChild(hxH.firstChild);
            hxH.appendChild(fr);
            hxH.lang=hxT[0];
            var hs=hxH.style;
            hs.fontFamily=hxT[2]?H1FR:H1SYS; hs.fontWeight=String(hxT[3]); hs.fontVariationSettings=hxT[2]?'"SOFT" 100':'normal';
            hs.setProperty('--h1',hxT[4]); hs.setProperty('--h1s',hxT[5]);
            if(hxT[6]) hs.wordBreak=hxT[6]; if(hxT[7]) hs.lineBreak=hxT[7];
          }catch(e){}
          hxH.style.visibility='';
        };
        if(hxT[2]&&document.fonts&&document.fonts.load){
          hxH.style.visibility='hidden';
          try{ document.fonts.load('600 1em "Fraunces"',hxT[1].join(' ')).then(hxShow,hxShow); }catch(e){ hxShow(); }
          setTimeout(hxShow,300);
        } else hxShow();
      }
    }
  }catch(e){ try{ var hxE=document.querySelector('.fhero h1.serif'); if(hxE) hxE.style.visibility=''; }catch(e2){} }
  var KEY='phc_B8s9xLNrx8Eg8DPWqLQDN3WGHBEbQwqpQiXDKTxxVJY4', HOST='https://us.i.posthog.com/i/v0/e/';
  var ss; try{ss=window.sessionStorage;}catch(e){}
  function get(k){try{return ss&&ss.getItem(k);}catch(e){return null;}}
  function set(k,v){try{ss&&ss.setItem(k,v);}catch(e){}}

  var q=new URLSearchParams(location.search);
  var refHost=''; try{refHost=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):'';}catch(e){}
  var internal=/(^|\.)minulo\.app$/.test(refHost)||refHost===location.hostname;
  var utm=(q.get('utm_source')||'').toLowerCase().slice(0,60);
  /* AI・検索の名前を1語に。ChatGPT は utm_source=chatgpt.com を付けるが referrer はほぼ付かない（11/20 実測：8週で 2,202人中 referrer ありは 5人）。
     claude.ai は Referrer-Policy: same-origin で referrer を渡さず、utm も付けない＝Claude の答えからの来訪は「直接」に入る。 */
  function engine(h){
    h=String(h||'').toLowerCase();
    if(/chatgpt/.test(h)) return 'chatgpt';
    if(h==='openai') return 'openai';
    if(/claude|anthropic/.test(h)) return 'claude';
    if(/perplexity/.test(h)) return 'perplexity';
    if(/gemini|bard\.google/.test(h)) return 'gemini';
    if(/copilot/.test(h)) return 'copilot';
    if(/(^|\.)bing\.com$/.test(h)) return 'bing';
    if(/(^|\.)search\.brave\.com$/.test(h)) return 'brave';
    if(/duckduckgo/.test(h)) return 'duckduckgo';
    if(/(^|\.)kagi\.com$/.test(h)) return 'kagi';
    if(/(^|\.)you\.com$/.test(h)) return 'you';
    if(/phind/.test(h)) return 'phind';
    if(/(^|\.)google\.[a-z.]+$/.test(h)) return 'google';
    return '';
  }
  var utmAi=engine(utm);
  /* AI の utm は、頁の URL に残っていた ?ref=（種のリンクの札）より先にする。AI が種の札つきの URL を引いても AI の来訪として数える。 */
  var tag=utmAi?utm:(q.get('ref')||utm||'');
  /* 最初に来たときの参照元を、このタブの間は持ち続ける */
  if(!get('m_src')){ set('m_src', tag||(!internal&&refHost)||'direct'); set('m_land', location.pathname); set('m_ai', utmAi||(!internal&&engine(refHost))||''); }
  var src=get('m_src')||'direct', land=get('m_land')||location.pathname, ai=get('m_ai')||'';
  var sid=get('m_sid'); if(!sid){ sid='w'+Math.random().toString(36).slice(2)+Date.now().toString(36); set('m_sid',sid); }

  /* 端末の種類を1語だけ（iphone・ipad・mac・windows・android・other）。UA の文字列そのものは送らない。 */
  var device='other';
  try{
    var ua=navigator.userAgent||'', uad=navigator.userAgentData, plat=(uad&&uad.platform)||'';
    if(/iPhone|iPod/.test(ua)) device='iphone';
    else if(/iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)) device='ipad';
    else if(/Android/i.test(plat)||/Android/.test(ua)) device='android';
    else if(/Windows/i.test(plat)||/Windows/.test(ua)) device='windows';
    else if(/macOS/i.test(plat)||/Macintosh|Mac OS X/.test(ua)) device='mac';
  }catch(e){}

  /* アプリの中のブラウザかを1語だけ。referrer の無い「直接」を、SNS のアプリから来た人と分けるため。UA の文字列そのものは送らない。
     ios_webview は Safari の札が無い iPhone の画面（アプリの中のブラウザ）。Claude・ChatGPT のアプリがどれを使うかは確かめていない。 */
  var inapp='';
  try{
    var ua2=navigator.userAgent||'';
    if(/Instagram/.test(ua2)) inapp='instagram';
    else if(/FBAN|FBAV/.test(ua2)) inapp='facebook';
    else if(/ Line\//.test(ua2)) inapp='line';
    else if(/KAKAOTALK/i.test(ua2)) inapp='kakaotalk';
    else if(/NAVER\(inapp/.test(ua2)) inapp='naver';
    else if(/iPhone|iPad|iPod/.test(ua2)&&!/Safari\//.test(ua2)) inapp='ios_webview';
    else if(/; wv\)/.test(ua2)) inapp='android_webview';
  }catch(e){}

  /* ブラウザの表示言語の最初の2字だけ（ko・ja など）。サイトの計測は IP も国も持たないので、韓国語の人がどの頁に来たかをこれで見る。 */
  var blang=''; try{ blang=String((navigator.languages&&navigator.languages[0])||navigator.language||'').slice(0,2).toLowerCase(); }catch(e){}
  /* ブラウザの時間帯の名前（America/New_York など・11/29）。サイトの計測は IP も国も持たないので、米国の人の押す割合などを国ごとにこれで見る。
     端末の時間帯の設定の名前だけで、位置情報や IP からは調べない。send の共通の項目なので、site_view・site_store_click・site_play_click ほか全部に載る。 */
  var tz=''; try{ tz=String(Intl.DateTimeFormat().resolvedOptions().timeZone||'').replace(/[^A-Za-z0-9_+\-\/]/g,'').slice(0,40); }catch(e){}

  /* 言語の案内（c21・11/20）：ブラウザの言語と頁の言語が違い、その言語の同じ頁が hreflang にあるときだけ、上に1行のリンクを出す。自動で飛ばさない。
     / と /faq.html は頁の中の言語バナーがあるので出さない。半分の人にだけ出す（lh=on／off）＝出したときに押す割合が上がるか下がるかを比べる。
     lh は site_view と site_store_click にも載る。閉じた人には出さない（localStorage）。 */
  var hint=null;
  try{
    var l0=String((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
    var lk=function(s){ s=String(s||'').toLowerCase(); return /^zh-(hant|tw|hk|mo)\b/.test(s)?'zh-hant':s.split(/[-_]/)[0]; };
    var want=lk(l0), here=lk(document.documentElement.lang);
    var botUA=/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent||'')||navigator.webdriver;
    if(want&&here&&want!==here&&!botUA&&!window.__mLangPick&&!document.querySelector('.mlang')){
      var alts=document.querySelectorAll('link[rel="alternate"][hreflang]');
      for(var ai2=0;ai2<alts.length;ai2++){
        var hl=alts[ai2].getAttribute('hreflang')||'';
        if(hl.toLowerCase()==='x-default'||lk(hl)!==want) continue;
        var to=new URL(alts[ai2].href,location.href);
        if(to.pathname!==location.pathname) hint={lang:want,hreflang:hl,href:to.pathname};
        break;
      }
    }
    if(hint){
      if(!get('m_lh')) set('m_lh',(parseInt(sid.charAt(2),36)%2)?'on':'off');
      try{ if(localStorage.getItem('m_lang_hint_closed')) hint.closed=true; }catch(e){}
    }
  }catch(e){ hint=null; }
  var lh=get('m_lh')||'';

  function send(ev,props){
    var p={distinct_id:sid,$process_person_profile:false,site:true,host:location.hostname,path:location.pathname,
      lang:document.documentElement.lang||'',blang:blang,src:src,landing:land,ref_domain:internal?'(内部)':(refHost||'(なし)'),ref_tag:tag,ref_utm:utm,ai:ai,inapp:inapp,lh:lh,tz:tz};
    for(var k in props) p[k]=props[k];
    var body=JSON.stringify({api_key:KEY,event:ev,properties:p,timestamp:new Date().toISOString()});
    try{ if(navigator.sendBeacon&&navigator.sendBeacon(HOST,new Blob([body],{type:'text/plain'}))) return; }catch(e){}
    try{ fetch(HOST,{method:'POST',body:body,keepalive:true,headers:{'Content-Type':'text/plain'}}); }catch(e){}
  }
  /* 見えたか（11/24 click-drop-1124）：11/21 から ChatGPT の来訪で、同じ頁・同じ言語の読み込みが数秒の間に2〜4回、別の sid で来る（押すのはそのうち1つだけ）。
     読み込んだときに画面に出ていたか（vis）と読み込みの種類（nav）を site_view に載せ、初めて画面に出たときに site_seen を1回送る。
     押す割合の分母は site_seen の人にする（見えないまま読み込まれた分を数えない）。 */
  var vis='visible', nav='';
  try{ vis=document.prerendering?'prerender':(document.visibilityState||'visible'); }catch(e){}
  try{ var ne=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]; nav=(ne&&ne.type)||''; }catch(e){}
  send('site_view',{device:device,vis:vis,nav:nav});
  try{
    var seenSent=false;
    var seenNow=function(){
      if(seenSent||document.prerendering||document.visibilityState!=='visible') return;
      seenSent=true; send('site_seen',{device:device,vis0:vis});
      document.removeEventListener('visibilitychange',seenNow); document.removeEventListener('prerenderingchange',seenNow);
    };
    document.addEventListener('visibilitychange',seenNow); document.addEventListener('prerenderingchange',seenNow);
    seenNow();
  }catch(e){}
  /* ページ内の小さなスクリプト（言語の案内など）からも同じ形で送れるようにする。t.js より先に積まれた分もここで送る。 */
  window.minuloTrack=send;
  var mq=window.minuloQ||[]; window.minuloQ=[]; for(var qi=0;qi<mq.length;qi++){ try{ send(mq[qi][0],mq[qi][1]||{}); }catch(e){} }

  /* どこまで読んだか（d10）。指で動かしたときだけ、頁ごとに1回ずつ送る。h2＝最初の h2 が画面に入った、50・90＝頁の高さの割合まで来た。
     App Store を押さずに帰った人が、上だけ読んだのか下まで読んだのかを見るため。送るのはこの1語だけ。 */
  try{
    var seen={}, h2=document.querySelector('main h2')||document.querySelector('h2'), tm=0;
    var depth=function(){
      var vh=window.innerHeight||0, y=(window.scrollY||0)+vh, H=document.documentElement.scrollHeight||1;
      if(!seen.h2&&h2&&h2.getBoundingClientRect().top<vh){ seen.h2=1; send('site_scroll',{depth:'h2',device:device}); }
      if(!seen.p50&&y/H>=0.5){ seen.p50=1; send('site_scroll',{depth:'50',device:device}); }
      if(!seen.p90&&y/H>=0.9){ seen.p90=1; send('site_scroll',{depth:'90',device:device}); window.removeEventListener('scroll',onScroll); }
    };
    var onScroll=function(){ if(tm) return; tm=setTimeout(function(){ tm=0; depth(); },300); };
    window.addEventListener('scroll',onScroll,{passive:true});
  }catch(e){}

  /* / の頁の中の言語の案内（.mlang）も、固定だとヘッダーの店のボタンに重なって押せない。LP では頁の頭へ移す（12/22） */
  try{
    var ml=document.querySelector('.mlang');
    if(ml&&document.querySelector('.navbar.hbar')){ ml.style.position='relative'; document.body.insertBefore(ml,document.body.firstChild); }
  }catch(e){}

  /* 言語の案内の1行（上の hint が決まり、lh=on で、閉じていない人だけ）。文はリンクの1文だけ。 */
  if(hint&&lh==='on'&&!hint.closed){
    try{
      var HT={en:['Read this page in English →','Close'],ja:['このページを日本語で読む →','閉じる'],
        ko:['이 페이지를 한국어로 보기 →','닫기'],de:['Diese Seite auf Deutsch lesen →','Schließen'],
        fr:['Lire cette page en français →','Fermer'],es:['Leer esta página en español →','Cerrar'],
        pt:['Ler esta página em português →','Fechar'],it:['Leggi questa pagina in italiano →','Chiudi'],
        ru:['Читать эту страницу на русском →','Закрыть'],th:['อ่านหน้านี้เป็นภาษาไทย →','ปิด'],
        vi:['Đọc trang này bằng tiếng Việt →','Đóng'],id:['Baca halaman ini dalam bahasa Indonesia →','Tutup'],
        'zh-hant':['以繁體中文閱讀此頁 →','關閉']};
      var ht=HT[hint.lang];
      if(ht){
        var hp={to:hint.lang,from:document.documentElement.lang||''};
        var st=document.createElement('style');
        st.textContent='.mlh{position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;align-items:center;gap:4px;padding:4px 4px 4px 16px;padding-top:calc(4px + env(safe-area-inset-top));background:#FFF9F2;color:#17181D;border-bottom:1px solid rgba(23,24,29,.12);font:14px/1.4 system-ui,-apple-system,sans-serif;box-shadow:0 1px 6px rgba(0,0,0,.06)}'+
          '.mlh a{flex:1;min-width:0;color:#5663E8;font-weight:600;text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
          '.mlh button{flex:none;width:36px;height:36px;border:0;border-radius:8px;background:transparent;color:inherit;font-size:20px;line-height:1;cursor:pointer}'+
          '@media (prefers-color-scheme:dark){.mlh{background:#17181D;color:#f2f2f2;border-bottom-color:rgba(255,255,255,.15)}.mlh a{color:#9AA3FF}}';
        var d=document.createElement('div'); d.className='mlh'; d.setAttribute('role','region'); d.setAttribute('aria-label',ht[0]); d.lang=hint.hreflang;
        var a=document.createElement('a'); a.href=hint.href; a.hreflang=hint.hreflang; a.textContent=ht[0];
        a.addEventListener('click',function(){ send('site_lang_hint_click',hp); });
        var c=document.createElement('button'); c.type='button'; c.setAttribute('aria-label',ht[1]); c.textContent='×';
        c.addEventListener('click',function(){ d.parentNode&&d.parentNode.removeChild(d); try{localStorage.setItem('m_lang_hint_closed','1');}catch(e){} send('site_lang_hint_close',hp); });
        d.appendChild(a); d.appendChild(c); document.head.appendChild(st);
        /* LP（.navbar.hbar）では重ねずに頁の頭へ置く。固定だとヘッダーの店のボタンが隠れて押せない（12/22） */
        if(document.querySelector('.navbar.hbar')){ d.style.position='relative'; document.body.insertBefore(d,document.body.firstChild); } else document.body.appendChild(d);
        send('site_lang_hint_shown',hp);
      }
    }catch(e){}
  }

  /* App Store の minulo へのリンクに、参照元を ct として付ける（ASC の「キャンペーン」で数が見える） */
  function slug(s){return String(s).toLowerCase().replace(/[^a-z0-9.]+/g,'-').replace(/^-|-$/g,'');}
  var page=slug(location.pathname.replace(/\.html$/,'').replace(/\/$/,'/top'))||'top';
  /* Google Play の minulo（Android・11/23 公開）。Android の人には下に固定のボタンの行き先を Play に替える（App Store の
     リンクとして数える前に）。Play へのリンクを押したら site_play_click（where＝referrer の utm_campaign、無ければ頁）。 */
  var PLAY='https://play.google.com/store/apps/details?id=app.feedminus';
  function playRef(c){return PLAY+'&referrer='+encodeURIComponent('utm_source=minulo.app&utm_medium=site&utm_campaign='+c);}
  try{
    var sb=document.querySelector('#msb a[data-pos="sticky"]');
    if(sb&&device==='android') sb.href=playRef(page+'-sticky');
  }catch(e){}
  /* 12/16（sa1130/aso-1028/17-play-console-acquisition.md）：Play Console の獲得の表は URL にじかに付いた utm_source だけを拾い
     （chatgpt.com は出る）、referrer の中の utm は「指定なし」に混ざっていた。referrer の中と同じ値を URL にじかにも付ける。 */
  try{
    var pls=document.querySelectorAll('a[href^="https://play.google.com/store/apps/details?id=app.feedminus"]');
    for(var pi=0;pi<pls.length;pi++){
      var ph=pls[pi].getAttribute('href');
      if(ph.indexOf('&utm_source=')>-1) continue;
      var pr=/[?&]referrer=([^&#]*)/.exec(ph), pq=new URLSearchParams(pr?decodeURIComponent(pr[1]):'');
      var pc=pq.get('utm_campaign')||(page+'-link');
      pls[pi].setAttribute('href',ph+'&utm_source=minulo.app&utm_medium=site&utm_campaign='+encodeURIComponent(pc));
    }
  }catch(e){}
  /* 11/28（dl-drop-1127 §8）：トップのヘッダーの Google Play のバッジは、iPhone・iPad・Mac の人には出さず、App Store のバッジを
     11/24 の前と同じ高さ 40px に戻す。11/24 に Play を並べてから、iPhone の幅（400px 以下）では App Store が 27px に縮み、
     ChatGPT から en/ に来た iPhone の人のヘッダーの App Store の押下が 7日で8回 → 4日で0回になった。Android・Windows ほかは今のまま。 */
  try{
    var nvT=new URLSearchParams(location.search).get('ref')==='test-android';
    var nv=document.querySelector('.nav');
    /* 12/16 北林さん「ヘッダーには常に App Store と Google Play の両方」：新しいヘッダー（同じ高さの丸いボタン2つ）では
       App Store が縮まないので、上の 11/28 の隠し方はやめた。 */
    /* 11/29（sa1129/17-en-cta-audit.md）：iPhone・iPad の人には、トップのヒーローと最後の行の Play のバッジも出さない。11/24 の前と同じ
       「丸いボタン＋App Store」の形に戻す（.nav のある13のトップだけ）。Mac・Windows・Android と ?ref=test-android は今のまま。 */
    if(nv&&!nvT&&(device==='iphone'||device==='ipad')){
      var hgs=document.querySelectorAll('.fhero .gplay, .gplay[data-pos="hero"], .gplay[data-pos="end"]');
      for(var hi=0;hi<hgs.length;hi++) hgs[hi].style.display='none';
    }
  }catch(e){}
  /* 11/25（android-cta-1124.md）：Android の人には、頁の中の App Store のバッジ（cta-top・本文・最後）を、その言語の Google Play のバッジと
     Play のリンクに替える。同じ <a> のまま href・画像・alt だけ替える（下に固定のボタンの見張りが同じ <a> を見ているため）。
     Play のバッジが同じ行にある所（トップのヘッダー・ヒーロー・最後）は替えない。iPhone・Mac・パソコンの人は今のまま。
     Play の画像は余白込みなので、見える高さを元の App Store のバッジの高さにそろえる（トップの .gplay と同じ割合）。
     utm_campaign＝元の ct（頁の印＋場所）。押したら下の site_play_click（where＝その ct）。
     ?ref=test-android で、どの端末でも Android と同じ見た目にして試せる（送る device は本当の端末のまま）。 */
  try{
    var gpTest=new URLSearchParams(location.search).get('ref')==='test-android';
    if(device==='android'||gpTest){
      if(gpTest){ var sbT=document.querySelector('#msb a[data-pos="sticky"]'); if(sbT&&sbT.href.indexOf(PLAY)!==0) sbT.href=playRef(page+'-sticky'); }
      var GPA={de:'Jetzt bei Google Play',en:'Get it on Google Play',es:'Disponible en Google Play',fr:'Disponible sur Google Play',
        id:'Temukan di Google Play',it:'Disponibile su Google Play',ja:'Google Play で手に入れよう',ko:'Google Play에서 다운로드',
        'pt-br':'Disponível no Google Play',ru:'Доступно в Google Play',th:'ดาวน์โหลดจาก Google Play',vi:'Tải nội dung trên Google Play',
        'zh-tw':'立即在 Google Play 上下載'};
      var bims=document.querySelectorAll('a[href*="apps.apple.com"][href*="id6809352229"] img[src*="badges/appstore-"]');
      for(var bi=0;bi<bims.length;bi++){
        (function(im){
          try{
            var a=im.closest('a'), s=im.getAttribute('src')||'';
            var m=/appstore-([a-z]{2})-[a-z]{2}\.svg/.exec(s); if(!a||!m) return;
            var L=m[1]==='pt'?'pt-br':m[1]==='zh'?'zh-tw':m[1]; if(!GPA[L]) return;
            if(a.parentNode&&a.parentNode.querySelector('a[href^="'+PLAY+'"]')) return;
            var bh=parseFloat(getComputedStyle(im).height)||im.getBoundingClientRect().height||parseFloat(im.getAttribute('height'))||48;
            var pos=a.getAttribute('data-pos')||'';
            var c=new URL(a.href).searchParams.get('ct')||(page+(pos?'-'+pos:''));
            var old=L==='en';
            a.href=playRef(c);
            a.style.display='inline-flex'; a.style.lineHeight='0';
            im.src=s.replace(/appstore-[a-z]{2}-[a-z]{2}\.svg/,'googleplay-'+L+'.png');
            im.alt=GPA[L];
            im.setAttribute('width',old?'207':'181'); im.setAttribute('height',old?'80':'70');
            im.style.cssText='display:block;width:auto;max-width:none;height:'+(bh/(old?.672:.768)).toFixed(1)+'px;margin:'+
              (old?(-bh*.244).toFixed(1)+'px':(-bh*.151).toFixed(1)+'px 0');
          }catch(e){}
        })(bims[bi]);
      }
      /* 12/1（INT2 §49）：トップの丸いボタン（hero・for・price の .pillcta）と下の固定の帯（.fdock-btn）は画像の無いリンクなので上で替わらない。
         Android の人（と ?ref=test-android）には同じく Play のリンクにし、文字に「App Store」があれば「Google Play」に。iPhone・Mac・パソコンは今のまま。 */
      var pls=document.querySelectorAll('a.pillcta[href*="apps.apple.com"][href*="id6809352229"], a.fdock-btn[href*="apps.apple.com"][href*="id6809352229"]');
      for(var pj=0;pj<pls.length;pj++){
        try{
          var pa=pls[pj], pc=new URL(pa.href).searchParams.get('ct')||(page+'-'+(pa.getAttribute('data-pos')||'pill'));
          pa.href=playRef(pc);
          for(var pn=pa.firstChild;pn;pn=pn.nextSibling){ if(pn.nodeType===3&&pn.nodeValue.indexOf('App Store')>=0){ pn.nodeValue=pn.nodeValue.replace('the App Store','App Store').replace(/dall[’']App Store/,'da App Store').replace(/l[’']App Store/,'App Store').replace('en el App Store','en App Store').replace('na App Store','no App Store').replace('im App Store','bei App Store').replace('App Store','Google Play'); break; } }
        }catch(e){}
      }
      /* 12/1（android-sources-1201.md）：Play と App Store のバッジが同じ行にある所（13のトップと日本語のトップ / のヘッダー・ヒーロー・最後）は、
         Android の人には App Store のバッジを出さない（Android で App Store を押した人が9日で4人・Play は日本語のトップで0）。iPhone・Mac は今のまま。 */
      var gps=document.querySelectorAll('a.gplay, a[href^="'+PLAY+'"]');
      for(var gq=0;gq<gps.length;gq++){
        try{
          var par=gps[gq].parentNode; if(!par) continue;
          /* 12/16 北林さん「ヘッダーには常に両方」：ヘッダー（.nav）の中は Android の人にも App Store を残す */
          if(par.closest&&par.closest('.nav')) continue;
          var ass=par.querySelectorAll('a[href*="apps.apple.com"][href*="id6809352229"]');
          for(var ar=0;ar<ass.length;ar++){ if(ass[ar].parentNode===par && !ass[ar].classList.contains('pillcta') && !ass[ar].classList.contains('fdock-btn')) ass[ar].style.display='none'; }
        }catch(e){}
      }
    }
  }catch(e){}
  /* 11/25（android-cta-1124.md の2つ目）：頁の中の Android の人にだけ出る注記（<span data-os="android">。頁の中の小さなスクリプトが
     Android の UA の人にだけ残して pcnote を出す。今は ko の15頁で「테스트 중・대기 명단」の古い文）の中身を、その言語の短い文と Play のリンクに替える。
     順番待ち（android.html）へのリンクは出さない。iPhone・パソコンの人には注記は元から出ないので何もしない。
     リンクは下の plays の見張りが拾い、押したら site_play_click（where＝頁の印-android-note・pos＝android-note）。
     ?ref=test-android のときは、頁の中のスクリプトが Android の注記を消した後なので、元の HTML に Android の注記があるかを読み直してから同じ形で出す。 */
  try{
    var anT={en:['minulo is available on Google Play.','Get it on Google Play →'],
      ja:['minulo は Google Play で手に入ります。','Google Play で見る →'],
      ko:['minulo는 Google Play에서 받을 수 있어요.','Google Play에서 받기 →'],
      de:['minulo gibt es auch bei Google Play.','Bei Google Play laden →'],
      fr:['minulo est disponible sur Google Play.','Télécharger sur Google Play →'],
      es:['minulo está disponible en Google Play.','Descargar en Google Play →'],
      pt:['O minulo está disponível no Google Play.','Baixar no Google Play →'],
      it:['minulo è disponibile su Google Play.','Scarica da Google Play →'],
      ru:['minulo можно скачать в Google Play.','Открыть в Google Play →'],
      id:['minulo tersedia di Google Play.','Unduh di Google Play →'],
      vi:['minulo đã có trên Google Play.','Tải trên Google Play →'],
      th:['ดาวน์โหลด minulo ได้จาก Google Play','เปิดใน Google Play →'],
      'zh-hant':['minulo 已在 Google Play 上架。','前往 Google Play 下載 →']};
    var anL=String(document.documentElement.lang||'en').toLowerCase();
    anL=/^zh-(hant|tw|hk|mo)\b/.test(anL)?'zh-hant':anL.split(/[-_]/)[0];
    var anTx=anT[anL]||anT.en, anW=page+'-android-note';
    var anFill=function(sp){
      while(sp.firstChild) sp.removeChild(sp.firstChild);
      sp.appendChild(document.createTextNode(anTx[0]+' '));
      var al=document.createElement('a');
      al.href=playRef(anW); al.setAttribute('data-pos','android-note'); al.style.color='inherit'; al.style.textDecoration='underline';
      al.textContent=anTx[1];
      sp.appendChild(al);
      return al;
    };
    if(device==='android'){
      var ans=document.querySelectorAll('[data-os="android"]');
      for(var an=0;an<ans.length;an++) anFill(ans[an]);
    }else if(new URLSearchParams(location.search).get('ref')==='test-android'&&document.querySelector('p.pcnote')&&window.fetch){
      fetch(location.href,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(h){
        if(h.indexOf('data-os="android"')<0) return;
        var pcs=document.querySelectorAll('p.pcnote');
        for(var pi=0;pi<pcs.length;pi++){
          var olds=pcs[pi].querySelectorAll('[data-os]');
          for(var oi=0;oi<olds.length;oi++) olds[oi].parentNode.removeChild(olds[oi]);
          var sp=document.createElement('span'); sp.setAttribute('data-os','android'); pcs[pi].appendChild(sp);
          var al=anFill(sp); pcs[pi].hidden=false;
          al.addEventListener('click',function(){ send('site_play_click',{where:anW,pos:'android-note',device:device}); });
        }
      }).catch(function(){});
    }
  }catch(e){}
  var plays=document.querySelectorAll('a[href^="'+PLAY+'"]');
  for(var q=0;q<plays.length;q++){
    (function(a){
      try{
        var r=new URLSearchParams(new URL(a.href).searchParams.get('referrer')||'');
        var w=r.get('utm_campaign')||page, pos=a.getAttribute('data-pos')||'';
        a.addEventListener('click',function(){ send('site_play_click',{where:w,pos:pos,device:device}); });
      }catch(e){}
    })(plays[q]);
  }
  /* 12/22（sa1130/cpp-students-1221 §4-3）：App Store のカスタムプロダクトページ（CPP）へ向ける ppid の表。
     決め方は 頁で決める（CPP_PAGE）→ 入口で決める（CPP_SRC）の順で、最初に当たった1つだけ付ける。同じ頁に2つの ppid は付けない。
     入口で決めるのは英語の頁（/en/）だけ（CPP は en-US・en-GB だけのため）。リンクにもう ppid があるときは替えない。Android で Play に替わったリンクは対象外（App Store のリンクだけ）。
     stu＝学生・試験と寝る前（米英）6fdb8a54（12/22 承認）。CPP-A（a111e226・cpp-sociallite-1218 §4 の4頁）は新しい版の承認の日に
     CPP_PAGE へ 'a' の4行を足す（今は入れない）。戻すときは表を空にする。site_store_click に cpp を載せて PostHog で分ける。 */
  var CPP_ID={stu:'6fdb8a54-4520-45ad-b088-1a7043896cee'};
  var CPP_PAGE={'/en/reels-blocker-for-college-students':'stu','/en/quit-social-media-before-exams':'stu','/en/stop-using-phone-in-class':'stu',
    '/en/how-to-stop-brain-rot':'stu','/en/study-focus':'stu','/en/reduce-screen-time-as-a-student':'stu',
    '/en/youtube-for-studying-without-shorts':'stu','/en/average-screen-time-college-students':'stu'};
  var CPP_SRC=[[/^(meta-|metatest-|ig-bio|tt-bio|yt-)/,'stu']];
  var cpp='';
  try{
    var cpPath=location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/$/,'');
    if(CPP_PAGE.hasOwnProperty(cpPath)) cpp=CPP_PAGE[cpPath];
    else if(/^\/en(\/|$)/.test(cpPath)) for(var ci=0;ci<CPP_SRC.length;ci++){ if(CPP_SRC[ci][0].test(String(src).toLowerCase())){ cpp=CPP_SRC[ci][1]; break; } }
    if(!CPP_ID[cpp]) cpp='';
  }catch(e){ cpp=''; }
  var links=document.querySelectorAll('a[href*="apps.apple.com"][href*="id6809352229"]');
  for(var i=0;i<links.length;i++){
    (function(a){
      try{
        var u=new URL(a.href), old=u.searchParams.get('ct');
        /* data-pos（例：下に固定のバー＝sticky）のリンクは、40字で切っても ct の最後に -pos が残るようにする */
        var pos=a.getAttribute('data-pos')||'', sx=pos?'-'+pos:'';
        if(sx&&old&&old.slice(-sx.length)===sx) old=old.slice(0,-sx.length);
        var ct=(slug(src.replace(/\.(com|io|dev|jp|net|org|co\.kr|me|app)$/,''))+'_'+(old||page)).slice(0,40-sx.length)+sx;
        /* 12/12（meta-ads-plan-1226 §3-2）：Meta 広告の ref（meta-<札>-<4桁>、試しは metatest-<4桁>）は ct を1つにまとめる。
           ASC はキャンペーンごとに初めての DL が5人未満だと数を出さないため。素材は PostHog の src・ref_tag、場所は where・pos に残る */
        var mm=/^meta-[a-z0-9]{1,4}-(\d{4})$/.exec(src), mq=/^metatest-(\d{4})$/.exec(src);
        if(mm) ct='meta-'+mm[1]; else if(mq) ct='metatest-'+mq[1];
        /* 12/12（payer-landings-1206 §6-1・P1212ct）：ct は頁ごとに1つ＝<src 14字まで>_<言語>-<頁>（40字まで・場所で割らない）。
           前は src_<html の ct>-<場所> を40字で切っていたので、1頁が top・sticky・nav・pill・intl などに割れ、ASC の5件の閾値の下に落ちていた。
           場所は PostHog の site_store_click の where・pos に今までどおり残る。日本語の頁（言語のフォルダの外）は ja- を付ける。Meta の ref（上）は meta-<4桁> のまま */
        if(!mm&&!mq){
          var pp=location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/$/,'/top'), pid=slug(pp)||'top';
          if(!/^\/(de|en|es|fr|id|it|ja|ko|pt|ru|th|vi|zh-hant)(\/|$)/i.test(pp)) pid='ja-'+pid;
          ct=(slug(src.replace(/\.(com|io|dev|jp|net|org|co\.kr|me|app)$/,'')).slice(0,14).replace(/[-.]+$/,'')+'_'+pid).slice(0,40).replace(/[-._]+$/,'');
        }
        u.searchParams.set('pt','129109285'); u.searchParams.set('ct',ct); u.searchParams.set('mt','8');
        var lc='';
        if(cpp&&!u.searchParams.get('ppid')){ u.searchParams.set('ppid',CPP_ID[cpp]); lc=cpp; }
        a.href=u.toString();
        var cp={ct:ct,where:(old||'')+sx,pos:pos,device:device}; if(lc) cp.cpp=lc;
        a.addEventListener('click',function(){ send('site_store_click',cp); });
      }catch(e){}
    })(links[i]);
  }
  /* Mac 版（.dmg）のダウンロードも数える */
  var macs=document.querySelectorAll('a[href*="minulo.dmg"]');
  for(var j=0;j<macs.length;j++){
    (function(a){ a.addEventListener('click',function(){ send('site_mac_click',{where:a.getAttribute('data-pos')||page}); }); })(macs[j]);
  }
})();
