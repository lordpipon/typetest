"use client"
import {useState,useRef,useEffect,useLayoutEffect} from "react"
import {History,Settings,Timer,TextCursorInput,RotateCcw,Globe,Mouse,Keyboard as KeyboardIcon,X,ChartNoAxesColumn} from "lucide-react"
const pool="the world around us can change in a moment when we take time to look at things from another point of view each day brings something new and every small step will help you find your own way through this place after much work still back play good hand open sky water city light night home road river tree school move right left into go make just like over under only some there would could should know think people great long more high most first old write read line call while come again never always often before start hear life other these those two many next word how what where soon sound blue story once fast down close far even now also keep part out get want give feel must end same ask well run walk head turn rain air learn between one very then different little try show off book near about year clear easy better best might need here such side both enough house ever last kind large young bring along mountain window morning".split(" ")
const languages=`en|English|mouse test|typing test|history|settings|punctuation|numbers|time|words|results|accuracy|errors|seconds|next test|restart|font size|live WPM|on|off|No results yet|click to start|clicks|close|language|
cs|Čeština|test myši|test psaní|historie|nastavení|interpunkce|čísla|čas|slova|výsledky|přesnost|chyby|sekundy|další test|znovu|velikost písma|živé WPM|zap|vyp|Zatím žádné výsledky|kliknutím spusťte|kliknutí|zavřít|jazyk|město les řeka hora slunce světlo noc den ráno večer voda země nebe cesta čas práce škola kniha přítel dům ruka oko okno vítr sníh déšť strom květina život svět každý dobrý nový velký malý rychle dnes zítra včera psát číst jít mít být vidět krásný ještě také proč
pl|Polski|test myszy|test pisania|historia|ustawienia|interpunkcja|liczby|czas|słowa|wyniki|dokładność|błędy|sekundy|kolejny test|od nowa|rozmiar tekstu|WPM na żywo|wł.|wył.|Brak wyników|kliknij, aby zacząć|kliknięcia|zamknij|język|miasto las rzeka góra słońce światło noc dzień rano wieczór woda ziemia niebo droga czas praca szkoła książka przyjaciel dom ręka oko okno wiatr śnieg deszcz drzewo kwiat życie świat każdy dobry nowy duży mały szybko dziś jutro wczoraj pisać czytać iść mieć być widzieć piękny jeszcze także dlaczego
de|Deutsch|Maustest|Tipptest|Verlauf|Einstellungen|Satzzeichen|Zahlen|Zeit|Wörter|Ergebnisse|Genauigkeit|Fehler|Sekunden|nächster Test|Neustart|Schriftgröße|Live-WPM|an|aus|Noch keine Ergebnisse|Zum Starten klicken|Klicks|schließen|Sprache|Stadt Wald Fluss Berg Sonne Licht Nacht Tag Morgen Abend Wasser Erde Himmel Straße Zeit Arbeit Schule Buch Freund Haus Hand Auge Fenster Wind Schnee Regen Baum Blume Leben Welt jeder gut neu groß klein schnell heute morgen gestern schreiben lesen gehen haben sein sehen schön noch auch warum über für immer
zh|简体中文|鼠标测试|打字测试|历史记录|设置|标点|数字|时间|词语|结果|准确率|错误|秒|下一次|重新开始|字号|实时 WPM|开|关|暂无记录|点击开始|点击次数|关闭|语言|城市 森林 河流 高山 太阳 阳光 夜晚 白天 早晨 晚上 水 土地 天空 道路 时间 工作 学校 书本 朋友 家 手 眼睛 窗户 风 雪 雨 大树 花朵 生活 世界 每天 好 新 大 小 快速 今天 明天 昨天 写字 阅读 走路 有 是 看见 美丽 还有 也 为什么 学习 快乐
ja|日本語|マウステスト|タイピング|履歴|設定|句読点|数字|時間|単語|結果|正確率|ミス|秒|次のテスト|やり直す|文字サイズ|リアルタイム WPM|オン|オフ|履歴はありません|クリックして開始|クリック数|閉じる|言語|町 森 川 山 太陽 光 夜 昼 朝 夕方 水 大地 空 道 時間 仕事 学校 本 友達 家 手 目 窓 風 雪 雨 木 花 生活 世界 毎日 良い 新しい 大きい 小さい 速い 今日 明日 昨日 書く 読む 歩く ある 見る 美しい まだ また なぜ 学ぶ 楽しい
es|Español|test de ratón|tecleo|historial|ajustes|puntuación|números|tiempo|palabras|resultados|precisión|errores|segundos|otra prueba|reiniciar|tamaño de letra|WPM en vivo|sí|no|Sin resultados|haz clic para empezar|clics|cerrar|idioma|ciudad bosque río montaña sol luz noche día mañana tarde agua tierra cielo camino tiempo trabajo escuela libro amigo casa mano ojo ventana viento nieve lluvia árbol flor vida mundo cada bueno nuevo grande pequeño rápido hoy ayer escribir leer ir tener ser ver hermoso todavía también porque nunca siempre
fr|Français|test souris|test de frappe|historique|réglages|ponctuation|nombres|temps|mots|résultats|précision|erreurs|secondes|test suivant|recommencer|taille du texte|WPM en direct|oui|non|Aucun résultat|cliquez pour commencer|clics|fermer|langue|ville forêt rivière montagne soleil lumière nuit jour matin soir eau terre ciel route temps travail école livre ami maison main oeil fenêtre vent neige pluie arbre fleur vie monde chaque bon nouveau grand petit vite demain hier écrire lire aller avoir être voir beau encore aussi pourquoi toujours
pt|Português|teste de mouse|digitação|histórico|ajustes|pontuação|números|tempo|palavras|resultados|precisão|erros|segundos|próximo teste|reiniciar|tamanho do texto|WPM ao vivo|sim|não|Sem resultados|clique para começar|cliques|fechar|idioma|cidade floresta rio montanha sol luz noite dia manhã tarde água terra céu caminho tempo trabalho escola livro amigo casa mão olho janela vento neve chuva árvore flor vida mundo cada bom novo grande pequeno rápido hoje amanhã ontem escrever ler ir ter ser ver bonito ainda também porque sempre`.split("\n").map(row=>row.split("|"))
const locale=code=>languages.find(row=>row[0]===code)||languages[0]
const initial={lang:"en",mode:"time",time:30,words:25,numbers:false,punctuation:false,size:26,live:true}
function generate(c){
const bank=locale(c.lang)[25] ? locale(c.lang)[25].split(" ") : pool
return Array.from({length:c.mode==="time"?350:c.words},()=>{
let w=c.numbers&&Math.random()<.17?String(Math.floor(Math.random()*999)):bank[Math.floor(Math.random()*bank.length)]
return w+(c.punctuation&&Math.random()<.3?("zh ja".includes(c.lang)?"、。！？":",.!?")[Math.floor(Math.random()*4)]:"")
}).join(" ")
}
export default function Page(){
const [c,config]=useState(initial),[target,set]=useState(pool.join(" ")),[value,type]=useState(""),[start,begin]=useState(0),[now,tick]=useState(0),[done,finish]=useState(null),[panel,show]=useState(""),[history,save]=useState([]),[offset,scroll]=useState(0)
const input=useRef(),cursor=useRef(),dialog=useRef(),locked=useRef(false)
const mistakes=useRef(0)
const bad=value.length>0&&value.at(-1)!==target[value.length-1]
const L=locale(c.lang)
const [mouse,swap]=useState(false),[draft,compose]=useState(null)
const moving=useRef(),composing=useRef(false)
const timed=c.mode==="time", elapsed=(now-start)/1000, index=value.split(" ").length-1
function store(key,obj){try{localStorage.setItem(key,JSON.stringify(obj))}catch{}}
function reset(next=c){
mistakes.current=0;locked.current=false;compose(null);composing.current=false;document.documentElement.lang=next.lang
config(next);set(generate(next));type("");begin(0);tick(0);finish(null);scroll(0);show("")
store("prefs",next)
if(!matchMedia("(pointer:coarse)").matches)requestAnimationFrame(()=>input.current?.focus({preventScroll:true}))
}
useEffect(()=>{
const viewport=window.visualViewport
function resize(){
document.documentElement.style.setProperty("--screen",(viewport?.height||innerHeight)+"px")
if(input.current&&document.activeElement===input.current&&matchMedia("(pointer:coarse)").matches)
input.current.scrollIntoView({block:"center"})
}
resize()
viewport?.addEventListener("resize",resize)
let prefs=initial
try{prefs={...initial,...JSON.parse(localStorage.prefs||"{}")};save(JSON.parse(localStorage.tests||"[]"))}catch{}
reset(prefs);return ()=>viewport?.removeEventListener('resize',resize)
},[])
useLayoutEffect(()=>{
function align(){if(cursor.current&&moving.current){
moving.current.style.transform="translate("+cursor.current.offsetLeft+"px,"+cursor.current.offsetTop+"px)"
}
if(cursor.current)scroll(Math.max(0,cursor.current.offsetTop-parseFloat(getComputedStyle(cursor.current).lineHeight)))}
align();window.addEventListener("resize",align);return ()=>window.removeEventListener("resize",align)
},[value,target,c,mouse,done])
function score(v,s){
let right=0
for(let i=0;i<v.length;i++)if(v[i]===target[i])right++
return {wpm:s?Math.round(right*12/s):0,accuracy:right+mistakes.current?Math.round(right*100/(right+mistakes.current)):100,errors:mistakes.current,seconds:+s.toFixed(1),mode:c[c.mode]+(timed?"s":" words"),date:Date.now()}
}
function end(v,s){
if(locked.current)return
locked.current=true
let r=score(v,s),list=[r,...history].slice(0,100)
finish(r);save(list);store("tests",list)
}
useEffect(()=>{
if(!start||done)return
const id=setInterval(()=>{
let t=Date.now();tick(t)
if(timed&&t-start>=c.time*1000)end(value,c.time)
},100)
return ()=>clearInterval(id)
},[start,value,done])
useEffect(()=>{
function key(e){
if(panel||mouse||e.isComposing||composing.current||e.target.tagName==='SELECT')return
if(e.key==="Escape"||(e.key==="Enter"&&(done||e.target===input.current&&!matchMedia("(pointer:coarse)").matches))){e.preventDefault();reset()}
else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target===document.body)input.current?.focus()
}
window.addEventListener("keydown",key);return ()=>window.removeEventListener("keydown",key)
})
function change(e){
let v=e.target.value,t=Date.now()
if(start&&timed&&t-start>=c.time*1000)return end(value,c.time)
if(e.nativeEvent.isComposing||composing.current){compose(v);return}
compose(null)
v=v.normalize("NFC").replaceAll("　"," ").slice(0,target.length)
if(v===value)return
if(bad){
if(v.length>=value.length)return
v=value.slice(0,-1)
}else{
let mismatch=0
while(mismatch<v.length&&v[mismatch]===target[mismatch])mismatch++
if(mismatch<v.length){
mistakes.current++
v=v.slice(0,mismatch+1)
}
}
if(!start)begin(t)
tick(t);type(v)
if(v===target)end(v,(t-start)/1000)
}
function button(k,v,label){
return <button key={String(v)+k} aria-pressed={c[k]===v} onClick={()=>reset({...c,[k]:v})}>{label??v}</button>
}
function open(name){show(name);dialog.current.showModal()}
let pos=0,live=score(value,elapsed)
return <div className="shell flex flex-col mx-auto min-h-svh">
<header className="flex items-center justify-between border-b">
<button className="brand" onClick={()=>{swap(false);reset()}}><img width="31" height="31" src="/t.svg" alt=""/>typetest</button>
<nav className="flex gap-6">
<button className="toggle" onClick={()=>{swap(!mouse);reset()}}>{mouse?<KeyboardIcon/>:<Mouse/>}{L[mouse?3:2]}</button>
<label className="flex items-center gap-1"><Globe/><select aria-label={L[24]} value={c.lang} onChange={e=>reset({...c,lang:e.target.value})}>{languages.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label><button aria-label={L[4]} onClick={()=>open("history")}><History/><span>{L[4]}</span></button><button aria-label={L[5]} onClick={()=>open("settings")}><Settings/><span>{L[5]}</span></button></nav>
</header>
{mouse?<ClickTest key={c.lang} L={L}/>:<><main className="flex flex-col justify-center flex-1">
<section className="toolbar flex flex-wrap mx-auto border">
<div><button aria-pressed={c.punctuation} onClick={()=>reset({...c,punctuation:!c.punctuation})}>@ {L[6]}</button><button aria-pressed={c.numbers} onClick={()=>reset({...c,numbers:!c.numbers})}># {L[7]}</button></div>
<div>{button("mode","time",<><Timer/>{L[8]}</>)}{button("mode","words",<><TextCursorInput/>{L[9]}</>)}</div>
<div>{(timed?[15,30,60,120]:[10,25,50,100]).map(n=>button(c.mode,n))}</div>
</section>
<div className="status flex justify-between items-center"><button className="dismiss" aria-label={L[23]} onClick={()=>input.current?.blur()}><X/></button>
<b>{done?"// "+L[10]:timed?<><Timer/>{Math.max(0,c.time-Math.floor(elapsed))}s</>:<>{index+1} / {c.words}</>}</b>
{start>0&&!done&&c.live?<span>{live.wpm} wpm</span>:<span><KeyboardIcon/> {L[1]}</span>}
</div>
{done?<div className="results grid grid-cols-2 sm:grid-cols-4">{["wpm","accuracy","errors","seconds"].map((k,i)=><div key={k}>{i?L[10+i]:"WPM"}<strong>{done[k]}{k==="accuracy"?"%":""}</strong></div>)}</div>:
<div className={"test relative overflow-hidden"+(bad?" blocked":"")} style={{"--size":c.size+"px"}} onClick={()=>input.current.focus()}>
<div className="relative track" style={{top:-offset}}><i ref={moving}/>{target.split(" ").map((word,i)=>{
let from=pos;pos+=word.length+1
return <span className="word" key={i}>{[...word+" "].map((ch,j)=>{
let n=from+j
return <span key={j} ref={n===value.length-Number(bad)?cursor:null} className={n===value.length?"caret":n<value.length?value[n]===ch?"correct":"wrong":""}>{n<value.length&&value[n]!==ch?(value[n]===" "?"␣":value[n]):ch}</span>
})}</span>
})}</div>
<input lang={c.lang} inputMode="text" enterKeyHint="done" onSelect={e=>{if(!composing.current){const el=e.currentTarget;el.setSelectionRange(el.value.length,el.value.length)}}} aria-label={L[3]} ref={input} value={draft??value} onCompositionStart={()=>composing.current=true} onCompositionEnd={e=>{composing.current=false;change(e)}} onChange={change} onPaste={e=>e.preventDefault()} autoComplete="off" autoCapitalize="none" spellCheck={false} autoCorrect="off"/>
</div>}
<button className="restart mx-auto" title={L[15]+" (Esc)"} aria-label={L[15]} onClick={()=>reset()}><RotateCcw/>{done?L[14]:<span className="touchLabel">{L[15]}</span>}</button>
</main>
<footer className="flex justify-between items-center border-t"><span className="shortcut"><kbd>esc</kbd> {L[15]}</span><button onClick={()=>open("history")}><ChartNoAxesColumn/> {L[4]} [{history.length}]</button></footer></>}
<dialog ref={dialog} onClose={()=>{show("");if(!matchMedia("(pointer:coarse)").matches)input.current?.focus()}}>
<div className="flex justify-between mb-6"><b>// {L[panel==="history"?4:5]}</b><button aria-label={L[23]} onClick={()=>dialog.current.close()}><X/></button></div>
{panel==="settings"?<>
<div className="flex gap-5">{L[16]} {[22,26,30].map(n=><button key={n} aria-pressed={c.size===n} onClick={()=>{config({...c,size:n});store("prefs",{...c,size:n})}}>{n}</button>)}</div>
<button className="mt-5" onClick={()=>{config({...c,live:!c.live});store("prefs",{...c,live:!c.live})}}>{L[17]} <b>[{L[c.live?18:19]}]</b></button></>:history.length?history.map(r=><p className="border-t py-3 flex justify-between" key={r.date}><span>{r.mode.replace("words",L[9])}</span>{r.wpm} wpm <b>{r.accuracy}%</b></p>):L[20]}
</dialog>
</div>
}


