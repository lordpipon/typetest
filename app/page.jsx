"use client"
import {useState,useRef,useEffect,useLayoutEffect} from "react"
import {History,Settings,Timer,TextCursorInput,RotateCcw,Globe,X,ChartNoAxesColumn} from "lucide-react"
const pool="the world around us can change in a moment when we take time to look at things from another point of view each day brings something new and every small step will help you find your own way through this place after much work still back play good hand open sky water city light night home road river tree school move right left into go make just like over under only some there would could should know think people great long more high most first old write read line call while come again never always often before start hear life other these those two many next word how what where soon sound blue story once fast down close far even now also keep part out get want give feel must end same ask well run walk head turn rain air learn between one very then different little try show off book near about year clear easy better best might need here such side both enough house ever last kind large young bring along mountain window morning".split(" ")
const initial={mode:"time",time:30,words:25,numbers:false,punctuation:false,size:26,live:true}
function generate(c){
return Array.from({length:c.mode==="time"?350:c.words},()=>{
let w=c.numbers&&Math.random()<.17?String(Math.floor(Math.random()*999)):pool[Math.floor(Math.random()*pool.length)]
return w+(c.punctuation&&Math.random()<.3?",.!?"[Math.floor(Math.random()*4)]:"")
}).join(" ")
}
export default function Page(){
const [c,config]=useState(initial),[target,set]=useState(pool.join(" ")),[value,type]=useState(""),[start,begin]=useState(0),[now,tick]=useState(0),[done,finish]=useState(null),[panel,show]=useState(""),[history,save]=useState([]),[offset,scroll]=useState(0)
const input=useRef(),cursor=useRef(),dialog=useRef(),locked=useRef(false)
const timed=c.mode==="time", elapsed=(now-start)/1000, index=value.split(" ").length-1
function store(key,obj){try{localStorage.setItem(key,JSON.stringify(obj))}catch{}}
function reset(next=c){
locked.current=false
config(next);set(generate(next));type("");begin(0);tick(0);finish(null);scroll(0);show("")
store("prefs",next)
requestAnimationFrame(()=>input.current?.focus({preventScroll:true}))
}
useEffect(()=>{
let prefs=initial
try{prefs={...initial,...JSON.parse(localStorage.prefs||"{}")};save(JSON.parse(localStorage.tests||"[]"))}catch{}
reset(prefs)
},[])
useLayoutEffect(()=>{
function align(){if(cursor.current)scroll(Math.max(0,cursor.current.offsetTop-parseFloat(getComputedStyle(cursor.current).lineHeight)))}
align();window.addEventListener("resize",align);return ()=>window.removeEventListener("resize",align)
},[value,target,c])
function score(v,s){
let right=0
for(let i=0;i<v.length;i++)if(v[i]===target[i])right++
return {wpm:s?Math.round(right*12/s):0,accuracy:v.length?Math.round(right*100/v.length):100,errors:v.length-right,seconds:+s.toFixed(1),mode:c[c.mode]+(timed?"s":" words"),date:Date.now()}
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
if(panel)return
if(e.key==="Escape"||(e.key==="Enter"&&(done||e.target===input.current))){e.preventDefault();reset()}
else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target===document.body)input.current?.focus()
}
window.addEventListener("keydown",key);return ()=>window.removeEventListener("keydown",key)
})
function change(e){
let v=e.target.value,t=Date.now()
if(start&&timed&&t-start>=c.time*1000)return end(value,c.time)
if(v.length>value.length+1||v.length>target.length)return
if(!start)begin(t)
tick(t);type(v)
if(v.length===target.length)end(v,(t-start)/1000)
}
function button(k,v,label){
return <button key={String(v)+k} aria-pressed={c[k]===v} onClick={()=>reset({...c,[k]:v})}>{label??v}</button>
}
function open(name){show(name);dialog.current.showModal()}
let pos=0,live=score(value,elapsed)
return <div className="shell flex flex-col mx-auto min-h-svh">
<header className="flex items-center justify-between border-b">
<button className="brand" onClick={()=>reset()}><img width="31" height="31" src="/t.svg" alt=""/>typetest</button>
<nav className="flex gap-6"><button aria-label="history" onClick={()=>open("history")}><History/><span>history</span></button><button aria-label="settings" onClick={()=>open("settings")}><Settings/><span>settings</span></button></nav>
</header>
<main className="flex flex-col justify-center flex-1">
<section className="toolbar flex flex-wrap mx-auto border">
<div><button aria-pressed={c.punctuation} onClick={()=>reset({...c,punctuation:!c.punctuation})}>@ punctuation</button><button aria-pressed={c.numbers} onClick={()=>reset({...c,numbers:!c.numbers})}># numbers</button></div>
<div>{button("mode","time",<><Timer/>time</>)}{button("mode","words",<><TextCursorInput/>words</>)}</div>
<div>{(timed?[15,30,60,120]:[10,25,50,100]).map(n=>button(c.mode,n))}</div>
</section>
<div className="status flex justify-between items-center">
<b>{done?"// results":timed?<><Timer/>{Math.max(0,c.time-Math.floor(elapsed))}s</>:<>{index+1} / {c.words}</>}</b>
{start>0&&!done&&c.live?<span>{live.wpm} wpm</span>:<span><Globe/> english</span>}
</div>
{done?<div className="results grid grid-cols-2 sm:grid-cols-4">{["wpm","accuracy","errors","seconds"].map(k=><div key={k}>{k}<strong>{done[k]}{k==="accuracy"?"%":""}</strong></div>)}</div>:
<div className="test relative overflow-hidden" style={{"--size":c.size+"px"}} onClick={()=>input.current.focus()}>
<div className="relative" style={{top:-offset}}>{target.split(" ").map((word,i)=>{
let from=pos;pos+=word.length+1
return <span className="word" key={i}>{[...word+" "].map((ch,j)=>{
let n=from+j
return <span key={j} ref={n===value.length?cursor:null} className={n===value.length?"caret":n<value.length?value[n]===ch?"correct":"wrong":""}>{ch}</span>
})}</span>
})}</div>
<input aria-label="Typing test" ref={input} value={value} onChange={change} onPaste={e=>e.preventDefault()} autoComplete="off" autoCapitalize="none" spellCheck={false} autoCorrect="off"/>
</div>}
<button className="restart mx-auto" title="Restart (Esc)" aria-label="restart" onClick={()=>reset()}><RotateCcw/>{done&&"next test"}</button>
</main>
<footer className="flex justify-between items-center border-t"><span><kbd>esc</kbd> restart test</span><button onClick={()=>open("history")}><ChartNoAxesColumn/> {history.length} {history.length===1?"test":"tests"}</button></footer>
<dialog ref={dialog} onClose={()=>{show("");input.current?.focus()}}>
<div className="flex justify-between mb-6"><b>// {panel}</b><button aria-label="close" onClick={()=>dialog.current.close()}><X/></button></div>
{panel==="settings"?<>
<div className="flex gap-5">font size {[22,26,30].map(n=><button key={n} aria-pressed={c.size===n} onClick={()=>{config({...c,size:n});store("prefs",{...c,size:n})}}>{n}</button>)}</div>
<button className="mt-5" onClick={()=>{config({...c,live:!c.live});store("prefs",{...c,live:!c.live})}}>live wpm <b>[{c.live?"on":"off"}]</b></button></>:history.length?history.map(r=><p className="border-t py-3 flex justify-between" key={r.date}><span>{r.mode}</span>{r.wpm} wpm <b>{r.accuracy}%</b></p>):"Finish a test to see your results here."}
</dialog>
</div>
}

