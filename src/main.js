import{drawFlower,getConfigFromUI}from"./flower-engine.js";
import{createWebGL}from"./webgl-engine.js";
const canvas=document.getElementById("scene2d"),ctx=canvas.getContext("2d",{alpha:true}),host=document.getElementById("webgl-host"),empty=document.getElementById("empty-state"),mode=document.getElementById("render-mode"),fpsEl=document.getElementById("fps");
let webgl=null,generated=false;
const $=id=>document.getElementById(id);
function resizeCanvas(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.floor(rect.width*dpr));canvas.height=Math.max(1,Math.floor(rect.height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);if(generated)render()}
function initWebGL(){if(webgl)return;try{webgl=createWebGL(host);mode.textContent="CANVAS 2D + WEBGL"}catch(err){console.warn("WebGL unavailable; Canvas 2D fallback active.",err);host.style.display="none";mode.textContent="CANVAS 2D / FALLBACK"}}
function render(){const rect=canvas.getBoundingClientRect(),cfg=getConfigFromUI();drawFlower(ctx,rect.width,rect.height,cfg);initWebGL();if(webgl){webgl.setFlower(cfg);webgl.render()}generated=true;empty.style.display="none";fpsEl.textContent="SCENE READY"}
function bindRange(id,out,format=v=>v){const el=$(id),o=$(out),update=()=>{o.textContent=format(el.value);if(generated)render()};el.addEventListener("input",update);update()}
bindRange("petals","petals-value",v=>String(v));bindRange("layers","layers-value",v=>String(v));bindRange("spread","spread-value",v=>(+v).toFixed(2));bindRange("detail","detail-value",v=>(+v).toFixed(1)+"×");
["flower-type","palette"].forEach(id=>$(id).addEventListener("change",()=>{if(generated)render()}));
$("generate").addEventListener("click",render);
$("reset").addEventListener("click",()=>{$("flower-type").value="rose";$("petals").value=28;$("layers").value=4;$("spread").value=1;$("detail").value=1;$("palette").value="sunset";["petals","layers","spread","detail"].forEach(id=>$(id).dispatchEvent(new Event("input")));if(generated)render()});
window.addEventListener("resize",resizeCanvas,{passive:true});resizeCanvas();fpsEl.textContent="IDLE";