function ClickTest({L}){
const [count,setCount]=useState(0),[ms,setMs]=useState(0),start=useRef(null)
const ended=ms>=5000
function restart(){start.current=null;setCount(0);setMs(0)}
useEffect(()=>{
function key(e){if(e.key==="Escape")restart()}
window.addEventListener("keydown",key)
const id=setInterval(()=>{if(start.current!==null)setMs(Math.min(5000,performance.now()-start.current))},40)
return ()=>{clearInterval(id);window.removeEventListener("keydown",key)}
},[])
function hit(){
const now=performance.now()
if(start.current===null)start.current=now
if(now-start.current>=5000)return
setCount(n=>n+1)
}
return <main className="flex flex-col justify-center flex-1 mx-auto w-full max-w-3xl">
<div className="flex justify-between mb-5"><b>// {ended?L[10]:L[2]}</b><span>{L[22]} {count}</span><b>{((5000-ms)/1000).toFixed(2)}s</b></div>
<button className="pad" disabled={ended} onClick={e=>{if(e.detail)hit()}} onContextMenu={e=>e.preventDefault()}>
<span className="absolute top-0 left-0 h-1 bg-yellow-300" style={{width:100-ms/50+"%"}}/>
<strong key={ended?"end":count}>{(count*1000/Math.max(ms,1000)).toFixed(2)} CPS</strong>
{!count?L[21]:ended?L[10]:L[2]}</button>
<button className="restart mx-auto" onClick={restart}><RotateCcw/>{L[15]}</button>
</main>
}