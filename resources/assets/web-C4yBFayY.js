import{n as e}from"./rolldown-runtime-CGguqr29.js";import{n as t,t as n}from"./preload-helper-AiMC83VM.js";import{n as r,r as i}from"./BootLoader-BrMTQlE3.js";function a(e){if(e&&typeof e.port==`number`)return e;try{let e=globalThis,t=e.__WEBNATIVE_AUTH__||e.__NEUTRALINO_AUTH__;if(t&&typeof t.port==`number`)return t}catch{}return null}function o(e){if(!e||typeof e!=`object`)return{};let t=h(e.settings||e.portable),n=h(e.snapshot);if(!Object.keys(t).length&&!Object.keys(n).length)return{};let r=h(t.cwsp||n.cwsp),i=h(t.bridge||n.bridge||h(t.core).bridge),a={...h(r),...h(t.shell||n.shell)},o=h(t.core),s=Array.isArray(i.endpoints)?i.endpoints.map(e=>String(e||``).trim()).filter(Boolean):[],c=String(o.endpointUrl||i.endpointUrl||a.remoteHost||a.endpointUrl||r.endpointUrl||r.endpoint||r.origin||r.gatewayUrl||s[0]||``).trim(),l=String(o.userId||i.userId||i.deviceId||a.clientId||a.userId||r.clientId||r.userId||r.nodeId||``).trim(),u=String(o.ecosystemToken||o.userKey||i.userKey||a.accessToken||a.clientToken||r.accessToken||r.clientToken||``).trim(),d=i.allowInsecureTls===void 0?o.allowInsecureTls===void 0?void 0:!!o.allowInsecureTls:!!i.allowInsecureTls,f=h(o.socket),p={...o};c&&(p.endpointUrl=c),l&&(p.userId=l),u?(p.userKey=u,p.ecosystemToken=u,p.socket={...f,accessToken:u}):Object.keys(f).length&&(p.socket=f),d!==void 0&&(p.allowInsecureTls=d),p.preferBackendSync===void 0&&(p.preferBackendSync=!0),c&&!a.remoteHost&&(a.remoteHost=c),l&&!a.clientId&&(a.clientId=l);let m=h(e.control),g={...t,core:p,shell:{...a}};return Object.keys(m).length&&(g.control=m),g}function s(e,t){if(!Number.isFinite(e)||e<1024||e===8434)return!1;let n=typeof t==`number`?t:t?Number(t):NaN;return!(Number.isFinite(n)&&e===n)}function c(e){try{let t=globalThis;if(e&&typeof e.port==`number`)return s(e.port,t.NL_PORT)?e:null;let n=t.__NEUTRALINO_AUTH__||t.__WEBNATIVE_AUTH__;if(n&&typeof n.port==`number`)return s(n.port,t.NL_PORT)?n:null}catch{}return null}async function l(e,t){try{let n=typeof e.port==`number`&&e.port>0?e.port:29110;if(n===8434){let t=String(e.key||``);t&&t!==`cwsp-neutralino-local`||(n=29110)}let r=new Headers(t?.headers);r.set(`Content-Type`,`application/json`),e.key&&r.set(`X-API-Key`,e.key);let i=t?.signal??(typeof AbortSignal<`u`&&typeof AbortSignal.timeout==`function`?AbortSignal.timeout(2e3):void 0),a={...t,headers:r,cache:`no-store`,signal:i,mode:`cors`,credentials:`omit`,targetAddressSpace:`loopback`},o=await fetch(`http://127.0.0.1:${n}/service/config`,a);if(!o.ok)return null;let s=await o.json();return n===8434&&(s&&typeof s==`object`?s.control?.surface:void 0)!==`capacitor-android`?null:s}catch{return null}}async function u(e,t){try{let n=new Headers(t?.headers);n.set(`Content-Type`,`application/json`),e.key&&n.set(`X-API-Key`,e.key);let r=await fetch(`http://127.0.0.1:${e.port}/neutralino/config`,{...t,headers:n,cache:`no-store`});return r.ok?await r.json():null}catch{return null}}function d(e){let t=a(e);return t?{get:async()=>o(await l(t,{method:`GET`})),patch:async e=>o(await l(t,{method:`POST`,body:JSON.stringify(e)})),defaults:async()=>(await l(t,{method:`GET`}))?.defaults??{},snapshot:async()=>(await l(t,{method:`GET`}))?.snapshot??{}}:null}function f(e){let t=c(e);return t?{get:async()=>{let[e,n]=await Promise.all([l(t,{method:`GET`}),u(t,{method:`GET`})]),r=o(e),i=n?.config??{};return{...r,neutralino:i}},patch:async e=>o(await l(t,{method:`POST`,body:JSON.stringify(e)})),defaults:async()=>(await l(t,{method:`GET`}))?.defaults??{},snapshot:async()=>(await l(t,{method:`GET`}))?.snapshot??{}}:null}function p(){try{globalThis.__CWS_NEUTRALINO_BOOT__=!0}catch{}}function m(){try{globalThis.__CWS_WEBNATIVE_BOOT__=!0}catch{}}var h;function g(){return(g=e((()=>{h=e=>typeof e==`object`&&e&&!Array.isArray(e)?e:{}})))()}function _(){let e=globalThis;return e.__CWS_WEBNATIVE_BOOT__||e.__CWS_NEUTRALINO_BOOT__?`webnative`:e.Capacitor===void 0?e.chrome!==void 0&&e.chrome?.runtime?`crx`:`web`:`capacitor`}function v(e){D=e}function y(e,t){E[e]=t}function b(e){delete E[e]}function x(){for(let e of Object.keys(E))delete E[e]}function S(e,t){let n={...e};for(let[e,r]of Object.entries(t)){let t=n[e];n[e]=typeof r==`object`&&r&&!Array.isArray(r)&&typeof t==`object`&&t&&!Array.isArray(t)?{...t,...r}:r}return n}function C(e={},t={}){let n={...e};return{get:async()=>({...n}),patch:async e=>(n=S(n,e),{...n}),...t}}function ee(){return D()}function w(){let e=D();return E[e]||E.web||null}async function T(){let e=w();if(!e)return{};try{return await e.get()}catch{return{}}}async function te(e){let t=w();return t?t.patch(e):{}}async function ne(){let e=w();if(!e?.defaults)return{};try{return await e.defaults()}catch{return{}}}async function re(){let e=w();if(!e?.snapshot)return{};try{return await e.snapshot()}catch{return{}}}var E,D;function O(){return(O=e((()=>{E={},D=_})))()}function ie(e){let t=String(e??``).trim().split(/\r?\n/).map(e=>e.trim()).filter(Boolean);if(t.length!==1)return null;let n=t[0];return/^https?:\/\/[^\s<>"'`\\]+$/i.test(n)?n:/^www\.[^\s<>"'`\\]+$/i.test(n)?`https://${n}`:null}function k(e){return[e.kind,e.mode,e.hasImage?`1`:`0`,e.textLength??0,e.showErase?`1`:`0`,e.showUndo?`1`:`0`,e.dismissMs??0,e.domain??``,e.imageThumbDataUrl?e.imageThumbDataUrl.length:0].join(`|`)}function ae(e){if(e.getElementById(j))return;let t=e.createElement(`style`);t.id=j,t.textContent=M,e.head.appendChild(t)}function oe(e){let t=[];return e.domain===`files-ready`?(t.push({action:`open-file`,label:`Open File`,variant:`primary`}),t.push({action:`open-folder`,label:`Open in Folder`,variant:`primary`}),e.mode===`ask`&&!e.copied&&t.push({action:`accept`,label:`Copy`,variant:`primary`}),t.push({action:`dismiss`,label:`Dismiss`,variant:`ghost`}),t):(e.kind===`inbound`&&e.mode===`ask`?t.push({action:`accept`,label:`Accept`,variant:`primary`}):e.kind===`outbound`&&e.mode===`ask`?t.push({action:`share`,label:`Share`,variant:`primary`}):e.kind===`inbound`&&e.showUndo?t.push({action:`undo`,label:`Undo`,variant:`ghost`}):e.kind===`outbound`&&e.showErase&&t.push({action:`erase`,label:`Erase`,variant:`danger`}),t.push({action:`dismiss`,label:`Dismiss`,variant:`ghost`}),t)}function A(e,t,n){ae(e),e.body.setAttribute(`data-cwsp-prompt-surface`,t);let r=e.createElement(`div`);r.className=`cwsp-prompt`,r.dataset.surface=t,r.hidden=!0;let i=e.createElement(`header`);i.className=`cwsp-prompt__head`;let a=e.createElement(`span`);a.className=`cwsp-prompt__kind`;let o=e.createElement(`span`);o.className=`cwsp-prompt__mode`;let s=e.createElement(`span`);s.className=`cwsp-prompt__countdown`,i.append(a,o,s);let c=e.createElement(`div`);c.className=`cwsp-prompt__body`;let l=e.createElement(`div`);l.className=`cwsp-prompt__text`,l.hidden=!0;let u=e.createElement(`button`);u.className=`cwsp-prompt__spoiler`,u.type=`button`,u.setAttribute(`aria-expanded`,`false`),u.textContent=`show`;let d=e.createElement(`pre`);d.className=`cwsp-prompt__preview`,l.append(u,d);let f=e.createElement(`div`);f.className=`cwsp-prompt__image`,f.hidden=!0;let p=e.createElement(`img`);p.alt=`clipboard image`;let m=e.createElement(`p`);m.className=`cwsp-prompt__nothumb`,m.textContent=`Image preview unavailable`,m.hidden=!0,f.append(p,m),c.append(l,f);let h=e.createElement(`footer`);h.className=`cwsp-prompt__actions`;let g=e.createElement(`div`);g.className=`cwsp-prompt__error`,g.hidden=!0,r.append(i,c,h),e.body.append(r,g);let _=null,v=``,y=``,b=``,x=[],S=(e,t,n)=>{e.addEventListener(t,n),x.push(()=>e.removeEventListener(t,n))},C=r=>{let i=r?oe(r):[],a=r?[...i.map(e=>`${e.action}:${e.label}:${e.variant}`),`url:${_??``}`,`pip:${t===`overlay`}`].join(`|`):``;if(a!==v&&(v=a,h.replaceChildren(),r)){for(let t of i){let r=e.createElement(`button`);r.type=`button`,r.className=`cwsp-prompt__btn cwsp-prompt__btn--${t.variant}`,r.textContent=t.label,S(r,`click`,()=>n.onAction(t.action)),h.append(r)}if(_){let t=e.createElement(`button`);t.type=`button`,t.className=`cwsp-prompt__btn cwsp-prompt__btn--primary`,t.textContent=`Open`;let r=_;S(t,`click`,()=>n.onOpenUrl(r)),h.append(t)}if(t===`overlay`){let t=e.createElement(`button`);t.type=`button`,t.className=`cwsp-prompt__btn cwsp-prompt__btn--ghost`,t.textContent=`Pop out`,t.title=`Open the prompt in a Picture-in-Picture window`,S(t,`click`,()=>n.onRequestPip()),h.append(t)}}};return S(u,`click`,()=>{let e=u.getAttribute(`aria-expanded`)===`true`;u.setAttribute(`aria-expanded`,e?`false`:`true`),n.onInteract()}),S(r,`pointerenter`,()=>n.onHoverChange(!0)),S(r,`pointerleave`,()=>n.onHoverChange(!1)),S(r,`pointerdown`,()=>n.onInteract()),{kind:t,doc:e,render(e){if(!e||e.kind==null){r.hidden=!0,g.hidden=!0,_=null,y=``,b=``,C(null);return}r.hidden=!1,g.hidden=!0,a.textContent=e.kind,o.textContent=e.mode;let t=(e.textLength??0)>0||!e.hasImage&&!!e.textPreview;l.hidden=!t,t&&(d.textContent=e.textPreview??``);let n=k(e),i=n!==y;y=n,i&&u.setAttribute(`aria-expanded`,`false`);let s=e.hasImage?String(e.imageThumbDataUrl??``).trim():``;f.hidden=!e.hasImage,s!==b&&(b=s,s?p.setAttribute(`src`,s):p.removeAttribute(`src`)),m.hidden=!e.hasImage||!!s,p.hidden=!s,_=e.kind===`inbound`&&e.mode===`ask`&&!e.hasImage?ie(e.text||e.textPreview):null,C(e)},tick(e,t,n){let i=t>0?Math.max(0,Math.min(100,e/t*100)):0;r.style.setProperty(`--cwsp-countdown-pct`,`${i.toFixed(1)}%`),r.dataset.paused=n?`true`:`false`,s.textContent=`${(Math.max(0,e)/1e3).toFixed(1)}s`},error(e){g.hidden=!e,g.textContent=e??``},dispose(){for(let e of x.splice(0))e();r.remove(),g.remove(),e.body.getAttribute(`data-cwsp-prompt-surface`)===t&&e.body.removeAttribute(`data-cwsp-prompt-surface`)}}}var j,M;function N(){return(N=e((()=>{j=`cwsp-prompt-style`,M=`
:root {
  --cwsp-prompt-bg: rgba(24, 26, 32, 0.96);
  --cwsp-prompt-fg: #e8eaed;
  --cwsp-prompt-muted: #9aa0a6;
  --cwsp-prompt-accent: #4a90d9;
  --cwsp-prompt-danger: #d94a4a;
  --cwsp-prompt-border: rgba(255, 255, 255, 0.08);
  --cwsp-prompt-radius: 10px;
  --cwsp-prompt-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  color-scheme: dark;
}
html, body { margin: 0; padding: 0; height: 100%; }
body[data-cwsp-prompt-surface] {
  background: transparent;
  font: 13px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: var(--cwsp-prompt-fg);
  overflow: hidden;
  user-select: none;
}
.cwsp-prompt {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px 12px;
  background: var(--cwsp-prompt-bg);
  border: 1px solid var(--cwsp-prompt-border);
  border-radius: var(--cwsp-prompt-radius);
  box-shadow: var(--cwsp-prompt-shadow);
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}
.cwsp-prompt[hidden] { display: none; }
.cwsp-prompt[data-surface="pip"] { height: 100%; border-radius: 0; border: 0; box-shadow: none; }
.cwsp-prompt[data-surface="overlay"] {
  position: fixed;
  right: 12px;
  bottom: 12px;
  width: 360px;
  max-width: calc(100vw - 24px);
  height: 220px;
  z-index: 2147483000;
}
.cwsp-prompt__head { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; }
.cwsp-prompt__kind { text-transform: capitalize; color: var(--cwsp-prompt-accent); }
.cwsp-prompt__mode {
  color: var(--cwsp-prompt-muted);
  font-weight: 400;
  text-transform: uppercase;
  font-size: 10px;
  letter-spacing: 0.06em;
}
.cwsp-prompt__countdown {
  margin-left: auto;
  color: var(--cwsp-prompt-muted);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
}
.cwsp-prompt__body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cwsp-prompt__text { position: relative; min-height: 0; flex: 1 1 auto; overflow: hidden; }
.cwsp-prompt__spoiler {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.04);
  border: 1px dashed var(--cwsp-prompt-border);
  border-radius: 6px;
  color: var(--cwsp-prompt-muted);
  font-size: 11px;
  cursor: pointer;
  z-index: 2;
}
.cwsp-prompt__spoiler[aria-expanded="true"] { display: none; }
.cwsp-prompt__preview {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font: inherit;
  color: var(--cwsp-prompt-fg);
  max-height: 100%;
  overflow: auto;
  padding: 4px 6px;
  box-sizing: border-box;
}
.cwsp-prompt__image {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cwsp-prompt__image img { max-width: 100%; max-height: 100%; border-radius: 4px; object-fit: contain; }
.cwsp-prompt__image img[hidden], .cwsp-prompt__nothumb[hidden] { display: none; }
.cwsp-prompt__nothumb {
  margin: 0;
  padding: 8px 10px;
  border: 1px dashed var(--cwsp-prompt-border);
  border-radius: 6px;
  color: var(--cwsp-prompt-muted);
  font-size: 11px;
  text-align: center;
}
.cwsp-prompt__actions { display: flex; gap: 6px; justify-content: flex-end; flex-wrap: wrap; }
.cwsp-prompt__btn {
  appearance: none;
  border: 1px solid var(--cwsp-prompt-border);
  background: rgba(255, 255, 255, 0.06);
  color: var(--cwsp-prompt-fg);
  padding: 4px 10px;
  border-radius: 6px;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.cwsp-prompt__btn:hover { background: rgba(255, 255, 255, 0.12); }
.cwsp-prompt__btn[hidden] { display: none; }
.cwsp-prompt__btn--primary { background: var(--cwsp-prompt-accent); border-color: transparent; color: #fff; }
.cwsp-prompt__btn--primary:hover { filter: brightness(1.1); }
.cwsp-prompt__btn--danger { background: transparent; color: var(--cwsp-prompt-danger); border-color: var(--cwsp-prompt-danger); }
.cwsp-prompt__btn--ghost { background: transparent; }
.cwsp-prompt__error {
  padding: 10px;
  font-size: 11px;
  color: var(--cwsp-prompt-danger);
  background: var(--cwsp-prompt-bg);
  border-radius: var(--cwsp-prompt-radius);
}
.cwsp-prompt__error[hidden] { display: none; }
.cwsp-prompt::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: var(--cwsp-countdown-pct, 100%);
  background: var(--cwsp-prompt-accent);
  opacity: 0.7;
}
.cwsp-prompt[data-paused="true"]::after { opacity: 0.2; }
`})))()}function P(){return globalThis.Neutralino??null}function F(e){return typeof e==`number`&&Number.isFinite(e)&&e>1024&&e!==R}function se(){let e=globalThis;for(let t of[e.__NEUTRALINO_AUTH__,e.__WEBNATIVE_AUTH__])if(t&&F(t.port)&&t.key)return{port:t.port,key:String(t.key)};return null}async function ce(){let e=P()?.os?.getEnv;if(!e)return null;try{let[t,n]=await Promise.all([e(`CWSP_CONTROL_PORT`),e(`CWSP_CONTROL_KEY`)]),r=Number(t);if(F(r)&&n)return{port:r,key:String(n).trim()}}catch{}return null}async function le(){let e=globalThis,t=P()?.filesystem?.readFile;if(!e.NL_PATH||!t)return null;try{let n=JSON.parse(await t(`${e.NL_PATH}/.tmp/cwsp-control-auth.json`));if(F(n.port)&&n.key)return{port:n.port,key:String(n.key)}}catch{}return null}function ue(){let e=null,t=async()=>(e=se()??await ce()??await le()??null??{port:I,key:L},e),n=async()=>e??await t(),r=async t=>{let r=await n(),i=await fetch(`http://127.0.0.1:${r.port}/service/clipboard-prompt`,{...t,cache:`no-store`,headers:{...t.headers??{},"X-API-Key":r.key}});if((i.status===401||i.status===403)&&(e=null),!i.ok)throw Error(`HTTP ${i.status}`);return i};return{async fetchState(){let e=await(await r({method:`GET`})).json(),t=e?.state??e?.prompt??(e?.kind?e:null);return{state:t&&t.kind!=null?t:null,hostRunning:e?.hostRunning===!0}},async postAction(e){await r({method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({action:e})})},async openExternal(e){let t=P()?.os?.open;if(!t)throw Error(`Neutralino.os.open unavailable`);await t(e)}}}var I,L,R;function z(){return(z=e((()=>{I=29110,L=`cwsp-neutralino-local`,R=8434})))()}function de(){let e=globalThis.documentPictureInPicture;return typeof e?.requestWindow==`function`?e:null}function fe(e=ue()){let t=null,n=null,r=null,i=null,a=null,o=``,s=``,c=H,l=0,u=0,d=!1,f={onAction:e=>void S(e),onOpenUrl:e=>void C(e),onRequestPip:()=>void T(),onHoverChange:e=>e?_():v(),onInteract:()=>y()},p=()=>t||(n??=A(document,`overlay`,f),n),m=()=>{let e=p();e.render(a),e.tick(l,c,d)},h=()=>{i&&=(clearInterval(i),null)},g=()=>{h(),i=setInterval(()=>{d||(l=Math.max(0,u-Date.now())),p().tick(l,c,d),!d&&l<=0&&x()},V)};function _(){!d&&a&&(d=!0,l=Math.max(0,u-Date.now()))}function v(){d&&(d=!1,u=Date.now()+l)}function y(){a&&(l=c,u=Date.now()+c,d=!1)}function b(){a=null,o=``,l=0,d=!1,h(),m()}function x(){s=o,h(),e.postAction(`dismiss`).catch(()=>void 0).finally(b)}async function S(t){_();try{if(await e.postAction(t),U.has(t)){v();return}s=o,b()}catch(e){p().error(`action ${t}: ${e.message}`),v()}}async function C(t){_();try{await e.openExternal(t),await e.postAction(`dismiss`),s=o,b()}catch(e){p().error(`open url: ${e.message}`),v()}}async function ee(){let e=globalThis.Neutralino?.window;if(e?.show)try{if(e.isMinimized&&await e.isMinimized()&&await e.unminimize?.(),e.isVisible&&await e.isVisible())return;await e.show()}catch{}}async function w(){let n;try{n=await e.fetchState()}catch{return}if(n.hostRunning){a&&b();return}let r=n.state;if(!r||s&&k(r)===s){a&&b();return}let i=k(r),l=i!==o;a=r,l&&(o=i,c=r.dismissMs||H,y(),g(),t||ee()),m()}async function T(){if(t)return!0;let e=de();if(!e)return!1;let r;try{r=await e.requestWindow({width:360,height:240,disallowReturnToOpener:!0,preferInitialWindowPlacement:!0})}catch(e){return console.warn(`[CWSP clipboard-prompt] requestWindow rejected`,e),!1}return n?.dispose(),n=null,t=A(r.document,`pip`,f),r.addEventListener(`pagehide`,()=>{t?.dispose(),t=null,m()},{once:!0}),m(),!0}return{start(){r||=(w(),setInterval(()=>void w(),B))},stop(){r&&=(clearInterval(r),null),h(),t?.dispose(),t=null,n?.dispose(),n=null,a=null},openPip:T,get pipOpen(){return t!==null}}}var B,V,H,U;function W(){return(W=e((()=>{N(),z(),B=800,V=120,H=1e4,U=new Set([`open-file`,`open-folder`])})))()}function pe(){return G??=fe(),G.start(),G}var G;function K(){return(K=e((()=>{W(),G=null})))()}function q(e){let t={port:e.port,key:e.key},n=globalThis;return n.__WEBNATIVE_AUTH__={port:e.port,key:e.key},n.__NEUTRALINO_AUTH__=t,n.__CWS_WEBNATIVE_BOOT__=!0,n.__CWS_NEUTRALINO_BOOT__=!0,n.__CWS_NODE_CLIPBOARD_HUB__=!0,t}async function J(e){try{let{getRemoteHost:t,getAccessToken:r,getAirPadClientId:i}=await n(async()=>{let{getRemoteHost:e,getAccessToken:t,getAirPadClientId:n}=await import(`./remote-connection-runtime-0Udwpv0Z.js`).then(e=>(e.v(),e.D));return{getRemoteHost:e,getAccessToken:t,getAirPadClientId:n}},[],import.meta.url),a=t().trim(),o=r().trim(),s=i().trim(),c={};if(a&&(c.remoteHost=a),o&&(c.accessToken=o,c.clientToken=o),s&&(c.clientId=s),c.reload=!1,!Object.keys(c).filter(e=>e!==`reload`).length)return;let l=typeof AbortSignal<`u`&&typeof AbortSignal.timeout==`function`?AbortSignal.timeout(2e3):void 0;await fetch(`http://127.0.0.1:${e.port}/service/clipboard-hub`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-API-Key":e.key},body:JSON.stringify(c),cache:`no-store`,signal:l});try{let e=globalThis,t=typeof e.NL_PATH==`string`?e.NL_PATH:``,n=e.Neutralino?.filesystem?.writeFile;t&&n&&await n(`${t}/.tmp/cwsp-hub-auth.json`,JSON.stringify({remoteHost:a||void 0,accessToken:o||void 0,clientToken:o||void 0,clientId:s||void 0,writtenAt:new Date().toISOString()},null,2))}catch{}}catch(e){console.warn(`[CWSP Neutralino] clipboard-hub credential sync skipped`,e)}}function Y(e){try{let t=f(e);t&&y(`webnative`,t)}catch(e){console.warn(`[CWSP] settings arm registration skipped`,e)}}function me(){let e=c();return e&&typeof e.port==`number`&&e.key&&e.port!==8434&&Number(e.port)>1024?{port:e.port,key:String(e.key)}:{port:Q,key:$}}async function X(){try{let e=globalThis,t=typeof e.NL_PATH==`string`?e.NL_PATH:``,n=e.Neutralino?.filesystem?.readFile;if(!t||!n)return null;let r=await n(`${t}/.tmp/cwsp-control-auth.json`),i=JSON.parse(r);if(typeof i.port==`number`&&typeof i.key==`string`)return{port:i.port,key:i.key}}catch{}return null}function he(e=15e3){let t=Date.now()+e;(async()=>{for(;Date.now()<t;){let e=await X();if(e){Y(q(e));try{let t=await fetch(`http://127.0.0.1:${e.port}/service/config`,{headers:{"X-API-Key":e.key},cache:`no-store`});if(t.ok){console.log(`[CWSP Neutralino] control host ready`,e.port);try{let e=await t.json(),r=e.settings||e.portable||{},{syncAirpadRemoteConfigFromAppSettings:i}=await n(async()=>{let{syncAirpadRemoteConfigFromAppSettings:e}=await import(`./remote-connection-runtime-0Udwpv0Z.js`).then(e=>(e.v(),e.D));return{syncAirpadRemoteConfigFromAppSettings:e}},[],import.meta.url);i(r,{persist:!0})}catch(e){console.warn(`[CWSP Neutralino] airpad hydrate from portable skipped`,e)}await J(e);return}}catch{}}await new Promise(e=>setTimeout(e,400))}console.warn(`[CWSP Neutralino] control host still warming — clipboard/settings will retry on use`)})()}async function ge(){let e=me();try{let t=await Promise.race([X(),new Promise(e=>setTimeout(()=>e(null),400))]);t&&(e=t)}catch{}let t=q(e);Y(t);try{let e=d();e&&!t&&y(`webnative`,e)}catch{}he(),await r(document.getElementById(`cwsp-frame-content`)??document.body,`network`);try{document.getElementById(`cwsp-boot-fallback`)?.remove()}catch{}(async()=>{let e=await X()||t;q(e),await J(e)})(),pe()}var Z,Q,$;function _e(){return(_e=e((()=>{i(),g(),O(),K(),t();try{let e=globalThis;typeof e.__CWSP_FRONTEND_DEBUG__?.log!=`function`&&(e.__CWSP_FRONTEND_DEBUG__={log:(e,t,n,r)=>{console.log(`[${e}:${t}] ${n}`,r??``)}})}catch{}Z=[`minimal`,`network`,`settings`,`history`],n(()=>import(`./transfer-history-runtime-Ou6SSbmJ.js`).then(e=>(e.i(),e.c)).then(e=>{e.getTransferHistoryStore(),e.startNeutralinoTransferHistory()}),[],import.meta.url).catch(e=>{console.warn(`[CWSP Neutralino] transfer-history runtime skipped`,e)}),Q=29110,$=`cwsp-neutralino-local`,document.documentElement.dataset.cwspEnabledViews=Z.join(`,`),document.documentElement.dataset.cwspDisableVt=`1`,p(),m(),ge().catch(e=>{console.error(`[CWSP Neutralino] minimal-shell boot failed`,e);try{let t=document.getElementById(`cwsp-boot-fallback`);t&&(t.textContent=`CWSP boot failed: ${e instanceof Error?e.message:String(e)}`)}catch{}})})))()}function ve(){return(ve=e((()=>{_e()})))()}export{ne as a,O as c,y as d,w as f,ee as i,S as l,b as m,x as n,re as o,v as p,C as r,T as s,ve as t,te as u};