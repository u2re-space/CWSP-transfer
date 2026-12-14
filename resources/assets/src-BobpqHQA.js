import{n as e}from"./rolldown-runtime-CGguqr29.js";import{d as t,m as n,p as r}from"./Assigned-DFU_R07l.js";import{C as i,Ln as a,Qr as o,W as s,fn as c}from"./style-lib-CAwnqrm7.js";import{L as l,M as u,P as d,a as f,j as p,r as m,t as h}from"./src-Crn87BS6.js";import{c as g,f as _,g as v,h as y,i as b,l as ee,m as te,r as x,s as ne,u as re}from"./ecosystem-skus-BG_UFEb1.js";import{d as ie,l as S,m as C,u as w}from"./ShareTargetGateway-D0a507kx.js";import{a as ae,c as T,d as E,f as oe,l as se,u as ce,y as le}from"./registry-De78YHVo.js";import{n as D,t as O}from"./preload-helper-AiMC83VM.js";import{n as ue,t as de}from"./templates-vKx7LiXL.js";import{c as fe,r as pe}from"./UnifiedMessaging-DMh2tV4t.js";import{r as me}from"./BootLoader-BrMTQlE3.js";import{B as he,K as ge}from"./airpad-cwsp-client-parity-B1poAyNq.js";import{_ as _e,a as ve,f as k,n as ye,o as be}from"./open-policy-B_cBsssu.js";import{a as xe,i as A,r as j,t as Se}from"./SettingsTypes-BN6Mca2u.js";import{c as Ce,o as we,t as Te}from"./process-ingress-Dl8YX-ZL.js";import{t as Ee,v as De}from"./remote-connection-runtime-0Udwpv0Z.js";import{a as Oe,c as ke,i as Ae,n as je,o as Me,r as Ne,s as Pe}from"./Settings-D0OuSnQn.js";import{c as Fe,l as Ie,n as Le,o as Re,r as ze,s as Be,u as Ve}from"./Theme-CpKAtG7t.js";import{n as He,r as Ue}from"./capacitor-permissions-C6hOW201.js";import{i as We,r as Ge}from"./capacitor-settings-permissions-BVNnBKLG.js";import{a as Ke,c as qe,d as Je,f as Ye,i as Xe,l as Ze,m as Qe,n as $e,o as et,p as tt,r as nt,s as rt,u as it}from"./web-C4yBFayY.js";import{a as at,c as ot,d as st,f as ct,h as lt,i as ut,l as dt,m as ft,n as pt,o as mt,p as ht,r as gt,s as _t,u as vt,x as yt}from"./shells-wTmEWklB.js";import{D as bt,T as xt,i as M,n as St,r as Ct,t as wt}from"./src-B1iiEqnK.js";import{a as Tt,c as Et,i as Dt,n as Ot,o as kt,r as At,s as jt}from"./CustomInstructions-CeXPAQQT.js";import{i as Mt,n as Nt,r as Pt}from"./admin-doors-CEe04315.js";import{n as Ft,r as It}from"./channel-actions-gEL9WREO.js";var Lt;function Rt(){return(Rt=e((()=>{wt(),h(),Lt=class extends xt{__options;__initialized=!1;__viewChannel=null;set options(e){this.__options=e}get options(){return this.__options}get viewChannel(){return this.__viewChannel||=new EventTarget,this.__viewChannel}dispatchViewChannel(e,t,n){return this.viewChannel.dispatchEvent(new CustomEvent(e,{...n,detail:t}))}subscribeViewChannel(e,t){let n=this.viewChannel;return n.addEventListener(e,t),()=>n.removeEventListener(e,t)}viewInitialize(){let e=this.options;return e?.initializator?.call?.(this,this,e),this}constructor(){super()}onInitialize(){return super.onInitialize?.call?.(this),this?.viewInitialize?.call?.(this),this}},Lt=bt([d(`cw-view-base`)],Lt)})))()}var zt,Bt,Vt,Ht;function Ut(){return(Ut=e((()=>{zt=e=>{let t=Number.parseInt(getComputedStyle(e).tabSize||`4`,10);return` `.repeat(t===2?2:4)},Bt=(e,t)=>{if(e instanceof HTMLTextAreaElement){let n=e.selectionStart??0,r=e.selectionEnd??n;return e.setRangeText(t,n,r,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0})),!0}return e.isContentEditable?(e.focus(),document.execCommand(`insertText`,!1,t)):!1},Vt=e=>{let t=e.closest(`pre[data-raw-target], .code-highlight-host, pre, [data-raw-target]`);return t instanceof HTMLElement?t:e},Ht=e=>{if(!(e instanceof HTMLTextAreaElement||e.isContentEditable))return()=>void 0;let t=Vt(e),n=()=>{e instanceof HTMLTextAreaElement&&(e.tabIndex=0),document.activeElement!==e&&e.focus({preventScroll:!0})},r=()=>{e instanceof HTMLTextAreaElement&&(e.tabIndex=-1),e.blur(),t!==e&&(t.hasAttribute(`tabindex`)||(t.tabIndex=0),t.focus({preventScroll:!0}))},i=t=>{t.defaultPrevented||t.altKey||t.metaKey||t.ctrlKey||(t.key===`Escape`?(t.preventDefault(),r()):t.key!==`Tab`||t.shiftKey||(t.preventDefault(),Bt(e,zt(e))))},a=t=>{t.defaultPrevented||t.altKey||t.metaKey||t.ctrlKey||t.key===`Enter`&&(t.composedPath().includes(e)||(t.preventDefault(),n()))},o=()=>{n()};return e.addEventListener(`keydown`,i),t.addEventListener(`keydown`,a),t.addEventListener(`pointerdown`,o),()=>{e.removeEventListener(`keydown`,i),t.removeEventListener(`keydown`,a),t.removeEventListener(`pointerdown`,o),e instanceof HTMLTextAreaElement&&e.tabIndex<0&&(e.tabIndex=0)}}})))()}var Wt,Gt,Kt,qt,N,Jt,P,Yt,Xt,F,Zt,I,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn;function mn(){return(mn=e((()=>{u(),Ut(),Ct(),D(),Wt=new WeakMap,Gt=null,Kt=()=>Gt||(Gt=Promise.all([O(()=>import(`./common-BzDMf8fG.js`),[],import.meta.url),O(()=>import(`./json-D4ryKLMI.js`),[],import.meta.url)]).then(([e,t])=>{let n=e.default??e;return!n.getLanguage(`json`)&&t&&n.registerLanguage&&n.registerLanguage(`json`,t.default??t),n}).catch(e=>(console.warn(`[code-highlight] highlight.js failed to load`,e),null)),Gt),qt=e=>{let t=e.getAttribute(`data-language`)||e.getAttribute(`data-lang`)||``;if(t)return M(t);let n=String(e.className||``).match(/(?:^|\s)language-([\w.+#-]+)/);if(n?.[1])return n[1];let r=e.closest(`pre`);return M(r?.getAttribute(`data-language`)||r?.getAttribute(`data-lang`))},N=(e,t)=>{if(!t)return;e.setAttribute(St,t),e.classList.add(`language-${t}`);let n=e.closest(`pre`);n&&!n.getAttribute(`data-language`)&&n.setAttribute(St,t)},Jt=e=>e instanceof HTMLTextAreaElement?e.value||e.placeholder||``:e.textContent??``,P=e=>e instanceof HTMLTextAreaElement&&!e.value&&!!e.placeholder,Yt=e=>{if(!e)return 1;let t=e.split(`
`);return t.at(-1)===``?Math.max(1,t.length-1):t.length},Xt=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),F=async(e,t)=>{let n=await Kt();if(!n)return{html:Xt(e),language:t};if(t&&n.getLanguage(t))return{html:n.highlight(e,{language:t,ignoreIllegals:!0}).value,language:t};let r=n.highlightAuto(e);return{html:r.value,language:r.language||t||``}},Zt=globalThis.Highlight,I=globalThis.CSS?.highlights,Qt=new Map,$t=new WeakMap,en=()=>typeof Zt==`function`&&!!I,tn=e=>{if(!en()||!Zt||!I)return null;let t=Qt.get(e);return t||(t=new Zt,Qt.set(e,t),I.set(e,t)),t},nn=e=>{let t=[],n=e=>{if(e.nodeType===Node.TEXT_NODE)t.push(e);else for(let t of e.childNodes)n(t)};return n(e),t},rn=(e,t,n)=>{if(n<=t||!e.length)return null;let r=0,i=null,a=0,o=null,s=0;for(let c of e){let e=c.data.length;if(!i&&t<=r+e&&(i=c,a=Math.max(0,t-r)),n<=r+e){o=c,s=Math.max(0,n-r);break}r+=e}if(!i||!o)return null;let c=document.createRange();return c.setStart(i,Math.min(a,i.data.length)),c.setEnd(o,Math.min(s,o.data.length)),c},an=e=>{for(;e;){let t=Array.from(e.classList).find(e=>e.startsWith(`hljs-`));if(t)return t;e=e.parentElement}return``},on=e=>{let t=$t.get(e);if(t?.length){for(let e of t)for(let t of Qt.values())try{t.delete(e)}catch{}$t.set(e,[])}},sn=(e,t)=>{if(on(e),!en()||!t||e instanceof HTMLTextAreaElement)return;let n=document.createElement(`div`);n.innerHTML=t;let r=nn(e);if(!r.length)return;let i=[],a=0,o=e=>{if(e.nodeType===Node.TEXT_NODE){let t=e.textContent?.length??0,n=an(e.parentElement);if(n&&t){let e=rn(r,a,a+t),o=e?tn(n):null;e&&o&&(o.add(e),i.push(e))}a+=t}else for(let t of e.childNodes)o(t)};o(n),$t.set(e,i)},cn=()=>{try{if(typeof document<`u`&&document.documentElement.dataset.cwspNativeShell===`capacitor`)return!0;let e=globalThis.Capacitor;return typeof e?.isNativePlatform==`function`&&e.isNativePlatform()}catch{return!1}},ln=()=>{if(cn())return!0;try{return/Android/i.test(String(navigator.userAgent||``))}catch{return!1}},un=e=>e instanceof HTMLTextAreaElement||e.isContentEditable,dn=(e,t)=>{let n=document.createElement(`div`);n.className=`code-highlight-overlay`;let r=null;t&&(r=document.createElement(`div`),r.className=`code-highlight-overlay__gutter`,r.textContent=Array.from({length:e},(e,t)=>String(t+1)).join(`
`),n.append(r));let i=document.createElement(`div`);return i.className=`code-highlight-overlay__paint`,n.append(i),{overlay:n,paint:i,gutter:r}},fn=(e,t={})=>{Wt.get(e)?.disconnect();let n=M(t.language||qt(e));N(e,n);let r=Jt(e),i=Yt(r),a=t.lineNumbers!==!1&&i>1,o=String(i).length;(e?.parentElement?.style??e.style)?.setProperty(`--code-gutter`,a?`calc(${o} * 1ch + 0.75rem)`:`0px`),e?.classList?.add(`code-highlight-source`),e.style.whiteSpace=`pre`,e.style.wordBreak=`normal`,e.style.overflowWrap=`normal`,e instanceof HTMLTextAreaElement||(e.style.display=`block`,e.style.backgroundColor=`transparent`);let s=un(e),c=ln()&&s,l=cn()&&!s;l&&e.classList.add(`code-highlight-inplace`),c&&e.classList.add(`code-highlight-source-only`);let{overlay:u,paint:d,gutter:f}=dn(i,a);(l||c)&&d.remove();let m=!c&&(a||!l)?p(e,u,{paint:l?u:d,scroller:e instanceof HTMLTextAreaElement?e:e.closest(`pre`)}):null;c&&(u.remove(),(e.parentElement?.style??e.style).setProperty(`--code-gutter`,`0px`));let h=async()=>{if(c){e.classList.remove(`code-highlight-painted`);let n=M(t.language||qt(e));N(e,n);let r=await F(Jt(e),n);r.language&&r.language!==n&&N(e,r.language),cn()||sn(e,r.html);return}let n=Jt(e),r=M(t.language||qt(e)),i=Yt(n),a=t.lineNumbers!==!1&&i>1;(e?.parentElement?.style??e.style)?.setProperty(`--code-gutter`,a?`calc(${String(i).length} * 1ch + 0.75rem)`:`0px`),f&&(f.textContent=Array.from({length:i},(e,t)=>String(t+1)).join(`
`),f.hidden=!a);let o=await F(n,r);o.language&&o.language!==r&&N(e,o.language);let s=l?e:d;s.innerHTML=o.html,n&&(s.textContent?.length??0)<Math.max(1,Math.floor(n.length*.5))&&(s.textContent=n),e.classList.toggle(`code-highlight-painted`,!l&&(d.textContent?.length??0)>0),e.classList.toggle(`code-highlight-placeholder`,P(e)),m?.updateMetrics(),m?.syncScroll()},g=()=>{h()};e.addEventListener(`input`,g);let _=Ht(e),v={overlay:m?.overlay??u,paint:l?e:d,updateMetrics:m?.updateMetrics??(()=>void 0),syncScroll:m?.syncScroll??(()=>void 0),updatePaint:h,disconnect:()=>{e.removeEventListener(`input`,g),_(),on(e),e.classList.remove(`code-highlight-painted`,`code-highlight-inplace`,`code-highlight-source-only`,`code-highlight-placeholder`),l&&(e.textContent=e.textContent??``),m?.disconnect(),u.remove(),Wt.delete(e)}};return Wt.set(e,v),h(),v},pn=e=>{if(!e||typeof document>`u`)return;let t=e.querySelectorAll(`textarea[data-language], textarea.code-highlight-source`);for(let e of t)e instanceof HTMLTextAreaElement&&fn(e,{language:e.getAttribute(`data-language`)||void 0,lineNumbers:!1})}})))()}function hn(){return(hn=e((()=>{})))()}var gn,_n,vn,yn,bn;function xn(){return(xn=e((()=>{a(),hn(),gn=`data-settings-view-css`,_n=e=>c(String(e||``),`settings-view`),vn=`
.view-settings{display:grid!important;grid-template-rows:auto minmax(0,1fr) auto!important;grid-template-columns:minmax(0,1fr)!important;inline-size:100%!important;block-size:100%!important;min-block-size:0!important;overflow:hidden!important;pointer-events:auto!important;container-type:inline-size}
.view-settings .settings-screen__top{display:flex!important;flex-direction:column!important;align-items:stretch!important;inline-size:100%!important;max-inline-size:100%!important;min-inline-size:0!important;pointer-events:auto!important}
.view-settings .settings-tab-actions{display:flex!important;flex-wrap:nowrap!important;inline-size:100%!important;max-inline-size:100%!important;min-inline-size:0!important;overflow-x:auto!important;overflow-y:hidden!important;pointer-events:auto!important}
.view-settings .settings-screen__body{display:flex!important;flex-direction:column!important;min-block-size:0!important;overflow:auto!important;-webkit-overflow-scrolling:touch;pointer-events:auto!important}
.view-settings .settings-screen__body>[data-tab-panel]:not(.is-active),.view-settings .settings-screen__body>[data-tab-panel][hidden]{display:none!important}
.view-settings .settings-screen__body>[data-tab-panel].is-active:not([hidden]){display:flex!important;flex-direction:column!important;gap:.75rem!important;pointer-events:auto!important}
.view-settings .field,.view-settings .form-input,.view-settings .form-select,.view-settings .btn,.view-settings .card{pointer-events:auto!important}
.view-settings .settings-tab-btn{pointer-events:auto!important;cursor:pointer!important;flex:0 0 auto!important}
`,yn=e=>{if(e&&!e.classList?.contains(`view-settings`)||typeof document>`u`)return;if(document.head?.querySelector(`style[${gn}]`)){e&&s(e);return}let t=_n(`/*
 * Overlay syntax paint + CSS Custom Highlight selection.
 *
 * FIND:code-highlight
 * WHY: Syntax colors are a fixed light-dark() palette. Chrome tokens
 * (\`--color-primary\`) and \`color-mix\` with \`CanvasText\` resolve to navy/black
 * on the code background. \`::highlight(code-selection)\` mirrors host selection.
 */
@layer components {
  .code-highlight-overlay {
    display: block;
    pointer-events: none;
    user-select: none;
    overflow: hidden;
    margin: 0;
    padding: 0;
    /* WHY: gutter lives on the host; JS copies that padding. A second gutter here wraps earlier. */
    box-sizing: border-box;
    color-scheme: inherit;
    color: light-dark(#1f2328, #e6edf3);
    -webkit-text-fill-color: currentColor;
    white-space: pre;
    tab-size: 4;
    z-index: 1;
    visibility: visible;
    opacity: 1;
  }
  .code-highlight-overlay,
  .code-highlight-overlay__gutter,
  .code-highlight-overlay__paint,
  .code-highlight-overlay__paint * {
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    font-style: inherit;
    font-stretch: inherit;
    font-variant: inherit;
    font-variant-ligatures: none;
    font-feature-settings: "liga" 0, "clig" 0, "calt" 0, "dlig" 0;
    font-kerning: none;
    font-variation-settings: inherit;
    line-height: max(1.35em, var(--code-line-height, 1.45));
    letter-spacing: inherit;
    word-spacing: inherit;
    tab-size: inherit;
    text-rendering: inherit;
    font-synthesis: none;
    -webkit-text-fill-color: currentColor;
  }
  .code-highlight-overlay__gutter {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    inline-size: var(--code-gutter, 0px);
    text-align: end;
    padding-inline-end: 0.5rem;
    box-sizing: border-box;
    color: light-dark(#656d76, #8b949e);
    white-space: pre;
    overflow: hidden;
    user-select: none;
    pointer-events: none;
  }
  .code-highlight-overlay__paint {
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    white-space: inherit;
    word-break: inherit;
    overflow-wrap: inherit;
    overflow: visible;
  }
  pre:has(> .code-highlight-overlay),
  .code-highlight-host:has(> .code-highlight-overlay) {
    position: relative;
  }
  /* WHY: Capacitor inplace/source-only has no overlay sibling. Overlay-gated
   * \`display:block\` never applied, so \`code\` stayed inline and normalize
   * \`--color-bg-alt\` painted a chip per line box. */
  pre > code,
  pre > .code-highlight-source,
  .code-highlight-source:not(textarea),
  .code-highlight-inplace,
  .code-highlight-source-only {
    display: block !important;
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none;
    border-radius: 0;
    white-space: pre;
    word-break: normal;
    overflow-wrap: normal;
    line-height: max(1.35em, var(--code-line-height, 1.45));
    padding-inline-start: var(--code-gutter, 0px);
    font-variant-ligatures: none;
    font-kerning: none;
    font-feature-settings: "liga" 0, "clig" 0, "calt" 0, "dlig" 0;
    caret-color: light-dark(#1f2328, #e6edf3);
  }
  /* INVARIANT: never hide source unless overlay paint has glyphs. */
  pre:has(> .code-highlight-painted + .code-highlight-overlay) > code.code-highlight-painted,
  .code-highlight-source.code-highlight-painted:has(+ .code-highlight-overlay),
  .code-highlight-host > .code-highlight-source.code-highlight-painted {
    color: transparent;
    -webkit-text-fill-color: transparent;
  }
  .code-highlight-source.code-highlight-placeholder + .code-highlight-overlay,
  .code-highlight-host > .code-highlight-source.code-highlight-placeholder + .code-highlight-overlay {
    opacity: 0.62;
  }
  /* WHY: \`currentColor\` fill on the host inherits as a computed color and
   * flattens every hljs span to one ink. Only source-only (no spans) may
   * pin fill; inplace tokens set fill on themselves. */
  .code-highlight-source.code-highlight-source-only {
    color: #e6edf3;
    color: light-dark(#1f2328, #e6edf3);
  }
  .code-highlight-source.code-highlight-inplace {
    color: #e6edf3;
    color: light-dark(#1f2328, #e6edf3);
    -webkit-text-fill-color: unset;
  }
  /* WHY: hljs bold/italic changes advance width vs the plain source caret. */
  .code-highlight-overlay__paint,
  .code-highlight-overlay__paint * {
    font-weight: 400;
    font-style: normal;
    font-synthesis: none;
  }
  pre:has(> .code-highlight-overlay) > code:not(.code-highlight-inplace)::selection,
  .code-highlight-source:not(.code-highlight-inplace)::selection {
    background-color: color-mix(in oklab, #79c0ff 32%, transparent);
    color: transparent;
    -webkit-text-fill-color: transparent;
  }
  pre[data-language]:not([data-language=""]) {
    position: relative;
  }
  pre[data-language]:not([data-language=""])::after {
    content: attr(data-language);
    position: absolute;
    inset-block-start: 0.35rem;
    inset-inline-end: 0.5rem;
    z-index: 2;
    padding: 0.1em 0.45em;
    border-radius: var(--radius-xs, 4px);
    font-family: var(--md-font-sans, var(--font-family, sans-serif));
    font-size: 0.7em;
    line-height: 1.2;
    letter-spacing: 0.02em;
    text-transform: lowercase;
    color: light-dark(#656d76, #8b949e);
    background: color-mix(in oklab, var(--md-bg-code, var(--view-code-bg, Canvas)) 70%, transparent);
    pointer-events: none;
  }
  .code-highlight-overlay [class^=hljs-],
  .code-highlight-overlay [class*=" hljs-"],
  .code-highlight-inplace [class^=hljs-],
  .code-highlight-inplace [class*=" hljs-"] {
    /* WHY: Capacitor WebView paints fill, not \`color\`, on inherited text. */
    -webkit-text-fill-color: currentColor;
  }
  .code-highlight-overlay .hljs-comment,
  .code-highlight-overlay .hljs-quote,
  .code-highlight-inplace .hljs-comment,
  .code-highlight-inplace .hljs-quote {
    color: #8b949e;
    color: light-dark(#656d76, #8b949e);
  }
  .code-highlight-overlay .hljs-keyword,
  .code-highlight-overlay .hljs-selector-tag,
  .code-highlight-overlay .hljs-literal,
  .code-highlight-overlay .hljs-built_in,
  .code-highlight-inplace .hljs-keyword,
  .code-highlight-inplace .hljs-selector-tag,
  .code-highlight-inplace .hljs-literal,
  .code-highlight-inplace .hljs-built_in {
    color: #79c0ff;
    color: light-dark(#0550ae, #79c0ff);
  }
  .code-highlight-overlay .hljs-string,
  .code-highlight-overlay .hljs-addition,
  .code-highlight-overlay .hljs-attr,
  .code-highlight-inplace .hljs-string,
  .code-highlight-inplace .hljs-addition,
  .code-highlight-inplace .hljs-attr {
    color: #a5d6ff;
    color: light-dark(#0a3069, #a5d6ff);
  }
  .code-highlight-overlay .hljs-number,
  .code-highlight-overlay .hljs-variable,
  .code-highlight-overlay .hljs-template-variable,
  .code-highlight-overlay .hljs-type,
  .code-highlight-inplace .hljs-number,
  .code-highlight-inplace .hljs-variable,
  .code-highlight-inplace .hljs-template-variable,
  .code-highlight-inplace .hljs-type {
    color: #3fb950;
    color: light-dark(#116329, #3fb950);
  }
  .code-highlight-overlay .hljs-title,
  .code-highlight-overlay .hljs-title.function_,
  .code-highlight-overlay .hljs-section,
  .code-highlight-overlay .hljs-name,
  .code-highlight-inplace .hljs-title,
  .code-highlight-inplace .hljs-title.function_,
  .code-highlight-inplace .hljs-section,
  .code-highlight-inplace .hljs-name {
    color: #79c0ff;
    color: light-dark(#0550ae, #79c0ff);
  }
  .code-highlight-overlay .hljs-property,
  .code-highlight-overlay .hljs-attribute,
  .code-highlight-overlay .hljs-selector-class,
  .code-highlight-overlay .hljs-selector-id,
  .code-highlight-inplace .hljs-property,
  .code-highlight-inplace .hljs-attribute,
  .code-highlight-inplace .hljs-selector-class,
  .code-highlight-inplace .hljs-selector-id {
    color: #7ee787;
    color: light-dark(#116329, #7ee787);
  }
  .code-highlight-overlay .hljs-meta,
  .code-highlight-overlay .hljs-doctag,
  .code-highlight-overlay .hljs-punctuation,
  .code-highlight-overlay .hljs-operator,
  .code-highlight-overlay .hljs-tag,
  .code-highlight-inplace .hljs-meta,
  .code-highlight-inplace .hljs-doctag,
  .code-highlight-inplace .hljs-punctuation,
  .code-highlight-inplace .hljs-operator,
  .code-highlight-inplace .hljs-tag {
    color: #c9d1d9;
    color: light-dark(#656d76, #c9d1d9);
  }
  .code-highlight-overlay .hljs-deletion,
  .code-highlight-inplace .hljs-deletion {
    color: #ffa198;
    color: light-dark(#cf222e, #ffa198);
  }
  .code-highlight-overlay .hljs-emphasis,
  .code-highlight-overlay .hljs-strong,
  .code-highlight-inplace .hljs-emphasis,
  .code-highlight-inplace .hljs-strong {
    color: inherit;
  }
}
@layer overrides {
  ::highlight(code-selection) {
    background-color: color-mix(in oklab, #79c0ff 32%, transparent);
    color: inherit;
  }
  /* WHY: Android RAW is source-only (no overlay / no innerHTML). Token ink
   * is CSS Custom Highlight on the plain text node — caret stays synced. */
  ::highlight(hljs-comment),
  ::highlight(hljs-quote) {
    color: #8b949e;
  }
  ::highlight(hljs-keyword),
  ::highlight(hljs-selector-tag),
  ::highlight(hljs-literal),
  ::highlight(hljs-built_in),
  ::highlight(hljs-title),
  ::highlight(hljs-section),
  ::highlight(hljs-name) {
    color: #79c0ff;
  }
  ::highlight(hljs-string),
  ::highlight(hljs-addition),
  ::highlight(hljs-attr) {
    color: #a5d6ff;
  }
  ::highlight(hljs-number),
  ::highlight(hljs-variable),
  ::highlight(hljs-template-variable),
  ::highlight(hljs-type) {
    color: #3fb950;
  }
  ::highlight(hljs-property),
  ::highlight(hljs-attribute),
  ::highlight(hljs-selector-class),
  ::highlight(hljs-selector-id) {
    color: #7ee787;
  }
  ::highlight(hljs-meta),
  ::highlight(hljs-doctag),
  ::highlight(hljs-punctuation),
  ::highlight(hljs-operator),
  ::highlight(hljs-tag) {
    color: #c9d1d9;
  }
  ::highlight(hljs-deletion) {
    color: #ffa198;
  }
  /* WHY: screen paint is a transparent source + overlay. Print drops the
   * overlay and must show the source glyphs or fenced/RAW blocks are blank. */
  @media print {
    .code-highlight-overlay {
      display: none !important;
    }
    pre:has(> .code-highlight-overlay) > code,
    .code-highlight-source,
    .code-highlight-source.code-highlight-painted,
    .code-highlight-host > .code-highlight-source,
    pre[data-raw-target] > code {
      color: #111 !important;
      -webkit-text-fill-color: #111 !important;
    }
  }
}
/* Settings view — self-contained stylesheet.
 * INVARIANT: Works inside open shadow roots: no reliance on \`html:has(...)\`, \`:root:has(...)\`,
 * or \`html[data-active-view]\` for paint. Uses inherited \`color-scheme\` + \`light-dark()\` fallbacks
 * wherever \`--color-*\` Veela tokens are absent on first paint.
 * WHY: Lock \`color-scheme\` to app theme so fallbacks do not follow OS while Veela is light.
 *
 * NOTE: \`--sv-*\` are a view-specific semantic layer DERIVED from canonical \`--color-*\`
 * (source of truth: veela \`core/misc/_tokens.scss\`). The \`light-dark()\` fallbacks are kept
 * for shadow-DOM self-sufficiency when veela is not loaded — do not remove.
 */
@layer components {
  /* Light DOM (md.u2re.space) + host-context for open shadow shells. */
  :is(html[data-theme=light] .view-settings, :host-context(html[data-theme=light]) .view-settings) {
    color-scheme: light only;
    /* WHY: Force readable labels even if an ancestor still carries dark on-surface. */
    --sv-bg: var(--color-surface, --u2-color-mod(var(--base-color, #5a7fff), 40));
    --sv-fg: var(--color-on-surface, --u2-color-mod(var(--base-color, #5a7fff), 900));
    --sv-muted: var(--color-on-surface-variant, --u2-color-mod(var(--base-color, #5a7fff), 700));
    --sv-outline: var(--color-outline-variant, --u2-color-mod(var(--base-color, #5a7fff), 400));
    --sv-surface-1: var(--color-surface, --u2-color-mod(var(--base-color, #5a7fff), 10));
    --sv-surface-2: var(--color-surface-container-low, --u2-color-mod(var(--base-color, #5a7fff), 10));
  }
  :is(html[data-theme=dark] .view-settings, :host-context(html[data-theme=dark]) .view-settings) {
    color-scheme: dark only;
    --sv-bg: var(--color-surface, --u2-color-mod(var(--base-color, #5a7fff), 1000));
    --sv-fg: var(--color-on-surface, --u2-color-mod(var(--base-color, #5a7fff), 100));
    --sv-muted: var(--color-on-surface-variant, --u2-color-mod(var(--base-color, #5a7fff), 280));
    --sv-outline: var(--color-outline-variant, --u2-color-mod(var(--base-color, #5a7fff), 640));
    --sv-surface-1: var(--color-surface, --u2-color-mod(var(--base-color, #5a7fff), 900));
    --sv-surface-2: var(--color-surface-container-low, --u2-color-mod(var(--base-color, #5a7fff), 960));
  }
  .view-settings {
    color-scheme: inherit;
    padding: 0px;
    margin: 0px;
    /* ── semantic tokens: simple defaults owned by veela \`core/misc/_tokens.scss\`
     * (\`--sv-bg/fg/muted/outline/surface-1/surface-2/primary/danger/divider/ring\`).
     * Only the complex derived tokens that depend on \`--sv-primary\` stay local.
     * Use sites carry \`var(--sv-*, light-dark(...))\` fallbacks for shadow-DOM
     * self-sufficiency when veela is not loaded.
     */
    --base-color-neutralized: color-mix(in oklab, var(--base-color) 60%, gray);
    /*
     * WHY: Wallpaper seed mid-L teal reads dull as solid CTA fill on dark chrome.
     * Brighten filled tabs/Save via --u2-color-mod (light index on dark scheme).
     */
    --sv-accent: light-dark(
        --u2-color-mod(oklch(from var(--sv-primary, #5a7fff) calc(l * 1.6) calc(c * 2) h), 600),
        --u2-color-mod(oklch(from var(--sv-primary, #5a7fff) calc(l * 1.6) calc(c * 2) h), 400)
    );
    --sv-on-primary: var(
        --color-on-primary,
        light-dark(
            --u2-color-mod(var(--sv-primary, #5a7fff), 10),
            --u2-color-mod(var(--sv-primary, #5a7fff), 990)
        )
    );
    --sv-elev: 0 2px 14px color-mix(in oklab, var(--sv-fg, light-dark(#12151a, #e8edf2)) 5%, transparent);
    /* Derived from \`--sv-outline\` (kept local — complex use-site fallback). */
    --sv-divider: color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 35%, transparent);
    --sv-ring: color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 55%, transparent);
    box-sizing: border-box;
    display: grid !important;
    grid-template-rows: minmax(0, max-content) minmax(0, 1fr) minmax(0, max-content);
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    inline-size: 100%;
    block-size: 100%;
    max-block-size: 100%;
    min-block-size: 0;
    overflow: hidden;
    text-align: start;
    /* WHY: @container rules below must size against the view, not a collapsed tab strip. */
    container-type: inline-size;
    container-name: settings-view;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    background-color: var(--sv-surface-2, light-dark(#ffffff, #171c24));
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    /*
     * WHY: ui-window host can carry \`pointer-events: none\` (setVisible / hidden-window) or
     * inherit it from a constructed sheet; pin \`auto\` on the view root so embedded settings
     * tabs + body stay clickable even when the host chain is temporarily non-interactive.
     */
    pointer-events: auto;
    touch-action: pan-x pan-y;
  }
  .view-settings *,
  .view-settings *::before,
  .view-settings *::after {
    box-sizing: border-box;
  }
  .view-settings :where(select, input, textarea, option, button) {
    pointer-events: auto;
    font-family: inherit;
  }
  .view-settings textarea {
    container-type: inline-size;
    resize: vertical;
    inline-size: 100%;
    max-inline-size: 100%;
  }
  .view-settings h2,
  .view-settings h3 {
    margin: 0;
    text-align: start;
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
  }
  .view-settings h2 {
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    padding-block: 0.5rem;
    margin: 0px;
    text-align: center;
  }
  .view-settings h3 {
    font-size: 1.2rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    padding-block: 0.5rem;
    margin: 0px;
    text-align: center;
  }
  .view-settings h4 {
    font-size: 1rem;
    font-weight: 500;
    letter-spacing: -0.01em;
    padding-block: 0.5rem;
    margin: 0px;
  }
  .view-settings {
    /* ── screen chrome ── */
  }
  .view-settings .settings-screen__top {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0rem;
    padding-block-end: 0px;
    background: var(--sv-surface-2, var(--sv-bg));
    /*border-block-end: 1px solid var(--sv-divider);*/
    border: 0px none transparent;
    border-block-end: 0px none transparent;
    flex-shrink: 0;
    /* WHY: must span the grid track — shrink-to-title collapsed the tab strip to 0px. */
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    overflow: hidden;
    max-inline-size: stretch;
  }
  .view-settings .settings-screen__title {
    font-weight: 600;
    letter-spacing: -0.015em;
    font-size: clamp(1.05rem, 2.5cqi, 1.35rem);
    overflow: visible;
    flex: 0 0 auto;
    max-inline-size: stretch;
  }
  .view-settings {
    /*
     * WHY: Do not switch to flex-row + flex:1 on the tab strip at ≥720px.
     * That layout collapsed \`.settings-tab-actions\` to width 0 (tabs painted off-screen
     * with negative left, clipped by \`.view-settings { overflow: hidden }\`).
     * Keep title above tabs; strip always gets full row width + horizontal scroll.
     */
  }
  .view-settings .settings-screen__body {
    min-block-size: stretch;
    min-inline-size: 0;
    overflow: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    scrollbar-width: none !important;
    scrollbar-gutter: auto !important;
    scrollbar-color: var(--sv-outline, light-dark(#c5cdd8, #3d4755)) transparent;
    touch-action: pan-y;
    max-inline-size: stretch;
    background: var(--sv-surface-2, light-dark(#f4f6fa, #1c232d)) !important;
    block-size: stretch;
    border-radius: 0px;
    overflow: hidden;
    overflow-y: auto !important;
    padding-block: 1rem;
    scrollbar-width: thin;
    scrollbar-color: var(--sv-outline, light-dark(#c5cdd8, #3d4755)) transparent;
    max-block-size: stretch;
    position: relative;
    anchor-name: --shape-anchor;
    padding: 0px !important;
    justify-content: safe center;
    justify-items: safe center;
    align-content: safe center;
    align-items: safe center;
    margin-inline: var(--padding) !important;
    justify-content: start;
    z-index: 0;
    /* PERF: skip offscreen settings blocks while the phone composites above 60 Hz. */
  }
  @media (pointer: coarse) {
    .view-settings .settings-screen__body > * {
      content-visibility: auto;
      contain-intrinsic-size: auto 8rem;
    }
  }
  .view-settings .settings-screen__body {
    /*
    * Отступ вокруг бокса.
    */
    /*
    * Радиус углов исходного бокса.
    * Радиус выреза увеличиваем вместе с padding.
    */
    --padding: 0.5rem;
    --radius: 0.75rem;
    --box-x: calc(var(--padding) + 0.5rem);
    --box-y: calc(var(--padding) + 0.5rem);
    --box-width: calc(100% - var(--padding) * 2 - 1rem);
    --box-height: calc(100% - var(--padding) * 2 - 1rem);
    --hole-x: calc(var(--box-x) - var(--padding));
    --hole-y: calc(var(--box-y) - var(--padding));
    --hole-width: calc(
        var(--box-width) + var(--padding) + var(--padding)
    );
    --hole-height: calc(
        var(--box-height) + var(--padding) + var(--padding)
    );
    --hole-radius: calc(var(--radius) + var(--padding));
  }
  @container settings-view (max-inline-size: 480px) {
    .view-settings .settings-screen__body {
      --padding: 0.25rem;
    }
  }
  .view-settings .settings-screen__body {
    clip-path: inset(0px round var(--radius));
    /* WHY: WebView often has CSS anchor but not \`clip-path: shape()\`.
     * The frame then becomes a solid \`position:fixed\` fill over Appearance
     * and can stay on top after navigating back to Explorer. */
    /*@supports (clip-path: shape(evenodd from 0 0)) {
        &::after {
            content: "";
            position: fixed;
            position-anchor: --shape-anchor;
            inset: auto;
            inset-block-end: anchor(end);
            inset-block-start: anchor(start);
            inset-inline-start: anchor(start);
            inset-inline-end: anchor(end);
            z-index: 3;
            background: var(--sv-surface-1, light-dark(#f4f6fa, #1c232d));
            pointer-events: none;
            touch-action: pan-y;

            inline-size: calc(anchor-size(self-inline) - var(--padding));
            block-size: anchor-size(self-block);

            clip-path: shape(
                evenodd from
                0 0,
                line to 100% 0,
                line to 100% 100%,
                line to 0 100%,
                close,

                move to
                    calc(var(--hole-x) + var(--hole-radius))
                    var(--hole-y),

                line to
                    calc(
                    var(--hole-x) +
                    var(--hole-width) -
                    var(--hole-radius)
                    )
                    var(--hole-y),

                arc to
                    calc(var(--hole-x) + var(--hole-width))
                    calc(var(--hole-y) + var(--hole-radius))
                    of var(--hole-radius) cw,

                line to
                    calc(var(--hole-x) + var(--hole-width))
                    calc(
                    var(--hole-y) +
                    var(--hole-height) -
                    var(--hole-radius)
                    ),

                arc to
                    calc(
                    var(--hole-x) +
                    var(--hole-width) -
                    var(--hole-radius)
                    )
                    calc(var(--hole-y) + var(--hole-height))
                    of var(--hole-radius) cw,

                line to
                    calc(var(--hole-x) + var(--hole-radius))
                    calc(var(--hole-y) + var(--hole-height)),

                arc to
                    var(--hole-x)
                    calc(
                    var(--hole-y) +
                    var(--hole-height) -
                    var(--hole-radius)
                    )
                    of var(--hole-radius) cw,

                line to
                    var(--hole-x)
                    calc(var(--hole-y) + var(--hole-radius)),

                arc to
                    calc(var(--hole-x) + var(--hole-radius))
                    var(--hole-y)
                    of var(--hole-radius) cw,

                close
            );
        }
    }*/
  }
  .view-settings .settings-screen__body::-webkit-scrollbar {
    inline-size: 6px;
  }
  .view-settings .settings-screen__body::-webkit-scrollbar-thumb {
    background: color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 45%, transparent);
    border-radius: 99px;
  }
  .view-settings .settings-screen__footer {
    inline-size: stretch;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 0.5rem;
    flex-wrap: wrap;
    flex-shrink: 0;
    padding-block: 0.5rem;
    padding-inline: 0.25rem;
    background: var(--sv-surface-2, light-dark(#f4f6fa, #1c232d));
    /*border-block-start: 1px solid var(--sv-divider);*/
    /*background: color-mix(in oklab, var(--sv-surface-1, light-dark(#ffffff, #171c24)) 85%, var(--sv-bg, light-dark(#eef1f6, #0f1318)));
    box-shadow: 0 -10px 28px color-mix(in oklab, var(--sv-fg, light-dark(#12151a, #e8edf2)) 4%, transparent);*/
    max-inline-size: stretch;
    padding-inline: 0.5rem;
  }
  .view-settings .ext-note {
    background: var(--sv-surface-1, light-dark(#f4f6fa, #1c232d));
  }
  .view-settings .settings-tab-actions {
    display: flex;
    flex-wrap: nowrap;
    gap: 0.375rem;
    align-items: center;
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    flex: 0 0 auto;
    /* WHY: horizontal scroll when many tabs — never \`overflow: visible\` (hides clipped tabs). */
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;
    scrollbar-color: var(--sv-outline, light-dark(#c5cdd8, #3d4755)) transparent;
    /* CRX / layered shells: ensure the tab strip participates in hit-testing */
    pointer-events: auto;
    position: relative;
    z-index: 1;
    touch-action: pan-x;
    max-inline-size: stretch;
    /* WHY: keep the horizontal scrollbar off the pill tabs. */
    padding-block: 0.25rem;
    background-color: var(--sv-surface-2, light-dark(#ffffff, #171c24));
    border-block-start: 0px solid var(--sv-divider);
    padding-block-end: 0.25rem;
    padding-inline: 0.5rem;
  }
  .view-settings {
    /* WHY: remove the border and background when there is no SKU nav */
  }
  .view-settings:not(:has(.settings-sku-nav)) .settings-tab-actions {
    margin: 0px;
    border: 0px none transparent;
    border-block-start: 0px none transparent;
    border-block-end: 0px solid var(--sv-divider);
    background-color: transparent;
  }
  .view-settings {
    /* ── tabs ── */
  }
  .view-settings .settings-sku-nav {
    margin-block-end: 0.125rem;
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;
    scrollbar-color: var(--sv-outline, light-dark(#c5cdd8, #3d4755)) transparent;
    pointer-events: auto;
    position: relative;
    z-index: 1;
    touch-action: pan-x;
    max-inline-size: stretch;
    justify-content: flex-start;
    align-items: center;
    gap: 0.375rem;
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    flex: 0 0 auto;
    padding-block: 0.5rem;
    margin: 0px;
    border: 0px none transparent;
    border-block-start: 0px none transparent;
    border-block-end: 0px none transparent;
    background-color: transparent;
    box-shadow: none;
    padding-block: 0.25rem;
  }
  .view-settings .settings-sku-nav .settings-tab-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    border-radius: 0.5rem;
  }
  .view-settings .settings-sku-nav .settings-sku-nav__icon {
    --icon-size: 1.05rem;
    flex: 0 0 auto;
    inline-size: var(--icon-size);
    block-size: var(--icon-size);
    font-size: var(--icon-size);
    color: currentColor;
    pointer-events: none;
  }
  .view-settings .settings-tab-actions::-webkit-scrollbar {
    block-size: 4px;
  }
  .view-settings .settings-tab-actions::-webkit-scrollbar-thumb {
    background: color-mix(in oklab, var(--sv-accent, var(--sv-primary, #5a7fff)) 70%, transparent);
    border-radius: 99px;
  }
  .view-settings .settings-tab-btn {
    pointer-events: auto;
    cursor: pointer;
    padding: 0.5rem 0.875rem;
    min-block-size: 2.5rem;
    border: none;
    border: 2px solid transparent;
    border-radius: 999px;
    background: color-mix(in oklab, var(--sv-surface-2, light-dark(#f4f6fa, #1c232d)) 94%, transparent);
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    color: --u2-contrast-color(var(--sv-surface-2, light-dark(#f4f6fa, #1c232d)));
    font-size: 0.75rem;
    font-weight: 500;
    transition: background-color 0.12s ease, color 0.12s ease, box-shadow 0.12s ease;
    /*box-shadow: 0 0 0 1px color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 14%, transparent);*/
    white-space: nowrap;
    max-inline-size: stretch;
  }
  .view-settings .settings-tab-btn:hover {
    background: color-mix(in oklab, var(--sv-surface-2, light-dark(#f4f6fa, #1c232d)) 100%, transparent);
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
  }
  .view-settings .settings-tab-btn.is-active {
    border: 2px solid;
    border-color: var(--sv-accent, var(--sv-primary, #5a7fff));
    /*color: var(--sv-on-primary);
    color: --u2-contrast-color(var(--sv-accent, var(--sv-primary, #5a7fff)));*/
    /*box-shadow:
        0 2px 16px color-mix(in oklab, var(--sv-accent, var(--sv-primary, #5a7fff)) 42%, transparent),
        0 0 0 1px color-mix(in oklab, var(--sv-accent, var(--sv-primary, #5a7fff)) 55%, transparent);*/
  }
  .view-settings {
    /*
     * INVARIANT: only *body-level* tab panels hide. Nested Workspace
     * sections live inside Appearance and must keep painting.
     */
  }
  .view-settings .settings-screen__body > .settings-tab-panel {
    pointer-events: auto;
    touch-action: pan-x pan-y;
    scrollbar-width: none;
    max-inline-size: stretch;
  }
  .view-settings .settings-screen__body > .settings-tab-panel[hidden], .view-settings .settings-screen__body > .settings-tab-panel:not(.is-active) {
    display: none !important;
  }
  .view-settings .settings-screen__body > .settings-tab-panel.is-active:not([hidden]) {
    display: flex !important;
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
    min-inline-size: 0;
  }
  .view-settings {
    /* ── cards & forms ── */
  }
  .view-settings .card {
    --radius: 0.5rem;
    display: flex;
    flex-direction: column !important;
    flex-wrap: nowrap !important;
    gap: 0.75rem;
    inline-size: stretch;
    border: none !important;
    border-radius: var(--radius, 0.5rem) !important;
    max-inline-size: stretch;
    /*box-shadow: var(--sv-elev), 0 0 0 1px color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 14%, transparent);*/
    background: var(--sv-surface-1) !important;
    margin: 0px !important;
    outline: none !important;
    box-shadow: none !important;
    overflow: hidden !important;
    overflow-y: visible !important;
    block-size: max-content !important;
    max-block-size: none !important;
    contain: none !important;
    container-type: inline-size !important;
    min-block-size: fit-content !important;
    justify-content: safe center;
    justify-items: safe center;
    align-content: safe center;
    align-items: safe center;
    justify-content: start;
    padding: calc(var(--padding)) !important;
    padding-inline: calc(var(--padding) + 0.5rem) !important;
  }
  @container settings-view (max-inline-size: 480px) {
    .view-settings .card {
      padding: calc(var(--padding) + 0.5rem) !important;
      padding-inline: calc(var(--padding) + 0.5rem) !important;
      border-radius: var(--radius) !important;
    }
  }
  .view-settings .settings-panel-form {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    inline-size: stretch;
    max-inline-size: stretch;
  }
  .view-settings .field {
    display: grid;
    grid-auto-flow: row;
    gap: 0.375rem;
    inline-size: stretch;
    font-size: 0.75rem;
    margin: 0;
    pointer-events: auto;
    max-inline-size: stretch;
    margin-block-start: 0.5rem;
  }
  .view-settings .field > span {
    padding-block: 0.25rem;
    padding-block-end: 0px;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
  }
  .view-settings .field.checkbox {
    grid-auto-flow: column;
    grid-auto-columns: minmax(0px, max-content) 1fr;
    align-items: center;
    gap: 0.625rem;
    max-inline-size: stretch;
  }
  .view-settings [data-contribution] {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-inline-size: stretch;
    padding: 0.5rem;
    border-radius: 12px;
    background: var(--sv-surface-1, light-dark(#ffffff, #171c24));
    border: 0px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 40%, transparent);
  }
  .view-settings .field-hint {
    margin: 0 0 0.75rem;
    font-size: 0.85em;
    line-height: 1.45;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    opacity: 0.95;
    max-inline-size: stretch;
    padding-inline: 0.25rem;
  }
  .view-settings .apk-update-fleet-row {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    margin-block: 0.35rem 0.75rem;
    padding: 0.65rem 0.75rem;
    border-radius: 10px;
    background: var(--sv-surface-2, light-dark(#f4f6f8, #12171e));
    border: 0px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 45%, transparent);
  }
  .view-settings .apk-update-fleet-row h4 {
    margin: 0;
    font-size: 0.95rem;
  }
  .view-settings .apk-update-fleet-row .field-hint {
    margin-block-end: 0.25rem;
  }
  .view-settings .appearance-swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    place-content: center;
    place-items: center;
    justify-content: start;
  }
  .view-settings .appearance-swatch {
    inline-size: 1.75rem;
    block-size: 1.75rem;
    border-radius: 999px;
    border: 2px solid color-mix(in oklab, var(--sv-fg, #e8edf2) 18%, transparent);
    padding: 0;
    cursor: pointer;
    background: var(--color-primary, #5a9ec8);
    place-content: center;
    place-items: center;
    display: flex;
  }
  .view-settings .appearance-swatch[aria-selected=true] {
    outline: 2px solid var(--sv-accent, var(--color-primary, #5a9ec8));
    outline-offset: 2px;
  }
  .view-settings .appearance-hue {
    display: grid;
    gap: 0.25rem;
  }
  .view-settings .appearance-hue__range {
    inline-size: 100%;
    accent-color: var(--color-primary, #5a9ec8);
    background-image: linear-gradient(to right, hsl(0, 50%, 50%), hsl(60, 50%, 50%), hsl(120, 50%, 50%), hsl(180, 50%, 50%), hsl(240, 50%, 50%), hsl(300, 50%, 50%), hsl(0, 50%, 50%)) !important;
  }
  .view-settings .appearance-color-input {
    inline-size: 3.25rem;
    block-size: 2rem;
    padding: 0.15rem;
  }
  .view-settings .form-input,
  .view-settings .form-select {
    display: block;
    inline-size: 100%;
    min-block-size: 2.5rem;
    padding: 0.5rem 0.65rem;
    border-radius: 10px;
    /*border: 1px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 45%, transparent);*/
    background: var(--sv-surface-2, light-dark(#ffffff, #171c24));
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    -webkit-text-fill-color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    caret-color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    font-size: 0.875rem;
    line-height: 1.25;
    outline: none;
    transition: border-color 0.12s ease, box-shadow 0.12s ease;
    max-inline-size: stretch;
    border: none 0px transparent;
    outline: none 0px transparent;
    box-shadow: none;
  }
  .view-settings .form-input:focus-visible,
  .view-settings .form-select:focus-visible {
    /*border-color: color-mix(in oklab, var(--sv-primary, #5a7fff) 55%, var(--sv-outline, light-dark(#c5cdd8, #3d4755)));*/
    /*box-shadow: 0 0 0 3px color-mix(in oklab, var(--sv-primary, #5a7fff) 22%, transparent);*/
  }
  .view-settings .settings-code-field {
    position: relative;
    inline-size: 100%;
    min-inline-size: 0;
  }
  .view-settings .settings-code-field textarea.form-input {
    container-type: normal;
    resize: vertical;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.8125rem;
    line-height: 1.45;
    tab-size: 4;
    white-space: pre;
    overflow: auto;
    min-block-size: 8.5rem;
    --code-line-height: 1.45;
  }
  .view-settings .settings-code-field {
    /* WHY: \`.form-input\` forces \`-webkit-text-fill-color\`; overlay paint
     * is only visible once the source glyphs are transparent. */
  }
  .view-settings .settings-code-field textarea.form-input.code-highlight-painted {
    color: transparent;
    -webkit-text-fill-color: transparent;
    caret-color: var(--sv-fg, light-dark(#12151a, #e8edf2));
  }
  .view-settings .settings-code-field textarea.form-input::placeholder {
    color: transparent;
    -webkit-text-fill-color: transparent;
  }
  .view-settings select.form-select,
  .view-settings select.form-input {
    padding-inline-end: 2rem;
    /*background-image: linear-gradient(45deg, transparent 50%, var(--sv-muted, light-dark(#5c6570, #a8b0bc)) 50%),
        linear-gradient(135deg, var(--sv-muted, light-dark(#5c6570, #a8b0bc)) 50%, transparent 50%);*/
    background-position: calc(100% - 14px) calc(50% - 2px), calc(100% - 9px) calc(50% - 2px);
    background-size: 5px 5px;
    background-repeat: no-repeat;
    pointer-events: auto;
    max-inline-size: stretch;
    background-color: var(--sv-surface-2, light-dark(#ffffff, #171c24));
    border: none 0px transparent;
    outline: none 0px transparent;
    box-shadow: none;
  }
  .view-settings {
    /* ── buttons ── */
  }
  .view-settings .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    padding: 0.5rem 1.125rem;
    min-block-size: 2.5rem;
    border: none;
    border-radius: 999px;
    background: color-mix(in oklab, var(--sv-surface-2, light-dark(#ffffff, #171c24)) 90%, transparent);
    color: var(--sv-fg, var(--color-on-surface));
    color: --u2-contrast-color(var(--sv-surface-2, var(--color-surface)));
    font-size: 0.8125rem;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.12s ease, filter 0.12s ease;
    /*box-shadow: 0 0 0 1px color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 12%, transparent);*/
    max-inline-size: stretch;
  }
  .view-settings .btn:hover {
    background: color-mix(in oklab, var(--sv-fg, light-dark(#12151a, #e8edf2)) 6%, var(--sv-surface-1, light-dark(#ffffff, #171c24)));
  }
  .view-settings .btn.primary {
    background: var(--sv-accent, var(--sv-primary, #5a7fff));
    color: var(--sv-on-primary);
    color: --u2-contrast-color(var(--sv-accent, var(--sv-primary, #5a7fff)));
    /*box-shadow:
        0 2px 16px color-mix(in oklab, var(--sv-accent, var(--sv-primary, #5a7fff)) 40%, transparent),
        0 0 0 1px color-mix(in oklab, var(--sv-accent, var(--sv-primary, #5a7fff)) 55%, transparent);*/
  }
  .view-settings .btn.primary:hover {
    filter: brightness(1.1);
  }
  .view-settings .btn.btn-sm, .view-settings .btn.small {
    padding: 0.35rem 0.65rem;
    min-block-size: 2rem;
    font-size: 0.75rem;
  }
  .view-settings .btn.btn-danger {
    color: var(--sv-on-primary);
    background: color-mix(in oklab, var(--sv-danger, #d32f2f) 92%, #000);
    /*box-shadow: 0 0 0 1px color-mix(in oklab, var(--sv-danger, #d32f2f) 35%, transparent);*/
  }
  .view-settings .btn.btn-danger:hover {
    filter: brightness(1.08);
  }
  .view-settings .btn.tiny {
    min-block-size: 2rem;
    padding: 0.3rem 0.5rem;
    font-size: 0.72rem;
  }
  .view-settings .note,
  .view-settings .ext-note {
    font-size: 0.75rem;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    opacity: 0.92;
    flex: 1 1 auto;
    max-inline-size: 100%;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
  }
  .view-settings .note:empty,
  .view-settings .ext-note:empty {
    display: none;
  }
  .view-settings .note,
  .view-settings .ext-note {
    line-height: 1.35;
    pointer-events: none;
    max-inline-size: stretch;
  }
  .view-settings .note.note--ok,
  .view-settings .ext-note.note--ok {
    color: color-mix(in oklab, var(--color-success, #3ecf8e) 70%, var(--sv-fg, light-dark(#12151a, #e8edf2)));
  }
  .view-settings .note.note--warn,
  .view-settings .ext-note.note--warn {
    color: color-mix(in oklab, var(--color-warning, #e6a700) 75%, var(--sv-fg, light-dark(#12151a, #e8edf2)));
  }
  .view-settings .note.note--err,
  .view-settings .ext-note.note--err {
    color: color-mix(in oklab, var(--color-error, #e05252) 80%, var(--sv-fg, light-dark(#12151a, #e8edf2)));
  }
  .view-settings .ext-note {
    line-height: 1.4;
    max-inline-size: stretch;
  }
  .view-settings .ext-note code {
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 0.68rem;
    background: color-mix(in oklab, var(--sv-surface-1, light-dark(#ffffff, #171c24)) 80%, var(--sv-bg, light-dark(#eef1f6, #0f1318)));
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    max-inline-size: stretch;
  }
  .view-settings {
    /* ── checkboxes ── */
  }
  .view-settings .form-checkbox input[type=checkbox],
  .view-settings label.field.checkbox input[type=checkbox] {
    inline-size: 1.15rem;
    block-size: 1.15rem;
    accent-color: var(--sv-accent, var(--sv-primary, #5a7fff));
    flex-shrink: 0;
    max-inline-size: stretch;
  }
  .view-settings {
    /* ── MCP ── */
  }
  .view-settings .mcp-section {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-inline-size: stretch;
  }
  .view-settings .mcp-actions {
    margin-block-start: 0.5rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    max-inline-size: stretch;
  }
  .view-settings .mcp-row {
    display: grid;
    gap: 0.5rem;
    padding: 0.75rem;
    border-radius: 12px;
    background: color-mix(in oklab, var(--sv-surface-1, light-dark(#ffffff, #171c24)) 88%, var(--sv-bg, light-dark(#eef1f6, #0f1318)));
    max-inline-size: stretch;
    /*box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 12%, transparent);*/
  }
  .view-settings .mcp-row .field {
    margin: 0;
    max-inline-size: stretch;
  }
  .view-settings .mcp-empty-note {
    margin: 0;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    font-size: 0.75rem;
    max-inline-size: stretch;
  }
  .view-settings {
    /* ── spoiler / details ── */
  }
  .view-settings .settings-spoiler {
    border-radius: 12px;
    border: 1px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 22%, transparent);
    background: color-mix(in oklab, var(--sv-surface-1, light-dark(#ffffff, #171c24)) 55%, transparent);
    padding: 0.25rem 0.5rem;
    max-inline-size: stretch;
  }
  .view-settings .settings-spoiler summary {
    cursor: pointer;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 0.35rem 0.25rem;
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    max-inline-size: stretch;
  }
  .view-settings .settings-spoiler .settings-panel-form {
    padding-block-end: 0.25rem;
    max-inline-size: stretch;
  }
  .view-settings {
    /* ── legacy / demo shell (index.ts) ── */
  }
  .view-settings .view-settings__content {
    inline-size: 100%;
    max-inline-size: min(clamp(640px, 90%, 800px), 100%);
  }
  .view-settings .view-settings__section {
    display: flex;
    flex-direction: column;
    margin-block-end: 2rem;
    padding-block-end: 2rem;
    border-block-end: 0px solid var(--sv-divider);
    max-inline-size: stretch;
  }
  .view-settings .view-settings__section:last-of-type {
    border-block-end: none;
  }
  .view-settings .view-settings__group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-inline-size: stretch;
  }
  .view-settings .view-settings__label {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    max-inline-size: stretch;
  }
  .view-settings .view-settings__label > span {
    font-size: 0.8125rem;
    font-weight: 500;
  }
  .view-settings .view-settings__select,
  .view-settings .view-settings__input {
    min-block-size: 2.5rem;
    padding: 0.45rem 0.6rem;
    border-radius: 10px;
    border: 1px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 45%, transparent);
    background: var(--sv-surface-1, light-dark(#ffffff, #171c24));
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    font-size: 0.875rem;
    max-inline-size: stretch;
    border: none 0px transparent;
    outline: none 0px transparent;
    box-shadow: none;
  }
  .view-settings .view-settings__checkbox {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8125rem;
    max-inline-size: stretch;
  }
  .view-settings .view-settings__actions {
    display: flex;
    gap: 0.75rem;
    margin-block-start: 1.5rem;
    max-inline-size: stretch;
  }
  .view-settings .view-settings__btn {
    padding: 0.55rem 1.1rem;
    border-radius: 8px;
    border: 0px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 40%, transparent);
    background: var(--sv-surface-2, light-dark(#ffffff, #171c24));
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    cursor: pointer;
    max-inline-size: stretch;
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    color: --u2-contrast-color(var(--sv-surface-2, var(--color-surface)));
  }
  .view-settings .view-settings__btn--primary {
    background: var(--sv-accent, var(--sv-primary, #5a7fff));
    border-color: color-mix(in oklab, var(--sv-accent, var(--sv-primary, #5a7fff)) 35%, transparent);
    color: var(--sv-on-primary);
    color: --u2-contrast-color(var(--sv-accent, var(--sv-primary, #5a7fff)));
  }
  .view-settings .view-settings__btn--primary:hover {
    filter: brightness(1.1);
  }
  .view-settings {
    /* ── custom instructions (panel + editor variants) ── */
  }
  .view-settings .custom-instructions-panel,
  .view-settings .custom-instructions-editor {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-inline-size: stretch;
  }
  .view-settings .cip-select-row,
  .view-settings .ci-row {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    max-inline-size: stretch;
  }
  .view-settings .ci-header {
    margin-block-end: 0.25rem;
    max-inline-size: stretch;
  }
  .view-settings .ci-header h4 {
    margin: 0 0 0.25rem;
    font-size: 0.88rem;
  }
  .view-settings .ci-desc {
    margin: 0;
    font-size: 0.78rem;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    line-height: 1.45;
    max-inline-size: stretch;
  }
  .view-settings .ci-active-select {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    max-inline-size: stretch;
  }
  .view-settings .ci-select,
  .view-settings .cip-select {
    min-block-size: 2.35rem;
    padding: 0.4rem 0.55rem;
    border-radius: 10px;
    border: 1px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 40%, transparent);
    background: var(--sv-surface-1, light-dark(#ffffff, #171c24));
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    font-size: 0.8rem;
    max-inline-size: stretch;
  }
  .view-settings .cip-list,
  .view-settings .ci-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-inline-size: stretch;
  }
  .view-settings .cip-item,
  .view-settings .ci-item {
    padding: 0.65rem 0.75rem;
    border-radius: 12px;
    background: var(--sv-surface-1, light-dark(#ffffff, #171c24));
    border: 1px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 16%, transparent);
    max-inline-size: stretch;
  }
  .view-settings .cip-item.is-active, .view-settings .cip-item.active,
  .view-settings .ci-item.is-active,
  .view-settings .ci-item.active {
    border-color: color-mix(in oklab, var(--sv-primary, #5a7fff) 35%, transparent);
    /*box-shadow: 0 0 0 1px color-mix(in oklab, var(--sv-primary, #5a7fff) 18%, transparent);*/
  }
  .view-settings .cip-item-header,
  .view-settings .ci-item-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.5rem;
    max-inline-size: stretch;
  }
  .view-settings .cip-item-label,
  .view-settings .ci-item-label {
    font-weight: 600;
    font-size: 0.8rem;
    max-inline-size: stretch;
  }
  .view-settings .cip-item-actions,
  .view-settings .ci-item-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    justify-content: start;
    max-inline-size: stretch;
  }
  .view-settings .cip-badge,
  .view-settings .ci-badge {
    font-size: 0.65rem;
    padding: 0.15rem 0.4rem;
    border-radius: 999px;
    background: color-mix(in oklab, var(--sv-primary, #5a7fff) 16%, transparent);
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    max-inline-size: stretch;
  }
  .view-settings .cip-item-preview,
  .view-settings .ci-item-preview {
    font-size: 0.75rem;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    margin-block-start: 0.35rem;
    line-height: 1.45;
    max-inline-size: stretch;
  }
  .view-settings .cip-edit-form,
  .view-settings .ci-edit-form {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-block-start: 0.5rem;
    max-inline-size: stretch;
  }
  .view-settings .cip-form-actions,
  .view-settings .cip-toolbar,
  .view-settings .ci-actions,
  .view-settings .ci-add-actions,
  .view-settings .ci-edit-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    align-items: center;
    max-inline-size: stretch;
  }
  .view-settings .cip-input,
  .view-settings .cip-textarea,
  .view-settings .ci-input,
  .view-settings .ci-textarea,
  .view-settings .field-control {
    inline-size: 100%;
    border-radius: 10px;
    border: 1px solid color-mix(in oklab, var(--sv-outline, light-dark(#c5cdd8, #3d4755)) 40%, transparent);
    background: var(--sv-surface-1, light-dark(#ffffff, #171c24));
    color: var(--sv-fg, light-dark(#12151a, #e8edf2));
    padding: 0.45rem 0.55rem;
    font-size: 0.8125rem;
    max-inline-size: stretch;
    border: none 0px transparent;
    outline: none 0px transparent;
    box-shadow: none;
  }
  .view-settings .cip-textarea,
  .view-settings .ci-textarea {
    min-block-size: 5rem;
    max-inline-size: stretch;
  }
  .view-settings .cip-empty,
  .view-settings .ci-empty {
    font-size: 0.8rem;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    padding: 0.75rem;
    text-align: center;
    max-inline-size: stretch;
  }
  .view-settings .field-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--sv-muted, light-dark(#5c6570, #a8b0bc));
    text-transform: uppercase;
    letter-spacing: 0.04em;
    max-inline-size: stretch;
  }
  .view-settings input[type=number]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  .view-settings input[type=number]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  .view-settings {
    /* ── touch targets & responsive footer ── */
  }
  @container settings-view (max-inline-size: 1024px) {
    .view-settings {
      padding: 0.65rem;
      max-inline-size: stretch;
    }
  }
  @container settings-view (max-inline-size: 560px) {
    .view-settings .settings-tab-actions {
      gap: 0.3rem;
      max-inline-size: stretch;
    }
    .view-settings .settings-tab-btn {
      min-block-size: 2.65rem;
      padding-inline: 0.7rem;
      max-inline-size: stretch;
    }
  }
  @container settings-view (max-inline-size: 480px) {
    .view-settings {
      padding: 0.45rem;
      padding-block-end: 0.15rem;
    }
    .view-settings .settings-screen__title {
      display: none;
      max-inline-size: stretch;
    }
    .view-settings .settings-screen__body {
      padding-block: 0.5rem;
      gap: 0.75rem;
      max-inline-size: stretch;
    }
    .view-settings .settings-screen__footer {
      flex-direction: column-reverse;
      align-items: stretch;
      gap: 0.35rem;
      max-inline-size: stretch;
      padding-block: 0.5rem;
      /* WHY: window is full-bleed; leave the Home FAB corner free. */
      padding-inline: 0.5rem;
      padding-inline-end: 3.25rem;
    }
    .view-settings .settings-screen__footer .btn.primary {
      inline-size: 100%;
      justify-content: center;
      min-block-size: 2.75rem;
      max-inline-size: stretch;
    }
    .view-settings .settings-screen__footer .note {
      white-space: normal;
      text-align: center;
      max-inline-size: stretch;
    }
  }
}`);t.trim()||(t=vn);let n=document.createElement(`style`);n.setAttribute(gn,``),n.textContent=t,document.head?.appendChild(n),e&&s(e)},bn=e=>{if(!e)return;let t=()=>{e.isConnected?yn(e):requestAnimationFrame(t)};e.isConnected?yn(e):requestAnimationFrame(t)}})))()}function Sn(){return(Sn=e((()=>{h()})))()}function Cn(e){S();let t=String(e.view||``).trim().replace(/^\/+/,``).toLowerCase();if(v(t))return te(t)||`/${t}`;let n={...e.params||{}},r;if(t===`settings`){let e=_t(ut(String(n.section||``).trim()));delete n.section,r=C(e?`/settings/${e}`:`/settings`)}else r=C(t&&t!==`home`?ie(`/${t}`):`/`);let i=r;if(Object.keys(n).length>0){let e=new URLSearchParams(n).toString();i+=(i.includes(`?`)?`&`:`?`)+e}return i}function wn(e,t={}){let n=Cn(e);v(e.view)||/^https?:\/\//i.test(n)?globalThis.location.assign(n):(t.replace?history.replaceState(t.state??e,``,n):history.pushState(t.state??e,``,n),globalThis?.dispatchEvent?.(new CustomEvent(`route-change`,{detail:e})))}function Tn(e,t){wn({view:e,params:t})}function En(){return(En=e((()=>{me(),ce(),g(),le(),w(),ot(),[...se],oe(`home`,T)})))()}function Dn(){return(Dn=e((()=>{})))()}function On(){return(On=e((()=>{pt(),ae(),Rt(),En(),me(),Dn()})))()}var kn,An,jn,Mn,Nn,L,Pn,R,z,Fn;function In(){return(In=e((()=>{kn=[`en`,`ru`,`en-GB`,`en-US`],An=e=>e===`en`?`English (generic)`:e===`ru`?`Russian`:e===`en-GB`?`English (UK)`:`English (US)`,jn=e=>{let t=(e||``).trim();return t?t===`ru`||t.startsWith(`ru-`)?`ru`:t===`en-GB`?`en-GB`:t===`en-US`?`en-US`:t===`en`||t.startsWith(`en-`)?`en`:null:null},Mn=()=>{let e=new Set,t=typeof navigator<`u`?[...navigator.languages||[],navigator.language]:[];for(let n of t){let t=jn(n);t&&e.add(t)}for(let t of kn)e.add(t);return Array.from(e)},Nn=()=>{let e=new Set([`ru`,`en`]),t=typeof navigator<`u`?[...navigator.languages||[],navigator.language]:[];for(let n of t){let t=(n||``).trim();t&&t!==`en`&&t!==`ru`&&e.add(t)}return Array.from(e)},L=(e,t)=>{let n=Number((e||``).trim());return Number.isFinite(n)?n:t},Pn=(e,t,n,r)=>{let i=Number.parseFloat((e||``).trim());return Number.isFinite(i)?Math.max(n,Math.min(r,i)):t},R=(e,t=``)=>{if(!e)return t;let n=e.value.trim();return!n&&e instanceof HTMLInputElement&&e.type===`password`?t:n||t},z=(e,t)=>e?!!e.checked:t,Fn=e=>{if(typeof e.composedPath==`function`){for(let t of e.composedPath())if(t instanceof Element)return t}let t=e.target;return t instanceof Element?t:t instanceof Text?t.parentElement:null}})))()}var Ln,Rn,zn;function Bn(){return(Bn=e((()=>{h(),Ln=e=>{let t={id:(e?.id||`mcp-${Date.now()}-${Math.random().toString(16).slice(2,8)}`).trim(),serverLabel:(e?.serverLabel||``).trim(),origin:(e?.origin||``).trim(),clientKey:(e?.clientKey||``).trim(),secretKey:(e?.secretKey||``).trim()};return l`<div class="field mcp-row" data-mcp-id=${t.id}>
            <label class="field">
              <span>Server Label</span>
              <input class="form-input" type="text" data-mcp-field="serverLabel" autocomplete="off" value="${t.serverLabel}" />
            </label>
            <label class="field">
              <span>Origin</span>
              <input class="form-input" type="url" data-mcp-field="origin" autocomplete="off" placeholder="https://server.example" value="${t.origin}" />
            </label>
            <label class="field">
              <span>Client Key</span>
              <input class="form-input" type="text" data-mcp-field="clientKey" autocomplete="off" value="${t.clientKey}" />
            </label>
            <label class="field">
              <span>Secret Key</span>
              <input class="form-input" type="password" data-mcp-field="secretKey" autocomplete="off" placeholder="sk-..." value="${t.secretKey}" />
            </label>
            <button class="btn btn-danger" type="button" data-action="remove-mcp-server">Remove</button>
          </div>`},Rn=e=>{if(!e)return[];let t=Array.from(e.querySelectorAll(`[data-mcp-id]`)),n=[];for(let e of t){let t=e.getAttribute(`data-mcp-id`)||`mcp-${Date.now()}-${Math.random().toString(16).slice(2,8)}`,r=e.querySelector(`[data-mcp-field="serverLabel"]`)?.value?.trim()||``,i=e.querySelector(`[data-mcp-field="origin"]`)?.value?.trim()||``,a=e.querySelector(`[data-mcp-field="clientKey"]`)?.value?.trim()||``,o=e.querySelector(`[data-mcp-field="secretKey"]`)?.value?.trim()||``;r&&n.push({id:t,serverLabel:r,origin:i,clientKey:a,secretKey:o})}return n},zn=(e,t)=>{if(!e)return;e.replaceChildren();let n=Array.isArray(t)?t:[];n.length?n.forEach(t=>e.appendChild(Ln(t))):e.appendChild(l`<p class="mcp-empty-note">No MCP servers configured.</p>`)}})))()}var Vn;function Hn(){return(Hn=e((()=>{h(),Vn=()=>l`<footer class="settings-screen__footer">
        <button class="btn primary" type="button" data-action="save">Save</button>
        <span class="note" data-note></span>
    </footer>`})))()}var Un;function Wn(){return(Wn=e((()=>{h(),Un=()=>l`<header class="settings-screen__top">
        <div class="settings-tab-actions" data-settings-tabs data-active-tab="ai" role="tablist" aria-label="Settings categories">
        <button class="settings-tab-btn" type="button" role="tab" data-action="switch-settings-tab" data-tab="appearance" aria-selected="false">Appearance</button>
        <button class="settings-tab-btn" type="button" role="tab" data-action="switch-settings-tab" data-tab="markdown" aria-selected="false">Markdown</button>
        <button class="settings-tab-btn is-active" type="button" role="tab" data-action="switch-settings-tab" data-tab="ai" aria-selected="true">AI</button>
        <button class="settings-tab-btn" type="button" role="tab" data-action="switch-settings-tab" data-tab="mcp" aria-selected="false">MCP</button>
        <button class="settings-tab-btn" type="button" role="tab" data-action="switch-settings-tab" data-tab="server" aria-selected="false">Server</button>
        <button class="settings-tab-btn" type="button" role="tab" data-action="switch-settings-tab" data-tab="instructions" aria-selected="false">Instructions</button>
        <button class="settings-tab-btn" type="button" role="tab" data-action="switch-settings-tab" data-tab="extension" aria-selected="false" data-extension-tab hidden>Extension</button>
        </div>
    </header>`})))()}var Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr;function nr(){return(nr=e((()=>{h(),Fe(),Gn=[{hex:Re,label:`Cyan`},{hex:`#4f8eb5`,label:`Steel`},{hex:`#64748b`,label:`Slate`},{hex:`#3b82f6`,label:`Blue`},{hex:`#6366f1`,label:`Indigo`},{hex:`#14b8a6`,label:`Teal`},{hex:`#22c55e`,label:`Green`},{hex:`#f59e0b`,label:`Amber`},{hex:`#ef4444`,label:`Red`},{hex:`#ec4899`,label:`Pink`},{hex:`#8b5cf6`,label:`Violet`}],Kn={wallpaper:`From wallpaper`,"material-you":`From Material You`,"system-wallpaper":`From system wallpaper`,"speed-dial":`From Speed Dial wallpaper`,custom:`Custom hue`},qn=(e,t)=>{if(e===`auto`)return`Auto (${Kn[t]})`;let n=Kn[e];return e===t?`${n} (default)`:n},Jn=()=>{let e=Be();return l`<section class="card settings-tab-panel" data-tab-panel="appearance">
      <h3>Appearance</h3>
      <p class="field-hint">Theme, type size, and where the adaptive base color comes from. Auto picks the default for this app.</p>
      <label class="field">
        <span>Theme</span>
        <select class="form-select" data-field="appearance.theme">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="auto">Auto</option>
        </select>
      </label>
      <label class="field">
        <span>Font Size</span>
        <select class="form-select" data-field="appearance.fontSize">
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </label>
      <div class="field appearance-base-color" data-appearance-color>
        <label class="field">
          <span>Base color</span>
          <select class="form-select" data-field="appearance.colorSource">
            <option value="auto">${qn(`auto`,e)}</option>
            <option value="wallpaper">${qn(`wallpaper`,e)}</option>
            <option value="material-you">${qn(`material-you`,e)}</option>
            <option value="system-wallpaper">${qn(`system-wallpaper`,e)}</option>
            <option value="speed-dial">${qn(`speed-dial`,e)}</option>
            <option value="custom">${qn(`custom`,e)}</option>
          </select>
        </label>
        <span class="field-hint" data-appearance-source-hint></span>
        <div class="appearance-custom" data-appearance-custom hidden>
          <span>Accent / hue</span>
          <div class="appearance-swatches" role="listbox" aria-label="Accent color">
            ${Gn.map(e=>l`<button type="button" class="appearance-swatch" data-color="${e.hex}" title="${e.label}" aria-label="${e.label}" style="background:attr(data-color type(<color>)) !important;"></button>`)} <input class="form-input appearance-color-input" type="color" data-field="appearance.color" value="${Re}" style="order: 90; width: 3rem; inline-size: 3rem; block-size: stretch; height: stretch;"/>
          </div>
          <label class="appearance-hue">
            <span>Hue</span>
            <input class="appearance-hue__range" type="range" min="0" max="360" value="200" data-field="appearance.hue" />
          </label>
        </div>
      </div>
    </section>`},Yn={auto:`Uses this app’s default source.`,wallpaper:`Dominant color from the launcher / environment wallpaper.`,"material-you":`Android Material You system accent.`,"system-wallpaper":`Dominant color from the OS desktop wallpaper.`,"speed-dial":`Dominant color from the Speed Dial wallpaper.`,custom:`Manual swatch, hue, or color picker.`},Xn=e=>{let t=Ve(e);if(!t)return 200;let n=parseInt(t.slice(1,3),16)/255,r=parseInt(t.slice(3,5),16)/255,i=parseInt(t.slice(5,7),16)/255,a=Math.max(n,r,i),o=a-Math.min(n,r,i);if(o<1e-4)return 200;let s=0;return s=a===n?(r-i)/o%6:a===r?(i-n)/o+2:(n-r)/o+4,s=Math.round(s*60),s<0?s+360:s},Zn=e=>{let t=(Number(e)%360+360)%360,n=e=>{let n=(e+t/30)%12,r=.57-.1806*Math.max(Math.min(n-3,9-n,1),-1);return Math.round(255*r).toString(16).padStart(2,`0`)};return`#${n(0)}${n(8)}${n(4)}`},Qn=e=>{let t=e.querySelector(`[data-field="appearance.colorSource"]`);return Ie(t?.value)?t.value:`auto`},$n=(e,t)=>{let n=e.querySelector(`[data-field="appearance.colorSource"]`),r=e.querySelector(`[data-appearance-custom]`),i=e.querySelector(`[data-appearance-source-hint]`),a=Ie(t)?t:`auto`;n&&(n.value=a),r&&(r.hidden=a!==`custom`),i&&(i.textContent=Yn[a])},er=(e,t)=>{let n=e.querySelector(`[data-field="appearance.color"]`),r=e.querySelector(`[data-field="appearance.hue"]`),i=Ve(t)||`#5a9ec8`;n&&(n.value=i),r&&(r.value=String(Xn(i))),e.querySelectorAll(`.appearance-swatch`).forEach(e=>{e.setAttribute(`aria-selected`,Ve(e.dataset.color)===i?`true`:`false`)})},tr=e=>{let t=e.querySelector(`[data-field="appearance.color"]`);return Ve(t?.value)}})))()}var rr;function ir(){return(ir=e((()=>{h(),rr=()=>l`<section class="card settings-tab-panel" data-tab-panel="markdown">
      <h3>Markdown Viewer</h3>
      <label class="field">
        <span>Style preset</span>
        <select class="form-select" data-field="appearance.markdown.preset">
          <option value="default">Default</option>
          <option value="classic">Classic</option>
          <option value="compact">Compact</option>
          <option value="paper">Paper</option>
        </select>
      </label>
      <label class="field">
        <span>Font family</span>
        <select class="form-select" data-field="appearance.markdown.fontFamily">
          <option value="system">System UI</option>
          <option value="sans">Sans</option>
          <option value="serif">Serif</option>
          <option value="mono">Monospace</option>
        </select>
      </label>
      <label class="field">
        <span>Font size (px)</span>
        <input class="form-input" type="number" inputmode="numeric" min="12" max="26" step="1" data-field="appearance.markdown.fontSizePx" />
      </label>
      <label class="field">
        <span>Line height</span>
        <input class="form-input" type="number" inputmode="decimal" min="1.1" max="2.2" step="0.05" data-field="appearance.markdown.lineHeight" />
      </label>
      <label class="field">
        <span>Content max width (px)</span>
        <input class="form-input" type="number" inputmode="numeric" min="500" max="1400" step="10" data-field="appearance.markdown.contentMaxWidthPx" />
      </label>
      <label class="field">
        <span>Print scale</span>
        <input class="form-input" type="number" inputmode="decimal" min="0.5" max="1.5" step="0.05" data-field="appearance.markdown.printScale" />
      </label>
      <label class="field">
        <span>Page size</span>
        <select class="form-select" data-field="appearance.markdown.page.size">
          <option value="auto">Auto</option>
          <option value="A4">A4</option>
          <option value="Letter">Letter</option>
          <option value="Legal">Legal</option>
          <option value="A5">A5</option>
        </select>
      </label>
      <label class="field">
        <span>Page orientation</span>
        <select class="form-select" data-field="appearance.markdown.page.orientation">
          <option value="portrait">Portrait</option>
          <option value="landscape">Landscape</option>
        </select>
      </label>
      <label class="field">
        <span>Page margins (mm)</span>
        <input class="form-input" type="number" inputmode="numeric" min="5" max="40" step="1" data-field="appearance.markdown.page.marginMm" />
      </label>
      <h4>Style modules</h4>
      <p class="field-hint" style="margin: 0 0 0.5rem; opacity: 0.85; font-size: 0.9em;">Grouped by what they affect in the viewer. All are on by default.</p>
      <fieldset class="field-group" style="border: 0; padding: 0; margin: 0 0 1rem;">
        <legend class="field" style="font-weight: 600; margin-bottom: 0.35rem;">Type &amp; layout</legend>
        <label class="field checkbox form-checkbox">
          <input type="checkbox" data-field="appearance.markdown.modules.typography" />
          <span>Typography (paragraphs, headings)</span>
        </label>
        <label class="field checkbox form-checkbox">
          <input type="checkbox" data-field="appearance.markdown.modules.lists" />
          <span>Lists (bullets &amp; numbering)</span>
        </label>
      </fieldset>
      <fieldset class="field-group" style="border: 0; padding: 0; margin: 0 0 1rem;">
        <legend class="field" style="font-weight: 600; margin-bottom: 0.35rem;">Blocks &amp; media</legend>
        <label class="field checkbox form-checkbox">
          <input type="checkbox" data-field="appearance.markdown.modules.tables" />
          <span>Tables</span>
        </label>
        <label class="field checkbox form-checkbox">
          <input type="checkbox" data-field="appearance.markdown.modules.codeBlocks" />
          <span>Code blocks</span>
        </label>
        <label class="field checkbox form-checkbox">
          <input type="checkbox" data-field="appearance.markdown.modules.blockquotes" />
          <span>Blockquotes</span>
        </label>
        <label class="field checkbox form-checkbox">
          <input type="checkbox" data-field="appearance.markdown.modules.media" />
          <span>Images &amp; video</span>
        </label>
      </fieldset>
      <fieldset class="field-group" style="border: 0; padding: 0; margin: 0 0 1rem;">
        <legend class="field" style="font-weight: 600; margin-bottom: 0.35rem;">Print</legend>
        <label class="field checkbox form-checkbox">
          <input type="checkbox" data-field="appearance.markdown.modules.printBreaks" />
          <span>Print breaks (avoid splits inside headings, tables, …)</span>
        </label>
      </fieldset>
      <h4>Rendering plugins</h4>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="appearance.markdown.plugins.smartTypography" />
        <span>Smart typography</span>
      </label>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="appearance.markdown.plugins.softBreaksAsBr" />
        <span>Soft line breaks as BR</span>
      </label>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="appearance.markdown.plugins.externalLinksNewTab" />
        <span>Open external links in new tab</span>
      </label>
      <label class="field">
        <span>Custom CSS (screen/view)</span>
        <div class="code-highlight-host settings-code-field">
          <textarea class="form-input code-highlight-source" rows="8" spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" data-language="css" data-field="appearance.markdown.customCss" placeholder=".markdown-viewer-content h1 { color: var(--color-primary); }"></textarea>
        </div>
      </label>
      <label class="field">
        <span>Custom CSS (print only)</span>
        <div class="code-highlight-host settings-code-field">
          <textarea class="form-input code-highlight-source" rows="8" spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" data-language="css" data-field="appearance.markdown.printCss" placeholder=".markdown-viewer-content { font-size: 12pt; line-height: 1.5; }"></textarea>
        </div>
      </label>
      <label class="field">
        <span>Markdown extensions (JSON rules)</span>
        <div class="code-highlight-host settings-code-field">
          <textarea class="form-input code-highlight-source" rows="10" spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" data-language="json" data-field="appearance.markdown.extensions" placeholder='[
  {
    "id": "highlight",
    "pattern": "==(.+?)==",
    "replacement": "<mark>$1</mark>",
    "flags": "g",
    "enabled": true
  }
]'></textarea>
        </div>
      </label>
      <div class="mcp-actions">
        <button class="btn" type="button" data-action="open-user-styles">Open <code>/user/styles/</code> in Explorer</button>
        <button class="btn" type="button" data-action="open-assets-readonly">Open <code>/assets/</code> (read-only) in Explorer</button>
      </div>
      <p class="mcp-empty-note">Rules are regex replacements applied before markdown parsing. Invalid JSON is rejected on save. Custom CSS supports explicit <code>@layer</code> blocks for advanced interop.</p>
    </section>`})))()}var ar;function or(){return(or=e((()=>{h(),ar=()=>l`<section class="card settings-tab-panel is-active" data-tab-panel="ai">
      <h3>AI</h3>
      <p class="settings-hint">Process chat posts to <code>/api/process</code> (PWA SW, Capacitor Java, then process.u2re.space). Base URL and key below are the same fallback the backends use when core is down.</p>
      <form class="settings-panel-form" novalidate onsubmit="return false">
      <label class="field">
        <span>Base URL</span>
        <input placeholder="https://api.proxyapi.ru/v1" class="form-input" type="url" inputmode="url" autocomplete="off" data-field="ai.baseUrl" />
      </label>
      <label class="field">
        <span>API Key</span>
        <input placeholder="sk-..." class="form-input" type="password" autocomplete="off" data-field="ai.apiKey"/>
      </label>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="ui.showKey" />
        <span>Show API key</span>
      </label>
      <label class="field">
        <span>Model</span>
        <select class="form-select" data-field="ai.model"></select>
      </label>
      <label class="field" data-field-group="ai.customModel">
        <span>Custom model identifier</span>
        <input placeholder="provider/model-or-id" class="form-input" type="text" autocomplete="off" data-field="ai.customModel"/>
      </label>
      <label class="field">
        <span>Default reasoning effort</span>
        <select class="form-select" data-field="ai.defaultReasoningEffort">
            <option value="none">None</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
      </label>
      <details class="settings-spoiler" data-advanced-ai-spoiler>
        <summary>Advanced AI settings</summary>
        <div>
          
          <label class="field">
            <span>Default verbosity</span>
            <select class="form-select" data-field="ai.defaultVerbosity">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label class="field">
            <span>Max output tokens</span>
            <input placeholder="400000" class="form-input" type="number" inputmode="numeric" data-field="ai.maxOutputTokens" />
          </label>
          <label class="field">
            <span>Context truncation</span>
            <select class="form-select" data-field="ai.contextTruncation">
              <option value="disabled">Disabled</option>
              <option value="auto">Auto</option>
            </select>
          </label>
          <label class="field">
            <span>Prompt cache retention</span>
            <select class="form-select" data-field="ai.promptCacheRetention">
              <option value="in-memory">In-memory</option>
              <option value="24h">24h</option>
            </select>
          </label>
          <label class="field">
            <span>Max tool calls</span>
            <input placeholder="8" class="form-input" type="number" inputmode="numeric" data-field="ai.maxToolCalls" />
          </label>
          <label class="field checkbox form-checkbox">
            <input type="checkbox" data-field="ai.parallelToolCalls" />
            <span>Allow parallel tool calls</span>
          </label>
          <label class="field">
            <span>Timeout low (ms)</span>
            <input placeholder="60000" class="form-input" type="number" inputmode="numeric" data-field="ai.requestTimeout.low" />
          </label>
          <label class="field">
            <span>Timeout medium (ms)</span>
            <input placeholder="300000" class="form-input" type="number" inputmode="numeric" data-field="ai.requestTimeout.medium" />
          </label>
          <label class="field">
            <span>Timeout high (ms)</span>
            <input placeholder="900000" class="form-input" type="number" inputmode="numeric" data-field="ai.requestTimeout.high" />
          </label>
          <label class="field">
            <span>Max retries</span>
            <input placeholder="2" class="form-input" type="number" inputmode="numeric" data-field="ai.maxRetries" />
          </label>
        </div>
      </details>
      <label class="field">
        <span>Response language</span>
        <select class="form-select" data-field="ai.responseLanguage"></select>
      </label>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="ai.translateResults" />
        <span>Translate results</span>
      </label>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="ai.generateSvgGraphics" />
        <span>Generate SVG graphics</span>
      </label>
      <label class="field">
        <span>Speech Recognition language</span>
        <select class="form-select" data-field="speech.language"></select>
      </label>
      </form>
    </section>`})))()}var sr;function cr(){return(cr=e((()=>{h(),sr=()=>l`<section class="card settings-tab-panel" data-tab-panel="mcp">
      <h3>MCP</h3>
      <div class="mcp-section" data-mcp-section></div>
      <div class="mcp-actions">
        <button class="btn" type="button" data-action="add-mcp-server">Add MCP server</button>
      </div>
    </section>`})))()}var lr;function ur(){return(ur=e((()=>{h(),lr=()=>l`<section class="card settings-tab-panel" data-tab-panel="server">
      <h3>Server</h3>
      <p class="field-hint" style="margin: 0 0 0.75rem; opacity: 0.88; font-size: 0.9em;">
        Connect to the hub with server URL, short client id (L-196), and one ecosystem token.
      </p>
      <h4>Endpoint and identity</h4>
      <form class="settings-panel-form" novalidate onsubmit="return false">
      <label class="field">
        <span>Server URL</span>
        <input class="form-input" type="text" inputmode="url" autocomplete="off" placeholder="45.147.121.152 or 192.168.0.200" data-field="core.endpointUrl" />
      </label>
      <p class="field-hint">IP or domain only — port and protocol are auto-discovered (8434, 443, 8080, …). Use gateway for phone↔phone even on LAN.</p>
      <label class="field">
        <span>Associated device / client ID</span>
        <input class="form-input" type="text" autocomplete="off" data-field="core.userId" placeholder="L-196" />
      </label>
      <label class="field">
        <span>Ecosystem token</span>
        <input class="form-input" type="password" autocomplete="off" data-field="core.ecosystemToken" placeholder="Shared ecosystem key" />
      </label>
      <p class="field-hint">Replaces separate identification and control / access tokens — one key for the whole CWSP ecosystem.</p>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="core.allowInsecureTls" />
        <span>Allow self-signed / insecure TLS</span>
      </label>
      </form>
    </section>`})))()}var dr;function fr(){return(fr=e((()=>{h(),t(),kt(),ue(),dr=(e={})=>{let t=r({instructions:[],activeId:``,editingId:null,newLabel:``,newInstruction:``,isAdding:!1}),n=l`<div class="custom-instructions-editor">
        <div class="ci-row">
            <div class="ci-header">
                <h4>Custom Instructions</h4>
                <p class="ci-desc">Define custom instructions for AI operations. These can be activated for "Recognize & Copy" and selected in the Work Center.</p>
            </div>

            <div class="ci-active-select">
                <label>
                    <span>Active instruction:</span>
                    <select class="ci-select" data-action="select-active">
                        <option value="">None (use default)</option>
                    </select>
                </label>
            </div>
        </div>

        <div class="ci-list" data-list></div>

        <div class="ci-add-form" data-add-form hidden>
            <input type="text" class="ci-input" data-field="label" placeholder="Instruction label..." />
            <textarea class="ci-textarea" data-field="instruction" placeholder="Enter your custom instruction..." rows="4"></textarea>
            <div class="ci-add-actions">
                <button class="btn small primary" type="button" data-action="save-new">Add</button>
                <button class="btn small" type="button" data-action="cancel-add">Cancel</button>
            </div>
        </div>

        <div class="ci-actions">
            <button class="btn small" type="button" data-action="add">+ Add Instruction</button>
            <button class="btn small" type="button" data-action="add-templates">Add Templates</button>
        </div>
    </div>`,i=n.querySelector(`[data-list]`),a=n.querySelector(`[data-action='select-active']`),o=n.querySelector(`[data-add-form]`),s=n.querySelector(`[data-field='label']`),c=n.querySelector(`[data-field='instruction']`),u=()=>{i.replaceChildren();let n=t.instructions??[];if(!n.length)i.append(l`<div class="ci-empty">No custom instructions. Add one or use templates.</div>`);else for(let r of n){let n=t.editingId===r.id,a=t.activeId===r.id,o=l`<div class="ci-item ${a?`active`:``}" data-id="${r.id}">
                <div class="ci-item-header">
                    <span class="ci-item-label">${r.label}</span>
                    <div class="ci-item-actions">
                        ${a?l`<span class="ci-badge active">Active</span>`:l`<button class="btn tiny" type="button" data-action="activate">Use</button>`}
                        <button class="btn tiny" type="button" data-action="edit">Edit</button>
                        <button class="btn tiny danger" type="button" data-action="delete">×</button>
                    </div>
                </div>
                ${n?l`<div class="ci-edit-form">
                        <input type="text" class="ci-input" data-edit-field="label" value="${r.label}" />
                        <textarea class="ci-textarea" data-edit-field="instruction" rows="4">${r.instruction}</textarea>
                        <div class="ci-edit-actions">
                            <button class="btn small primary" type="button" data-action="save-edit">Save</button>
                            <button class="btn small" type="button" data-action="cancel-edit">Cancel</button>
                        </div>
                    </div>`:l`<div class="ci-item-preview">${f(r.instruction,120)}</div>`}
            </div>`;o.addEventListener(`click`,n=>{let i=n.target.closest(`[data-action]`)?.getAttribute(`data-action`);if(i===`activate`&&jt(r.id).then(p).then(()=>e.onUpdate?.()),i===`edit`&&(t.editingId=r.id,u()),i===`delete`&&confirm(`Delete "${r.label}"?`)&&Dt(r.id).then(p).then(()=>e.onUpdate?.()),i===`save-edit`){let n=o.querySelector(`[data-edit-field='label']`),i=o.querySelector(`[data-edit-field='instruction']`);Et(r.id,{label:n.value.trim()||r.label,instruction:i.value.trim()}).then(()=>(t.editingId=null,p())).then(()=>e.onUpdate?.())}i===`cancel-edit`&&(t.editingId=null,u())}),i.append(o)}},d=()=>{a.replaceChildren(),a.append(l`<option value="">None (use default)</option>`);for(let e of t.instructions??[]){let n=l`<option value="${e.id}">${e.label}</option>`;e.id===t.activeId&&(n.selected=!0),a.append(n)}},f=(e,t)=>!e||e.length<=t?e||``:e.slice(0,t).trim()+`…`,p=async()=>{let e=await Tt(),n=Array.isArray(e)?{instructions:e,activeId:``,activeInstruction:null}:e;t.instructions=n?.instructions??[],t.activeId=n?.activeId??``,u(),d()};return n.addEventListener(`click`,n=>{let r=n.target.closest(`[data-action]`)?.getAttribute(`data-action`);if(r===`add`&&(t.isAdding=!0,o.hidden=!1,s.value=``,c.value=``,s.focus()),r===`cancel-add`&&(t.isAdding=!1,o.hidden=!0),r===`save-new`){let n=s.value.trim(),r=c.value.trim();if(!r){c.focus();return}Ot(n||`Custom`,r).then(e=>{if(e)return t.isAdding=!1,o.hidden=!0,p()}).then(()=>e.onUpdate?.())}if(r===`add-templates`){let n=new Set((t.instructions??[]).map(e=>e.label.trim().toLowerCase())),r=de.filter(e=>!n.has(e.label.trim().toLowerCase()));if(!r.length){alert(`All templates are already added.`);return}At(r.map(e=>({label:e.label,instruction:e.instruction,enabled:e.enabled}))).then(p).then(()=>e.onUpdate?.())}}),a.addEventListener(`change`,()=>{let t=a.value||``;jt(t||null).then(p).then(()=>e.onUpdate?.())}),p(),n}})))()}var pr;function mr(){return(mr=e((()=>{h(),fr(),pr=e=>l`<section class="card settings-tab-panel" data-tab-panel="instructions" data-section="instructions">
      <h3>Recognition Instructions</h3>
      <div data-custom-instructions="editor">
        ${dr({onUpdate:()=>e(`Instructions updated.`)})}
      </div>
    </section>`})))()}var hr;function gr(){return(gr=e((()=>{h(),hr=()=>l`<section class="card settings-tab-panel" data-tab-panel="extension" data-section="extension" hidden>
      <h3>Extension</h3>
      <label class="field">
        <span>Local hub URL (Neutralino / desk backend)</span>
        <input class="form-input" type="text" inputmode="url" autocomplete="off" placeholder="https://127.0.0.1:8434/" data-field="shell.localHubUrl" />
      </label>
      <p class="field-hint">Chrome wire hub for L-110-crx only. Independent from CWSP → Relay / gateway.</p>
      <label class="field checkbox form-checkbox">
        <input type="checkbox" data-field="core.ntpEnabled" />
        <span>Enable New Tab Page (CWSP-shell speed dial)</span>
      </label>
    </section>`})))()}var _r,B,vr,yr,br,xr,Sr,Cr;function V(){return(V=e((()=>{_r=new Map,B=e=>{let t=String(e?.id||``).trim();if(!t)return()=>{};let n={...e,id:t};return _r.set(t,n),()=>{_r.get(t)===n&&_r.delete(t)}},vr=()=>[..._r.values()].sort((e,t)=>(e.order??100)-(t.order??100)||e.id.localeCompare(t.id)),yr=(e,t)=>{if(e&&t)return t.split(`.`).reduce((e,t)=>{if(typeof e==`object`&&e)return e[t]},e)},br=(e,t,n)=>{if(!e||!t)return;let r=t.split(`.`),i=e;for(let e=0;e<r.length-1;e+=1){let t=r[e],n=i[t];typeof n==`object`&&n||(i[t]={}),i=i[t]}i[r[r.length-1]]=n},xr=e=>{let t=e,n=(e.getAttribute(`data-field-type`)||``).toLowerCase();if(n===`boolean`||t.type===`checkbox`)return!!t.checked;let r=`value`in t?String(t.value??``):``;if(n===`number`||t.type===`number`){let e=Number(r);return Number.isFinite(e)?e:void 0}if(n===`json`)try{return r.trim()?JSON.parse(r):void 0}catch{return}if(t.type!==`password`||r.trim())return r},Sr=(e,t)=>{e.querySelectorAll(`[data-field]`).forEach(e=>{let n=e.getAttribute(`data-field`);if(!n)return;let r=yr(t,n);if(r===void 0)return;let i=e;if(i.type===`checkbox`)i.checked=!!r;else if(e.getAttribute(`data-field-type`)===`json`)try{i.value=typeof r==`string`?r:JSON.stringify(r,null,2)}catch{i.value=``}else`value`in i&&(i.value=String(r??``))})},Cr=(e,t)=>{let n=t;e.querySelectorAll(`[data-field]`).forEach(e=>{let t=e.getAttribute(`data-field`);if(!t)return;let r=xr(e);r!==void 0&&br(n,t,r)})}})))()}var H,wr,U,Tr,W,G,K,q,Er,J;function Y(){return(Y=e((()=>{H=e=>{let t=document.createElement(`p`);return t.className=`field-hint`,t.textContent=e,t},wr=e=>{let t=document.createElement(`h4`);return t.textContent=e,t},U=(e,t,n=``,r=`text`)=>{let i=document.createElement(`label`);i.className=`field`;let a=document.createElement(`span`);a.textContent=e;let o=document.createElement(`input`);return o.className=`form-input`,o.type=r,o.autocomplete=`off`,o.setAttribute(`data-field`,t),n&&(o.placeholder=n),i.append(a,o),i},Tr=(e,t,n={})=>{let r=document.createElement(`label`);r.className=`field`;let i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`input`);return a.className=`form-input`,a.type=`number`,a.setAttribute(`data-field`,t),n.min&&(a.min=n.min),n.max&&(a.max=n.max),n.step&&(a.step=n.step),n.placeholder&&(a.placeholder=n.placeholder),r.append(i,a),r},W=(e,t)=>{let n=document.createElement(`label`);n.className=`field checkbox form-checkbox`;let r=document.createElement(`input`);r.type=`checkbox`,r.setAttribute(`data-field`,t);let i=document.createElement(`span`);return i.textContent=e,n.append(r,i),n},G=(e,t,n)=>{let r=document.createElement(`label`);r.className=`field`;let i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`select`);a.className=`form-select`,a.setAttribute(`data-field`,t);for(let[e,t]of n){let n=document.createElement(`option`);n.value=e,n.textContent=t,a.appendChild(n)}return r.append(i,a),r},K=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=n?.className||(n?.primary?`view-settings__btn view-settings__btn--primary`:`view-settings__btn`),r.setAttribute(`data-action`,t),r.textContent=e,r},q=(...e)=>{let t=document.createElement(`div`);t.className=`field settings-action-row`,t.style.display=`flex`,t.style.flexWrap=`wrap`,t.style.gap=`0.5rem`;for(let n of e)t.appendChild(n);return t},Er=(e,t,n)=>{let r=document.createElement(`div`);r.className=`field settings-secret-field`,r.setAttribute(`data-secret-field`,t);let i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`div`);a.style.cssText=`display:flex;gap:.4rem;align-items:center;margin-top:.3rem;`;let o=document.createElement(`input`);o.className=`form-input`,o.type=`password`,o.readOnly=!0,o.autocomplete=`off`,o.spellcheck=!1,o.placeholder=n?.placeholder||`••••••`,o.setAttribute(`data-${t}`,`1`),o.setAttribute(`data-secret-input`,t),o.value=``,n?.mono?(o.style.fontFamily=`ui-monospace, SFMono-Regular, Menlo, monospace`,o.style.fontSize=`0.9rem`,o.style.letterSpacing=`0.04em`):(o.style.fontSize=`1.15rem`,o.style.fontWeight=`700`,o.style.letterSpacing=`0.12em`),o.style.flex=`1 1 auto`,o.style.minWidth=`0`;let s=document.createElement(`button`);s.type=`button`,s.className=`view-settings__btn`,s.textContent=`View`,s.title=`Show / hide`,s.setAttribute(`data-action`,`control-secret-toggle`),s.setAttribute(`data-secret-for`,t);let c=document.createElement(`button`);c.type=`button`,c.className=`view-settings__btn`,c.textContent=`Copy`,c.title=`Copy to clipboard`,c.setAttribute(`data-action`,`control-secret-copy`),c.setAttribute(`data-secret-for`,t);let l=document.createElement(`p`);l.className=`field-hint`,l.setAttribute(`data-secret-meta`,t),l.style.margin=`0.2rem 0 0`,l.textContent=``;let u=()=>{let e=o.dataset.revealed===`1`;o.type=e?`text`:`password`,s.textContent=e?`Hide`:`View`};return s.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),o.dataset.revealed=o.dataset.revealed===`1`?`0`:`1`,u()}),c.addEventListener(`click`,async e=>{e.preventDefault(),e.stopPropagation();let t=String(o.value||``).trim();if(t)try{await navigator.clipboard.writeText(t);let e=c.textContent;c.textContent=`Copied`,window.setTimeout(()=>{c.textContent=e||`Copy`},1200)}catch{o.type=`text`,o.select();try{document.execCommand(`copy`)}catch{}u()}}),a.append(o,s,c),r.append(i,a,l),r},J=(e,t,n)=>{let r=document.createElement(`section`);r.className=`card settings-tab-panel`,r.setAttribute(`data-tab-panel`,e),r.hidden=!0;let i=document.createElement(`h3`);i.textContent=t,r.appendChild(i);for(let e of n)typeof e==`string`?r.appendChild(wr(e)):r.appendChild(e);return r}})))()}var Dr,Or,kr,Ar,jr,Mr,Nr;function Pr(){return(Pr=e((()=>{V(),g(),Y(),Dr=[{sku:`explorer`,label:`Explorer`},{sku:`document`,label:`Document`},{sku:`process`,label:`Process`},{sku:`transfer`,label:`Transfer`}],Or=e=>e.sku||y(),kr=(e,t)=>{let n=document.createElement(`p`);return n.className=`field-hint`,n.setAttribute(`data-apk-local-version`,`1`),n.setAttribute(`data-apk-sku`,e),n.textContent=t,n},Ar=e=>{let t=K(`Check`,`apk-update-check`),n=K(`Download & install`,`apk-update-install`,{primary:!0});return t.setAttribute(`data-apk-sku`,e),n.setAttribute(`data-apk-sku`,e),q(t,n)},jr=(e,t)=>{let n=document.createElement(`div`);n.className=`apk-update-fleet-row`,n.setAttribute(`data-apk-sku-row`,e);let r=document.createElement(`h4`);r.textContent=t;let i=b(e);return n.append(r,kr(e,`Not checked — tap Check`),Ar(e),H(e===`transfer`?`Reads ${i} (ecosystem token). Newer versionCode or versionName is an update.`:`Reads ${i}. Newer versionCode or versionName is an update.`)),n},Mr=e=>{let t=Or(e),n=t?b(t):``,r=y(),i=String(e.hubSection||`hub`),a=r===`launcher`&&t&&t!==`launcher`,o=r===`launcher`&&(!e.hubSection||i===`hub`),s=a?t===`transfer`?"Updates CWSP-transfer (`latest.json` / space.u2re.cwsp). Needs ecosystem token.":`Updates the installed ${t} APK (${n||`channel`}).`:t===`launcher`?`This launcher reads latest-launcher.json. Other ecosystem APKs are listed below when this is the Shell APK.`:t===`transfer`?`This hub APK reads latest.json (ecosystem token). Other SKUs are not installed from here.`:n?`This app reads ${n} for its own APK only.`:`Checks the gateway release that matches this installed package.`,c=[o?`This launcher`:`App update (dev)`,kr(t||`launcher`,`Installed version: … (tap Check to refresh)`),G(`Update source`,`shell.apkUpdateSource`,[[`wan`,`WAN — https://45.147.121.152:8434`],[`lan`,`LAN — https://192.168.0.200:8434`],[`relay`,`Current Relay (core.endpointUrl)`]]),Ar(t||`launcher`),H(s)];if(o){c.push(`Ecosystem APKs`,H(`Check or install Explorer, Document, Process, and Transfer from this launcher.`));for(let e of Dr)c.push(jr(e.sku,e.label))}return c},Nr=()=>B({id:`apk-update`,label:`Updates`,order:90,surfaces:[`capacitor`,`native`,`environment`],render:e=>J(`apk-update`,`Updates`,Mr(e)),load:(e,t)=>{let n=t.querySelector(`[data-field="shell.apkUpdateSource"]`);if(n){let t=String(e.shell?.apkUpdateSource||`wan`).trim();n.value=t===`lan`||t===`relay`?t:`wan`}}})})))()}var Fr,Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr;function Jr(){return(Jr=e((()=>{V(),j(),Y(),D(),Fr=`Separate with comma, semicolon, space, or newline. Short IDs: L-110, L-196, L-200, L-208, L-210.`,Ir=`L-110`,Lr=e=>/^L-\d{1,3}-crx$/i.test(String(e??``).trim()),Rr=(...e)=>{for(let t of e){let e=String(t??``).trim();if(e&&!Lr(e))return e}return Ir},zr=e=>{let t=e.surface===`crx`||!!e.isExtension,n=[H(t?`CWSP tab syncs Neutralino portable (/service/config + clipboard-hub). Chrome wire hub URL is under Extension → Local hub URL — not this Relay field.`:`Persist to IDB; Neutralino/WebNative also syncs to Node portable.config + clipboard-hub.`),`Connection`,U(`Relay / gateway host`,`core.endpointUrl`,`https://192.168.0.200:8434;https://45.147.121.152:8434`),H(t?`Neutralino/Node gateway SoT only. Does not overwrite Extension Local hub URL. External/WAN hosts may require the ecosystem token (and gateway login for Control).`:"Coordinator / gateway. Multi-hub: separate with `;` or `,` (never `:`). Always include :8434 — bare host dials :443 where /ws is not served (404)."),U(`Direct host (optional)`,`core.ops.directUrl`,`https://192.168.0.110:8434`),H(`Optional direct peer (desk). Leave empty when phones only talk via gateway.`)];return t?n.push(U(`Client id (Neutralino / backend)`,`shell.clientId`,`L-110`),H(`Desk Node identity for portable.config / clipboard-hub / PNA. Chrome wire peer stays under Extension (L-110-crx).`)):n.push(U(`Client id`,`core.userId`,`L-196 or L-110`),H(`Short fleet id (L-196, L-210, …).`)),n.push(U(`Ecosystem token`,`core.ecosystemToken`,`shared ecosystem key`,`password`),H(t?`Shared ecosystem key for Neutralino + Chrome hub auth. WAN / external Relay or Local hub still needs this token (Control may also require gateway login).`:`One shared token for identification + control (replaces separate identifier / access tokens). Leave blank on Save to keep the stored token.`),U(`Destination node ids`,`core.socket.routeTarget`,`desk; L-210; phone`),H(Fr+` Names resolve locally: desk→L-110, phone→L-196, gateway→L-200.`),U(`Device name map`,`shell.deviceAliases`,`desk=L-110; pixel=L-210; fold=L-208`),H("Extra names for the built-in fleet map (desk/ultrabook=L-110, phone=L-196). `name=L-id` or JSON."),U(`Bluetooth addresses`,`shell.deviceBluetooth`,`L-110=AA:BB:CC:DD:EE:FF; L-196=…`),H(`Classic Bluetooth MAC per id. Empty = bonded-device name match (L-210 in the adapter name).`),W(`Bluetooth transfer (no gateway)`,`shell.bluetoothEnabled`),W(`Prefer Bluetooth over hub`,`shell.preferBluetooth`),H(`Clipboard, images, and files ≤2 MiB over RFCOMM. Works when the gateway is down or this Prefer toggle is on.`),W(`Allow insecure TLS`,`core.allowInsecureTls`)),n},Br=()=>[`Clipboard`,W(`Accept inbound clipboard`,`shell.acceptInboundClipboardData`),W(`Apply remote clipboard to device`,`shell.applyRemoteClipboardToDevice`),U(`Inbound clipboard allow ids`,`shell.clipboardInboundAllowIds`,`* or L-196;L-210`),H(Fr),U(`Share-intent destination ids`,`shell.clipboardShareDestinationIds`,`L-196;L-210;L-110`),H(Fr),`Clipboard prompt`,G(`Outbound mode`,`shell.clipboardOutboundMode`,[[`auto`,`Auto — share + show popup (Erase optional)`],[`ask`,`Ask — hold share until confirmed`]]),G(`Inbound mode`,`shell.clipboardInboundMode`,[[`auto`,`Auto — apply + show popup (Undo optional)`],[`ask`,`Ask — hold apply until confirmed`]]),W(`Show Erase on outbound auto popup`,`shell.clipboardOutboundShowErase`),W(`Show Undo on inbound auto popup`,`shell.clipboardInboundShowUndo`),Tr(`Popup auto-dismiss (ms)`,`shell.clipboardPromptDismissMs`,{min:`1000`,step:`500`,placeholder:`10000`}),H(`On Ask mode, dismiss / timeout means no share and no apply. Defaults to 10000ms.`)],Vr=e=>{let t=[`Files transfer`,H("Open-with / share-target and files:offer use these knobs. Empty destinations open a peer picker. Wildcards (`*`) need Allow share to all."),W(`Accept inbound files`,`shell.acceptInboundFilesData`),U(`Default destination ids`,`shell.filesShareDestinationIds`,`L-196;L-210 (empty = picker)`),H(Fr),W(`Allow share to all (*)`,`shell.filesAllowShareToAll`),H(`SECURITY: off by default — blocks accidental fleet-wide files:offer fan-out.`),G(`Open for share`,`shell.filesOpenForShareMode`,[[`auto`,`Auto — offer when destinations are set`],[`manual`,`Manual — always ask for destinations`]]),G(`Inbound accept`,`shell.filesInboundMode`,[[`ask`,`Ask — Accept / Decline prompt`],[`auto`,`Auto — accept into landing folder`]]),W(`Copy received files to clipboard (for Paste / re-share)`,`shell.filesCopyOnReceive`),H(`Neutralino/Windows: after Accept, place landed files on CF_HDROP (Explorer Paste). On by default.`),G(`Byte transport hint`,`shell.filesByteTransport`,[[`auto`,`Auto — receiver chooses`],[`http`,`HTTP blob GET/PUT`],[`ws`,`WebSocket chunks`],[`bluetooth`,`Bluetooth RFCOMM (≤2 MiB, no gateway)`]]),H(`Transport hint is advisory. Large batches still need a live blob endpoint (W4); small batches may embed.`)];if(e.surface===`capacitor`||e.surface===`native`){let e=document.createElement(`p`);e.className=`field-hint`,e.setAttribute(`data-files-saf-uri`,`1`),e.textContent=`SAF folder: (not set)`;let n=document.createElement(`p`);n.className=`field-hint`,n.setAttribute(`data-files-storage-paths`,`1`),n.style.whiteSpace=`pre-wrap`,n.textContent=`Staging / landing paths: tap Show paths.`,t.push(`Files storage (Capacitor)`,G(`Save received files to`,`shell.filesLandingMode`,[[`app`,`App storage (private — default)`],[`downloads`,`Downloads (user-visible)`],[`saf`,`SAF folder (pick below)`]]),H(`App storage is NOT under Android/data in File Manager. After install, open Files → sidebar → “CWSP Files” (DocumentsProvider / SAF). Or use Downloads / SAF landing, Show paths, Share README.`),e,q(K(`Choose SAF folder`,`files-storage-pick-saf`,{primary:!0}),K(`Clear SAF folder`,`files-storage-clear-saf`)),W(`Ask for folder every time if SAF unset`,`shell.filesAskDirEveryTime`),G(`Temp staging place`,`shell.filesStagingRoot`,[[`app`,`App internal (files/) — default`],[`cache`,`App cache (may be purged)`],[`external`,`App external (Android/data/… — OEM may hide)`]]),H(`Outgoing (Open-with) and incoming unpack stage here first, then export to the Save location above.`),n,q(K(`Show paths`,`files-storage-show-paths`),K(`Browse CWSP Files…`,`files-storage-open-explorer`),K(`Share README…`,`files-storage-share-readme`)),`File access permissions`,(()=>{let e=document.createElement(`p`);return e.className=`field-hint`,e.setAttribute(`data-files-perm-status`,`1`),e.style.whiteSpace=`pre-wrap`,e.textContent=`Permissions: tap Refresh status. Media/storage is a runtime dialog; all-files opens system settings.`,e})(),q(K(`Refresh status`,`files-storage-perm-status`),K(`Request media access`,`files-storage-request-media`,{primary:!0}),K(`Allow manage all files…`,`files-storage-request-all-files`)),H(`All-files access (MANAGE_EXTERNAL_STORAGE) is for shared storage / USB / MediaStore — not other apps’ Android/data. Our tree stays under Files → CWSP Files. Play may review this permission if you publish.`))}return t},Hr=()=>[`Native wire (Capacitor)`,W(`Prefer native Java WebSocket`,`core.interop.preferNativeWebsocket`),W(`Maintain hub socket in background`,`shell.maintainHubSocketConnection`)],Ur=()=>[`Control pairing`,Er(`Public token`,`control-public-token`,{mono:!0,placeholder:`••••••••••••`}),Er(`Device code (20s, +10s grace)`,`control-device-code`,{placeholder:`••••••`}),q(K(`Refresh code`,`control-pairing-refresh`),K(`Regenerate public token`,`control-public-token-regenerate`)),H(`Copy order for https://cwsp.u2re.space: Public token, then live Device code. Values are hidden by default — use View / Copy. Session ≤ 1 hour. Regenerating the public token invalidates old pairings.`)],Wr=()=>{let e=document.createElement(`p`);return e.className=`field-hint`,e.setAttribute(`data-crx-control-status`,`1`),e.textContent=`Control: …`,[`Control pairing`,e,q(K(`Pair Control…`,`crx-control-pair`,{primary:!0}),K(`Unpair`,`crx-control-unpair`)),H(`Opens a pairing dialog (public token + 20s device code from Neutralino). Persistent session authorizes Copy & Share / Paste by CWSP and CWSP tab sync.`)]},Gr=()=>{try{let e=globalThis;if(e.NL_OS!=null||e.NL_PORT!=null||e.Neutralino||e.Capacitor?.isNativePlatform?.())return!1;let t=String(e.Capacitor?.getPlatform?.()||``).toLowerCase();if(t===`android`||t===`ios`)return!1;let n=String(location.hostname||``).toLowerCase();return!n||n===`localhost`||n===`127.0.0.1`||n===`[::1]`?!1:location.protocol===`https:`}catch{return!1}},Kr=()=>[`Device`,W(`Start CWSP on boot`,`shell.autoStartOnBoot`),W(`Foreground CWSP service`,`shell.bridgeDaemonEnabled`),W(`Allow Control API`,`shell.allowControlApi`),H(`Allow Control API listens on :8434 so public CWSP Control can pair (public token + 20s code + Accept). Ecosystem token stays on-device for the hub — not used as the Control SPA password.`),...Ur(),W(`Enable remote clipboard bridge`,`shell.enableRemoteClipboardBridge`),W(`Accept contacts bridge`,`shell.acceptContactsBridgeData`),H(`Save may request contacts / notifications when those toggles are on. SMS is not used.`)],qr=()=>B({id:`cwsp`,label:`CWSP`,order:55,excludeSurfaces:[`markdown`,`environment`],render:e=>{let t=[...zr(e),...Br(),...Vr(e)];return e.surface===`capacitor`||e.surface===`native`?t.push(...Hr(),...Kr()):e.surface===`crx`||e.isExtension?t.push(...Wr()):Gr()||t.push(...Hr(),...Ur()),J(`cwsp`,`CWSP`,t)},load:(e,t)=>{let n=t.querySelector(`[data-field="core.ecosystemToken"]`);n&&(n.value=xe(e));let r=t.querySelector(`[data-field="shell.clientId"]`);if(r){let t=Rr(r.value,e.shell?.clientId,e.core?.userId);r.value=t,e.shell={...e.shell||{},clientId:t}}let i=t.querySelector(`[data-files-saf-uri]`);if(i){let t=String(e.shell?.filesIncomingDir||``).trim();i.textContent=t?`SAF folder: ${t.length>72?`${t.slice(0,36)}…${t.slice(-28)}`:t}`:`SAF folder: (not set)`}let a=t.querySelector(`button[data-action="control-pairing-refresh"]`);if(a){queueMicrotask(()=>a.click());let e=Number(t.__cwspPairTimer||0);e&&clearInterval(e),t.__cwspPairTimer=window.setInterval(()=>{t.isConnected&&a.click()},2500)}let o=t.querySelector(`[data-crx-control-status]`);o&&O(()=>import(`./crx-control-session-DpF6ySrb.js`).then(e=>e.formatCrxControlSessionStatus()),[],import.meta.url).then(e=>{o.isConnected&&(o.textContent=e)}).catch(()=>{o.textContent=`Control: status unavailable`})},save:e=>{A(e),Lr(e.shell?.clientId)&&(e.shell={...e.shell||{},clientId:Rr(e.core?.userId)})}})})))()}var Yr;function Xr(){return(Xr=e((()=>{Yr=()=>()=>void 0})))()}var Zr;function Qr(){return(Qr=e((()=>{V(),Y(),Zr=()=>B({id:`reader`,label:`Reader`,order:60,requiresView:`viewer`,render:()=>J(`reader`,`Reader`,[Tr(`Default zoom (%)`,`views.reader.zoomPercent`,{min:`50`,max:`300`,step:`10`,placeholder:`100`}),W(`Wrap long lines`,`views.reader.wrapLongLines`)])})})))()}var X,$r,ei,ti,ni,ri,ii,ai,oi;function si(){return(si=e((()=>{V(),ve(),g(),Y(),X=[[`ask`,`Follow default / this app`],[`display`,`Display here`],[`viewer`,`Markdown (in this app)`],[`document`,`CWSP-document`],[`explorer`,`CWSP-explorer`],[`workcenter`,`CWSP-process`],[`transfer`,`CWSP-transfer`],[`wallpaper`,`Wallpaper if it fits, otherwise viewer`],[`external`,`New tab / browser`],[`system`,`Android / system chooser`]],$r=[[`ask`,`Follow default / this app`],[`display`,`Display here`],[`viewer`,`Markdown (in this app)`],[`document`,`Stay in this app`],[`external`,`New tab / browser`]],ei=[[`inline`,`Inline window (same tab)`],[`native-window`,`Separate window`],[`new-tab`,`New tab (file as-is)`]],ti=[[`document`,`CWSP-document`],[`system`,`Ask Android (Open with…)`],[`transfer`,`CWSP-transfer`],[`workcenter`,`CWSP-process`]],ni=[[`ask`,`Follow Open / click`],...ti],ri=[[`wallpaper`,`Wallpaper if it fits, otherwise viewer`],[`viewer`,`Markdown (in this app)`],[`document`,`CWSP-document`],[`workcenter`,`CWSP-process`],[`transfer`,`CWSP-transfer`],[`ask`,`Wallpaper if it fits, otherwise pin a shortcut`],[`system`,`Android / system chooser`],[`external`,`New tab / browser`]],ii=(e,t)=>{let n=String(e.hubSection||``).trim(),r=String(e.sku||``).trim(),i=String(e.surface||``).trim();return n===`hub`?!0:n===`document`?t===`viewer`:n===`explorer`?t===`explorer`:n===`process`?t===`process`:n===`transfer`?t===`transfer`:n?t===`shell`:r===`document`||i===`markdown`?t===`viewer`:r===`explorer`?t===`explorer`:r===`process`?t===`process`:r===`transfer`?t===`transfer`:r===`launcher`||i===`environment`?t===`shell`||t===`explorer`:r===`crx`||i===`crx`?t===`crx`||t===`explorer`:!0},ai=(e,t,n)=>[wr(e),H(t),...n?.map?.(e=>typeof e==`string`?G(e,e,X):e)],oi=()=>B({id:`open-files`,label:`Open & share`,order:22,render:e=>{let t=[H(`Where files go when you open, share, or launch them. “Follow default” keeps the current app’s behavior.`)];if(ii(e,`viewer`)){let n=e.sku===`document`||e.hubSection===`document`||e.surface===`markdown`,r=n?$r:X;t.push(...ai(`Markdown / document`,n?`Drop, paste, share, and open always paint in this viewer. Sibling-app sinks are not available here.`:`Opened, pasted, dropped, or shared into the viewer.`,[G(`When a file opens`,`openPolicy.viewer.channels.open`,r),G(`Share target`,`openPolicy.viewer.channels.share-target`,r),G(`Launch queue`,`openPolicy.viewer.channels.launch-queue`,r),G(`Markdown`,`openPolicy.viewer.kinds.markdown`,r),G(`Text`,`openPolicy.viewer.kinds.text`,r),G(`Documents (PDF, Office)`,`openPolicy.viewer.kinds.document`,r),G(`Images`,`openPolicy.viewer.kinds.image`,r),G(`Other files`,`openPolicy.viewer.kinds.other`,r)]))}if(ii(e,`explorer`)){let n=e.surface===`capacitor`||e.surface===`native`||ee();t.push(...ai(`Explorer`,n?`These rows are Android-only. They do not change the site / PWA / CRX. Open / click is CWSP-document or Ask Android; a file-type row overrides it only when it is not “Follow Open / click”.`:`These rows are site / PWA / CRX only. They do not change the Android Explorer APK. Markdown and images open in an inline window unless you pick a separate window or a new tab.`,n?[G(`Open / click`,`openPolicy.explorer.nativeOpen`,ti),G(`Markdown`,`openPolicy.explorer.nativeKinds.markdown`,ni),G(`Text`,`openPolicy.explorer.nativeKinds.text`,ni),G(`Documents`,`openPolicy.explorer.nativeKinds.document`,ni),G(`Images`,`openPolicy.explorer.nativeKinds.image`,ni),G(`Other files`,`openPolicy.explorer.nativeKinds.other`,ni)]:[G(`Open markdown / images in`,`openPolicy.explorer.placement`,ei),G(`Open / click`,`openPolicy.explorer.channels.open`,X),G(`Double-click`,`openPolicy.explorer.channels.dblclick`,X),G(`Markdown`,`openPolicy.explorer.kinds.markdown`,X),G(`Text`,`openPolicy.explorer.kinds.text`,X),G(`Documents`,`openPolicy.explorer.kinds.document`,X),G(`Images`,`openPolicy.explorer.kinds.image`,X),G(`Other files`,`openPolicy.explorer.kinds.other`,X)]))}return ii(e,`shell`)&&t.push(...ai(`Environment / shell`,`Launch queue, Capacitor open-with, share, and drop/paste on the home grid. Per-tile “Open link in” still wins.`,[G(`Share target`,`openPolicy.shell.channels.share-target`,X),G(`Launch queue`,`openPolicy.shell.channels.launch-queue`,X),G(`Capacitor open-with`,`openPolicy.shell.channels.capacitor`,X),G(`Markdown`,`openPolicy.shell.kinds.markdown`,X),G(`Text`,`openPolicy.shell.kinds.text`,X),G(`Documents`,`openPolicy.shell.kinds.document`,X),H(`Images on CWSP-shell: a photo that is large enough and not a strip/icon becomes wallpaper. Anything that does not fit opens in the viewer.`),G(`Images`,`openPolicy.shell.kinds.image`,ri),G(`Links`,`openPolicy.shell.kinds.url`,X)])),ii(e,`crx`)&&t.push(...ai(`Chrome extension`,`Markdown, images, documents, and snip results from CWSP-crx.`,[G(`Markdown`,`openPolicy.crx.kinds.markdown`,X),G(`Documents`,`openPolicy.crx.kinds.document`,X),G(`Images`,`openPolicy.crx.kinds.image`,X),G(`Snip results`,`openPolicy.crx.channels.snip`,X)])),ii(e,`process`)&&t.push(...ai(`Work Center / process`,`Defaults when Work Center is the receiver (share, launch, open-with).`,[G(`Text`,`openPolicy.process.kinds.text`,X),G(`Documents`,`openPolicy.process.kinds.document`,X),G(`Images`,`openPolicy.process.kinds.image`,X),G(`Links`,`openPolicy.process.kinds.url`,X),G(`Share target`,`openPolicy.process.channels.share-target`,X),G(`Launch queue`,`openPolicy.process.channels.launch-queue`,X),G(`Capacitor open-with`,`openPolicy.process.channels.capacitor`,X)])),ii(e,`transfer`)&&t.push(...ai(`Transfer`,`What to do when Transfer receives a type or share.`,[G(`Text`,`openPolicy.transfer.kinds.text`,X),G(`Documents`,`openPolicy.transfer.kinds.document`,X),G(`Images`,`openPolicy.transfer.kinds.image`,X),G(`Links`,`openPolicy.transfer.kinds.url`,X),G(`Share target`,`openPolicy.transfer.channels.share-target`,X)])),J(`open-files`,`Open & share`,t)},load:(e,t)=>{e.openPolicy=k(e),Sr(t,e)},save:e=>{e.openPolicy=be(e.openPolicy),_e(e)}})})))()}var ci,li,ui,di,fi,pi;function mi(){return(mi=e((()=>{V(),we(),ve(),Y(),ci=[[`attach`,`Open as attachment in chat`],[`process`,`Run AI and write to clipboard`]],li=(e,t)=>{let n=G(e,t,[[``,`Active instruction`]]);return n.querySelector(`select`)?.setAttribute(`data-instruction-select`,``),n},ui=(e,t)=>{let n=t.ai?.customInstructions||[];e.querySelectorAll(`[data-instruction-select]`).forEach(e=>{let t=e.value;e.replaceChildren();let r=document.createElement(`option`);r.value=``,r.textContent=`Active instruction`,e.appendChild(r);for(let t of n){let n=document.createElement(`option`);n.value=t.id,n.textContent=t.label||t.id,e.appendChild(n)}t&&[...e.options].some(e=>e.value===t)&&(e.value=t)})},di=e=>[wr(Te[e]),G(`When ${Te[e].toLowerCase()} arrives`,`ai.processIngress.kinds.${e}.mode`,ci),li(`Default instruction`,`ai.processIngress.kinds.${e}.instructionId`)],fi=e=>{e.ai&&(delete e.ai.autoProcessShared,delete e.ai.shareTargetMode);let t=e.views?.workcenter;t&&(delete t.autoRunPinned,delete t.defaultInstructionId)},pi=()=>B({id:`workcenter`,label:`Process`,order:20,requiresView:`workcenter`,manualFields:!0,render:()=>J(`workcenter`,`Process`,[H(`Share Target, Android Share, Open with, and Launch Queue use one action per type. Attach puts the file in chat. Process runs AI in the background and writes the result to the clipboard.`),wr(`Incoming file types`),...ye.flatMap(e=>di(e))]),load:(e,t)=>{e.ai=e.ai||{},e.ai.processIngress=Ce(e.ai.processIngress),fi(e),ui(t,e),Sr(t,e)},save:(e,t)=>{Cr(t,e),e.ai=e.ai||{},e.ai.processIngress=Ce(e.ai.processIngress);let n=e.ai.processIngress,r=!1;for(let e of ye){let t=n.kinds[e];t.copyToClipboard=t.mode===`process`,t.mode===`process`&&(r=!0)}n.backgroundClipboard=r,fi(e)}})})))()}var hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai,ji,Mi,Ni,Pi,Z,Fi,Ii,Li,Ri,zi,Bi;function Vi(){return(Vi=e((()=>{V(),Y(),hi=`cw::workspace::grid-layout`,gi=`rs-open-link-target`,_i=`cwsp:workspace-grid`,vi=[[`squircle`,`Squircle`],[`circle`,`Circle`],[`square`,`Rounded square`],[`wavy`,`Wavy`]],yi=[[`open-link`,`Open link`],[`open-view`,`Open view`]],bi=[[`name`,`Name`],[`installed`,`Date installed`],[`updated`,`Date updated`],[`color`,`Color (including mask)`],[`category`,`Category`],[`package`,`Package`]],xi=[[`asc`,`Ascending`],[`desc`,`Descending`]],Si=[[`inline`,`Inline (iframe / env window, same tab)`],[`external-app`,`External app (Android chooser)`],[`viewer`,`Markdown (in this app)`],[`document`,`CWSP-document`],[`explorer`,`CWSP-explorer`],[`workcenter`,`CWSP-process`],[`transfer`,`CWSP-transfer`],[`native-window`,`Native window (new browser window)`],[`new-tab`,`New tab`]],Ci=[[`compact`,`Compact (0.78)`],[`fit`,`Fit (1.0 — no zoom)`],[`fill`,`Fill (1.28 — adaptive default)`],[`zoom`,`Zoom (1.5)`],[`max`,`Max (1.75)`]],wi=new Set(vi.map(([e])=>e)),Ti=new Set(yi.map(([e])=>e)),Ei=new Set(Si.map(([e])=>e)),Di=new Set(Ci.map(([e])=>e)),Oi=(e,t)=>{let n=Number(e);return Number.isFinite(n)?Math.max(1,Math.min(16,Math.round(n))):t},ki=(e,t=`squircle`)=>{let n=String(e||``).trim().toLowerCase();return wi.has(n)?n:t},Ai=(e,t=`open-link`)=>{let n=String(e||``).trim().toLowerCase();return Ti.has(n)?n:t},ji=(e,t=`fill`)=>{let n=String(e||``).trim().toLowerCase();return n===`small`||n===`0.78`?`compact`:n===`1`||n===`contain`?`fit`:n===`adaptive`||n===`1.28`?`fill`:n===`1.5`?`zoom`:n===`large`||n===`1.75`?`max`:Di.has(n)?n:t},Mi=(e,t=`inline`)=>{let n=String(e||``).trim().toLowerCase();return n===`in-shell`||n===`env`||n===`shell`?`inline`:n===`native`||n===`window`||n===`app-window`?`native-window`:n===`tab`||n===`browser`||n===`browser-tab`?`new-tab`:n===`app`||n===`chooser`||n===`open-with`||n===`open-in-app`||n===`intent`?`external-app`:n===`markdown`?`viewer`:n===`document`||n===`cwsp-document`?`document`:n===`files`?`explorer`:n===`process`||n===`cwsp-process`?`workcenter`:n===`transfer`||n===`cwsp`||n===`network`?`transfer`:Ei.has(n)?n:t},Ni=e=>{if(!e)return{};try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{}let t=/columns["']?\s*:\s*(\d+)/.exec(e),n=/rows["']?\s*:\s*(\d+)/.exec(e),r=/shape["']?\s*:\s*["']?([a-z-]+)/i.exec(e),i=/defaultAction["']?\s*:\s*["']?([a-z-]+)/i.exec(e),a=/defaultOpenLinkTarget["']?\s*:\s*["']?([a-z-]+)/i.exec(e),o=/iconScale["']?\s*:\s*["']?([a-z0-9.-]+)/i.exec(e),s={};return t&&(s.columns=Number(t[1])),n&&(s.rows=Number(n[1])),r&&(s.shape=ki(r[1])),i&&(s.defaultAction=Ai(i[1])),a&&(s.defaultOpenLinkTarget=Mi(a[1])),o&&(s.iconScale=ji(o[1])),s},Pi=()=>{let e=null;try{window.dispatchEvent(new CustomEvent(_i,{detail:{query:!0,receive:t=>{e=t}}}))}catch{}let t={},n=``;try{t=Ni(localStorage.getItem(hi)),n=String(localStorage.getItem(gi)||``)}catch{}return{columns:Oi(e?.columns??t.columns,4),rows:Oi(e?.rows??t.rows,8),shape:ki(e?.shape??t.shape,`squircle`),defaultAction:Ai(e?.defaultAction??t.defaultAction,`open-link`),defaultOpenLinkTarget:Mi(e?.defaultOpenLinkTarget??t.defaultOpenLinkTarget??n,`inline`),iconScale:ji(e?.iconScale??t.iconScale,`fill`)}},Z=(e,t,n)=>{let r=e.querySelector(`[data-field="${t}"]`);r&&n!=null&&(r.value=String(n))},Fi=`cw::workspace::pages`,Ii=e=>{let t=[],n=`side-a`;try{let e=JSON.parse(localStorage.getItem(Fi)||`null`);e?.pages?.length&&(t=e.pages,n=String(e.activeId||t[0].id))}catch{t=[{id:`side-a`,label:`Side A`},{id:`side-b`,label:`Side B`},{id:`side-c`,label:`Side C`}]}t.length||(t=[{id:`side-a`,label:`Side A`},{id:`side-b`,label:`Side B`},{id:`side-c`,label:`Side C`}]),e.replaceChildren();for(let r of t){let i=document.createElement(`div`);i.style.cssText=`display:flex;gap:.4rem;align-items:center;margin:.25rem 0;`;let a=document.createElement(`button`);a.type=`button`,a.className=`view-settings__btn`,a.textContent=r.label+(r.id===n?` · active`:``),a.addEventListener(`click`,()=>{window.dispatchEvent(new CustomEvent(`cwsp:workspace-cmd`,{detail:{cmd:`switch`,id:r.id}})),requestAnimationFrame(()=>Ii(e))});let o=document.createElement(`button`);if(o.type=`button`,o.className=`view-settings__btn`,o.textContent=`Rename`,o.addEventListener(`click`,()=>{let t=window.prompt(`Workspace name`,r.label);t&&(window.dispatchEvent(new CustomEvent(`cwsp:workspace-cmd`,{detail:{cmd:`rename`,id:r.id,label:t}})),requestAnimationFrame(()=>Ii(e)))}),i.append(a,o),t.length>1){let t=document.createElement(`button`);t.type=`button`,t.className=`view-settings__btn`,t.textContent=`Remove`,t.addEventListener(`click`,()=>{window.dispatchEvent(new CustomEvent(`cwsp:workspace-cmd`,{detail:{cmd:`remove`,id:r.id}})),requestAnimationFrame(()=>Ii(e))}),i.append(t)}e.append(i)}},Li=e=>{let t=e.querySelector(`[data-workspace-pages]`);t&&Ii(t),e.dataset.workspacePagesBound!==`1`&&(e.dataset.workspacePagesBound=`1`,e.addEventListener(`click`,e=>{let n=(e.target?.closest?.(`[data-action]`))?.getAttribute(`data-action`)||``;if(n===`add-workspace-page`)window.dispatchEvent(new CustomEvent(`cwsp:workspace-cmd`,{detail:{cmd:`add`}}));else if(n===`workspace-page-prev`)window.dispatchEvent(new CustomEvent(`cwsp:workspace-cmd`,{detail:{cmd:`prev`}}));else if(n===`workspace-page-next`)window.dispatchEvent(new CustomEvent(`cwsp:workspace-cmd`,{detail:{cmd:`next`}}));else return;t&&requestAnimationFrame(()=>Ii(t))}))},Ri=e=>{try{localStorage.setItem(hi,JSON.stringify({columns:e.columns,rows:e.rows,shape:e.shape,defaultAction:e.defaultAction,iconScale:e.iconScale||`fill`})),e.defaultOpenLinkTarget&&localStorage.setItem(gi,e.defaultOpenLinkTarget)}catch{}},zi=e=>{let t=!1;try{window.dispatchEvent(new CustomEvent(_i,{detail:{...e,ack:()=>{t=!0}}}))}catch{}t||Ri(e)},Bi=()=>B({id:`workspace`,label:`Workspace`,order:18,requiresView:`home`,surfaces:[`environment`,`crx`,`web`,`native`,`capacitor`],excludeSurfaces:[`markdown`],render:()=>J(`workspace`,`Workspace`,[H(`Theme, workspaces, and the Speed Dial grid share this page.`),`Workspaces`,H(`Pages of the Speed Dial. Explorer roots: /user/workspaces/side-a, side-b, …`),(()=>{let e=document.createElement(`div`);return e.setAttribute(`data-workspace-pages`,`1`),e.className=`field`,e})(),q(K(`Add workspace`,`add-workspace-page`),K(`Previous page`,`workspace-page-prev`),K(`Next page`,`workspace-page-next`)),`Grid`,H(`Speed dial grid on the Home / NTP workspace.`),G(`Default icon shape`,`grid.shape`,vi),G(`Icon bitmap scale`,`grid.iconScale`,Ci),Tr(`Columns`,`grid.columns`,{min:`1`,max:`16`,step:`1`,placeholder:`4`}),Tr(`Rows`,`grid.rows`,{min:`1`,max:`16`,step:`1`,placeholder:`8`}),`Default actions`,G(`New tile action`,`grid.defaultAction`,yi),G(`Open links in`,`grid.defaultOpenLinkTarget`,Si),`App menu`,H(`Installed-app icons in the App Menu. Color uses the painted icon, including mask.`),G(`Sort icons by`,`appMenu.sortBy`,bi),G(`Icon order`,`appMenu.sortDir`,xi)]),load:(e,t)=>{let n=Pi(),r=e.grid||{};Z(t,`grid.shape`,n.shape||r.shape||`squircle`),Z(t,`grid.iconScale`,n.iconScale||r.iconScale||`fill`),Z(t,`grid.columns`,n.columns??r.columns??4),Z(t,`grid.rows`,n.rows??r.rows??8),Z(t,`grid.defaultAction`,n.defaultAction||r.defaultAction||`open-link`),Z(t,`grid.defaultOpenLinkTarget`,n.defaultOpenLinkTarget||r.defaultOpenLinkTarget||`inline`);let i={};try{let e=localStorage.getItem(`cwsp-app-menu-sort`);e&&(i=JSON.parse(e))}catch{}e.appMenu={...e.appMenu||{},sortBy:i.sortBy||e.appMenu?.sortBy||`name`,sortDir:i.sortDir||e.appMenu?.sortDir||`asc`},Z(t,`appMenu.sortBy`,e.appMenu.sortBy||`name`),Z(t,`appMenu.sortDir`,e.appMenu.sortDir||`asc`),Li(t)},save:e=>{let t={columns:Oi(e.grid?.columns,4),rows:Oi(e.grid?.rows,8),shape:ki(e.grid?.shape,`squircle`),defaultAction:Ai(e.grid?.defaultAction,`open-link`),defaultOpenLinkTarget:Mi(e.grid?.defaultOpenLinkTarget,`inline`),iconScale:ji(e.grid?.iconScale,`fill`)};e.grid={...e.grid||{},...t},zi(t);try{localStorage.setItem(`cwsp-app-menu-sort`,JSON.stringify({sortBy:e.appMenu?.sortBy||`name`,sortDir:e.appMenu?.sortDir||`asc`})),window.dispatchEvent(new CustomEvent(`cwsp:app-menu-sort-change`))}catch{}}})})))()}var Hi,Ui,Wi,Gi;function Ki(){return(Ki=e((()=>{V(),Y(),Hi=[[`name`,`Name`],[`date`,`Date modified`],[`type`,`Type`],[`size`,`Size`],[`kind`,`Kind (file / folder)`]],Ui=[[`asc`,`Ascending`],[`desc`,`Descending`]],Wi=e=>{try{localStorage.setItem(`cwsp-explorer-sort`,JSON.stringify({sortBy:e.explorer?.sortBy||`name`,sortDir:e.explorer?.sortDir||`asc`,foldersFirst:e.explorer?.foldersFirst!==!1})),window.dispatchEvent(new CustomEvent(`cwsp:explorer-sort-change`))}catch{}},Gi=()=>B({id:`explorer-sort`,label:`Explorer list`,order:25,requiresView:`explorer`,render:()=>J(`explorer-sort`,`Explorer list`,[H(`Order of files and folders in CWSP-explorer / Explorer.`),G(`Sort items by`,`explorer.sortBy`,Hi),G(`Order`,`explorer.sortDir`,Ui),W(`Folders first`,`explorer.foldersFirst`)]),load:e=>{let t={};try{let e=localStorage.getItem(`cwsp-explorer-sort`);e&&(t=JSON.parse(e))}catch{}e.explorer={...e.explorer||{},sortBy:t.sortBy||e.explorer?.sortBy||`name`,sortDir:t.sortDir||e.explorer?.sortDir||`asc`,foldersFirst:(t.foldersFirst??e.explorer?.foldersFirst)!==!1}},save:e=>Wi(e)})})))()}var qi,Ji;function Yi(){return(Yi=e((()=>{Pr(),Jr(),Xr(),Qr(),si(),mi(),Vi(),Ki(),qi=!1,Ji=()=>{qi||(qi=!0,qr(),Bi(),Gi(),oi(),Zr(),pi(),Yr(),Nr())}})))()}var Xi,Zi,Qi,$i,ea,ta;function na(){return(na=e((()=>{g(),ot(),D(),Xi=null,Zi=null,Qi=()=>{let e=ne()||y();return e&&e!==`launcher`&&e!==`crx`?`none`:ct()!==null||_()?`hub`:`none`},$i=()=>Xi,ea=async()=>{if(Zi)return Zi;Zi=(async()=>{let e=gt.map(e=>{let t=ft(e);return{section:e,pkg:x(t)}}).filter(e=>!!e.pkg);try{let{launcherHasPackages:t}=await O(async()=>{let{launcherHasPackages:e}=await import(`./launcher-bridge-DXWnWByJ.js`);return{launcherHasPackages:e}},[],import.meta.url),n=await t(e.map(e=>e.pkg));Xi=e.filter(e=>n[e.pkg]===!0).map(e=>e.section)}catch{Xi=[]}return Xi})();try{return await Zi}finally{Zi=null}},ta=(e,t)=>{let n=[...e||[]].filter(e=>e!==`hub`).sort(),r=[...t||[]].filter(e=>e!==`hub`).sort();return n.length===r.length&&n.every((e,t)=>e===r[t])}})))()}var ra,ia,Q,aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa;function Ta(){return(Ta=e((()=>{j(),ce(),V(),Yi(),g(),ot(),na(),he(),qe(),D(),ra=`[data-settings-tabs]`,ia=`.settings-screen__body`,Q=()=>{try{let e=globalThis,t=e.Capacitor?.getPlatform?.();return!!(e.Capacitor?.isNativePlatform?.()||t===`android`||t===`ios`||e.__CWS_NATIVE__===!0)}catch{return!1}},aa=()=>{try{let e=y();if(e===`document`)return Q()?`capacitor`:`markdown`;if(e===`process`||e===`explorer`)return Q()?`capacitor`:`web`;if(e===`launcher`)return Q()?`capacitor`:`environment`;if(e===`crx`)return`crx`;let t=globalThis;if(t?.chrome?.runtime?.id)return`crx`;if(t?.Capacitor?.isNativePlatform?.()||t?.Capacitor?.getPlatform?.()===`android`||t?.Capacitor?.getPlatform?.()===`ios`)return`capacitor`;if(t?.__CWS_NATIVE__===!0)return`native`;if(typeof document<`u`){let e=String(document.documentElement?.dataset?.cwspSurface||``).toLowerCase();if(e===`cw-markdown`||e===`cw-document`||e===`document`)return`markdown`;if(e===`environment`||e===`cw-environment`||e===`cwsp-shell`||document.querySelector?.(`.env-shell-root[data-shell='environment'], env-shell-container[data-shell='environment']`))return`environment`}if(typeof document<`u`)return`web`}catch{}return`unknown`},oa=(e,t)=>{let n=ct(),r=Qi(),i=r===`hub`||r===`launcher`?t||vt()||`hub`:null,a=n||i||t||void 0,o=a?ft(a):y(),s=aa();return a===`document`?s=Q()?`capacitor`:`markdown`:a===`transfer`||a===`process`||a===`explorer`?s=Q()?`capacitor`:`web`:a===`hub`&&(s=Q()?`capacitor`:`environment`),{isExtension:!!e,surface:s,sku:o,hubSection:a}},sa=(e,t)=>{if(e.requiresView&&!E(e.requiresView)&&(e.id!==`workcenter`||t.sku!==`process`&&t.hubSection!==`process`))return!1;let n=e.surfaces;if(n?.length&&!n.includes(t.surface)||e.excludeSurfaces?.includes(t.surface)||e.id===`apk-update`&&!Q())return!1;if(e.id===`cwsp`){let e=t.sku||y();if(e===`launcher`||e===`explorer`||e===`document`||e===`process`)return!1}return!0},ca=e=>vr().filter(t=>sa(t,e)),la=(e,t)=>{let n=e.querySelector(ra),r=e.querySelector(ia);if(n&&r)for(let i of ca(t)){if(e.querySelector(`[data-tab-panel="${i.id}"]`))continue;if(i.id===`workspace`){let n=e.querySelector(`[data-tab-panel="appearance"]`);if(n){let e=null;try{e=i.render(t)}catch(e){console.warn(`[settings] contribution '${i.id}' render failed:`,e)}if(e){let t=document.createElement(`div`);t.setAttribute(`data-contribution`,`workspace`),t.hidden=!1,e.matches?.(`[data-tab-panel]`)?(e.removeAttribute(`hidden`),e.removeAttribute(`data-tab-panel`),e.classList.remove(`settings-tab-panel`),t.append(...Array.from(e.childNodes))):(e.removeAttribute(`data-tab-panel`),e.classList.remove(`settings-tab-panel`),t.appendChild(e)),n.appendChild(t)}continue}}let a=document.createElement(`button`);a.className=`settings-tab-btn`,a.type=`button`,a.role=`tab`,a.setAttribute(`data-action`,`switch-settings-tab`),a.setAttribute(`data-tab`,i.id),a.setAttribute(`data-contributed-tab`,``),a.setAttribute(`aria-selected`,`false`),a.textContent=i.label;let o=n.querySelector(`[data-extension-tab]`);o?n.insertBefore(a,o):n.appendChild(a);let s=null;try{s=i.render(t)}catch(e){console.warn(`[settings] contribution '${i.id}' render failed:`,e)}if(!s)continue;let c;s.matches?.(`[data-tab-panel]`)?(c=s,c.classList.add(`card`,`settings-tab-panel`),c.setAttribute(`data-tab-panel`,i.id),c.setAttribute(`data-contributed-panel`,``),c.hidden=!0):(c=document.createElement(`section`),c.className=`card settings-tab-panel`,c.setAttribute(`data-tab-panel`,i.id),c.setAttribute(`data-contributed-panel`,``),c.hidden=!0,c.appendChild(s)),r.appendChild(c)}},ua=(e,t,n)=>{for(let r of ca(t)){let t=e.querySelector(`[data-tab-panel="${r.id}"]`)||e.querySelector(`[data-contribution="${r.id}"]`);t&&n(r,t)}},da=(e,t,n)=>{ua(e,n,(e,r)=>{try{e.manualFields||Sr(r,t),e.load?.(t,r,n)}catch(t){console.warn(`[settings] contribution '${e.id}' load failed:`,t)}})},fa=(e,t,n)=>{ua(e,n,(e,r)=>{try{e.manualFields||Cr(r,t),e.save?.(t,r,n)}catch(t){console.warn(`[settings] contribution '${e.id}' save failed:`,t)}})},pa=e=>!!e&&typeof e==`object`&&!Array.isArray(e),ma=(e,t)=>{if(!pa(t)||!Object.keys(t).length)return e;let n=(e,t)=>{if(t==null||typeof t==`string`&&t===`[redacted]`)return e;if(Array.isArray(t))return t.slice();if(pa(t)&&pa(e)){let r={...e};for(let[i,a]of Object.entries(t))r[i]=n(e[i],a);return r}return pa(t)?{...t}:typeof t==`string`&&!t.trim()&&typeof e==`string`&&e.trim()?e:t};return n(e,t)},ha=()=>{try{let e=globalThis,t=typeof e.chrome?.runtime?.id==`string`&&typeof e.__NEUTRALINO_AUTH__?.port==`number`;return!!(e.__CWS_WEBNATIVE_BOOT__||e.__CWS_NEUTRALINO_BOOT__||typeof e.__WEBNATIVE_AUTH__?.port==`number`||typeof e.__NEUTRALINO_AUTH__?.port==`number`||t)}catch{return!1}},ga=e=>{if(!e||typeof e!=`object`)return!1;let t=e.core,n=e.shell,r=e.bridge,i=e.cwsp,a=e.control;return!!(typeof t?.endpointUrl==`string`&&t.endpointUrl.trim()||typeof t?.userId==`string`&&t.userId.trim()||typeof t?.ecosystemToken==`string`&&t.ecosystemToken.trim()||typeof t?.userKey==`string`&&t.userKey.trim()||typeof n?.clipboardInboundMode==`string`&&n.clipboardInboundMode||typeof n?.clipboardOutboundMode==`string`&&n.clipboardOutboundMode||typeof n?.remoteHost==`string`&&n.remoteHost.trim()||typeof n?.clientId==`string`&&n.clientId.trim()||typeof n?.allowControlApi==`boolean`||typeof n?.bridgeDaemonEnabled==`boolean`||typeof n?.autoStartOnBoot==`boolean`||typeof r?.endpointUrl==`string`&&r.endpointUrl.trim()||typeof r?.userId==`string`&&String(r.userId).trim()||typeof i?.clientId==`string`&&String(i.clientId).trim()||typeof i?.endpointUrl==`string`&&String(i.endpointUrl).trim()||a?.surface===`capacitor-android`)},_a=()=>{try{let e=globalThis.chrome?.runtime?.id;return typeof e==`string`&&e.length>0}catch{return!1}},va=e=>{if(!_a())return e;let t=`L-110-crx`,n=e=>/^L-\d{1,3}-crx$/i.test(String(e??``).trim()),r=((...e)=>{for(let t of e){let e=String(t??``).trim();if(e&&!n(e))return e}return`L-110`})(e.shell?.clientId,e.core?.userId);return{...e,core:{...e.core||{},userId:t,socket:{...e.core?.socket||{},selfId:t}},shell:{...e.shell||{},clientId:r}}},ya=async e=>{let t=await e();if((t.core?.preferBackendSync??!0)===!1)return va(t);let n=await rt(),r=(()=>{try{if(!_a())return!1;let e=globalThis;return String(globalThis.document?.documentElement?.dataset?.cwspBridge||``)===`live`||typeof e.__NEUTRALINO_AUTH__?.port==`number`}catch{return!1}})();if((ha()||r)&&!ga(n))for(let e=0;e<8&&(await new Promise(e=>setTimeout(e,300)),n=await rt(),!ga(n));e++);return va(ma(t,n))},ba=async(e,t,n={})=>{let r=await rt(),i=ma(n,r);return da(e,i,t),i},xa=async(e,t,n)=>(fa(e,t,n),it(t)),Sa=e=>ca(e).map(e=>e.id),Ca=()=>Q(),wa=async e=>{A(e);let t=e.core;if(!t||typeof t!=`object`)return;let{sanitizeFleetSelfWireNodeId:n}=await O(async()=>{let{sanitizeFleetSelfWireNodeId:e}=await import(`./airpad-cwsp-client-parity-B1poAyNq.js`).then(e=>(e.u(),e.a));return{sanitizeFleetSelfWireNodeId:e}},[],import.meta.url),r=n(t.userId);r&&(t.userId=r);let i=e=>{let t=e.toLowerCase();return t===`cwsp.u2re.space`||t===`www.cwsp.u2re.space`||t===`md.u2re.space`||t===`www.md.u2re.space`},a=e=>{let t=String(e||``).trim();if(!t)return``;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`,n=new URL(e).hostname.toLowerCase();if(i(n))return``}catch{if(/cwsp\.u2re\.space|md\.u2re\.space/i.test(t))return``}return t},o=e=>{let t=String(e||``).trim();return t?/[,;\s]/.test(t)&&/:\/\//.test(t)?t.split(/[,;\s]+/).map(e=>a(e.trim())).filter(Boolean).join(`;`):a(t):``};if(typeof t.endpointUrl==`string`){let e=o(t.endpointUrl);e!==t.endpointUrl.trim()&&(t.endpointUrl=e)}let s=typeof t.endpointUrl==`string`?t.endpointUrl:``,c=typeof t.ops?.directUrl==`string`?t.ops.directUrl:``;if(!s.trim()&&!c.trim())return;let l=Ca()?{discover:!1,timeoutMs:1500}:{timeoutMs:3e3},u=await ge({relayHttpsUrl:s,directHttpsUrl:c},l);u.relayHttpsUrl!==void 0&&(t.endpointUrl=u.relayHttpsUrl),u.directHttpsUrl!==void 0&&(t.ops={...t.ops||{},directUrl:u.directHttpsUrl})}})))()}var $,Ea,Da;function Oa(){return(Oa=e((()=>{h(),Oe(),j(),Nt(),pe(),ze(),Sn(),On(),De(),In(),Bn(),Hn(),Wn(),nr(),ir(),or(),cr(),ur(),mr(),gr(),Ta(),g(),Ge(),He(),xn(),mn(),yt(),D(),$=null,Ea=()=>{$=null},Da=e=>{let t=e.hubSection||ct()||`hub`;if($){if($.dataset.hubSettingsSection!==t)$=null;else return e.initialTab&&$.dispatchEvent(new CustomEvent(`cwsp-settings-resync`)),$}let n=null,r=null,i=()=>{let e=aa();return e===`capacitor`||e===`native`?8e3:2500},a=(e,t)=>{n&&(r&&=(clearTimeout(r),null),n.textContent=e,n.classList.remove(`note--ok`,`note--warn`,`note--err`),t?.tone===`ok`&&n.classList.add(`note--ok`),t?.tone===`warn`&&n.classList.add(`note--warn`),t?.tone===`err`&&n.classList.add(`note--err`),e&&!t?.persist&&(r=setTimeout(()=>{n&&(n.textContent=``,n.classList.remove(`note--ok`,`note--warn`,`note--err`))},i())))},o=l`<div class="view-settings" data-view="settings">
    ${Un()}
    <div class="settings-screen__body">
      ${Jn()}
      ${rr()}
      ${ar()}
      ${sr()}
      ${lr()}
      ${pr(a)}
      ${hr()}
    </div>
    ${Vn()}
  </div>`;bn(o),Ji();let s=Qi(),c=$i(),u=lt(s,c),d=oa(e.isExtension,e.hubSection);if(s!==`none`){let t=e.hubSection||d.hubSection||`hub`;d.hubSection=u.length&&!u.includes(t)?`hub`:t}let p=ht(d);o.dataset.hubSettingsSection=d.hubSection||t,la(o,d),s===`launcher`&&c===null&&ea().then(e=>{e.length&&(Ea(),globalThis.dispatchEvent(new CustomEvent(`cwsp-settings-section`)))}),dt(o,p),p===`full`&&(d.surface===`capacitor`||d.surface===`native`)&&(o.querySelector(`[data-tab-panel="server"]`)?.remove(),o.querySelector(`[data-action="switch-settings-tab"][data-tab="server"]`)?.remove());let h=e=>mt(o,e),g=e=>{let t=String(e?.getAttribute(`data-apk-sku`)||e?.closest(`[data-apk-sku-row]`)?.getAttribute(`data-apk-sku-row`)||``).trim();return t&&re(t)&&t!==`crx`?t:``},_=e=>{let t=g(e||null),n=ut(o.dataset.hubSettingsSection||`hub`),r=t||(Qi()!==`none`&&n!==`hub`?ft(n):y()||`launcher`);return{sku:r,packageName:x(r)||``,manifest:b(r)}},v=e=>{if(typeof e==`number`&&Number.isFinite(e))return e;if(typeof e==`string`&&e.trim()&&e!==`?`){let t=Number(e);return Number.isFinite(t)?t:null}return null},ee=(e,t)=>{let n=e=>String(e||``).trim().split(/[+-]/)[0].split(`.`).map(e=>Number(String(e).replace(/[^0-9]/g,``))||0),r=n(e),i=n(t);if(!String(e||``).trim()&&!String(t||``).trim())return 0;let a=Math.max(r.length,i.length);for(let e=0;e<a;e++){let t=r[e]||0,n=i[e]||0;if(t!==n)return t<n?-1:1}return 0},te=(e,t,n)=>{if(!e)return;let r=n,i=String(t.localVersionName||t.versionName||r?.versionName||``).trim(),a=v(t.localVersionCode??t.versionCode??r?.versionCode),o=String(t.localSignatureSha256||t.signatureSha256||``).slice(0,12),s=String(t.remoteVersionName||``).trim(),c=v(t.remoteVersionCode),l=t.installed===!1||r?.installed===!1?!1:t.installed===!0||r?.installed===!0||!!(i&&a!=null&&a!==0),u=c==null?``:` · gateway ${s||`?`} (${c})`,d=String(t.baseUrl||t.source||``).trim(),f=d?` · ${d}`:``;e.textContent=l?`Installed: ${i||`?`} (${a??`?`})`+(o?` · sig ${o}…`:``)+u+f:`Not installed — Download & install to sideload.${u}${f}`},ne=()=>({srcEl:o.querySelector(`[data-field="shell.apkUpdateSource"]`),endpointEl:o.querySelector(`[data-field="core.endpointUrl"]`),tokenEl:o.querySelector(`[data-field="core.ecosystemToken"]`),insecureEl:o.querySelector(`[data-field="core.allowInsecureTls"]`)}),ie=e=>{let{srcEl:t,endpointEl:n}=ne(),r=String(t?.value||e?.shell?.apkUpdateSource||``).trim().toLowerCase();return r===`lan`||r===`relay`||r===`wan`?r:String(n?.value||e?.core?.endpointUrl||``).toLowerCase().includes(`192.168.0.200`)?`lan`:`wan`},S=e=>o.querySelector(e);n=o.querySelector(`[data-note]`);let C=S(`[data-field="ai.baseUrl"]`),w=S(`[data-field="ai.apiKey"]`),ae=S(`[data-field="ui.showKey"]`),T=S(`[data-field="ai.model"]`),E=S(`[data-field="ai.customModel"]`),oe=o.querySelector(`[data-field-group="ai.customModel"]`),se=S(`[data-field="ai.defaultReasoningEffort"]`),ce=S(`[data-field="ai.defaultVerbosity"]`),le=S(`[data-field="ai.maxOutputTokens"]`),D=S(`[data-field="ai.contextTruncation"]`),ue=S(`[data-field="ai.promptCacheRetention"]`),de=S(`[data-field="ai.maxToolCalls"]`),pe=S(`[data-field="ai.parallelToolCalls"]`),me=S(`[data-field="ai.requestTimeout.low"]`),he=S(`[data-field="ai.requestTimeout.medium"]`),ge=S(`[data-field="ai.requestTimeout.high"]`),_e=S(`[data-field="ai.maxRetries"]`),ve=()=>{let e=(T?.value||``).trim()===`custom`;oe&&(oe.hidden=!e),E&&(E.disabled=!e)};if(T){T.replaceChildren();for(let e of Se){let t=document.createElement(`option`);t.value=e,t.textContent=e,T.append(t)}let e=document.createElement(`option`);e.value=`custom`,e.textContent=`Custom...`,T.append(e),T.addEventListener(`change`,ve)}E?.addEventListener(`focus`,()=>{T&&(T.value=`custom`,ve())});let k=S(`[data-field="ai.responseLanguage"]`),ye=S(`[data-field="ai.translateResults"]`),be=S(`[data-field="ai.generateSvgGraphics"]`),A=S(`[data-field="speech.language"]`),j=S(`[data-field="appearance.theme"]`),Ce=S(`[data-field="appearance.fontSize"]`),we=o.querySelector(`[data-appearance-color]`),Te=S(`[data-field="appearance.colorSource"]`),De=S(`[data-field="appearance.hue"]`),Oe=S(`[data-field="appearance.color"]`),Fe=S(`[data-field="appearance.markdown.preset"]`),Ie=S(`[data-field="appearance.markdown.fontFamily"]`),Re=S(`[data-field="appearance.markdown.fontSizePx"]`),ze=S(`[data-field="appearance.markdown.lineHeight"]`),Be=S(`[data-field="appearance.markdown.contentMaxWidthPx"]`),Ve=S(`[data-field="appearance.markdown.printScale"]`),He=S(`[data-field="appearance.markdown.page.size"]`),Ge=S(`[data-field="appearance.markdown.page.orientation"]`),Ke=S(`[data-field="appearance.markdown.page.marginMm"]`),qe=S(`[data-field="appearance.markdown.modules.typography"]`),Je=S(`[data-field="appearance.markdown.modules.lists"]`),Ye=S(`[data-field="appearance.markdown.modules.tables"]`),Xe=S(`[data-field="appearance.markdown.modules.codeBlocks"]`),Ze=S(`[data-field="appearance.markdown.modules.blockquotes"]`),Qe=S(`[data-field="appearance.markdown.modules.media"]`),$e=S(`[data-field="appearance.markdown.modules.printBreaks"]`),et=S(`[data-field="appearance.markdown.plugins.smartTypography"]`),tt=S(`[data-field="appearance.markdown.plugins.softBreaksAsBr"]`),nt=S(`[data-field="appearance.markdown.plugins.externalLinksNewTab"]`),rt=o.querySelector(`[data-field="appearance.markdown.customCss"]`),it=o.querySelector(`[data-field="appearance.markdown.printCss"]`),ot=o.querySelector(`[data-field="appearance.markdown.extensions"]`),pt=S(`[data-field="core.ntpEnabled"]`),gt=S(`[data-field="core.mode"]`),vt=S(`[data-field="core.endpointUrl"]`),yt=S(`[data-field="core.userId"]`),bt=S(`[data-field="core.userKey"]`),xt=S(`[data-field="core.ecosystemToken"]`),M=S(`[data-field="core.preferBackendSync"]`),St=S(`[data-field="core.encrypt"]`),Ct=S(`[data-field="core.appClientId"]`),wt=S(`[data-field="core.allowInsecureTls"]`),Tt=S(`[data-field="core.ops.allowUnencrypted"]`),Et=S(`[data-field="core.admin.httpsOrigin"]`),Dt=S(`[data-field="core.admin.httpOrigin"]`),Ot=S(`[data-field="core.admin.path"]`),kt=S(`[data-field="core.socket.accessToken"]`),At=S(`[data-field="core.socket.routeTarget"]`),jt=S(`[data-field="core.socket.clientAccessToken"]`),Nt=S(`[data-field="core.socket.allowAccessTokenWithoutUserKey"]`),Ft=S(`[data-field="shell.maintainHubSocketConnection"]`),It=S(`[data-field="shell.clipboardBroadcastTargets"]`),Lt=S(`[data-field="shell.pushLocalClipboardToLan"]`),Rt=S(`[data-field="shell.clipboardPushIntervalMs"]`),zt=S(`[data-field="shell.enableRemoteClipboardBridge"]`),Bt=S(`[data-field="shell.acceptInboundClipboardData"]`),Vt=S(`[data-field="shell.clipboardInboundAllowIds"]`),Ht=S(`[data-field="shell.accessTokenBypassesClipboardAllowlist"]`),Ut=S(`[data-field="shell.clipboardShareDestinationIds"]`),Wt=S(`[data-field="shell.applyRemoteClipboardToDevice"]`),Gt=S(`[data-field="shell.acceptContactsBridgeData"]`),Kt=S(`[data-field="shell.acceptSmsBridgeData"]`),qt=S(`[data-field="shell.enableNativeSms"]`),N=S(`[data-field="shell.enableNativeContacts"]`),Jt=o.querySelector(`[data-admin-preview]`),P=o.querySelector(`[data-mcp-section]`),Yt=o.querySelector(`[data-section="extension"]`),Xt=o.querySelector(`[data-extension-tab]`);if(k){k.replaceChildren();let e=document.createElement(`option`);e.value=`auto`,e.textContent=`Auto-detect`,k.append(e);let t=document.createElement(`option`);t.value=`follow`,t.textContent=`Follow source/context`,k.append(t);for(let e of Nn()){let t=document.createElement(`option`);t.value=e,t.textContent=e===`ru`?`Russian`:e===`en`?`English`:e,k.append(t)}}if(A){A.replaceChildren();for(let e of Mn()){let t=document.createElement(`option`);t.value=e,t.textContent=An(e),A.append(t)}}o.addEventListener(`input`,e=>{e.target?.matches?.(`[data-field^="core."]`)&&Qt()}),o.addEventListener(`change`,e=>{e.target?.matches?.(`[data-field^="core."]`)&&Qt()});let F=e=>{let t=at(p),n=e||t,r=()=>o.querySelectorAll(`.settings-screen__body > [data-tab-panel]`);[...r()].some(e=>e.getAttribute(`data-tab-panel`)===n)||(n=r()[0]?.getAttribute(`data-tab-panel`)||t),o.querySelector(`[data-settings-tabs]`)?.setAttribute(`data-active-tab`,n);let i=o.querySelectorAll(`[data-action="switch-settings-tab"][data-tab]`);for(let e of Array.from(i)){let t=e,r=t.getAttribute(`data-tab`)===n;t.classList.toggle(`is-active`,r),t.setAttribute(`aria-selected`,String(r))}let a=r();for(let e of Array.from(a)){let t=e,r=t.getAttribute(`data-tab-panel`)===n;r?t.removeAttribute(`hidden`):t.hidden=!0,t.classList.toggle(`is-active`,r)}};o.addEventListener(`click`,e=>{let t=Fn(e),n=t?.closest?.(`[data-action="open-settings-section"][data-section]`);if(n&&o.contains(n)){e.preventDefault(),e.stopPropagation();let t=String(n.getAttribute(`data-section`)||`hub`).toLowerCase();if(st(t),Ea(),Qi()===`hub`){let e=_t(t);Tn(`settings`,e?{section:e}:{})}else globalThis.dispatchEvent(new CustomEvent(`cwsp-settings-section`,{detail:{section:t}}));return}let r=t?.closest?.(`[data-action="switch-settings-tab"][data-tab]`);r&&o.contains(r)&&(e.preventDefault(),e.stopPropagation(),F(r.getAttribute(`data-tab`)||at(p)))},!0);let Zt=e=>{let t=at(p),n=(e||``).trim().toLowerCase();return n?n===`style`||n===`styles`||n===`styling`?h(`markdown`)?`markdown`:t:new Set([...h(`appearance`)?[`appearance`]:[],...h(`markdown`)?[`markdown`]:[],...h(`ai`)?[`ai`]:[],...h(`mcp`)?[`mcp`]:[],...h(`server`)?[`server`]:[],...h(`instructions`)?[`instructions`]:[],...h(`extension`)?[`extension`]:[],...Sa(d)]).has(n)?n:t:t},I=()=>{let e=xt?.value?.trim()||bt?.value?.trim()||kt?.value?.trim()||``;return{mode:gt?.value||`native`,endpointUrl:vt?.value?.trim()||``,userId:yt?.value?.trim()||``,ecosystemToken:e,userKey:e,encrypt:!!St?.checked,preferBackendSync:(M?.checked??!0)!==!1,appClientId:Ct?.value?.trim()||``,allowInsecureTls:!!wt?.checked,useCoreIdentityForAirPad:!0,socket:{accessToken:e,routeTarget:At?.value?.trim()||``,selfId:``,clientAccessToken:jt?.value?.trim()||``,allowAccessTokenWithoutUserKey:!!Nt?.checked},admin:{httpsOrigin:Et?.value?.trim()||``,httpOrigin:Dt?.value?.trim()||``,path:Ot?.value?.trim()||`/`},ops:{allowUnencrypted:!!Tt?.checked}}},Qt=()=>{if(!Jt)return;let e=Mt(I());Jt.textContent=`Resolved: ${e.https} · ${e.http}`},$t=e=>{try{f(m.EXPLORER_PATH,e),Tn(`explorer`),fe({type:`content-explorer`,destination:`explorer`,data:{action:`view`,path:e},metadata:{source:`settings`}}),a(`Explorer: ${e}`)}catch(e){console.warn(`[Settings] Failed to open explorer path:`,e),a(`Failed to open Explorer path.`)}};Promise.resolve((async()=>((d.surface===`capacitor`||d.surface===`native`)&&await je().catch(()=>null),(d.surface===`crx`||d.isExtension)&&await Ne().catch(()=>null),ya(()=>Me())))()).then(t=>{C&&(C.value=(t?.ai?.baseUrl||``).trim()),w&&(w.value=(t?.ai?.apiKey||``).trim());let n=(t?.ai?.model||`gpt-6-luna`).trim(),r=(t?.ai?.customModel||``).trim();if(T){let e=Se.includes(n);n===`custom`||!e&&n?(T.value=`custom`,E&&(E.value=r||n)):(T.value=e?n:`gpt-6-luna`,E&&(E.value=r)),ve()}if(se&&(se.value=t?.ai?.defaultReasoningEffort||`medium`),ce&&(ce.value=t?.ai?.defaultVerbosity||`medium`),le&&(le.value=String(t?.ai?.maxOutputTokens??4e5)),D&&(D.value=t?.ai?.contextTruncation||`disabled`),ue&&(ue.value=t?.ai?.promptCacheRetention||`in-memory`),de&&(de.value=String(t?.ai?.maxToolCalls??8)),pe&&(pe.checked=(t?.ai?.parallelToolCalls??!0)!==!1),me&&(me.value=String(t?.ai?.requestTimeout?.low??6e4)),he&&(he.value=String(t?.ai?.requestTimeout?.medium??3e5)),ge&&(ge.value=String(t?.ai?.requestTimeout?.high??9e5)),_e&&(_e.value=String(t?.ai?.maxRetries??2)),k&&(k.value=t?.ai?.responseLanguage||`auto`),ye&&(ye.checked=!!t?.ai?.translateResults),be&&(be.checked=!!t?.ai?.generateSvgGraphics),A&&(A.value=t?.speech?.language||`en-US`),j&&(j.value=t?.appearance?.theme||`auto`),Ce&&(Ce.value=t?.appearance?.fontSize||`medium`),we&&(we.hidden=!1,$n(o,String(t?.appearance?.colorSource||`auto`)),er(o,String(t?.appearance?.color||``))),Fe&&(Fe.value=t?.appearance?.markdown?.preset||`default`),Ie&&(Ie.value=t?.appearance?.markdown?.fontFamily||`system`),Re&&(Re.value=String(t?.appearance?.markdown?.fontSizePx??16)),ze&&(ze.value=String(t?.appearance?.markdown?.lineHeight??1.7)),Be&&(Be.value=String(t?.appearance?.markdown?.contentMaxWidthPx??860)),Ve&&(Ve.value=String(t?.appearance?.markdown?.printScale??1)),He&&(He.value=t?.appearance?.markdown?.page?.size||`auto`),Ge&&(Ge.value=t?.appearance?.markdown?.page?.orientation||`portrait`),Ke&&(Ke.value=String(t?.appearance?.markdown?.page?.marginMm??12)),qe&&(qe.checked=(t?.appearance?.markdown?.modules?.typography??!0)!==!1),Je&&(Je.checked=(t?.appearance?.markdown?.modules?.lists??!0)!==!1),Ye&&(Ye.checked=(t?.appearance?.markdown?.modules?.tables??!0)!==!1),Xe&&(Xe.checked=(t?.appearance?.markdown?.modules?.codeBlocks??!0)!==!1),Ze&&(Ze.checked=(t?.appearance?.markdown?.modules?.blockquotes??!0)!==!1),Qe&&(Qe.checked=(t?.appearance?.markdown?.modules?.media??!0)!==!1),$e&&($e.checked=(t?.appearance?.markdown?.modules?.printBreaks??!0)!==!1),et&&(et.checked=!!t?.appearance?.markdown?.plugins?.smartTypography),tt&&(tt.checked=!!t?.appearance?.markdown?.plugins?.softBreaksAsBr),nt&&(nt.checked=(t?.appearance?.markdown?.plugins?.externalLinksNewTab??!0)!==!1),rt&&(rt.value=(t?.appearance?.markdown?.customCss||``).trim()),it&&(it.value=(t?.appearance?.markdown?.printCss||``).trim()),ot){let e=Array.isArray(t?.appearance?.markdown?.extensions)?t.appearance?.markdown?.extensions:[];ot.value=e.length>0?JSON.stringify(e,null,2):``}pt&&(pt.checked=!!t?.core?.ntpEnabled),gt&&(gt.value=t?.core?.mode||`native`),vt&&(vt.value=(t?.core?.endpointUrl||``).trim()),yt&&(yt.value=(t?.core?.userId||``).trim());{let e=String(t?.core?.ecosystemToken||``).trim()||String(t?.core?.userKey||``).trim()||String(t?.core?.socket?.accessToken||t?.core?.socket?.airpadAuthToken||``).trim();xt&&(xt.value=e),bt&&(bt.value=e),kt&&(kt.value=e)}if(M&&(M.checked=(t?.core?.preferBackendSync??!0)!==!1),St&&(St.checked=!!t?.core?.encrypt),Ct&&(Ct.value=(t?.core?.appClientId||``).trim()),At&&(At.value=(t?.core?.socket?.routeTarget||t?.core?.socket?.selfId||``).trim()),jt&&(jt.value=(t?.core?.socket?.clientAccessToken||``).trim()),Nt&&(Nt.checked=(t?.core?.socket?.allowAccessTokenWithoutUserKey??!1)===!0),wt&&(wt.checked=!!t?.core?.allowInsecureTls),Tt&&(Tt.checked=!!t?.core?.ops?.allowUnencrypted),Et&&(Et.value=(t?.core?.admin?.httpsOrigin||``).trim()),Dt&&(Dt.value=(t?.core?.admin?.httpOrigin||``).trim()),Ot&&(Ot.value=(t?.core?.admin?.path||`/`).trim()||`/`),Ft&&(Ft.checked=!!t?.shell?.maintainHubSocketConnection),It&&(It.value=(t?.shell?.clipboardBroadcastTargets||``).trim()),Lt&&(Lt.checked=!!t?.shell?.pushLocalClipboardToLan),Rt){let e=Number(t?.shell?.clipboardPushIntervalMs);Rt.value=String(Number.isFinite(e)&&e>=800?Math.min(Math.round(e),6e4):2e3)}zt&&(zt.checked=(t?.shell?.enableRemoteClipboardBridge??!0)!==!1),Bt&&(Bt.checked=(t?.shell?.acceptInboundClipboardData??!0)!==!1),Vt&&(Vt.value=(t?.shell?.clipboardInboundAllowIds||``).trim()),Ht&&(Ht.checked=(t?.shell?.accessTokenBypassesClipboardAllowlist??!1)===!0),Ut&&(Ut.value=(t?.shell?.clipboardShareDestinationIds||``).trim()),Wt&&(Wt.checked=(t?.shell?.applyRemoteClipboardToDevice??!0)!==!1),Gt&&(Gt.checked=(t?.shell?.acceptContactsBridgeData??!1)===!0),Kt&&(Kt.checked=!Ue()&&(t?.shell?.acceptSmsBridgeData??!1)===!0),qt&&(qt.checked=!Ue()&&(t?.shell?.enableNativeSms??!1)===!0),N&&(N.checked=(t?.shell?.enableNativeContacts??!0)!==!1),Qt(),zn(P,Array.isArray(t?.ai?.mcp)?t.ai.mcp:[]),Ee(t),Le(t),da(o,t,d),pn(o),e.onTheme?.(t?.appearance?.theme||`auto`),Ue()&&O(()=>import(`./cws-bridge-CmY172KN.js`).then(e=>(e.a(),e.n)).then(async e=>{let t=[...o.querySelectorAll(`[data-apk-local-version]`)];t.length&&await Promise.all(t.map(async t=>{let n=_(t);try{let r=await e.invokeCwsNative(`app:info`,n);te(t,r?.echo||{},r)}catch{}}))}),[],import.meta.url).catch(()=>{})}).catch(()=>{zn(P,[]),pn(o)}),ae?.addEventListener(`change`,()=>{w&&ae&&(w.type=ae.checked?`text`:`password`)});let en=e=>{(async()=>{try{let t=await Me();Le({...t,appearance:{...t.appearance||{},...e}})}catch{Le({appearance:{theme:`auto`,fontSize:`medium`,...e}})}})()};if(we?.addEventListener(`click`,e=>{let t=e.target?.closest?.(`.appearance-swatch`);if(!t)return;let n=t.dataset.color??``;$n(o,`custom`),er(o,n),en({color:n,colorSource:`custom`})}),Te?.addEventListener(`change`,()=>{let e=Qn(o);$n(o,e),en({colorSource:e,color:e===`custom`?tr(o):void 0})}),De?.addEventListener(`input`,()=>{let e=Zn(Number(De.value));$n(o,`custom`),er(o,e),en({color:e,colorSource:`custom`})}),Oe?.addEventListener(`input`,()=>{let e=Oe.value||``;$n(o,`custom`),er(o,e),en({color:e,colorSource:`custom`})}),j?.addEventListener(`change`,()=>{let t=j.value||`auto`;(async()=>{try{let e=await Me();Le({...e,appearance:{...e.appearance||{},theme:t}})}catch{Le({appearance:{theme:t,fontSize:`medium`}})}e.onTheme?.(t)})()}),o.addEventListener(`click`,t=>{let n=Fn(t);if(n?.closest?.(`button[data-action="add-mcp-server"]`)&&P){P.querySelector(`.mcp-empty-note`)?.remove(),P.appendChild(Ln({id:`mcp-${Date.now()}-${Math.random().toString(16).slice(2,8)}`,serverLabel:``,origin:``,clientKey:``,secretKey:``}));return}let r=n?.closest?.(`button[data-action="remove-mcp-server"]`);if(r){r.closest(`.mcp-row`)?.remove(),P&&!P.querySelector(`[data-mcp-id]`)&&zn(P,[]);return}if(n?.closest?.(`button[data-action="open-user-styles"]`)){$t(`/user/styles/`);return}if(n?.closest?.(`button[data-action="open-assets-readonly"]`)){$t(`/assets/`);return}if(n?.closest?.(`button[data-action="open-admin-https"]`)){Pt(I(),`https`);return}if(n?.closest?.(`button[data-action="open-admin-http"]`)){Pt(I(),`http`);return}if(n?.closest?.(`button[data-action="copy-admin-https"]`)){let e=Mt(I());navigator.clipboard?.writeText?.(e.https).then(()=>a(`HTTPS admin URL copied.`),()=>a(`Copy failed.`));return}if(n?.closest?.(`button[data-action="copy-admin-http"]`)){let e=Mt(I());navigator.clipboard?.writeText?.(e.http).then(()=>a(`HTTP admin URL copied.`),()=>a(`Copy failed.`));return}if(n?.closest?.(`button[data-action="open-native-app-settings"]`)){O(()=>import(`./clipboard-device-C2bl3eO-.js`).then(e=>(e.n(),e.t)).then(e=>e.openAppClipboardRelatedSettings()),[],import.meta.url).then(()=>a(`App settings opened (native shell only).`)).catch(()=>a(`Native settings unavailable in this context.`));return}if(n?.closest?.(`button[data-action="open-native-notification-settings"]`)){O(()=>import(`./clipboard-device-C2bl3eO-.js`).then(e=>(e.n(),e.t)).then(e=>e.openNativeNotificationSettings?.()),[],import.meta.url).then(()=>a(`Notification settings opened (native shell only).`)).catch(()=>a(`Native settings unavailable in this context.`));return}let i=n?.closest?.(`button[data-action="crx-control-pair"]`),s=n?.closest?.(`button[data-action="crx-control-unpair"]`);if(i||s){(async()=>{let e=o.querySelector(`[data-crx-control-status]`),t=()=>{try{globalThis.chrome?.runtime?.sendMessage?.({type:`cwsp-control-session-changed`})}catch{}};try{let n=await O(()=>import(`./crx-control-session-DpF6ySrb.js`),[],import.meta.url);if(s){await n.clearCrxControlSession(),e&&(e.textContent=await n.formatCrxControlSessionStatus()),a(`Control unpaired — Copy & Share / Paste by CWSP disabled.`,{tone:`warn`}),t();return}let r=String(o.querySelector(`[data-field="shell.localHubUrl"]`)?.value||``).trim(),i=String(document.documentElement.dataset.cwspControlOrigin||``).trim();e&&(e.textContent=`Control: waiting for pairing dialog…`),a(`Enter public token + device code in the pairing dialog…`);let c=await n.pairCrxControlWithModal({localHubUrl:r,preferredOrigins:i?[i]:[]});if(c.cancelled){e&&(e.textContent=await n.formatCrxControlSessionStatus()),a(`Pairing cancelled.`);return}e&&(e.textContent=c.ok?await n.formatCrxControlSessionStatus():`Control: ${c.error}`),c.ok?(a(`Paired Control at ${c.session.controlHost} (persistent).`),t()):a(c.error,{tone:`warn`})}catch(e){a(`Control pairing unavailable: ${e instanceof Error?e.message:String(e)}`,{tone:`warn`})}})();return}let c=n?.closest?.(`button[data-action="control-pairing-refresh"]`),l=n?.closest?.(`button[data-action="control-public-token-regenerate"]`);if(c||l){let e=!!t?.isTrusted;(async()=>{try{let t=String(location.hostname||``);if(location.protocol===`https:`&&t!==`localhost`&&t!==`127.0.0.1`){e&&a(`Pairing codes are shown on the device (phone/desk), not in the public Control SPA.`,{tone:`warn`});return}}catch{}let t=o.querySelector(`input[data-control-device-code], [data-control-device-code]`),n=o.querySelector(`input[data-control-public-token], [data-control-public-token]`),r=o.querySelector(`[data-secret-meta="control-device-code"]`),i=o.querySelector(`[data-secret-meta="control-public-token"]`),s=e=>{let a=String(e.deviceCode||``).trim(),o=Math.max(1,Math.round(Number(e.expiresInMs||0)/1e3)),s=String(e.publicToken||``).trim();t instanceof HTMLInputElement?t.value=a:t&&(t.textContent=a?`Code: ${a} (${o}s)`:`Code: …`),n instanceof HTMLInputElement?n.value=s:n&&(n.textContent=s?`Public token: ${s}`:`Public token: …`),r&&(r.textContent=a?`Expires in ${o}s`:``),i&&(i.textContent=s?`Stable until regenerated`:``)};try{e&&a(l?`Regenerating public token…`:`Refreshing pairing code…`,{tone:`warn`});try{let{invokeCwsNative:t}=await O(async()=>{let{invokeCwsNative:e}=await import(`./cws-bridge-CmY172KN.js`).then(e=>(e.a(),e.n));return{invokeCwsNative:e}},[],import.meta.url),n=await t(l?`control:public-token:regenerate`:`control:pairing:status`,{}),r=n?.controlPairing||n?.echo||{};if(r?.deviceCode||r?.publicToken){s(r),e&&a(l?`New public token generated — update the Control SPA.`:`Pairing code refreshed.`,{tone:`ok`});return}}catch{}let t=globalThis,n=Number(t.__CWSP_CONTROL_PORT__||29110)||29110,r=String(t.__CWSP_CONTROL_API_KEY__||`cwsp-neutralino-local`).trim(),i=await fetch(`http://127.0.0.1:${n}${l?`/service/pair/regenerate-public-token`:`/service/pair/display`}`,{method:l?`POST`:`GET`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-API-Key":r},body:l?`{}`:void 0});if(!i.ok)throw Error(`Control HTTP ${i.status}`);s(await i.json()),e&&a(l?`New public token generated — update the Control SPA.`:`Pairing code refreshed.`,{tone:`ok`})}catch(t){e&&a(String(t?.message||t||`Pairing status unavailable`),{tone:`err`})}})();return}let u=n?.closest?.(`button[data-action="files-storage-pick-saf"]`),f=n?.closest?.(`button[data-action="files-storage-clear-saf"]`),p=n?.closest?.(`button[data-action="files-storage-show-paths"]`),m=n?.closest?.(`button[data-action="files-storage-share-readme"]`),g=n?.closest?.(`button[data-action="files-storage-open-explorer"]`),y=n?.closest?.(`button[data-action="files-storage-perm-status"]`),b=n?.closest?.(`button[data-action="files-storage-request-media"]`),x=n?.closest?.(`button[data-action="files-storage-request-all-files"]`);if(u||f||p||m||g||y||b||x){(async()=>{try{let{invokeCwsNative:e}=await O(async()=>{let{invokeCwsNative:e}=await import(`./cws-bridge-CmY172KN.js`).then(e=>(e.a(),e.n));return{invokeCwsNative:e}},[],import.meta.url),t=await Me(),n=o.querySelector(`[data-files-saf-uri]`),r=o.querySelector(`[data-files-storage-paths]`),i=o.querySelector(`[data-files-perm-status]`),s=e=>{if(!n)return;let t=String(e||``).trim();n.textContent=t?`SAF folder: ${t.length>72?`${t.slice(0,36)}…${t.slice(-28)}`:t}`:`SAF folder: (not set)`},c=e=>{i&&(i.textContent=`Media/storage runtime: ${e.runtimeGranted===!0?`granted`:`missing`}`+(e.missingRuntime?` (${e.missingRuntime})`:``)+`\nAll-files access: ${e.allFilesAccess===!0?`granted`:`not granted`}`+(e.note?`\n${e.note}`:``))};if(f){t.shell={...t.shell||{},filesIncomingDir:``,filesLandingMode:t.shell?.filesLandingMode||`app`},await ke(t),s(``),a(`SAF folder cleared.`,{tone:`ok`});return}let l=u?`files:storage:pick-landing`:m?`files:storage:share-readme`:g?`files:storage:open-explorer`:b?`files:storage:request-media`:x?`files:storage:request-all-files`:y?`files:storage:permissions-status`:`files:storage:status`,d=o.querySelector(`[data-field="shell.filesStagingRoot"]`),p=o.querySelector(`[data-field="shell.filesLandingMode"]`);a(u?`Opening folder picker…`:g?`Opening CWSP Files…`:b?`Requesting media permission…`:x?`Opening all-files settings…`:`Reading storage…`,{tone:`warn`});let h=await e(l,{stagingRoot:d?.value||t.shell?.filesStagingRoot||`app`,landingMode:p?.value||t.shell?.filesLandingMode||`app`,incomingDir:t.shell?.filesIncomingDir||``}),_=h?.echo||h?.envelope?.payload||{},v=_?.error||h?.error||(!h?.ok&&!_?.outgoingDir&&!_?.documentUri&&_?.runtimeGranted===void 0?`storage action failed`:``);if(v){a(String(v),{tone:`err`});return}if(u&&_?.incomingDir){t.shell={...t.shell||{},filesIncomingDir:String(_.incomingDir),filesLandingMode:`saf`},await ke(t),p&&(p.value=`saf`),s(String(_.incomingDir)),a(`SAF folder saved. Landing mode set to SAF.`,{tone:`ok`});return}(_.runtimeGranted!==void 0||_.allFilesAccess!==void 0)&&c(_),r&&(_?.outgoingDir||_?.incomingAppDir||_?.readmePath||_?.note)&&(r.textContent=`Outgoing temp: ${_.outgoingDir||`?`}\nIncoming temp: ${_.incomingAppDir||`?`}\nLanding mode: ${_.landingMode||`?`}`+(_?.incomingDir?`\nSAF: ${_.incomingDir}`:``)+(_?.note&&_.runtimeGranted===void 0?`\n${_.note}`:``)),a(m?`Shared README — open it in another app to see the paths.`:g?`Opened document picker — look for CWSP Files (or Files app sidebar).`:x?`Enable “Allow access to manage all files”, then tap Refresh status.`:b?`Media permission dialog finished — see status.`:`Status updated.`,{tone:`ok`})}catch(e){a(String(e?.message||e||`Files storage action failed`),{tone:`err`})}})();return}let re=n?.closest?.(`button[data-action="apk-update-check"]`),S=n?.closest?.(`button[data-action="apk-update-install"]`);if(re||S){let e=S?`app:update:install`:`app:update:check`;(async()=>{a(S?`Downloading APK…`:`Checking for update…`,{tone:`warn`});try{let t=await Me(),{srcEl:n,endpointEl:r,tokenEl:i,insecureEl:s}=ne(),c=o.querySelector(`[data-apk-local-version]`),l=ie(t),u=(r?.value||t.core?.endpointUrl||``).trim(),d=(i?.value||``).trim()||xe(t),f=s?.checked??!!t.core?.allowInsecureTls,{invokeCwsNative:p}=await O(async()=>{let{invokeCwsNative:e}=await import(`./cws-bridge-CmY172KN.js`).then(e=>(e.a(),e.n));return{invokeCwsNative:e}},[],import.meta.url),m=S||re,h=_(m),g=await p(e,{...h,source:l,endpointUrl:u,token:d,ecosystemToken:d,allowInsecureTls:f}),y=g?.echo||g?.envelope?.payload||{},b=y?.error||g?.error||(!g?.ok&&!g?.echo?`update failed`:``);if(b){a(String(b),{tone:`err`});return}let x=m.closest(`[data-apk-sku-row]`)?.querySelector(`[data-apk-local-version]`)||c;if(x&&(y?.localVersionCode!=null||y?.localVersionName||y?.versionName)&&te(x,y,g),S){a(y?.launchedInstaller?`Installer launched — confirm on the system prompt.`:`Install request sent.`,{tone:`ok`});return}let C=v(y?.localVersionCode),w=v(y?.remoteVersionCode),ae=String(y?.localVersionName||``).trim(),T=String(y?.remoteVersionName||``).trim(),E=y?.updateAvailable===!0||g?.updateAvailable===!0||w!=null&&C!=null&&w>C||ee(T,ae)>0,oe=y?.signatureCompatible!==!1,se=y?.installed===!0,ce=String(y?.reason||``);if(!oe){a(`Signature mismatch — remote APK not signed like this install (local ${C??`?`}, remote ${w??`?`}).`,{tone:`err`});return}if(!se){a(`${h.sku}: not installed — remote ${w??`?`} (${T||`?`}). Download & install to sideload.`,{tone:`warn`});return}if(ce===`gateway-older`||w!=null&&C!=null&&w<C&&!E){a(`${h.sku}: gateway older (local ${ae||`?`} ${C}, remote ${T||`?`} ${w}). Publish the newer APK.`,{tone:`warn`});return}if(C==null&&w==null){a(`${h.sku}: native echo missing versions — try Check again.`,{tone:`err`});return}a(E?`${h.sku}: update available ${ae||C} → ${T||w} (${C??`?`} → ${w??`?`}).`:`${h.sku}: current (local ${ae||`?`} ${C??`?`}, remote ${T||`?`} ${w??`?`}) — Download & install will sideload.`,{tone:E?`warn`:`ok`})}catch(e){a(String(e?.message||e),{tone:`err`})}})()}else n?.closest?.(`button[data-action="save"]`)&&(async()=>{a(`Saving…`,{tone:`warn`});let t=await Me(),n=t.appearance?.markdown?.extensions||[],r=h(`markdown`)&&ot?.value?.trim()||``;if(r)try{let e=JSON.parse(r);if(!Array.isArray(e))throw Error(`Markdown extensions JSON must be an array.`);n=e}catch(e){F(`markdown`),a(e?.message||`Invalid Markdown extensions JSON.`);return}let i={...t,ai:h(`ai`)?(()=>{let e={...t.ai||{},baseUrl:C?.value?.trim?.()||``,apiKey:w?.value?.trim?.()||``,model:T?.value||`gpt-6-luna`,customModel:T?.value===`custom`&&E?.value?.trim?.()||``,defaultReasoningEffort:se?.value||`medium`,defaultVerbosity:ce?.value||`medium`,maxOutputTokens:L(le?.value,4e5),contextTruncation:D?.value||`disabled`,promptCacheRetention:ue?.value||`in-memory`,maxToolCalls:L(de?.value,8),parallelToolCalls:(pe?.checked??!0)!==!1,requestTimeout:{low:L(me?.value,6e4),medium:L(he?.value,3e5),high:L(ge?.value,9e5)},maxRetries:L(_e?.value,2),responseLanguage:k?.value||`auto`,translateResults:!!ye?.checked,generateSvgGraphics:!!be?.checked,mcp:h(`mcp`)?Rn(P):t.ai?.mcp||[],customInstructions:t.ai?.customInstructions||[],activeInstructionId:t.ai?.activeInstructionId||``,processIngress:t.ai?.processIngress};return delete e.shareTargetMode,delete e.autoProcessShared,e})():t.ai||{},speech:h(`ai`)?{language:A?.value||`en-US`}:t.speech||{},core:h(`server`)?{...t.core,ntpEnabled:z(pt,!!t.core?.ntpEnabled),mode:R(gt,t.core?.mode||`native`)||`native`,endpointUrl:R(vt,t.core?.endpointUrl||``),userId:R(yt,t.core?.userId||``),ecosystemToken:R(xt,t.core?.ecosystemToken||t.core?.userKey||t.core?.socket?.accessToken||``)||R(bt,t.core?.userKey||``)||R(kt,t.core?.socket?.accessToken||t.core?.socket?.airpadAuthToken||``),userKey:R(xt,t.core?.ecosystemToken||t.core?.userKey||t.core?.socket?.accessToken||``)||R(bt,t.core?.userKey||``)||R(kt,t.core?.socket?.accessToken||t.core?.socket?.airpadAuthToken||``),encrypt:z(St,!!t.core?.encrypt),preferBackendSync:z(M,(t.core?.preferBackendSync??!0)!==!1),appClientId:R(Ct,t.core?.appClientId||``),allowInsecureTls:z(wt,!!t.core?.allowInsecureTls),useCoreIdentityForAirPad:!0,socket:(()=>{let e={...t.core?.socket||{}};delete e.airpadAuthToken;let n=R(xt,t.core?.ecosystemToken||t.core?.userKey||t.core?.socket?.accessToken||``)||R(bt,t.core?.userKey||``)||R(kt,t.core?.socket?.accessToken||t.core?.socket?.airpadAuthToken||``);return{...e,accessToken:n,routeTarget:R(At,t.core?.socket?.routeTarget||``),selfId:``,clientAccessToken:R(jt,t.core?.socket?.clientAccessToken||``),allowAccessTokenWithoutUserKey:z(Nt,!!t.core?.socket?.allowAccessTokenWithoutUserKey)}})(),admin:{...t.core?.admin||{},httpsOrigin:R(Et,t.core?.admin?.httpsOrigin||``),httpOrigin:R(Dt,t.core?.admin?.httpOrigin||``),path:R(Ot,t.core?.admin?.path||`/`)||`/`},ops:{...t.core?.ops||{},allowUnencrypted:z(Tt,!!t.core?.ops?.allowUnencrypted)}}:{...t.core||{}},shell:h(`server`)?{...t.shell||{},maintainHubSocketConnection:z(Ft,!!t.shell?.maintainHubSocketConnection),clipboardBroadcastTargets:R(It,t.shell?.clipboardBroadcastTargets||``),pushLocalClipboardToLan:z(Lt,!!t.shell?.pushLocalClipboardToLan),clipboardPushIntervalMs:(()=>{let e=Rt?.value,n=L(e,t.shell?.clipboardPushIntervalMs??2e3);return Math.min(6e4,Math.max(800,Math.round(n)))})(),enableRemoteClipboardBridge:z(zt,(t.shell?.enableRemoteClipboardBridge??!0)!==!1),acceptInboundClipboardData:z(Bt,(t.shell?.acceptInboundClipboardData??!0)!==!1),clipboardInboundAllowIds:R(Vt,t.shell?.clipboardInboundAllowIds||``),accessTokenBypassesClipboardAllowlist:z(Ht,!!t.shell?.accessTokenBypassesClipboardAllowlist),clipboardShareDestinationIds:R(Ut,t.shell?.clipboardShareDestinationIds||``),applyRemoteClipboardToDevice:z(Wt,(t.shell?.applyRemoteClipboardToDevice??!0)!==!1),acceptContactsBridgeData:z(Gt,!!t.shell?.acceptContactsBridgeData),acceptSmsBridgeData:!Ue()&&z(Kt,!!t.shell?.acceptSmsBridgeData),enableNativeSms:!Ue()&&z(qt,(t.shell?.enableNativeSms??!1)===!0),enableNativeContacts:z(N,(t.shell?.enableNativeContacts??!0)!==!1)}:{...t.shell||{}},appearance:h(`appearance`)||h(`markdown`)?{theme:j?.value||`auto`,fontSize:Ce?.value||`medium`,color:tr(o),colorSource:Qn(o),markdown:{preset:Fe?.value||`default`,fontFamily:Ie?.value||`system`,fontSizePx:L(Re?.value,16),lineHeight:Pn(ze?.value,1.7,1.1,2.2),contentMaxWidthPx:L(Be?.value,860),printScale:Pn(Ve?.value,1,.5,1.5),page:{size:He?.value||`auto`,orientation:Ge?.value||`portrait`,marginMm:L(Ke?.value,12)},modules:{typography:(qe?.checked??!0)!==!1,lists:(Je?.checked??!0)!==!1,tables:(Ye?.checked??!0)!==!1,codeBlocks:(Xe?.checked??!0)!==!1,blockquotes:(Ze?.checked??!0)!==!1,media:(Qe?.checked??!0)!==!1,printBreaks:($e?.checked??!0)!==!1},plugins:{smartTypography:!!et?.checked,softBreaksAsBr:!!tt?.checked,externalLinksNewTab:(nt?.checked??!0)!==!1},customCss:rt?.value||``,printCss:it?.value||``,extensions:n||[]}}:t.appearance||{}};fa(o,i,d),await wa(i);let s=i,c=d.surface===`capacitor`||d.surface===`native`?We(s).catch(e=>(console.warn(`[Settings] native permission flow failed:`,e),{lines:[],results:[]})):Promise.resolve({lines:[],results:[]}),l=await ke(s);if(!l){a(`Settings save returned no data.`,{tone:`err`});return}let u=!1;try{u=String(document.documentElement?.dataset?.cwspSurface||``).toLowerCase()===`cwsp-control`||/^(www\.)?cwsp\.u2re\.space$/i.test(String(location.hostname||``))}catch{u=!1}try{if(u){let e=globalThis.__CWSP_ENSURE_CONTROL_FOR_SAVE__;if(typeof e==`function`){let t=await e();if(!t?.ok){Pe(!1,t?.error||`Control not paired`),a(t?.error||`Pair phone Control (token + code + Accept) before Save`,{tone:`warn`});return}}}await xa(o,l,d),u&&globalThis.__CWSP_CONTROL_BRIDGE_LIVE__&&Pe(!0)}catch(e){console.warn(`[Settings] backend settings:patch failed:`,e);let t=e instanceof Error?e.message:String(e);if(u&&Pe(!1,t),/pairing|unauthorized|401|403|Control/i.test(t)){a(t,{tone:`warn`});return}}da(o,l,d);let f=Ae(),p=await c,m=p.lines,g=p.results.some(e=>e.granted===!1);O(()=>import(`./hub-socket-boot-Br1YyNkR.js`).then(e=>(e.r(),e.n)).then(async e=>{if(u)try{globalThis.__CWSP_CONTROL_BRIDGE_LIVE__||console.warn(`[Settings] Control not paired — settings saved locally only; pair to push to device`)}catch{}else if(typeof e.nodeClipboardHubOwnsExclusiveWebsocket==`function`&&e.nodeClipboardHubOwnsExclusiveWebsocket())try{let e=globalThis;if(e.__CWS_NODE_CLIPBOARD_HUB__===!1)return;let t=e.__WEBNATIVE_AUTH__||e.__NEUTRALINO_AUTH__,n=Number(t?.port)||29110,r=String(t?.host||`127.0.0.1`).trim()||`127.0.0.1`;if(n===8434&&r!==`127.0.0.1`&&r!==`localhost`||n!==29110)return;let i=String(t?.key||`cwsp-neutralino-local`),a=l.core,o=String(a?.ecosystemToken||a?.userKey||a?.socket?.accessToken||``).trim(),s={};a?.endpointUrl&&(s.remoteHost=String(a.endpointUrl).trim()),o&&(s.accessToken=o,s.clientToken=o),a?.userId&&(s.clientId=String(a.userId).trim()),s.force=!0,await fetch(`http://${r}:${n}/service/clipboard-hub`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-API-Key":i},body:JSON.stringify(s),cache:`no-store`})}catch(e){console.warn(`[Settings] Node clipboard-hub reload skipped`,e)}else if(typeof e.nativeShellOwnsExclusiveHubWebsocket==`function`&&e.nativeShellOwnsExclusiveHubWebsocket())try{let{invokeCwsNative:e}=await O(async()=>{let{invokeCwsNative:e}=await import(`./cws-bridge-CmY172KN.js`).then(e=>(e.a(),e.n));return{invokeCwsNative:e}},[],import.meta.url);await e(`runtime:reload-settings`,{})}catch(e){console.warn(`[Settings] Java /ws reload skipped`,e)}else await e.applyHubSocketFromSettings(l),O(()=>import(`./hub-socket-boot-Br1YyNkR.js`).then(e=>(e.s(),e.u)).then(e=>{typeof e.reconnectTransportAfterLifecycleResume==`function`&&e.reconnectTransportAfterLifecycleResume(`settings-save`)}),[],import.meta.url).catch(()=>void 0)}),[],import.meta.url),Le(l),e.onTheme?.(l.appearance?.theme||`auto`);let _=[`Saved locally`];f.nativeSynced===!0?_.push(`synced to Android`):f.nativeSynced===!1&&!g?console.warn(`[Settings] native settings patch:`,f.nativeError||`not confirmed`):f.nativeSynced===!1&&_.push(`native sync failed${f.nativeError?`: ${f.nativeError}`:``}`);let v=(()=>{try{return String(globalThis.__CWSP_CONTROL_VIA__||``)}catch{return``}})(),y=v===`android`?`phone Control (Capacitor)`:v===`neutralino`?`desk Control (Neutralino)`:u?`Control`:`desk Control`;f.webnativeSynced===!0?_.push(`synced to ${y}`):f.webnativeSynced===!1&&_.push(`${y} sync failed${f.webnativeError?`: ${f.webnativeError}`:``}`),m.length&&_.push(...m);let b=`ok`;(g||f.webnativeSynced===!1)&&(b=`warn`),a(_.join(` · `),{tone:b})})().catch(e=>a(String(e),{tone:`err`}))}),e.isExtension){Yt&&(Yt.hidden=!1),Xt&&(Xt.hidden=!1);let e=l`<div class="ext-note">Extension mode: settings are stored in <code>chrome.storage.local</code>.</div>`,t=o.querySelector(`.settings-screen__footer`);t?t?.insertAdjacentElement?.(`beforebegin`,e):o.append(e)}let tn=Zt(e.initialTab);if(F(tn),!o.querySelector(`.settings-screen__body > [data-tab-panel="${tn}"]:not([hidden])`)){let e=o.querySelector(`.settings-screen__body > [data-tab-panel]`);e&&F(e.getAttribute(`data-tab-panel`)||tn)}ve();let nn=o.querySelectorAll(`.settings-screen__body > [data-tab-panel]`).length,rn=o.querySelectorAll(`[data-action="switch-settings-tab"][data-tab]`).length;try{globalThis.__CWSP_FRONTEND_DEBUG__?.log(`settings-view`,`info`,`mounted profile=${p} surface=${d.surface} tabs=${rn} panels=${nn} active=${o.querySelector(`[data-settings-tabs]`)?.getAttribute(`data-active-tab`)}`)}catch{}if(nn===0){let e=document.createElement(`section`);e.className=`card settings-tab-panel`,e.setAttribute(`data-tab-panel`,`cwsp`),e.innerHTML=`<h3>CWSP</h3><p class="field-hint">Settings panels failed to mount. Check logcat tag CwspWebView or __CWSP_FRONTEND_DEBUG__.tail().</p>`,o.querySelector(`.settings-screen__body`)?.appendChild(e),F(`cwsp`)}return o.addEventListener(`cwsp-settings-resync`,()=>{bn(o),pn(o),F(o.querySelector(`[data-settings-tabs]`)?.getAttribute(`data-active-tab`)||tn)}),$=o,o}})))()}function ka(e){return new ja(e)}var Aa,ja;function Ma(){return(Ma=e((()=>{t(),a(),It(),xn(),Oa(),Ta(),V(),qe(),D(),Aa={appearance:{theme:`auto`,fontSize:`medium`},ai:{autoProcess:!0},general:{autosave:!0,notifications:!0}},ja=class{id=`settings`;name=`Settings`;icon=`gear`;options;shellContext;element=null;settings=n(Aa);_sheet=null;_shadowSheet=null;_styleEl=null;lifecycle={onUnmount:()=>{i(this.element),this.clearSettingsStylesheet()},onShow:()=>{this.applySettingsStylesheet(),this.syncHubSectionFromLocation(),this.refreshLauncherSiblingNav(),this.element?.dispatchEvent(new CustomEvent(`cwsp-settings-resync`,{bubbles:!1})),s(this.element)},onHide:()=>{i(this.element)}};constructor(e={}){this.options=e,this.shellContext=e.shellContext;try{globalThis.addEventListener(`route-change`,this.onHubSettingsRoute),globalThis.addEventListener(`popstate`,this.onHubSettingsRoute),globalThis.addEventListener(`cwsp-settings-section`,this.onHubSettingsRoute)}catch{}}onHubSettingsRoute=()=>{this.syncHubSectionFromLocation()};render(e){e&&(this.options={...this.options,...e},this.shellContext=e.shellContext||this.shellContext),this.loadSettings();let t=this.isExtensionRuntime(),n=this.resolveAreaSection(e?.params?.section);return n&&this.element&&this.element.dataset.hubSettingsSection!==n&&(Ea(),this.element=null),this.element||(this.element=Da({isExtension:t,initialTab:e?.params?.tab||e?.params?.focus,hubSection:n,onTheme:e=>{this.options.onThemeChange?.(e)}}),queueMicrotask(()=>bn(this.element))),this.element}getToolbar(){return null}isExtensionRuntime(){return globalThis.chrome!==void 0&&!!globalThis.chrome?.runtime?.id}resolveAreaSection(e){let t=ct();if(t)return ut(e||t);if(Qi()===`launcher`)return ut(e||vt()||`hub`)}async refreshLauncherSiblingNav(){if(Qi()!==`launcher`)return;let e=$i(),t=await ea();ta(e,t)||this.remountSettings(this.resolveAreaSection()||`hub`)}remountSettings(e){if(!this.element)return;let t=this.element.parentNode;Ea();let n=Da({isExtension:this.isExtensionRuntime(),hubSection:e,initialTab:this.options.params?.tab||this.options.params?.focus,onTheme:e=>{this.options.onThemeChange?.(e)}});t?.replaceChild(n,this.element),this.element=n,queueMicrotask(()=>bn(this.element))}syncHubSectionFromLocation(){if(!this.element)return;let e=this.resolveAreaSection();e&&this.element.dataset.hubSettingsSection!==e&&this.remountSettings(e)}setupEventHandlers(){}loadSettings(){this.settings.value={...Aa}}saveSettings(){this.options.onSettingsChange?.(this.settings.value)}resetSettings(){this.settings.value={...Aa},this.updateUI()}updateUI(){if(!this.element)return;let e=this.element.querySelectorAll(`[data-setting]`);for(let t of e){let[e,n]=t.dataset.setting.split(`.`),r=this.settings.value[e][n];t.type===`checkbox`?t.checked=!!r:t.value=r||``}}showMessage(e){this.shellContext?.showMessage(e)}applySettingsStylesheet(){bn(this.element)}clearSettingsStylesheet(){try{if(this.element?.querySelector(`style[data-settings-view-css]`)?.remove(),this._styleEl&&=(this._styleEl.remove(),null),this._shadowSheet){let{sheet:e,root:t}=this._shadowSheet;t.adoptedStyleSheets=t.adoptedStyleSheets.filter(t=>t!==e),this._shadowSheet=null}this._sheet&&=(o(this._sheet),null)}catch{}}canHandleMessage(e){return e===`settings-update`}async handleMessage(e){let t=e;t.data&&(this.settings.value={...this.settings.value,...t.data},this.updateUI())}invokeChannelApi(e,t){if(e===Ft.Patch||e===Ft.SettingsUpdate)return this.handleMessage({data:t}),(async()=>{try{let[{loadSettings:e},{applyTheme:n}]=await Promise.all([O(()=>import(`./Settings-D0OuSnQn.js`).then(e=>(e.a(),e.t)),[],import.meta.url),O(()=>import(`./Theme-CpKAtG7t.js`).then(e=>(e.r(),e.t)),[],import.meta.url)]),r=await e(),i=t;n({...r,...i,appearance:{...r.appearance||{},...i.appearance||{}}})}catch(e){console.warn(`[SettingsView] channel applyTheme failed:`,e)}})(),!0}}})))()}Ma();export{ja as SettingsView,da as applyContributions,$e as clearSettingsSyncArms,fa as collectContributions,nt as createMemorySettingsSyncArm,Da as createSettingsView,ka as createView,ka as default,Xe as detectSettingsSurface,vr as getSettingsContributions,Ke as getSettingsDefaults,et as getSettingsSnapshot,rt as getSettingsSync,ba as hydrateContributionsFromSync,Ze as mergeSettingsPatch,la as mountContributions,it as patchSettingsSync,xa as persistContributionsViaSync,ea as refreshInstalledSiblingSettingsSections,Ji as registerBuiltinSettingsContributions,qr as registerCwspSettingsContribution,Yr as registerDeviceSettingsContribution,Zr as registerReaderSettingsContribution,B as registerSettingsContribution,Je as registerSettingsSyncArm,pi as registerWorkcenterSettingsContribution,Ea as resetSettingsViewCache,aa as resolveSettingsSurface,Ye as resolveSettingsSyncArm,tt as setSurfaceDetector,Qe as unregisterSettingsSyncArm};