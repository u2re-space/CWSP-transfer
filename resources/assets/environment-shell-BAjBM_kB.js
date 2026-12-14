import{n as e}from"./rolldown-runtime-CGguqr29.js";import{A as t,O as n,d as r,f as i,m as a,o,s,u as c}from"./Assigned-DFU_R07l.js";import{a as l,t as u}from"./cws-bridge-CmY172KN.js";import{Mi as d,Ni as f,b as p,ei as m,tt as h}from"./style-lib-CAwnqrm7.js";import{B as g,V as _,t as v}from"./src-Crn87BS6.js";import{d as y,u as b,v as x,y as S}from"./registry-De78YHVo.js";import{n as C,t as w}from"./preload-helper-AiMC83VM.js";import{a as T,n as E,o as D,r as O,t as ee}from"./image-1N5ci4IM.js";import{_ as k,b as te,g as A,n as j,t as ne,v as M,x as N,y as P}from"./shells-wTmEWklB.js";import{C as F,S as I,_ as re,a as ie,b as ae,c as oe,d as L,f as R,g as z,h as se,l as ce,m as le,o as ue,p as de,s as fe,t as pe,u as me,v as he,w as ge,x as _e,y as ve}from"./src-B1iiEqnK.js";function ye(){if(typeof document>`u`||!document.body)return{top:0,bottom:0};let e=document.createElement(`div`);e.style.cssText=`position:fixed;top:0;left:0;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none;`,document.body.appendChild(e);let t=getComputedStyle(e),n=Number.parseFloat(t.paddingTop)||0,r=Number.parseFloat(t.paddingBottom)||0;return e.remove(),{top:n,bottom:r}}function be(){try{if(!/android/i.test(navigator.userAgent))return 0}catch{return 0}return 28}function xe(e,t){H=Math.max(0,Math.round(e)),U=Math.max(0,Math.round(t));let n=`${H}px`,r=`${U}px`;document.documentElement.style.setProperty(B,n),document.documentElement.style.setProperty(V,r),document.documentElement.toggleAttribute(`data-capacitor-native`,!0);for(let e of document.querySelectorAll(`.env-shell-root, env-shell-container`))e instanceof HTMLElement&&(e.style.setProperty(B,n),e.style.setProperty(V,r),e.toggleAttribute(`data-capacitor-native`,!0))}function Se(){if(H<=0&&U<=0)return;let e=`${H}px`,t=`${U}px`;for(let n of document.querySelectorAll(`.env-shell-root, env-shell-container`))n instanceof HTMLElement&&n.style.getPropertyValue(B)!==e&&(n.style.setProperty(B,e),n.style.setProperty(V,t),n.toggleAttribute(`data-capacitor-native`,!0))}async function Ce(){let e=0;try{let t=await u.getShellInfo();e=Number(t.statusBarHeightCss)||0}catch{}let t=ye();return e=Math.max(e,t.top),e<=0&&(e=be()),{top:e,bottom:0}}async function we(){if(!se())return;if(Te){Se();return}Te=!0;let e=async()=>{let{top:e,bottom:t}=await Ce();xe(e,t)};await e(),window.addEventListener(`resize`,()=>void e()),window.visualViewport?.addEventListener(`resize`,()=>void e()),document.addEventListener(`orientationchange`,()=>void e()),Se(),globalThis.setTimeout?.(Se,400)}var B,V,H,U,Te;function Ee(){return(Ee=e((()=>{l(),le(),B=`--env-native-safe-top`,V=`--env-native-safe-bottom`,H=0,U=0,Te=!1})))()}var De;function Oe(){return(Oe=e((()=>{De=`/**
 * Shadow-only layout for \`<env-shell-container>\`: underlying / main / overlays stack.
 * Document-level tokens (e.g. \`.env-shell-root\`) stay in \`root.scss\`.
 */
:host {
  display: block;
  position: relative;
  box-sizing: border-box;
  isolation: isolate;
  /* WHY: \`overflow: clip\` breaks \`position: fixed\` overlays (context menus in overlay slot clip to wrong box). */
  overflow: visible;
  min-block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
  block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
  max-block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
  max-inline-size: min(var(--lv-width, 100lvi), var(--screen-fit-inline, 100lvi));
  color-scheme: light dark;
}

.esc-stack {
  display: grid;
  grid-template: 1fr/1fr;
  min-block-size: inherit;
  box-sizing: border-box;
}

.esc-layer {
  grid-area: 1/1;
  min-block-size: inherit;
  box-sizing: border-box;
}

/* WHY: Wallpaper uses \`position: fixed\` — \`overflow: clip\` here would hide it after layout changes. */
.esc-underlying {
  z-index: 0;
  pointer-events: none;
  overflow: visible;
}

/* Main workspace: home, frames host, routed content. */
.esc-main {
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-block-size: inherit;
  pointer-events: auto;
  /* Allow \`.wf-frame\` / portaled overlays to escape this layer; clipping host would hide floating windows. */
  overflow: visible;
}

/* Menus / modals / env chrome — children opt into pointer-events. */
.esc-overlays {
  z-index: 2;
  pointer-events: none;
  position: relative;
  overflow: visible;
}

/* WHY: Shadow clip + 100lvb :host prints page 1 only; document print.scss cannot restyle :host. */
@media print {
  :host {
    display: block !important;
    position: static !important;
    overflow: visible !important;
    contain: none !important;
    container-type: normal !important;
    isolation: auto !important;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    height: auto !important;
  }
  .esc-stack,
  .esc-main,
  .esc-layer {
    display: block !important;
    position: static !important;
    overflow: visible !important;
    contain: none !important;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    height: auto !important;
  }
  .esc-underlying,
  .esc-overlays {
    display: none !important;
  }
}`})))()}function ke(){return!Pe&&!customElements.get(`env-shell-container`)&&(customElements.define(W,Ne),Pe=!0),Ne}function Ae(){ke();let e=customElements.get(W);if(e)try{return new e}catch(e){console.warn("[env-shell-container] `new` failed, falling back to createElement",e)}return document.createElement(W)}function je(e){return e instanceof HTMLElement&&e.localName===`env-shell-container`}var W,Me,Ne,Pe;function Fe(){return(Fe=e((()=>{Oe(),k(),W=`env-shell-container`,Me=document.createElement(`template`),Me.innerHTML=`
<div class="esc-stack" part="stack">
  <div class="esc-layer esc-underlying" part="underlying">
    <slot name="${A.underlying}"></slot>
  </div>
  <div class="esc-layer esc-main" part="main" data-shell-content role="main">
    <slot></slot>
  </div>
  <div
    class="esc-layer esc-overlays"
    part="overlays"
    data-shell-overlays
    data-env-shell-overlays
  >
    <slot name="${A.overlay}"></slot>
  </div>
</div>`,Ne=class extends HTMLElement{#e=!1;get overlayMount(){return this.#t(),this.shadowRoot?.querySelector(`[data-shell-overlays]`)??null}constructor(){super(),this.#t()}connectedCallback(){this.#t()}#t(){if(this.#e&&this.shadowRoot)return;let e=this.shadowRoot??this.attachShadow({mode:`open`});if(e.querySelector(`.esc-stack`)||e.appendChild(Me.content.cloneNode(!0)),e.adoptedStyleSheets.length===0){let t=new CSSStyleSheet;t.replaceSync(De),e.adoptedStyleSheets=[t]}this.#e=!0}},Pe=!1})))()}function Ie(e){let t=`[${Le}]`,n=e.querySelector(t);if(n)return n.style.zIndex||(n.style.zIndex=G),n.style.position||(n.style.position=je(e)?`absolute`:`fixed`),n;let r=document.createElement(`div`);return r.setAttribute(Le,``),r.className=`env-shell-overlays`,r.setAttribute(`data-part`,`env-overlays`),je(e)?(r.slot=A.overlay,r.style.cssText=`position:absolute;inset:0;pointer-events:none;z-index:${G};box-sizing:border-box;`,e.appendChild(r),r):(r.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:${G};box-sizing:border-box;`,e.appendChild(r),r)}var Le,G;function Re(){return(Re=e((()=>{Fe(),k(),Le=`data-env-shell-overlays`,G=`2147483600`})))()}function ze(){return(ze=e((()=>{T()})))()}function Be(e,t={}){let{x:n=48,y:r=48,w:a=640,h:o=480,z:s=10,demoRole:l}=t;try{let e=Math.round(window.visualViewport?.width||window.innerWidth||0),t=Math.round(window.visualViewport?.height||window.innerHeight||0);e>=280&&t>=200&&(a>e-16&&(a=Math.max(280,e-16)),o>t-16&&(o=Math.max(200,t-16)),n+a>e-8&&(n=Math.max(8,e-a-8)),r+o>t-8&&(r=Math.max(8,t-o-8)))}catch{}let u=matchMedia(`(max-width: 640px)`);return{demoRole:l,title:e,bounds:{x:i(n),y:i(r),w:i(a),h:i(o)},z:i(s),maximizedMobile:c(u.matches),minimized:c(!1),desktopMaximized:c(!1),nativeMode:c(!1),visible:c(!0),isMobileMq:u}}function Ve(){return(Ve=e((()=>{r(),Object.freeze({w:360,h:240})})))()}function K(e){let t=String(e??``).trim().toLowerCase();t=t.replace(/^#/,``);let n=/^todo:\s*(.*)$/i.exec(t);return n&&(t=String(n[1]??``).trim().toLowerCase()),t=t.replace(/\s+/g,``),t?t===`viewer`||Ue.has(t)?q:t:``}function He(e){return String(e||``).trim().toLowerCase()===q}var q,Ue;function We(){return(We=e((()=>{q=`viewer`,Ue=new Set([`markdown`,`markdown-view`,`markdown-viewer`,`reader`,`env-viewer`])})))()}function Ge(e){return!!(e&&typeof e==`object`&&typeof e.render==`function`)}function J(e,t){let n=e?.lifecycle?.[t];typeof n==`function`&&Promise.resolve(n())}function Ke(e){if(typeof e!=`function`)return!1;try{let t=e.prototype;return!!(t!=null&&typeof HTMLElement<`u`&&HTMLElement.prototype.isPrototypeOf(t))}catch{return!1}}function qe(e,t){let n=e.default??e.createView??e.createHomeView;if(!n||typeof n!=`function`)throw Error(`window-frame view-mount: module has no default/createView factory`);let r=Ke(n)?new n(t):n(t);if(Ge(r)){let e=r,n=e.render(t);if(!(n instanceof HTMLElement))throw Error(`window-frame view-mount: view.render() must return HTMLElement`);return{root:n,view:e}}if(r instanceof HTMLElement)return{root:r};throw Error(`window-frame view-mount: factory did not return View or HTMLElement`)}function Je(e,t){return e.replaceChildren(t),()=>{t.remove(),e.replaceChildren()}}async function Ye(e,t,n){let r=await e();typeof requestAnimationFrame==`function`&&await new Promise(e=>requestAnimationFrame(()=>e()));let{root:i,view:a}=qe(r,n);i.classList.add(`wf-mounted-view`);let o=Je(t,i);return J(a,`onMount`),J(a,`onShow`),()=>{J(a,`onHide`),J(a,`onUnmount`),o()}}function Xe(){try{if(document.documentElement.dataset.cwspNativeShell===`capacitor`)return!0;let e=globalThis.Capacitor;return typeof e?.isNativePlatform==`function`&&!!e.isNativePlatform()}catch{return!1}}function Y(e){let t=e?.closest?.(`.env-shell-root`)??e?.closest?.(`env-shell-container`);if(!(t instanceof HTMLElement))return 0;if($e?.shell===t)return $e.n;let n=t.style.getPropertyValue(`--env-window-z-boost`).trim()||getComputedStyle(t).getPropertyValue(`--env-window-z-boost`).trim(),r=Number.parseInt(n,10),i=Number.isFinite(r)?r:0;return $e={shell:t,n:i},i}function Ze(e){let t=e.closest?.(`.env-shell-root`)??e.closest?.(`env-shell-container`)??document.querySelector?.(`.env-shell-root, env-shell-container`);return t instanceof HTMLElement?t:null}function X(e){let t=Ze(e);if(!t)return;let n=!!t.querySelector?.(`ui-window[native-mode], ui-window[data-native-active]`);t.toggleAttribute(`data-env-native-task`,n)}function Qe(e,t,r,i,a={}){let{bounds:s,z:l,maximizedMobile:u,minimized:d,desktopMaximized:f,visible:p,isMobileMq:m}=t;t.nativeMode||=c(!!a.startNative);let h=t.nativeMode;a.startNative&&(h.value=!0);let g=document.createElement(`ui-window`);g.setAttribute(`managed`,``),g.className=`env-ui-window`,g.setAttribute(`part`,`window`);{let e=document.documentElement.getAttribute(`data-theme`)||document.documentElement.style.colorScheme||``;(e===`light`||e===`dark`)&&(g.dataset.theme=e,g.style.colorScheme=e)}let _=document.createElement(`span`);_.slot=`title`,_.className=`env-ui-window__title`,_.textContent=t.title,r.slot=`content`,r.classList.add(`env-ui-window__body`),g.append(_,r),e.appendChild(g);let v=String(a?.managedViewKey??``).trim();v&&(g.setAttribute(`data-ui-window-view`,v),g.setAttribute(`data-wf-managed-view`,v));let y=null,b=()=>{a.onChromeChange?.(),X(e)},x=()=>{g.style.right=``,g.style.bottom=``},S=()=>{g.style.left=`0`,g.style.top=`0`,g.style.right=`0`,g.style.bottom=`var(--env-shell-chrome-stack-reserve, 2.5rem)`,g.style.width=`auto`,g.style.height=`auto`,g.style.removeProperty(`--ui-win-width`),g.style.removeProperty(`--ui-win-height`)},C=()=>{g.style.left=`0`,g.style.top=`0`,g.style.right=`0`,g.style.bottom=`0`,g.style.width=`100%`,g.style.height=`100%`,g.style.removeProperty(`--ui-win-width`),g.style.removeProperty(`--ui-win-height`)},w=()=>{let t=!!m.matches,n=Y(e),r=(l.value??10)+n;g.style.zIndex=String(r),t&&(f.value&&=!1,d.value||h.value||u.value||(u.value=!0));let i=!!h.value,a=!!d.value,o=!t&&!!f.value&&!i&&!a,c=t&&!i&&!a,_=e.closest?.(`.env-shell-root`)??e.closest?.(`env-shell-container`)??document.querySelector?.(`.env-shell-root, env-shell-container`),v=_ instanceof HTMLElement&&_.hasAttribute(`data-status-overlay`)||document.documentElement.hasAttribute(`data-env-status-overlay`),y=_ instanceof HTMLElement&&_.hasAttribute(`data-standalone`)||document.documentElement.hasAttribute(`data-env-standalone`),b=v&&!i&&!a&&(c||o),w=Xe(),T=y&&t&&!i&&!a||w&&t&&!i&&!a;g.toggleAttribute(`native-mode`,i&&!a),g.toggleAttribute(`minimized`,a),g.toggleAttribute(`data-mobile-max`,c),g.toggleAttribute(`data-desk-max`,o),g.toggleAttribute(`data-status-gap`,b),g.toggleAttribute(`data-no-titlebar`,T),g.toggleAttribute(`maximized`,!a&&(o||c||i)),a?(g.setVisible(!1),X(e)):(g.setVisible(!!p.value),p.value?i?(C(),X(e)):c?(g.style.left=`0`,g.style.top=`0`,g.style.right=`0`,g.style.bottom=`0`,g.style.width=`100%`,g.style.height=`auto`,X(e)):o?(S(),X(e)):(x(),g.applyBounds({x:s.x.value,y:s.y.value,w:s.w.value,h:s.h.value,z:r}),X(e)):X(e))},T=()=>{m.matches&&(h.value||(u.value=!0),f.value&&(f.value=!1,y&&=(s.x.value=y.x,s.y.value=y.y,s.w.value=y.w,s.h.value=y.h,null))),w(),b()};m.matches&&!h.value&&!d.value&&(u.value=!0);let E=o(()=>{w()},[s.x,s.y,s.w,s.h,l,u,d,f,h,p],{triggerImmediately:!0});m.addEventListener(`change`,T);let D=()=>{w(),b()},O=e.closest?.(`.env-shell-root`)??e.closest?.(`env-shell-container`)??document.documentElement;O?.addEventListener?.(`env-chrome-surface`,D);let ee=()=>{d.value&&(d.value=!1,p.value=!0),i();let t=Y(e),n=(l.value??10)+t;typeof g.bringToFront==`function`?g.bringToFront(n):(g.style.zIndex=String(n),g.toggleAttribute(`data-focused`,!0)),b()},k=e=>{let t=e.detail;h.value||f.value||u.value||d.value||(typeof t?.x==`number`&&(s.x.value=t.x),typeof t?.y==`number`&&(s.y.value=t.y))},te=e=>{let t=e.detail;h.value||f.value||u.value||d.value||(typeof t?.w==`number`&&(s.w.value=t.w),typeof t?.h==`number`&&(s.h.value=t.h))},A=()=>{h.value&&=!1,f.value&&(f.value=!1,y&&=(s.x.value=y.x,s.y.value=y.y,s.w.value=y.w,s.h.value=y.h,null)),d.value=!0,w(),b()},j=()=>{h.value?M():m.matches?(d.value=!1,u.value=!0,w(),b()):(d.value&&=!1,f.value?N():(y={x:s.x.value,y:s.y.value,w:s.w.value,h:s.h.value},f.value=!0,w(),b()))},ne=()=>{d.value&&(d.value=!1,p.value=!0),h.value||f.value||u.value||(y={x:s.x.value,y:s.y.value,w:s.w.value,h:s.h.value}),f.value=!1,u.value=!1,h.value=!0,w(),b()},M=()=>{h.value&&(h.value=!1,y&&=(s.x.value=y.x,s.y.value=y.y,s.w.value=y.w,s.h.value=y.h,null),m.matches&&(u.value=!0),w(),b())},N=()=>{h.value?M():(d.value&&(d.value=!1,p.value=!0),m.matches?u.value&&=!1:f.value&&(f.value=!1,y&&=(s.x.value=y.x,s.y.value=y.y,s.w.value=y.w,s.h.value=y.h,null)),w(),b())},P=!1,F=!1,I=t=>{if(t.preventDefault(),!(P||F)){P=!0;try{h.value&&=!1,p.value=!1,a.onClose?.()}catch(e){console.error(`[mount-ui-window] onClose failed`,e)}finally{if(!F){F=!0,E?.(),m.removeEventListener(`change`,T),O?.removeEventListener?.(`env-chrome-surface`,D);try{g.isConnected&&g.remove()}catch{}}X(e)}}},re=0,ie=()=>{let e=typeof performance<`u`?performance.now():Date.now();return e-re<280?!1:(re=e,!0)},ae=e=>{P||F||ie()&&(e===`close`?I(new Event(`window-close`,{cancelable:!0})):e===`exit-native`?M():e===`maximize`?h.value||f.value||u.value?N():j():d.value?N():A())},oe=e=>{let t=typeof e.composedPath==`function`?e.composedPath():[];for(let e of t){if(!(e instanceof Element))continue;let t=e.getAttribute?.(`data-ui-win-action`);if(t===`close`||t===`exit-native`||t===`maximize`||t===`minimize`)return t;if(e.matches?.(`.title-close`))return`close`;if(e.matches?.(`.title-exit-native`))return`exit-native`;if(e.matches?.(`.title-maximize`))return`maximize`;if(e.matches?.(`.title-minimize`))return`minimize`}return null},L=e=>{if(P||F||e.defaultPrevented)return;let t=oe(e);t&&(e.preventDefault(),e.stopPropagation(),ae(t))},R=null,z=()=>{let e=g.shadowRoot;if(!e||P||F)return;let t=e.querySelectorAll(`[data-ui-win-action], .title-minimize, .title-maximize, .title-close, .title-exit-native`);for(let e of t){let t=e.getAttribute(`data-ui-win-action`);if(t||(e.classList.contains(`title-close`)?t=`close`:e.classList.contains(`title-exit-native`)?t=`exit-native`:e.classList.contains(`title-maximize`)?t=`maximize`:e.classList.contains(`title-minimize`)&&(t=`minimize`)),!t)continue;e.setAttribute(`data-ui-win-action`,t);let n=t,r=e=>{e.defaultPrevented||(e.preventDefault(),e.stopPropagation(),ae(n))};e.onclick=r,e.onpointerup=e=>{e.button===0&&r(e)}}};if(z(),n(z),requestAnimationFrame(z),typeof MutationObserver<`u`){R=new MutationObserver(()=>z());let e=()=>{g.shadowRoot?R?.observe(g.shadowRoot,{childList:!0,subtree:!0}):requestAnimationFrame(e)};e()}return g.addEventListener(`window-focus`,ee),g.addEventListener(`window-move`,k),g.addEventListener(`window-resize`,te),g.addEventListener(`window-minimize`,A),g.addEventListener(`window-maximize`,j),g.addEventListener(`window-restore`,N),g.addEventListener(`window-native`,ne),g.addEventListener(`window-exit-native`,M),g.addEventListener(`window-close`,I),g.addEventListener(`click`,L),g.addEventListener(`pointerup`,L),()=>{if(!F){F=!0,P=!0,E?.(),R?.disconnect(),R=null,m.removeEventListener(`change`,T),O?.removeEventListener?.(`env-chrome-surface`,D),g.removeEventListener(`window-focus`,ee),g.removeEventListener(`window-move`,k),g.removeEventListener(`window-resize`,te),g.removeEventListener(`window-minimize`,A),g.removeEventListener(`window-maximize`,j),g.removeEventListener(`window-restore`,N),g.removeEventListener(`window-native`,ne),g.removeEventListener(`window-exit-native`,M),g.removeEventListener(`window-close`,I),g.removeEventListener(`click`,L),g.removeEventListener(`pointerup`,L);try{h.value&&=!1,g.isConnected&&g.remove()}catch{}X(e)}}}var $e;function et(){return(et=e((()=>{t(),r(),s(),pe(),$e=null})))()}function Z(e,t){let n=typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(t):t.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`),r=e.querySelector(`:scope > ui-window[data-ui-window-view="${n}"]`)||e.querySelector(`:scope > ui-window[data-wf-managed-view="${n}"]`)||e.querySelector(`:scope > section.wf-frame[data-wf-managed-view="${n}"]`);return r instanceof HTMLElement?r:null}function tt(e){let t=String(e||``).trim();if(!t)return`browser`;let n=0x811c9dc5;for(let e=0;e<t.length;e++)n^=t.charCodeAt(e),n=Math.imul(n,16777619);return`browser:${(n>>>0).toString(36)}`}function nt(e){try{return new URL(e).hostname.replace(/^www\./i,``)||`Browser`}catch{return`Browser`}}function rt(e){let t=String(e||``).trim().toLowerCase();return t===`browser`||t===`web`||t===`iframe`||t===`web-view`||t===`webview`?`browser`:t}function it(e){let t=String(e||``).trim().toLowerCase();return lt[t]?lt[t]:t.startsWith(`browser:`)?lt.browser:`app-window`}function at(e){return rt(e)===`browser`?()=>w(()=>import(`./browser-view-CMsvM2bO.js`),[],import.meta.url):null}function ot(e){if(!e||typeof e!=`object`)return``;let t=e,n=t.params&&typeof t.params==`object`&&!Array.isArray(t.params)?t.params:{};return String(n.url||n.href||n.src||t.url||t.href||t.src||``).trim()}function Q(e,t){let n=K(e)||String(e||``).trim().toLowerCase(),r=n.startsWith(`browser:`)?`browser`:n;if(t?.[n])return t[n];if(t?.[r])return t[r];if(ut[r])return ut[r];let i=String(e||``).trim();return i?i.charAt(0).toUpperCase()+i.slice(1):`View`}function st(e,t){let n=document.createElement(`div`);return n.className=`wf-view-placeholder`,n.setAttribute(`part`,`placeholder`),n.innerHTML=`<p class="wf-view-placeholder__title">${Q(e,t)}</p>
<p class="wf-view-placeholder__hint">No window module is registered for this shortcut in environment-shell yet.</p>`,n}function ct(e,t={}){let n=i(120),r=new Map,a=!1,o=null;Y(e);let s=0,c=()=>{a||(s||=requestAnimationFrame(()=>{s=0,a||t.onTaskingChange?.(l())}))},l=()=>{let n=[];for(let i of r.values())Z(e,i.key)&&n.push({id:i.key,title:i.model.title||Q(i.key,t.viewTitles),icon:it(i.key),focused:o===i.key,minimized:!!i.model.minimized.value,visible:!!i.model.visible.value});return n},u=()=>{for(let t of r.values()){let n=Z(e,t.key);if(!n)continue;n.toggleAttribute(`data-focused`,!1);let r=n.clearFocused;typeof r==`function`&&r.call(n)}},d=e=>{for(let[t,n]of r)e&&t===e||n.model.nativeMode?.value&&(n.model.nativeMode.value=!1)},f=(t,r)=>{if(o===r&&!t.minimized.value){let t=Z(e,r);if(t&&t===e.lastElementChild)return}n.value+=1,t.z.value=n.value,t.minimized.value=!1,t.visible.value=!0,o=r,t.nativeMode?.value&&d(r);let i=Z(e,r);if(i){let n=Y(e),r=(t.z.value??10)+n;u(),i.style.zIndex=String(r),i.toggleAttribute(`data-focused`,!0);let a=i.bringToFront;typeof a==`function`&&a.call(i,r),i.parentElement===e&&i!==e.lastElementChild&&e.appendChild(i)}c()},p={showMessage:e=>{console.log(`[environment] ${typeof e==`string`?e:String(e??``)}`)}},m=t.overlayMountHost?Ie(t.overlayMountHost):null;p.resolveOverlayMountPoint=e=>{if(m)return m;if(t.environmentShellHost){let e=P(t.environmentShellHost);if(e)return e}return M(e??null)};let h=e=>{let n=rt(K(e)||String(e||``).trim().toLowerCase());return t.viewLoaders?.[n]||at(n)},g=()=>{let i=t.readerWindow;if(!i?.content)return;let a=q,s=r.get(a);if(s&&Z(e,a)){f(s.model,a);return}if(s&&!Z(e,a)){r.delete(a);try{s.disposeFrame()}catch{}}let l=i.seed||{},u=Be(i.title||Q(a,t.viewTitles),{x:l.x??96,y:l.y??96,w:l.w??420,h:l.h??340,z:l.z??n.value+1});n.value=u.z.value;let d=()=>{};d=Qe(e,u,i.content,()=>f(u,a),{managedViewKey:a,onChromeChange:c,onClose:()=>{let e=r.get(a);if(e){r.delete(a),o===a&&(o=null);try{e.disposeFrame()}catch{}c()}}}),r.set(a,{key:a,model:u,disposeFrame:d}),f(u,a)},_=(e,t)=>{if(a)return;let n=K(String(e||``).trim());if(n=rt(n),n&&n!==`home`&&n!==`airpad`){try{let e=document.documentElement.dataset.cwspNativeShell===`capacitor`||!!globalThis.Capacitor?.isNativePlatform?.();if(document.documentElement.dataset.cwspSku===`launcher`&&e){oe(n).then(e=>{e||v(n,t)});return}}catch{}v(n,t)}},v=(i,s)=>{if(a)return;let l={...s?.params||{}},u=ot(s);u&&(l.url=u,l.href=u);let m=i===`browser`?String(l.windowKey||``).trim()||tt(u):i;if(He(i)&&t.readerWindow?.content){g();return}let _=new Set((t.startNativeViewIds||[]).map(e=>K(String(e||``)))).has(i)||String(s?.native||``)===`1`||String(l.native||``)===`1`,v=r.get(m);if(v&&Z(e,m)){if(f(v.model,m),_&&v.model.nativeMode&&(v.model.nativeMode.value=!0,v.model.minimized.value=!1,v.model.visible.value=!0,d(m)),He(i)){let e=String(l.src||l.source||l.path||``).trim(),t=String(l.filename||l.name||``).trim(),n=String(l.content||``);if(e||n.trim())try{globalThis.dispatchEvent(new CustomEvent(`cwsp:document-open`,{detail:{src:e,filename:t,content:n}}))}catch{}}if(i===`browser`&&u)try{let t=Z(e,m),n=t?.querySelector?.(`iframe.wf-browser__frame`),r=t?.querySelector?.(`input.wf-browser__url`);if(n&&n.src!==u&&(n.src=u),r&&(r.value=u),u)try{v.model.title=nt(u)}catch{}}catch{}return}if(v&&!Z(e,m)){v.disposeView?.(),r.delete(m);try{v.disposeFrame()}catch{}}let y=h(i),b=document.createElement(`div`);b.className=`wf-view-host env-ui-window__view-host`,b.setAttribute(`part`,`view-host`);{let e=document.createElement(`p`);e.className=`wf-view-placeholder__hint`,e.style.cssText=`margin:1rem;font:400 .9rem/1.4 system-ui,sans-serif;opacity:.8`,e.textContent=`Loading ${Q(i,t.viewTitles)}…`,b.append(e)}let x=r.size*24,S=Be(i===`browser`&&u?nt(u):Q(i,t.viewTitles),{x:72+x,y:72+x,w:i===`browser`?720:640,h:i===`browser`?520:480,z:n.value+1});n.value=S.z.value;let C=()=>{};C=Qe(e,S,b,()=>f(S,m),{managedViewKey:m,startNative:_,onChromeChange:c,onClose:()=>{let e=r.get(m);if(e){r.delete(m),o===m&&(o=null);try{e.disposeView?.()}catch{}try{e.disposeFrame()}catch{}c()}}}),_&&(S.nativeMode.value=!0,d(m));let w={key:m,model:S,disposeFrame:C,disposeView:void 0};r.set(m,w),f(S,m);let T={...s||{},shellContext:p};(i===`browser`&&u||u&&!(T.params&&(T.params.url||T.params.href)))&&(T.params={...T.params||{},url:u,href:u}),y?Ye(y,b,T).then(e=>{if(a){e();return}let t=r.get(m);t&&(t.disposeView=e),(_||S.nativeMode?.value)&&(S.nativeMode.value=!0,S.minimized.value=!1,S.visible.value=!0,d(m),f(S,m))},e=>{console.error(`[workspace-window-layer] mountViewModule failed for view "${i}"`,e),b.replaceChildren(st(i,t.viewTitles))}):b.replaceChildren(st(i,t.viewTitles))};return p.navigate=(e,t)=>{_(String(e),t)},p.openView=(e,t)=>{_(String(e),t)},{shellContext:p,dispose:()=>{if(!a){a=!0,s&&=(cancelAnimationFrame(s),0);for(let e of r.values())e.disposeView?.(),e.disposeFrame();r.clear(),o=null,c()}},focusWindow:t=>{let n=K(String(t||``)),i=r.get(n);return!i||!Z(e,n)?!1:(f(i.model,n),!0)},minimizeWindow:t=>{let n=K(String(t||``)),i=r.get(n);return!i||!Z(e,n)?!1:(i.model.nativeMode?.value&&(i.model.nativeMode.value=!1),i.model.desktopMaximized?.value&&(i.model.desktopMaximized.value=!1),i.model.visible.value=!0,i.model.minimized.value=!0,o===n&&(o=null,u()),c(),!0)},minimizeAllWindows:()=>{if(!a){d(null),o=null,u();for(let t of r.values())Z(e,t.key)&&(t.model.desktopMaximized?.value&&(t.model.desktopMaximized.value=!1),t.model.visible.value=!0,t.model.minimized.value=!0);c()}},closeWindow:e=>{let t=K(String(e||``)),n=r.get(t);if(!n)return!1;r.delete(t),o===t&&(o=null);try{n.disposeView?.()}catch{}try{n.disposeFrame()}catch{}return c(),!0},blurWindows:()=>{d(null),o=null,u(),c()},closeAllWindows:()=>{if(!a){d(null);for(let e of[...r.values()]){try{e.disposeView?.()}catch{}try{e.disposeFrame()}catch{}}r.clear(),o=null,c()}},enterNative:t=>{let n=K(String(t||``)),i=r.get(n);return!i||!Z(e,n)?!1:(d(n),i.model.nativeMode.value=!0,i.model.minimized.value=!1,i.model.visible.value=!0,f(i.model,n),!0)},exitNative:e=>{if(e){let t=K(String(e||``)),n=r.get(t);n?.model.nativeMode&&(n.model.nativeMode.value=!1),c()}else d(null),c()},listWindowTasks:l,getFocusedKey:()=>o}}var lt,ut;function dt(){return(dt=e((()=>{r(),k(),Ve(),We(),Re(),et(),fe(),C(),lt={home:`house`,viewer:`article`,markdown:`article`,browser:`globe`,web:`globe`,explorer:`books`,settings:`gear-six`,apps:`squares-four`,workcenter:`briefcase`,history:`clock-counter-clockwise`,editor:`pencil-simple-line`,network:`wifi-high`,task:`list-checks`,event:`calendar`,bonus:`gift`,person:`address-book`},ut={home:`Home`,viewer:`Markdown`,browser:`Browser`,web:`Browser`,explorer:`Explorer`,settings:`Settings`,apps:`Apps`,workcenter:`Work Center`,history:`History`,editor:`Editor`,network:`Network`,task:`Plan`,event:`Events`,bonus:`Bonuses`,person:`Contacts`}})))()}function ft(e,t=mt){try{localStorage.getItem(t)||localStorage.setItem(t,e)}catch{}}function pt(e,t){d();let n=R(),r=se();r&&we();let i,a;if(r)i=document.createElement(`ui-statusbar`),i.className=`env-ui-statusbar`,i.hidden=!0,a=()=>{i.remove()};else{let e=he(t.shell,t.introHtml,n);i=e.element,a=e.dispose}let o=document.createElement(`div`);o.className=`env-shell-chrome wf-chrome-no-select`;let s;if(t.taskbar){try{let e=ce();e&&L(e)}catch{}s=ue({...t.taskbar,device:n}),o.append(s.element,i)}else o.append(i);let c=(e.classList?.contains(`env-shell-root`)?e:null)||e.closest?.(`.env-shell-root`)||e.closest?.(`env-shell-container`)||e;ge(c),globalThis.__ENV_OVERLAY_MOUNT__=Ie,Ie(c),_e();let l=typeof matchMedia==`function`?matchMedia(`(min-width: 641px) and (not ((pointer: coarse) or (hover: none)))`):null,u=typeof matchMedia==`function`?[`(display-mode: standalone)`,`(display-mode: fullscreen)`,`(display-mode: minimal-ui)`,`(display-mode: browser)`,`(display-mode: window-controls-overlay)`].map(e=>matchMedia(e)):[],f=()=>{let e=!l||l.matches,t=re(),n=z(),r=ve({desktop:e,standalone:n,displayMode:t});o.toggleAttribute(`data-desktop`,e),o.toggleAttribute(`data-standalone`,n),o.toggleAttribute(`data-status-overlay`,r),o.dataset.chromeLayout=e?`desktop`:`mobile`,o.dataset.displayMode=t,c.toggleAttribute(`data-standalone`,n),c.toggleAttribute(`data-status-overlay`,r),c.dataset.displayMode=t,c.style.setProperty(`--env-status-inset-top`,r?`max(2rem, env(safe-area-inset-top, 0px))`:`0px`),document.documentElement.toggleAttribute(`data-env-status-overlay`,r),document.documentElement.toggleAttribute(`data-env-standalone`,n);try{c.dispatchEvent(new CustomEvent(`env-chrome-surface`,{bubbles:!0,detail:{statusOverlay:r,standalone:n,displayMode:t,desktop:e}}))}catch{}};f(),l?.addEventListener?.(`change`,f);for(let e of u)e.addEventListener?.(`change`,f);document.addEventListener(`fullscreenchange`,f),document.addEventListener(`webkitfullscreenchange`,f);let p=r?()=>{}:de(c);return je(e)&&(o.slot=A.overlay),e.appendChild(o),{root:o,device:n,statusBar:i,taskbar:s,disposeDevice:()=>{l?.removeEventListener?.(`change`,f);for(let e of u)e.removeEventListener?.(`change`,f);document.removeEventListener(`fullscreenchange`,f),document.removeEventListener(`webkitfullscreenchange`,f),p(),a(),n.dispose(),ge(null)}}}var mt;function ht(){return(ht=e((()=>{le(),Ee(),ie(),me(),Fe(),Re(),k(),F(),I(),ae(),m(),ze(),dt(),et(),f(),mt=`rs-wallpaper-image`})))()}function gt(e){vt().set(e)}var _t,vt;function yt(){return(yt=e((()=>{_t=`__CWSP_LAUNCHER_HOME_HOOKS_V1__`,vt=()=>{let e=globalThis;return{get:()=>_t in e?e[_t]:null,set:t=>{e[_t]=t}}}})))()}var bt;function xt(){return(xt=e((()=>{bt=`*,
*::before,
*::after {
    box-sizing: border-box;
}

@function --u2-color-mod(--base-color <color>, --index <number> : 550) returns <color> {
    --i: clamp(0, var(--index), 1000);
    --pivot: 550;
    --white-distance: clamp(0, calc((var(--pivot) - var(--i)) / var(--pivot)), 1);
    --black-distance: clamp(0, calc((var(--i) - var(--pivot)) / (1000 - var(--pivot))), 1);
    --to-white: pow(var(--white-distance), 1.15);
    --to-black: pow(var(--black-distance), 1.08);
    --center-left: clamp(0, calc(var(--i) / var(--pivot)), 1);
    --center-right: clamp(0, calc((1000 - var(--i)) / (1000 - var(--pivot))), 1);
    --chroma-shape: sqrt(min(var(--center-left), var(--center-right)));
    --chroma-scale: calc(0.08 + 0.92 * var(--chroma-shape));
    result: oklch(
        from var(--base-color)
        calc(l + (0.985 - l) * var(--to-white) + (0.16 - l) * var(--to-black))
        calc(c * var(--chroma-scale))
        h
    );
}

/* --- Material-inspired tokens via --u2-color-mod (names kept; dark baseline) --- */
.wf-demo-root {
    isolation: isolate;
    min-block-size: 100dvb;
    /* WHY: Prefer wallpaper/JS --color-primary; purple only as cold-start fallback. */
    --wf-md-primary: var(--color-primary, #5a7fff);
    --base-color: var(--color-primary, var(--wf-md-primary));
    --wf-md-on-primary: --u2-color-mod(var(--wf-md-primary), 920);
    --wf-md-surface: --u2-color-mod(var(--wf-md-primary), 940);
    --wf-md-surf-container-low: --u2-color-mod(var(--wf-md-primary), 900);
    --wf-md-surf-container: --u2-color-mod(var(--wf-md-primary), 860);
    --wf-md-surf-container-high: --u2-color-mod(var(--wf-md-primary), 820);
    --wf-md-outline-variant: color-mix(in oklab, --u2-color-mod(var(--wf-md-primary), 100) 12%, transparent);
    --wf-md-on-surface: --u2-color-mod(var(--wf-md-primary), 100);
    --wf-md-on-surface-variant: --u2-color-mod(var(--wf-md-primary), 280);
    --wf-md-error: #ef4444;
}

/*
 * WHY: CRX / env-shell host also has \`.wf-demo-root\` for tokens.
 * The demo desk scrim is unlayered and would paint over \`ui-canvas\` wallpaper
 * (root.scss kill lives in \`@layer layout\` and loses). Keep fill on bare demo only.
 */
.wf-demo-root:not(.env-shell-root) {
    background: radial-gradient(
        1200px 700px at 12% -8%,
        color-mix(in oklch, var(--wf-md-primary) 18%, --u2-color-mod(var(--wf-md-primary), 940)),
        --u2-color-mod(var(--wf-md-primary), 960)
    );
    overflow: clip;
}

.env-shell-root.wf-demo-root {
    background: transparent;
    overflow: visible;
}

/* Chrome: no accidental text selection during drag — content opt-in selectable */
.wf-chrome-no-select {
    user-select: none;
    -webkit-user-select: none;
}

.wf-content-select {
    user-select: text;
    -webkit-user-select: text;
}

.wf-frame {
    /* Subtle outer radius — was 1.75rem (~28px). */
    --wf-shape-xl: 0.375rem;

    position: fixed;
    display: flex;
    flex-direction: column;
    border-radius: var(--wf-shape-xl);
    border: 1px solid var(--wf-md-outline-variant);
    overflow: clip;
    color: var(--wf-md-on-surface);
    background: var(--wf-md-surf-container-low);
    /* Elevation 3 */
    box-shadow:
        0 2px 1px rgb(0 0 0 / 22%),
        0 4px 3px rgb(0 0 0 / 16%),
        0 8px 10px rgb(0 0 0 / 12%),
        0 24px 32px rgb(0 0 0 / 32%);
}

.wf-frame.wf-hidden {
    display: none !important;
}

.wf-frame.wf-minimized .wf-frame-body {
    display: none !important;
}

.wf-frame.wf-minimized {
    block-size: auto !important;
    box-shadow:
        0 1px 2px rgb(0 0 0 / 22%),
        0 2px 4px rgb(0 0 0 / 14%);
}

.wf-titlebar {
    flex: none;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    gap: 0.25rem;
    padding-inline: 0.5rem 0.25rem;
    padding-block: 0.125rem;
    /* WHY: Body uses \`transform: translateZ(0)\` + scrollers; without z-index, painted body can sit above chrome and swallow hits. */
    position: relative;
    z-index: 3;
    pointer-events: auto;
    background: linear-gradient(
        165deg,
        color-mix(in oklch, var(--wf-md-surf-container-high) 88%, transparent),
        var(--wf-md-surf-container)
    );
    border-block-end: 1px solid var(--wf-md-outline-variant);
}

.wf-titlebar-drag {
    flex: 1;
    min-inline-size: 0;
    min-block-size: 2.5rem;
    display: flex;
    align-items: center;
    padding-inline-start: 0.35rem;
    cursor: grab;
    touch-action: none;
}

.wf-titlebar-drag:active {
    cursor: grabbing;
}

.wf-titlebar-actions {
    flex: none;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.125rem;
}

.wf-title {
    font: 550 0.875rem / 1.2 "Google Sans Flex", ui-sans-serif, system-ui, sans-serif;
    letter-spacing: 0.015em;
    color: var(--wf-md-on-surface);
    opacity: 0.96;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.wf-chrome-btn {
    inline-size: 2.25rem;
    block-size: 2.25rem;
    flex: none;
    display: grid;
    place-items: center;
    padding: 0;
    margin: 0;
    border: none;
    border-radius: 0.5rem;
    background: transparent;
    color: var(--wf-md-on-surface-variant);
    cursor: pointer;
    outline: none;
    transition:
        background 0.14s ease,
        color 0.14s ease;
}

.wf-chrome-btn:hover {
    background: color-mix(in oklch, var(--wf-md-on-surface) 10%, transparent);
    color: var(--wf-md-on-surface);
}

.wf-chrome-btn:focus-visible {
    box-shadow: 0 0 0 2px color-mix(in oklch, var(--wf-md-primary) 56%, transparent);
}

.wf-chrome-btn_close:hover {
    background: color-mix(in oklch, var(--wf-md-error) 22%, transparent);
    color: var(--wf-md-on-surface);
}

.wf-frame-body {
    flex: 1;
    min-block-size: 0;
    min-inline-size: 0;
    overflow: hidden;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 0;
    /* WHY: Establishes a containing block so AirPad \`position: fixed\` toolbars clip to this frame, not the browser viewport. */
    transform: translateZ(0);
    background: var(--wf-md-surface);
    border-end-start-radius: max(0px, calc(var(--wf-shape-xl) - 1px));
    border-end-end-radius: max(0px, calc(var(--wf-shape-xl) - 1px));
}

/* Slot for routed \`modules/views/*\` roots */
.wf-frame-slot.wf-mounted-view,
.wf-frame-slot > .wf-mounted-view {
    flex: 1;
    min-block-size: 0;
    overflow: auto;
}

.wf-mobile-max.wf-mobile {
    border-radius: 0;
}

.wf-mobile-max.wf-mobile .wf-frame-body {
    border-radius: 0;
}

.wf-resize {
    position: absolute;
    inset-inline-end: 4px;
    inset-block-end: 4px;
    /* WHY: Larger hit target than the visible glyph — small grips feel “broken” on HiDPI / trackpads. */
    inline-size: 22px;
    block-size: 22px;
    cursor: se-resize;
    /* WHY: \`.wf-frame-body\` uses \`transform\` + fills the flex column; without z-index the body layer often wins hit-testing in the corner. */
    z-index: 4;
    pointer-events: auto;
    background:
        linear-gradient(135deg, transparent 53%, color-mix(in oklch, var(--wf-md-on-surface) 52%, transparent) 53%) 100% 100% /
        11px 11px no-repeat;
    touch-action: none;
}

.wf-explorer {
    flex: 1;
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-inline: 2px;
}

.wf-exp-row {
    appearance: none;
    border-radius: 0.75rem;
    border: 1px solid transparent;
    background: color-mix(in oklch, var(--wf-md-on-surface) 8%, transparent);
    color: inherit;
    font: inherit;
    padding: 8px;
    cursor: pointer;
    text-align: start;
}

.wf-exp-row:hover {
    border-color: var(--wf-md-outline-variant);
}

.wf-exp-row_sel {
    outline: 1px solid color-mix(in oklch, var(--wf-md-primary) 55%, transparent);
}

.wf-viewer {
    flex: 1;
    min-block-size: 0;
}

.wf-md-body {
    block-size: 100%;
    overflow: auto;
    padding: 12px;
    margin: 0;
    font-family:
        "Google Sans Flex",
        ui-sans-serif,
        system-ui,
        sans-serif;
    font-size: 13px;
    line-height: 1.52;
}

.wf-md h1,
.wf-md h2,
.wf-md h3 {
    margin: 0 0 0.5rem;
}

.wf-md h1 {
    font-size: 1.25rem;
}

.wf-md p {
    margin: 0.35rem 0;
}

.wf-md pre {
    background: color-mix(in oklch, var(--wf-md-on-surface) 8%, transparent);
    border-radius: 0.75rem;
    padding: 0.75rem;
    overflow: auto;
}

.wf-md code {
    font-family:
        ui-monospace,
        "Google Sans Mono",
        monospace;
}

.wf-md ul {
    margin: 0.25rem;
    padding-inline-start: 1.35rem;
}

.wf-md-err {
    color: color-mix(in oklch, var(--wf-md-error) 85%, transparent);
}

.wf-hud {
    position: fixed;
    inset-block-end: 4px;
    inset-inline-start: 4px;
    max-inline-size: min(920px, 96vw);
    margin: 0;
    padding: 6px 10px;
    font: 12px ui-sans-serif, system-ui, sans-serif;
    color: var(--wf-md-on-surface-variant);
    opacity: 0.88;
}

.wf-hud p {
    margin: 0.15rem;
}

/*
 * WHY: On screen \`.wf-frame\` is \`position: fixed\` with pixel bounds; markdown/viewer print CSS uses
 * \`position: static\` + \`overflow: visible\` on inner hosts so document flow escapes the fixed box
 * and can paint over hidden shell/workspace layers. For print, reset the frame to normal flow so
 * content stays one continuous page stack inside the sheet margins.
 */
@media print {
    .wf-demo-root {
        overflow: visible !important;
        min-block-size: 0 !important;
        background: #fff !important;
    }

    .wf-frame {
        position: static !important;
        inset: auto !important;
        left: auto !important;
        top: auto !important;
        right: auto !important;
        bottom: auto !important;
        inline-size: 100% !important;
        max-inline-size: 100% !important;
        block-size: auto !important;
        min-block-size: 0 !important;
        max-block-size: none !important;
        border: none !important;
        box-shadow: none !important;
        border-radius: 0 !important;
        overflow: visible !important;
        break-inside: avoid;
        z-index: auto !important;
        color: #000 !important;
        background: transparent !important;
    }

    .wf-titlebar,
    .wf-resize {
        display: none !important;
    }

    .wf-frame-body {
        transform: none !important;
        overflow: visible !important;
        flex: none !important;
        flex-basis: auto !important;
        min-block-size: 0 !important;
        block-size: auto !important;
        max-block-size: none !important;
        background: transparent !important;
        border-radius: 0 !important;
    }

    .wf-hud {
        display: none !important;
    }
}
`})))()}var St;function Ct(){return(Ct=e((()=>{St=`/* environment-shell — default layout + chrome for wallpaper / home / window-frame hosts.
   Import in app entry: \`import "environment-shell/scss/main.scss"\` (or relative path). */
/*
 * Filename: root.scss
 * FullPath: modules/shells/environment-shell/src/scss/root.scss
 * Change date and time: 09.00.00_02.08.2026
 * Reason for changes: Follow html color-scheme / --color-* SoT; drop prefers-color-scheme palette fork.
 */
/* WHY: Layer wallpaper under workspace; wf-demo scrim must not paint over canvas. */
/*
 * WHY: Unlayered — \`.wf-demo-root\` scrim in wf-demo.css is unlayered.
 * A layered kill here used to lose, so the Material radial fill covered wallpaper.
 */
.env-shell-root.wf-demo-root {
  background: transparent;
  overflow: visible;
}

/* WHY: marketing \`.view-home\` fill is in \`@layer components\`; unlayered here keeps wallpaper visible. */
.view-home.env-home-workspace,
.view-home.view-home--grid {
  background: transparent !important;
}

@layer layout {
  .env-shell-root {
    /*
     * INVARIANT: Inherit used color-scheme from Theme.ts / Quick Settings on <html>
     * so light-dark() tokens (veela) and surfaces flip with data-theme — not OS media alone.
     */
    color-scheme: inherit;
    /* WHY: TaskBar.scss (fl.ui) cannot @use env-shell Sass vars across package realpath. */
    --env-z-shell-chrome: 2147483000;
    --env-z-shell-overlays: 2147483600;
    /*
     * Top status overlay / window title spacer (mobile browser + fullscreen; 0 in standalone).
     * JS (\`mountEnvironmentChrome\`) may override when overlay is off.
     */
    --env-status-inset-top: 0px;
    /*
     * NOTE: \`--env-status-fg\` / \`--env-launcher-fg*\` color defaults are owned by veela
     * \`core/_tokens.scss\`. \`--env-launcher-fg*\` aliases \`--wallpaper-contrast-color\`
     * (WallpaperTheme + statusbar luma). Do not fork hex here.
     */
    /*
     * Bridge only — values come from veela \`_tokens.scss\` (-theme-unified).
     * No hex / mod fallbacks: @property + tokens load before shell chrome.
     */
    --base-color-neutralized: color-mix(in oklab, var(--base-color) 60%, gray);
    --wf-md-seed: var(--base-color);
    --wf-md-primary: var(--color-primary);
    --wf-md-surface: var(--color-surface);
    --wf-md-surf-container-low: var(--color-surface-container-low);
    --wf-md-surf-container: var(--color-surface-container);
    --wf-md-surf-container-high: var(--color-surface-container-high);
    --wf-md-outline-variant: var(--color-outline-variant);
    --wf-md-on-surface: var(--color-on-surface);
    --wf-md-on-surface-variant: var(--color-on-surface-variant);
    --on-surface-color: var(--color-on-surface);
    --on-surface-variant: var(--color-on-surface-variant);
    position: relative;
    isolation: isolate;
    min-block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    max-block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    max-inline-size: min(var(--lv-width, 100lvi), var(--screen-fit-inline, 100lvi));
    /* Sync with shadow \`:host\`: do not clip \`position:fixed\` descendants (overlay slot context menus). */
    overflow: visible;
    /* Added to \`mountWindowFrame\` z-index so \`.wf-frame\` stacks above the home layer. */
    --env-window-z-boost: 400;
    /*
     * WHY: Home / App Menu still clear the floating Home FAB with this reserve.
     * Open mobile windows do not — they go full-bleed and the FAB overlays.
     */
    --env-mobile-dock-reserve: 3rem;
    --env-shell-chrome-stack-reserve: var(--env-mobile-dock-reserve);
  }
  @media (min-width: 641px) {
    .env-shell-root {
      --env-shell-chrome-stack-reserve: 2.5rem;
      --env-mobile-dock-reserve: 0px;
    }
  }
  .env-shell-root {
    /* Overlay mode: top inset for home launcher under transparent statusband. */
  }
  .env-shell-root[data-status-overlay] {
    --env-status-inset-top: max(2rem, env(safe-area-inset-top, 0px));
    /* Overlay status sits on the photo — wallpaper ink, not app theme / OS scheme. */
    --env-status-fg: var(--wallpaper-contrast-color);
    --env-status-fg-muted: color-mix(in oklab, var(--wallpaper-contrast-color) 78%, transparent);
  }
  .env-shell-root[data-standalone] {
    --env-status-inset-top: 0px;
  }
  @media screen and (pointer: fine) and ((min-width: 768px) or (hover: hover)) {
    .env-shell-root {
      --env-status-inset-top: max(3rem, env(safe-area-inset-top, 0px));
    }
  }
  .env-shell-wallpaper {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    /* INVARIANT: desktop photo stays on the pre-IME layout box, not the IME visual viewport. */
    inline-size: min(var(--lv-width, 100lvi), var(--screen-fit-inline, 100lvi));
    block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    max-inline-size: min(var(--lv-width, 100lvi), var(--screen-fit-inline, 100lvi));
    max-block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    max-inline-size: none;
    max-block-size: none;
  }
  /* Fullscreen / overlay: wallpaper stays edge-to-edge under chrome + windows. */
  .env-shell-root[data-status-overlay] .env-shell-wallpaper,
  .env-shell-root:fullscreen .env-shell-wallpaper,
  .env-shell-root:-webkit-full-screen .env-shell-wallpaper {
    inset: 0;
  }
  /*
   * WHY: Speed-dial / explorer context menus mount here; must beat \`.env-shell-chrome\`
   * (taskbar + mobile Home nav) which uses \`$z-shell-chrome\`.
   */
  .env-shell-overlays,
  [data-env-shell-overlays] {
    position: absolute;
    inset: 0;
    z-index: 2147483600;
    pointer-events: none;
    box-sizing: border-box;
    background-color: transparent !important;
  }
  .env-shell-workspace {
    position: relative;
    z-index: 1;
    min-block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    max-block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    inline-size: 100%;
    max-inline-size: min(var(--lv-width, 100lvi), var(--screen-fit-inline, 100lvi));
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    background-color: transparent !important;
  }
  html[data-vk-open] .env-shell-wallpaper {
    inset-block-start: 0;
    inset-inline-start: 0;
    block-size: min(var(--lv-height, 100lvb), var(--screen-fit-block, 100lvb));
    inline-size: min(var(--lv-width, 100lvi), var(--screen-fit-inline, 100lvi));
    transform: none;
  }
}
/*
 * WHY: Env views live in light DOM under ui-window — force view tokens from concrete
 * html[data-theme] surfaces so Markdown/Settings never keep OS-dark light-dark() sides.
 */
@layer overrides {
  html[data-theme=light] .env-shell-root,
  html[data-theme=light] .env-shell-root ui-window,
  html[data-theme=light] .env-shell-root .view-viewer,
  html[data-theme=light] .env-shell-root .view-settings {
    color-scheme: light only;
  }
  html[data-theme=light] .env-shell-root .view-viewer {
    --view-bg: var(--color-container-high);
    --view-fg: var(--color-on-surface);
    --view-code-bg: var(--color-surface-container-low);
    background-color: var(--view-bg);
    color: var(--view-fg);
    color: --u2-contrast-color(var(--view-bg));
  }
  html[data-theme=light] {
    /* App Menu tiles sit on chrome — keep theme ink. Speed-dial glyphs use wallpaper contrast below. */
  }
  html[data-theme=light] .env-shell-root .env-shell-app-menu__tile-icon .ui-ws-item-icon-mask,
  html[data-theme=light] .env-shell-root .env-shell-app-menu__drag-ghost-icon .ui-ws-item-icon-mask {
    color-scheme: light only;
    --icon-color: --u2-color-mod(var(--base-color, var(--color-primary, #5a9ec8)), 900);
    color: var(--icon-color);
  }
  html[data-theme=dark] .env-shell-root,
  html[data-theme=dark] .env-shell-root ui-window,
  html[data-theme=dark] .env-shell-root .view-viewer,
  html[data-theme=dark] .env-shell-root .view-settings {
    color-scheme: dark only;
  }
  html[data-theme=dark] .env-shell-root .view-viewer {
    --view-bg: var(--color-surface);
    --view-fg: var(--color-on-surface);
    --view-code-bg: var(--color-surface-container);
    background-color: var(--view-bg);
    color: var(--view-fg);
    color: --u2-contrast-color(var(--view-bg));
  }
  html[data-theme=dark] .env-shell-root .env-shell-app-menu__tile-icon .ui-ws-item-icon-mask,
  html[data-theme=dark] .env-shell-root .env-shell-app-menu__drag-ghost-icon .ui-ws-item-icon-mask {
    color-scheme: dark only;
    --icon-color: --u2-color-mod(var(--base-color, var(--color-primary, #5a9ec8)), 100);
    color: var(--icon-color);
  }
}
/* WHY: View roots fill the frame body edge-to-edge; inner spacing lives in each view (e.g. settings). */
.wf-view-host,
.wf-view-placeholder {
  box-sizing: border-box;
  min-block-size: 0;
  min-inline-size: 0;
  flex: 1 1 0%;
  margin: 0;
  padding: 0;
  /* WHY: Outer clip; inner views (AirPad, explorer) own scroll regions — avoids nested “whole window” scroll. */
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-self: stretch;
}

.wf-view-host > .wf-mounted-view {
  flex: 1 1 0%;
  min-block-size: 0;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  align-self: stretch;
}

.wf-view-placeholder__title {
  font: 600 1rem/1.3 system-ui, sans-serif;
  margin: 0 0 0.5rem;
}

.wf-view-placeholder__hint {
  margin: 0;
  opacity: 0.75;
  font: 400 0.875rem/1.4 system-ui, sans-serif;
}

/* WHY: Window frames participate in the same workspace stack as home; border tweak only (z comes from model + \`--env-window-z-boost\`). */
.env-shell-workspace .wf-frame,
.env-shell-workspace ui-window.env-ui-window {
  border-color: color-mix(in oklch, var(--wf-md-outline-variant, oklch(100% 0.02 280deg / 0.12)) 130%, transparent);
}

/* WHY: ui-window content slot must fill chrome body for mounted CWSP views. */
.env-shell-workspace ui-window.env-ui-window {
  --env-window-z-boost: var(--env-window-z-boost, 0);
  /* WHY: stay above home launcher hit-testing; chrome/title drag needs auto. */
  pointer-events: auto;
}

/* DWM maximize: fill workspace with inset (inline geometry also set in mount-ui-window). */
.env-shell-workspace ui-window.env-ui-window[data-desk-max],
.env-shell-workspace ui-window.env-ui-window[maximized]:not([data-mobile-max]) {
  box-sizing: border-box;
}

.env-shell-workspace .env-ui-window__body,
.env-shell-workspace .env-ui-window__view-host,
.env-shell-workspace .wf-mounted-view {
  box-sizing: border-box;
  inline-size: 100%;
  block-size: 100%;
  min-block-size: 0;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin: 0;
  padding: 0;
  /*
   * WHY: ui-window host can carry inline \`pointer-events: none\` (setVisible) or inherit it
   * from a constructed sheet; the view-host chain must stay hit-targetable so settings tabs,
   * explorer rows, etc. remain clickable when embedded.
   */
  pointer-events: auto;
}

/* Home launcher fills workspace under floating windows. */
.env-shell-home-mount,
.env-shell-workspace .view-home,
.env-shell-workspace .env-home-workspace,
.env-shell-workspace .speed-dial-root {
  flex: 1 1 auto;
  min-block-size: 0;
  min-inline-size: 0;
  inline-size: 100%;
  block-size: 100%;
}

/*
 * WHY: \`.wf-frame-body\` / ui-window content may composite above the title row and swallow
 * pointer events (settings drag + chrome clicks). Keep chrome above the body.
 */
.env-shell-workspace .wf-frame .wf-titlebar,
.env-shell-workspace ui-window.env-ui-window::part(title-handler) {
  position: relative;
  z-index: 50;
  pointer-events: auto;
}

.env-shell-workspace .wf-frame .wf-frame-body,
.env-shell-workspace ui-window.env-ui-window::part(content-handler) {
  position: relative;
  z-index: 0;
  /* Mirror Windows2: trap fixed/absolute slotted paint inside the body. */
  transform: translateZ(0);
  contain: paint;
}

.env-shell-workspace .wf-frame .wf-resize,
.env-shell-workspace ui-window.env-ui-window::part(resizer) {
  z-index: 4;
  pointer-events: auto;
}

/* Print unwrap for DWM + focused markdown lives in \`print.scss\`. */
/*
 * FIND:print
 * WHY: Environment DWM clips markdown; Chrome print + \`display: contents\` on
 * custom hosts (env-shell-container / ui-window) yields blank pages.
 * INVARIANT: Keep real boxes; print the viewer window only (stamp / focus / max).
 */
@media print {
  :is(html, body):has(.env-shell-root),
  :is(html, body):has(env-shell-container),
  :is(html, body):has([data-shell=environment]),
  :is(html, body):has(cw-shell-environment) {
    position: static !important;
    inset: auto !important;
    overflow: visible !important;
    contain: none !important;
    container-type: normal !important;
    content-visibility: visible !important;
    display: block !important;
    inline-size: 100% !important;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    background: #fff !important;
    color: #000 !important;
  }
  /*
   * WHY: CRX/u2re.space \`index.html\` sets \`#app { display: contents }\` for minimal-shell.
   * That flatten + slotted CEs prints empty in Chromium. Environment keeps a box.
   */
  :is(html, body):has(.env-shell-root) #app,
  :is(html, body):has(env-shell-container) #app,
  :is(html, body):has([data-shell=environment]) #app,
  :is(html, body):has(cw-shell-environment) #app,
  #app:has(.env-shell-root),
  #app:has(env-shell-container),
  #app:has(ui-window.env-ui-window),
  html[data-print-markdown] #app,
  :is(html, body):has(.env-shell-root) [data-app-layer-root],
  :is(html, body):has(env-shell-container) [data-app-layer-root],
  :is(html, body):has([data-shell=environment]) [data-app-layer-root],
  :is(html, body):has(cw-shell-environment) [data-app-layer-root],
  :is(html, body):has(.env-shell-root) [data-app-layer=shell],
  :is(html, body):has(env-shell-container) [data-app-layer=shell],
  cw-shell-environment,
  env-shell-container,
  .env-shell-root {
    display: block !important;
    position: static !important;
    inset: auto !important;
    overflow: visible !important;
    contain: none !important;
    container-type: normal !important;
    content-visibility: visible !important;
    inline-size: 100% !important;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    height: auto !important;
    max-height: none !important;
    isolation: auto !important;
  }
  .env-shell-chrome,
  .env-shell-wallpaper,
  .env-shell-overlays,
  [data-env-shell-overlays],
  .env-shell-app-menu,
  cw-app-dock,
  cw-status-bar,
  [data-window-dock],
  [data-window-status],
  [data-app-layer=canvas],
  [data-app-layer=orient],
  [data-app-layer=overlay]:not(:has(ui-window.env-ui-window, .wf-frame)) {
    display: none !important;
  }
  .env-shell-home-mount,
  .env-shell-workspace .view-home,
  .env-shell-workspace .env-home-workspace,
  .env-shell-workspace .speed-dial-root {
    display: none !important;
  }
  /* Hide other apps; never drop the markdown frame (stamp may miss across shadows). */
  .env-shell-workspace ui-window.env-ui-window:not([data-print-window]):not([data-ui-window-view=viewer]):not([data-ui-window-view=markdown]),
  .env-shell-workspace .wf-frame:not([data-print-window]):not([data-ui-window-view=viewer]):not([data-wf-managed-view=viewer]) {
    display: none !important;
  }
  .env-shell-workspace ui-window.env-ui-window[minimized],
  .env-shell-workspace .wf-frame[minimized] {
    display: none !important;
  }
  .env-shell-workspace {
    display: block !important;
    position: static !important;
    overflow: visible !important;
    contain: none !important;
    container-type: normal !important;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    height: auto !important;
    inline-size: 100% !important;
  }
  .env-shell-workspace ui-window.env-ui-window[data-print-window],
  .env-shell-workspace ui-window.env-ui-window[data-ui-window-view=viewer],
  .env-shell-workspace ui-window.env-ui-window[data-ui-window-view=markdown],
  .env-shell-workspace ui-window.env-ui-window[data-focused]:has(cw-view-viewer, [data-view-id=viewer], .view-viewer),
  .env-shell-workspace ui-window.env-ui-window[maximized]:has(cw-view-viewer, [data-view-id=viewer], .view-viewer),
  .env-shell-workspace ui-window.env-ui-window[data-desk-max]:has(cw-view-viewer, [data-view-id=viewer], .view-viewer),
  .env-shell-workspace .wf-frame[data-print-window],
  .env-shell-workspace .wf-frame[data-ui-window-view=viewer],
  .env-shell-workspace .wf-frame[data-focused]:has(cw-view-viewer, [data-view-id=viewer], .view-viewer) {
    position: static !important;
    inset: auto !important;
    left: auto !important;
    top: auto !important;
    right: auto !important;
    bottom: auto !important;
    display: block !important;
    inline-size: 100% !important;
    max-inline-size: 100% !important;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    height: auto !important;
    overflow: visible !important;
    contain: none !important;
    container-type: normal !important;
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: #fff !important;
    color: #000 !important;
    z-index: auto !important;
    transform: none !important;
  }
  .env-shell-workspace ui-window.env-ui-window::part(title-handler),
  .env-shell-workspace ui-window.env-ui-window::part(resizer),
  .env-shell-workspace ui-window.env-ui-window::part(footer-handler),
  .env-shell-workspace .wf-frame .wf-titlebar,
  .env-shell-workspace .wf-frame .wf-resize {
    display: none !important;
  }
  .env-shell-workspace ui-window.env-ui-window::part(window-container),
  .env-shell-workspace ui-window.env-ui-window::part(content-handler),
  .env-shell-workspace .wf-frame .wf-frame-body,
  .env-shell-workspace .env-ui-window__body,
  .env-shell-workspace .env-ui-window__view-host,
  .env-shell-workspace .wf-view-host,
  .env-shell-workspace .wf-view-host > .wf-mounted-view,
  .env-shell-workspace .wf-mounted-view {
    display: block !important;
    position: static !important;
    transform: none !important;
    contain: none !important;
    container-type: normal !important;
    overflow: visible !important;
    flex: none !important;
    align-self: stretch !important;
    inline-size: 100% !important;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    height: auto !important;
    background: #fff !important;
    color: #000 !important;
  }
  .env-shell-workspace .view-viewer,
  .env-shell-workspace .cw-view-viewer-shell,
  .env-shell-workspace cw-view-viewer,
  .env-shell-workspace [data-cw-view-host=true][data-view-id=viewer],
  .env-shell-workspace [data-render-target],
  .env-shell-workspace .markdown-body,
  .env-shell-workspace .result-content {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    overflow: visible !important;
    contain: none !important;
    container-type: normal !important;
    content-visibility: visible !important;
    position: static !important;
    inset: auto !important;
    block-size: auto !important;
    max-block-size: none !important;
    min-block-size: 0 !important;
    height: auto !important;
  }
}
/* Workspace is the flex stack for home + floating \`.wf-frame\`; padding/safe-area live in \`home-view\` SCSS. */
.env-shell-workspace {
  padding: 0;
  background-color: transparent !important;
}

/* Canonical document status chrome lives in Veela. */
/*
 * Filename: statusbar.scss
 * FullPath: modules/projects/fl.ui/src/ui/navigation/statusbar/statusbar.scss
 * Change date and time: 14.00.00_31.07.2026
 * Reason for changes: Mobile/fullscreen transparent overlay statusbar + desktop footer.
 */
/* Shadow layout for <ui-statusbar> slots. */
:host(ui-statusbar) {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
  box-sizing: border-box;
  inline-size: 100%;
  color: var(--env-status-fg, var(--wallpaper-contrast-color, CanvasText));
  background: transparent;
}

:host(ui-statusbar) .left,
:host(ui-statusbar) .center,
:host(ui-statusbar) .right {
  display: flex;
  align-items: center;
  min-inline-size: 0;
  background: transparent;
  padding-block-start: 0.5rem;
}

:host(ui-statusbar) .left {
  flex: 0 1 auto;
  justify-content: flex-start;
  padding-inline-start: max(1rem, env(safe-area-inset-left, 0));
}

:host(ui-statusbar) .center {
  flex: 1 1 auto;
  justify-content: center;
}

:host(ui-statusbar) .right {
  flex: 0 1 auto;
  justify-content: flex-end;
  margin-inline-start: auto;
  padding-inline-end: max(1rem, env(safe-area-inset-right, 0));
}

@media screen and (pointer: fine) and ((min-width: 768px) or (hover: hover)) {
  :host(ui-statusbar), ui-statusbar {
    display: none !important;
  }
}
@layer components {
  /* Desktop footer statusbar (inside bottom chrome stack). */
  .env-ui-statusbar {
    order: 1;
    padding: 0.35rem 0.65rem calc(0.35rem + env(safe-area-inset-bottom, 0));
    background: color-mix(in oklab, var(--color-surface-container-low, --u2-color-mod(var(--base-color, #5a9ec8), 960)) 88%, transparent);
    border-block-start: 1px solid var(--wf-md-outline-variant, var(--color-outline-variant));
    backdrop-filter: blur(10px);
    color: var(--color-on-surface, --u2-color-mod(var(--base-color, #5a9ec8), 100));
  }
  .env-ui-statusbar__intro p {
    margin: 0.1rem 0;
    opacity: 0.92;
  }
  .env-ui-statusbar__right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
  .env-ui-statusbar__clock {
    font: 600 0.8125rem/1 ui-sans-serif, system-ui, sans-serif;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.01em;
    color: inherit;
    user-select: none;
    pointer-events: auto;
    cursor: pointer;
    border-radius: 0.35rem;
    padding: 0.15rem 0.25rem;
  }
  .env-ui-statusbar__clock:hover,
  .env-ui-statusbar__clock:focus-visible {
    background: color-mix(in oklch, currentColor 12%, transparent);
    color: --u2-contrast-color(inherit(background-color));
    outline: none;
  }
  .env-device-tray--footer {
    pointer-events: auto;
    cursor: pointer;
    border-radius: 0.35rem;
  }
  .env-device-tray--footer:hover,
  .env-device-tray--footer:focus-visible {
    background: color-mix(in oklch, currentColor 12%, transparent);
    color: --u2-contrast-color(inherit(background-color));
    outline: none;
  }
  .env-status-bar__tray {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0.35rem;
  }
  .env-status-bar__chip {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.12rem 0.35rem;
    border-radius: 999px;
    background: color-mix(in oklch, var(--env-status-fg, var(--wf-md-on-surface, white)) 10%, transparent);
    border: 1px solid color-mix(in oklch, var(--env-status-fg, var(--wf-md-on-surface, white)) 18%, transparent);
    line-height: 1;
    color: inherit;
    color: --u2-contrast-color(inherit(background-color));
    font-variant-numeric: tabular-nums;
  }
  .env-status-bar__chip span {
    font-variant-numeric: tabular-nums;
  }
  .env-status-bar__chip ui-icon {
    /* WHY: Phosphor default padding shrinks status glyphs; size the slot explicitly. */
    --icon-size: 1.15rem;
    --icon-padding: 0;
    --icon-color: var(--env-status-fg, var(--wallpaper-contrast-color, currentColor));
    display: block;
    inline-size: var(--icon-size);
    block-size: var(--icon-size);
    min-inline-size: var(--icon-size);
    min-block-size: var(--icon-size);
    font-size: var(--icon-size);
    color: var(--icon-color);
  }
  .env-status-bar__pct {
    font-variant-numeric: tabular-nums;
    opacity: 0.95;
  }
  .env-status-bar__meta {
    margin: 0;
    opacity: 0.88;
    font-size: 11px;
  }
  /*
   * Overlay statusbar: fixed top band over wallpaper / window title spacer.
   * Shown when \`.env-shell-chrome[data-status-overlay]\` (mobile browser or fullscreen; not standalone).
   */
  .env-shell-chrome[data-status-overlay] .env-ui-statusbar,
  .env-shell-root[data-status-overlay] > .env-shell-chrome .env-ui-statusbar {
    position: fixed;
    inset-inline: 0;
    inset-block-start: 0;
    inset-block-end: auto;
    z-index: calc(var(--env-z-shell-chrome, 2147483000) + 2);
    order: unset;
    display: flex;
    align-items: center;
    /* INVARIANT: same token as ui-window title spacer (\`--env-status-inset-top\`). */
    block-size: var(--env-status-inset-top, max(2rem, env(safe-area-inset-top, 0px)));
    min-block-size: var(--env-status-inset-top, max(2rem, env(safe-area-inset-top, 0px)));
    padding: 0 0.75rem;
    box-sizing: border-box;
    background: transparent !important;
    border: 0 !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    --icon-color: var(--env-status-fg, var(--wallpaper-contrast-color));
    color: var(--env-status-fg, var(--wallpaper-contrast-color));
    pointer-events: none;
  }
  .env-shell-chrome[data-status-overlay] .env-ui-statusbar__intro,
  .env-shell-chrome[data-status-overlay] .env-status-bar__meta {
    display: none !important;
  }
  .env-shell-chrome[data-status-overlay] .env-ui-statusbar__clock {
    display: block;
    font-size: 0.875rem;
    color: var(--env-status-fg, var(--wallpaper-contrast-color));
  }
  .env-shell-chrome[data-status-overlay] .env-device-tray--footer,
  .env-shell-chrome[data-status-overlay] .env-status-bar__chip {
    color: var(--env-status-fg, var(--wallpaper-contrast-color));
  }
  .env-shell-chrome[data-status-overlay] .env-status-bar__chip ui-icon {
    --icon-size: 1.25rem;
    --icon-padding: 0;
    --icon-color: var(--env-status-fg, var(--wallpaper-contrast-color));
    inline-size: var(--icon-size);
    block-size: var(--icon-size);
    min-inline-size: var(--icon-size);
    min-block-size: var(--icon-size);
    font-size: var(--icon-size);
    color: var(--icon-color);
  }
  .env-shell-chrome[data-status-overlay] .env-status-bar__pct {
    font-size: 0.8125rem;
  }
  .env-shell-chrome[data-status-overlay] .env-device-tray--footer {
    display: flex !important;
  }
  .env-shell-chrome[data-status-overlay] .env-status-bar__chip {
    background: transparent;
    border-color: transparent;
    padding-inline: 0.15rem;
  }
  /* Standalone PWA: no shell statusbar (OS / home chrome owns that). */
  .env-shell-chrome[data-standalone] .env-ui-statusbar,
  .env-shell-root[data-standalone] .env-shell-chrome:not([data-desktop]) .env-ui-statusbar {
    display: none !important;
  }
  /* Desktop footer: hide clock (taskbar has its own). */
  .env-shell-chrome[data-desktop]:not([data-status-overlay]) .env-ui-statusbar__clock {
    display: none !important;
  }
  /*
   * WHY: Desktop native-mode (WCO) hides env chrome. On mobile the Home dock must stay —
   * it is the only leave-view control (no title Close). Overlay statusbar also hides with chrome.
   */
  .env-shell-root[data-env-native-task] .env-shell-chrome[data-desktop],
  env-shell-container[data-env-native-task] .env-shell-chrome[data-desktop] {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }
}
/* Canonical taskbar host styles live in Veela. */
/*
 * Filename: TaskBar.scss
 * FullPath: modules/projects/fl.ui/src/ui/navigation/taskbar/scss/TaskBar.scss
 * Change date and time: 23.09.10_23.08.2026
 * Reason for changes: Mobile dock is pointer-transparent except Home FAB (apps go full-bleed).
 * FIND:mobile-dock
 */
/* Taskbar / env chrome (document + host). Former environment-shell/scss/chrome.scss. */
@layer components {
  /* Fixed chrome: taskbar (desktop + mobile dock) + FL-UI \`ui-statusbar\` (desktop meta). */
  /* WHY: \`--env-z-shell-chrome\` is set in environment-shell \`scss/root.scss\` ($z-shell-chrome). */
  ui-taskbar {
    padding: 0px 0px 0px 0px !important;
    gap: 0px 0px !important;
  }
  ui-taskbar::part(taskbar) {
    padding: 0px 0px 0px 0px !important;
    gap: 0px 0px !important;
    display: grid !important;
    grid-template-columns: minmax(0, max-content) minmax(0, 1fr) minmax(0, max-content);
  }
  ui-taskbar ui-task {
    margin: 0px 0px 0px 0px !important;
  }
  .env-shell-chrome {
    position: fixed;
    inset-inline: 0;
    inset-block-end: 0;
    z-index: var(--env-z-shell-chrome, 2147483000);
    isolation: isolate;
    display: flex;
    flex-direction: column;
    gap: 0px !important;
    padding: 0px 0px 0px 0px !important;
    font: 12px ui-sans-serif, system-ui, sans-serif;
    /* WHY: --u2-contrast-color(dark variant) painted white glyphs on the light dock. */
    color: var(--color-on-surface, var(--wf-md-on-surface-variant, #1c1c1e));
    pointer-events: none;
  }
  /* WHY: lure \`env-shell-taskbar-under\` was a 40px fixed bbox + inline z-index:0 slab. */
  .env-shell-chrome[data-desktop] {
    box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.28);
  }
  .env-shell-chrome > * {
    pointer-events: auto;
  }
  /*
  * Taskbar base (desktop Win10 acrylic + mobile transparent dock share the same host).
  * Soft elevation lives on \`.env-shell-chrome\` — not on this backdrop-filter host.
  */
  .env-shell-taskbar {
    /* WHY: #f4f4f5/#1c1c1e forked a slate dock from Settings \`--sv-*\` / \`--base-color\`. */
    --env-taskbar-surface: color-mix(
        in oklab,
        var(--color-surface-container-high, --u2-color-mod(var(--base-color, #5a9ec8), 980)) 88%,
        transparent
    );
    --env-taskbar-ink: var(
        --color-on-surface,
        light-dark(
            --u2-color-mod(var(--base-color, #5a9ec8), 900),
            --u2-color-mod(var(--base-color, #5a9ec8), 100)
        )
    );
    --env-taskbar-accent: var(--wf-md-primary, var(--color-primary, #5a9ec8));
    --icon-color: var(--env-taskbar-ink);
    color-scheme: inherit;
    order: 0;
    position: relative;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: stretch;
    gap: 0.15rem;
    block-size: 2.5rem;
    min-block-size: 2.5rem;
    padding: 0 0.25rem;
    padding-block-end: env(safe-area-inset-bottom, 0);
    background: var(--env-taskbar-surface);
    border-block-start: 1px solid light-dark(color-mix(in oklab, #000 10%, transparent), color-mix(in oklab, #fff 14%, transparent));
    backdrop-filter: blur(22px) saturate(1.35);
    -webkit-backdrop-filter: blur(22px) saturate(1.35);
    color: var(--env-taskbar-ink);
    box-shadow: none;
  }
  .env-shell-taskbar ui-icon {
    color: var(--env-taskbar-ink);
    --icon-color: var(--env-taskbar-ink);
  }
  .env-shell-taskbar::part(taskbar) {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: stretch;
    gap: 0.15rem;
    flex: 1;
    min-inline-size: 0;
    inline-size: 100%;
  }
  .env-shell-taskbar__pins,
  .env-shell-taskbar__windows {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: stretch;
    gap: 0px 0px;
    min-inline-size: 0;
    margin: 0px 0px 0px 0px;
  }
  .env-shell-taskbar__workspaces {
    display: none;
    flex-direction: row;
    align-items: center;
    gap: 0.25rem;
    margin-inline-start: 0.35rem;
  }
  .env-shell-taskbar__workspace {
    min-inline-size: 1.35rem;
    min-block-size: 1.35rem;
    padding: 0 0.35rem;
    border: none;
    border-radius: 0.35rem;
    background: color-mix(in oklab, CanvasText 10%, transparent);
    color: inherit;
    font: inherit;
    font-size: 0.7rem;
    cursor: pointer;
  }
  .env-shell-taskbar__workspace[data-active] {
    background: color-mix(in oklab, CanvasText 22%, transparent);
    font-weight: 650;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar__workspaces {
    display: flex;
  }
  .env-shell-taskbar__pins {
    flex: 0 0 auto;
    content-visibility: visible;
    inline-size: stretch;
    gap: 0px 0px;
    margin: 0px 0px 0px 0px;
  }
  .env-shell-taskbar__pins [data-env-home] {
    content-visibility: visible;
    color: inherit;
    --icon-color: currentColor;
    background: color-mix(in oklab, var(--env-taskbar-surface) 60%, transparent) !important;
    background-color: color-mix(in oklab, var(--env-taskbar-surface) 60%, transparent) !important;
  }
  .env-shell-taskbar__pins ui-task {
    backdrop-filter: blur(22px) saturate(1.35);
    -webkit-backdrop-filter: blur(22px) saturate(1.35);
    box-shadow: inset 0 -2px 0 var(--env-taskbar-accent);
  }
  .env-shell-taskbar__pins ui-task::part(icon), .env-shell-taskbar__pins ui-task::part(glyph) {
    color: var(--env-taskbar-ink);
    --icon-color: var(--env-taskbar-ink);
  }
  .env-shell-taskbar__windows {
    flex: 1 1 auto;
    justify-content: flex-start;
    overflow-x: auto;
    scrollbar-width: thin;
    inline-size: stretch;
  }
  .env-shell-taskbar ui-task {
    cursor: pointer;
    color: inherit;
    align-self: stretch;
    inline-size: fit-content;
    min-inline-size: 2.75rem;
    min-block-size: 100%;
    padding-inline: 0.55rem;
    border: 0;
    border-radius: 0;
    background: transparent;
    outline: none;
    opacity: 1;
    /* Active underline via inset shadow so we don't fight ui-task border tokens. */
    box-shadow: inset 0 -2px 0 transparent;
  }
  .env-shell-taskbar ui-task:hover {
    background: color-mix(in oklab, var(--env-taskbar-ink) 10%, transparent);
    color: var(--env-taskbar-ink);
    opacity: 1;
  }
  .env-shell-taskbar ui-task[data-env-active=true],
  .env-shell-taskbar ui-task[data-active],
  .env-shell-taskbar ui-task[data-focus] {
    outline: none;
    color: var(--env-taskbar-ink);
    opacity: 1;
    background: color-mix(in oklab, var(--env-taskbar-surface) 12%, transparent);
    box-shadow: inset 0 -2px 0 var(--env-taskbar-accent);
  }
  .env-shell-taskbar ui-task[data-minimized] {
    opacity: 0.65;
  }
  .env-shell-taskbar__tray-host {
    margin-inline-start: auto;
    display: flex;
    align-items: center;
    flex: 0 0 auto;
    gap: 0.35rem;
    padding-inline: 0.35rem;
    border-inline-start: 1px solid light-dark(color-mix(in oklab, #000 10%, transparent), color-mix(in oklab, #fff 12%, transparent));
  }
  .env-shell-taskbar__clock {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    gap: 0.05rem;
    min-inline-size: 4rem;
    inline-size: fit-content;
    padding-inline: 0.35rem 0.15rem;
    line-height: 1.05;
    user-select: none;
    pointer-events: auto;
    cursor: pointer;
    border-radius: 0.35rem;
    font-variant-numeric: tabular-nums;
  }
  .env-shell-taskbar__clock .env-shell-taskbar__clock-date {
    font-variant-numeric: tabular-nums;
  }
  .env-shell-taskbar__clock .env-shell-taskbar__clock-time {
    font-variant-numeric: tabular-nums;
  }
  .env-shell-taskbar__clock:hover,
  .env-shell-taskbar__clock:focus-visible {
    background: color-mix(in oklab, var(--env-taskbar-ink) 10%, transparent);
    color: var(--env-taskbar-ink);
    outline: none;
  }
  .env-device-tray--taskbar {
    pointer-events: auto;
    cursor: pointer;
    border-radius: 0.35rem;
  }
  .env-device-tray--taskbar:hover,
  .env-device-tray--taskbar:focus-visible {
    background: color-mix(in oklab, var(--env-taskbar-ink) 10%, transparent);
    color: var(--env-taskbar-ink);
    outline: none;
  }
  .env-shell-taskbar__clock-time {
    font-size: 0.78rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: inherit;
  }
  .env-shell-taskbar__clock-date {
    font-size: 0.62rem;
    font-weight: 500;
    color: color-mix(in oklab, currentColor 72%, transparent);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  /* Desktop: icon-only tasks (tooltip via title / aria-label). */
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task::part(title) {
    display: none !important;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task {
    min-inline-size: 2.5rem;
    padding-inline: 0.45rem;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task::part(icon) {
    inline-size: 1.35rem;
    block-size: 1.35rem;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task::part(glyph) {
    inline-size: 1.35rem;
    block-size: 1.35rem;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home]::part(icon) {
    inline-size: 1.75rem;
    block-size: 1.75rem;
    min-inline-size: 1.75rem;
    min-block-size: 1.75rem;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home]::part(glyph) {
    inline-size: 100%;
    block-size: 100%;
    --icon-size: 100%;
    --icon-padding: 0.05rem;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task::part(letter) {
    font-size: 0.8rem;
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar__pins {
    border: none 0px transparent;
    outline: none 0px transparent;
    padding: 0px 0px 0px 0px;
    margin: 0px 0px 0px 0px;
    background: transparent;
    background-color: transparent;
    box-shadow: none 0px 0px 0px transparent;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    min-inline-size: 2.75rem;
    margin-inline-end: 0.2rem;
    border-radius: 0px;
  }
  /* Desktop Start — same action as a mobile Home tap (go home / show desktop). */
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home] {
    display: inline-flex !important;
    transform: none;
    outline: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    min-inline-size: 2.75rem;
    margin-inline-end: 0.2rem;
    border-radius: 0px;
    border: none 0px transparent;
    outline: none 0px transparent;
    box-shadow: none 0px 0px 0px transparent;
    /*
    background: color-mix(in oklab, var(--env-taskbar-accent) 18%, transparent);
    color: var(--env-taskbar-ink);
    --icon-color: currentColor;
    */
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home]:hover,
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home]:focus-visible {
    background: color-mix(in oklab, var(--env-taskbar-accent) 32%, transparent);
  }
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home][data-env-active=true],
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home][data-active],
  .env-shell-chrome[data-desktop] .env-shell-taskbar ui-task[data-env-home][data-focus] {
    background: color-mix(in oklab, var(--env-taskbar-accent) 28%, transparent);
  }
  /*
  * Mobile nav bar: fully transparent; house icon at the physical right
  * so workspace pager dots stay visible in the center.
  * WHY: \`ui-taskbar::part(taskbar)\` is a 3-col grid (pins | windows | tray);
  * \`justify-content\` on the host cannot move the slotted Home pin.
  * Long-press Home → \`.env-shell-navbar__switcher\` (open processes).
  */
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar {
    position: relative;
    display: block;
    place-self: stretch;
    inline-size: 100%;
    gap: 0;
    block-size: 3rem;
    min-block-size: 3rem;
    padding: 0.15rem 0.75rem;
    /* WHY: 3-button nav is already OS-reserved; extra safe-area made a second dock slab. */
    padding-block-end: 0.15rem;
    background: transparent;
    border-block-start: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    box-shadow: none;
    color: var(--env-status-fg, var(--env-taskbar-ink));
    --icon-color: currentColor;
    /* WHY: chrome z-index sits above apps; a full-width hit slab ate Save / explorer rows. */
    pointer-events: none;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar::part(taskbar) {
    display: block !important;
    grid-template-columns: none !important;
    position: relative;
    inline-size: 100%;
    block-size: 100%;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar__pins {
    display: contents;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar__pins ui-task:not([data-env-home]) {
    display: none !important;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar__windows {
    display: none !important;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar__tray-host {
    display: none !important;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home] {
    position: absolute;
    top: auto;
    left: auto;
    right: calc(0.7rem + env(safe-area-inset-right, 0px));
    bottom: 0.22rem;
    min-inline-size: 2.5rem;
    min-block-size: 2.5rem;
    padding: 0;
    margin: 0;
    border-radius: 999px;
    z-index: 6;
    pointer-events: auto;
    background: color-mix(in oklab, var(--color-surface-container-high, --u2-color-mod(var(--base-color, #5a9ec8), 980)) 88%, transparent);
    box-shadow: 0 6px 20px -8px color-mix(in oklab, #000 45%, transparent);
    touch-action: manipulation;
    -webkit-user-select: none;
    user-select: none;
  }
  /* Icon-only Home (hide task title label). */
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home]::part(title) {
    display: none !important;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home]::part(icon) {
    inline-size: 1.7rem;
    block-size: 1.7rem;
    min-inline-size: 1.7rem;
    min-block-size: 1.7rem;
  }
  /* Prefer Phosphor glyph; letter fallback is last resort (was wrongly showing "U"). */
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home]::part(glyph) {
    inline-size: 100%;
    block-size: 100%;
    --icon-padding: 0.1rem;
    --icon-size: 100%;
    opacity: 1;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home]::part(letter) {
    opacity: 0;
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home]:hover,
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home]:active {
    background: color-mix(in oklch, #fff 10%, transparent);
    color: --u2-contrast-color(inherit(background-color));
  }
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home][data-env-active=true],
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home][data-active],
  .env-shell-chrome:not([data-desktop]) .env-shell-taskbar ui-task[data-env-home][data-focus] {
    background: color-mix(in oklch, #fff 8%, transparent);
    color: --u2-contrast-color(inherit(background-color));
    /*box-shadow: inset 0 -2px 0 #60cdff;*/
  }
  /*
   * Mobile footer statusbar is replaced by the fixed overlay band when
   * \`[data-status-overlay]\` is set (see statusbar.scss). Without overlay
   * (standalone), hide the footer copy entirely.
   */
  .env-shell-chrome:not([data-desktop]):not([data-status-overlay]) .env-ui-statusbar {
    display: none !important;
  }
}
/* Canonical mobile process-switcher styles live in Veela. */
@layer components {
  /* Long-press process switcher sheet above the nav bar. */
  .env-shell-navbar__switcher {
    --navbar-switcher-background: light-dark(color-mix(in oklch, #f2f2f7 96%, transparent), color-mix(in oklch, #1c1c1e 96%, transparent));
    position: fixed;
    inset-inline: 0.75rem;
    /*inset-block-end: calc(100% + 0.4rem);*/
    inset-block-end: 4rem;
    z-index: 5;
    max-block-size: min(50dvb, 20rem);
    overflow: auto;
    padding: 0.35rem;
    border-radius: 0.85rem;
    background: var(--navbar-switcher-background);
    color: --u2-contrast-color(var(--navbar-switcher-background));
    --icon-color: --u2-contrast-color(var(--navbar-switcher-background));
    border: 1px solid light-dark(color-mix(in oklch, #fff 12%, transparent), color-mix(in oklch, #1c1c1e 12%, transparent));
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    inline-size: calc(100cqi - 1rem);
    place-self: center;
  }
  .env-shell-navbar__switcher[hidden] {
    display: none !important;
  }
  .env-shell-navbar__switcher-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
  .env-shell-navbar__switcher-empty {
    padding: 0.75rem 0.85rem;
    font: 400 0.8125rem/1.3 system-ui, sans-serif;
    opacity: 0.72;
    text-align: center;
  }
  .env-shell-navbar__switcher-row {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    gap: 0.2rem;
  }
  .env-shell-navbar__switcher-item {
    appearance: none;
    display: flex;
    flex: 1 1 auto;
    flex-direction: row;
    align-items: center;
    gap: 0.65rem;
    min-inline-size: 0;
    margin: 0;
    padding: 0.65rem 0.75rem;
    border: 0;
    border-radius: 0.65rem;
    background: transparent;
    color: inherit;
    font: 500 0.875rem/1.25 system-ui, sans-serif;
    text-align: start;
    cursor: pointer;
  }
  .env-shell-navbar__switcher-label {
    flex: 1 1 auto;
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .env-shell-navbar__switcher-item:hover,
  .env-shell-navbar__switcher-item:focus-visible {
    outline: none;
    background: light-dark(color-mix(in oklch, #fff 10%, transparent), color-mix(in oklch, #1c1c1e 10%, transparent));
  }
  .env-shell-navbar__switcher-item[data-active] {
    background: light-dark(color-mix(in oklch, #60cdff 18%, transparent), color-mix(in oklch, #60cdff 18%, transparent));
  }
  .env-shell-navbar__switcher-item[data-minimized] {
    opacity: 0.78;
  }
  .env-shell-navbar__switcher-item ui-icon {
    flex: 0 0 auto;
    --icon-size: 1.25rem;
    inline-size: 1.25rem;
    block-size: 1.25rem;
  }
  .env-shell-navbar__switcher-close {
    appearance: none;
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    inline-size: 2.5rem;
    min-inline-size: 2.5rem;
    border: 0;
    border-radius: 0.65rem;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }
  .env-shell-navbar__switcher-close:hover,
  .env-shell-navbar__switcher-close:focus-visible {
    outline: none;
    background: light-dark(color-mix(in oklch, #ff6b6b 22%, transparent), color-mix(in oklch, #ff6b6b 22%, transparent));
    color: #ffb4b4;
  }
  .env-shell-navbar__switcher-close ui-icon {
    --icon-size: 1.1rem;
    inline-size: 1.1rem;
    block-size: 1.1rem;
  }
}
/*
 * Device tray placement:
 * - Desktop footer: tray lives in the Win10 taskbar; hide the statusbar footer copy.
 * - Mobile overlay statusbar: show footer tray (time L / icons R).
 * - Mobile Home dock: no Wi‑Fi/battery (overlay status owns that when visible).
 */
@media (min-width: 641px) {
  .env-shell-chrome[data-desktop]:not([data-status-overlay]) .env-device-tray--footer {
    display: none !important;
  }
}
.env-shell-chrome[data-desktop]:not([data-status-overlay]) .env-device-tray--footer {
  display: none !important;
}

.env-shell-chrome:not([data-desktop]) .env-shell-taskbar__tray-host,
.env-shell-chrome:not([data-desktop]) .env-device-tray--taskbar {
  display: none !important;
}

/* Without overlay (standalone), hide footer tray too. */
.env-shell-chrome:not([data-desktop]):not([data-status-overlay]) .env-device-tray--footer {
  display: none !important;
}

/* Canonical reusable chrome comes from Veela; this shell keeps only composition order. */
/*
 * Filename: _launcher-icon-mask.scss
 * FullPath: modules/projects/fl.ui/src/ui/speed-dial/_launcher-icon-mask.scss
 * Change date and time: 19.25.00_19.08.2026
 * Reason for changes: Shared Android icon mask — optical fill + wallpaper ink tokens.
 */
@layer components {
  /*
   * Native app glyph as a tinted silhouette (same ink as SpeedDial \`ui-icon\`).
   * Host sets \`--launcher-app-icon-url\`; theme sets \`--icon-color\` on env-shell-root.
   */
  .ui-ws-item-icon-mask[data-launcher-icon] {
    display: block;
    box-sizing: border-box;
    inline-size: var(--launcher-icon-size, var(--icon-size, 2.2rem));
    block-size: var(--launcher-icon-size, var(--icon-size, 2.2rem));
    flex-shrink: 0;
    background-color: var(--icon-color, var(--sd-figure-ink, currentColor));
    color: var(--icon-color, var(--sd-figure-ink, currentColor));
    -webkit-mask-image: var(--launcher-app-icon-url);
    mask-image: var(--launcher-app-icon-url);
    /* WHY: adaptive icons ship with outer safe-zone padding — scale up for ui-icon visual weight. */
    -webkit-mask-size: calc(100% * var(--launcher-icon-mask-scale, 1.1));
    mask-size: calc(100% * var(--launcher-icon-mask-scale, 1.1));
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-origin: center;
    mask-origin: center;
    filter: drop-shadow(0 1px 2px color-mix(in oklab, #000 14%, transparent));
  }
}
@layer components {
  *:has(> .env-shell-app-menu), .env-shell-root, .env-shell-chrome, env-shell-container {
    anchor-scope: --app-menu !important;
  }
  .env-shell-app-menu[data-page] {
    inset: 0;
    align-items: stretch;
    justify-items: stretch;
    padding: 0;
    z-index: calc(var(--env-z-shell-chrome, 2147483000) + 4);
  }
  .env-shell-app-menu[data-page] .env-shell-app-menu__frame {
    inline-size: 100%;
    block-size: 100%;
    max-inline-size: stretch;
    max-block-size: none;
    min-block-size: 0;
    border-radius: 0;
    overflow: visible;
    z-index: 3;
  }
  .env-shell-app-menu[data-page] .env-shell-app-menu__panel {
    block-size: 100%;
    max-block-size: 100%;
    min-block-size: 0;
    /* WHY: 1fr clamps the grid; panel overflow never fires — scroll on the grid. */
    overflow: hidden;
    overflow-y: auto !important;
    overscroll-behavior: contain;
    touch-action: pan-y;
    -webkit-overflow-scrolling: touch;
    z-index: 3;
  }
  /* WHY: All Apps is a 1fr grid child — without a scrollport, rows squash to fit the viewport. */
  .env-shell-app-menu__panel > .env-shell-app-menu__grid {
    align-self: stretch;
    block-size: max-content;
    max-block-size: max-content;
    min-block-size: fit-content;
    overflow: visible;
    overscroll-behavior: contain;
    align-content: start;
    justify-content: start;
    grid-auto-rows: max-content;
    touch-action: pan-y;
    -webkit-overflow-scrolling: touch;
  }
  .env-shell-app-menu[data-page] .env-shell-app-menu__grid {
    row-gap: 0.85rem;
    column-gap: 0.45rem;
    padding-block-end: calc(var(--env-shell-chrome-stack-reserve, 3rem) + env(safe-area-inset-bottom, 0px));
  }
  .env-shell-app-menu__shadow {
    position: absolute;
    position-anchor: --app-menu !important;
    position-area: center;
    display: flex;
    inset-block-start: anchor(start);
    inset-block-end: anchor(end);
    inset-inline-start: anchor(start);
    inset-inline-end: anchor(end);
    inline-size: anchor-size(inline);
    block-size: anchor-size(block);
    border-radius: 14px;
    box-shadow: 0 20px 48px -20px light-dark(rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0.45)), 0 2px 8px -2px light-dark(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.25));
    z-index: 1;
    pointer-events: none;
    background-color: transparent;
    background-image: none;
  }
  .env-shell-app-menu__backdrop {
    backdrop-filter: blur(22px) saturate(1.35);
    -webkit-backdrop-filter: blur(22px) saturate(1.35);
    position: absolute;
    position-anchor: --app-menu !important;
    position-area: center;
    display: flex;
    inset-block-start: anchor(start);
    inset-block-end: anchor(end);
    inset-inline-start: anchor(start);
    inset-inline-end: anchor(end);
    inline-size: anchor-size(inline);
    block-size: anchor-size(block);
    border-radius: 14px;
    pointer-events: none;
    z-index: 2;
    background-color: transparent;
    background-image: none;
  }
  .env-shell-app-menu {
    position: fixed;
    z-index: calc(var(--env-z-shell-chrome, 2147483000) + 2);
    inset-inline: 0;
    inset-block-end: var(--env-shell-chrome-stack-reserve, 3rem);
    display: grid !important;
    align-items: end;
    justify-items: start;
    padding: 0.5rem;
    padding-inline-start: max(0.5rem, env(safe-area-inset-left, 0px));
    pointer-events: auto;
    box-sizing: border-box;
    /* WHY: match TaskBar — light-dark() follows used color-scheme (QS/Theme pin). */
    color-scheme: inherit;
    grid-template-rows: minmax(0, 1fr);
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "panel";
    z-index: 3;
    anchor-scope: --app-menu !important;
    /*
     * WHY: hard #f4f4f5/#1c1c1e fixed light/dark contrast but killed Veela tint.
     * Keep light-dark for scheme flip; mix primary so surfaces stay colorized.
     */
    --env-app-menu-accent: var(--wf-md-primary, var(--color-primary, #5a9ec8));
    --env-app-menu-surface: color-mix(
        in oklab,
        var(--color-surface-container, --u2-color-mod(var(--base-color, #5a9ec8), 960)) 88%,
        transparent
    );
    --env-app-menu-surface-raised: var(
        --color-surface-container-high,
        --u2-color-mod(var(--base-color, #5a9ec8), 980)
    );
    /* WHY: fallbacks must flip with color-scheme — index 100/880 is dark-only. */
    --env-app-menu-ink: var(
        --color-on-surface,
        light-dark(
            --u2-color-mod(var(--base-color, #5a9ec8), 900),
            --u2-color-mod(var(--base-color, #5a9ec8), 100)
        )
    );
    --env-app-menu-plate: var(
        --color-primary-container,
        light-dark(
            --u2-color-mod(var(--base-color, #5a9ec8), 160),
            --u2-color-mod(var(--base-color, #5a9ec8), 820)
        )
    );
  }
  .env-shell-app-menu[hidden] {
    display: none !important;
  }
  /*
   * WHY: WebView only blurs an element that has a real border box over the wallpaper.
   * A detached backdrop (anchor / clip-path / sibling of this fixed menu) samples nothing.
   * The frame does not scroll. The panel inside it does, with no filter of its own.
   */
  .env-shell-app-menu__frame {
    position: relative;
    isolation: auto;
    contain: none;
    overflow: visible;
    transform: none;
    inline-size: min(420px, 100vw - 1rem);
    border-radius: 14px;
    border: 1px solid light-dark(color-mix(in oklab, #000 12%, transparent), color-mix(in oklab, #fff 14%, transparent));
    background: var(--env-app-menu-surface);
    pointer-events: auto;
    z-index: 3;
  }
  .env-shell-app-menu[data-page] .env-shell-app-menu__frame {
    border-radius: 0;
    box-shadow: none;
  }
  .env-shell-app-menu__frame:has(> .env-shell-app-menu__panel[data-layout=start-split]) {
    inline-size: min(560px, 100vw - 1rem);
  }
  .env-shell-app-menu__frame:has(> .env-shell-app-menu__panel[data-layout=start-split]) > .env-shell-app-menu__panel {
    max-block-size: min(580px, 100dvb - var(--env-shell-chrome-stack-reserve, 3rem) - 1rem);
  }
  .env-shell-app-menu__panel {
    position: relative;
    z-index: 3;
    pointer-events: auto;
    display: grid;
    gap: 0.75rem;
    inline-size: 100%;
    max-block-size: min(520px, 100dvb - var(--env-shell-chrome-stack-reserve, 3rem) - 1rem);
    min-block-size: max(60dvb, 60cqb);
    block-size: fit-content;
    padding: 0.85rem;
    border-radius: inherit;
    border: 0;
    background: transparent;
    color: var(--env-app-menu-ink);
    box-shadow: none;
    overflow: hidden;
    overflow-y: auto !important;
    overscroll-behavior: contain;
    touch-action: pan-y;
    -webkit-overflow-scrolling: touch;
    color-scheme: inherit;
    grid-template-rows: auto auto minmax(0, 1fr);
    anchor-name: --app-menu !important;
  }
  /* Win7-style Start: recent | folders/grid */
  .env-shell-app-menu__panel[data-layout=start-split] {
    grid-template-rows: auto auto minmax(0, 1fr);
  }
  .env-shell-app-menu__start-body {
    display: grid;
    grid-template-columns: minmax(9.5rem, 0.42fr) minmax(0, 1fr);
    gap: 0.65rem;
    min-block-size: 12rem;
    max-block-size: 100%;
    overflow: hidden;
  }
  .env-shell-app-menu__start-left {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    min-block-size: fit-content;
    min-inline-size: 0;
    overflow: auto;
    padding: 0.45rem;
    border-radius: 12px;
    background: light-dark(color-mix(in oklab, var(--env-app-menu-accent) 8%, transparent), color-mix(in oklab, var(--env-app-menu-accent) 12%, transparent));
    border: 1px solid light-dark(color-mix(in oklab, var(--env-app-menu-accent) 22%, transparent), color-mix(in oklab, #fff 14%, transparent));
  }
  .env-shell-app-menu__start-right {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    gap: 0.4rem;
    min-block-size: fit-content;
    min-inline-size: 0;
    overflow: hidden;
  }
  .env-shell-app-menu__start-heading {
    font: 600 0.72rem/1.2 ui-sans-serif, system-ui, sans-serif;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    opacity: 0.72;
    padding-inline: 0.25rem;
    flex: 0 0 auto;
  }
  .env-shell-app-menu__start-recent {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.2rem;
    align-content: start;
    flex: 0 0 auto;
  }
  .env-shell-app-menu__start-recent .env-shell-app-menu__tile {
    grid-template-columns: auto minmax(0, 1fr);
    justify-items: start;
    align-items: center;
    gap: 0.45rem;
    padding: 0.35rem 0.4rem;
    text-align: start;
  }
  .env-shell-app-menu__start-recent .env-shell-app-menu__tile-icon {
    inline-size: 2.25rem;
    block-size: 2.25rem;
    min-inline-size: 2.25rem;
    min-block-size: 2.25rem;
  }
  .env-shell-app-menu__start-recent .env-shell-app-menu__tile-icon ui-icon:not([data-launcher-icon]) {
    inline-size: 1.5rem !important;
    block-size: 1.5rem !important;
    --icon-size: 1.5rem;
    --icon-padding: 0px;
  }
  .env-shell-app-menu__start-recent .env-shell-app-menu__tile-label {
    -webkit-line-clamp: 1;
    text-align: start;
    font-size: 0.78rem;
  }
  .env-shell-app-menu__start-right .env-shell-app-menu__grid {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    gap: 0.2rem;
    overflow: auto;
    min-block-size: fit-content;
    align-content: start;
    grid-template-columns: none;
  }
  .env-shell-app-menu__start-right .env-shell-app-menu__tile {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    justify-items: start;
    align-items: center;
    gap: 0.65rem;
    padding: 0.4rem 0.55rem;
    text-align: start;
    border-radius: 10px;
    inline-size: 100%;
    box-sizing: border-box;
  }
  .env-shell-app-menu__start-right .env-shell-app-menu__tile-icon {
    inline-size: 2.5rem;
    block-size: 2.5rem;
    min-inline-size: 2.5rem;
    min-block-size: 2.5rem;
  }
  .env-shell-app-menu__start-right .env-shell-app-menu__tile-icon ui-icon:not([data-launcher-icon]) {
    inline-size: 1.75rem !important;
    block-size: 1.75rem !important;
    --icon-size: 1.75rem;
    --icon-padding: 0px;
  }
  .env-shell-app-menu__start-right .env-shell-app-menu__tile-label {
    -webkit-line-clamp: 1;
    text-align: start;
    font: 500 0.9rem/1.25 ui-sans-serif, system-ui, sans-serif;
    justify-self: stretch;
  }
  .env-shell-app-menu__crumb {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem 0.55rem;
    min-block-size: 1.4rem;
  }
  .env-shell-app-menu__crumb-nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.2rem;
    min-inline-size: 0;
    flex: 1 1 auto;
  }
  .env-shell-app-menu__crumb-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.3rem;
    margin-inline-start: auto;
  }
  .env-shell-app-menu__crumb-actions[hidden] {
    display: none !important;
  }
  .env-shell-app-menu__crumb-action {
    appearance: none;
    border: 1px solid light-dark(color-mix(in oklab, #000 12%, transparent), color-mix(in oklab, #fff 14%, transparent));
    background: var(--env-app-menu-surface-raised);
    color: inherit;
    font: 600 0.72rem/1.2 ui-sans-serif, system-ui, sans-serif;
    padding: 0.28rem 0.5rem;
    border-radius: 8px;
    cursor: pointer;
  }
  .env-shell-app-menu__crumb-action:hover {
    background: light-dark(color-mix(in oklab, #000 8%, transparent), color-mix(in oklab, #fff 10%, transparent));
  }
  .env-shell-app-menu__crumb-item {
    appearance: none;
    border: 0;
    background: transparent;
    color: inherit;
    font: 600 0.78rem/1.2 ui-sans-serif, system-ui, sans-serif;
    padding: 0.15rem 0.35rem;
    border-radius: 6px;
    cursor: pointer;
  }
  .env-shell-app-menu__crumb-item:hover {
    background: light-dark(color-mix(in oklab, #000 8%, transparent), color-mix(in oklab, #fff 10%, transparent));
  }
  .env-shell-app-menu__crumb-sep {
    opacity: 0.45;
    font-size: 0.85rem;
  }
  .env-shell-app-menu__empty--compact {
    margin: 0.35rem 0;
    font-size: 0.75rem;
    text-align: start;
    padding-inline: 0.25rem;
  }
  @media (max-width: 520px) {
    .env-shell-app-menu__tools {
      grid-template-columns: 1fr 1fr;
    }
    .env-shell-app-menu__search {
      grid-column: 1/-1;
    }
    .env-shell-app-menu__sort,
    .env-shell-app-menu__sort-dir {
      max-inline-size: none;
    }
    .env-shell-app-menu__start-body {
      grid-template-columns: 1fr;
      grid-template-rows: minmax(0, 8rem) minmax(0, 1fr);
    }
    .env-shell-app-menu__start-recent {
      display: flex;
      flex-direction: column;
      overflow: auto;
    }
  }
  .env-shell-app-menu__banner {
    display: grid;
    gap: 0.65rem;
    padding: 0.65rem 0.75rem;
    border-radius: 10px;
    background: color-mix(in oklab, var(--env-app-menu-accent, var(--color-primary, #60cdff)) 14%, transparent);
    border: 1px solid color-mix(in oklab, var(--env-app-menu-accent, var(--color-primary, #60cdff)) 35%, transparent);
  }
  .env-shell-app-menu__banner[hidden] {
    display: none !important;
  }
  .env-shell-app-menu__banner-text {
    margin: 0;
    font: 500 0.9rem/1.35 ui-sans-serif, system-ui, sans-serif;
  }
  .env-shell-app-menu__banner-action {
    justify-self: start;
  }
  .env-shell-app-menu__tools {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    gap: 0.4rem;
    align-items: stretch;
    position: sticky;
    inset-block-start: 0;
    z-index: 99;
  }
  .env-shell-app-menu__tools[hidden] {
    display: none !important;
  }
  .env-shell-app-menu__search,
  .env-shell-app-menu__sort,
  .env-shell-app-menu__sort-dir {
    padding: 0.55rem 0.65rem;
    border-radius: 10px;
    border: 1px solid light-dark(color-mix(in oklab, #000 12%, transparent), color-mix(in oklab, #fff 14%, transparent));
    background: var(--env-app-menu-surface-raised);
    color: inherit;
    font: 400 0.9rem/1.2 ui-sans-serif, system-ui, sans-serif;
    box-sizing: border-box;
  }
  .env-shell-app-menu__search {
    inline-size: 100%;
    min-inline-size: 0;
  }
  .env-shell-app-menu__sort,
  .env-shell-app-menu__sort-dir {
    max-inline-size: 11rem;
  }
  .env-shell-app-menu__search[hidden] {
    display: none !important;
  }
  .env-shell-app-menu__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(4.5rem, 1fr));
    gap: 0.5rem;
    min-block-size: fit-content;
    align-content: start;
    grid-auto-rows: max-content;
    block-size: max-content;
    touch-action: pan-y;
    -webkit-overflow-scrolling: touch;
    overflow: visible;
    pointer-events: auto;
  }
  .env-shell-app-menu__grid[hidden] {
    display: none !important;
  }
  .env-shell-app-menu__tile {
    display: grid;
    gap: 0.35rem;
    justify-items: center;
    align-content: start;
    min-block-size: fit-content;
    flex-shrink: 0;
    padding: 0.45rem 0.25rem;
    border: 0;
    border-radius: 12px;
    background: transparent;
    color: inherit;
    cursor: pointer;
    text-align: center;
    /* Let vertical pans scroll the panel; long-press + move still starts pin drag. */
    touch-action: pan-y;
    -webkit-user-select: none;
    user-select: none;
  }
  /* PERF: offscreen launcher tiles stay out of the scroll layer until they approach. */
  html[data-cwsp-native-shell=capacitor] .env-shell-app-menu__tile {
    content-visibility: auto;
    contain-intrinsic-size: auto 5.6rem;
  }
  html[data-cwsp-native-shell=capacitor] .env-shell-app-menu__tile-icon[data-shape=shapeless] img.sd-icon-silhouette,
  html[data-cwsp-native-shell=capacitor] .env-shell-app-menu__tile-icon[data-shape=shapeless] ui-icon.sd-icon-silhouette {
    filter: none;
  }
  html[data-cwsp-native-shell=capacitor] .env-shell-app-menu__tile-icon[data-shape=shapeless][data-icon-display=glyph] ui-icon:not(.sd-icon-silhouette) {
    filter: none;
  }
  .env-shell-app-menu__tile:hover,
  .env-shell-app-menu__tile:focus-visible {
    background: color-mix(in oklab, var(--env-app-menu-accent, var(--color-primary, #60cdff)) 12%, transparent);
    outline: none;
  }
  .env-shell-app-menu__tile--dragging {
    opacity: 0.45;
  }
  html[data-app-menu-dragging] .env-shell-app-menu {
    pointer-events: none;
  }
  html[data-app-menu-dragging] .env-shell-app-menu__frame {
    opacity: 0;
    visibility: hidden;
  }
  .env-shell-app-menu__drag-ghost {
    position: fixed;
    z-index: calc(var(--env-z-shell-chrome, 2147483000) + 8);
    inset: 0 auto auto 0;
    display: grid;
    gap: 0.35rem;
    justify-items: center;
    inline-size: 4.5rem;
    pointer-events: none;
    will-change: transform;
  }
  .env-shell-app-menu__drag-ghost-icon {
    position: relative;
    display: grid;
    place-content: center;
    place-items: center;
    inline-size: 3rem;
    block-size: 3rem;
    padding: 0;
    aspect-ratio: 1/1;
    border-radius: 50%;
    border: none;
    background: light-dark(color-mix(in oklab, #e8eaed 72%, var(--wf-md-primary, var(--color-primary, #60cdff)) 28%), color-mix(in oklab, #111827 72%, var(--wf-md-primary, var(--color-primary, #60cdff)) 28%));
    box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(16px) saturate(1.35);
    -webkit-backdrop-filter: blur(16px) saturate(1.35);
    box-sizing: border-box;
    overflow: hidden;
    contain: layout style;
  }
  @supports (corner-shape: round) {
    .env-shell-app-menu__drag-ghost-icon {
      corner-shape: round;
    }
  }
  .env-shell-app-menu__drag-ghost-icon img[data-icon-pending],
  .env-shell-app-menu__drag-ghost-icon img[data-launcher-icon]:not([src]),
  .env-shell-app-menu__drag-ghost-icon ui-icon[data-icon-pending] {
    opacity: 0;
    visibility: hidden;
  }
  .env-shell-app-menu__drag-ghost-icon img[data-launcher-icon],
  .env-shell-app-menu__drag-ghost-icon .ui-ws-item-icon-img {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    object-position: center;
    pointer-events: none;
    border-radius: 0;
    transform: scale(1.28);
    transform-origin: center;
  }
  .env-shell-app-menu__drag-ghost-icon ui-icon[data-launcher-icon] {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    min-inline-size: 0;
    min-block-size: 0;
    max-inline-size: none;
    max-block-size: none;
    --icon-size: 100%;
    --icon-padding: 0px;
    pointer-events: none;
    transform: scale(1.28);
    transform-origin: center;
  }
  .env-shell-app-menu__drag-ghost-label {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font: 600 0.68rem/1.15 ui-sans-serif, system-ui, sans-serif;
    text-align: center;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  }
  /* Match SpeedDial \`.ui-ws-item-icon\` launcher tiles — shape plate + full-bleed bitmap. */
  .env-shell-app-menu__tile-icon {
    position: relative;
    display: grid;
    place-content: center;
    place-items: center;
    inline-size: 2.5rem !important;
    block-size: 2.5rem !important;
    min-inline-size: 2.5rem !important;
    min-block-size: 2.5rem !important;
    padding: 0 !important;
    aspect-ratio: 1/1 !important;
    border-radius: 50% !important;
    border: none;
    background: var(--env-app-menu-plate);
    box-shadow: 0 6px 24px -8px color-mix(in oklab, #000 38%, transparent);
    /* WHY: per-tile backdrop-filter re-blurs on every scroll frame. Plate fill is enough. */
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    box-sizing: border-box;
    overflow: hidden;
    color: var(--color-on-primary-container, var(--env-app-menu-ink));
    --icon-color: var(--color-on-primary-container, var(--env-app-menu-ink));
    /* WHY: \`.shaped\` stretch/fit-content + 1.5rem beat 50% — plate was not a disk. */
  }
  .env-shell-app-menu__tile-icon:not([data-shape]), .env-shell-app-menu__tile-icon[data-shape=circle] {
    aspect-ratio: 1/1 !important;
    border-radius: 50% !important;
  }
  @supports (corner-shape: round) {
    .env-shell-app-menu__tile-icon:not([data-shape]), .env-shell-app-menu__tile-icon[data-shape=circle] {
      corner-shape: round;
    }
  }
  .env-shell-app-menu__tile-icon[data-shape=squircle] {
    border-radius: 1.5rem !important;
  }
  @supports (corner-shape: squircle) {
    .env-shell-app-menu__tile-icon[data-shape=squircle] {
      corner-shape: unset;
    }
  }
  @supports (corner-shape: round) {
    .env-shell-app-menu__tile-icon[data-shape=squircle] {
      corner-shape: round;
    }
  }
  .env-shell-app-menu__tile-icon[data-shape=square] {
    border-radius: 12% !important;
  }
  @supports (corner-shape: square) {
    .env-shell-app-menu__tile-icon[data-shape=square] {
      corner-shape: square;
    }
  }
  .env-shell-app-menu__tile-icon[data-shape=shapeless] {
    overflow: visible !important;
    contain: none;
    background: transparent !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border-radius: 0 !important;
  }
  @supports (corner-shape: squircle) {
    .env-shell-app-menu__tile-icon[data-shape=shapeless] {
      corner-shape: unset;
    }
  }
  .env-shell-app-menu__tile-icon[data-shape=shapeless] img[data-launcher-icon],
  .env-shell-app-menu__tile-icon[data-shape=shapeless] .ui-ws-item-icon-img,
  .env-shell-app-menu__tile-icon[data-shape=shapeless] .env-shell-app-menu__tile-favicon,
  .env-shell-app-menu__tile-icon[data-shape=shapeless] ui-icon {
    object-fit: contain;
  }
  .env-shell-app-menu__tile-icon[data-shape=shapeless] img.sd-icon-silhouette,
  .env-shell-app-menu__tile-icon[data-shape=shapeless] ui-icon.sd-icon-silhouette {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    object-fit: contain;
    opacity: 0.4;
    filter: brightness(0) blur(6px);
    transform: translateY(10%);
  }
  .env-shell-app-menu__tile-icon[data-shape=shapeless] img[data-launcher-icon]:not(.sd-icon-silhouette),
  .env-shell-app-menu__tile-icon[data-shape=shapeless] .ui-ws-item-icon-img:not(.sd-icon-silhouette) {
    object-fit: contain;
    z-index: 2;
    filter: none;
  }
  .env-shell-app-menu__tile-icon[data-shape=shapeless][data-icon-display=glyph] ui-icon:not(.sd-icon-silhouette) {
    filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.4));
  }
  .env-shell-app-menu__tile-icon[data-shape=shapeless][data-icon-display=glyph] .sd-icon-silhouette {
    display: none;
  }
  .env-shell-app-menu__tile-icon img[data-icon-pending],
  .env-shell-app-menu__tile-icon img[data-launcher-icon]:not([src]),
  .env-shell-app-menu__tile-icon ui-icon[data-icon-pending] {
    opacity: 0;
    visibility: hidden;
  }
  .env-shell-app-menu__tile-icon img[data-launcher-icon],
  .env-shell-app-menu__tile-icon .ui-ws-item-icon-img[data-launcher-icon] {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: block;
    inline-size: 100%;
    block-size: 100%;
    max-inline-size: none;
    max-block-size: none;
    object-fit: cover;
    object-position: center;
    pointer-events: none;
    /* Plate clips to circle/squircle — don't square the bitmap itself. */
    border-radius: 0;
    transform: scale(var(--sd-item-icon-scale, var(--sd-launcher-icon-scale, 1.28)));
    transform-origin: center;
  }
  .env-shell-app-menu__tile-icon img[data-launcher-icon][data-icon-pack],
  .env-shell-app-menu__tile-icon .ui-ws-item-icon-img[data-launcher-icon][data-icon-pack] {
    transform: scale(var(--sd-item-icon-scale, var(--sd-launcher-icon-scale, 1.28)));
  }
  .env-shell-app-menu__tile-icon {
    /* Bookmark / non-launcher favicons — inset glyph-sized mark inside the plate. */
  }
  .env-shell-app-menu__tile-icon .ui-ws-item-icon-img:not([data-launcher-icon]),
  .env-shell-app-menu__tile-icon .env-shell-app-menu__tile-favicon:not([data-launcher-icon]) {
    position: relative;
    z-index: 1;
    display: block;
    inline-size: 1.75rem;
    block-size: 1.75rem;
    max-inline-size: 90%;
    max-block-size: 90%;
    object-fit: contain;
    object-position: center;
    pointer-events: none;
    border-radius: 4px;
  }
  .env-shell-app-menu__tile-icon {
    /* Phosphor glyphs — rem box; % --icon-size collapses in this plate. */
  }
  .env-shell-app-menu__tile-icon ui-icon {
    position: relative;
    z-index: 1;
    display: inline-grid !important;
    inline-size: 1.75rem !important;
    block-size: 1.75rem !important;
    min-inline-size: 1.75rem !important;
    min-block-size: 1.75rem !important;
    max-inline-size: 1.75rem !important;
    max-block-size: 1.75rem !important;
    --icon-size: 1.75rem;
    --icon-padding: 0px;
    --icon-color: currentColor;
    color: inherit;
    pointer-events: none;
  }
  .env-shell-app-menu__tile-icon ui-icon[data-launcher-icon] {
    position: absolute;
    inset: 0;
    inline-size: 100% !important;
    block-size: 100% !important;
    min-inline-size: 0 !important;
    min-block-size: 0 !important;
    max-inline-size: none !important;
    max-block-size: none !important;
    --icon-size: 100%;
    --icon-padding: 0px;
    pointer-events: none;
    z-index: 1;
    transform: scale(1.28);
    transform-origin: center;
  }
  .env-shell-app-menu__tile-label {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font: 500 0.68rem/1.15 ui-sans-serif, system-ui, sans-serif;
    word-break: break-word;
  }
  .env-shell-app-menu__empty {
    grid-column: 1/-1;
    margin: 0.5rem 0;
    text-align: center;
    opacity: 0.75;
    font: 400 0.85rem/1.3 ui-sans-serif, system-ui, sans-serif;
  }
  @keyframes env-app-menu-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  .env-shell-app-menu__pin-menu {
    position: fixed;
    z-index: calc(var(--env-z-shell-chrome, 2147483000) + 4);
    display: grid;
    gap: 0.25rem;
    min-inline-size: 10rem;
    padding: 0.35rem;
    border-radius: 10px;
    border: 1px solid light-dark(color-mix(in oklab, #000 12%, transparent), color-mix(in oklab, #fff 14%, transparent));
    background: var(--env-app-menu-surface);
    color: var(--env-app-menu-ink);
    box-shadow: 0 12px 32px -12px light-dark(rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0.45)), 0 2px 8px -2px light-dark(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.25));
    color-scheme: inherit;
  }
  .env-shell-app-menu__pin-action {
    justify-content: start;
    inline-size: 100%;
    text-align: start;
  }
}
/* COMPAT: Extension / embed hosts may set \`data-env-crx="1"\` and extend in their bundle. */
.env-shell-root[data-env-crx="1"] {
  isolation: isolate;
}

/*
 * Filename: capacitor-native.scss
 * FullPath: modules/projects/subsystem/shells/environment/scss/capacitor-native.scss
 * Change date and time: 23.09.35_23.08.2026
 * Reason for changes: Status inset fill matches tabs / explorer chrome (\`--color-surface-container\`).
 * FIND:theme-color
 */
html[data-cwsp-native-shell=capacitor],
html[data-cwsp-native-shell=capacitor] body {
  background: transparent;
  overflow: hidden !important;
  overscroll-behavior: none;
  --cwsp-native-safe-top: var(--env-native-safe-top, env(safe-area-inset-top, 0px));
  --cwsp-native-safe-bottom: var(--env-native-safe-bottom, env(safe-area-inset-bottom, 0px));
}

.env-shell-root[data-capacitor-native],
html[data-cwsp-native-shell=capacitor] .env-shell-root {
  /* System status bar is OS-owned — hide FL-UI footer/overlay status band. */
}
.env-shell-root[data-capacitor-native] .env-ui-statusbar,
.env-shell-root[data-capacitor-native] ui-statusbar.env-ui-statusbar,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-ui-statusbar,
html[data-cwsp-native-shell=capacitor] .env-shell-root ui-statusbar.env-ui-statusbar {
  display: none !important;
}
.env-shell-root[data-capacitor-native] .env-shell-chrome[data-status-overlay],
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-chrome[data-status-overlay] {
  --env-status-inset-top: 0px;
}
.env-shell-root[data-capacitor-native],
html[data-cwsp-native-shell=capacitor] .env-shell-root {
  --env-status-inset-top: 0px;
  /*
   * Mobile managed windows: flat full-bleed panel above Home dock (no DWM chrome gap).
   * Title spacer is suppressed via mount-ui-window \`data-no-titlebar\` on Capacitor mobile.
   */
}
.env-shell-root[data-capacitor-native] .env-shell-workspace > ui-window.env-ui-window[managed][data-mobile-max]:not([minimized]),
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace > ui-window.env-ui-window[managed][data-mobile-max]:not([minimized]) {
  --ui-win-radius: 0;
  box-shadow: none;
  border-radius: 0;
  /* WHY: status inset sits on this fill — must match tabs / explorer chrome, not wallpaper. */
  background: var(--color-surface-container-low, var(--ui-win-titlebar-bg, Canvas));
}
.env-shell-root[data-capacitor-native],
html[data-cwsp-native-shell=capacitor] .env-shell-root {
  /*
   * Flat mobile windows (\`data-no-titlebar\`): one inset on the slotted body — covers settings tabs,
   * markdown toolbar, explorer toolbar without per-view duplication.
   */
}
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed][data-no-titlebar]:not([minimized]) > .env-ui-window__body,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed][data-no-titlebar]:not([minimized]) > .env-ui-window__body {
  padding-block-start: var(--cwsp-native-safe-top);
  /* WHY: bottom inset is the OS 3-button / gesture pad — do not reserve it again. */
  padding-block-end: 0;
  box-sizing: border-box;
  background: var(--color-surface-container-low, var(--sv-surface-2, var(--ui-win-titlebar-bg, Canvas)));
}
.env-shell-root[data-capacitor-native],
html[data-cwsp-native-shell=capacitor] .env-shell-root {
  /*
   * Explorer view chain lives in ui-window light DOM (slotted \`.env-ui-window__body\`).
   * Shadow \`.content-handler\` rules cannot be targeted from here — stretch slotted body + descendants.
   */
}
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) > .env-ui-window__body,
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .env-ui-window__view-host,
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .wf-mounted-view.view-explorer,
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer,
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer__content,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) > .env-ui-window__body,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .env-ui-window__view-host,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .wf-mounted-view.view-explorer,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer__content {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  align-self: stretch;
  min-block-size: 0;
  min-inline-size: 0;
  block-size: 100%;
  inline-size: 100%;
  overflow: hidden;
  box-sizing: border-box;
}
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer {
  font-family: var(--font-family, var(--explorer-font-sans, system-ui, sans-serif));
  font-size: 0.875rem;
  line-height: 1.5;
  background: var(--color-surface-container-low, var(--color-surface-container-low, var(--view-bg, light-dark(#f7f8fc, #1a1d24))));
  color: var(--color-on-surface, var(--view-fg, light-dark(#1a1c1f, #e8eaed)));
  border: none;
  border-radius: 0;
}
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer ui-file-manager,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) .view-explorer ui-file-manager {
  flex: 1 1 auto;
  min-block-size: 0;
  min-inline-size: 0;
  block-size: 100%;
  inline-size: 100%;
  padding-block-end: 0;
  box-sizing: border-box;
}
.env-shell-root[data-capacitor-native],
html[data-cwsp-native-shell=capacitor] .env-shell-root {
  /*
   * Markdown viewer (\`cw-view-viewer\`): flex-fill only — top/bottom inset comes from \`.env-ui-window__body\`.
   */
}
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) cw-view-viewer[data-cw-view-host],
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) cw-view-viewer[data-cw-view-host] .cw-view-viewer-shell,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) cw-view-viewer[data-cw-view-host],
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) cw-view-viewer[data-cw-view-host] .cw-view-viewer-shell {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  align-self: stretch;
  min-block-size: 0;
  min-inline-size: 0;
  block-size: 100%;
  inline-size: 100%;
  overflow: hidden;
  box-sizing: border-box;
}
.env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) cw-view-viewer[data-cw-view-host] .view-viewer,
html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed]:not([minimized]) cw-view-viewer[data-cw-view-host] .view-viewer {
  flex: 1 1 auto;
  min-block-size: 0;
  min-inline-size: 0;
  block-size: 100%;
  inline-size: 100%;
  overflow: hidden;
  box-sizing: border-box;
}
.env-shell-root[data-capacitor-native],
html[data-cwsp-native-shell=capacitor] .env-shell-root {
  /* Coarse pointer: slightly taller list affordance (tokens pierce ui-file-manager shadow). */
}
@media screen and (pointer: coarse) and (hover: none) {
  .env-shell-root[data-capacitor-native] .env-shell-workspace ui-window.env-ui-window[managed] .view-explorer,
  html[data-cwsp-native-shell=capacitor] .env-shell-root .env-shell-workspace ui-window.env-ui-window[managed] .view-explorer {
    --explorer-row-height: 3rem;
  }
}

/*
 * FIND:high-refresh
 * PERF: settings covers the launcher. Skip the icon grid (plates + blur unders)
 * so the WebView is not compositing that layer at 90/120 Hz.
 * Capacitor landscape can exceed the 640px mobile-max query and still be full-bleed.
 */
.env-shell-workspace:has(ui-window[data-ui-window-view=settings][data-mobile-max]:not([minimized])) .speed-dial-grid[data-grid-layer=icons],
html[data-cwsp-native-shell=capacitor] .env-shell-workspace:has(ui-window[data-ui-window-view=settings]:not([minimized])) .speed-dial-grid[data-grid-layer=icons] {
  content-visibility: hidden;
  contain-intrinsic-size: 100% 100%;
}`})))()}function wt(){try{if(document.documentElement.dataset.cwspNativeShell===`capacitor`)return!0;let e=globalThis.Capacitor;return typeof e?.isNativePlatform==`function`&&!!e.isNativePlatform()}catch{return!1}}function $(){try{let e=new URLSearchParams(globalThis.location?.search||``);if(e.get(`native`)!==`1`&&e.get(`native`)!==`true`)return[];let t=(e.get(`view`)||``).trim().toLowerCase(),n=String(globalThis.location?.pathname||``).replace(/^\/+|\/+$/g,``).toLowerCase(),r=n.match(/^(cwsp|markdown|kvm)\/(.+)$/);r?.[2]&&(n=r[2]);let i=n.split(`/`)[0]||``,a=((i&&i!==`home`?i:t)||`explorer`).split(`/`)[0]||`explorer`;return!a||a===`home`?[`explorer`]:[a===`markdown`?`viewer`:a]}catch{return[]}}function Tt(e){let t=e||{};return t.native===1||t.native===`1`||t.native===!0||t.params?.native===`1`||t.params?.native===`true`}function Et(e,t){if(!$().includes(e)&&!Tt(t))return t||{};let n={...t||{}};return n.native=`1`,n.params={...n.params||{},native:`1`},n}async function Dt(){try{let e=await w(()=>import(`./launcher-state-Ll8bw_mc.js`).then(e=>(e.d(),e.p)),[],import.meta.url),t=e.speedDialItems;if(!t||typeof t.findIndex!=`function`)return;let n=!1;for(let e=t.length-1;e>=0;e--){let r=t[e],i=String(r?.meta?.view||``).toLowerCase(),a=String(r?.id||``).toLowerCase();(i===`airpad`||a.includes(`airpad`))&&(t.splice(e,1),n=!0)}n&&e.persistSpeedDialItems?.()}catch(e){console.warn(`[EnvironmentShell] speed-dial seed skipped`,e)}}function Ot(e){return new jt}var kt,At,jt;function Mt(){return(Mt=e((()=>{r(),m(),N(),T(),v(),j(),k(),S(),b(),ht(),yt(),xt(),Ct(),C(),ke(),kt={network:()=>w(()=>import(`./src-ClxpBFH2.js`),[],import.meta.url),settings:()=>w(()=>import(`./src-BobpqHQA.js`),[],import.meta.url),explorer:()=>w(()=>import(`./_cwsp-disabled-entry_view-explorer-7rS5kYtB.js`),[],import.meta.url),viewer:()=>w(()=>import(`./_cwsp-disabled-entry_view-viewer-BP2HAqAE.js`),[],import.meta.url),markdown:()=>w(()=>import(`./_cwsp-disabled-entry_view-viewer-BP2HAqAE.js`),[],import.meta.url),history:()=>w(()=>import(`./src-DI1YeziO.js`),[],import.meta.url),workcenter:()=>w(()=>import(`./_cwsp-disabled-entry_view-workcenter-CjWDQQoK.js`),[],import.meta.url),editor:()=>w(()=>import(`./_cwsp-disabled-entry_view-editor-CKcR1EzO.js`),[],import.meta.url),home:()=>w(()=>import(`./_cwsp-disabled-entry_view-home-CPzRAOjG.js`),[],import.meta.url)},At=[`home`,`network`,`settings`,`explorer`,`viewer`,`history`,`workcenter`,`editor`],jt=class extends ne{id=`environment`;name=`Environment`;layout={hasSidebar:!1,hasToolbar:!1,hasTabs:!1,supportsMultiView:!0,supportsWindowing:!0};workspaceEl=null;homeMountEl=null;windowLayer=null;chromeDispose=null;wallpaperLifecycleDispose=null;homeUnmount=null;shellActivityDispose=null;focusedTaskId=a(`home`);setFocusedTaskId=null;syncWindowTasks=null;navEcho=a(``);mqLabel=a(`desktop`);_monoNativeBoot=!1;_pendingHomeMount=null;createLayout(){return document.createElement(`div`)}getStylesheet(){return St}async mount(e){if(this.mounted){console.warn(`[${this.id}] Shell already mounted`);return}this.container=e,O(),ft(`/assets/wallpaper.jpg`),ke();try{await p(bt),h(bt)}catch(e){console.warn(`[EnvironmentShell] wf-demo tokens failed`,e)}let t=this.getStylesheet();if(t)try{await p(t),h(t)}catch(e){console.warn(`[EnvironmentShell] env shell styles failed`,e)}try{te()}catch{}try{document.documentElement.dataset.cwspSurface=`environment`}catch{}let n=Ae();n.className=`env-shell-root wf-demo-root`,n.setAttribute(`data-shell`,`environment`),n.setAttribute(`data-shell-system`,`task-tab`),n.style.gridColumn=`content-column`,n.style.gridRow=`content-row`,n.style.alignSelf=`stretch`,n.style.justifySelf=`stretch`,n.style.minInlineSize=`0`,n.style.minBlockSize=`0`,n.style.inlineSize=`100%`,n.style.blockSize=`100%`,n.style.pointerEvents=`auto`;let r=document.createElement(`div`);r.slot=A.underlying,r.className=`env-shell-wallpaper`,r.setAttribute(`data-env-wallpaper`,``);let i=document.createElement(`div`);i.className=`env-shell-workspace`,i.setAttribute(`data-shell-content`,``);let o=document.createElement(`div`);o.className=`env-shell-home-mount`,o.style.display=`flex`,o.style.flex=`1 1 auto`,o.style.flexDirection=`column`,o.style.alignSelf=`stretch`,o.style.minHeight=`0`,o.style.minWidth=`0`,i.appendChild(o),n.append(r,i),e.replaceChildren(n),this.rootElement=n,this.workspaceEl=i,this.homeMountEl=o,this.contentContainer=i,this.overlayContainer=n.overlayMount??n.shadowRoot?.querySelector?.(`[data-shell-overlays]`)??null,this.mounted=!0,this.shellActivityDispose=x(this.id);let s=wt();s&&(n.dataset.capacitorNative=``,document.documentElement.dataset.cwspNativeShell=document.documentElement.dataset.cwspNativeShell||`capacitor`);try{ee(),s&&ft(`/assets/wallpaper.jpg`),D(r);let e=()=>{if(document.visibilityState===`visible`)try{E()}catch{}};window.addEventListener(`pageshow`,e),document.addEventListener(`visibilitychange`,e),this.wallpaperLifecycleDispose=()=>{window.removeEventListener(`pageshow`,e),document.removeEventListener(`visibilitychange`,e)}}catch(e){console.warn(`[EnvironmentShell] wallpaper init failed`,e)}let c={};for(let e of At){if(e===`home`||!y(e)&&e!==`viewer`)continue;let t=kt[e];t&&(c[e]=t)}c.viewer&&(c.markdown=c.viewer);let l=matchMedia(`(max-width: 640px)`);this.mqLabel.value=l.matches?`mobile`:`desktop`,l.addEventListener(`change`,()=>{this.mqLabel.value=l.matches?`mobile`:`desktop`});let u=pt(n,{shell:{selectedPath:a(``),viewerStatus:a(``),navEcho:this.navEcho,mqLabel:this.mqLabel},introHtml:`<p><strong>CWSP environment</strong> — Speed Dial / desktop launcher. Views open in <code>ui-window</code>.</p>`,taskbar:{focusedTaskId:this.focusedTaskId,onHome:()=>this.focusHome(),onViewer:()=>{this.openInWindow(`viewer`)},onWindowTask:e=>{this.openInWindow(e)},onMinimizeWindow:e=>{let t=String(e||``).trim().toLowerCase();t&&this.windowLayer?.minimizeWindow?.(t)&&(this.setFocusedTaskId?.(`home`),this.focusedTaskId.value=`home`)},onCloseWindow:e=>{let t=String(e||``).trim().toLowerCase();t&&(this.windowLayer?.closeWindow?.(t),String(this.focusedTaskId.value||``)===t&&(this.setFocusedTaskId?.(`home`),this.focusedTaskId.value=`home`))}}});this.setFocusedTaskId=u.taskbar?.setFocusedTaskId??null,this.syncWindowTasks=u.taskbar?.syncWindowTasks??null,(document.documentElement.dataset.cwspShellRole===`launcher`||globalThis.__RS_SHELL_ROLE__===`launcher`)&&gt({navigateHome:()=>this.focusHome(),openAppMenu:()=>u.taskbar?.openAppMenu?.(),openAppMenuPage:()=>u.taskbar?.openAppMenuPage?.()??u.taskbar?.appMenu?.openPage?.(),closeAppMenu:()=>u.taskbar?.appMenu?.close(),isAppMenuOpen:()=>!!u.taskbar?.appMenu?.isOpen(),tryConsumeBack:()=>_()?g()!=null:u.taskbar?.isSwitcherOpen?.()?(u.taskbar.closeSwitcher?.(),!0):!1}),this.chromeDispose=()=>{u.disposeDevice(),u.taskbar?.dispose?.(),u.root.remove()};let d=$();this.windowLayer=ct(i,{overlayMountHost:n,environmentShellHost:n,viewLoaders:c,startNativeViewIds:d,viewTitles:{network:`Network`,settings:`Settings`,explorer:`Explorer`,viewer:`Markdown`,browser:`Browser`,history:`History`,workcenter:`Work Center`,editor:`Editor`},onTaskingChange:e=>{this.syncWindowTasks?.(e);let t=e.find(e=>e.focused);t&&this.setFocusedTaskId?.(t.id)}});let f={...this.windowLayer.shellContext,navigate:(e,t)=>{this.navEcho.value=`shell.navigate("${e}")`,this.routeView(String(e),t)},openView:(e,t)=>{this.navEcho.value=`shell.openView("${e}")`,this.routeView(String(e),t)},showMessage:e=>{this.showMessage(typeof e==`string`?e:String(e??``))}};if(Dt(),d.length>0){for(let e of d)this.openInWindow(e,{native:`1`,params:{native:`1`}});this._monoNativeBoot=!0,this._pendingHomeMount={homeMount:o,shellContext:{shellContext:f}}}else this.mountHomeDesktop(o,f)}mountHomeDesktop(e,t){Ye(()=>w(()=>import(`./_cwsp-disabled-entry_view-home-CPzRAOjG.js`),[],import.meta.url),e,{shellContext:t}).then(e=>{this.homeUnmount=e}).catch(t=>{console.warn(`[EnvironmentShell] home-view failed`,t),e.innerHTML=`<p style="color:#eee;padding:1rem;font-family:system-ui">Home view failed to load.</p>`})}ensureHomeMounted(){let e=this._pendingHomeMount;e&&!this.homeUnmount&&(this._pendingHomeMount=null,this._monoNativeBoot=!1,this.mountHomeDesktop(e.homeMount,e.shellContext.shellContext))}syncLauncherHomeAddressBar(){if(typeof location<`u`&&typeof history<`u`)try{let e=new URLSearchParams(location.search||``);e.set(`shell`,this.id),e.delete(`native`),e.delete(`view`);let t=e.toString()?`?${e.toString()}`:``,n=location.pathname||`/`,r=n.replace(/^\/+|\/+$/g,``).split(`/`)[0]?.toLowerCase()||``;new Set([`settings`,`explorer`,`viewer`,`markdown`,`network`,`history`,`workcenter`,`editor`]).has(r)&&(n=`/`);let i=`${n}${t}`;`${location.pathname}${location.search}`!==i&&history.replaceState({viewId:`home`,params:Object.fromEntries(e)},``,i)}catch{}}focusHome(){if(this.ensureHomeMounted(),typeof this.windowLayer?.minimizeAllWindows==`function`)this.windowLayer.minimizeAllWindows();else{for(let e of this.windowLayer?.listWindowTasks?.()??[])this.windowLayer?.minimizeWindow?.(e.id);this.windowLayer?.blurWindows?.()}this.setFocusedTaskId?.(`home`),this.focusedTaskId.value=`home`,this.currentView.value=`home`,this.syncLauncherHomeAddressBar();try{E()}catch{}}openInWindow(e,t){let n=String(e||``).trim().toLowerCase();if(!n||n===`airpad`)return;let r=Et(n,t);if(this.windowLayer?.shellContext.openView?.(n,r),Tt(r)){let e=()=>{this.windowLayer?.enterNative?.(n),this.preserveNativeDeepLink(n)};e(),requestAnimationFrame(e),setTimeout(e,0)}this.setFocusedTaskId?.(n===`markdown`?`viewer`:n),this.currentView.value=n}preserveNativeDeepLink(e){if(typeof location<`u`&&typeof history<`u`)try{let t=String(e||``).trim().toLowerCase();if(!t||t===`home`)return;let n=new URLSearchParams(location.search||``);n.set(`shell`,this.id),n.set(`native`,`1`),n.set(`view`,t);let r=`/${t}?${n.toString()}`;`${location.pathname}${location.search}${location.hash||``}`!==r&&history.replaceState({viewId:t,params:Object.fromEntries(n)},``,r)}catch{}}async routeView(e,t){let n=String(e||``).trim().toLowerCase();n&&n!==`airpad`&&(n===`home`?this.focusHome():this.openInWindow(n,t))}async navigate(e,t,n){let r=String(e||`home`).toLowerCase();if(r===`airpad`){this.showMessage(`AirPad view is disabled in environment shell`);return}if(r===`home`){let e=$();if(e.length){for(let n of e)this.openInWindow(n,{native:`1`,params:{native:`1`,...t||{}}});return}this.focusHome();return}let i={};try{i=Object.fromEntries(new URLSearchParams(location.search||``))}catch{i={}}let a={...i,...t||{}},o={params:a};(a.native===`1`||a.native===`true`||$().includes(r))&&(o.native=`1`,o.params={...a,native:`1`}),this.openInWindow(r,o)}unmount(){try{this.homeUnmount?.()}catch{}this.homeUnmount=null;try{this.windowLayer?.dispose()}catch{}this.windowLayer=null;try{this.chromeDispose?.()}catch{}this.chromeDispose=null;try{this.shellActivityDispose?.()}catch{}this.shellActivityDispose=null;try{this.wallpaperLifecycleDispose?.()}catch{}if(this.wallpaperLifecycleDispose=null,(document.documentElement.dataset.cwspShellRole===`launcher`||globalThis.__RS_SHELL_ROLE__===`launcher`)&&gt(null),this.mounted&&this.container&&this.rootElement)try{this.container.contains(this.rootElement)&&this.rootElement.remove()}catch{}this.rootElement=null,this.contentContainer=null,this.overlayContainer=null,this.workspaceEl=null,this.homeMountEl=null,this.container=null,this.mounted=!1}}})))()}export{Ot as n,Mt as r,jt as t};