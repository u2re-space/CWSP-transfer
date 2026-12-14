import{n as e}from"./rolldown-runtime-CGguqr29.js";import{A as t,O as n,d as r,f as i,m as a,o,p as s,s as c}from"./Assigned-DFU_R07l.js";import{Gn as l,I as u,Ji as d,Ln as f,Lr as p,Wn as m,Zi as h,b as g,ei as _}from"./style-lib-CAwnqrm7.js";import{A as v,B as y,C as b,D as x,H as S,I as C,K as w,L as T,N as E,O as D,P as O,S as k,V as ee,W as te,l as ne,q as re,t as A,w as ie,y as ae,z as oe}from"./src-Crn87BS6.js";import{Ct as se,Et as ce,W as le,wt as ue}from"./OPFS-CuCccyfG.js";import{n as de,t as fe}from"./preload-helper-AiMC83VM.js";import{a as pe,s as j}from"./image-1N5ci4IM.js";import{b as me,x as he}from"./shells-wTmEWklB.js";import{i as ge,n as _e,o as ve,r as ye,s as be,t as xe,u as Se}from"./storage-bridge-DEOmUkAh.js";import{A as Ce,C as we,D as Te,E as Ee,F as De,I as Oe,L as ke,M as Ae,N as je,O as Me,P as Ne,S as Pe,T as Fe,_ as Ie,a as Le,b as Re,c as ze,d as Be,f as Ve,g as He,h as Ue,i as We,j as Ge,k as Ke,l as qe,m as Je,n as Ye,o as Xe,r as Ze,s as Qe,t as $e,u as et,v as tt,w as nt,x as rt,y as it}from"./launcher-state-Ll8bw_mc.js";function at(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}function ot(){return(ot=e((()=>{})))()}var st,ct;function lt(){return(lt=e((()=>{A(),f(),he(),st=class extends E(){theme=`default`;render(e){return T`<slot></slot>`}constructor(){super()}onRender(){return super.onRender()}connectedCallback(){let e=super.connectedCallback?.()??this;return e.loadStyleLibrary(me()),p(e),e}onInitialize(){let e=super.onInitialize()??this;return e.loadStyleLibrary(me()),e}},at([C({source:`attr`})],st.prototype,`theme`,void 0),st=at([O(`ui-element`)],st),ct=st})))()}var ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct;function wt(){return(wt=e((()=>{A(),ut=`2147483600`,dt=new Map,ft=new Map,pt=null,mt=[`[data-chrome-flyout-anchor]`,`.env-shell-taskbar__clock`,`.env-ui-statusbar__clock`,`.env-device-tray`,`.speed-dial-chrome-rail`,`.speed-dial-core-rail`],ht=e=>e&&(e.dataset.chromeFlyoutSide===`start`||e.closest?.(`.speed-dial-chrome-rail, [data-chrome-flyout-side='start']`))?`start`:`end`,gt=()=>{if(typeof document<`u`){if(document.querySelector(`.env-shell-chrome[data-desktop]`))return!0;let e=document.querySelector(`[data-chrome-layout]`);if(e?.dataset.chromeLayout===`desktop`)return!0;if(e?.dataset.chromeLayout===`mobile`)return!1}return typeof matchMedia<`u`&&matchMedia(`(min-width: 641px)`).matches},_t=e=>{pt=e},vt=e=>{let t=`data-env-shell-overlays`,n=e||pt||document.querySelector(`.env-shell-root`)||document.querySelector(`#app`)||document.body,r=n.querySelector(`[${t}]`);if(r)return r.style.zIndex||(r.style.zIndex=ut),r;try{let e=globalThis.__ENV_OVERLAY_MOUNT__;if(typeof e==`function`)return e(n)}catch{}let i=document.createElement(`div`);return i.setAttribute(t,``),i.className=`env-shell-overlays`,i.setAttribute(`data-part`,`env-overlays`),i.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:${ut};box-sizing:border-box;`,n.appendChild(i),i},yt=(e,t,n)=>{let r=gt(),i=n?.align??ht(n?.anchor);e.dataset.flyoutAlign=i,e.style.position=`fixed`,e.style.zIndex=String(Number(ut)+1),e.style.pointerEvents=`auto`,e.style.margin=`0`,r?(e.style.top=`auto`,e.style.bottom=`4.5rem`,e.style.transform=`none`,i===`start`?(e.style.left=`0.75rem`,e.style.right=`auto`):(e.style.left=`auto`,e.style.right=`0.75rem`)):t===`calendar`?(e.style.top=`50%`,e.style.left=`50%`,e.style.right=`auto`,e.style.bottom=`auto`,e.style.transform=`translate(-50%, -50%)`):(e.style.top=`calc(env(safe-area-inset-top, 0px) + 0.75rem)`,e.style.left=`50%`,e.style.right=`auto`,e.style.bottom=`auto`,e.style.transform=`translateX(-50%)`)},bt=e=>{let t=dt.get(e);if(!t)return;dt.delete(e);let n=ft.get(e);ft.delete(e),n?.disposeDismiss(),n?.unregisterBack();try{let e=t.el;typeof e.close==`function`?e.close():(e.removeAttribute(`open`),e.hidden=!0),e.dispatchEvent(new CustomEvent(`chrome-flyout-close`,{bubbles:!0}))}catch{}},xt=e=>{dt.has(e.kind)&&bt(e.kind);for(let t of[...dt.keys()])t!==e.kind&&bt(t);dt.set(e.kind,{...e,close:()=>bt(e.kind)}),e.el.hidden=!1,e.el.removeAttribute(`hidden`),e.el.setAttribute(`open`,``),ft.set(e.kind,{disposeDismiss:ie({root:document,inside:e.el,isInside:t=>e.contains(t.target),exceptSelectors:mt,onDismiss:()=>bt(e.kind)}),unregisterBack:k({id:`chrome-flyout-${e.kind}`,kind:`overlay`,element:e.el,isActive:()=>dt.get(e.kind)?.el===e.el&&e.el.isConnected&&!e.el.hidden&&e.el.hasAttribute(`open`),close:()=>(bt(e.kind),!0)})})},St=e=>dt.has(e),Ct=(e,t)=>{if(St(e)){bt(e);return}let n=t();xt(n)}})))()}var Tt;function Et(){return(Et=e((()=>{Tt=`/*
 * Filename: CalendarFlyout.scss
 * FullPath: modules/projects/fl.ui/src/ui/navigation/calendar/CalendarFlyout.scss
 * Change date and time: 08.30.00_02.08.2026
 * Reason for changes: Win11-like calendar flyout — compact acrylic-ish panel, no backdrop-filter.
 */
@layer components {
  :host {
    --cal-base-color: var(--color-primary);
    --cal-surface: var(--color-surface-container-low);
    --cal-on-surface: var(--color-on-surface);
    --cal-outline: color-mix(in oklab, var(--color-outline-variant) 80%, transparent);
    --cal-hover: color-mix(in oklab, var(--color-on-surface) 8%, transparent);
    display: block;
    box-sizing: border-box;
    color-scheme: inherit;
    pointer-events: auto;
    color: var(--cal-on-surface);
    min-inline-size: 280px;
    max-inline-size: min(360px, 96vw);
  }
  :host([hidden]) {
    display: none !important;
  }
  .ui-cal-flyout__panel {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    inline-size: 100%;
    padding: 0.9rem 0.9rem 0.75rem;
    border-radius: 14px;
    background: var(--cal-surface);
    color: --u2-contrast-color(var(--cal-surface));
    border: 1px solid var(--cal-outline);
    box-shadow: 0 18px 44px -18px color-mix(in oklab, #000 55%, transparent), 0 2px 6px -2px color-mix(in oklab, #000 35%, transparent);
    /* NOTE: no backdrop-filter — breaks phosphor duotone icon rendering elsewhere in chrome. */
  }
  .ui-cal-flyout__header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding-inline: 0.15rem;
  }
  .ui-cal-flyout__today {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 650;
    line-height: 1.25;
    color: var(--cal-on-surface);
  }
  .ui-cal-flyout__nav {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 0.35rem;
  }
  .ui-cal-flyout__nav-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 2rem;
    block-size: 2rem;
    padding: 0;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--cal-on-surface);
    cursor: pointer;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
  }
  .ui-cal-flyout__nav-btn ui-icon {
    /* WHY: Phosphor default --icon-padding shrinks nav carets to dots. */
    --icon-size: 1.25rem;
    --icon-padding: 0;
    --icon-color: currentColor;
    inline-size: var(--icon-size);
    block-size: var(--icon-size);
    min-inline-size: var(--icon-size);
    min-block-size: var(--icon-size);
    color: currentColor;
    pointer-events: none;
  }
  .ui-cal-flyout__nav-btn:hover {
    background: var(--cal-hover);
    color: --u2-contrast-color(var(--cal-hover));
  }
  .ui-cal-flyout__nav-btn:active {
    background: color-mix(in oklab, var(--cal-hover) 160%, transparent);
    color: --u2-contrast-color(color-mix(in oklab, var(--cal-hover) 160%, transparent));
  }
  .ui-cal-flyout__nav-btn:focus-visible {
    outline: 2px solid var(--cal-base-color);
    outline-offset: 1px;
  }
  .ui-cal-flyout__month-label {
    text-align: center;
    font-size: 0.86rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: var(--cal-on-surface);
    user-select: none;
  }
  .ui-cal-flyout__weekdays {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 2px;
    padding-inline: 0.1rem;
  }
  .ui-cal-flyout__weekday {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    color: color-mix(in oklab, var(--cal-on-surface) 62%, transparent);
    padding-block: 0.2rem;
    user-select: none;
  }
  .ui-cal-flyout__grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 2px;
    padding-inline: 0.1rem;
  }
  .ui-cal-flyout__day {
    position: relative;
    inline-size: 100%;
    aspect-ratio: 1/1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 999px;
    background: transparent;
    color: var(--cal-on-surface);
    font-size: 0.82rem;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
    transition: background-color 120ms ease, color 120ms ease;
  }
  .ui-cal-flyout__day[data-other-month] {
    color: color-mix(in oklab, var(--cal-on-surface) 42%, transparent);
  }
  .ui-cal-flyout__day:hover {
    background: var(--cal-hover);
    color: --u2-contrast-color(var(--cal-hover));
  }
  .ui-cal-flyout__day:focus-visible {
    outline: 2px solid var(--cal-base-color);
    outline-offset: 1px;
  }
  .ui-cal-flyout__day[data-today] {
    background: color-mix(in oklab, var(--cal-base-color) 88%, transparent);
    color: light-dark(#ffffff, #ffffff);
    font-weight: 700;
  }
  .ui-cal-flyout__day[data-selected] {
    box-shadow: 0 0 0 2px var(--cal-base-color) inset;
  }
  .ui-cal-flyout__day[data-today][data-selected] {
    box-shadow: 0 0 0 2px color-mix(in oklab, var(--cal-base-color) 70%, #fff 20%) inset;
  }
}`})))()}function Dt(e){try{let t=new Intl.Locale(e),n=(t.weekInfo??t.getWeekInfo?.())?.firstDay;if(typeof n==`number`&&n>=1&&n<=7)return n%7}catch{}return 0}function Ot(e,t){let n=new Intl.DateTimeFormat(e,{weekday:`short`,timeZone:`UTC`}),r=[];for(let e=0;e<7;e++){let i=(t+e)%7;r.push(n.format(new Date(Ft+i*It)))}return r}function kt(e,t){return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()}function At(e,t,n){let r=new Date,i=new Date(e,t,1),a=new Date(e,t+1,0).getDate(),o=(i.getDay()-n+7)%7,s=Math.ceil((o+a)/7)*7,c=[];for(let n=0;n<s;n++){let i=n-o+1,a=new Date(e,t,i);c.push({date:a,day:a.getDate(),otherMonth:a.getMonth()!==t,isToday:kt(a,r)})}return c}function jt(){if(Rt?.isConnected)return Rt;let e=vt(),t=e.querySelector(`ui-calendar-flyout`);return t||(t=document.createElement(`ui-calendar-flyout`),t.hidden=!0,e.appendChild(t)),Rt=t,t}function Mt(e){Ct(Pt,()=>{let t=jt(),n=document.documentElement.getAttribute(`data-theme`);return(n===`light`||n===`dark`)&&(t.dataset.theme=n,t.style.colorScheme=n),yt(t,Pt,{anchor:e}),t.open(),{kind:Pt,el:t,close:()=>{t.close(),bt(Pt)},contains:e=>e instanceof Node&&t.contains(e)}})}var Nt,Pt,Ft,It,Lt,Rt;function zt(){return(zt=e((()=>{A(),_(),f(),lt(),he(),wt(),Et(),Nt=g(Tt),Pt=`calendar`,Ft=Date.UTC(2023,0,1),It=864e5,Lt=class extends st{#e;#t;#n=null;#r=null;styles=function(){return Nt};render=function(){return T`<div class="ui-cal-flyout__panel" part="panel">
            <header class="ui-cal-flyout__header" part="header">
                <p class="ui-cal-flyout__today" part="today"></p>
            </header>
            <div class="ui-cal-flyout__nav" part="nav">
                <button type="button" class="ui-cal-flyout__nav-btn" data-nav="prev" aria-label="Previous month" title="Previous month">
                    <ui-icon icon="caret-left"></ui-icon>
                </button>
                <div class="ui-cal-flyout__month-label" part="month-label" aria-live="polite"></div>
                <button type="button" class="ui-cal-flyout__nav-btn" data-nav="next" aria-label="Next month" title="Next month">
                    <ui-icon icon="caret-right"></ui-icon>
                </button>
            </div>
            <div class="ui-cal-flyout__weekdays" part="weekdays" role="row"></div>
            <div class="ui-cal-flyout__grid" part="grid" role="grid"></div>
        </div>`};constructor(){super();let e=new Date;this.#e=e.getFullYear(),this.#t=e.getMonth()}onRender(){super.onRender(),this.#i(),this.#c()}disconnectedCallback(){this.#r?.(),this.#r=null,super.disconnectedCallback?.()}#i(){let e=this.shadowRoot;if(!e||this.#r)return;let t=h(e,`click`,e=>{let t=e.target,n=t?.closest?.(`[data-nav]`);if(n){n.dataset.nav===`prev`?this.#a(-1):n.dataset.nav===`next`&&this.#a(1);return}let r=t?.closest?.(`.ui-cal-flyout__day`);r&&this.#s(r)});this.#r=()=>t?.()}#a(e){this.#t+=e,this.#t<0?(this.#t=11,--this.#e):this.#t>11&&(this.#t=0,this.#e+=1),this.#c()}#o(){let e=new Date;this.#e=e.getFullYear(),this.#t=e.getMonth(),this.#c()}#s(e){let t=e.dataset.date;t&&(this.#n=new Date(t),this.shadowRoot?.querySelectorAll(`.ui-cal-flyout__day[data-selected]`)?.forEach(e=>e.removeAttribute(`data-selected`)),e.setAttribute(`data-selected`,``),this.dispatchEvent(new CustomEvent(`calendar-select`,{bubbles:!0,composed:!0,detail:{date:this.#n}})))}#c(){let e=this.shadowRoot;if(!e)return;let t=typeof navigator<`u`?navigator.language:void 0,n=Dt(t??`en-US`),r=new Date,i=e.querySelector(`.ui-cal-flyout__today`);i&&(i.textContent=r.toLocaleDateString(t,{weekday:`long`,month:`long`,day:`numeric`,year:`numeric`}));let a=e.querySelector(`.ui-cal-flyout__month-label`);a&&(a.textContent=new Date(this.#e,this.#t,1).toLocaleDateString(t,{month:`long`,year:`numeric`}));let o=e.querySelector(`.ui-cal-flyout__weekdays`);o&&o.replaceChildren(...Ot(t??`en-US`,n).map(e=>{let t=document.createElement(`span`);return t.className=`ui-cal-flyout__weekday`,t.setAttribute(`role`,`columnheader`),t.textContent=e,t}));let s=e.querySelector(`.ui-cal-flyout__grid`);if(s){let e=At(this.#e,this.#t,n);s.replaceChildren(...e.map(e=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`ui-cal-flyout__day`,n.textContent=String(e.day),n.dataset.date=e.date.toISOString(),n.setAttribute(`role`,`gridcell`),e.otherMonth&&n.setAttribute(`data-other-month`,``),e.isToday&&n.setAttribute(`data-today`,``),this.#n&&kt(e.date,this.#n)&&n.setAttribute(`data-selected`,``),n.setAttribute(`aria-label`,e.date.toLocaleDateString(t,{weekday:`long`,month:`long`,day:`numeric`,year:`numeric`})),n}))}}open(){this.#o(),this.removeAttribute(`hidden`),this.hidden=!1,this.setAttribute(`open`,``)}close(){this.hidden=!0,this.setAttribute(`hidden`,``),this.removeAttribute(`open`)}toggle(e){this.hasAttribute(`open`)?this.close():this.open()}},Lt=at([O(`ui-calendar-flyout`)],Lt),Rt=null})))()}function Bt(){let e=Wt.get();return typeof e==`function`?e:null}var Vt,Ht,Ut,Wt;function Gt(){return(Gt=e((()=>{Vt=`__CWSP_SPEED_DIAL_VIEW_OPENER_V1__`,Ht=`__CWSP_HOME_OVERLAY_MOUNT_V1__`,Ut=e=>{let t=globalThis;return{get:()=>e in t?t[e]:null,set:n=>{t[e]=n}}},Wt=Ut(Vt),Ut(Ht)})))()}var Kt;function qt(){return(qt=e((()=>{Kt=`/*
 * Filename: QuickSettings.scss
 * FullPath: modules/projects/fl.ui/src/ui/navigation/settings/QuickSettings.scss
 * Change date and time: 20.00.00_03.09.2026
 * Reason for changes: Drop --u2-contrast-color()/inherit() — Capacitor WebView drops the rest of the sheet.
 * FIND:chrome-rail
 */
/* Unlayered \`:host\` rules beat \`ux-preload\`'s layered \`:host{display:none}\` default. */
:host {
  display: block;
  box-sizing: border-box;
  contain: layout style;
  pointer-events: auto;
  color-scheme: inherit;
}

:host-context(html[data-theme=light]),
:host([data-theme=light]) {
  color-scheme: light only;
}

:host-context(html[data-theme=dark]),
:host([data-theme=dark]) {
  color-scheme: dark only;
}

:host([open]) {
  animation: qs-pop-in 140ms cubic-bezier(0.22, 0.8, 0.3, 1);
}

:host([hidden]) {
  display: none !important;
}

@keyframes qs-pop-in {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@layer components {
  .qs-panel {
    /*
     * NOTE: \`--qs-*\` are component-scoped aliases DERIVED from canonical \`--color-*\`
     * (source of truth: veela \`core/misc/_tokens.scss\`). Values already trace to canonical;
     * the local aliases remain as the QuickSettings contract + shadow-DOM self-sufficiency.
     * Use sites chain \`var(--color-*, var(--qs-*))\` so canonical wins when veela is loaded.
     */
    --qs-primary: var(--color-primary);
    --qs-surface: var(--color-surface);
    --qs-on-surface: var(--color-on-surface);
    --qs-outline: color-mix(in oklab, var(--color-outline-variant) 80%, transparent);
    box-sizing: border-box;
    display: grid;
    gap: 0.85rem;
    inline-size: min(360px, 100vw - 1.5rem);
    max-inline-size: 360px;
    min-inline-size: 320px;
    padding: 0.9rem;
    border-radius: 14px;
    border: 1px solid var(--qs-outline);
    background: var(--qs-surface);
    /* WHY: --u2-contrast-color()/inherit() need Chrome flags; replaceSync then drops later rules (sliders, footer). */
    color: var(--color-on-surface, var(--qs-on-surface));
    /* INVARIANT: no backdrop-filter — Win11-like solid panel per spec, keeps perf on low-end devices. */
    box-shadow: 0 20px 48px -20px rgba(0, 0, 0, 0.4), 0 2px 8px -2px rgba(0, 0, 0, 0.25);
    font: 500 0.85rem/1.3 ui-sans-serif, system-ui, sans-serif;
    pointer-events: auto;
  }
  .qs-tiles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
  }
  .qs-tile-icon {
    /* WHY: Phosphor default --icon-padding: 0.45rem shrinks glyphs to dots in a 1.35rem slot. */
    --icon-size: 1.5rem;
    --icon-padding: 0;
    --icon-color: currentColor;
    flex: 0 0 auto;
    inline-size: var(--icon-size);
    block-size: var(--icon-size);
    min-inline-size: var(--icon-size);
    min-block-size: var(--icon-size);
    line-height: 0;
    color: color-mix(in oklab, var(--color-on-surface, var(--qs-on-surface)) 55%, var(--color-primary, var(--qs-primary)));
  }
  .qs-tile {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    min-inline-size: 0;
    padding: 0.55rem 0.65rem;
    border: none;
    border-radius: 10px;
    color: inherit;
    background: color-mix(in oklab, var(--qs-on-surface) 8%, transparent);
    color: var(--color-on-surface, var(--qs-on-surface));
    text-align: start;
    cursor: pointer;
    transition: background-color 140ms ease, color 140ms ease;
  }
  .qs-tile:hover {
    background: color-mix(in oklab, var(--qs-on-surface) 14%, transparent);
  }
  .qs-tile:active {
    background: color-mix(in oklab, var(--qs-on-surface) 18%, transparent);
  }
  .qs-tile:focus-visible {
    outline: 2px solid var(--color-primary, var(--qs-primary));
    outline-offset: 2px;
  }
  .qs-tile[aria-pressed=true] {
    background: color-mix(in oklab, var(--color-primary, var(--qs-primary)) 26%, transparent);
    color: var(--color-primary, var(--qs-primary));
  }
  .qs-tile[aria-pressed=true] .qs-tile-icon {
    --icon-color: currentColor;
  }
  .qs-tile-text {
    display: flex;
    flex-direction: column;
    gap: 0.05rem;
    min-inline-size: 0;
    overflow: hidden;
    color: var(--color-on-surface, var(--qs-on-surface));
  }
  .qs-tile-label {
    font-size: 0.78rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: inherit;
  }
  .qs-tile-sub {
    font-size: 0.68rem;
    font-weight: 500;
    opacity: 0.7;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: inherit;
  }
  .qs-sliders {
    display: grid;
    gap: 0.6rem;
    padding-block-start: 0.7rem;
    border-block-start: 1px solid var(--qs-outline);
    color: var(--color-on-surface, var(--qs-on-surface));
  }
  .qs-slider-row {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    cursor: default;
  }
  .qs-slider-icon {
    --icon-size: 1.35rem;
    --icon-padding: 0;
    --icon-color: currentColor;
    flex: 0 0 auto;
    inline-size: var(--icon-size);
    block-size: var(--icon-size);
    min-inline-size: var(--icon-size);
    min-block-size: var(--icon-size);
    line-height: 0;
    color: inherit;
  }
  .qs-slider-col {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    flex: 1 1 auto;
    min-inline-size: 0;
  }
  .qs-slider-label {
    font-size: 0.68rem;
    font-weight: 500;
    opacity: 0.75;
  }
  /* Minimal native range styling (Win11-like thin track + round thumb). */
  .qs-slider {
    appearance: none;
    -webkit-appearance: none;
    inline-size: 100%;
    block-size: 1.1rem;
    margin: 0;
    background: transparent;
    color: var(--color-on-surface, var(--qs-on-surface));
    cursor: pointer;
  }
  .qs-slider::-webkit-slider-runnable-track {
    block-size: 4px;
    border-radius: 999px;
    background: color-mix(in oklab, var(--qs-on-surface) 18%, transparent);
  }
  .qs-slider::-moz-range-track {
    block-size: 4px;
    border-radius: 999px;
    background: color-mix(in oklab, var(--qs-on-surface) 18%, transparent);
  }
  .qs-slider::-webkit-slider-thumb {
    appearance: none;
    -webkit-appearance: none;
    inline-size: 1rem;
    block-size: 1rem;
    margin-block-start: -6px;
    border-radius: 50%;
    border: none;
    background: var(--color-primary, var(--qs-primary));
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  }
  .qs-slider::-moz-range-thumb {
    inline-size: 1rem;
    block-size: 1rem;
    border-radius: 50%;
    border: none;
    background: var(--color-primary, var(--qs-primary));
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  }
  .qs-slider:focus-visible::-webkit-slider-thumb {
    outline: 2px solid var(--color-primary, var(--qs-primary));
    outline-offset: 2px;
  }
  .qs-footer {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: flex-end;
    gap: 0.4rem;
    padding-block-start: 0.65rem;
    border-block-start: 1px solid var(--qs-outline);
  }
  .qs-footer-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-inline-size: 0;
    padding: 0.28rem 0.55rem;
    border: none;
    border-radius: 8px;
    background: color-mix(in oklab, var(--qs-on-surface) 8%, transparent);
    color: var(--color-on-surface, var(--qs-on-surface));
    font: 600 0.72rem/1.2 ui-sans-serif, system-ui, sans-serif;
    cursor: pointer;
    transition: background-color 140ms ease;
  }
  .qs-footer-btn:hover {
    background: color-mix(in oklab, var(--qs-on-surface) 14%, transparent);
  }
  .qs-footer-btn:active {
    background: color-mix(in oklab, var(--qs-on-surface) 18%, transparent);
  }
  .qs-footer-btn:focus-visible {
    outline: 2px solid var(--color-primary, var(--qs-primary));
    outline-offset: 2px;
  }
  .qs-footer-icon {
    --icon-size: 1.15rem;
    --icon-padding: 0;
    --icon-color: currentColor;
    flex: 0 0 auto;
    inline-size: var(--icon-size);
    block-size: var(--icon-size);
    min-inline-size: var(--icon-size);
    min-block-size: var(--icon-size);
    line-height: 0;
  }
}`})))()}function Jt(){if(Dn?.isConnected)return Dn;let e=vt(),t=e.querySelector(`ui-quick-settings`);return t||(t=document.createElement(`ui-quick-settings`),t.hidden=!0,e.appendChild(t)),Dn=t,t}function Yt(e){Ct(Qt,()=>{let t=Jt(),n=document.documentElement.getAttribute(`data-theme`);return(n===`light`||n===`dark`)&&(t.dataset.theme=n,t.style.colorScheme=n),yt(t,Qt,{anchor:e}),t.open(),{kind:Qt,el:t,close:()=>{t.close(),bt(Qt)},contains:e=>e instanceof Node&&t.contains(e)}})}function Xt(){bt(Qt)}var Zt,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn;function On(){return(On=e((()=>{t(),A(),_(),f(),lt(),he(),Gt(),wt(),qt(),Zt=g(Kt),Qt=`quick-settings`,$t=`data-theme`,en=`rs-appearance-theme`,tn=`appearance.theme`,nn=[`rs-settings`,`cwsp-settings`,`u2-settings`],rn=()=>{try{return matchMedia?.(`(prefers-color-scheme: dark)`)?.matches??!0}catch{return!0}},an=e=>{for(let t of nn)try{let n=localStorage.getItem(t);if(!n)continue;let r=JSON.parse(n);if(!r||typeof r!=`object`)continue;r.appearance={...r.appearance??{},theme:e},localStorage.setItem(t,JSON.stringify(r))}catch{}},on=()=>{try{let e=document.documentElement.getAttribute($t);if(e===`light`||e===`dark`)return e;let t=localStorage.getItem(en);if(t===`light`||t===`dark`)return t}catch{}return rn()?`dark`:`light`},sn=e=>{let t=document.documentElement,n=e===`auto`?rn()?`dark`:`light`:e,r=e===`auto`?`auto`:e;t.setAttribute(`data-scheme`,r),t.setAttribute($t,n),t.style.colorScheme=n;try{document.body&&(document.body.style.colorScheme=n)}catch{}try{document.querySelectorAll(`.env-shell-root, [data-shell], ui-window`).forEach(e=>{let t=e;t.dataset.theme=n,t.style.colorScheme=n;let r=t.shadowRoot?.querySelector?.(`.app-shell`);r&&(r.dataset.theme=n,r.style.colorScheme=n)})}catch{}try{localStorage.setItem(en,e===`auto`?`auto`:e),localStorage.setItem(tn,e===`auto`?`auto`:e)}catch{}e!==`auto`&&an(e),t.dispatchEvent(new CustomEvent(`u2-theme-change`,{bubbles:!0,detail:{source:`quick-settings`,theme:n,preference:e}}))},cn=()=>{try{let e=String(localStorage.getItem(en)||``).trim().toLowerCase();if(e===`light`||e===`dark`||e===`auto`)return e;let t=String(localStorage.getItem(tn)||``).trim().toLowerCase();if(t===`light`||t===`dark`||t===`auto`)return t}catch{}return`auto`},ln=()=>{let e=globalThis;if(e.__CWSP_AUTO_THEME_FOLLOW__)return;e.__CWSP_AUTO_THEME_FOLLOW__=!0;let t=typeof matchMedia==`function`?matchMedia(`(prefers-color-scheme: dark)`):null;if(!t)return;let n=()=>{cn()===`auto`&&sn(`auto`)};try{t.addEventListener(`change`,n)}catch{try{t.addListener(n)}catch{}}try{n()}catch{}},un=e=>{document.documentElement.style.setProperty(`--orientation-lock`,e?`unlocked`:`locked`),document.documentElement.style.setProperty(`--orientation-lock-angle`,e?`0deg`:`90deg`),Promise.try(async()=>{try{let t=screen.orientation;if(e){t.unlock?.();return}if(typeof t.lock!=`function`)return;let n=t.lock(t.type||`natural`);n&&typeof n.catch==`function`&&await n.catch(()=>{})}catch(e){console.warn(e)}})?.catch?.(console.warn.bind(console))},dn=`env-night-filter`,fn=`2147483001`,pn=`rs-night-filter`,mn=`rs-brightness-filter`,hn=e=>Math.max(0,Math.min(100,Number.isFinite(e)?e:0)),gn=()=>{let e=document.getElementById(dn);if(e instanceof HTMLElement)return e;let t=document.createElement(`div`);return t.id=dn,t.setAttribute(`aria-hidden`,`true`),t.style.cssText=[`dynamic-range-limit:no-limit`,`color-space:display-p3`,`position:fixed`,`inset:0`,`pointer-events:none`,`z-index:${fn}`,`background-color:color(display-p3 1 0.55 0.24)`,`mix-blend-mode:multiply`,`opacity:0`,`visibility:hidden`,`transition:opacity 160ms ease`].join(`;`),(document.body??document.documentElement).appendChild(t),t},_n=e=>{let t=hn(e),n=gn(),r=t/100;n.style.opacity=String(r),n.style.visibility=r>=.01?`visible`:`hidden`;try{localStorage.setItem(pn,String(t))}catch{}},vn=e=>{let t=hn(e);gn(),t<=50?.4+t/50*.6:1+(t-50)/50*.2;try{localStorage.setItem(mn,String(t))}catch{}},yn=(e,t)=>{try{let n=localStorage.getItem(e);if(n==null)return t;let r=Number(n);return Number.isFinite(r)?hn(r):t}catch{return t}},bn=()=>{let e=yn(pn,0),t=yn(mn,50);return _n(e),vn(t),{night:e,brightness:t}},typeof document<`u`&&(document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>bn(),{once:!0}):bn()),xn=[`wifi`,`bluetooth`,`focus`,`airplane`,`orientation`],Sn={light:`sun`,dark:`moon`},Cn={light:`Light`,dark:`Dark`},wn=e=>{let t=e.querySelector(`[data-qs-tile="theme"]`);if(!t)return;let n=on();t.querySelector(`ui-icon`)?.setAttribute(`icon`,Sn[n]);let r=t.querySelector(`[data-qs-tile-sub]`);r&&(r.textContent=Cn[n]),t.setAttribute(`aria-pressed`,n===`dark`?`true`:`false`)},Tn=e=>{let t=e.shadowRoot,r=t?.querySelector(`.qs-panel`);if(!t||!r||r.hasAttribute(`data-qs-wired`))return;r.setAttribute(`data-qs-wired`,``),wn(t),t.querySelector(`[data-qs-tile="theme"]`)?.addEventListener(`click`,()=>{let e=on()===`dark`?`light`:`dark`;sn(e),wn(t)});let i=e=>!!e?.getAttribute?.(`aria-pressed`)&&e?.getAttribute?.(`aria-pressed`)===`true`;t.querySelector?.(`[data-qs-tile="orientation"]`)?.addEventListener?.(`click`,e=>{let t=d((e?.target?.matches?.(`[data-qs-tile="orientation"]`)?e?.target:e?.target?.querySelector?.(`[data-qs-tile="orientation"]`))||e?.target,`[data-qs-tile="orientation"]`),n=i(t);un(n);let r=t?.matches?.(`ui-icon`)?t:t?.querySelector?.(`ui-icon`);r&&r.setAttribute?.(`icon`,n?`device-rotate`:`lock`),r&&r.setAttribute?.(`icon-style`,`duotone`)});for(let e of xn){let n=t.querySelector(`[data-qs-tile="${e}"]`);n&&n.addEventListener(`click`,()=>{let e=n.getAttribute(`aria-pressed`)!==`true`;n.setAttribute(`aria-pressed`,String(e));let t=n.querySelector(`[data-qs-tile-sub]`);t&&(t.textContent=e?`On`:`Off`)})}let{night:a,brightness:o}=bn(),s=t.querySelector(`[data-qs-slider="night"]`),c=t.querySelector(`[data-qs-slider="brightness"]`);s&&(s.value=String(a),s.addEventListener(`input`,()=>_n(s.valueAsNumber))),c&&(c.value=String(o),c.addEventListener(`input`,()=>vn(c.valueAsNumber)));let l=e=>{Xt();let t=()=>{let t=Bt();if(typeof t==`function`){t(e,{});return}let n=`#${e}`;typeof location<`u`&&location.hash!==n&&w(n)};typeof requestAnimationFrame==`function`?requestAnimationFrame(t):n(t)};t.querySelectorAll(`[data-qs-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=String(e.getAttribute(`data-qs-open`)||``).trim();(t===`settings`||t===`explorer`)&&l(t)})})},En=class extends st{constructor(){super()}styles=()=>Zt;render=()=>T`
<div class="qs-panel" part="panel" role="menu" aria-label="Quick settings">
    <div class="qs-tiles" part="tiles" role="group" aria-label="Quick toggles">
        <button type="button" class="qs-tile qs-tile--theme" part="tile" data-qs-tile="theme" role="menuitemcheckbox" aria-pressed="false" title="Theme">
            <ui-icon class="qs-tile-icon" part="tile-icon" icon="moon" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-tile-text">
                <span class="qs-tile-label">Theme</span>
                <span class="qs-tile-sub" data-qs-tile-sub>Dark</span>
            </span>
        </button>
        <button type="button" class="qs-tile" part="tile" data-qs-tile="wifi" role="menuitemcheckbox" aria-pressed="true" title="Wi-Fi">
            <ui-icon class="qs-tile-icon" part="tile-icon" icon="wifi-high" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-tile-text">
                <span class="qs-tile-label">Wi-Fi</span>
                <span class="qs-tile-sub" data-qs-tile-sub>On</span>
            </span>
        </button>
        <button type="button" class="qs-tile" part="tile" data-qs-tile="bluetooth" role="menuitemcheckbox" aria-pressed="true" title="Bluetooth">
            <ui-icon class="qs-tile-icon" part="tile-icon" icon="bluetooth" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-tile-text">
                <span class="qs-tile-label">Bluetooth</span>
                <span class="qs-tile-sub" data-qs-tile-sub>On</span>
            </span>
        </button>
        <button type="button" class="qs-tile" part="tile" data-qs-tile="focus" role="menuitemcheckbox" aria-pressed="false" title="Focus assist">
            <ui-icon class="qs-tile-icon" part="tile-icon" icon="bell-slash" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-tile-text">
                <span class="qs-tile-label">Focus assist</span>
                <span class="qs-tile-sub" data-qs-tile-sub>Off</span>
            </span>
        </button>
        <button type="button" class="qs-tile" part="tile" data-qs-tile="airplane" role="menuitemcheckbox" aria-pressed="false" title="Airplane mode">
            <ui-icon class="qs-tile-icon" part="tile-icon" icon="airplane" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-tile-text">
                <span class="qs-tile-label">Airplane mode</span>
                <span class="qs-tile-sub" data-qs-tile-sub>Off</span>
            </span>
        </button>
        <button type="button" class="qs-tile qs-tile--orientation" part="tile" data-qs-tile="orientation" role="menuitemcheckbox" aria-pressed="true" title="Orientation lock">
            <ui-icon class="qs-tile-icon" part="tile-icon" icon="lock" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-tile-text">
                <span class="qs-tile-label">Orientation lock</span>
                <span class="qs-tile-sub" data-qs-tile-sub>On</span>
            </span>
        </button>
    </div>
    <div class="qs-sliders" part="sliders">
        <label class="qs-slider-row" part="slider-row">
            <ui-icon class="qs-slider-icon" part="slider-icon" icon="moon-stars" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-slider-col">
                <span class="qs-slider-label">Night light</span>
                <input class="qs-slider" part="slider" type="range" min="0" max="100" step="1" value="0" data-qs-slider="night" aria-label="Night light" />
            </span>
        </label>
        <label class="qs-slider-row" part="slider-row">
            <ui-icon class="qs-slider-icon" part="slider-icon" icon="sun-dim" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span class="qs-slider-col">
                <span class="qs-slider-label">Brightness</span>
                <input class="qs-slider" part="slider" type="range" min="0" max="100" step="1" value="50" data-qs-slider="brightness" aria-label="Brightness" />
            </span>
        </label>
    </div>
    <div class="qs-footer" part="footer" role="group" aria-label="Open apps">
        <button type="button" class="qs-footer-btn" part="footer-btn" data-qs-open="explorer" role="menuitem" title="Explorer">
            <ui-icon class="qs-footer-icon" icon="books" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span>Explorer</span>
        </button>
        <button type="button" class="qs-footer-btn" part="footer-btn" data-qs-open="settings" role="menuitem" title="Settings">
            <ui-icon class="qs-footer-icon" icon="gear-six" icon-style="duotone" aria-hidden="true"></ui-icon>
            <span>Settings</span>
        </button>
    </div>
</div>`;onRender(){return super.onRender(),Tn(this),this}open(){wn(this.shadowRoot),this.removeAttribute(`hidden`),this.hidden=!1,this.setAttribute(`open`,``)}close(){this.hidden=!0,this.setAttribute(`hidden`,``),this.removeAttribute(`open`)}toggle(e){this.hasAttribute(`open`)?this.close():this.open()}},En=at([O(`ui-quick-settings`)],En),Dn=null,Promise.try(()=>{typeof requestAnimationFrame==`function`&&requestAnimationFrame(()=>{Promise.try(async()=>{let e=screen?.orientation?.lock;if(typeof e!=`function`)return;let t=e.call(screen.orientation,`natural`);t&&typeof t.catch==`function`&&await t.catch(()=>{})}).catch(()=>{})})}).catch(()=>{});try{ln()}catch{}})))()}var kn;function An(){return(An=e((()=>{kn=`/*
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
}`})))()}function jn(){if(typeof matchMedia!=`function`)return`unknown`;try{if(matchMedia(`(display-mode: window-controls-overlay)`).matches)return`window-controls-overlay`;if(matchMedia(`(display-mode: fullscreen)`).matches)return`fullscreen`;if(matchMedia(`(display-mode: standalone)`).matches)return`standalone`;if(matchMedia(`(display-mode: minimal-ui)`).matches)return`minimal-ui`;if(matchMedia(`(display-mode: browser)`).matches)return`browser`}catch{}return`unknown`}function Mn(){let e=jn();if(e===`standalone`||e===`minimal-ui`)return!0;try{if(navigator.standalone===!0)return!0}catch{}return!1}function Nn(){if(typeof document<`u`&&document.documentElement.dataset.cwspNativeShell===`capacitor`)return!0;try{let e=globalThis.Capacitor;return typeof e?.isNativePlatform==`function`&&!!e.isNativePlatform()}catch{return!1}}function Pn(e){if(Nn()||(e.standalone??Mn()))return!1;let t=e.displayMode??jn(),n=typeof document<`u`&&!!(document.fullscreenElement||document.webkitFullscreenElement);return t===`fullscreen`||n?!0:!e.desktop}function Fn(e=new Date){let t=e=>String(e).padStart(2,`0`);return{time:`${t(e.getHours())}:${t(e.getMinutes())}`,date:`${t(e.getDate())}.${t(e.getMonth()+1)}.${e.getFullYear()}`}}function In(e=new Date){return Fn(e).time}function Ln(e){let t=!1,n=null,r=(e,t=48)=>{let n=0,r=0,i=0;for(let a=0;a<e.length;a+=4*t){if((e[a+3]??255)<16)continue;let t=e[a]/255,o=e[a+1]/255,s=e[a+2]/255;i=Math.max(i,t,o,s),n+=.2126*t+.7152*o+.0722*s,r++}return r<8||i<.02?null:n/r},i=t=>{let n=t>.55;e.style.setProperty(`--env-status-fg`,n?`#1c1c1e`:`#f5f5f7`),e.style.setProperty(`--env-status-fg-muted`,n?`rgba(28,28,30,0.72)`:`rgba(245,245,247,0.78)`),e.dataset.statusContrast=n?`dark`:`light`},a=()=>{e.style.setProperty(`--env-status-fg`,`var(--wallpaper-contrast-color)`),e.style.setProperty(`--env-status-fg-muted`,`color-mix(in oklab, var(--wallpaper-contrast-color) 78%, transparent)`),e.dataset.statusContrast=`wallpaper`},o=t=>{j(t,[e]),e.dataset.launcherContrast=t>.52?`dark`:`light`},s=()=>{try{for(let t of document.querySelectorAll(`ui-window[managed]`)){if(t.hidden||t.hasAttribute(`hidden`)||t.getAttribute(`aria-hidden`)===`true`)continue;let n=getComputedStyle(t);if(n.display!==`none`&&n.visibility!==`hidden`&&Number(n.opacity)!==0&&(t.hasAttribute(`data-status-gap`)||t.hasAttribute(`data-status-overlay-gap`)||t.getBoundingClientRect().top<Math.max(8,parseFloat(getComputedStyle(e).getPropertyValue(`--env-status-inset-top`))||32)+8))return!0}}catch{}return!1},c=()=>{if(t)return;let n=(document.documentElement.getAttribute(`data-theme`)||``).toLowerCase(),c=s();c&&n===`light`?i(.9):c&&n===`dark`?i(.15):a();try{let t=e.querySelector(`.env-shell-wallpaper canvas`)||document.querySelector(`.env-shell-wallpaper canvas`);if(t instanceof HTMLCanvasElement&&t.width>0&&t.height>0){let e=t.getContext(`2d`,{willReadFrequently:!0});if(e){let n=t.width,i=Math.max(0,Math.round(t.height*.28)),s=Math.max(1,Math.round(t.height*.36)),l=r(e.getImageData(0,i,n,Math.min(s,t.height-i)).data);if(l!=null){o(l),c||a();return}}}}catch{}},l=()=>{n!=null&&clearTimeout(n),n=setTimeout(c,120)};c();let u=typeof MutationObserver==`function`?new MutationObserver(l):null,d=e.querySelector(`.env-shell-wallpaper`)||document.querySelector(`.env-shell-wallpaper`);d&&u&&u.observe(d,{childList:!0,subtree:!0,attributes:!0});let f=typeof MutationObserver==`function`?new MutationObserver(l):null;f?.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`hidden`,`data-status-gap`,`data-theme`,`aria-hidden`,`style`,`class`]}),window.addEventListener(`resize`,l),document.addEventListener(`visibilitychange`,l),document.addEventListener(`env-chrome-surface`,l),document.addEventListener(`u2-theme-change`,l);let p=typeof matchMedia==`function`?matchMedia(`(prefers-color-scheme: dark)`):null;p?.addEventListener?.(`change`,l);let m=setInterval(c,8e3);return()=>{t=!0,n!=null&&clearTimeout(n),clearInterval(m),u?.disconnect(),f?.disconnect(),window.removeEventListener(`resize`,l),document.removeEventListener(`visibilitychange`,l),document.removeEventListener(`env-chrome-surface`,l),document.removeEventListener(`u2-theme-change`,l),p?.removeEventListener?.(`change`,l)}}function Rn(e){return e.connection}function zn(e){let t=e.toLowerCase();return t===`slow-2g`?`wifi-low`:t===`2g`?`wifi-medium`:`wifi-high`}function Bn(){let e=a(`wifi-high`),t=a(``),n=a(`battery-full`),r=a(``),i=a(``),o=()=>{if(!navigator.onLine){e.value=`wifi-slash`,t.value=`Offline`;return}let n=Rn(navigator);if(!n||typeof n.effectiveType!=`string`){e.value=`globe`,t.value=`Online (connection details unavailable)`;return}let r=String(n.effectiveType||``).toLowerCase(),i=typeof n.downlink==`number`?`${n.downlink} Mb/s`:``,a=n.saveData?` · Data saver`:``;t.value=[r.toUpperCase(),i].filter(Boolean).join(` · `)+a,e.value=zn(r)},s=null,c=null,l=null,u=(e,t)=>{let a=Math.max(0,Math.min(100,Math.round(e*100)));i.value=`${a}%`,t?(n.value=`battery-charging-vertical`,r.value=`Charging · ${i.value}`):(r.value=`Battery · ${i.value}`,e<=.08?n.value=`battery-warning`:e<=.22?n.value=`battery-low`:e<=.5?n.value=`battery-medium`:e<=.8?n.value=`battery-high`:n.value=`battery-full`)};o(),window.addEventListener(`online`,o),window.addEventListener(`offline`,o);let d=Rn(navigator);return d?.addEventListener?.(`change`,o),typeof navigator.getBattery==`function`?navigator.getBattery().then(e=>{l=e,s=()=>u(e.level,e.charging),c=s,e.addEventListener(`levelchange`,s),e.addEventListener(`chargingchange`,c),u(e.level,e.charging)}):(n.value=`question`,r.value=`Battery status not supported in this browser`,i.value=`—`),{networkIcon:e,networkTitle:t,batteryIcon:n,batteryTitle:r,batteryPct:i,dispose:()=>{window.removeEventListener(`online`,o),window.removeEventListener(`offline`,o),d?.removeEventListener?.(`change`,o),l&&s&&c&&(l.removeEventListener(`levelchange`,s),l.removeEventListener(`chargingchange`,c))}}}function Vn(e,t){let n=T`<div class="env-status-bar__tray ${t}">
        <span class="env-status-bar__chip" title=${e.networkTitle} aria-label=${e.networkTitle}>
            <ui-icon icon=${e.networkIcon} aria-hidden="true"></ui-icon>
        </span>
        <span class="env-status-bar__chip" title=${e.batteryTitle} aria-label=${e.batteryTitle}>
            <ui-icon icon=${e.batteryIcon} aria-hidden="true"></ui-icon>
            <span class="env-status-bar__pct"></span>
        </span>
    </div>`,r=n.querySelector(`.env-status-bar__pct`);return r instanceof HTMLElement&&re(r,{properties:{textContent:e.batteryPct}}),n}function Hn(e,t,n){let r=document.createElement(`ui-statusbar`);r.className=`env-ui-statusbar wf-chrome-no-select`,r.setAttribute(`part`,`status-bar`);let i=document.createElement(`div`);i.slot=`left`,i.className=`env-ui-statusbar__left`;let a=document.createElement(`time`);a.className=`env-ui-statusbar__clock`,a.dateTime=``,a.textContent=In(),a.setAttribute(`role`,`button`),a.setAttribute(`tabindex`,`0`),a.setAttribute(`aria-label`,`Calendar`),a.setAttribute(`aria-haspopup`,`dialog`),a.setAttribute(`data-chrome-flyout-anchor`,`calendar`);let s=document.createElement(`div`);s.className=`env-ui-statusbar__intro`,t&&(s.innerHTML=t),i.append(a,s);let c=document.createElement(`div`);c.slot=`center`;let l=document.createElement(`p`);l.className=`env-status-bar__meta`,c.appendChild(l);let u=document.createElement(`div`);u.slot=`right`,u.className=`env-ui-statusbar__right`;let d=Vn(n,`env-device-tray env-device-tray--footer`);d.setAttribute(`role`,`button`),d.setAttribute(`tabindex`,`0`),d.setAttribute(`aria-label`,`Quick settings`),d.setAttribute(`aria-haspopup`,`dialog`),d.setAttribute(`data-chrome-flyout-anchor`,`quick-settings`),u.appendChild(d);let f=e=>{e.preventDefault(),e.stopPropagation(),Mt(a)},p=e=>{e.preventDefault(),e.stopPropagation(),Yt(d)};a.addEventListener(`click`,f),a.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&f(e)}),d.addEventListener(`click`,p),d.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&p(e)}),r.append(i,c,u),o(()=>{let t=e.navEcho.value?` │ ${e.navEcho.value}`:``;l.textContent=`doc=${e.selectedPath.value} │ viewer=${e.viewerStatus.value} │ layout=${e.mqLabel.value}${t}`},[e.selectedPath,e.viewerStatus,e.mqLabel,e.navEcho],{triggerImmediately:!0});let m=()=>{let e=new Date;a.textContent=In(e),a.dateTime=e.toISOString()};m();let h=setInterval(m,15e3);return{element:r,dispose:()=>{clearInterval(h)}}}var Un,Wn;function Gn(){return(Gn=e((()=>{A(),c(),r(),pe(),zt(),On(),lt(),An(),f(),Un=g(kn),Wn=class extends ct{constructor(){super()}styles=()=>Un;render=()=>T`
<div style="background-color: transparent;" part="left"   class="left"  ><slot name="left"  ></slot></div>
        <div style="background-color: transparent;" part="center" class="center"><slot name="center"></slot></div>
        <div style="background-color: transparent;" part="right"  class="right" ><slot name="right" ></slot></div>`},Wn=at([O(`ui-statusbar`)],Wn)})))()}function Kn(){return(Kn=e((()=>{A(),Ge(),ye()})))()}function qn(e){globalThis.dispatchEvent?.(new CustomEvent(`view:toast`,{detail:{type:`success`,message:ae(e)}}))}function Jn(e){globalThis.dispatchEvent?.(new CustomEvent(`view:toast`,{detail:{type:`error`,message:ae(e)}}))}function Yn(){return(Yn=e((()=>{A()})))()}function Xn(){if(ar)return ar;try{let e=localStorage.getItem(ir);if(!e)return ar={},ar;let t=JSON.parse(e);ar=t&&typeof t==`object`?t:{}}catch{ar={}}return ar}function Zn(e){ar=e;try{localStorage.setItem(ir,JSON.stringify(e))}catch{}}function Qn(e){let t=e&&typeof e==`object`?e:{},n=t.extras&&typeof t.extras==`object`?t.extras:{},r={};for(let[e,t]of Object.entries(n)){let n=String(e||``).trim();n&&(typeof t==`boolean`||typeof t==`number`||typeof t==`string`)&&(r[n]=t)}let i=Array.isArray(t.flags)?t.flags.map(e=>String(e||``).trim().toUpperCase()).filter(Boolean):[],a=Array.isArray(t.categories)?t.categories.map(e=>String(e||``).trim()).filter(Boolean):[];return{action:String(t.action||``).trim(),data:sr(String(t.data||``)),mimeType:String(t.mimeType||``).trim(),extras:r,flags:i,categories:a,componentName:String(t.componentName||``).trim()}}function $n(e){return!e||!e.action&&!e.data&&!e.mimeType&&!e.componentName&&(!e.flags||e.flags.length===0)&&(!e.categories||e.categories.length===0)&&(!e.extras||Object.keys(e.extras).length===0)}function er(e){let t=or(e);return!t||t===`app:`?{}:Qn(Xn()[t])}function tr(e,t){let n=or(e);if(!n||n===`app:`)return{};let r=Qn(t),i={...Xn()};return $n(r)?delete i[n]:i[n]=r,Zn(i),r}function nr(e){let t=or(e);if(!t||t===`app:`)return;let n={...Xn()};delete n[t],Zn(n)}function rr(e){return er(e)}var ir,ar,or,sr;function cr(){return(cr=e((()=>{ir=`cwsp-app-launch-spec-v1`,ar=null,or=e=>`app:${String(e||``).trim()}`,sr=e=>{let t=String(e||``).trim();return!t||/^javascript:/i.test(t)?``:t}})))()}function lr(e,t=64){let n=String(e||``).trim();if(!n||!/^https?:\/\//i.test(n))return``;try{let e=new URL(n).hostname;return e?`https://www.google.com/s2/favicons?domain=${encodeURIComponent(e)}&sz=${t}`:``}catch{return``}}function ur(e){let t=String(e||``).trim().toLowerCase();return t?t.includes(`/_favicon/`)||t.includes(`s2/favicons`)||t.includes(`favicon`)?!0:(t.startsWith(`android-icon:`),!1):!1}function dr(e){let t=String(e||``).trim();return t?/^[a-z][a-z0-9+.-]*:/i.test(t)?t:`https://${t}`:``}function fr(e){Pr=e}function pr(e){let t=e||(globalThis.chrome?.bookmarks??null);return!t?.getTree||!t?.getChildren?null:{resolveIconUrl:(e,t=128)=>{let n=String(e||``).trim();if(!/^https?:\/\//i.test(n))return``;let r=lr(n,t);if(r)return r;try{let e=globalThis.chrome?.runtime;if(typeof e?.getURL==`function`){let r=new URL(e.getURL(`/_favicon/`));return r.searchParams.set(`pageUrl`,n),r.searchParams.set(`size`,String(t)),r.toString()}}catch{}return``},async listChildren(e){if(e)return(await Ir(t,`getChildren`,e)||[]).map(Lr);let n=await Ir(t,`getTree`)||[],r=[];for(let e of n)for(let t of e.children||[])r.push(Lr(t));return r},async search(e){let n=String(e||``).trim();if(!n)return this.listChildren();if(typeof t.search!=`function`){let e=await this.listChildren(),t=n.toLowerCase();return e.filter(e=>e.title.toLowerCase().includes(t)||String(e.url||``).toLowerCase().includes(t))}return(await Ir(t,`search`,n)||[]).map(Lr)},async open(e){if(e.folder)return;let t=String(e.url||``).trim();if(t){try{let e=globalThis.chrome?.tabs;if(typeof e?.create==`function`){await Promise.resolve(e.create({url:t}));return}}catch{}globalThis.open?.(t,`_blank`,`noopener,noreferrer`)}},async remove(e){let n=String(e?.id||``).trim();if(!n)return!1;try{if(e.folder){if(typeof t.removeTree!=`function`)return!1;await Ir(t,`removeTree`,n)}else{if(typeof t.remove!=`function`)return!1;await Ir(t,`remove`,n)}return!0}catch{return!1}},async update(e,n){let r=String(e||``).trim();if(!r||typeof t.update!=`function`)return null;let i={};if(n.title!=null&&(i.title=String(n.title||``).trim()),n.url!=null){let e=dr(n.url);e&&(i.url=e)}try{let e=await Ir(t,`update`,r,i);return e?Lr(e):null}catch{return null}},async create(e,n){if(typeof t.create!=`function`)return null;let r=String(n.title||``).trim();if(!r)return null;let i={parentId:String(e||`0`),title:r};if(n.url!=null){let e=dr(n.url);if(!e)return null;i.url=e}let a=async e=>{let n=await Ir(t,`create`,{...i,parentId:e});return n?Lr(n):null};try{return await a(i.parentId)}catch{if(i.parentId===`0`)try{return await a(`1`)}catch{return null}return null}}}}function mr(){return Pr||pr()}function hr(){return!!mr()}function gr(){try{let e=localStorage.getItem(Ar);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>e&&e.id&&e.title).slice(0,Mr):[]}catch{return[]}}function _r(e){if(!e?.id||e.folder)return;let t=[e,...gr().filter(t=>t.id!==e.id)].slice(0,Mr);try{localStorage.setItem(Ar,JSON.stringify(t))}catch{}}function vr(){return Rr(jr,Nr)}function yr(e){return vr().some(t=>t.id===e)}function br(e){if(!e?.id||e.folder||!String(e.url||``).trim())return!1;let t=[e,...vr().filter(t=>t.id!==e.id)].slice(0,Nr);try{return localStorage.setItem(jr,JSON.stringify(t)),!0}catch{return!1}}function xr(e){let t=String(e||``).trim();if(!t)return!1;let n=vr().filter(e=>e.id!==t);try{return localStorage.setItem(jr,JSON.stringify(n)),!0}catch{return!1}}function Sr(e){let t=String(e?.id||``).trim();if(!t)return;let n=n=>n.map(n=>n.id===t?{...n,title:e.title||n.title,url:e.url||n.url}:n);try{zr(jr,n(vr()),Nr),zr(Ar,n(gr()),Mr)}catch{}}function Cr(e){let t=String(e||``).trim();if(t){xr(t);try{zr(Ar,gr().filter(e=>e.id!==t),Mr)}catch{}}}function wr(e,t=Br){let n=String(e||``).trim();if(!n)return``;try{let e=new URL(n,globalThis.location?.href);if(e.searchParams.has(`pageUrl`))return e.searchParams.set(`size`,String(t)),e.toString();if(e.hostname.endsWith(`google.com`)&&e.pathname.includes(`favicon`))return e.searchParams.set(`sz`,String(t)),e.toString()}catch{}return n}function Tr(e,t){let n=String(e.url||``).trim();return n&&(lr(n,Br)||lr(n,128)||lr(n,64)||t?.resolveIconUrl?.(n,Br)||t?.resolveIconUrl?.(n,128))||``}function Er(e,t,n,r=``){return Or(e,t,String(r||``).trim()||wr(Tr(e,n),Br))}function Dr(e,t=``){let n=String(e.url||``).trim();return JSON.stringify({state:{icon:e.folder?`folder`:`link`,label:e.title||n||`Bookmark`,action:e.folder?`open-path`:`open-link`},desc:{action:e.folder?`open-path`:`open-link`,href:e.folder?``:n,path:e.folder?`/bookmarks/${e.id}/`:`/bookmarks/${e.id}`,meta:{entityType:`bookmark`,bookmarkId:e.id,...t?{iconUrl:t}:{}}}})}function Or(e,t,n=``){if(e.folder||!String(e.url||``).trim())return null;let r=t??qe(),i=Ue(Dr(e,n),r);return i?(Ze(i),i):null}async function kr(e,t,n){if(e.replaceChildren(),t.folder)return Vr(e,`folder`),e.toggleAttribute(`data-bookmark-bitmap`,!1),``;let r=String(t.url||``).trim(),i=[],a=lr(r,Br);a&&i.push(a);let o=lr(r,128);o&&!i.includes(o)&&i.push(o);let s=lr(r,64);s&&!i.includes(s)&&i.push(s);let c=n?.resolveIconUrl?.(r,Br)||``;c&&!i.includes(c)&&i.push(c);let l=n?.resolveIconUrl?.(r,128)||``;l&&!i.includes(l)&&i.push(l);let u=n?.resolveIconUrl?.(r,64)||``;u&&!i.includes(u)&&i.push(u);try{let e=globalThis.chrome?.runtime;if(typeof e?.getURL==`function`&&r){let t=new URL(e.getURL(`/_favicon/`));t.searchParams.set(`pageUrl`,r),t.searchParams.set(`size`,String(Br));let n=t.toString();n&&!i.includes(n)&&i.push(n)}}catch{}return Vr(e,`link`),e.toggleAttribute(`data-bookmark-bitmap`,!1),i.length?await new Promise(t=>{let n=0,r=()=>{if(n>=i.length){t(``);return}let a=i[n++],o=document.createElement(`img`);o.className=`env-shell-app-menu__tile-favicon`,o.alt=``,o.decoding=`async`,o.loading=`eager`,o.referrerPolicy=`no-referrer`,o.draggable=!1,o.addEventListener(`load`,()=>{e.replaceChildren(o),e.toggleAttribute(`data-bookmark-bitmap`,!0),t(a)},{once:!0}),o.addEventListener(`error`,()=>{r()},{once:!0}),o.src=a};r()}):``}var Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,Vr;function Hr(){return(Hr=e((()=>{Be(),Ar=`rs-app-menu-bookmark-recent`,jr=`rs-app-menu-bookmark-pinned`,Mr=12,Nr=16,Pr=null,Fr=()=>{try{let e=globalThis.chrome?.runtime?.lastError;return e?Error(String(e.message||e)):null}catch{return null}},Ir=(e,t,...n)=>{let r=e[t];if(typeof r!=`function`)return Promise.reject(Error(`chrome.bookmarks.${String(t)} missing`));try{let t=r.apply(e,n);if(t!=null&&typeof t.then==`function`)return t}catch(e){return Promise.reject(e)}return new Promise((t,i)=>{try{r.apply(e,[...n,e=>{let n=Fr();n?i(n):t(e)}])}catch(e){i(e)}})},Lr=e=>{let t=typeof e.url==`string`&&e.url?e.url:void 0;return{id:String(e.id),title:String(e.title||e.url||e.id||`Bookmark`),url:t,folder:!t,parentId:e.parentId}},Rr=(e,t)=>{try{let n=localStorage.getItem(e);if(!n)return[];let r=JSON.parse(n);return Array.isArray(r)?r.filter(e=>e&&e.id&&e.title&&!e.folder).slice(0,t):[]}catch{return[]}},zr=(e,t,n)=>{localStorage.setItem(e,JSON.stringify(t.slice(0,n)))},Br=256,Vr=(e,t)=>{let n=document.createElement(`ui-icon`);n.setAttribute(`icon`,t),n.setAttribute(`icon-style`,`duotone`),n.setAttribute(`aria-hidden`,`true`),n.style.setProperty(`--icon-size`,`1.75rem`),n.style.setProperty(`--icon-padding`,`0px`),n.style.setProperty(`--icon-color`,`currentColor`),n.style.color=`currentColor`,e.append(n),customElements.whenDefined(`ui-icon`).then(()=>{n.isConnected&&(n.getAttribute(`icon`)||n.setAttribute(`icon`,t),n.style.setProperty(`--icon-size`,`1.75rem`),n.style.setProperty(`--icon-padding`,`0px`))})}})))()}function Ur(e){let t=e.info||{},n=String(t.packageName||e.fallback.packageName||``).trim(),r=String(t.label||e.fallback.label||e.title||n).trim(),i=[[`Label`,r],[`Package`,n],[`Activity`,String(t.componentName||e.fallback.componentName||`—`)],[`Version`,`${t.versionName||`—`} (${t.versionCode??`—`})`],[`Installer`,String(t.installer||`—`)],[`Enabled`,t.enabled===!1?`no`:`yes`],[`System`,t.system?t.updatedSystem?`updated system`:`yes`:`no`],[`Installed`,Qr(t.firstInstallTime)],[`Updated`,Qr(t.lastUpdateTime)]],a=$r(`
        <form class="speed-dial-editor__form" autocomplete="off">
            <header class="modal-header">
                <h2 class="modal-title">App info</h2>
                <p class="modal-description">${Zr(r)}</p>
            </header>
            <div class="modal-fields">
                ${i.map(([e,t])=>`
                    <div class="modal-field">
                        <label>${Zr(e)}</label>
                        <input type="text" readonly value="${Zr(t)}" />
                    </div>`).join(``)}
            </div>
            <div class="modal-actions" role="group">
                ${e.onOpenSystem?`<button type="button" data-action="system" class="btn secondary">System details</button>`:`<span></span>`}
                <button type="button" data-action="close" class="btn save">Close</button>
            </div>
        </form>
    `),o=a.__cwspClose;a.querySelector(`form`)?.addEventListener(`click`,t=>{let n=t.target?.closest?.(`[data-action]`)?.getAttribute(`data-action`);n===`close`&&(t.preventDefault(),o?.()),n===`system`&&(t.preventDefault(),Promise.resolve(e.onOpenSystem?.()).finally(()=>o?.()))})}function Wr(e){let t=er(e.packageName),n=new Set((t.flags||[]).map(e=>e.toUpperCase())),r=$r(`
        <form class="speed-dial-editor__form" autocomplete="off">
            <header class="modal-header">
                <h2 class="modal-title">Edit launch</h2>
                <p class="modal-description">${Zr(e.title)} — action, data URI, extras, flags</p>
            </header>
            <div class="modal-fields">
                <div class="modal-field">
                    <label for="am-launch-component">Activity</label>
                    <input id="am-launch-component" name="componentName" type="text" value="${Zr(t.componentName||e.defaultComponent||``)}" placeholder="pkg/.MainActivity" />
                </div>
                <div class="modal-field">
                    <label for="am-launch-action">Intent action</label>
                    <input id="am-launch-action" name="action" type="text" value="${Zr(t.action||``)}" placeholder="android.intent.action.MAIN" />
                </div>
                <div class="modal-field">
                    <label for="am-launch-data">Data URI</label>
                    <input id="am-launch-data" name="data" type="text" value="${Zr(t.data||``)}" placeholder="https://…  content://…  app scheme" />
                </div>
                <div class="modal-field">
                    <label for="am-launch-mime">MIME</label>
                    <input id="am-launch-mime" name="mimeType" type="text" value="${Zr(t.mimeType||``)}" placeholder="text/plain" />
                </div>
                <div class="modal-field">
                    <label for="am-launch-categories">Categories (comma)</label>
                    <input id="am-launch-categories" name="categories" type="text" value="${Zr((t.categories||[]).join(`, `))}" placeholder="android.intent.category.LAUNCHER" />
                </div>
                <div class="modal-field">
                    <label>Flags</label>
                    <div>
                        ${Xr.map(e=>`
                        <label style="display:flex;gap:0.4rem;align-items:center;margin:0.2rem 0;">
                            <input type="checkbox" name="flag" value="${e}"${n.has(e)?` checked`:``} />
                            <span>${e}</span>
                        </label>`).join(``)}
                    </div>
                </div>
                <div class="modal-field">
                    <label for="am-launch-extras">Extras (JSON or key=value)</label>
                    <textarea id="am-launch-extras" name="extras" rows="5" placeholder='{"debug": true}'>${Zr(ei(t.extras))}</textarea>
                </div>
            </div>
            <div class="modal-actions" role="group">
                <button type="button" data-action="reset" class="btn secondary">Reset</button>
                <button type="button" data-action="cancel" class="btn secondary">Cancel</button>
                <button type="submit" class="btn save">Save</button>
            </div>
        </form>
    `),i=r.__cwspClose,a=r.querySelector(`form`),o=()=>{let e=[...r.querySelectorAll(`input[name="flag"]:checked`)].map(e=>e.value),t=String(r.querySelector(`[name="categories"]`)?.value||``).split(`,`).map(e=>e.trim()).filter(Boolean);return Qn({componentName:r.querySelector(`[name="componentName"]`)?.value,action:r.querySelector(`[name="action"]`)?.value,data:r.querySelector(`[name="data"]`)?.value,mimeType:r.querySelector(`[name="mimeType"]`)?.value,categories:t,flags:e,extras:ti(r.querySelector(`[name="extras"]`)?.value||``)})};a?.addEventListener(`click`,t=>{let n=t.target?.closest?.(`[data-action]`)?.getAttribute(`data-action`);n===`cancel`&&(t.preventDefault(),i?.()),n===`reset`&&(t.preventDefault(),nr(e.packageName),e.onSave?.({}),qn(`Launch reset to default`),i?.())}),a?.addEventListener(`submit`,t=>{t.preventDefault();let n=o();tr(e.packageName,n),e.onSave?.(n),qn($n(n)?`Launch reset to default`:`Launch saved`),i?.()})}function Gr(e,t=`Uninstall`){return globalThis.confirm?.(`${t} “${e}”?`)===!0}function Kr(e){let t=()=>{document.visibilityState===`visible`&&(document.removeEventListener(`visibilitychange`,t),e())};document.addEventListener(`visibilitychange`,t),globalThis.setTimeout?.(e,1600)}function qr(e){let t=[[`Title`,e.title||`—`],[`URL`,e.url||`—`],[`Id`,e.id],[`Type`,e.folder?`Folder`:`Bookmark`]],n=$r(`
        <form class="speed-dial-editor__form" autocomplete="off">
            <header class="modal-header">
                <h2 class="modal-title">${e.folder?`Folder info`:`Bookmark info`}</h2>
                <p class="modal-description">${Zr(e.title)}</p>
            </header>
            <div class="modal-fields">
                ${t.map(([e,t])=>`
                    <div class="modal-field">
                        <label>${Zr(e)}</label>
                        <input type="text" readonly value="${Zr(t)}" />
                    </div>`).join(``)}
            </div>
            <div class="modal-actions" role="group">
                <span></span>
                <button type="button" data-action="close" class="btn save">Close</button>
            </div>
        </form>
    `),r=n.__cwspClose;n.querySelector(`form`)?.addEventListener(`click`,e=>{e.target?.closest?.(`[data-action]`)?.getAttribute(`data-action`)===`close`&&(e.preventDefault(),r?.())})}function Jr(e){let t=e.showUrl!==!1;return new Promise(n=>{let r=!1,i=$r(`
        <form class="speed-dial-editor__form" autocomplete="off">
            <header class="modal-header">
                <h2 class="modal-title">${Zr(e.heading)}</h2>
                ${e.description?`<p class="modal-description">${Zr(e.description)}</p>`:``}
            </header>
            <div class="modal-fields">
                <div class="modal-field">
                    <label for="am-bm-title">Title</label>
                    <input id="am-bm-title" name="title" type="text" value="${Zr(e.initialTitle||``)}" />
                </div>
                ${t?`<div class="modal-field">
                    <label for="am-bm-url">URL</label>
                    <input id="am-bm-url" name="url" type="url" value="${Zr(e.initialUrl||``)}" placeholder="https://" />
                </div>`:``}
            </div>
            <div class="modal-actions" role="group">
                <span></span>
                <button type="button" data-action="cancel" class="btn secondary">Cancel</button>
                <button type="submit" class="btn save">${Zr(e.submitLabel||`Save`)}</button>
            </div>
        </form>
    `),a=i.__cwspClose,o=e=>{r||(r=!0,a?.(),n(e))},s=i.querySelector(`form`);s?.addEventListener(`click`,e=>{e.target?.closest?.(`[data-action]`)?.getAttribute(`data-action`)===`cancel`&&(e.preventDefault(),o(null))}),i.addEventListener(`cancel`,()=>o(null)),s?.addEventListener(`submit`,e=>{e.preventDefault();let n=String(i.querySelector(`[name="title"]`)?.value||``).trim();if(!n){Jn(`Title is required`);return}if(!t){o({title:n});return}let r=dr(i.querySelector(`[name="url"]`)?.value||``);r?o({title:n,url:r}):Jn(`URL is required`)})})}function Yr(e){let t=e.entry;(async()=>{let n=await Jr({heading:t.folder?`Rename folder`:`Edit bookmark`,description:t.folder?t.title:`${t.title} — Chrome bookmark`,initialTitle:t.title,initialUrl:t.url||``,showUrl:!t.folder,submitLabel:`Save`});if(!n)return;if(!e.api.update){Jn(`Bookmark edit unavailable`);return}let r=await e.api.update(t.id,t.folder?{title:n.title}:{title:n.title,url:n.url});r?(Sr(r),qn(t.folder?`Folder renamed`:`Bookmark updated`),e.onSaved?.(r)):Jn(t.folder?`Could not rename folder`:`Could not update bookmark`)})()}var Xr,Zr,Qr,$r,ei,ti;function ni(){return(ni=e((()=>{Yn(),cr(),Hr(),Xr=[`NEW_TASK`,`CLEAR_TOP`,`SINGLE_TOP`,`CLEAR_TASK`,`NO_HISTORY`,`REORDER_TO_FRONT`,`MULTIPLE_TASK`],Zr=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),Qr=e=>{let t=Number(e);if(!Number.isFinite(t)||t<=0)return`—`;try{return new Date(t).toLocaleString()}catch{return String(t)}},$r=e=>{let t=document.createElement(`dialog`);t.className=`speed-dial-editor env-shell-app-menu__chrome-editor`,t.innerHTML=e;let n=()=>{try{t.open&&t.close()}catch{}t.remove()};t.addEventListener(`cancel`,e=>{e.preventDefault(),n()}),t.__cwspClose=n,document.body.append(t);try{t.showModal()}catch{t.setAttribute(`open`,``)}return t},ei=e=>{if(!e||!Object.keys(e).length)return``;try{return JSON.stringify(e,null,2)}catch{return``}},ti=e=>{let t=String(e||``).trim();if(!t)return{};if(t.startsWith(`{`))try{return Qn({extras:JSON.parse(t)}).extras||{}}catch{}let n={};for(let e of t.split(/\r?\n/)){let t=e.indexOf(`=`);if(t<1)continue;let r=e.slice(0,t).trim(),i=e.slice(t+1).trim();r&&(n[r]=i===`true`||i===`false`?i===`true`:/^-?\d+(\.\d+)?$/.test(i)?Number(i):i)}return n}})))()}function ri(){return(ri=e((()=>{Ge(),Kn(),ni(),A()})))()}var ii,ai,oi,M,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai,ji;function Mi(){return(Mi=e((()=>{_(),A(),ri(),Kn(),ii=320,ai=220,oi=`2147483640`,M=`important`,si=0,ci=null,li=null,ui=null,di=null,fi=[],pi=new Map,mi=new Map,hi=new Map,gi=new Map,_i=new Map,vi=[`left-start`,`right-end`,`left-end`,`bottom-start`,`top-start`],yi=(e,t)=>{let n=ne(e,{...t,strategy:`js`});return typeof requestAnimationFrame==`function`&&requestAnimationFrame(()=>{n.update?.()}),n},bi=()=>{let e=document.documentElement,t=String(e.getAttribute(`data-theme`)||``).trim().toLowerCase();if(t===`light`||t===`dark`)return t;let n=String(e.getAttribute(`data-scheme`)||``).trim().toLowerCase();if(n===`light`||n===`dark`)return n;try{let e=String(localStorage.getItem(`rs-appearance-theme`)||``).trim().toLowerCase();if(e===`light`||e===`dark`)return e}catch{}return typeof matchMedia==`function`&&matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`},xi=(e,t)=>{e.style.setProperty(`position`,`fixed`,M),e.style.setProperty(`box-sizing`,`border-box`,M),e.style.setProperty(`min-width`,t?`188px`:`220px`,M),e.style.setProperty(`max-width`,`min(320px, calc(100vw - 24px))`,M),e.style.setProperty(`padding`,t?`0.3rem`:`0.4rem`,M),e.style.setProperty(`border-radius`,`14px`,M),e.style.setProperty(`pointer-events`,`auto`,M),e.style.setProperty(`backdrop-filter`,`blur(10px)`,M),e.style.setProperty(`-webkit-backdrop-filter`,`blur(10px)`,M),e.style.removeProperty(`border`),e.style.removeProperty(`background`),e.style.removeProperty(`color`),e.style.removeProperty(`box-shadow`);let n=bi();e.dataset.theme=n,e.style.setProperty(`color-scheme`,n===`light`?`light only`:`dark only`,M)},Si=e=>{e.style.setProperty(`list-style`,`none`,M),e.style.setProperty(`list-style-type`,`none`,M),e.style.setProperty(`margin`,`0`,M),e.style.setProperty(`padding`,`0`,M),e.style.setProperty(`display`,`flex`,M),e.style.setProperty(`flex-direction`,`column`,M),e.style.setProperty(`align-items`,`stretch`,M),e.style.setProperty(`gap`,`0.2rem`,M),e.style.setProperty(`width`,`100%`,M),e.style.setProperty(`box-sizing`,`border-box`,M)},Ci=(e,t)=>{if(e.style.setProperty(`appearance`,`none`,M),e.style.setProperty(`-webkit-appearance`,`none`,M),e.style.setProperty(`box-sizing`,`border-box`,M),e.style.setProperty(`width`,`100%`,M),e.style.setProperty(`max-width`,`100%`,M),e.style.setProperty(`margin`,`0`,M),e.style.setProperty(`display`,`grid`,M),e.style.setProperty(`grid-template-columns`,`1.375rem minmax(0, 1fr) auto`,M),e.style.setProperty(`align-items`,`center`,M),e.style.setProperty(`justify-items`,`start`,M),e.style.setProperty(`gap`,`0.55rem`,M),e.style.setProperty(`border`,`none`,M),e.style.setProperty(`border-radius`,`10px`,M),e.style.setProperty(`padding`,`0.5rem 0.6rem`,M),e.style.setProperty(`min-height`,`2.35rem`,M),e.style.setProperty(`font`,`inherit`,M),e.style.setProperty(`font-size`,`0.8125rem`,M),e.style.setProperty(`line-height`,`1.25`,M),e.style.setProperty(`text-align`,`start`,M),e.style.setProperty(`cursor`,`pointer`,M),e.style.removeProperty(`background`),e.style.removeProperty(`background-color`),!t)e.style.setProperty(`color`,`inherit`,M);else{let t=bi()===`light`?`#9f1239`:`#fecaca`;e.style.setProperty(`color`,t,M),e.style.setProperty(`--cw-menu-fg`,t,M)}},wi=()=>{let e=document.getElementById(`cw-unified-context-menu-style`);e||(e=document.createElement(`style`),e.id=`cw-unified-context-menu-style`,document.head.appendChild(e)),e.textContent=`
        .cw-context-menu-layer {
            position: fixed;
            inset: 0;
            z-index: var(--cw-context-menu-layer-z, ${oi});
            pointer-events: none;
        }

        .cw-context-menu {
            /* WHY: Menu often mounts outside .wf-demo-root — use :root wallpaper seeds. */
            --cw-menu-seed: var(--base-color, var(--color-primary, #5a7fff));
            --cw-menu-fg: --u2-color-mod(var(--cw-menu-seed), 100);
            --cw-menu-bg: --u2-color-mod(var(--cw-menu-seed), 880);
            --cw-menu-border: color-mix(in oklab, --u2-color-mod(var(--cw-menu-seed), 100) 14%, transparent);
            position: fixed;
            box-sizing: border-box;
            min-width: 220px;
            max-width: min(320px, calc(100vw - 24px));
            padding: 0.4rem;
            border-radius: 14px;
            color-scheme: dark;
            font-family: var(--cw-context-menu-font, ui-sans-serif, system-ui, sans-serif);
            border: 1px solid var(--cw-menu-border);
            background: color-mix(in oklab, var(--color-surface-container, var(--cw-menu-bg)) 94%, transparent);
            color: var(--cw-menu-fg);
            /*
             * WHY: !important — unlayered button rules / token-fallback sheets shipped by some hosts
             * override the panel shadow otherwise; mirror the explorer-view unified menu so the
             * speed-dial context menu keeps visible elevation + glass blur.
             */
            box-shadow:
                var(--elev-3, 0 14px 36px rgba(0, 0, 0, 0.45)),
                0 0 0 1px color-mix(in oklab, --u2-color-mod(var(--cw-menu-seed), 100) 8%, transparent) !important;
            backdrop-filter: blur(10px) !important;
            -webkit-backdrop-filter: blur(10px) !important;
            pointer-events: auto;
            user-select: none;
            /* WHY: nested Actions/Open-in menus are taller than the remaining
             * viewport; CSS Anchor flip does not clamp, so the panel must scroll. */
            max-height: min(80dvh, calc(100vh - 16px));
            overflow-x: hidden;
            overflow-y: auto;
            overscroll-behavior: contain;
        }

        html[data-theme="light"] .cw-context-menu,
        .cw-context-menu[data-theme="light"] {
            color-scheme: light only;
            --cw-menu-fg: --u2-color-mod(var(--cw-menu-seed), 900);
            --cw-menu-bg: --u2-color-mod(var(--cw-menu-seed), 160);
            --cw-menu-border: color-mix(in oklab, --u2-color-mod(var(--cw-menu-seed), 900) 14%, transparent);
            border-color: var(--cw-menu-border);
            background: color-mix(in oklab, var(--color-surface-container, var(--cw-menu-bg)) 96%, transparent);
            color: var(--cw-menu-fg);
            box-shadow: var(--elev-2, 0 10px 28px rgba(15, 23, 42, 0.16)) !important;
            backdrop-filter: blur(10px) !important;
            -webkit-backdrop-filter: blur(10px) !important;
        }

        html[data-theme="dark"] .cw-context-menu,
        .cw-context-menu[data-theme="dark"] {
            color-scheme: dark only;
            --cw-menu-fg: --u2-color-mod(var(--cw-menu-seed), 100);
            --cw-menu-bg: --u2-color-mod(var(--cw-menu-seed), 880);
            --cw-menu-border: color-mix(in oklab, --u2-color-mod(var(--cw-menu-seed), 100) 14%, transparent);
            border-color: var(--cw-menu-border);
            background: color-mix(in oklab, var(--color-surface-container, var(--cw-menu-bg)) 94%, transparent);
            color: var(--cw-menu-fg);
            box-shadow: var(--elev-3, 0 14px 36px rgba(0, 0, 0, 0.45)) !important;
            backdrop-filter: blur(10px) !important;
            -webkit-backdrop-filter: blur(10px) !important;
        }

        @media (prefers-color-scheme: light) {
            html:not([data-theme="dark"]) .cw-context-menu:not([data-theme="dark"]) {
                color-scheme: light only;
                --cw-menu-fg: --u2-color-mod(var(--cw-menu-seed), 900);
                --cw-menu-bg: --u2-color-mod(var(--cw-menu-seed), 160);
                --cw-menu-border: color-mix(in oklab, --u2-color-mod(var(--cw-menu-seed), 900) 14%, transparent);
                border-color: var(--cw-menu-border);
                background: color-mix(in oklab, var(--color-surface-container, var(--cw-menu-bg)) 96%, transparent);
                color: var(--cw-menu-fg);
                box-shadow: var(--elev-2, 0 10px 28px rgba(15, 23, 42, 0.16)) !important;
                backdrop-filter: blur(10px) !important;
                -webkit-backdrop-filter: blur(10px) !important;
            }
        }

        .cw-context-menu.cw-context-menu--compact {
            min-width: 188px;
            padding: 0.3rem;
        }

        .cw-context-menu__list {
            list-style: none !important;
            list-style-type: none !important;
            margin: 0 !important;
            padding: 0 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.2rem;
            width: 100%;
            box-sizing: border-box;
            text-align: left;
        }

        .cw-context-menu__list > li {
            list-style: none !important;
            list-style-type: none !important;
            display: block !important;
            width: 100%;
            margin: 0 !important;
            padding: 0 !important;
            box-sizing: border-box;
        }

        button.cw-context-menu__item,
        .cw-context-menu button.cw-context-menu__item {
            appearance: none !important;
            -webkit-appearance: none !important;
            box-sizing: border-box !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            display: grid !important;
            grid-template-columns: 1.375rem minmax(0, 1fr) auto !important;
            align-items: center !important;
            justify-items: start !important;
            gap: 0.55rem !important;
            border: none !important;
            border-radius: 10px !important;
            padding: 0.5rem 0.6rem !important;
            min-height: 2.35rem !important;
            font: inherit !important;
            font-size: 0.8125rem !important;
            line-height: 1.25 !important;
            text-align: start !important;
            cursor: pointer !important;
            background: transparent !important;
            color: inherit !important;
            box-shadow: none !important;
        }

        .cw-context-menu__item > * {
            pointer-events: none;
        }

        button.cw-context-menu__item:hover,
        .cw-context-menu button.cw-context-menu__item:hover,
        button.cw-context-menu__item:focus-visible,
        .cw-context-menu button.cw-context-menu__item:focus-visible {
            outline: none !important;
            background: color-mix(in oklab, var(--color-primary, --u2-color-mod(var(--cw-menu-seed), 550)) 16%, transparent) !important;
        }

        .cw-context-menu__item[disabled] {
            opacity: 0.45;
            cursor: default;
        }

        .cw-context-menu__item--danger {
            color: #fecaca !important;
        }

        html[data-theme="light"] .cw-context-menu__item--danger,
        .cw-context-menu[data-theme="light"] .cw-context-menu__item--danger {
            color: #9f1239 !important;
        }

        .cw-context-menu__icon {
            justify-self: center;
            inline-size: 1.375rem;
            block-size: 1.375rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: var(--cw-menu-fg, inherit);
        }

        .cw-context-menu__icon ui-icon {
            --icon-size: 1.125rem;
            --icon-color: var(--cw-menu-fg, currentColor);
            inline-size: 1.125rem !important;
            block-size: 1.125rem !important;
            min-inline-size: 1.125rem !important;
            min-block-size: 1.125rem !important;
            --icon-padding: 0px !important;
            color: var(--cw-menu-fg, inherit) !important;
            pointer-events: none;
        }

        .cw-context-menu__label {
            justify-self: stretch;
            text-align: start !important;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            min-inline-size: 0;
            color: var(--cw-menu-fg, inherit);
        }

        .cw-context-menu__chevron {
            justify-self: end;
            opacity: 0.72;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: var(--cw-menu-fg, inherit);
        }

        .cw-context-menu__chevron ui-icon {
            --icon-size: 0.85rem;
            --icon-color: var(--cw-menu-fg, currentColor);
            pointer-events: none;
        }
    `},Ti=()=>{for(let e of fi)try{e()}catch{}fi=[]},Ei=e=>{for(let[t,n]of Array.from(gi.entries()))t>=e&&(clearTimeout(n),gi.delete(t));for(let[t,n]of Array.from(_i.entries()))t>=e&&(clearTimeout(n),_i.delete(t))},Di=e=>{Ei(e);for(let[t,n]of Array.from(pi.entries()))t>=e&&(hi.get(t)?.dispose(),hi.delete(t),n.remove(),pi.delete(t),mi.delete(t))},Oi=e=>{for(let[t,n]of Array.from(_i.entries()))t>=e&&(clearTimeout(n),_i.delete(t))},ki=(e,t,n,r,i)=>{let a=document.createElement(`div`);a.className=`cw-context-menu${t?` cw-context-menu--compact`:``}`,a.setAttribute(`role`,`menu`),a.dataset.menuDepth=String(n),a.style.zIndex=String(n+1);let o=document.createElement(`ul`);o.className=`cw-context-menu__list`,Si(o),a.appendChild(o);let s=(e,n,a)=>{if(r!==si||!li?.isConnected||!ci?.isConnected||(Di(a),!e.children?.length))return;let o=ki(e.children,t,a,r,i);o.classList.add(`cw-context-menu--submenu`),ci.appendChild(o),pi.set(a,o),mi.set(a,n),hi.set(a,yi(o,{origin:{type:`element`,element:n},placement:`right-start`,fallbacks:vi,strategy:`js`}))},c=(e,t,n)=>{let r=gi.get(n);r&&clearTimeout(r),Oi(n);let i=setTimeout(()=>{gi.delete(n),s(e,t,n)},ii);gi.set(n,i)},l=e=>{let t=_i.get(e);t&&clearTimeout(t);let n=setTimeout(()=>{_i.delete(e),Di(e)},ai);_i.set(e,n)};for(let t of e){let e=document.createElement(`button`);e.type=`button`,e.className=`cw-context-menu__item${t.danger?` cw-context-menu__item--danger`:``}`,e.setAttribute(`role`,`menuitem`),e.disabled=!!t.disabled,Ci(e,!!t.danger);let i=!!t.children?.length;if(e.innerHTML=`
            <span class="cw-context-menu__icon">${t.icon?`<ui-icon icon="${t.icon}"></ui-icon>`:``}</span>
            <span class="cw-context-menu__label">${t.label}</span>
            <span class="cw-context-menu__chevron">${i?`<ui-icon icon="caret-right"></ui-icon>`:``}</span>
        `,i){let i=n+1;e.setAttribute(`aria-haspopup`,`menu`),e.addEventListener(`pointerenter`,()=>c(t,e,i)),e.addEventListener(`pointerleave`,()=>l(i)),e.addEventListener(`click`,n=>{if(n.preventDefault(),n.stopPropagation(),r!==si||!li?.isConnected)return;Oi(i);let a=pi.get(i),o=mi.get(i);a?.isConnected&&o===e?Di(i):s(t,e,i)})}else e.addEventListener(`click`,async e=>{e.preventDefault(),e.stopPropagation(),r===si&&li?.isConnected&&(Ai(),t.disabled||await t.action())});let a=document.createElement(`li`);a.appendChild(e),o.appendChild(a)}return xi(a,t),a.addEventListener(`pointerenter`,()=>Oi(n)),a.addEventListener(`pointerleave`,()=>{if(n>0){let e=_i.get(n);e&&clearTimeout(e);let t=setTimeout(()=>{_i.delete(n),Di(n)},ai);_i.set(n,t)}}),a},Ai=()=>{Ti(),Ei(0),di?.(),di=null,ui?.dispose(),ui=null,Di(1),pi.clear(),mi.clear(),hi.clear(),li?.remove(),li=null,ci?.remove(),ci=null,si+=1},ji=e=>{let t=(e.items||[]).filter(e=>e&&e.id&&e.label);if(!t.length){Ai();return}wi(),Ai();let n=si,r=b()??document.body,i=document.createElement(`div`);i.className=`cw-context-menu-layer`,ci=i,r.appendChild(i);let a=e.placementStrategy??`auto`,o=ki(t,!!e.compact,0,n,a);li=o,i.appendChild(o),ui=yi(o,{origin:{type:`point`,x:e.x,y:e.y},placement:`bottom-start`,gap:0,strategy:`js`}),di=k({id:`context-menu-${n}`,kind:`context-menu`,element:i,isActive:()=>si===n&&ci===i&&i.isConnected,close:()=>(Ai(),!0)});let s=e=>{if(n!==si||!ci?.isConnected)return;let t=e.target;t&&ci.contains(t)||Ai()},c=e=>{if(n!==si||!li?.isConnected)return;let t=e.target;if(!t)return;let r=t.closest?.(`.cw-context-menu__item`);r?r.getAttribute(`aria-haspopup`)!==`menu`&&Di(1):Di(1)},l=e=>{n===si&&e.key===`Escape`&&Ai()},u=()=>Ai();document.addEventListener(`pointerdown`,s,{capture:!0}),document.addEventListener(`contextmenu`,s,{capture:!0}),document.addEventListener(`keydown`,l),o.addEventListener(`click`,c,{capture:!0}),window.addEventListener(`resize`,u,{passive:!0}),window.addEventListener(`blur`,u,{passive:!0}),fi.push(()=>document.removeEventListener(`pointerdown`,s,{capture:!0})),fi.push(()=>document.removeEventListener(`contextmenu`,s,{capture:!0})),fi.push(()=>document.removeEventListener(`keydown`,l)),fi.push(()=>o.removeEventListener(`click`,c,{capture:!0})),fi.push(()=>window.removeEventListener(`resize`,u)),fi.push(()=>window.removeEventListener(`blur`,u))}})))()}function Ni(e){let t=String(e||`default`).trim().toLowerCase();return Ri[t]||`default`}function Pi(e){return String(e||``).trim().toLowerCase().startsWith(`android-icon:`)}function Fi(e,t=`default`,n=``,r=``){let i=String(e||``).trim();if(!i)return``;let a=Ni(t),o=String(n||``).trim(),s=String(r||``).trim(),c=new URLSearchParams;a!=="default"&&c.set(`v`,a),o&&c.set(`pack`,o),s&&c.set(`drawable`,s);let l=c.toString();return l?`android-icon:${i}?${l}`:`android-icon:${i}`}function Ii(e){let t=String(e||``).trim();if(!Pi(t))return null;let n=t.slice(13).replace(/^\/\//,``);if(!n)return null;let r=(e,t)=>{if(!e)return null;let n={packageName:e,variant:Ni(t.get(`v`)||`default`)},r=String(t.get(`pack`)||``).trim(),i=String(t.get(`drawable`)||``).trim();return r&&(n.pack=r),i&&(n.drawable=i),n};try{let e=new URL(n.includes(`://`)?n:`android-icon://${n}`);return r(String(e.hostname||e.pathname.replace(/^\//,``)||``).trim(),e.searchParams)}catch{let[e,t=``]=n.split(`?`);return r(String(e||``).trim(),new URLSearchParams(t))}}function Li(e,t=`default`,n=``,r=``,i=0){let a=String(e||``).trim();if(!a)return``;let o=Ni(t),s=String(n||``).trim(),c=String(r||``).trim(),l=o==="default"?a:`${a}#${o}`;s&&(l=`${l}#pack:${s}`),c&&(l=`${l}#d:${c}`);let u=Math.round(Number(i)||0);return u>0&&(l=`${l}#s${u}`),l}var Ri;function zi(){return(zi=e((()=>{Ri={default:`default`,full:`default`,colored:`default`,monochrome:`monochrome`,mono:`monochrome`,material:`monochrome`,"material-you":`monochrome`,themed:`monochrome`,foreground:`foreground`,fg:`foreground`,"adaptive-fg":`foreground`}})))()}function Bi(e){let t=String(e||``).trim();if(!t.startsWith(`data:`))return t;let n=t.indexOf(`,`);if(n<0)return t;let r=t.slice(5,n),i=(r.split(`;`)[0]||`image/png`).trim()||`image/png`,a=/;base64/i.test(r);try{let e=t.slice(n+1),r=a?atob(e):decodeURIComponent(e),o=new Uint8Array(r.length);for(let e=0;e<r.length;e++)o[e]=r.charCodeAt(e);return URL.createObjectURL(new Blob([o],{type:i}))}catch{return t}}function Vi(e){let t=String(e||``).trim();if(!t.startsWith(`shortcut:`))return null;let n=t.slice(9),r=n.indexOf(`::`);if(r>0){let e=n.slice(0,r).trim(),t=n.slice(r+2).trim();return e&&t?{packageName:e,shortcutId:t}:null}let i=n.indexOf(`/`);if(i>0){let e=n.slice(0,i).trim(),t=n.slice(i+1).trim();return e&&t?{packageName:e,shortcutId:t}:null}return null}function Hi(e,t=96,n=`default`,r=``,i=``){let a=String(e||``).trim();if(!a)return``;let o=Vi(a);return o?Wi(o.packageName,o.shortcutId,t):ea.get(Li(a,n,r,i,t))||``}async function Ui(e,t,n=96){let r=String(e||``).trim(),i=String(t||``).trim();if(!r||!i)return``;let a=Math.max(16,Math.min(512,Math.round(Number(n)||96))),o=`shortcut:${r}/${i}@${a}`;return ta.get(o)||da({resultKey:o,kind:`shortcut`,packageName:r,shortcutId:i,size:a,variant:`default`,pack:``,drawable:``})}function Wi(e,t,n=96){let r=String(e||``).trim(),i=String(t||``).trim();if(!r||!i)return``;let a=Math.max(16,Math.min(512,Math.round(Number(n)||96)));return ta.get(`shortcut:${r}/${i}@${a}`)||``}async function Gi(e,t=96,n=`default`,r=``,i=``){let a=String(e||``).trim();if(!a)return``;let o=Vi(a);if(o)return Ui(o.packageName,o.shortcutId,t);let s=Ni(n),c=String(r||``).trim(),l=String(i||``).trim(),u=Math.max(16,Math.min(512,Math.round(Number(t)||96))),d=Li(a,s,c,l,u);return ea.get(d)||da({resultKey:d,kind:`app`,packageName:a,shortcutId:``,size:u,variant:s,pack:c,drawable:l})}async function Ki(e,t=96){let n=String(e||``).trim();if(!n||n.startsWith(`blob:`))return``;let r=Ii(n);return r?Gi(r.packageName,t,r.variant,r.pack||``,r.drawable||``):n}function qi(e,t=96){let n=Ii(e);return n?Hi(n.packageName,t,n.variant,n.pack||``,n.drawable||``):``}async function Ji(){if($i)return $i;try{return await fe(()=>import(`./launcher-bridge-DXWnWByJ.js`),[],import.meta.url)}catch{return null}}async function Yi(){return Ji()}async function Xi(e){let{androidPackageForSku:t,isCwspSku:n}=await fe(async()=>{let{androidPackageForSku:e,isCwspSku:t}=await import(`./ecosystem-skus-BG_UFEb1.js`).then(e=>(e.c(),e.a));return{androidPackageForSku:e,isCwspSku:t}},[],import.meta.url);if(!n(e))return!1;let r=t(e);if(!r)return!1;let i=await Ji();return i?.launcherLaunch?i.launcherLaunch(r):!1}async function Zi(e){try{let{isCwspNativeHost:t,readCwspSku:n,siblingSkuForView:r}=await fe(async()=>{let{isCwspNativeHost:e,readCwspSku:t,siblingSkuForView:n}=await import(`./ecosystem-skus-BG_UFEb1.js`).then(e=>(e.c(),e.a));return{isCwspNativeHost:e,readCwspSku:t,siblingSkuForView:n}},[],import.meta.url);if(!t())return!1;let i=n();if(i!==`launcher`&&i!==`explorer`)return!1;let a=r(e);return a?Xi(a):!1}catch{return!1}}function Qi(e,t,n=`colored`){let r=String(t||``).trim();if(!r)return;e.setAttribute(`icon-padding`,`0`),e.style.setProperty(`--icon-padding`,`0px`),e.style.setProperty(`--icon-size`,`100%`),e.toggleAttribute(`data-launcher-icon`,!0);let i=()=>{let t=e;return typeof t.setResourceIcon==`function`&&(t.setResourceIcon(r,n===`auto`?`auto`:n),n!==`auto`&&typeof t.setBitmapPresentationMode==`function`&&t.setBitmapPresentationMode(n,!0),e.removeAttribute(`data-icon-pending`),e.toggleAttribute(`data-launcher-icon-ready`,!0),!0)};i()||customElements.whenDefined(`ui-icon`).then(()=>{e.isConnected&&i()})}var $i,ea,ta,na,ra,ia,aa,oa,sa,ca,la,ua,da;function fa(){return(fa=e((()=>{t(),A(),Be(),Yn(),Gt(),zi(),de(),$i=null,ea=new Map,ta=new Map,na=new Map,ra=!1,ia=!1,aa=!1,oa=16,sa=(e,t)=>{let n=String(t||``).trim();if(!n)return``;let r=Bi(n);return e.kind===`shortcut`?ta.set(e.resultKey,r):ea.set(e.resultKey,r),r},ca=async(e,t)=>{try{return t.kind===`shortcut`?e.launcherShortcutIcon?String(await e.launcherShortcutIcon(t.packageName,t.shortcutId,t.size)||``).trim():``:e.launcherIcon?String(await e.launcherIcon(t.packageName,t.size,t.variant,t.pack||void 0,t.drawable||void 0)||``).trim():``}catch{return``}},la=async(e,t)=>{let n=new Map(t.map(e=>[e.spec.resultKey,e])),r=(e,t)=>{n.delete(e.spec.resultKey),e.resolve(sa(e.spec,t))};if(e?.launcherIcons&&!aa&&t.length>1)try{let i=await e.launcherIcons(t.map(e=>({key:e.spec.resultKey,kind:e.spec.kind,packageName:e.spec.packageName,shortcutId:e.spec.shortcutId||void 0,size:e.spec.size,variant:e.spec.variant,pack:e.spec.pack||void 0,drawable:e.spec.drawable||void 0})));if(!i?.length)aa=!0;else for(let e of i){let t=n.get(String(e?.key||``));if(!t)continue;let i=String(e?.dataUrl||``).trim();i&&r(t,i)}}catch{aa=!0}let i=[...n.values()],a=0,o=Array.from({length:Math.min(4,i.length)},async()=>{for(;a<i.length;){let t=i[a++];!t||!e?t?.resolve(``):r(t,await ca(e,t.spec))}});await Promise.all(o)},ua=async()=>{if(!ia){ia=!0;try{let e=await Ji();for(;na.size>0;){let t=[...na.values()].slice(0,oa);for(let e of t)na.delete(e.spec.resultKey);await la(e,t)}}finally{ia=!1,na.size>0&&ua()}}},da=e=>{let t=na.get(e.resultKey);return t?new Promise(e=>{let n=t.resolve;t.resolve=t=>{n(t),e(t)}}):new Promise(t=>{na.set(e.resultKey,{spec:e,resolve:t}),ra||(ra=!0,n(()=>{ra=!1,ua()}))})}})))()}function pa(e){return e===`light`||e===`dark`?e:String(document.documentElement.getAttribute(`data-theme`)||``).toLowerCase()===`light`?`light`:`dark`}function ma(e){let t=String(e||``).trim();return/^https?:\/\//i.test(t)?t:``}function ha(e,t=128){try{let n=new URL(e).hostname;return n?`https://www.google.com/s2/favicons?domain=${encodeURIComponent(n)}&sz=${t}`:``}catch{return``}}function ga(e,t=128){try{let n=globalThis.chrome?.runtime;if(typeof n?.getURL!=`function`)return``;let r=new URL(n.getURL(`/_favicon/`));return r.searchParams.set(`pageUrl`,e),r.searchParams.set(`size`,String(t)),r.toString()}catch{return``}}function _a(e,t){let n=ma(e);if(!n)return[];let r=[],i=new Set,a=(e,t)=>{let n=String(t||``).trim();n&&!i.has(n)&&(i.add(n),r.push({label:e,url:n}))},o=t?.resolveIconUrl?.(n,128)||t?.resolveIconUrl?.(n,64)||``,s=ha(n,128);s&&a(`Google S2`,s);let c=ha(n,64);c&&a(`Google S2 (64)`,c);let l=ga(n,128);return l&&a(`Chrome favicon`,l),o&&a(`Bookmark favicon`,o),r}function va(e){ja(e,{display:`grid`,"grid-template-columns":Aa,gap:`0.5rem 0.4rem`,"align-content":`start`,"justify-content":`stretch`,"min-inline-size":`0`,"min-block-size":`0`,"inline-size":`100%`})}function ya(e,t,n){ja(e,{display:`grid`,"grid-template-columns":`minmax(0, 1fr)`,"grid-template-rows":`auto max-content`,"justify-items":`center`,"align-content":`start`,"align-items":`start`,"flex-direction":`column`,gap:`0.3rem`,margin:`0`,padding:`0.2rem 0.08rem 0.15rem`,"min-inline-size":`0`,"inline-size":`100%`,"max-inline-size":`100%`,"block-size":`auto`,"min-block-size":`0`,background:`transparent`,border:`0`,"border-radius":`0.7rem`,"box-shadow":`none`,appearance:`none`,"-webkit-appearance":`none`,position:`static`,"z-index":`auto`,overflow:`hidden`}),ja(t,{display:`block`,"grid-row":`1`,"inline-size":`3rem`,"block-size":`3rem`,"max-inline-size":`3rem`,"max-block-size":`3rem`,"object-fit":`cover`,"border-radius":`50%`,"flex-shrink":`0`}),ja(n,{display:`block`,"grid-row":`2`,"inline-size":`100%`,"max-inline-size":`100%`,overflow:`hidden`,"text-overflow":`ellipsis`,"white-space":`nowrap`,"font-size":`0.62rem`,"line-height":`1.2`,"text-align":`center`,opacity:`0.88`})}function ba(e,t){let n=document.createElement(`button`);n.type=`button`,n.className=`sd-icon-picker__card`,n.title=t||e;let r=document.createElement(`img`);r.alt=``,r.decoding=`async`,r.draggable=!1,r.referrerPolicy=`no-referrer`;let i=document.createElement(`span`);return i.className=`sd-icon-picker__card-label`,i.textContent=e,n.append(r,i),ya(n,r,i),{btn:n,img:r}}async function xa(e,t,n,r,i){n.replaceChildren();let a=ka.map(e=>({...e,available:!0}));try{let n=await e.launcherIconVariants?.(t);Array.isArray(n)&&n.length&&(a=n.map(e=>({id:Ni(e.id),label:String(e.label||e.id),available:e.available!==!1})))}catch{}for(let e of a){if(!e.available&&e.id!=="default")continue;let{btn:a,img:o}=ba(e.label);n.append(a),Gi(t,96,e.id).then(t=>{t?o.src=t:(a.disabled=!0,a.title=`${e.label} (unavailable)`)}),a.addEventListener(`click`,()=>{r({iconUrl:Fi(t,e.id),packageName:t,variant:e.id,label:e.label,source:`android`}),i()})}}async function Sa(e,t,n,r,i){if(n.replaceChildren(),n.classList.remove(`sd-icon-picker__grid--browse`),va(n),!e.launcherIconPacks){n.textContent=`Icon packs unavailable.`;return}let a=[];try{a=await e.launcherIconPacks()}catch{n.textContent=`Failed to list icon packs.`;return}if(!a.length){n.textContent=`No icon packs installed.`;return}let o=document.createDocumentFragment();for(let s of a.slice(0,64)){let a=String(s.packageName||``).trim();if(!a)continue;let c=String(s.label||a),l=document.createElement(`div`);l.className=`sd-icon-picker__pack-wrap`,ja(l,{position:`relative`,"min-inline-size":`0`,"inline-size":`100%`});let{btn:u,img:d}=ba(c,`${c} — tap to apply, grid to browse`);Gi(t,96,`default`,a).then(e=>{e?d.src=e:(u.disabled=!0,u.title=`${c} (no cover for this app)`,Gi(a,72,`default`).then(e=>{e&&(d.src=e)}))}),u.addEventListener(`click`,()=>{u.disabled||(r({iconUrl:Fi(t,`default`,a),packageName:t,variant:`default`,pack:a,label:c,source:`icon-pack`}),i())});let f=document.createElement(`button`);f.type=`button`,f.className=`sd-icon-picker__pack-browse`,ja(f,{position:`absolute`,"inset-block-start":`0`,"inset-inline-end":`0`,display:`grid`,"place-items":`center`,margin:`0`,padding:`0`,"inline-size":`1.2rem`,"block-size":`1.2rem`,"min-inline-size":`1.2rem`,"min-block-size":`1.2rem`,border:`0`,"border-radius":`999px`}),f.title=`Browse icons in ${c}`,f.setAttribute(`aria-label`,`Browse icons in ${c}`),f.innerHTML=`<ui-icon icon="squares-four" aria-hidden="true"></ui-icon>`,f.addEventListener(`click`,o=>{o.preventDefault(),o.stopPropagation(),n.dataset.packBrowse=`1`,Ca(e,t,a,c,n,r,i,()=>{delete n.dataset.packBrowse,Sa(e,t,n,r,i)})}),l.append(u,f),o.append(l)}n.append(o)}async function Ca(e,t,n,r,i,a,o,s){i.replaceChildren(),i.classList.add(`sd-icon-picker__grid--browse`),i.style.setProperty(`display`,`grid`,`important`),i.style.setProperty(`grid-template-columns`,`minmax(0, 1fr)`,`important`),i.style.setProperty(`grid-template-rows`,`auto minmax(0, 1fr)`,`important`),i.style.setProperty(`gap`,`0.35rem`,`important`);let c=document.createElement(`div`);c.className=`sd-icon-picker__pack-toolbar`;let l=document.createElement(`button`);l.type=`button`,l.className=`sd-icon-picker__pack-back`,l.textContent=`Packs`,l.addEventListener(`click`,()=>s());let u=document.createElement(`span`);u.className=`sd-icon-picker__pack-title`,u.textContent=r;let d=document.createElement(`input`);d.type=`search`,d.placeholder=`Filter…`,d.autocomplete=`off`,d.className=`sd-icon-picker__search`,c.append(l,u,d);let f=document.createElement(`div`);f.className=`sd-icon-picker__grid`,va(f),i.append(c,f);let p=0,m=()=>{(async()=>{if(f.replaceChildren(),!e.launcherIconPackIcons){f.textContent=`Pack browse unavailable.`;return}let i=[];try{i=await e.launcherIconPackIcons(n,String(d.value||``),96)}catch{f.textContent=`Failed to list pack icons.`;return}if(!i.length){f.textContent=`No matching icons.`;return}let s=document.createDocumentFragment(),c=t||n;for(let e of i){let t=String(e.drawable||``).trim();if(!t)continue;let{btn:i,img:l}=ba(String(e.label||t),`${r}: ${t}`);s.append(i),Gi(c,72,`default`,n,t).then(e=>{e?l.src=e:i.disabled=!0}),i.addEventListener(`click`,()=>{i.disabled||(a({iconUrl:Fi(c,`default`,n,t),packageName:c,variant:`default`,pack:n,drawable:t,label:String(e.label||t),source:`icon-pack`}),o())})}f.append(s)})()};d.addEventListener(`input`,()=>{window.clearTimeout(p),p=window.setTimeout(m,160)}),m()}async function wa(e,t,n,r,i){if(n.replaceChildren(),!e.launcherList){n.textContent=`App list unavailable.`;return}let a=[];try{a=await e.launcherList(t)}catch{n.textContent=`Failed to list apps.`;return}if(!a.length){n.textContent=t.trim()?`No matches.`:`No apps.`;return}let o=document.createDocumentFragment();for(let e of a.slice(0,96)){let t=String(e.packageName||``).trim();if(!t)continue;let{btn:n,img:a}=ba(String(e.label||t),`${e.label} (${t})`);o.append(n),Gi(String(e.iconCacheKey||t).trim()||t,72,`default`).then(e=>{e&&(a.src=e)}),n.addEventListener(`click`,()=>{r({iconUrl:Fi(t,`default`),packageName:t,variant:`default`,label:String(e.label||t),source:`android`}),i()})}n.append(o)}function Ta(e,t,n,r,i){n.replaceChildren();let a=_a(e,t);if(!a.length)n.textContent=`No favicon sources for this URL.`;else for(let e of a){let{btn:t,img:a}=ba(e.label,e.url);a.src=e.url,a.addEventListener(`error`,()=>{t.disabled=!0,t.title=`${e.label} (failed to load)`}),t.addEventListener(`click`,()=>{r({iconUrl:e.url,label:e.label,source:`favicon`}),i()}),n.append(t)}}async function Ea(e,t,n,r,i){n.replaceChildren();let a=[];try{let n=String(t||``).trim();a=n?await e.search(n):await e.listChildren()}catch{n.textContent=`Failed to list bookmarks.`;return}let o=a.filter(e=>!e.folder&&ma(e.url));if(!o.length){n.textContent=t.trim()?`No matching bookmarks.`:`No bookmarks.`;return}let s=document.createDocumentFragment();for(let t of o.slice(0,80)){let n=ma(t.url);if(!n)continue;let a=e.resolveIconUrl?.(n,64)||ga(n,64)||ha(n,64),{btn:o,img:c}=ba(String(t.title||n),n);a&&(c.src=a),s.append(o),o.addEventListener(`click`,()=>{let o=e.resolveIconUrl?.(n,128)||ga(n,128)||ha(n,128)||a;o&&(r({iconUrl:o,label:String(t.title||n),source:`bookmark`}),i())})}n.append(s)}async function Da(e){let t=await Yi(),n=mr(),r=!!t?.launcherIcon,i=ma(e.pageUrl)||ma(e.currentUrl)||``;if(!r&&!(n||i)){console.warn(`[icon-resource-picker] no launcher bridge or bookmarks/favicon source`);return}let a=pa(e.theme),o=String(e.packageName||``).trim(),s=r&&!!o,c=r&&!!o&&!!t?.launcherIconPacks,l=r&&!!t?.launcherList,u=!!i,d=!!n,f=[];s&&f.push({id:`variants`,label:`This app`}),c&&f.push({id:`packs`,label:`Packs`}),u&&f.push({id:`favicon`,label:`Link`}),l&&f.push({id:`browse`,label:`Apps`}),d&&f.push({id:`bookmarks`,label:`Bookmarks`});let p=f[0]?.id||`browse`,m=document.createElement(`dialog`);m.className=`sd-icon-picker`,m.dataset.theme=a,m.dataset.tab=p,m.innerHTML=`
        <form class="sd-icon-picker__form" data-theme="${a}" method="dialog">
            <header class="sd-icon-picker__header">
                <h2 class="sd-icon-picker__title">Icon</h2>
                <nav class="sd-icon-picker__tabs" role="tablist" aria-label="Icon source"></nav>
                <input class="sd-icon-picker__search" data-search type="search" placeholder="Search…" autocomplete="off" hidden />
            </header>
            <div class="sd-icon-picker__body">
                <section class="sd-icon-picker__section" data-section="variants" hidden>
                    <div class="sd-icon-picker__grid" data-variants></div>
                </section>
                <section class="sd-icon-picker__section" data-section="packs" hidden>
                    <div class="sd-icon-picker__grid" data-packs></div>
                </section>
                <section class="sd-icon-picker__section" data-section="favicon" hidden>
                    <div class="sd-icon-picker__grid" data-favicon></div>
                </section>
                <section class="sd-icon-picker__section" data-section="browse" hidden>
                    <div class="sd-icon-picker__grid" data-browse></div>
                </section>
                <section class="sd-icon-picker__section" data-section="bookmarks" hidden>
                    <div class="sd-icon-picker__grid" data-bookmarks></div>
                </section>
            </div>
            <footer class="sd-icon-picker__footer">
                <button type="button" data-action="cancel" class="sd-icon-picker__cancel">Cancel</button>
            </footer>
        </form>
    `,ja(m,{position:`fixed`,inset:`0`,top:`0`,right:`0`,bottom:`0`,left:`0`,width:`100%`,height:`100%`,"inline-size":`100%`,"block-size":`100%`,"max-inline-size":`100%`,"max-block-size":`100%`,"max-width":`100%`,"max-height":`100%`,margin:`0`,padding:`1rem`,display:`grid`,"place-items":`center`,"place-content":`center`,background:`transparent`,border:`none`,"border-radius":`0`,"box-shadow":`none`,overflow:`auto`});let h=m.querySelector(`.sd-icon-picker__form`);h&&ja(h,{display:`flex`,"flex-direction":`column`,"inline-size":`min(90cqi, 100dvi)`,width:`min(90cqi, 100dvi)`,"max-inline-size":`100%`,"max-block-size":`min(86dvh, 36rem)`,margin:`0`,padding:`0`,"border-radius":`18px`,overflow:`hidden`,"justify-self":`center`,"align-self":`center`,background:`color-mix(in oklab, var(--color-surface-container, Canvas) 92%, transparent)`});let g=m.querySelector(`.sd-icon-picker__tabs`);g&&ja(g,{display:`grid`,"grid-auto-flow":`column`,"grid-auto-columns":`1fr`,gap:`0.28rem`,"inline-size":`100%`});let _=m.querySelector(`.sd-icon-picker__body`);_&&ja(_,{display:`block`,padding:`0.65rem 0.85rem 0.45rem`,"min-block-size":`0`,"max-block-size":`min(26rem, 52dvh)`,overflow:`auto`,background:`transparent`});let v=m.querySelector(`.sd-icon-picker__footer`);v&&ja(v,{display:`flex`,"justify-content":`flex-end`,"align-items":`center`,gap:`0.45rem`,padding:`0.55rem 0.85rem 0.7rem`});let y=m.querySelector(`.sd-icon-picker__cancel`);y&&ja(y,{display:`inline-flex`,"align-items":`center`,"justify-content":`center`,flex:`0 0 auto`,margin:`0`,padding:`0.42rem 0.86rem`,"inline-size":`auto`,width:`auto`,"min-inline-size":`0`,"max-inline-size":`none`,"border-radius":`0.65rem`});let b=m.querySelector(`form`),x=m.querySelector(`.sd-icon-picker__tabs`),S=m.querySelector(`[data-search]`),C=m.querySelector(`[data-variants]`),w=m.querySelector(`[data-packs]`),T=m.querySelector(`[data-favicon]`),E=m.querySelector(`[data-browse]`),D=m.querySelector(`[data-bookmarks]`),O=!1,k=()=>{if(!O){O=!0;try{m.open&&m.close()}catch{}m.remove()}},ee=t=>{e.onPick(t)};b.addEventListener(`click`,e=>{e.target?.closest?.(`[data-action]`)?.getAttribute(`data-action`)===`cancel`&&(e.preventDefault(),k())}),m.addEventListener(`cancel`,e=>{e.preventDefault(),k()}),m.addEventListener(`click`,e=>{e.target===m&&k()});let te=e=>{m.dataset.tab=e,m.querySelectorAll(`[data-section]`).forEach(t=>{t.hidden=t.dataset.section!==e}),x?.querySelectorAll(`[data-tab]`).forEach(t=>{let n=t.dataset.tab===e;t.toggleAttribute(`data-active`,n),t.setAttribute(`aria-selected`,n?`true`:`false`),t.tabIndex=n?0:-1});let n=e===`browse`||e===`bookmarks`;S&&(S.hidden=!n,S.placeholder=e===`bookmarks`?`Search bookmarks…`:`Search apps…`,n&&(S.value=``)),e===`packs`&&w?.dataset.packBrowse===`1`&&t&&o&&(delete w.dataset.packBrowse,Sa(t,o,w,ee,k))};if(x){let e=document.createDocumentFragment();for(let t of f){let n=document.createElement(`button`);n.type=`button`,n.className=`sd-icon-picker__tab`,n.dataset.tab=t.id,n.setAttribute(`role`,`tab`),n.textContent=t.label,ja(n,{display:`inline-flex`,flex:`1 1 0`,"align-items":`center`,"justify-content":`center`,margin:`0`,padding:`0.38rem 0.4rem`,border:`0`,"border-radius":`999px`,"inline-size":`100%`,"min-inline-size":`0`,"block-size":`auto`}),n.addEventListener(`click`,e=>{e.preventDefault(),te(t.id)}),e.append(n)}x.append(e),x.hidden=f.length<=1}s&&t&&C&&xa(t,o,C,ee,k),c&&t&&w&&o&&Sa(t,o,w,ee,k),u&&T&&Ta(i,n,T,ee,k);let ne=0,re=()=>{E&&t&&wa(t,String(S?.value||``),E,ee,k)},A=0,ie=()=>{D&&n&&Ea(n,String(S?.value||``),D,ee,k)};S?.addEventListener(`input`,()=>{let e=m.dataset.tab;e===`browse`?(window.clearTimeout(ne),ne=window.setTimeout(re,180)):e===`bookmarks`&&(window.clearTimeout(A),A=window.setTimeout(ie,180))}),l&&re(),d&&n&&ie(),x?.addEventListener(`click`,e=>{let t=e.target?.closest?.(`[data-tab]`)?.getAttribute(`data-tab`);t===`browse`&&re(),t===`bookmarks`&&ie()}),te(p),document.body.append(m),m.querySelectorAll(`.sd-icon-picker__grid`).forEach(va);try{m.showModal()}catch{m.setAttribute(`open`,``)}}function Oa(e,t,n){let r=e.querySelector(`.sd-icon-resource-row`);r||(r=document.createElement(`div`),r.className=`sd-icon-resource-row`,t.replaceWith(r),r.append(t)),r.style.setProperty(`display`,`grid`,`important`),r.style.setProperty(`grid-template-columns`,`minmax(0,1fr) 2.5rem 2.5rem`,`important`),r.style.setProperty(`align-items`,`stretch`,`important`),r.style.setProperty(`gap`,`0.45rem`,`important`),r.style.setProperty(`min-inline-size`,`0`,`important`),r.style.setProperty(`inline-size`,`100%`,`important`);let i=r.querySelector(`[data-action='pick-icon']`);i||(i=document.createElement(`button`),i.type=`button`,i.className=`btn secondary sd-icon-resource-pick`,i.setAttribute(`data-action`,`pick-icon`),i.title=`Pick alternative icon`,i.setAttribute(`aria-label`,`Pick alternative icon`),i.innerHTML=`<ui-icon icon="squares-four" icon-style="duotone" aria-hidden="true"></ui-icon>`,r.append(i));let a=r.querySelector(`[data-action='pick-photo']`);if(a||(a=document.createElement(`button`),a.type=`button`,a.className=`btn secondary sd-icon-resource-pick`,a.setAttribute(`data-action`,`pick-photo`),a.title=`Use photo / avatar`,a.setAttribute(`aria-label`,`Use photo or avatar`),a.innerHTML=`<ui-icon icon="user-circle" icon-style="duotone" aria-hidden="true"></ui-icon>`,r.append(a)),t.parentElement!==r)try{r.moveBefore(t,i)}catch{r.insertBefore(t,i)}if(i.parentElement===r&&a.parentElement===r){r.append(i,a);try{r.moveBefore(t,i)}catch{r.insertBefore(t,i)}}let o=e=>{e.style.setProperty(`display`,`inline-flex`,`important`),e.style.setProperty(`align-items`,`center`,`important`),e.style.setProperty(`justify-content`,`center`,`important`),e.style.setProperty(`inline-size`,`2.5rem`,`important`),e.style.setProperty(`min-inline-size`,`2.5rem`,`important`),e.style.setProperty(`max-inline-size`,`2.5rem`,`important`),e.style.setProperty(`min-block-size`,`2.5rem`,`important`),e.style.setProperty(`padding`,`0`,`important`),e.style.setProperty(`margin`,`0`,`important`)};return o(i),o(a),i.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),Da({packageName:typeof n.packageName==`function`?n.packageName():String(n.packageName||``).trim(),pageUrl:typeof n.pageUrl==`function`?n.pageUrl():String(n.pageUrl||``).trim(),currentUrl:t.value,theme:n.theme,onPick:e=>{t.value=e.iconUrl,t.setAttribute(`value`,e.iconUrl),t.dispatchEvent(new Event(`input`,{bubbles:!0})),t.dispatchEvent(new Event(`change`,{bubbles:!0}))}})}),a.addEventListener(`click`,n=>{n.preventDefault(),n.stopPropagation();let r=document.createElement(`input`);r.type=`file`,r.accept=`image/*`,r.style.display=`none`,document.body.append(r),r.addEventListener(`change`,()=>{let n=r.files?.[0];if(r.remove(),!n)return;let i=new FileReader;i.onload=()=>{let n=String(i.result||``).trim();if(!n.startsWith(`data:image/`))return;t.value=n,t.setAttribute(`value`,n),t.dispatchEvent(new Event(`input`,{bubbles:!0})),t.dispatchEvent(new Event(`change`,{bubbles:!0}));let r=e.closest(`form`)?.querySelector(`select[name="iconDisplay"]`);r&&(r.value=`colored`,r.dispatchEvent(new Event(`change`,{bubbles:!0})))},i.readAsDataURL(n)},{once:!0}),r.click()}),i}var ka,Aa,ja;function Ma(){return(Ma=e((()=>{fa(),zi(),Hr(),ka=[{id:`default`,label:`Default`},{id:`monochrome`,label:`Material You`},{id:`foreground`,label:`Adaptive FG`}],Aa=`repeat(auto-fill, minmax(4.75rem, 1fr))`,ja=(e,t)=>{for(let[n,r]of Object.entries(t))e.style.setProperty(n,r,`important`)}})))()}function Na(){if(Ha)return Ha;try{let e=localStorage.getItem(Va);if(!e)return Ha={},Ha;let t=JSON.parse(e);Ha=t&&typeof t==`object`?t:{}}catch{Ha={}}return Ha}function Pa(e){Ha=e;try{localStorage.setItem(Va,JSON.stringify(e))}catch{}}function Fa(e){return`app:${String(e||``).trim()}`}function Ia(e){return`bm:${String(e||``).trim()}`}function La(e){let t=String(e||``).trim();return t?{...Na()[t]||{}}:{}}function Ra(e,t){let n=String(e||``).trim();if(!n)return{};let r={...Na()},i={...r[n]||{},...t};return i.shape&&=Me(i.shape,`circle`),i.iconDisplay&&=Te(i.iconDisplay)||`colored`,i.iconScale!=null&&(i.iconScale=Je(i.iconScale)),r[n]=i,Pa(r),i}function za(e){let t=String(e||``).trim();if(!t)return;let n={...Na()};delete n[t],Pa(n)}function Ba(e){let t={...e.defaults||{},...e.initial||{},...La(e.key)},n=String(t.iconUrl||``).trim(),r=n.startsWith(`blob:`)?``:n,i=document.createElement(`dialog`);i.className=`speed-dial-editor env-shell-app-menu__chrome-editor`,i.innerHTML=`
        <form class="speed-dial-editor__form" autocomplete="off">
            <header class="modal-header">
                <h2 class="modal-title">Icon design</h2>
                <p class="modal-description">${String(e.title||``).replace(/[<>&]/g,``)}</p>
            </header>
            <div class="modal-fields">
                <div class="modal-field">
                    <label for="am-chrome-shape">Shape</label>
                    <select id="am-chrome-shape" name="shape">
                        ${Pe.map(e=>`<option value="${e.value}"${Me(t.shape,`circle`)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                    </select>
                </div>
                <div class="modal-field">
                    <label for="am-chrome-display">Icon display</label>
                    <select id="am-chrome-display" name="iconDisplay">
                        ${rt.map(e=>`<option value="${e.value}"${(Te(t.iconDisplay)||`colored`)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                    </select>
                </div>
                <div class="modal-field">
                    <label for="am-chrome-icon-scale">Icon scale (inside plate)</label>
                    <select id="am-chrome-icon-scale" name="iconScale">
                        ${$e.map(e=>`<option value="${e.value}"${Je(t.iconScale)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                    </select>
                </div>
                <div class="modal-field" data-field="glyph">
                    <label for="am-chrome-icon">Icon (Phosphor)</label>
                    <input id="am-chrome-icon" name="icon" type="text" value="${String(t.icon||``).replace(/"/g,`&quot;`)}" placeholder="device-mobile" />
                </div>
                <div class="modal-field" data-field="url">
                    <label for="am-chrome-url">Icon resource</label>
                    <div class="sd-icon-resource-row">
                        <input id="am-chrome-url" name="iconUrl" type="text" value="${r.replace(/"/g,`&quot;`)}" placeholder="URL / data: / android-icon:…" />
                        <button type="button" class="btn secondary sd-icon-resource-pick" data-action="pick-icon" title="Pick alternative icon" aria-label="Pick alternative icon">
                            <ui-icon icon="squares-four" icon-style="duotone" aria-hidden="true"></ui-icon>
                        </button>
                    </div>
                </div>
            </div>
            <div class="modal-actions" role="group" aria-label="Icon design actions">
                <button type="button" data-action="reset" class="btn secondary">Reset</button>
                <button type="button" data-action="cancel" class="btn secondary">Cancel</button>
                <button type="submit" class="btn save">Save</button>
            </div>
        </form>
    `;let a=i.querySelector(`form`),o=a?.querySelector(`.modal-actions`);o&&(o.style.setProperty(`display`,`grid`,`important`),o.style.setProperty(`grid-template-columns`,`1fr auto auto`,`important`),o.style.setProperty(`align-items`,`center`,`important`),o.style.setProperty(`gap`,`0.45rem`,`important`));let s=i.querySelector(`select[name="shape"]`),c=i.querySelector(`select[name="iconDisplay"]`),l=i.querySelector(`select[name="iconScale"]`),u=i.querySelector(`input[name="icon"]`),d=i.querySelector(`input[name="iconUrl"]`),f=i.querySelector(`[data-field="glyph"]`),p=i.querySelector(`[data-field="url"]`),m=String(e.packageName||``).trim()||(e.key.startsWith(`app:`)?e.key.slice(4):``),h=String(e.pageUrl||``).trim();p&&d&&Oa(p,d,{packageName:m,pageUrl:h});let g=()=>{let e=Te(c?.value)||`colored`;f&&(e===`glyph`?f.removeAttribute(`hidden`):f.setAttribute(`hidden`,``)),p&&(e===`glyph`?p.setAttribute(`hidden`,``):p.removeAttribute(`hidden`))};c?.addEventListener(`change`,g),g();let _=()=>{try{i.open&&i.close()}catch{}i.remove()};a?.addEventListener(`click`,t=>{let n=t.target?.closest?.(`[data-action]`)?.getAttribute(`data-action`);n===`cancel`&&(t.preventDefault(),_()),n===`reset`&&(t.preventDefault(),za(e.key),e.onSave({}),_())}),a?.addEventListener(`submit`,t=>{t.preventDefault();let n=String(d?.value||``).trim(),r={shape:Me(s?.value,`circle`),iconDisplay:Te(c?.value)||`colored`,iconScale:Je(l?.value),icon:String(u?.value||``).trim(),iconUrl:n.startsWith(`blob:`)?``:n};Ra(e.key,r),e.onSave(r),_()}),i.addEventListener(`cancel`,e=>{e.preventDefault(),_()}),document.body.append(i);try{i.showModal()}catch{i.setAttribute(`open`,``)}}var Va,Ha;function Ua(){return(Ua=e((()=>{Ee(),Be(),Ma(),Va=`cwsp-app-menu-tile-chrome-v1`,Ha=null})))()}var Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to,no,ro,io,ao,oo,so,co,lo,uo;function fo(){return(fo=e((()=>{Ua(),Ee(),fa(),Wa=`cwsp:app-menu-sort-change`,Ga=`cwsp-app-menu-sort`,Ka=[[`name`,`Name`],[`installed`,`Date installed`],[`updated`,`Date updated`],[`color`,`Color (including mask)`],[`category`,`Category`],[`package`,`Package`]],qa=new Set(Ka.map(([e])=>e)),Ja=new Map,Ya=(e,t=`name`)=>{let n=String(e||``).trim().toLowerCase();return n===`install`||n===`install-date`||n===`date-installed`?`installed`:n===`update`||n===`update-date`||n===`date-updated`||n===`recent`?`updated`:n===`hue`||n===`colour`?`color`:qa.has(n)?n:t},Xa=(e,t=`asc`)=>{let n=String(e||``).trim().toLowerCase();return n===`desc`||n===`descending`||n===`newest`||n===`z-a`?`desc`:n===`asc`||n===`ascending`||n===`oldest`||n===`a-z`?`asc`:t},Za=e=>e===`installed`||e===`updated`?`desc`:`asc`,Qa=()=>{try{let e=localStorage.getItem(Ga);if(e){let t=JSON.parse(e),n=Ya(t.sortBy);return{sortBy:n,sortDir:Xa(t.sortDir,Za(n))}}}catch{}return{sortBy:`name`,sortDir:`asc`}},$a=e=>{let t=Qa(),n=e.sortBy==null?t.sortBy:Ya(e.sortBy,t.sortBy),r={sortBy:n,sortDir:e.sortDir==null?t.sortDir:Xa(e.sortDir,Za(n))};try{localStorage.setItem(Ga,JSON.stringify(r))}catch{}try{window.dispatchEvent(new CustomEvent(Wa,{detail:r}))}catch{}return r},eo=(e,t)=>e.localeCompare(t,void 0,{numeric:!0,sensitivity:`base`})||e.localeCompare(t),to=(e,t)=>e===t?0:e<t?-1:1,no=e=>String(e.category||``).trim().toLowerCase()||(e.system?`system`:String(e.installer||``).trim().toLowerCase()||`other`),ro=e=>{let t=La(Fa(String(e.packageName||``)));return Fe({iconDisplay:t.iconDisplay,iconUrl:t.iconUrl,isLauncherApp:!0})||`colored`},io=e=>{let t=String(e||``).trim(),n=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(n){let e=n[1],t=e.length===3?e.split(``).map(e=>parseInt(e+e,16)):[parseInt(e.slice(0,2),16),parseInt(e.slice(2,4),16),parseInt(e.slice(4,6),16)];return{r:t[0],g:t[1],b:t[2]}}let r=/rgba?\(\s*([\d.]+)[,\s/]+([\d.]+)[,\s/]+([\d.]+)/i.exec(t);return r?{r:Number(r[1]),g:Number(r[2]),b:Number(r[3])}:null},ao=(e,t,n)=>{let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a);if(s<1e-4)return 0;let c=0;return c=o===r?(i-a)/s%6:o===i?(a-r)/s+2:(r-i)/s+4,c*=60,c<0&&(c+=360),c},oo=e=>{try{let t=getComputedStyle(e||document.documentElement),n=t.getPropertyValue(`--env-app-menu-ink`)||t.color,r=io(n);return r?ao(r.r,r.g,r.b):210}catch{return 210}},so=(e,t,n)=>new Promise(r=>{let i=new Image;i.decoding=`async`,i.onload=()=>{try{let e=document.createElement(`canvas`);e.width=32,e.height=32;let a=e.getContext(`2d`,{willReadFrequently:!0});if(!a){r(n);return}a.drawImage(i,0,0,32,32);let o=a.getImageData(0,0,32,32).data,s=0,c=0,l=0,u=0;for(let e=0;e<o.length;e+=4){let n=o[e+3]/255;if(n<.12)continue;let r=o[e],i=o[e+1],a=o[e+2],d=(.2126*r+.7152*i+.0722*a)/255,f=t===`masked-inverse`?1-d:d,p=t===`colored`?n:n*(.15+.85*f);s+=r*p,c+=i*p,l+=a*p,u+=p}if(u<.001){r(n);return}let d=ao(s/u,c/u,l/u);(t===`masked`||t===`masked-inverse`)&&(d=(d*.28+n*.72)%360),r(d)}catch{r(n)}},i.onerror=()=>r(n),i.src=e}),co=async(e,t)=>{let n=oo(t),r=[];for(let t of e){let e=String(t.packageName||t.iconCacheKey||``).trim();if(!e)continue;let i=ro(t),a=`${e}|${i}`;Ja.has(a)||r.push((async()=>{try{let r=await Gi(t.iconCacheKey||e,32),o=r?await so(r,i,n):n;Ja.set(a,o)}catch{Ja.set(a,n)}})())}for(let e=0;e<r.length;e+=12)await Promise.all(r.slice(e,e+12))},lo=e=>{let t=String(e.packageName||e.iconCacheKey||``).trim(),n=ro(e);return Ja.get(`${t}|${n}`)??0},uo=(e,t)=>{let n=t.sortDir===`desc`?-1:1;return[...e].sort((e,r)=>{let i=0;return i=t.sortBy===`installed`?to(Number(e.firstInstallTime||0),Number(r.firstInstallTime||0)):t.sortBy===`updated`?to(Number(e.lastUpdateTime||0),Number(r.lastUpdateTime||0)):t.sortBy===`color`?to(lo(e),lo(r)):t.sortBy===`category`?eo(no(e),no(r)):t.sortBy===`package`?eo(String(e.packageName||``),String(r.packageName||``)):eo(String(e.label||e.packageName||``),String(r.label||r.packageName||``)),i||=eo(String(e.label||``),String(r.label||``)),i||=eo(String(e.packageName||``),String(r.packageName||``)),i*n})}})))()}var po;function mo(){return(mo=e((()=>{po=`@layer components {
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
}`})))()}function ho(){return document.documentElement.dataset.cwspShellRole===`launcher`||globalThis.__RS_SHELL_ROLE__===`launcher`}function go(){return ho()||hr()}function _o(){return ho()?`launcher`:hr()?`bookmarks`:null}async function vo(){if(Po)return Po;try{return await fe(()=>import(`./launcher-bridge-DXWnWByJ.js`),[],import.meta.url)}catch{return null}}function yo(){if(!jo){jo=!0;try{document.adoptedStyleSheets=[...document.adoptedStyleSheets,Ao]}catch{}}}function bo(){return document.querySelector(`.env-shell-root`)||document.querySelector(`env-shell-container`)||document.querySelector(`.env-shell-chrome`)?.parentElement||document.body}function xo(e,t){let n=document.createElement(`div`);n.className=`env-shell-app-menu__drag-ghost`,n.setAttribute(`aria-hidden`,`true`);let r=e.cloneNode(!0);r.className=`env-shell-app-menu__drag-ghost-icon ui-ws-item-icon shaped`,r.setAttribute(`data-shape`,Me(e.getAttribute(`data-shape`),`circle`));let i=document.createElement(`span`);return i.className=`env-shell-app-menu__drag-ghost-label`,i.textContent=t,n.append(r,i),n}function So(e,t){let n=Me(t.chrome.shape,Fo);e.setAttribute(`data-shape`,n),e.classList.add(`ui-ws-item-icon`,`shaped`);let r=String(t.chrome.iconUrl||``).trim()||String(t.resourceUrl||``).trim(),i=Re(t.chrome.iconScale),a=Pi(r)?qi(r,i):``,o=String(a||(Pi(r)?``:r)||``).trim(),s=Te(t.chrome.iconDisplay)||Fe({iconDisplay:t.chrome.iconDisplay,iconUrl:o||r,isLauncherApp:!!t.launcher,isBookmarkFavicon:!!(o||r)&&!t.launcher});e.setAttribute(`data-icon-display`,s),Le(e,nt(s,t.chrome.iconScale)),e.replaceChildren();let c=()=>{We(e),Ke(e)};if(s===`glyph`){let n=String(t.chrome.icon||t.fallbackGlyph||`device-mobile`).trim()||`device-mobile`,r=document.createElement(`ui-icon`);r.setAttribute(`icon`,n),r.setAttribute(`icon-style`,`duotone`),r.setAttribute(`aria-hidden`,`true`),e.append(r),c();return}if(s===`colored`){let n=document.createElement(`img`);n.className=t.launcher?`ui-ws-item-icon-img`:`ui-ws-item-icon-img env-shell-app-menu__tile-favicon`,n.alt=``,n.decoding=`async`,n.draggable=!1,n.referrerPolicy=`no-referrer`,!t.launcher&&(ur(o)||ur(r))?n.toggleAttribute(`data-bookmark-favicon`,!0):t.launcher&&n.toggleAttribute(`data-launcher-icon`,!0),o?n.src=o:n.toggleAttribute(`data-icon-pending`,!0),e.append(n),c(),Pi(r)&&Ki(r,i).then(e=>{e&&n.isConnected&&(n.src=e,n.removeAttribute(`data-icon-pending`),c())});return}let l=we({display:s,glyph:String(t.chrome.icon||t.fallbackGlyph||`device-mobile`),resourceUrl:o||void 0,launcher:t.launcher,className:`ui-ws-item-icon-native`});e.append(l),c(),t.launcher&&o&&s!==`glyph`&&(Qi(l,o,s),c()),Pi(r)&&Ki(r,i).then(e=>{e&&l.isConnected&&(Qi(l,e,s),c())})}function Co(e,t,n,r){let i=()=>Qe(t),a=typeof window<`u`&&(window.matchMedia?.(`(pointer: coarse)`)?.matches||`ontouchstart`in window);e.draggable=!a,a||(e.addEventListener(`dragstart`,e=>{let t=i();if(e.dataTransfer?.setData(`text/plain`,t),e.dataTransfer?.setData(`application/json`,t),e.dataTransfer){e.dataTransfer.effectAllowed=`copy`;try{e.dataTransfer.setDragImage(n,24,24)}catch{}}document.documentElement.toggleAttribute(`data-app-menu-dragging`,!0)}),e.addEventListener(`dragend`,()=>{document.documentElement.toggleAttribute(`data-app-menu-dragging`,!1)}));let o,s=null,c=0,l=0,u=!1,d=!1,f=!1,p=null,m=()=>{o&&=(clearTimeout(o),void 0)},h=()=>{if(m(),u=!1,d&&(d=!1,e.classList.remove(`env-shell-app-menu__tile--dragging`),document.documentElement.toggleAttribute(`data-app-menu-dragging`,!1),p?.remove(),p=null,s!=null)){try{e.releasePointerCapture(s)}catch{}s=null}},g=(r,i,a)=>{if(!d){u=!1,d=!0,f=!0,e.classList.add(`env-shell-app-menu__tile--dragging`),document.documentElement.toggleAttribute(`data-app-menu-dragging`,!0),p=xo(n,t.label),document.body.appendChild(p),p.style.transform=`translate(${r}px, ${i}px) translate(-50%, -50%)`;try{e.setPointerCapture(a)}catch{}}},_=(e,t)=>{p&&(p.style.transform=`translate(${e}px, ${t}px) translate(-50%, -50%)`)},v=(e,n)=>{if(!Ve(e,n))return;let i=tt(e,n);Ie(t,i??void 0)&&(qn(`Pinned ${t.label} to desktop`),r.onPinned?.())},y=t=>{if(d){if(d=!1,u=!1,e.classList.remove(`env-shell-app-menu__tile--dragging`),document.documentElement.toggleAttribute(`data-app-menu-dragging`,!1),p?.remove(),p=null,s!=null){try{e.releasePointerCapture(s)}catch{}s=null}v(t.clientX,t.clientY)}};e.addEventListener(`pointerdown`,e=>{e.button===0&&(m(),s=e.pointerId,c=e.clientX,l=e.clientY,f=!1,d=!1,u=!1,o=setTimeout(()=>{o=void 0,u=!0,f=!0},Mo))},{passive:!0}),e.addEventListener(`pointermove`,e=>{if(o&&!d&&!u){let t=e.clientX-c,n=e.clientY-l;Math.hypot(t,n)>No&&m()}else if(u&&!d){let t=e.clientX-c,n=e.clientY-l;Math.hypot(t,n)>No&&g(e.clientX,e.clientY,e.pointerId)}else d&&(_(e.clientX,e.clientY),e.preventDefault())},{passive:!1}),e.addEventListener(`pointerup`,e=>{m(),u=!1,d&&y(e)}),e.addEventListener(`pointercancel`,e=>{m(),u=!1,d&&y(e)}),e.addEventListener(`contextmenu`,()=>{h()},!0),e.addEventListener(`click`,e=>{f&&=(e.preventDefault(),e.stopPropagation(),!1)},!0)}async function wo(e,t){let n=rr(t.packageName),r=n.componentName||t.componentName;await e.launcherLaunch(t.packageName,r,$n(n)?void 0:n)||Jn(`Unable to open “${t.label}”`)}function To(e,t,n,r,i){let a=document.createElement(`button`);a.type=`button`,a.className=`env-shell-app-menu__tile`,a.setAttribute(`data-package`,e.packageName),a.title=`${e.label} — right-click: info / uninstall / launch; hold and drag`;let o=Fa(e.packageName),s=document.createElement(`span`);s.className=`env-shell-app-menu__tile-icon ui-ws-item-icon shaped`;let c=document.createElement(`span`);c.className=`env-shell-app-menu__tile-label`,c.textContent=e.label,a.append(s,c);let l=e.iconCacheKey||e.packageName,u=(e=``)=>{So(s,{chrome:La(o),fallbackGlyph:`device-mobile`,resourceUrl:e,launcher:!0})},d=Re(La(o).iconScale);return u(Hi(l,d)),Gi(l,d).then(e=>{n===r()&&e&&u(e)}).catch(()=>{}),Co(a,e,s,i),a.addEventListener(`contextmenu`,n=>{n.preventDefault(),n.stopPropagation(),ji({x:n.clientX,y:n.clientY,compact:!0,items:[{id:`place-desktop`,label:`Place on desktop`,icon:`desktop`,action:()=>{Ie(e)&&(qn(`Placed “${e.label}” on desktop`),i.onPinned?.())}},{id:`icon-design`,label:`Icon design…`,icon:`palette`,action:()=>{Ba({title:e.label,key:o,packageName:e.packageName,defaults:{shape:Fo,iconDisplay:`colored`},onSave:e=>{let t={...La(o),...e},n=Re(t.iconScale),r=(e=``)=>{So(s,{chrome:t,fallbackGlyph:`device-mobile`,resourceUrl:e,launcher:!0})};r(Hi(l,n)||(Pi(String(t.iconUrl||``))?``:String(t.iconUrl||``).trim())),Pi(String(t.iconUrl||``))?Ki(t.iconUrl,n).then(e=>{e&&r(e)}):Gi(l,n).then(e=>{e&&r(e)})}})}},{id:`launch`,label:`Open`,icon:`arrow-square-out`,action:async()=>{try{await wo(t,e)}catch{}}},{id:`app-info`,label:`App info`,icon:`info`,action:async()=>{let n=null;try{n=await t.launcherAppInfo?.(e.packageName)||null}catch{n=null}Ur({title:e.label,fallback:{packageName:e.packageName,componentName:e.componentName,label:e.label},info:n,onOpenSystem:t.launcherOpenAppInfo?()=>t.launcherOpenAppInfo(e.packageName):void 0})}},...t.launcherOpenAppInfo?[{id:`android-settings`,label:`Android settings`,icon:`gear`,action:async()=>{try{await t.launcherOpenAppInfo(e.packageName)||Jn(`Cannot open Android settings for “${e.label}”`)}catch{Jn(`Cannot open Android settings for “${e.label}”`)}}}]:[],{id:`edit-launch`,label:`Edit launch…`,icon:`sliders`,action:()=>{Wr({title:e.label,packageName:e.packageName,defaultComponent:e.componentName})}},...t.launcherUninstall?[{id:`uninstall`,label:`Uninstall`,icon:`trash`,danger:!0,action:async()=>{if(Gr(e.label,`Uninstall`))try{if(!await t.launcherUninstall(e.packageName)){Jn(`Cannot uninstall “${e.label}”`);return}qn(`Uninstall started for “${e.label}”`),Kr(()=>i.onAppsChanged?.())}catch{Jn(`Cannot uninstall “${e.label}”`)}}}]:[]]})}),a.addEventListener(`click`,async n=>{n.preventDefault(),n.stopPropagation();try{await wo(t,e)}catch{}}),a}function Eo(e,t,n,r,i){if(t.folder||!String(t.url||``).trim())return;let a,o=!1,s=!1,c=0,l=0,u=-1,d=null,f=()=>{a!=null&&(clearTimeout(a),a=void 0)},p=()=>{if(f(),o=!1,s){s=!1,e.classList.remove(`env-shell-app-menu__tile--dragging`),document.documentElement.toggleAttribute(`data-app-menu-dragging`,!1),d?.remove(),d=null;try{e.releasePointerCapture?.(u)}catch{}}},m=(r,i)=>{if(!s){o=!1,s=!0,e.classList.add(`env-shell-app-menu__tile--dragging`),document.documentElement.toggleAttribute(`data-app-menu-dragging`,!0),d=xo(n,t.title),document.body.appendChild(d),d.style.transform=`translate(${r}px, ${i}px) translate(-50%, -50%)`;try{e.setPointerCapture?.(u)}catch{}}},h=(n,a)=>{if(f(),o=!1,s){s=!1,e.classList.remove(`env-shell-app-menu__tile--dragging`),document.documentElement.toggleAttribute(`data-app-menu-dragging`,!1),d?.remove(),d=null;try{e.releasePointerCapture?.(u)}catch{}if(Ve(n,a)){let e=tt(n,a)??void 0,o=String(r.current||``).trim()||Tr(t,mr());Er(t,e,mr(),o)&&(qn(`Placed “${t.title}” on desktop`),i.onPinned?.())}}};e.addEventListener(`pointerdown`,e=>{(e.button==null||e.button===0)&&(c=e.clientX,l=e.clientY,u=e.pointerId,s=!1,o=!1,f(),a=setTimeout(()=>{a=void 0,o=!0},Mo))}),e.addEventListener(`pointermove`,e=>{if(!s&&!o){if(a==null)return;let t=e.clientX-c,n=e.clientY-l;t*t+n*n>100&&f()}else if(o&&!s){let t=e.clientX-c,n=e.clientY-l;t*t+n*n>100&&m(e.clientX,e.clientY)}else d&&(d.style.transform=`translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`,e.preventDefault())},{passive:!1}),e.addEventListener(`pointerup`,e=>h(e.clientX,e.clientY)),e.addEventListener(`pointercancel`,e=>h(e.clientX,e.clientY)),e.addEventListener(`contextmenu`,()=>p(),!0)}function Do(e,t,n,r,i){e.addEventListener(`contextmenu`,a=>{if(a.preventDefault(),a.stopPropagation(),t.folder){ji({x:a.clientX,y:a.clientY,compact:!0,items:[{id:`open-folder`,label:`Open folder`,icon:`folder-open`,action:()=>{e.click()}},{id:`bm-info`,label:`Info`,icon:`info`,action:()=>{qr(t)}},...n.update?[{id:`bm-edit`,label:`Rename folder…`,icon:`pencil`,action:()=>{Yr({entry:t,api:n,onSaved:()=>i.onAppsChanged?.()})}}]:[],...n.remove?[{id:`bm-delete`,label:`Delete folder`,icon:`trash`,danger:!0,action:async()=>{if(Gr(t.title,`Delete`))try{if(!await n.remove(t)){Jn(`Could not delete “${t.title}”`);return}qn(`Deleted “${t.title}”`),Cr(t.id),i.onAppsChanged?.()}catch{Jn(`Could not delete “${t.title}”`)}}}]:[]]});return}let o=yr(t.id);ji({x:a.clientX,y:a.clientY,compact:!0,items:[{id:`place-desktop`,label:`Place on desktop`,icon:`desktop`,action:()=>{Er(t,void 0,n,String(r.current||``).trim()||Tr(t,n))&&(qn(`Placed “${t.title}” on desktop`),i.onPinned?.())}},{id:`icon-design`,label:`Icon design…`,icon:`palette`,action:()=>{let i=Ia(t.id);Ba({title:t.title,key:i,pageUrl:String(t.url||``).trim(),defaults:{shape:Fo,iconDisplay:`colored`},onSave:a=>{let o=e.querySelector(`.env-shell-app-menu__tile-icon`);if(!o)return;let s={...La(i),...a},c=String(s.iconUrl||``).trim()||String(r.current||``).trim()||Tr(t,n);So(o,{chrome:s,fallbackGlyph:t.folder?`folder`:`link`,resourceUrl:c}),c&&(r.current=c)}})}},o?{id:`unpin-start`,label:`Unpin from Start`,icon:`push-pin-slash`,action:()=>{xr(t.id)&&(qn(`Unpinned “${t.title}”`),i.onStartPinsChanged?.())}}:{id:`pin-start`,label:`Pin to Start`,icon:`push-pin`,action:()=>{br(t)&&(qn(`Pinned “${t.title}” to Start`),i.onStartPinsChanged?.())}},{id:`open`,label:`Open`,icon:`arrow-square-out`,action:async()=>{_r(t);try{await n.open(t)}catch{}}},{id:`bm-info`,label:`Info`,icon:`info`,action:()=>{qr(t)}},...n.update&&!t.folder?[{id:`bm-edit`,label:`Edit bookmark…`,icon:`pencil`,action:()=>{Yr({entry:t,api:n,onSaved:()=>i.onAppsChanged?.()})}}]:[],...n.remove?[{id:`bm-delete`,label:t.folder?`Delete folder`:`Delete`,icon:`trash`,danger:!0,action:async()=>{if(Gr(t.title,`Delete`))try{if(!await n.remove(t)){Jn(`Could not delete “${t.title}”`);return}qn(`Deleted “${t.title}”`),Cr(t.id),i.onAppsChanged?.()}catch{Jn(`Could not delete “${t.title}”`)}}}]:[]]})})}function Oo(e,t,n,r){let i=document.createElement(`button`);i.type=`button`,i.className=`env-shell-app-menu__tile`,i.setAttribute(`data-bookmark-id`,e.id),e.folder&&i.setAttribute(`data-folder`,``),i.title=e.folder?`${e.title} — open folder`:`${e.title} — right-click: info / edit / delete; hold to drag`;let a=Ia(e.id),o=document.createElement(`span`);o.className=`env-shell-app-menu__tile-icon ui-ws-item-icon shaped`,o.setAttribute(`data-shape`,Fo);let s=document.createElement(`span`);s.className=`env-shell-app-menu__tile-label`,s.textContent=e.title,i.append(o,s);let c={current:``},l=t=>{let n=La(a);n.shape||n.iconDisplay||n.icon||n.iconUrl?So(o,{chrome:n,fallbackGlyph:e.folder?`folder`:`link`,resourceUrl:String(n.iconUrl||t||``).trim()}):o.setAttribute(`data-shape`,Fo)};return kr(o,e,t).then(e=>{c.current=e,l(e)}),Eo(i,e,o,c,n),Do(i,e,t,c,n),i.addEventListener(`click`,async n=>{if(n.preventDefault(),n.stopPropagation(),!document.documentElement.hasAttribute(`data-app-menu-dragging`)){if(e.folder)r(e.id,e.title);else{_r(e);try{await t.open(e)}catch{}}}}),i}function ko(){yo();let e=_o(),t=document.createElement(`div`);t.className=`env-shell-app-menu`,t.hidden=!0,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`false`),t.setAttribute(`aria-label`,e===`bookmarks`?`Bookmarks`:`Apps`),e&&t.setAttribute(`data-menu-mode`,e);let n=()=>{try{let e=document.documentElement,n=(e.getAttribute(`data-theme`)||``).toLowerCase(),r=(e.style.colorScheme||``).trim().toLowerCase(),i=n===`light`||n===`dark`?n:r===`light`||r===`dark`?r:``;if(i===`light`||i===`dark`){t.dataset.theme=i,t.style.colorScheme=i;return}delete t.dataset.theme,t.style.colorScheme=`inherit`}catch{}};n();let r=()=>n();document.addEventListener(`u2-theme-change`,r);let i=new MutationObserver(r);try{i.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`,`data-scheme`,`style`]})}catch{}let a=document.createElement(`div`);a.className=`env-shell-app-menu__panel`,e===`bookmarks`&&a.setAttribute(`data-layout`,`start-split`);let o=document.createElement(`div`);o.className=`env-shell-app-menu__backdrop`;let s=document.createElement(`div`);s.className=`env-shell-app-menu__shadow`;let c=document.createElement(`div`);c.className=`env-shell-app-menu__frame`;let l=document.createElement(`div`);l.className=`env-shell-app-menu__banner`,l.hidden=!0;let u=document.createElement(`p`);u.className=`env-shell-app-menu__banner-text`,u.textContent=`Set CWSP Launcher as Home`;let d=document.createElement(`button`);d.type=`button`,d.className=`env-shell-app-menu__banner-action btn`,d.textContent=`Set as default`,l.append(u,d);let f=document.createElement(`input`);f.type=`search`,f.className=`env-shell-app-menu__search`,f.placeholder=e===`bookmarks`?`Search bookmarks`:`Search apps`,f.autocomplete=`off`,f.inputMode=`search`,f.setAttribute(`aria-label`,e===`bookmarks`?`Search bookmarks`:`Search apps`);let p=document.createElement(`div`);p.className=`env-shell-app-menu__tools`;let m=document.createElement(`select`);m.className=`env-shell-app-menu__sort`,m.setAttribute(`aria-label`,`Sort apps`);for(let[e,t]of Ka){let n=document.createElement(`option`);n.value=e,n.textContent=t,m.appendChild(n)}let h=document.createElement(`select`);h.className=`env-shell-app-menu__sort-dir`,h.setAttribute(`aria-label`,`Sort order`);for(let[e,t]of[[`asc`,`A–Z / oldest`],[`desc`,`Z–A / newest`]]){let n=document.createElement(`option`);n.value=e,n.textContent=t,h.appendChild(n)}let g=()=>{let e=Qa();m.value=e.sortBy,h.value=e.sortDir};g(),p.append(f,m,h);let _=document.createElement(`div`);_.className=`env-shell-app-menu__start-body`,_.hidden=e!==`bookmarks`;let v=document.createElement(`div`);v.className=`env-shell-app-menu__start-left`,v.setAttribute(`aria-label`,`Pinned and recent bookmarks`);let y=document.createElement(`div`);y.className=`env-shell-app-menu__start-heading`,y.textContent=`Pinned`;let b=document.createElement(`div`);b.className=`env-shell-app-menu__start-recent env-shell-app-menu__start-pinned`;let x=document.createElement(`div`);x.className=`env-shell-app-menu__start-heading`,x.textContent=`Recent`;let S=document.createElement(`div`);S.className=`env-shell-app-menu__start-recent`,v.append(y,b,x,S);let C=document.createElement(`div`);C.className=`env-shell-app-menu__start-right`;let w=document.createElement(`div`);w.className=`env-shell-app-menu__crumb`;let T=document.createElement(`div`);T.className=`env-shell-app-menu__crumb-nav`;let E=document.createElement(`div`);E.className=`env-shell-app-menu__crumb-actions`,w.append(T,E);let D=document.createElement(`div`);D.className=`env-shell-app-menu__grid`,D.setAttribute(`data-part`,`grid`),D.setAttribute(`aria-label`,e===`bookmarks`?`Bookmarks`:`Installed apps`),C.append(w,D),_.append(v,C),e===`bookmarks`?a.append(l,p,_):a.append(l,p,D),c.append(s),c.append(o),c.append(a),t.appendChild(c),bo().appendChild(t);let O=!1,k=0,ee=``,te,ne=[],re=()=>{go()?(t.hidden=!O,t.toggleAttribute(`data-open`,O)):(t.hidden=!0,t.toggleAttribute(`data-open`,!1))},A=()=>{O&&(O=!1,t.toggleAttribute(`data-page`,!1),re(),t.dispatchEvent(new CustomEvent(`env-app-menu-close`,{bubbles:!0})))};t.addEventListener(`env-app-menu-request-close`,e=>{e.stopPropagation(),A()});let ie=()=>{go()&&(n(),O=!0,re(),j(),t.dispatchEvent(new CustomEvent(`env-app-menu-open`,{bubbles:!0})))},ae=()=>{t.toggleAttribute(`data-page`,!0),ie()},oe=()=>{O?A():ie()},se={onPinned:()=>{A()},onStartPinsChanged:()=>{j()},onAppsChanged:()=>{j()}},ce=e=>{let t=mr();if(!t?.create){Jn(`Cannot create bookmark here`);return}let n=ne.length?ne[ne.length-1]:null,r=n?.id||`0`,i=n?.title||`Bookmarks`;(async()=>{let n=await Jr({heading:e===`folder`?`New folder`:`New bookmark`,description:`Add to “${i}” (Chrome bookmarks)`,showUrl:e===`url`,initialTitle:e===`folder`?`New folder`:``,initialUrl:e===`url`?`https://`:``,submitLabel:`Create`});if(!n)return;let a=await t.create(r,{title:n.title,url:e===`url`?n.url:void 0});a?(qn(e===`folder`?`Created folder “${a.title}”`:`Created “${a.title}”`),j()):Jn(e===`folder`?`Could not create folder`:`Could not create bookmark`)})()},le=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`env-shell-app-menu__crumb-action`,n.textContent=e,n.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),t()}),n};E.append(le(`New bookmark`,()=>ce(`url`)),le(`New folder`,()=>ce(`folder`))),D.addEventListener(`contextmenu`,e=>{e.target?.closest?.(`[data-bookmark-id]`)||_o()===`bookmarks`&&mr()?.create&&(e.preventDefault(),e.stopPropagation(),ji({x:e.clientX,y:e.clientY,compact:!0,items:[{id:`new-bookmark`,label:`New bookmark…`,icon:`bookmark-simple`,action:()=>ce(`url`)},{id:`new-folder`,label:`New folder…`,icon:`folder-plus`,action:()=>ce(`folder`)}]}))});let ue=()=>{if(T.replaceChildren(),E.hidden=e!==`bookmarks`||!mr()?.create,e!==`bookmarks`)return;let t=document.createElement(`button`);t.type=`button`,t.className=`env-shell-app-menu__crumb-item`,t.textContent=`Bookmarks`,t.addEventListener(`click`,()=>{ne=[],j()}),T.appendChild(t),ne.forEach((e,t)=>{let n=document.createElement(`span`);n.className=`env-shell-app-menu__crumb-sep`,n.textContent=`›`;let r=document.createElement(`button`);r.type=`button`,r.className=`env-shell-app-menu__crumb-item`,r.textContent=e.title,r.addEventListener(`click`,()=>{ne=ne.slice(0,t+1),j()}),T.append(n,r)})},de=async(e,t)=>{let n=[];try{n=await e.launcherList(ee||void 0)}catch{n=[]}if(t!==k)return;D.replaceChildren();let r=Qa();if(r.sortBy===`color`&&(await co(n,D),t!==k))return;if(n=uo(n,r),n.length===0){let e=document.createElement(`p`);e.className=`env-shell-app-menu__empty`,e.textContent=ee?`No matching apps`:`No apps found`,D.appendChild(e);return}let i=document.createDocumentFragment();for(let r of n)i.appendChild(To(r,e,t,()=>k,se));D.appendChild(i)},fe=(e,t)=>{ne.push({id:e,title:t}),ee=``,f.value=``,j()},pe=async(e,t)=>{ue();let n=(t,n,r)=>{if(t.replaceChildren(),n.length===0){let e=document.createElement(`p`);e.className=`env-shell-app-menu__empty env-shell-app-menu__empty--compact`,e.textContent=r,t.appendChild(e)}else for(let r of n)t.appendChild(Oo(r,e,se,fe))};n(b,vr(),`No pinned bookmarks`),n(S,gr(),`No recent bookmarks`);let r=[];try{if(ee)r=await e.search(ee);else{let t=ne.length?ne[ne.length-1].id:void 0;r=await e.listChildren(t)}}catch{r=[]}if(t!==k)return;if(D.replaceChildren(),r.length===0){let e=document.createElement(`p`);e.className=`env-shell-app-menu__empty`,e.textContent=ee?`No matching bookmarks`:`This folder is empty`,D.appendChild(e);return}let i=document.createDocumentFragment(),a=Qa().sortDir===`desc`?-1:1,o=r.filter(e=>e.folder),s=r.filter(e=>!e.folder),c=(e,t)=>String(e.title||``).localeCompare(String(t.title||``),void 0,{numeric:!0,sensitivity:`base`})*a;for(let t of[...o.sort(c),...s.sort(c)])i.appendChild(Oo(t,e,se,fe));D.appendChild(i)},j=async()=>{let e=++k;l.hidden=!0,p.hidden=!1,f.hidden=!1;let n=_o();if(!n){re();return}if(t.setAttribute(`data-menu-mode`,n),n===`bookmarks`){a.setAttribute(`data-layout`,`start-split`),_.hidden=!1,a.contains(_)||(a.append(l,p,_),D.parentElement!==C&&C.append(w,D));let t=mr();if(!t){l.hidden=!1,u.textContent=`Bookmarks API unavailable in this context`,d.hidden=!0,f.hidden=!0,p.hidden=!0,_.hidden=!0;return}d.hidden=!0,await pe(t,e);return}a.removeAttribute(`data-layout`),_.hidden=!0,D.parentElement!==a&&a.append(D);let r=await vo();if(e!==k)return;if(!r?.launcherList||!r?.launcherLaunch||!r?.launcherIcon){l.hidden=!1,u.textContent=`Launcher bridge unavailable — rebuild the Capacitor APK`,d.hidden=!0,f.hidden=!0,p.hidden=!0,D.hidden=!0;return}let i=!1;try{i=await r.launcherIsDefault()}catch{i=!1}e===k&&(i?l.hidden=!0:(l.hidden=!1,u.textContent=`Set CWSP Launcher as Home for full launcher integration`,d.hidden=!1),f.hidden=!1,p.hidden=!1,D.hidden=!1,await de(r,e))};m.addEventListener(`change`,()=>{let e=m.value;$a({sortBy:e,sortDir:Za(e)}),g()}),h.addEventListener(`change`,()=>{$a({sortDir:h.value===`desc`?`desc`:`asc`})});let me=()=>{g(),O&&j()};window.addEventListener(Wa,me),f.addEventListener(`input`,()=>{ee=f.value.trim(),te&&clearTimeout(te),te=setTimeout(()=>{j()},180)}),d.addEventListener(`click`,async e=>{e.preventDefault(),e.stopPropagation();let t=await vo();if(t){try{await t.launcherRequestDefault()}catch{}j()}});let he=e=>{if(!O||document.documentElement.hasAttribute(`data-app-menu-dragging`))return;let n=typeof e.composedPath==`function`?e.composedPath():[];for(let e of n)if(e===t||e===a||e instanceof Element&&t.contains(e)||e instanceof Element&&e.closest?.(`.cw-context-menu-layer`)||e instanceof Element&&e.closest?.(`.env-shell-app-menu__chrome-editor`)||e instanceof Element&&e.closest?.(`dialog.speed-dial-editor`))return;A()};document.addEventListener(`pointerdown`,he,{capture:!0});let ge=null,_e=e=>e instanceof Element&&!!e.closest(`.env-shell-app-menu__tile, .env-shell-app-menu__search, .env-shell-app-menu__sort, .env-shell-app-menu__sort-dir, .env-shell-app-menu__tools, .env-shell-app-menu__banner, .env-shell-app-menu__pin-menu, .env-shell-app-menu__crumb-item, .env-shell-app-menu__start-heading, .env-shell-app-menu__chrome-editor, .env-shell-app-menu__drag-ghost, .cw-context-menu-layer, dialog.speed-dial-editor`),ve=e=>{O&&(e.button==null||e.button===0)&&(ge=document.documentElement.hasAttribute(`data-app-menu-dragging`)||_e(e.target)?null:{id:e.pointerId,x:e.clientX,y:e.clientY})},ye=e=>{if(!ge||ge.id!==e.pointerId)return;let t=e.clientX-ge.x,n=e.clientY-ge.y;ge=null,O&&(document.documentElement.hasAttribute(`data-app-menu-dragging`)||_e(e.target)||Math.hypot(t,n)>14||A())},be=e=>{ge?.id===e.pointerId&&(ge=null)};return t.addEventListener(`pointerdown`,ve),t.addEventListener(`pointerup`,ye),t.addEventListener(`pointercancel`,be),re(),{element:t,toggle:oe,open:ie,openPage:ae,close:A,isOpen:()=>O,refresh:j,dispose:()=>{te&&clearTimeout(te),document.documentElement.toggleAttribute(`data-app-menu-dragging`,!1),document.removeEventListener(`pointerdown`,he,{capture:!0}),t.removeEventListener(`pointerdown`,ve),t.removeEventListener(`pointerup`,ye),t.removeEventListener(`pointercancel`,be),document.removeEventListener(`u2-theme-change`,r),window.removeEventListener(Wa,me);try{i.disconnect()}catch{}t.remove()}}}var Ao,jo,Mo,No,Po,Fo;function Io(){return(Io=e((()=>{f(),he(),Be(),Yn(),cr(),ni(),fa(),Mi(),Ee(),Ua(),Hr(),fo(),mo(),de(),Ao=g(po),jo=!1,Mo=420,No=10,Po=null,Fo=`circle`})))()}var Lo,Ro,zo,Bo,Vo;function Ho(){return(Ho=e((()=>{Be(),Lo=null,Ro=e=>{let t=et(e.id);return Math.max(0,Number(t?.androidWidgetId)||0)},zo=(e,t)=>{let n=t.getBoundingClientRect();return{widgetId:e,x:n.left,y:n.top,w:Math.max(8,n.width),h:Math.max(8,n.height),dpr:Number(window.devicePixelRatio)||1}},Bo=e=>{if(!Lo)return;let t=e||document.getElementById(`home`);t&&t.querySelectorAll(`[data-speed-dial-item][data-widget="android"][data-layer="icons"]`).forEach(e=>{let t=(it||[]).find(t=>t?.id===e.dataset.id);if(!t)return;let n=Ro(t);if(!n)return;let r=zo(n,e);Lo.widgetAttach(r)})},Vo=()=>{Lo?.widgetHideAll?.()}})))()}var Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss;function cs(){return(cs=e((()=>{Ge(),Be(),Ho(),Uo=`/user/workspaces/`,Wo=`cwsp:workspace-page`,Go=`cw::workspace::pages`,Ko=e=>`${Uo}${e}/`,qo=()=>[`side-a`,`side-b`,`side-c`].map(e=>({id:e,label:`Side ${e.slice(-1).toUpperCase()}`,path:Ko(e)})),Jo=()=>({activeId:`side-a`,pages:qo(),snapshots:{}}),Yo=()=>{try{let e=localStorage.getItem(Go);if(!e)return Jo();let t=JSON.parse(e);return!t||!Array.isArray(t.pages)||!t.pages.length?Jo():{activeId:String(t.activeId||t.pages[0].id),pages:t.pages.map(e=>({id:String(e.id||``).trim(),label:String(e.label||e.id),path:String(e.path||Ko(e.id))})).filter(e=>e.id),snapshots:t.snapshots&&typeof t.snapshots==`object`?t.snapshots:{}}}catch{return Jo()}},Xo=e=>({items:(e?.items||[]).map(e=>{let t=String(e.meta?.iconUrl||``);if(!/^(data:|blob:)/i.test(t))return e;let n={...e.meta||{}};return/^data:/i.test(t)&&e.id?n.iconUrl=He(String(e.id),t):delete n.iconUrl,{...e,meta:n}})}),Zo=e=>{try{localStorage.setItem(Go,JSON.stringify(e))}catch(e){console.warn(`[workspace-pages] catalog persist failed`,e)}},Qo=e=>{try{window.dispatchEvent(new CustomEvent(Wo,{detail:{id:e,pages:$o()}}))}catch{}},$o=()=>Yo().pages,es=()=>Yo().activeId||`side-a`,ts=()=>{let e=Yo();e.pages.some(t=>t.id===e.activeId)&&(e.snapshots[e.activeId]=Xo(ze()),Zo(e))};try{let e=globalThis;e.__CWSP_WORKSPACE_SNAPSHOT_SYNC_BOUND__||(e.__CWSP_WORKSPACE_SNAPSHOT_SYNC_BOUND__=!0,window.addEventListener(Ye,ts))}catch{}ns=async e=>{try{let t=Ae(`/user/`);if(!t?.mkdir||!t.writable)return;if(await t.mkdir(`/user/`,`workspaces`).catch(()=>void 0),await t.mkdir(Uo,e.id).catch(()=>void 0),t.writeFile){let n=new File([JSON.stringify({id:e.id,label:e.label,path:e.path},null,2)],`workspace.json`,{type:`application/json`});await t.writeFile(e.path,n).catch(()=>void 0)}}catch(t){console.warn(`[workspace-pages] explorer dir failed`,e.id,t)}},rs=()=>{try{return matchMedia(`(prefers-reduced-motion: reduce)`).matches}catch{return!1}},is=()=>{let e=document.querySelector(`.speed-dial-root`)||document.getElementById(`home`);if(!e)return[];let t=[...e.querySelectorAll(`.speed-dial-grid`)];return t.length?t:[e]},as=e=>{let t=e||(typeof document<`u`?document:null);t?.querySelectorAll&&(t.querySelectorAll(`.speed-dial-grid--turn-ghost`).forEach(e=>e.remove()),t.querySelectorAll(`[data-ws-turning]`).forEach(e=>{delete e.dataset.wsTurning,e.querySelectorAll(`.speed-dial-grid`).forEach(e=>{e.style.opacity=``})}))},os=e=>{let t=is(),n=t[0]?.closest(`.speed-dial-root`)||t[0]||null;if(as(n),!t.length||rs()||typeof t[0].animate!=`function`)return()=>void 0;let r=e<0?-1:1,i=`${-88*r}deg`,a=`${88*r}deg`,o=`${-18*r}%`,s=`${18*r}%`,c=n||t[0];c.dataset.wsTurning=r>0?`next`:`prev`;let l=[];for(let e of t){let t=e.cloneNode(!0);t.classList.add(`speed-dial-grid--turn-ghost`),t.dataset.wsGhost=`1`,t.setAttribute(`aria-hidden`,`true`);try{e.parentElement?.moveBefore(t,e.nextSibling)}catch{e.parentElement?.insertBefore(t,e.nextSibling)}e.style.opacity=`0`,l.push(t),t.animate([{transform:`translateX(0) rotateY(0deg)`,opacity:1},{transform:`translateX(${o}) rotateY(${i})`,opacity:0}],{duration:180,easing:`cubic-bezier(.4, 0, .2, 1)`,fill:`forwards`})}let u=()=>{for(let e of t)e.style.opacity=``;for(let e of l)e.remove();delete c.dataset.wsTurning};return()=>{let e=t.map(e=>e.animate([{transform:`translateX(${s}) rotateY(${a})`,opacity:.2},{transform:`translateX(0) rotateY(0deg)`,opacity:1}],{duration:220,easing:`cubic-bezier(.22, 1, .36, 1)`,fill:`none`})),n=Promise.all(e.map(e=>e.finished.catch(()=>void 0))),r=new Promise(e=>{setTimeout(e,500)});Promise.race([n,r]).then(u)}},ss=e=>{let t=Yo(),n=t.pages.find(t=>t.id===e);if(!n)return!1;let r=t.activeId||t.pages[0].id;if(r===n.id)return!0;let i=Math.max(0,t.pages.findIndex(e=>e.id===r)),a=Math.max(0,t.pages.findIndex(e=>e.id===n.id))-i;Math.abs(a)>t.pages.length/2&&(a+=a>0?-t.pages.length:t.pages.length),t.snapshots[r]=Xo(ze()),t.activeId=n.id,Zo(t),Vo();let o=os(a);return Xe(t.snapshots[n.id]||{items:[]}),requestAnimationFrame(()=>{o(),requestAnimationFrame(()=>Bo())}),ns(n),Qo(n.id),!0}})))()}var ls,us,ds,fs,ps,ms,hs,gs,_s;function vs(){return(vs=e((()=>{ls=`cwsp:explorer-sort-change`,us=`cwsp-explorer-sort`,ds=[[`name`,`Name`],[`date`,`Date modified`],[`type`,`Type`],[`size`,`Size`],[`kind`,`Kind (file / folder)`]],fs=new Set(ds.map(([e])=>e)),ps=(e,t=`name`)=>{let n=String(e||``).trim().toLowerCase();return n===`modified`||n===`mtime`||n===`updated`?`date`:n===`mime`||n===`ext`||n===`extension`?`type`:n===`bytes`||n===`length`?`size`:n===`folder`||n===`folders`?`kind`:fs.has(n)?n:t},ms=(e,t=`asc`)=>{let n=String(e||``).trim().toLowerCase();return n===`desc`||n===`descending`||n===`newest`||n===`z-a`?`desc`:n===`asc`||n===`ascending`||n===`oldest`||n===`a-z`?`asc`:t},hs=e=>e===`date`||e===`size`?`desc`:`asc`,gs=()=>{try{let e=localStorage.getItem(us);if(e){let t=JSON.parse(e),n=ps(t.sortBy);return{sortBy:n,sortDir:ms(t.sortDir,hs(n)),foldersFirst:t.foldersFirst!==!1}}}catch{}return{sortBy:`name`,sortDir:`asc`,foldersFirst:!0}},_s=e=>{let t=gs(),n=e.sortBy==null?t.sortBy:ps(e.sortBy,t.sortBy),r={sortBy:n,sortDir:e.sortDir==null?t.sortDir:ms(e.sortDir,hs(n)),foldersFirst:e.foldersFirst==null?t.foldersFirst:!!e.foldersFirst};try{localStorage.setItem(us,JSON.stringify(r))}catch{}try{window.dispatchEvent(new CustomEvent(ls,{detail:r}))}catch{}return r}})))()}var ys;function bs(){return(bs=e((()=>{ys=`/*
 * Filename: ExplorerSettings.scss
 * FullPath: modules/projects/fl.ui/src/ui/explorer/ExplorerSettings.scss
 * Change date and time: 09.05.00_30.08.2026
 * Reason: Match settings-view / Veela tokens — no hard-coded Material grey cards.
 */
:host {
  display: block;
  grid-row: 2;
  grid-column: 1/-1;
  z-index: 4;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: auto;
  box-sizing: border-box;
  color-scheme: inherit;
  background: var(--color-surface-container-low, light-dark(#f4f6f8, #141218));
  color: var(--color-on-surface, light-dark(#1c1b1f, #e6e1e5));
}

:host-context(html[data-theme=light]),
:host([data-theme=light]) {
  color-scheme: light only;
}

:host-context(html[data-theme=dark]),
:host([data-theme=dark]) {
  color-scheme: dark only;
}

:host([hidden]) {
  display: none !important;
}

.explorer-settings {
  --es-bg: var(--color-surface-container-low, light-dark(#f4f6f8, #141218));
  --es-fg: var(--color-on-surface, light-dark(#1c1b1f, #e6e1e5));
  --es-muted: var(--color-on-surface-variant, light-dark(#5c6570, #a8b0bc));
  --es-outline: var(--color-outline-variant, light-dark(#c5cdd8, #3d4755));
  --es-surface-1: var(--color-surface, light-dark(#ffffff, #1c232d));
  --es-surface-2: var(--color-surface-container-low, light-dark(#f4f6f8, #171c24));
  --es-primary: var(--color-primary, #5a9ec8);
  --es-on-primary: var(--color-on-primary, #fff);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 0.75rem 0.85rem 1.25rem;
  min-block-size: 100%;
  color: var(--es-fg);
  font: 500 0.875rem/1.35 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

.explorer-settings *,
.explorer-settings *::before,
.explorer-settings *::after {
  box-sizing: border-box;
}

.explorer-settings__head h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.explorer-settings__hint,
.explorer-settings__card p {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--es-muted);
}

.explorer-settings__card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: var(--card-radius, var(--radius-xl, 1rem));
  background: var(--es-surface-2);
}

.explorer-settings__card[hidden] {
  display: none !important;
}

.explorer-settings__title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
}

.explorer-settings__title ui-icon {
  --ui-icon-size: 1.25rem;
  --ui-icon-padding: 0px;
  color: var(--es-primary);
  flex-shrink: 0;
}

.explorer-settings__field {
  display: grid;
  gap: 0.35rem;
  margin: 0;
}

.explorer-settings__field > span {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--es-muted);
}

.explorer-settings__field select {
  display: block;
  inline-size: 100%;
  min-block-size: 2.5rem;
  padding: 0.5rem 2rem 0.5rem 0.75rem;
  border: none;
  border-radius: var(--input-radius, var(--radius-md, 0.5rem));
  background-color: var(--es-surface-1);
  color: var(--es-fg);
  font: inherit;
  appearance: none;
  background-image: linear-gradient(45deg, transparent 50%, var(--es-muted) 50%), linear-gradient(135deg, var(--es-muted) 50%, transparent 50%);
  background-position: calc(100% - 1.1rem) 50%, calc(100% - 0.75rem) 50%;
  background-size: 0.35rem 0.35rem, 0.35rem 0.35rem;
  background-repeat: no-repeat;
}

.explorer-settings__field select:focus-visible {
  outline: 2px solid color-mix(in oklab, var(--es-primary) 55%, transparent);
  outline-offset: 1px;
}

.explorer-settings__check {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.625rem;
  min-block-size: var(--touch-min, 2.75rem);
  font-size: 0.875rem;
}

.explorer-settings__check input[type=checkbox] {
  inline-size: 1.15rem;
  block-size: 1.15rem;
  accent-color: var(--es-primary);
}

.explorer-settings__status {
  margin: 0;
  padding: 0.65rem 0.75rem;
  border-radius: var(--input-radius, var(--radius-md, 0.5rem));
  background: var(--es-surface-1);
  color: var(--es-muted);
  white-space: pre-wrap;
  font: inherit;
  font-size: 0.8125rem;
  line-height: 1.45;
}

.explorer-settings__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.explorer-settings .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.5rem 1.125rem;
  min-block-size: var(--touch-min, 2.5rem);
  border: none;
  border-radius: var(--radius-full, 999px);
  background: var(--es-surface-1);
  color: var(--es-fg);
  font: 500 0.8125rem/1.2 inherit;
  cursor: pointer;
}

.explorer-settings .btn:hover:not(:disabled) {
  background: color-mix(in oklab, var(--es-fg) 8%, var(--es-surface-1));
}

.explorer-settings .btn:focus-visible {
  outline: 2px solid color-mix(in oklab, var(--es-primary) 55%, transparent);
  outline-offset: 1px;
}

.explorer-settings .btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.explorer-settings .btn--primary {
  background: var(--es-primary);
  color: var(--es-on-primary);
}

.explorer-settings__mounts {
  display: grid;
  gap: 0.45rem;
}

.explorer-settings__mounts:empty::before,
.explorer-settings__mounts[data-empty="1"] {
  color: var(--es-muted);
  font-size: 0.8125rem;
}

.explorer-settings__mount {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.7rem;
  padding: 0.55rem 0.7rem;
  border-radius: var(--radius-lg, 0.75rem);
  background: var(--es-surface-1);
}

.explorer-settings__mount code {
  opacity: 0.7;
  font-size: 0.78rem;
}`})))()}var xs,Ss,Cs,ws,Ts;function Es(){return(Es=e((()=>{t(),A(),Ge(),_(),f(),lt(),De(),vs(),ye(),bs();try{g(ys)}catch{}xs=e=>{let t=e.querySelector(`[data-explorer-mounts]`);if(!t)return;let n=Oe();if(t.replaceChildren(),!n.length)t.dataset.empty=`1`,t.textContent=`No mounted folders yet.`;else{t.dataset.empty=`0`;for(let r of n){let n=document.createElement(`div`);n.className=`explorer-settings__mount`,n.innerHTML=`<span>${r.label}</span><code>${r.path}</code>`;let i=document.createElement(`button`);i.className=`btn`,i.type=`button`,i.textContent=`Unmount`,i.addEventListener(`click`,()=>{ke(r.id),xs(e),window.dispatchEvent(new CustomEvent(`cwsp:explorer-mount-change`))}),n.append(i),t.append(n)}}},Ss=e=>{let t=gs(),n=e.querySelector(`[data-explorer-sort-by]`),r=e.querySelector(`[data-explorer-sort-dir]`),i=e.querySelector(`[data-explorer-folders-first]`);n&&(n.value=t.sortBy),r&&(r.value=t.sortDir),i&&(i.checked=t.foldersFirst)},Cs=(e,t,n=``)=>{let r=e.querySelector(`[data-explorer-status]`);r&&(r.textContent=[`All-files (/sdcard/): ${t?.allFilesAccess?`granted`:`not granted`}`,t?.note?t.note:``,n].filter(Boolean).join(`
`))},ws=class extends st{styles=()=>ys;onInitialize(){let e=super.onInitialize();return n(()=>{Ss(this),xs(this),ge()?_e().then(e=>Cs(this,e)):Cs(this,null,`Browser / PWA: use Mount folder (showDirectoryPicker).`)}),e??this}render=function(){let e=this,t=ge(),n=xe();return T`<div class="explorer-settings" part="root">
            <header class="explorer-settings__head">
                <h2>Explorer</h2>
                <p class="explorer-settings__hint">Sort this list and how Android or the browser reach files.</p>
            </header>
            <section class="explorer-settings__card">
                <h3 class="explorer-settings__title">
                    <ui-icon icon="sort-ascending" icon-style="duotone" size="20"></ui-icon>
                    List sort
                </h3>
                <p>Name, date, type, size, or kind. Folders can stay on top.</p>
                <label class="explorer-settings__field">
                    <span>Sort by</span>
                    <select data-explorer-sort-by on:change=${e=>{let t=e.currentTarget.value;_s({sortBy:t})}}>
                        <option value="name">Name</option>
                        <option value="date">Date modified</option>
                        <option value="type">Type</option>
                        <option value="size">Size</option>
                        <option value="kind">Kind (file / folder)</option>
                    </select>
                </label>
                <label class="explorer-settings__field">
                    <span>Order</span>
                    <select data-explorer-sort-dir on:change=${e=>{_s({sortDir:e.currentTarget.value===`desc`?`desc`:`asc`})}}>
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>
                </label>
                <label class="explorer-settings__check">
                    <input type="checkbox" data-explorer-folders-first on:change=${e=>{_s({foldersFirst:e.currentTarget.checked})}} />
                    <span>Folders first</span>
                </label>
            </section>
            <section class="explorer-settings__card" hidden=${!t}>
                <h3 class="explorer-settings__title">
                    <ui-icon icon="hard-drives" icon-style="duotone" size="20"></ui-icon>
                    Android storage
                </h3>
                <p>All-files is <code>/sdcard/</code>. A picked tree is <code>/saf/</code> in this Explorer only.</p>
                <p data-explorer-status class="explorer-settings__status">Checking…</p>
                <div class="explorer-settings__actions">
                    <button class="btn btn--primary" type="button" disabled=${!t} on:click=${()=>{Se().then(()=>_e().then(t=>Cs(e,t,`Opened system all-files settings.`)))}}>Allow all files</button>
                    <button class="btn" type="button" disabled=${!t} on:click=${()=>{be().then(t=>{Cs(e,null,t?`SAF tree: ${t}`:`SAF pick cancelled.`),window.dispatchEvent(new CustomEvent(`cwsp:explorer-mount-change`))})}}>Pick SAF folder</button>
                </div>
            </section>
            <section class="explorer-settings__card">
                <h3 class="explorer-settings__title">
                    <ui-icon icon="hard-drives" icon-style="duotone" size="20"></ui-icon>
                    Origin storage
                </h3>
                <p>OPFS is <code>/user/</code> when available. IndexedDB is <code>/idb/</code> beside it, or <code>/user/</code> if OPFS is off.</p>
                <label class="explorer-settings__check">
                    <input type="checkbox" data-explorer-opfs-enabled checked=${ue()} disabled=${!se()} on:change=${e=>{ce(e.currentTarget.checked),le(),je(`/user/`),je(`/idb/`),Ce(),window.dispatchEvent(new CustomEvent(`cwsp:explorer-mount-change`))}} />
                    <span>Use OPFS for <code>/user/</code></span>
                </label>
            </section>
            <section class="explorer-settings__card" hidden=${t||!n}>
                <h3 class="explorer-settings__title">
                    <ui-icon icon="folder-plus" icon-style="duotone" size="20"></ui-icon>
                    Browser mounts
                </h3>
                <p>Chromium <code>showDirectoryPicker</code>. Handles stay in this session beside <code>/user/</code>.</p>
                <div class="explorer-settings__actions">
                    <button class="btn" type="button" disabled=${!n} on:click=${()=>{ve().then(t=>{t&&(Ne(t),xs(e),window.dispatchEvent(new CustomEvent(`cwsp:explorer-mount-change`)))})}}>Mount folder</button>
                </div>
                <div data-explorer-mounts class="explorer-settings__mounts"></div>
            </section>
        </div>`}},ws=at([O(`ui-explorer-settings`)],ws),Ts=()=>{document.querySelectorAll(`ui-file-manager`).forEach(e=>{let t=e.shadowRoot?.querySelector(`.fm-root`);t?.classList.remove(`fm-root--settings`),t?.querySelector(`ui-explorer-settings`)?.remove()}),document.querySelector(`ui-explorer-settings`)?.remove()},h(window,`keydown`,e=>{e.key===`Escape`&&Ts()})})))()}var Ds,Os,ks,As,js,Ms,Ns;function Ps(){return(Ps=e((()=>{A(),Mi(),Es(),Ds=()=>document.querySelector(`ui-file-manager`),Os=()=>Ds()?.shadowRoot?.querySelector(`ui-explorer-settings`)??document.querySelector(`ui-explorer-settings`),ks=()=>ee()&&y()?!0:document.querySelector(`.cw-context-menu, .cw-context-menu-layer`)?(Ai(),!0):Os()?(Ts(),!0):!1,As=()=>{let e=globalThis;e.__CWSP_NATIVE_BACK__={handleBackPress:ks};let t=e.__CWSP_LAUNCHER_HOME__?.handleBackPress;e.__CWSP_LAUNCHER_HOME__={...e.__CWSP_LAUNCHER_HOME__||{},handleBackPress:()=>ks()||typeof t==`function`&&t()}},js=()=>{let e=globalThis;if(e.__CWSP_CAP_BACK_BOUND__)return;let t=e.Capacitor?.Plugins?.App;if(typeof t?.addListener==`function`){e.__CWSP_CAP_BACK_BOUND__=!0;try{t.addListener(`backButton`,()=>{ks()})}catch(e){console.warn(`[overlay-back] Capacitor backButton bind failed`,e)}}},Ms=()=>{te({id:`app-menu-overlay`,priority:oe.SIDEBAR,isActive:()=>!!document.querySelector(`.env-shell-app-menu[data-open]`),close:()=>(document.querySelector(`.env-shell-app-menu`)?.dispatchEvent(new CustomEvent(`env-app-menu-request-close`,{bubbles:!0})),!0)}),te({id:`speed-dial-editor`,priority:oe.MODAL,isActive:()=>!!document.querySelector(`dialog.speed-dial-editor[open], dialog.sd-icon-picker[open]`),close:()=>(document.querySelectorAll(`dialog.speed-dial-editor[open], dialog.sd-icon-picker[open]`).forEach(e=>{try{e.close()}catch{e.remove()}}),!0)})},Ns=()=>{let e=globalThis;if(e.__CWSP_LAUNCHER_BACK_STACK__)js(),As();else{e.__CWSP_LAUNCHER_BACK_STACK__=!0;try{S({preventDefaultNavigation:!0,pushInitialState:!1})}catch{}Ms(),js(),As()}}})))()}var Fs;function Is(){return(Is=e((()=>{Fs=`/*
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
}`})))()}function Ls(e){return`${Ks}${String(e||``).trim().toLowerCase()}`}function Rs(){let e=document.querySelector(`.env-shell-chrome`);return e instanceof HTMLElement&&e.hasAttribute(`data-desktop`)?!1:e instanceof HTMLElement&&e.dataset.chromeLayout===`mobile`||typeof matchMedia==`function`&&matchMedia(`(max-width: 640px)`).matches}function zs(e,t){if(e.some(e=>{let t=String(e.id||``).trim().toLowerCase();return!t||t===`home`?!1:e.visible!==!1&&!e.minimized}))return!0;let n=String(t.value||`home`).trim().toLowerCase();if(n&&n!==`home`&&n!==`viewer`)return!0;let r=document.querySelector(`.env-shell-workspace`);if(!r)return!1;for(let e of r.querySelectorAll(`ui-window`)){if(!(e instanceof HTMLElement)||e.hidden||e.hasAttribute(`data-minimized`))continue;let t=getComputedStyle(e);if(t.display!==`none`&&t.visibility!==`hidden`&&!(Number.parseFloat(t.opacity||`1`)<=0))return!0}return!1}function Bs(e=new Date){return Fn(e)}function Vs(e){let t=s([]);v(t),x(Ws,t,{title:`Home`,icon:`house-line`},{},function(){for(let e of t)e!==this&&(e.active=!1);this.active=!0,e.focusedTaskId.value=`home`,e.onHome()}),x(Gs,t,{title:`Markdown`,icon:`article`},{},function(){for(let e of t)e!==this&&(e.active=!1);this.active=!0,e.focusedTaskId.value=`viewer`,e.onViewer()});let r=document.createElement(`ui-taskbar`);r.className=`env-shell-taskbar wf-chrome-no-select`,r.setAttribute(`part`,`taskbar`),r.setAttribute(`data-type`,`desktop`);let i=document.createElement(`div`);i.className=`env-shell-taskbar__pins`;let a=document.createElement(`div`);a.className=`env-shell-taskbar__windows`;let c=document.createElement(`ui-task`);c.setAttribute(`title`,`Home`),c.setAttribute(`icon`,`house-line`),c.setAttribute(`data-id`,Ws),c.setAttribute(`data-env-home`,``),c.setAttribute(`aria-label`,`Home`),c.setAttribute(`aria-haspopup`,`menu`),i.append(c);let l=document.createElement(`div`);l.className=`env-shell-taskbar__workspaces`,l.setAttribute(`aria-label`,`Workspaces`);let u=()=>{let e=$o(),t=es();l.replaceChildren();for(let n of e){let e=document.createElement(`button`);e.type=`button`,e.className=`env-shell-taskbar__workspace`,e.title=n.label,e.textContent=n.label.replace(/^Side\s+/i,``)||n.id.slice(-1).toUpperCase(),e.toggleAttribute(`data-active`,n.id===t),e.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),ss(n.id)}),l.append(e)}};u(),window.addEventListener(Wo,u),i.append(l),Ns();let d=()=>{let e=Rs();c.setAttribute(`title`,e?`Home`:`Start`),c.setAttribute(`aria-label`,e?`Home`:`Start`),c.setAttribute(`icon`,e?`house-line`:`aperture`),c.toggleAttribute(`data-env-start`,!e),e?c.setAttribute(`aria-keyshortcuts`,`LongPress`):c.removeAttribute(`aria-keyshortcuts`)};d();let f=document.createElement(`div`);f.className=`env-shell-taskbar__tray-host`;let p=document.createElement(`div`);p.className=`env-shell-taskbar__clock`,p.setAttribute(`role`,`button`),p.setAttribute(`tabindex`,`0`),p.setAttribute(`aria-label`,`Calendar`),p.setAttribute(`aria-haspopup`,`dialog`),p.setAttribute(`data-chrome-flyout-anchor`,`calendar`);let m=document.createElement(`span`);m.className=`env-shell-taskbar__clock-time`;let h=document.createElement(`span`);h.className=`env-shell-taskbar__clock-date`,p.append(m,h);let g=()=>{let{time:e,date:t}=Bs();m.textContent=e,h.textContent=t,p.title=`${e} · ${t}`};g();let _=setInterval(g,Js),y=Vn(e.device,`env-device-tray env-device-tray--taskbar`);y.setAttribute(`role`,`button`),y.setAttribute(`tabindex`,`0`),y.setAttribute(`aria-label`,`Quick settings`),y.setAttribute(`aria-haspopup`,`dialog`),y.setAttribute(`data-chrome-flyout-anchor`,`quick-settings`);let b=e=>{e.preventDefault(),e.stopPropagation(),Mt(p)},S=e=>{e.preventDefault(),e.stopPropagation(),Yt(y)};p.addEventListener(`click`,b),p.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&b(e)}),y.addEventListener(`click`,S),y.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&S(e)}),f.append(y,p);let C=document.createElement(`div`);C.className=`env-shell-navbar__switcher`,C.setAttribute(`role`,`menu`),C.setAttribute(`aria-label`,`Open apps`),C.hidden=!0;let w=document.createElement(`ul`);w.className=`env-shell-navbar__switcher-list`,C.appendChild(w),r.append(i,a,f,C);let T=go(),E=T?ko():void 0,O=new Map,k=[],ee=null,te=!1,ne=!1,re=[];re.push(()=>clearInterval(_));let A=e=>k.find(t=>String(t.id||``).trim().toLowerCase()===e),ie=t=>{let n=String(t||``).trim().toLowerCase();if(!n)return;let r=A(n),i=String(e.focusedTaskId.value||``).trim().toLowerCase(),a=!!r?.focused||i===n||i===`markdown`&&n===`viewer`||i===`viewer`&&(n===`viewer`||n===`markdown`);r?.minimized?(r.minimized=!1,r.focused=!0,O.get(n)?.toggleAttribute(`data-minimized`,!1),e.focusedTaskId.value=n===`markdown`?`viewer`:n,e.onWindowTask?.(n)):a&&r&&r.visible!==!1?(r.minimized=!0,r.focused=!1,O.get(n)?.toggleAttribute(`data-minimized`,!0),e.onMinimizeWindow?.(n)):(e.focusedTaskId.value=n===`markdown`?`viewer`:n,e.onWindowTask?.(n))},ae=(t,n,i)=>{if(Rs())return;t.preventDefault(),t.stopPropagation();let a=String(n||``).trim().toLowerCase(),o=!!A(a)?.minimized,s=[{id:o?`restore`:`minimize`,label:o?`Restore`:`Minimize`,icon:o?`arrow-square-out`:`minus`,action:()=>{o?(e.focusedTaskId.value=a,e.onWindowTask?.(a)):e.onMinimizeWindow?.(a)}},{id:`close`,label:`Close`,icon:`x`,danger:!0,action:()=>e.onCloseWindow?.(a)}];ji({x:t.clientX,y:t.clientY,compact:!0,anchor:t.target instanceof Element?t.target:r,items:s})};r.addEventListener(`contextmenu`,t=>{if(Rs())return;let n=typeof t.composedPath==`function`?t.composedPath():[];for(let e of n)if(e instanceof Element&&e.closest?.(`ui-task`))return;t.preventDefault(),t.stopPropagation(),ji({x:t.clientX,y:t.clientY,compact:!0,anchor:r,items:[{id:`show-desktop`,label:`Show desktop`,icon:`desktop`,action:()=>e.onHome()},{id:`home`,label:`Home`,icon:`house-line`,action:()=>e.onHome()}]})});let oe=()=>{ne=!1,C.hidden=!0,w.replaceChildren(),r.removeAttribute(`data-switcher-open`)},se=()=>{let n=k.filter(e=>String(e.id||``).trim());if(w.replaceChildren(),n.length)for(let r of n){let n=String(r.id||``).trim().toLowerCase(),i=document.createElement(`li`);i.className=`env-shell-navbar__switcher-row`,i.setAttribute(`role`,`none`);let a=document.createElement(`button`);a.type=`button`,a.className=`env-shell-navbar__switcher-item`,a.setAttribute(`role`,`menuitem`),a.toggleAttribute(`data-active`,!!r.focused&&!r.minimized),a.toggleAttribute(`data-minimized`,!!r.minimized);let o=document.createElement(`ui-icon`);o.setAttribute(`icon`,r.icon||`app-window`),o.setAttribute(`icon-style`,`duotone`),o.setAttribute(`aria-hidden`,`true`);let s=document.createElement(`span`);s.className=`env-shell-navbar__switcher-label`,s.textContent=r.title||n,a.append(o,s),a.addEventListener(`click`,r=>{r.preventDefault(),r.stopPropagation(),oe(),e.focusedTaskId.value=n;let i=Ls(n),a=D(t,i);a?a.focus=!0:e.onWindowTask?.(n)});let c=document.createElement(`button`);c.type=`button`,c.className=`env-shell-navbar__switcher-close`,c.setAttribute(`aria-label`,`Close ${r.title||n}`),c.title=`Close`;let l=document.createElement(`ui-icon`);l.setAttribute(`icon`,`x`),l.setAttribute(`icon-style`,`bold`),l.setAttribute(`aria-hidden`,`true`),c.appendChild(l),c.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation(),e.onCloseWindow?.(n),k=k.filter(e=>String(e.id||``).trim().toLowerCase()!==n),O.get(n)?.remove(),O.delete(n),k.length?se():oe()}),i.append(a,c),w.appendChild(i)}else{let e=document.createElement(`li`);e.className=`env-shell-navbar__switcher-empty`,e.textContent=`No open apps`,w.appendChild(e)}ne=!0,C.hidden=!1,r.setAttribute(`data-switcher-open`,``)},ce=()=>{ee!=null&&(clearTimeout(ee),ee=null)},le=()=>{r.toggleAttribute(`data-app-menu-open`,!!E?.isOpen())},ue=()=>{oe(),E?.close(),le(),D(t,Ws).focus=!0,e.onHome()},de=()=>{oe(),E?.toggle(),le(),D(t,Ws).focus=!0,e.focusedTaskId.value=`home`,ge()},fe=()=>{E&&!E.isOpen()&&(oe(),E.open(),le(),D(t,Ws).focus=!0,e.focusedTaskId.value=`home`,ge())},pe=()=>{E&&(oe(),E.openPage(),le(),D(t,Ws).focus=!0,e.focusedTaskId.value=`home`,ge())};try{let e=globalThis;e.__CWSP_LAUNCHER_HOME__={...e.__CWSP_LAUNCHER_HOME__||{},openAppMenu:fe,openAppMenuPage:pe}}catch{}let j=()=>{zs(k,e.focusedTaskId)?ue():E?.isOpen()?(E.close(),le()):de()};c.addEventListener(`click`,e=>{te?(e.preventDefault(),e.stopPropagation(),te=!1):T&&E?(e.preventDefault(),e.stopPropagation(),j()):ue()}),c.addEventListener(`pointerdown`,e=>{if(Rs()&&(e.button==null||e.button===0)){te=!1,ce(),ee=setTimeout(()=>{ee=null,te=!0;try{c.releasePointerCapture?.(e.pointerId)}catch{}se()},qs);try{c.setPointerCapture?.(e.pointerId)}catch{}}},{capture:!0});let me=()=>{ce()};c.addEventListener(`pointerup`,me,{capture:!0}),c.addEventListener(`pointercancel`,me,{capture:!0}),c.addEventListener(`contextmenu`,e=>{Rs()&&(e.preventDefault(),te=!0,ce(),se())});let he=e=>{if(!ne)return;let t=typeof e.composedPath==`function`?e.composedPath():[];for(let e of t)if(e===C||e===c||e instanceof Element&&(e===C||C.contains(e)||e===c))return;oe()};document.addEventListener(`pointerdown`,he,{capture:!0}),re.push(()=>document.removeEventListener(`pointerdown`,he,{capture:!0}));let ge=()=>{let t=String(e.focusedTaskId.value||`home`),n=(e,t)=>{e.toggleAttribute(`data-env-active`,t),e.toggleAttribute(`data-active`,t),e.toggleAttribute(`data-focus`,t)};n(c,t===`home`);for(let[e,r]of O)n(r,t===e)};o(()=>{ge()},[e.focusedTaskId],{triggerImmediately:!0});let _e=e=>{let n=String(e.id||``).trim().toLowerCase();if(!n||n===`home`)return;let r=Ls(n),i=e.title||n,o=String(e.icon||``).trim()||`app-window`,s=O.get(n);if(!s){let e=x(r,null,{title:i,icon:o},{viewId:n},function(){for(let e of t)e!==this&&(e.active=!1);this.active=!0,ie(n)});e.list=t,t.push(e),s=document.createElement(`ui-task`),s.setAttribute(`data-id`,r),s.setAttribute(`data-view`,n),s.setAttribute(`title`,i),s.setAttribute(`aria-label`,i),s.setAttribute(`icon`,o),s.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),ie(n)}),s.addEventListener(`contextmenu`,e=>{ae(e,n,i)}),O.set(n,s),a.appendChild(s)}s.setAttribute(`title`,i),s.setAttribute(`aria-label`,i),s.setAttribute(`icon`,o),s.toggleAttribute(`data-minimized`,!!e.minimized),s.hidden=e.visible===!1},ve=n=>{k=Array.isArray(n)?n.slice():[];let r=new Set;for(let t of n){let n=String(t.id||``).trim().toLowerCase();n&&n!==`home`&&(r.add(n),_e(t),t.focused&&(e.focusedTaskId.value=n))}for(let[e,n]of[...O.entries()]){if(r.has(e))continue;let i=Ls(e),a=D(t,i);if(a){let e=t.indexOf(a);e>=0&&t.splice(e,1)}n.remove(),O.delete(e)}ge(),ne&&se()},ye=n=>{let r=String(n||`home`).toLowerCase(),i=Ws;r===`viewer`||r===`markdown`?i=Gs:r!==`home`&&(i=Ls(r));let a=D(t,i);if(a){for(let e of t)e!==a&&(e.active=!1);a.active=!0}e.focusedTaskId.value=r===`markdown`?`viewer`:r,ge()};if(n(d),E){let e=()=>le();r.addEventListener(`env-app-menu-open`,e),r.addEventListener(`env-app-menu-close`,e),re.push(()=>{r.removeEventListener(`env-app-menu-open`,e),r.removeEventListener(`env-app-menu-close`,e)})}return{element:r,taskList:t,setFocusedTaskId:ye,syncWindowTasks:ve,appMenu:E,openAppMenu:E?fe:void 0,openAppMenuPage:E?pe:void 0,isSwitcherOpen:()=>ne,closeSwitcher:oe,dispose:()=>{ce(),oe(),E?.dispose();for(let e of re)try{e()}catch{}re.length=0,O.clear(),a.replaceChildren()}}}var Hs,Us,Ws,Gs,Ks,qs,Js;function Ys(){return(Ys=e((()=>{t(),he(),c(),r(),A(),Mi(),Gn(),zt(),On(),Io(),cs(),Ps(),lt(),Is(),f(),Hs=g(Fs),Us=class extends ct{constructor(){super()}styles=()=>Hs;render=()=>T`<div part="taskbar" class="taskbar"><slot></slot></div>`},Us=at([O(`ui-taskbar`)],Us),Ws=`#env-home`,Gs=`#env-viewer`,Ks=`#env-win-`,qs=420,Js=3e4})))()}function Xs(e){if(typeof Uint8Array.fromBase64==`function`)return Uint8Array.fromBase64(e);let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function Zs(e,t=`gzip`){if(typeof CompressionStream>`u`)throw Error(`Compression Streams API is not supported in this browser`);let n=new DecompressionStream(t),r=n.writable.getWriter(),i=n.readable.getReader();r.write(e),r.close();let a=[],o=!1;for(;!o;){let{value:e,done:t}=await i.read();o=t,e&&a.push(e)}let s=a.reduce((e,t)=>e+t.length,0),c=new Uint8Array(s),l=0;for(let e of a)c.set(e,l),l+=e.length;return c}async function Qs(e,t,n=`font/woff2`){if(rc.has(t))return rc.get(t);let r=new Blob([e],{type:n}),i=URL.createObjectURL(r);return rc.set(t,i),i}async function $s(e){let{base64:t,family:n,style:r=`normal`,weight:i=`normal`,compressed:a=!1}=e,o=`${n}-${r}-${i}`;if(ic.has(o))return ic.get(o);let s=Xs(t),c=await Qs(a?await Zs(s):s,o,a?`application/octet-stream`:`font/woff2`),l=new FontFace(n,`url(${c}) format('woff2')`,{style:r,weight:typeof i==`string`?i:`${i}`,display:`swap`});return await l.load(),document.fonts.add(l),ic.set(o,l),l}async function ec(e){let t=e.map(e=>$s(e));return Promise.all(t)}async function tc(){return ac||(ac=fe(()=>import(`./font-registry-g0_0WSbD.js`).then(e=>typeof e.loadFontRegistryShards==`function`?e.loadFontRegistryShards().then(e=>({fontRegistry:e})):{fontRegistry:e.fontRegistry}),[],import.meta.url).catch(e=>{console.error(`Failed to load font registry:`,e)}),ac)}async function nc(){let e=await tc();return ec(Object.values(e.fontRegistry))}var rc,ic,ac;function oc(){return(oc=e((()=>{de(),rc=new Map,ic=new Map,ac=null})))()}var sc;function cc(){return(cc=e((()=>{sc=`/*
 * Filename: index.scss
 * FullPath: modules/projects/veela.css/src/scss/ui/index.scss
 * Reason for changes: Curated public UI entry-point during the Veela merge.
 */
/* ai-refactor: optimized/refactored at 2026-02-13T00:45:15Z */
/* ai-refactor: optimized/refactored at 2026-02-13T00:45:12Z */
.c-underlying {
  position: absolute;
  pointer-events: none;
  overflow: visible;
  inset: 0;
  z-index: calc(var(--layer-main-z, 0) - 1);
}

.c-underlying__shaped {
  border-radius: var(--layer-shape-radius, inherit);
  mask-image: var(--layer-shape-mask, none);
  -webkit-mask-image: var(--layer-shape-mask, none);
  inline-size: 100%;
  block-size: 100%;
}
@supports (border-shape: inset(0)) {
  .c-underlying__shaped {
    border-shape: var(--layer-shape-clip, none);
  }
}
@supports not (border-shape: inset(0)) {
  .c-underlying__shaped {
    clip-path: var(--layer-shape-clip, none);
  }
}

.c-overlaying {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: calc(var(--layer-main-z, 0) + 1);
}

.c-overlaying [data-axis] {
  pointer-events: auto;
}

@layer components {
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    padding-block: 0px;
    padding-inline: 0px;
    font-size: var(--font-size-sm);
    font-weight: 500;
    border-radius: var(--radius-md);
    background: var(--color-bg-alt);
    color: var(--color-fg);
    border: 1px solid var(--color-border);
    cursor: pointer;
    transition: all var(--transition-fast);
  }
  .btn:hover:not(:disabled) {
    background: var(--color-border);
  }
  .btn:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .btn {
    --ui-bg: var(--color-surface-container-high);
    --ui-fg: var(--color-on-surface);
    --ui-bg-hover: var(--color-surface-container-highest);
    --ui-ring: var(--color-primary);
    --ui-radius: var(--radius-lg);
    --ui-pad-y: var(--space-sm);
    --ui-pad-x: var(--space-lg);
    --ui-font-size: var(--text-sm);
    --ui-font-weight: var(--font-weight-semibold);
    --ui-min-h: 40px;
    --ui-opacity: 1;
    appearance: none;
    border: none;
    background: var(--ui-bg);
    color: var(--ui-fg);
    border-radius: var(--ui-radius);
    padding: max(var(--ui-pad-y, 0px), 0px) max(var(--ui-pad-x, 0px), 0px);
    font-size: var(--ui-font-size);
    font-weight: var(--ui-font-weight);
    letter-spacing: 0.01em;
    line-height: 1.2;
    block-size: calc-size(fit-content, max(var(--ui-min-h), size));
    transition: background-color var(--motion-fast), box-shadow var(--motion-fast), transform var(--motion-fast);
    box-shadow: var(--elev-0);
    user-select: none;
    touch-action: manipulation;
    pointer-events: auto;
    gap: var(--space-xs);
    text-transform: none;
    opacity: var(--ui-opacity);
    min-block-size: fit-content;
    min-inline-size: calc-size(fit-content, size + 0.5rem + var(--icon-size, 1rem));
    max-inline-size: none;
    max-block-size: stretch;
    flex-direction: row;
    flex-wrap: nowrap;
    text-wrap: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    text-align: center;
    text-decoration: none;
    text-shadow: none;
    text-rendering: auto;
    contain: none;
    container-type: normal;
    place-items: center;
    place-content: center;
    justify-content: safe center;
    justify-items: safe center;
    align-content: safe center;
    align-items: safe center;
  }
  .btn > ui-icon {
    flex-shrink: 0;
    pointer-events: none;
    color: inherit;
    align-self: center;
    vertical-align: middle;
  }
  @media (max-width: 480px) {
    .btn.btn-icon {
      font-size: 0px !important;
      aspect-ratio: 1/1;
      block-size: fit-content;
      max-block-size: stretch;
      min-inline-size: 0px;
      max-inline-size: fit-content;
      gap: 0px;
    }
    .btn.btn-icon .btn-text,
    .btn.btn-icon span:not(.sr-only) {
      display: none !important;
    }
  }
  .btn:hover {
    background: var(--ui-bg-hover);
    box-shadow: var(--elev-1);
    transform: translateY(-1px);
  }
  .btn:active {
    transform: translateY(0);
    box-shadow: var(--elev-0);
  }
  .btn:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px color-mix(in oklab, var(--ui-ring) 35%, transparent);
  }
  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
  .btn:disabled:hover {
    background: var(--color-surface-container-high);
    box-shadow: var(--elev-0);
  }
  .btn.primary, .btn.active {
    --ui-bg: var(--color-primary);
    --ui-fg: var(--color-on-primary);
    --ui-ring: var(--color-primary);
  }
  .btn.primary {
    --ui-bg-hover: color-mix(in oklab, var(--color-primary) 90%, black);
  }
  .btn.active {
    box-shadow: var(--elev-1);
  }
  .btn.small {
    --ui-pad-y: var(--space-xs);
    --ui-pad-x: var(--space-md);
    --ui-font-size: var(--text-xs);
    --ui-min-h: 32px;
    --ui-radius: var(--radius-md);
  }
  .btn.icon-btn {
    inline-size: 40px;
    block-size: 40px;
    --ui-pad-y: 0px;
    --ui-pad-x: 0px;
    --ui-radius: 9999px;
    --ui-font-size: var(--text-lg);
  }
  .btn[data-action=open-md], .btn[data-action=export-md], .btn[data-action=export-docx] {
    --ui-font-size: 12px;
    --ui-pad-x: 8px;
    --ui-pad-y: 0px;
    --ui-min-h: 28px;
  }
  .btn:is([data-action=view-markdown-viewer],
  [data-action=view-markdown-editor],
  [data-action=view-rich-editor],
  [data-action=view-settings],
  [data-action=view-history],
  [data-action=view-workcenter]) {
    --ui-font-size: 13px;
    --ui-font-weight: 500;
    --ui-pad-x: 12px;
    --ui-pad-y: 0px;
    --ui-min-h: 32px;
    --ui-radius: 16px;
    text-transform: capitalize;
  }
  .btn:is([data-action=view-markdown-viewer],
  [data-action=view-markdown-editor],
  [data-action=view-rich-editor],
  [data-action=view-settings],
  [data-action=view-history],
  [data-action=view-workcenter][data-current],
  [data-action=view-workcenter].active) {
    --ui-bg: var(--color-surface-container-highest);
    --ui-fg: var(--color-primary);
    --ui-ring: var(--color-primary);
  }
  .btn:is([data-action=toggle-edit],
  [data-action=snip],
  [data-action=solve],
  [data-action=code],
  [data-action=css],
  [data-action=voice],
  [data-action=edit-templates],
  [data-action=recognize],
  [data-action=analyze],
  [data-action=select-files],
  [data-action=clear-prompt],
  [data-action=view-full-history]) {
    --ui-font-size: 12px;
    --ui-pad-x: 8px;
    --ui-pad-y: 0px;
    --ui-min-h: 28px;
    --ui-radius: 14px;
  }
  .btn:has(> ui-icon):not(:has(> *:not(ui-icon))), .btn:has(> span:only-of-type:empty) {
    font-size: 0px !important;
    aspect-ratio: 1/1;
    block-size: fit-content;
    max-block-size: stretch;
    min-inline-size: 0px;
    max-inline-size: fit-content;
    gap: 0px;
    overflow: visible;
  }
  .btn:has(> ui-icon):not(:has(> *:not(ui-icon))) span:not(.sr-only), .btn:has(> span:only-of-type:empty) span:not(.sr-only) {
    display: none !important;
  }
  .btn-primary {
    background: var(--color-primary);
    color: white;
    border-color: var(--color-primary);
  }
  .btn-primary:hover:not(:disabled) {
    background: var(--color-primary-hover);
    border-color: var(--color-primary-hover);
  }
  @media (max-width: 768px) {
    .btn {
      --ui-pad-y: var(--space-xs);
      --ui-pad-x: var(--space-md);
      --ui-font-size: var(--text-xs);
      --ui-min-h: 36px;
    }
  }
  @media (max-width: 480px) {
    .btn {
      --ui-pad-y: var(--space-xs);
      --ui-pad-x: var(--space-xs);
      --ui-font-size: var(--text-xs);
      --ui-min-h: 32px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .btn.btn-icon {
      overflow: visible;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .btn {
      transition: none;
      transform: none !important;
    }
    .btn:hover, .btn:active {
      transform: none !important;
    }
  }
}
@layer utilities {
  .round-decor {
    --background-tone-shift: 0;
    padding-block: 0.25rem;
    border-radius: 0.25rem;
    overflow: hidden;
  }
  .round-decor:empty {
    padding: 0;
    display: none;
    pointer-events: none;
    visibility: collapse;
  }
  .time-format {
    display: inline-flex;
    flex-direction: row;
    place-content: center;
    place-items: center;
    place-self: center;
    padding: 0.125rem;
    font: 500 0.9em "InterVariable", "Inter", "Fira Mono", "Menlo", "Consolas", monospace;
    font-optical-sizing: auto;
    font-variant-numeric: tabular-nums;
    font-kerning: auto;
    font-stretch: condensed;
    font-width: condensed;
    letter-spacing: -0.05em;
    text-wrap: nowrap;
    text-align: center;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  /*
   * WHY: Launcher caption rows use \`[data-layer="labels"]\`; a global \`span { aspect-ratio: 1/1 }\` makes each pill as tall as its width (“box” tiles).
   * Square helpers apply only outside label captions (icon/grid tiles still use spans elsewhere).
   */
  .ui-ws-item:not([data-layer=labels]) span:not(.ui-ws-item-caption) {
    pointer-events: none;
    aspect-ratio: 1/1;
    inline-size: fit-content;
    block-size: fit-content;
    display: inline;
  }
  .ui-ws-item {
    cursor: pointer;
    user-select: none;
    pointer-events: auto;
  }
  .ui-ws-item:active, .ui-ws-item:has(:active) {
    will-change: inset, translate, transform, opacity, z-index;
    cursor: grabbing;
  }
}
@layer components {
  @media print {
    .ctx-menu, .ux-anchor, .component-loading, .component-error {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      position: absolute !important;
      inset: 0 !important;
      z-index: -1 !important;
      inline-size: 0 !important;
      block-size: 0 !important;
      max-inline-size: 0 !important;
      max-block-size: 0 !important;
      min-inline-size: 0 !important;
      min-block-size: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
      overflow: hidden !important;
    }
  }
  @media screen {
    ui-window-frame,
    ui-modal,
    .ui-grid-item,
    .ctx-menu {
      --font-family: "InterVariable", "Inter", "Helvetica Neue", "Helvetica", "Calibri", "Roboto", ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif;
    }
    ui-window-frame,
    ui-modal,
    .ui-grid-item {
      --opacity: 1;
      --scale: 1;
      --rotate: 0deg;
      --translate-x: 0%;
      --translate-y: 0%;
      isolation: isolate;
      content-visibility: auto;
      transform-origin: 50% 50%;
      transform-style: flat;
      transform-box: fill-box;
      translate: 0% 0% 0%;
      opacity: var(--opacity, 1);
      rotate: 0deg;
      scale: 1;
    }
    .ctx-menu {
      --font-family: "InterVariable", "Inter", "Helvetica Neue", "Helvetica", "Calibri", "Roboto", ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif;
    }
    .ctx-menu,
    .ctx-menu * {
      visibility: visible;
      content-visibility: visible;
    }
    .ctx-menu {
      position: fixed;
      z-index: 99999;
      inline-size: max-content;
      min-inline-size: 160px;
      max-inline-size: min(240px, 100cqi);
      block-size: fit-content;
      padding: 0.25rem 0;
      border: 1px solid var(--color-outline-variant);
      border-radius: var(--radius-md);
      background-color: var(--color-surface);
      color: var(--color-on-surface);
      font-size: 0.875rem;
      font-weight: 400;
      box-shadow: var(--elev-3);
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: scale3d(var(--scale, 1), var(--scale, 1), 1) translate3d(var(--translate-x, 0px), var(--translate-y, 0px), 0px);
      transition: opacity 0.15s ease-out, visibility 0.15s ease-out, transform 0.15s ease-out;
      font-family: var(--font-family, 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif') !important;
      text-align: start;
      display: flex;
      flex-direction: column;
      align-items: stretch;
    }
    .ctx-menu[data-hidden] {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .ctx-menu > * {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      text-align: start;
      inline-size: stretch;
      min-block-size: 2rem;
      gap: 0.5rem;
      padding: 0.375rem 0.75rem;
      border: none;
      border-radius: var(--radius-sm);
      outline: none;
      position: relative;
      background-color: transparent;
      color: var(--color-on-surface);
      cursor: pointer;
      text-wrap: nowrap;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      pointer-events: auto;
      transition: background-color 0.15s ease, color 0.15s ease;
      font-family: var(--font-family, 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif') !important;
    }
    .ctx-menu > *:hover {
      background-color: var(--color-surface-container-high);
      color: var(--color-on-surface);
    }
    .ctx-menu > *:active {
      background-color: var(--color-surface-container-highest);
      color: var(--color-on-surface);
    }
    .ctx-menu > *:focus-visible {
      outline: var(--focus-ring);
      background-color: var(--color-surface-container-high);
    }
    .ctx-menu > *:not(.ctx-menu-separator) {
      gap: 0.5rem;
    }
    .ctx-menu > * > * {
      pointer-events: none;
    }
    .ctx-menu > * > span {
      flex: 1 1 auto;
      min-inline-size: 0;
      text-align: start !important;
      user-select: none;
      pointer-events: none;
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.25;
      color: inherit;
    }
    .ctx-menu > * > ui-icon {
      --icon-size: 1rem;
      flex-shrink: 0;
      inline-size: var(--icon-size);
      block-size: var(--icon-size);
      color: var(--color-on-surface-variant);
      user-select: none;
      pointer-events: none;
    }
    .ctx-menu > .ctx-menu-separator, .ctx-menu.ctx-menu-separator {
      min-block-size: auto;
      block-size: 1px;
      margin: 0.125rem 0.375rem;
      padding: 0;
      background-color: var(--color-outline-variant);
      opacity: 0.3;
      pointer-events: none;
    }
    .ctx-menu {
      /*
       * \`.grid-rows\` applies subgrid + place(center) to children, which centers
       * label text per row. Context menus must stay flex rows with start-aligned labels.
       */
    }
    .ctx-menu.grid-rows {
      display: flex !important;
      flex-direction: column;
      align-items: stretch;
      grid-template-columns: unset !important;
      grid-auto-rows: unset !important;
    }
    .ctx-menu.grid-rows > *:not(.ctx-menu-separator) {
      display: flex !important;
      flex-flow: row nowrap !important;
      align-items: center !important;
      justify-content: flex-start !important;
      grid-column: unset !important;
      grid-row: unset !important;
      grid-template-columns: unset !important;
      grid-template-rows: unset !important;
      place-content: unset !important;
      place-items: unset !important;
    }
    .ux-anchor {
      --shift-x: var(--client-x, 0px);
      --shift-y: var(--client-y, 0px);
      --translate-x: round(nearest, min(0px, calc(100cqi - (100% + var(--shift-x, 0px)))), calc(1px / var(--pixel-ratio, 1))) !important;
      --translate-y: round(nearest, min(0px, calc(100cqb - (100% + var(--shift-y, 0px)))), calc(1px / var(--pixel-ratio, 1))) !important;
      inset-inline-start: max(var(--shift-x), 0px);
      inset-block-start: max(var(--shift-y), var(--status-bar-padding, 0px));
      inset-inline-end: auto;
      inset-block-end: auto;
      direction: ltr;
      writing-mode: horizontal-tb;
      translate: 0% 0% 0%;
      transform: none;
    }
    .component-loading,
    .component-error {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      gap: 1rem;
      color: var(--text-secondary, light-dark(#666, #aaa));
    }
    .component-loading .loading-spinner {
      inline-size: 2rem;
      block-size: 2rem;
      border: 2px solid var(--border, light-dark(#ddd, #444));
      border-block-start: 2px solid var(--primary, light-dark(#007bff, #5fa8ff));
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    .component-error {
      text-align: center;
    }
    .component-error h3 {
      margin: 0;
      color: var(--error, light-dark(#dc3545, #ff6b6b));
    }
    .component-error p {
      margin: 0;
    }
    ui-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--icon-size, 1.25rem);
      block-size: var(--icon-size, 1.25rem);
      min-inline-size: var(--icon-size, 1.25rem);
      min-block-size: var(--icon-size, 1.25rem);
      color: currentColor;
      fill: currentColor;
      flex-shrink: 0;
      vertical-align: middle;
      opacity: 1;
      visibility: visible;
      /* When a parent uses font-size: 0 for layout, keep raster/mask math stable */
      font-size: 1rem;
    }
    ui-icon svg,
    ui-icon img {
      inline-size: 100%;
      block-size: 100%;
      color: inherit;
      fill: currentColor;
    }
    :is(button, .btn) > ui-icon {
      color: inherit;
    }
    .file-picker {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-block-size: 300px;
      padding: 2rem;
      text-align: center;
    }
    .file-picker .file-picker-header {
      margin-block-end: 2rem;
    }
    .file-picker .file-picker-header h2 {
      margin: 0 0 0.5rem 0;
      color: var(--color-on-surface);
      font-size: 1.5rem;
      font-weight: 600;
    }
    .file-picker .file-picker-header p {
      margin: 0;
      color: var(--color-on-surface-variant);
      font-size: 0.9rem;
    }
    .file-picker .file-picker-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
      margin-block-end: 2rem;
    }
    .file-picker .file-picker-actions .btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border: 1px solid transparent;
      border-radius: var(--radius-md);
      font-weight: 500;
      transition: all 0.2s ease;
    }
    .file-picker .file-picker-actions .btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
    .file-picker .file-picker-actions .btn.btn-primary {
      background: var(--color-primary);
      color: var(--color-on-primary);
      border-color: var(--color-primary);
    }
    .file-picker .file-picker-actions .btn:not(.btn-primary) {
      background: var(--color-surface-container);
      color: var(--color-on-surface);
      border-color: var(--color-outline-variant);
    }
    .file-picker .file-picker-info {
      max-inline-size: 400px;
    }
    .file-picker .file-picker-info p {
      margin: 0.25rem 0;
      font-size: 0.85rem;
      color: var(--color-on-surface-variant);
    }
    .file-picker .file-picker-info p strong {
      color: var(--color-on-surface);
    }
  }
}
/*
 * MAP:modules/projects/veela.css/src/scss/basic/_core-layout.scss
 */
@layer layout {
  @media screen {
    :root, :host, :scope, :where(body) {
      pointer-events: auto;
      transition-behavior: allow-discrete;
      interpolate-size: allow-keywords;
      content-visibility: auto;
      --keyboard-inset-bottom: calc(max(env(keyboard-inset-bottom, 0px), 0px) / max(var(--zoom, 1), 0.125));
      --keyboard-inset-height: calc(max(env(keyboard-inset-height, 0px), 0px) / max(var(--zoom, 1), 0.125));
      /* INVARIANT: fill the large viewport; \`min(screen, 100lv*)\` undershoots Android availHeight. */
      --screen-fit-inline: max(var(--screen-width, 0px), var(--lv-width, 0px), 100lvi);
      --screen-fit-block: max(var(--screen-height, 0px), var(--lv-height, 0px), 100lvb);
    }
    :root, :scope, :host {
      --scale: 1;
      --translate-x: 0px;
      --translate-y: 0px;
    }
    :root, :root :where(*), :scope, :scope :where(*), :host, :host :where(*) {
      --scale: 1;
      --translate-x: 0px;
      --translate-y: 0px;
    }
    :root, :where(html) {
      translate: none;
      transform: none;
      margin: 0px;
      padding: 0px;
      border: none 0px transparent;
      outline: none 0px transparent;
      background-color: transparent;
      container-type: size;
      container-name: html root;
      contain: none;
      overflow: visible;
      position: fixed;
      inset: 0px;
      inset-block-end: auto;
      min-inline-size: var(--screen-fit-inline, 100lvi);
      min-block-size: var(--screen-fit-block, 100lvb);
      inline-size: stretch;
      block-size: var(--screen-fit-block, 100lvb);
      max-inline-size: var(--screen-fit-inline, 100lvi) !important;
      /* WHY: never \`min(100%, …)\` on \`position: fixed\` html (visual viewport / IME). */
      max-block-size: var(--screen-fit-block, 100lvb) !important;
      overflow-anchor: none;
      place-content: start;
      place-items: start;
      place-self: start;
      line-height: normal;
      flex-direction: column;
      display: flex;
    }
    :where(body) {
      translate: none;
      transform: none;
      margin: 0px;
      padding: 0px;
      border: none 0px transparent;
      outline: none 0px transparent;
      font-size: var(--text-base, 0.9rem);
      overflow: visible;
      position: relative;
      pointer-events: auto;
      inset: auto;
      display: inline flex;
      place-content: start;
      place-items: start;
      place-self: start;
      background-color: transparent;
      container-name: body;
      container-type: size;
      contain: strict;
      min-inline-size: 0px;
      min-block-size: 0px;
      inline-size: stretch;
      block-size: stretch;
      max-inline-size: var(--screen-fit-inline, 100lvi);
      max-block-size: var(--screen-fit-block, 100lvb);
    }
    :where(body) > :where(#app, #container, #root, .root) {
      inline-size: stretch;
      block-size: stretch;
      min-inline-size: 0px;
      min-block-size: 0px;
      max-inline-size: var(--screen-fit-inline, 100lvi);
      max-block-size: var(--screen-fit-block, 100lvb);
      background-color: transparent;
      border: none 0px transparent;
      outline: none 0px transparent;
    }
    :where(body) > :where(*) {
      max-inline-size: var(--screen-fit-inline, 100lvi);
      max-block-size: var(--screen-fit-block, 100lvb);
    }
    :root, :host, :scope, :where(body) {
      pointer-events: auto;
      transition-behavior: allow-discrete;
      interpolate-size: allow-keywords;
      content-visibility: auto;
      --keyboard-inset-bottom: calc(max(env(keyboard-inset-bottom, 0px), 0px) / max(var(--zoom, 1), 0.125));
      --keyboard-inset-height: calc(max(env(keyboard-inset-height, 0px), 0px) / max(var(--zoom, 1), 0.125));
      /* INVARIANT: fill the large viewport; \`min(screen, 100lv*)\` undershoots Android availHeight. */
      --screen-fit-inline: max(var(--screen-width, 0px), var(--lv-width, 0px), 100lvi);
      --screen-fit-block: max(var(--screen-height, 0px), var(--lv-height, 0px), 100lvb);
    }
    :root, :scope, :host {
      --scale: 1;
      --translate-x: 0px;
      --translate-y: 0px;
    }
    :root, :root :where(*), :scope, :scope :where(*), :host, :host :where(*) {
      --scale: 1;
      --translate-x: 0px;
      --translate-y: 0px;
    }
    :root, :where(html) {
      translate: none;
      transform: none;
      margin: 0px;
      padding: 0px;
      border: none 0px transparent;
      outline: none 0px transparent;
      background-color: transparent;
      container-type: size;
      container-name: html root;
      contain: none;
      overflow: visible;
      position: fixed;
      inset: 0px;
      inset-block-end: auto;
      min-inline-size: var(--screen-fit-inline, 100lvi);
      min-block-size: var(--screen-fit-block, 100lvb);
      inline-size: stretch;
      block-size: var(--screen-fit-block, 100lvb);
      max-inline-size: var(--screen-fit-inline, 100lvi) !important;
      /* WHY: never \`min(100%, …)\` on \`position: fixed\` html (visual viewport / IME). */
      max-block-size: var(--screen-fit-block, 100lvb) !important;
      overflow-anchor: none;
      place-content: start;
      place-items: start;
      place-self: start;
      line-height: normal;
      flex-direction: column;
      display: flex;
    }
    :where(body) {
      translate: none;
      transform: none;
      margin: 0px;
      padding: 0px;
      border: none 0px transparent;
      outline: none 0px transparent;
      font-size: var(--text-base, 0.9rem);
      overflow: visible;
      position: relative;
      pointer-events: auto;
      inset: auto;
      display: inline flex;
      place-content: start;
      place-items: start;
      place-self: start;
      background-color: transparent;
      container-name: body;
      container-type: size;
      contain: strict;
      min-inline-size: 0px;
      min-block-size: 0px;
      inline-size: stretch;
      block-size: stretch;
      max-inline-size: var(--screen-fit-inline, 100lvi);
      max-block-size: var(--screen-fit-block, 100lvb);
    }
    :where(body) > :where(#app, #container, #root, .root) {
      inline-size: stretch;
      block-size: stretch;
      min-inline-size: 0px;
      min-block-size: 0px;
      max-inline-size: var(--screen-fit-inline, 100lvi);
      max-block-size: var(--screen-fit-block, 100lvb);
    }
    :where(body) > :where(*) {
      max-inline-size: var(--screen-fit-inline, 100lvi);
      max-block-size: var(--screen-fit-block, 100lvb);
    }
    /*
     * INVARIANT: wallpaper / html stay on \`--lv-height\`. Do not follow
     * \`--vv-offset-top\` or \`--vv-height\` — that slides the desktop with the IME.
     * Chrome pin is visualViewport.scrollTo(0) in Viewport.ts.
     */
    :root[data-vk-open],
    html[data-vk-open] {
      overflow: hidden !important;
      overscroll-behavior: none;
    }
    html[data-vk-open] :where(body) {
      overflow: hidden !important;
      overscroll-behavior: none;
    }
  }
}
@function --hsv(--src-color <color>) returns <color> {
  result: hsl(from var(--src-color, black) h calc(calc((calc(l / 100) - calc(calc(l / 100) * (1 - calc(s / 100) / 2))) / clamp(0.0001, min(calc(calc(l / 100) * (1 - calc(s / 100) / 2)), calc(1 - calc(calc(l / 100) * (1 - calc(s / 100) / 2)))), 1)) * 100) calc(calc(calc(l / 100) * (1 - calc(s / 100) / 2)) * 100) / alpha);
}
@function --get-oriented-size-num(--orient <number>: 0, --osx <number>: 0, --osy <number>: 0, --axis-to-return <number>: 0 ) returns <number> {
  --go-orient: round(nearest, var(--orient, 0), 1);
  --go-axis: clamp(0, round(nearest, var(--axis-to-return, 0), 1), 1);
  --go-axis-inline: calc(1 - var(--go-axis, 0));
  --go-axis-block: var(--go-axis, 0);
  --go-swap-raw: mod(var(--go-orient), 2);
  --go-swap: clamp(0, round(nearest, var(--go-swap-raw), 1), 1);
  --go-swap-inline: calc(1 - var(--go-swap, 0));
  --go-primary: var(--osx, 0);
  --go-secondary: var(--osy, 0);
  --go-inline: calc(
      var(--go-primary) * var(--go-swap-inline) +
      var(--go-secondary) * var(--go-swap)
  );
  --go-block: calc(
      var(--go-secondary) * var(--go-swap-inline) +
      var(--go-primary) * var(--go-swap)
  );
  result: calc(var(--go-inline) * var(--go-axis-inline) + var(--go-block) * var(--go-axis-block));
}
@function --get-oriented-size(--orient <number>: 0, --osx <length-percentage>: 0px, --osy <length-percentage>: 0px, --axis-to-return <number>: 0 ) returns <length-percentage> {
  --go-orient: mod(round(nearest, var(--orient, 0), 1), 4);
  --go-axis: clamp(0, round(nearest, var(--axis-to-return, 0), 1), 1);
  --go-axis-inline: calc(1 - var(--go-axis, 0));
  --go-axis-block: var(--go-axis, 0);
  --go-swap-raw: mod(var(--go-orient, 0), 2);
  --go-swap: clamp(0, round(nearest, var(--go-swap-raw, 0), 1), 1);
  --go-swap-inline: calc(1 - var(--go-swap, 0));
  --go-primary: var(--osx, 0px);
  --go-secondary: var(--osy, 0px);
  --go-inline: calc(var(--go-primary) * var(--go-swap-inline) + var(--go-secondary) * var(--go-swap));
  --go-block: calc(var(--go-secondary) * var(--go-swap-inline) + var(--go-primary) * var(--go-swap));
  result: calc(var(--go-inline) * var(--go-axis-inline) + var(--go-block) * var(--go-axis-block));
}
@function --get-oriented-vector(--orient <number>: 0, --ocx <length-percentage>: 0px, --ocy <length-percentage>: 0px, --axis-to-return <number>: 0 ) returns <length-percentage> {
  --go-orient: mod(round(nearest, var(--orient, 0), 1), 4);
  --go-axis: clamp(0, round(nearest, var(--axis-to-return, 0), 1), 1);
  --go-axis-inline: calc(1 - var(--go-axis, 0));
  --go-axis-block: var(--go-axis, 0);
  --go-swap-raw: mod(var(--go-orient, 0), 2);
  --go-swap: clamp(0, round(nearest, var(--go-swap-raw, 0), 1), 1);
  --go-swap-inline: calc(1 - var(--go-swap, 0));
  --go-primary-direct: var(--ocx, 0px);
  --go-secondary-direct: var(--ocy, 0px);
  --go-inline-direct: calc(
      var(--go-primary-direct) * var(--go-swap-inline) +
      var(--go-secondary-direct) * var(--go-swap)
  );
  --go-block-direct: calc(
      var(--go-secondary-direct) * var(--go-swap-inline) +
      var(--go-primary-direct) * var(--go-swap)
  );
  --go-inline-inverted: calc(0px - var(--go-inline-direct));
  --go-block-inverted: calc(0px - var(--go-block-direct));
  --go-rev-inline: clamp(0, calc(var(--go-orient) - 1), 1);
  --go-rev-block: clamp(0, calc((1 - abs(calc(var(--go-orient) - 1.5))) * 2), 1);
  --go-inline: calc(var(--go-inline-direct) * (1 - var(--go-rev-inline)) + var(--go-inline-inverted) * var(--go-rev-inline));
  --go-block: calc(var(--go-block-direct) * (1 - var(--go-rev-block)) + var(--go-block-inverted) * var(--go-rev-block));
  result: calc(var(--go-inline) * var(--go-axis-inline) + var(--go-block) * var(--go-axis-block));
}
@function --get-oriented-coord-num(--orient <number>: 0, --ocx <number>: 0, --ocy <number>: 0, --osx <number>: 0, --osy <number>: 0, --axis-to-return <number>: 0 ) returns <number> {
  --go-orient: mod(round(nearest, var(--orient, 0), 1), 4);
  --go-axis: clamp(0, round(nearest, var(--axis-to-return, 0), 1), 1);
  --go-axis-inline: calc(1 - var(--go-axis, 0));
  --go-axis-block: var(--go-axis, 0);
  --go-swap-raw: mod(var(--go-orient, 0), 2);
  --go-swap: clamp(0, round(nearest, var(--go-swap-raw, 0), 1), 1);
  --go-swap-inline: calc(1 - var(--go-swap, 0));
  --go-primary-direct: var(--ocx, 0);
  --go-secondary-direct: var(--ocy, 0);
  --go-primary-size: var(--osx, 0);
  --go-secondary-size: var(--osy, 0);
  --go-inline-direct: calc(
      var(--go-primary-direct) * var(--go-swap-inline) +
      var(--go-secondary-direct) * var(--go-swap)
  );
  --go-block-direct: calc(
      var(--go-secondary-direct) * var(--go-swap-inline) +
      var(--go-primary-direct) * var(--go-swap)
  );
  --go-inline-size: calc(
      var(--go-primary-size) * var(--go-swap-inline) +
      var(--go-secondary-size) * var(--go-swap)
  );
  --go-block-size: calc(
      var(--go-secondary-size) * var(--go-swap-inline) +
      var(--go-primary-size) * var(--go-swap)
  );
  --go-inline-inverted: calc(
      var(--go-inline-size, calc(var(--go-inline-direct) + var(--go-inline-direct))) -
      var(--go-inline-direct)
  );
  --go-block-inverted: calc(
      var(--go-block-size, calc(var(--go-block-direct) + var(--go-block-direct))) -
      var(--go-block-direct)
  );
  --go-rev-inline: clamp(0, calc(var(--go-orient) - 1), 1);
  --go-rev-block: clamp(
      0,
      calc((1 - abs(calc(var(--go-orient) - 1.5))) * 2),
      1
  );
  --go-inline: calc(
      var(--go-inline-direct) * (1 - var(--go-rev-inline)) +
      var(--go-inline-inverted) * var(--go-rev-inline)
  );
  --go-block: calc(
      var(--go-block-direct) * (1 - var(--go-rev-block)) +
      var(--go-block-inverted) * var(--go-rev-block)
  );
  result: calc(var(--go-inline) * var(--go-axis-inline) + var(--go-block) * var(--go-axis-block));
}
@function --get-oriented-coordinate(--orient <number>: 0, --ocx <length-percentage>: 0px, --ocy <length-percentage>: 0px, --osx <length-percentage>: 0px, --osy <length-percentage>: 0px, --axis-to-return <number>: 0 ) returns <length-percentage> {
  --go-orient: mod(round(nearest, var(--orient, 0), 1), 4);
  --go-axis: clamp(0, round(nearest, var(--axis-to-return, 0), 1), 1);
  --go-axis-inline: calc(1 - var(--go-axis, 0));
  --go-axis-block: var(--go-axis, 0);
  --go-swap-raw: mod(var(--go-orient, 0), 2);
  --go-swap: clamp(0, round(nearest, var(--go-swap-raw, 0), 1), 1);
  --go-swap-inline: calc(1 - var(--go-swap, 0));
  --go-primary-direct: var(--ocx, 0px);
  --go-secondary-direct: var(--ocy, 0px);
  --go-primary-size: var(--osx, 0px);
  --go-secondary-size: var(--osy, 0px);
  --go-inline-direct: calc(
      var(--go-primary-direct) * var(--go-swap-inline) +
      var(--go-secondary-direct) * var(--go-swap)
  );
  --go-block-direct: calc(
      var(--go-secondary-direct) * var(--go-swap-inline) +
      var(--go-primary-direct) * var(--go-swap)
  );
  --go-inline-size: calc(
      var(--go-primary-size) * var(--go-swap-inline) +
      var(--go-secondary-size) * var(--go-swap)
  );
  --go-block-size: calc(
      var(--go-secondary-size) * var(--go-swap-inline) +
      var(--go-primary-size) * var(--go-swap)
  );
  --go-inline-inverted: calc(
      var(--go-inline-size, calc(var(--go-inline-direct) + var(--go-inline-direct))) -
      var(--go-inline-direct)
  );
  --go-block-inverted: calc(
      var(--go-block-size, calc(var(--go-block-direct) + var(--go-block-direct))) -
      var(--go-block-direct)
  );
  --go-rev-inline: clamp(0, calc(var(--go-orient) - 1), 1);
  --go-rev-block: clamp(
      0,
      calc((1 - abs(calc(var(--go-orient) - 1.5))) * 2),
      1
  );
  --go-inline: calc(
      var(--go-inline-direct) * (1 - var(--go-rev-inline)) +
      var(--go-inline-inverted) * var(--go-rev-inline)
  );
  --go-block: calc(
      var(--go-block-direct) * (1 - var(--go-rev-block)) +
      var(--go-block-inverted) * var(--go-rev-block)
  );
  result: calc(var(--go-inline) * var(--go-axis-inline) + var(--go-block) * var(--go-axis-block));
}
/*
 * Filename: _orientbox.scss
 * FullPath: modules/projects/fl.ui/src/styles/ui/_orientbox.scss
 * Reason for changes: Restore Veela viewport import (typo viewrt→interact/viewport) and fix stray brace after merge mess.
 */
@layer layout {
  .ui-orientbox {
    --cs-size-x: 100cqi;
    --cs-size-y: 100cqb;
  }
  .ui-orientbox {
    --in-orient-base: round(nearest, var(--orient, 0), 1);
    --in-rev-cond-x: clamp(0, calc(var(--in-orient-base, 0) - 1), 1);
    --in-rev-cond-y: clamp(0, calc((1 - abs(calc(var(--in-orient-base, 0) - 1.5))) * 2), 1);
    --in-swap-cond: css-rem(var(--orient, 0), 2);
    --in-rev-vx: calc(var(--in-rev-cond-x, 1) * -2 + 1);
    --in-rev-vy: calc(var(--in-rev-cond-y, 1) * -2 + 1);
  }
  .ui-orientbox {
    --os-size-x: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-size-x, 100cqi), var(--cs-size-y, 100cqb), 0);
    --os-size-y: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-size-x, 100cqb), var(--cs-size-y, 100cqi), 1);
    --os-self-size-x: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-self-size-x, 100%), var(--cs-self-size-y, 100%), 0);
    --os-self-size-y: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-self-size-x, 100%), var(--cs-self-size-y, 100%), 1);
  }
  .ui-orientbox {
    --cs-inset-x: --get-oriented-coordinate(var(--orient, 0), var(--os-inset-x, 0px), var(--os-inset-y, 0px), var(--os-size-x, 100cqi), var(--os-size-y, 100cqb), 0);
    --cs-inset-y: --get-oriented-coordinate(var(--orient, 0), var(--os-inset-x, 0px), var(--os-inset-y, 0px), var(--os-size-x, 100cqi), var(--os-size-y, 100cqb), 1);
    --cs-drag-x: --get-oriented-vector(var(--orient, 0), var(--os-drag-x, 0px), var(--os-drag-y, 0px), 0);
    --cs-drag-y: --get-oriented-vector(var(--orient, 0), var(--os-drag-x, 0px), var(--os-drag-y, 0px), 1);
  }
  .ui-orientbox {
    --cs-size-x: 100cqi;
    --cs-size-y: 100cqb;
    position: relative;
    container-type: size !important;
    contain: strict !important;
    background-color: transparent;
    inset: 0px;
    grid-column: 1/-1;
    grid-row: 1/-1;
    place-self: start;
    min-inline-size: 0px;
    min-block-size: 0px;
    inline-size: stretch;
    block-size: stretch;
    pointer-events: none;
    zoom: max(var(--zoom, 1), 0.125);
    font-size: 16px;
    writing-mode: horizontal-tb !important;
    direction: ltr !important;
    /* WHY: IME must overlay — do not cap to shrinking \`--vv-height\` / \`100dvb\`. */
    max-inline-size: min(100%, min(100cqi, 100lvi), var(--lv-width, 100lvi)) !important;
    max-block-size: min(100%, min(100cqb, 100lvb), var(--lv-height, 100lvb)) !important;
    /*outline-color: oklch(from var(--on-surface-color) l c h / 0.1);
    outline-width: 1px;
    outline-style: solid;
    outline-offset: -1px;*/
    border-radius: var(--radius-lg);
  }
  .ui-orientbox {
    --zoom: max(var(--scaling, 1), 0.125);
    --zpx: calc(1px / max(var(--zoom, 1), 0.125));
    --ppx: calc(1px / max(var(--pixel-ratio, 1), 0.125));
  }
  .ui-orientbox > :where(*), .ui-orientbox :where(ui-frame, .u2-grid-item, ui-modal, [is=ui-orientbox], [is=ui-gridbox], [is=ui-orientbox] > :where(*), [is=ui-gridbox] > :where(*), .ui-gridlayout, .ui-gridlayout > :where(*)) {
    --in-orient-base: round(nearest, var(--orient, 0), 1);
    --in-rev-cond-x: clamp(0, calc(var(--in-orient-base, 0) - 1), 1);
    --in-rev-cond-y: clamp(0, calc((1 - abs(calc(var(--in-orient-base, 0) - 1.5))) * 2), 1);
    --in-swap-cond: css-rem(var(--orient, 0), 2);
    --in-rev-vx: calc(var(--in-rev-cond-x, 1) * -2 + 1);
    --in-rev-vy: calc(var(--in-rev-cond-y, 1) * -2 + 1);
  }
  .ui-orientbox > :where(*), .ui-orientbox :where(ui-frame, .u2-grid-item, ui-modal, [is=ui-orientbox], [is=ui-gridbox], [is=ui-orientbox] > :where(*), [is=ui-gridbox] > :where(*), .ui-gridlayout, .ui-gridlayout > :where(*)) {
    --os-size-x: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-size-x, 100cqi), var(--cs-size-y, 100cqb), 0);
    --os-size-y: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-size-x, 100cqb), var(--cs-size-y, 100cqi), 1);
    --os-self-size-x: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-self-size-x, 100%), var(--cs-self-size-y, 100%), 0);
    --os-self-size-y: --get-oriented-size(mod(4 - var(--orient, 0), 4), var(--cs-self-size-x, 100%), var(--cs-self-size-y, 100%), 1);
  }
  .ui-orientbox > :where(*), .ui-orientbox :where(ui-frame, .u2-grid-item, ui-modal, [is=ui-orientbox], [is=ui-gridbox], [is=ui-orientbox] > :where(*), [is=ui-gridbox] > :where(*), .ui-gridlayout, .ui-gridlayout > :where(*)) {
    --cs-inset-x: --get-oriented-coordinate(var(--orient, 0), var(--os-inset-x, 0px), var(--os-inset-y, 0px), var(--os-size-x, 100cqi), var(--os-size-y, 100cqb), 0);
    --cs-inset-y: --get-oriented-coordinate(var(--orient, 0), var(--os-inset-x, 0px), var(--os-inset-y, 0px), var(--os-size-x, 100cqi), var(--os-size-y, 100cqb), 1);
    --cs-drag-x: --get-oriented-vector(var(--orient, 0), var(--os-drag-x, 0px), var(--os-drag-y, 0px), 0);
    --cs-drag-y: --get-oriented-vector(var(--orient, 0), var(--os-drag-x, 0px), var(--os-drag-y, 0px), 1);
  }
  .ui-orientbox .center-self {
    inset: var(--cs-inset-y, 0px) auto auto var(--cs-inset-x, 0px);
    transform-origin: 0% 0%;
    transform: translate3d(round(nearest, var(--cs-drag-x, 0px), 1px / var(--pixel-ratio, 1)), round(nearest, var(--cs-drag-y, 0px), 1px / var(--pixel-ratio, 1)), 0) scale3d(var(--scale, 1), var(--scale, 1), var(--scale, 1)) translate3d(round(nearest, calc(var(--translate-x, 0px) - 50%), 1px / var(--pixel-ratio, 1)), round(nearest, calc(var(--translate-y, 0px) - 50%), 1px / var(--pixel-ratio, 1)), 0);
    place-self: center;
  }
  .ui-orientbox .fixed {
    inset: var(--cs-inset-y, 0px) auto auto var(--cs-inset-x, 0px);
    position: fixed !important;
  }
  .ui-orientbox .absolute {
    inset: var(--cs-inset-y, 0px) auto auto var(--cs-inset-x, 0px);
    position: absolute !important;
  }
  .native-portrait-optimized {
    --in-swap-cond: 0;
  }
  @media (orientation: portrait) {
    .native-portrait-optimized {
      --in-swap-cond: 0;
    }
  }
  @media (orientation: landscape) {
    .native-portrait-optimized {
      --in-swap-cond: 1;
    }
  }
}
@property --item-size {
  syntax: "<length-percentage>";
  inherits: true;
  initial-value: 100%;
}
@layer layout {
  .ui-gridlayout {
    --os-layout-c: var(--layout-c, 4);
    --os-layout-r: var(--layout-r, 8);
    --cs-layout-c: --get-oriented-size-num(var(--orient, 0), var(--os-layout-c, 4), var(--os-layout-r, 8), 0);
    --cs-layout-r: --get-oriented-size-num(var(--orient, 0), var(--os-layout-c, 4), var(--os-layout-r, 8), 1);
  }
  .ui-gridlayout {
    --c-gap: clamp(min(1rem, 8cqmin), min(calc(8cqmin / min(var(--layout-c, 4), var(--layout-r, 8))), calc(6cqmax / max(var(--layout-c, 4), var(--layout-r, 8)))), min(4rem, 16cqmin));
    --r-gap: clamp(min(1rem, 8cqmin), min(calc(8cqmin / min(var(--layout-c, 4), var(--layout-r, 8))), calc(6cqmax / max(var(--layout-c, 4), var(--layout-r, 8)))), min(4rem, 16cqmin));
    --sd-inherit-layout-c: var(--layout-c, 4);
    --sd-inherit-layout-r: var(--layout-r, 8);
    --sd-inherit-cs-layout-c: var(--cs-layout-c, var(--layout-c, 4));
    --sd-inherit-cs-layout-r: var(--cs-layout-r, var(--layout-r, 8));
  }
  .ui-gridlayout {
    display: block grid !important;
    position: relative !important;
    container-name: u2-grid;
    zoom: 1;
    direction: ltr;
    pointer-events: none !important;
    background-color: transparent;
    inline-size: stretch;
    block-size: stretch;
    container-type: normal !important;
    overflow: visible !important;
    contain: none !important;
    padding: 0px !important;
    gap: 0px !important;
    max-inline-size: min(100%, min(100cqi, 100dvi)) !important;
    max-block-size: min(100%, min(100cqb, 100dvb)) !important;
    box-sizing: border-box !important;
    grid-template-columns: repeat(round(nearest, var(--cs-layout-c, 4), 1), minmax(0px, 1fr)) !important;
    grid-template-rows: repeat(round(nearest, var(--cs-layout-r, 8), 1), minmax(0px, 1fr)) !important;
    /*justify-content: safe start !important;
    align-content: safe start !important;
    justify-items: safe start !important;
    align-items: safe start !important;*/
    place-content: center !important;
    place-items: center !important;
    text-align: center !important;
    grid-row: 1/-1;
    grid-column: 1/-1;
  }
  .ui-gridlayout {
    /* WHY: Exclude launcher label captions (\`[data-layer="labels"]\`) — \`aspect-ratio: 1/1\` on \`span\` mis-sizes ellipsis pills. */
  }
  .ui-gridlayout .ui-ws-item:not([data-layer=labels]) span:not(.ui-ws-item-caption) {
    pointer-events: none;
    aspect-ratio: 1/1;
    inline-size: fit-content;
    block-size: fit-content;
    display: inline;
  }
  .ui-gridlayout .ui-ws-item {
    cursor: pointer;
    user-select: none;
    pointer-events: auto;
  }
  .ui-gridlayout .ui-ws-item:active, .ui-gridlayout .ui-ws-item:has(:active) {
    will-change: inset, translate, transform, opacity, z-index;
    cursor: grabbing;
  }
  .ui-gridlayout > :where(*) {
    /* WHY: \`v2-coord-num\` maps logical \`--cell-x\`/\`--cell-y\` into physical \`cs-grid-*\` using \`--orient\` from the launcher / \`ui-orientbox\` host; without inherit, items see initial \`0\` and placement ignores rotation. */
  }
  .ui-gridlayout > :where(*) {
    --orient: inherit;
  }
  .ui-gridlayout > :where(*) {
    --cs-sw-unit-x: calc(var(--cs-size-x, 100cqi) / var(--cs-layout-c, 1));
    --cs-sw-unit-y: calc(var(--cs-size-y, 100cqb) / var(--cs-layout-r, 1));
  }
  .ui-gridlayout > :where(*) {
    --cs-transition-c: 0px;
    --cs-transition-r: 0px;
  }
  .ui-gridlayout > :where(*)[data-dragging] {
    --cs-transition-c: calc((var(--rv-grid-c, 0) - var(--cs-grid-c, 0)) * var(--cs-sw-unit-x, 1px));
    --cs-transition-r: calc((var(--rv-grid-r, 0) - var(--cs-grid-r, 0)) * var(--cs-sw-unit-y, 1px));
  }
  .ui-gridlayout > :where(*) {
    --p-cell-x: var(--cell-x);
    --p-cell-y: var(--cell-y);
    --f-col: clamp(1, var(--layout-c, 4), 16);
    --f-row: clamp(1, var(--layout-r, 8), 16);
    --grid-c: clamp(0, var(--cell-x), var(--f-col) - 1);
    --grid-r: clamp(0, var(--cell-y), var(--f-row) - 1);
    --p-grid-c: clamp(0, var(--p-cell-x), var(--f-col) - 1);
    --p-grid-r: clamp(0, var(--p-cell-y), var(--f-row) - 1);
    --fc-cell-x: clamp(0, var(--cs-grid-c, 0), var(--f-col) - 1);
    --fc-cell-y: clamp(0, var(--cs-grid-r, 0), var(--f-row) - 1);
    --fp-cell-x: clamp(0, var(--cs-p-grid-c, 0), var(--f-col) - 1);
    --fp-cell-y: clamp(0, var(--cs-p-grid-r, 0), var(--f-row) - 1);
    --dir-x: calc(var(--cs-grid-c, 0) - var(--cs-p-grid-c, 0));
    --dir-y: calc(var(--cs-grid-r, 0) - var(--cs-p-grid-r, 0));
  }
  .ui-gridlayout > :where(*) {
    --rv-grid-c: var(--cs-grid-c, 1);
    --rv-grid-r: var(--cs-grid-r, 1);
  }
  .ui-gridlayout > :where(*)[data-dragging] {
    --rv-grid-c: var(--cs-p-grid-c, 1);
    --rv-grid-r: var(--cs-p-grid-r, 1);
  }
  .ui-gridlayout > :where(*) {
    --os-grid-c: var(--grid-c, 1);
    --os-grid-r: var(--grid-r, 1);
    --cs-grid-c: --get-oriented-coord-num(var(--orient, 0), var(--os-grid-c, 1), var(--os-grid-r, 1), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 0);
    --cs-grid-r: --get-oriented-coord-num(var(--orient, 0), var(--os-grid-c, 1), var(--os-grid-r, 1), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 1);
  }
  .ui-gridlayout > :where(*) {
    --os-p-grid-c: var(--p-cell-x, 0);
    --os-p-grid-r: var(--p-cell-y, 0);
    --cs-p-grid-c: --get-oriented-coord-num(var(--orient, 0), var(--os-p-grid-c, 0), var(--os-p-grid-r, 0), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 0);
    --cs-p-grid-r: --get-oriented-coord-num(var(--orient, 0), var(--os-p-grid-c, 0), var(--os-p-grid-r, 0), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 1);
  }
  .ui-gridlayout > :where(*) {
    --ox-c-unit: calc(var(--os-size-x, 100cqi) / var(--os-layout-c, 1));
    --ox-r-unit: calc(var(--os-size-y, 100cqb) / var(--os-layout-r, 1));
    --os-inset-x: calc((var(--grid-c, 1) + 0.5) * var(--ox-c-unit, 1px));
    --os-inset-y: calc((var(--grid-r, 1) + 0.5) * var(--ox-r-unit, 1px));
  }
  .ui-gridlayout > :where(*) {
    --f-col: clamp(1, var(--sd-inherit-layout-c, var(--layout-c, 4)), 16);
    --f-row: clamp(1, var(--sd-inherit-layout-r, var(--layout-r, 8)), 16);
  }
  .ui-gridlayout > :where(*) {
    --item-size: clamp(4rem, calc(100cqmax / min(var(--sd-inherit-cs-layout-c, var(--cs-layout-c, 4)), var(--sd-inherit-cs-layout-r, var(--cs-layout-r, 8)))), 5rem);
  }
  .ui-gridlayout > :where(*) :where(*) {
    --drag-x: 0;
    --drag-y: 0;
  }
  .ui-gridlayout > :where(*) {
    --drag-x: 0;
    --cs-drag-x: calc(var(--drag-x, 0) * 1px);
    --drag-y: 0;
    --cs-drag-y: calc(var(--drag-y, 0) * 1px);
  }
  .ui-gridlayout > :where(*):active, .ui-gridlayout > :where(*):has(:active), .ui-gridlayout > :where(*) *:active {
    will-change: transform;
  }
  .ui-gridlayout > :where(*) {
    grid-column: clamp(1, 1 + round(nearest, var(--cs-grid-c, 0), 1), var(--sd-inherit-cs-layout-c, var(--cs-layout-c, 4))) !important;
    grid-row: clamp(1, 1 + round(nearest, var(--cs-grid-r, 0), 1), var(--sd-inherit-cs-layout-r, var(--cs-layout-r, 8))) !important;
    cursor: pointer;
    position: relative !important;
    z-index: 1;
    transform-origin: 50% 50% !important;
    transform: translate3d(round(nearest, var(--cs-drag-x, 0px) + var(--cs-transition-c, 0px), 1px / var(--pixel-ratio, 1)), round(nearest, var(--cs-drag-y, 0px) + var(--cs-transition-r, 0px), 1px / var(--pixel-ratio, 1)), 0px) scale3d(var(--scale, 1), var(--scale, 1), var(--scale, 1)) translate3d(round(nearest, var(--translate-x, 0px), 1px / var(--pixel-ratio, 1)), round(nearest, var(--translate-y, 0px), 1px / var(--pixel-ratio, 1)), 0px) !important;
    translate: 0px 0px 0px !important;
    inset: auto !important;
    visibility: visible;
    zoom: 1;
    place-self: center !important;
    min-inline-size: fit-content;
    min-block-size: fit-content;
    inline-size: var(--item-size, stretch);
    block-size: var(--item-size, stretch);
    max-inline-size: var(--item-size, stretch);
    max-block-size: var(--item-size, stretch);
    pointer-events: none;
    touch-action: none;
    user-select: none;
    -webkit-user-drag: none;
    -moz-user-drag: none;
    overflow: visible;
    contain: none;
    isolation: isolate;
    border: none 0px transparent;
    outline: none 0px transparent;
  }
  .ui-gridlayout > :where(*), .ui-gridlayout > :where(*) > *, .ui-gridlayout > :where(*) span {
    --drag-distance: clamp(0, hypot(var(--dir-x, 0), var(--dir-y, 0)), 6);
    --drag-duration: clamp(96ms, calc(var(--drag-distance, 0) * 110ms + 70ms), 360ms);
    transition-behavior: allow-discrete;
    transition-property: opacity, background-color, color;
    transition-duration: var(--drag-duration);
    transition-timing-function: cubic-bezier(0.22, 0.8, 0.3, 1);
    transition-delay: 0ms;
    background-image: none;
    pointer-events: none;
    border: none 0px transparent;
    outline: none 0px transparent;
    box-shadow: none;
    touch-action: none;
    filter: none;
  }
  .ui-gridlayout > :where(*) {
    pointer-events: auto;
  }
  .ui-gridlayout > :where(*) span, .ui-gridlayout > :where(*).span, .ui-gridlayout > :where(*) ui-icon, .ui-gridlayout > :where(*).ui-icon, .ui-gridlayout > :where(*) label, .ui-gridlayout > :where(*).label {
    pointer-events: none;
  }
  .ui-gridlayout > :where(*) ui-icon {
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .ui-gridlayout > :where(*) {
      transition-duration: 0ms;
      transition-timing-function: linear;
    }
  }
  .ui-gridlayout > :where(*) > :where(*) {
    inline-size: stretch;
    block-size: stretch;
    max-inline-size: stretch;
    max-block-size: stretch;
    min-inline-size: 1px;
    min-block-size: 1px;
    grid-column: 1/-1;
    grid-row: 1/-1;
  }
  .ui-gridlayout.sd-grid--labels, .ui-gridlayout[data-layer=labels] {
    pointer-events: none !important;
    isolation: isolate;
    mix-blend-mode: normal;
  }
  .ui-gridlayout.sd-grid--labels > :where(*), .ui-gridlayout[data-layer=labels] > :where(*) {
    pointer-events: none;
  }
  .ui-gridlayout.sd-grid--labels > :where(.ui-ws-item-label), .ui-gridlayout[data-layer=labels] > :where(.ui-ws-item-label) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: clamp(0.1rem, 0.35cqmin, 0.35rem);
    inline-size: 100%;
    block-size: stretch;
    padding-block-start: clamp(0.25rem, 0.65cqmin, 0.65rem);
    color: color-mix(in oklch, var(--on-surface-color) 78%, transparent 22%);
    font-size: clamp(0.65rem, 1.35cqmin, 1rem);
    font-weight: 500;
    text-align: center;
    text-wrap: balance;
    letter-spacing: 0.015em;
    text-shadow: 0 1px 2px color-mix(in oklch, var(--surface-color) 35%, transparent), 0 0 0.35rem color-mix(in oklch, var(--surface-color) 15%, transparent);
    translate: 0 calc(clamp(0.25rem, 0.65cqmin, 0.65rem) + var(--cs-sw-unit-y, 0px));
  }
  .ui-gridlayout.sd-grid--labels > :where(.ui-ws-item-label) span, .ui-gridlayout[data-layer=labels] > :where(.ui-ws-item-label) span {
    pointer-events: none;
    user-select: none;
    max-inline-size: min(8ch, 100%);
    opacity: 0.9;
    contain: layout paint;
    content-visibility: auto;
    background-image: none;
  }
  .ui-gridlayout slot {
    isolation: auto !important;
    display: contents !important;
    overflow: visible !important;
    contain: none !important;
  }
  .ui-gridlayout ::slotted(*) {
    direction: inherit;
    writing-mode: inherit;
  }
}
@layer components {
  .ui-launcher-grid, .ui-speed-dial-grid {
    --os-layout-c: var(--layout-c, 4);
    --os-layout-r: var(--layout-r, 8);
    --cs-layout-c: --get-oriented-size-num(var(--orient, 0), var(--os-layout-c, 4), var(--os-layout-r, 8), 0);
    --cs-layout-r: --get-oriented-size-num(var(--orient, 0), var(--os-layout-c, 4), var(--os-layout-r, 8), 1);
  }
  .ui-launcher-grid, .ui-speed-dial-grid {
    display: grid;
    position: relative;
    container-type: size;
    box-sizing: border-box;
    inline-size: stretch;
    block-size: stretch;
    min-inline-size: 0px;
    min-block-size: 0px;
    pointer-events: none;
    gap: 0;
    place-content: center;
    place-items: center;
    --layout-c: 4;
    --layout-r: 8;
    --sd-inherit-layout-c: var(--layout-c, 4);
    --sd-inherit-layout-r: var(--layout-r, 8);
    --sd-inherit-cs-layout-c: var(--cs-layout-c, var(--layout-c, 4));
    --sd-inherit-cs-layout-r: var(--cs-layout-r, var(--layout-r, 8));
    grid-template-columns: repeat(var(--cs-layout-c, 4), minmax(0px, 1fr));
    grid-template-rows: repeat(var(--cs-layout-r, 8), minmax(0px, 1fr));
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    /* WHY: \`v2-coord-num\` maps logical \`--cell-x\`/\`--cell-y\` into physical \`cs-grid-*\` using \`--orient\` from the launcher / \`ui-orientbox\` host; without inherit, items see initial \`0\` and placement ignores rotation. */
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --orient: inherit;
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --cs-sw-unit-x: calc(var(--cs-size-x, 100cqi) / var(--cs-layout-c, 1));
    --cs-sw-unit-y: calc(var(--cs-size-y, 100cqb) / var(--cs-layout-r, 1));
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --cs-transition-c: 0px;
    --cs-transition-r: 0px;
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item])[data-dragging], .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item])[data-dragging] {
    --cs-transition-c: calc((var(--rv-grid-c, 0) - var(--cs-grid-c, 0)) * var(--cs-sw-unit-x, 1px));
    --cs-transition-r: calc((var(--rv-grid-r, 0) - var(--cs-grid-r, 0)) * var(--cs-sw-unit-y, 1px));
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --p-cell-x: var(--cell-x);
    --p-cell-y: var(--cell-y);
    --f-col: clamp(1, var(--layout-c, 4), 16);
    --f-row: clamp(1, var(--layout-r, 8), 16);
    --grid-c: clamp(0, var(--cell-x), var(--f-col) - 1);
    --grid-r: clamp(0, var(--cell-y), var(--f-row) - 1);
    --p-grid-c: clamp(0, var(--p-cell-x), var(--f-col) - 1);
    --p-grid-r: clamp(0, var(--p-cell-y), var(--f-row) - 1);
    --fc-cell-x: clamp(0, var(--cs-grid-c, 0), var(--f-col) - 1);
    --fc-cell-y: clamp(0, var(--cs-grid-r, 0), var(--f-row) - 1);
    --fp-cell-x: clamp(0, var(--cs-p-grid-c, 0), var(--f-col) - 1);
    --fp-cell-y: clamp(0, var(--cs-p-grid-r, 0), var(--f-row) - 1);
    --dir-x: calc(var(--cs-grid-c, 0) - var(--cs-p-grid-c, 0));
    --dir-y: calc(var(--cs-grid-r, 0) - var(--cs-p-grid-r, 0));
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --rv-grid-c: var(--cs-grid-c, 1);
    --rv-grid-r: var(--cs-grid-r, 1);
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item])[data-dragging], .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item])[data-dragging] {
    --rv-grid-c: var(--cs-p-grid-c, 1);
    --rv-grid-r: var(--cs-p-grid-r, 1);
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --os-grid-c: var(--grid-c, 1);
    --os-grid-r: var(--grid-r, 1);
    --cs-grid-c: --get-oriented-coord-num(var(--orient, 0), var(--os-grid-c, 1), var(--os-grid-r, 1), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 0);
    --cs-grid-r: --get-oriented-coord-num(var(--orient, 0), var(--os-grid-c, 1), var(--os-grid-r, 1), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 1);
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --os-p-grid-c: var(--p-cell-x, 0);
    --os-p-grid-r: var(--p-cell-y, 0);
    --cs-p-grid-c: --get-oriented-coord-num(var(--orient, 0), var(--os-p-grid-c, 0), var(--os-p-grid-r, 0), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 0);
    --cs-p-grid-r: --get-oriented-coord-num(var(--orient, 0), var(--os-p-grid-c, 0), var(--os-p-grid-r, 0), calc(var(--f-col, 1) - 1), calc(var(--f-row, 1) - 1), 1);
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --ox-c-unit: calc(var(--os-size-x, 100cqi) / var(--os-layout-c, 1));
    --ox-r-unit: calc(var(--os-size-y, 100cqb) / var(--os-layout-r, 1));
    --os-inset-x: calc((var(--grid-c, 1) + 0.5) * var(--ox-c-unit, 1px));
    --os-inset-y: calc((var(--grid-r, 1) + 0.5) * var(--ox-r-unit, 1px));
  }
  .ui-launcher-grid > :where(.ui-ws-item, [data-launcher-item]), .ui-speed-dial-grid > :where(.ui-ws-item, [data-launcher-item]) {
    --f-col: clamp(1, var(--sd-inherit-layout-c, var(--layout-c, 4)), 16);
    --f-row: clamp(1, var(--sd-inherit-layout-r, var(--layout-r, 8)), 16);
    pointer-events: auto;
  }
}
/*
 * MAP:modules/projects/veela.css/src/scss/basic/_shared.scss
 */
/**
 * Veela CSS - Core Shared Utilities
 *
 * Reusable mixins, placeholders, and common patterns for core layout styles.
 * Reduces duplication across normalize, states, layout, and gridbox modules.
 */
/* ========================================================================
   Meta-level: Placeholders for zero-specificity selector groups
   ======================================================================== */
/**
 * Reset border and outline styles (transparent, none, 0px)
 * Use: @extend %reset-borders; or include in selectors
 */
/**
 * Disable user interaction (pointer-events, touch-action, user-select)
 * Use: @extend %disable-interaction;
 */
/**
 * Lock interaction (pointer-events: none + touch + select disabled)
 * Stronger version with explicit !important for state overrides
 */
/**
 * Basic box-model reset: margin, padding, box-sizing
 */
/* ========================================================================
   Mixins: Common property/style groups
   ======================================================================== */
/**
 * Reset box model (margin, padding, sizing)
 * @usage: @include reset-box-model();
 */
/**
 * Reset borders and outlines
 * @usage: @include reset-borders();
 */
/**
 * Disable interaction via pointer-events, touch-action, user-select
 * @param $importance [false] - if true, use !important
 * @usage: @include disable-interaction(); or @include disable-interaction(true);
 */
/**
 * Reset form element appearance (font, line-height, margin, text-transform)
 * @usage: @include reset-form-appearance();
 */
/**
 * Scrollbar styling for webkit browsers
 * @param $size [8px] - scrollbar width/height
 * @param $color [var(--color-scrollbar, currentColor)] - thumb color
 * @param $radius [var(--border-radius, 4px)] - thumb border-radius
 * @usage: @include scrollbar-webkit(8px, var(--color-scrollbar));
 */
/**
 * Scrollbar styling (both webkit and Firefox)
 * @param $color [var(--color-scrollbar, currentColor)] - scrollbar color
 * @usage: @include scrollbar-styling(var(--color-scrollbar));
 */
/**
 * Flex row layout with space-between and wrap
 * Used for nav-like layouts
 * @usage: @include flex-row-wrap();
 */
/**
 * Flex column centered (used for labels, stacked content)
 * @usage: @include flex-column-center();
 */
/**
 * Stretch to viewport size (used for root/body containers)
 * Combines inline-size, block-size with min/max constraints
 * @usage: @include stretch-viewport();
 */
/**
 * Hidden state: display none + pointer/touch disabled
 * @param $opacity [false] - if true, also apply opacity: 0
 * @usage: @include hidden-state(); or @include hidden-state(true);
 */
/**
 * Prevent dragging of element
 * @usage: @include no-drag();
 */
/**
 * Focus ring without outline (M3-style)
 * @param $color [var(--color-primary, #5a7fff)] - focus color
 * @param $radius [var(--radius-sm)] - border radius
 * @usage: @include focus-ring(var(--color-primary));
 */
/**
 * Media element sizing (img, video, canvas, svg)
 * @usage: @include media-sizing();
 */
/**
 * Code element font and sizing
 * @param $font [var(--font-family-mono, 'SF Mono', 'Monaco', 'Roboto Mono', monospace)] - monospace font
 * @usage: @include code-styling();
 */
/*
 * MAP:modules/projects/veela.css/src/scss/basic/_states.scss
 */
@layer base {
  *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]), *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]) * {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    content-visibility: auto !important;
  }
  :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))), :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) *, :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) ::slotted(*) {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    content-visibility: auto !important;
  }
  :host([data-hidden]:not([data-hidden=false])), :host([data-hidden]:not([data-hidden=false])) *, :host([data-hidden]:not([data-hidden=false])) ::slotted(*) {
    pointer-events: none !important;
    touch-action: none !important;
  }
  *[data-hidden]:not([data-hidden=false]), *[data-hidden]:not([data-hidden=false]) * {
    pointer-events: none !important;
    touch-action: none !important;
  }
  *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]), *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]) * {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    opacity: 0;
    visibility: collapse;
  }
  :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))), :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) *, :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) ::slotted(*) {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    opacity: 0;
    visibility: collapse;
  }
  :host([data-hidden]:not([data-hidden=false])), :host([data-hidden]:not([data-hidden=false])) *, :host([data-hidden]:not([data-hidden=false])) ::slotted(*) {
    pointer-events: none !important;
    touch-action: none !important;
    user-select: none !important;
  }
  *[data-hidden]:not([data-hidden=false]), *[data-hidden]:not([data-hidden=false]) * {
    pointer-events: none !important;
    touch-action: none !important;
    user-select: none !important;
  }
  *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]), *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]) * {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    content-visibility: auto !important;
  }
  :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))), :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) *, :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) ::slotted(*) {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    content-visibility: auto !important;
  }
  :host([data-hidden]:not([data-hidden=false])), :host([data-hidden]:not([data-hidden=false])) *, :host([data-hidden]:not([data-hidden=false])) ::slotted(*) {
    pointer-events: none !important;
    touch-action: none !important;
  }
  *[data-hidden]:not([data-hidden=false]), *[data-hidden]:not([data-hidden=false]) * {
    pointer-events: none !important;
    touch-action: none !important;
  }
}
@layer base {
  *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]), *[data-hidden]:not([data-hidden=false]):not([data-opacity-animation]) * {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    opacity: 0;
    visibility: collapse;
  }
  :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))), :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) *, :host([data-hidden]:not([data-hidden=false]:not([data-opacity-animation]))) ::slotted(*) {
    display: none !important;
    pointer-events: none !important;
    touch-action: none !important;
    opacity: 0;
    visibility: collapse;
  }
  :host([data-hidden]:not([data-hidden=false])), :host([data-hidden]:not([data-hidden=false])) *, :host([data-hidden]:not([data-hidden=false])) ::slotted(*) {
    pointer-events: none !important;
    touch-action: none !important;
    user-select: none !important;
  }
  *[data-hidden]:not([data-hidden=false]), *[data-hidden]:not([data-hidden=false]) * {
    pointer-events: none !important;
    touch-action: none !important;
    user-select: none !important;
  }
}
/*
 * MAP:modules/projects/veela.css/src/scss/basic/_normalize.scss
 * WHY: canonical UI source resolves the flattened base entry directly.
 */
/*
 * Filename: _normalize.scss
 * FullPath: modules/projects/veela.css/src/scss/basic/_normalize.scss
 * Change date and time: 16.25.00_31.07.2026
 * Reason for changes: Basic consumes the canonical core token emitter.
 */
/*
 * Filename: _tokens.scss
 * FullPath: modules/projects/veela.css/src/scss/core/_tokens.scss
 * Change date and time: 22.30.00_22.08.2026
 * Reason for changes: Light/dark primary-container so Start plates and chrome ink flip.
 */
/*
 * INVARIANT: This is the canonical color-token registry for the full veela bundle.
 * All color token DEFAULTS live here on \`:root, :host, :scope\`.
 * - The core entry-point owns every default; basic and theme modules consume it.
 * - Component/shell/view styles may only provide scoped semantic aliases.
 * - Component/shell/view files keep only context overrides and shadow-DOM
 *   \`var(--token, light-dark(...))\` fallbacks; they never redefine a canonical default.
 */
/*
 * Filename: _color-properties.scss
 * FullPath: modules/projects/veela.css/src/scss/core/_color-properties.scss
 * Change date and time: 15.50.00_22.08.2026
 * Reason for changes: Seed initial-value is the desktop cyan-blue fallback (#5a9ec8).
 */
/*
 * INVARIANT: Do NOT register \`--color-surface\` / \`--color-on-surface\` / etc. as \`@property <color>\`.
 * WHY: Typed colors compute \`light-dark()\` on the defining element (:root) and inherit a *concrete*
 * color. Children that lock \`color-scheme: light\` then get cream surfaces (local light-dark) but
 * keep light-on-dark text from the inherited computed token — Settings Appearance labels vanish.
 *
 * Seeds only: WallpaperTheme / Quick Settings write these (plus \`--wallpaper-*\` paper/ink);
 * surfaces derive via unregistered \`light-dark(--u2-color-mod(...))\` in \`_tokens.scss\`
 * and re-evaluate per used color-scheme.
 */
@property --color-primary {
  syntax: "<color>";
  inherits: true;
  initial-value: #5a9ec8;
}
@property --base-color {
  syntax: "<color>";
  inherits: true;
  initial-value: #5a9ec8;
}
@property --wallpaper-underlying-color {
  syntax: "<color>";
  inherits: true;
  initial-value: #16161a;
}
@property --wallpaper-contrast-color {
  syntax: "<color>";
  inherits: true;
  initial-value: #f7f7f8;
}
@property --color-secondary {
  syntax: "<color>";
  inherits: true;
  initial-value: #6b8cff;
}
@property --color-tertiary {
  syntax: "<color>";
  inherits: true;
  initial-value: #8aa0ff;
}
@property --color-error {
  syntax: "<color>";
  inherits: true;
  initial-value: #ef4444;
}
@property --color-success {
  syntax: "<color>";
  inherits: true;
  initial-value: #4caf50;
}
@property --color-warning {
  syntax: "<color>";
  inherits: true;
  initial-value: #ff9800;
}
@property --color-info {
  syntax: "<color>";
  inherits: true;
  initial-value: #2196f3;
}
/*
 * Filename: _color-mod.scss
 * FullPath: modules/projects/veela.css/src/scss/core/_color-mod.scss
 * Reason for changes: Single source for the custom color modulation function.
 */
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
  result: oklch(from var(--base-color) calc(l + (0.985 - l) * var(--to-white) + (0.16 - l) * var(--to-black)) calc(c * var(--chroma-scale)) h);
}
@function --u2-contrast-color(--base-color-bg <color>) returns <color> {
  result: color-mix(in oklch, contrast-color(var(--base-color-bg)) 80%, var(--base-color));
}
/*
 * Filename: _layers.scss
 * FullPath: modules/projects/veela.css/src/scss/_layers.scss
 * FIND:veela-layers
 * TAG:veela,style-lib
 * Reason for changes: One cascade-order registry; include view-transitions before overrides.
 */
/*
 * INVARIANT: this is the compiled-SCSS cascade-order prelude. Component, view,
 * and shell sheets join one of these layers instead of declaring local preludes.
 * JS wrap/unwrap/order lives in \`@fest-lib/style-lib\` \`layers.ts\` (\`VEELA_CASCADE_LAYERS\`).
 */
@layer tokens, base, layout, components, utilities, theme, overrides, print;
/* ==========================================================================
    Meta / Declarations
   ========================================================================== */
/* ==========================================================================
    Tokens / Mixins (global, not layered)
   ========================================================================== */
/*
 * WHY: Pinned themes use *concrete* mod indices — not \`light-dark()\`.
 * \`light-dark()\` + mixed color-scheme (OS vs app, shadow hosts, typed @property) caused
 * Light QS tile with dark surfaces / cream panels with light-on-light labels.
 * Index scale: 0 white ← 550 seed → 1000 black. Seeds stay writable by WallpaperTheme.
 */
/** Light surfaces — always light chrome; hue from --base-color / wallpaper. */
/** Dark surfaces — always dark chrome; hue from --base-color / wallpaper. */
@layer tokens {
  :root,
  :host,
  :scope {
    /* Box seed; WallpaperTheme may override --color-primary on :root. */
    --color-primary: #5a9ec8;
    color-scheme: light dark;
    /* Default = light concrete; OS-dark media + data-theme pins override below. */
    --base-color: var(--color-primary);
    --base-color-neutralized: color-mix(in oklab, var(--base-color) 60%, gray);
    /* WHY: CSS fallback only — WallpaperTheme inline hex wins for photo paper/ink. */
    --wallpaper-underlying-color: --u2-color-mod(var(--base-color-neutralized), 940);
    --wallpaper-contrast-color: --u2-color-mod(var(--base-color-neutralized), 70);
    --wf-md-primary: var(--color-primary);
    --wf-md-seed: var(--base-color);
    --base-color-neutral: color-mix(in oklab, var(--base-color) 60%, gray);
    --color-on-primary: --u2-color-mod(var(--base-color), 40);
    --color-secondary: --u2-color-mod(var(--base-color), 420);
    --color-on-secondary: --u2-color-mod(var(--base-color), 40);
    --color-tertiary: --u2-color-mod(var(--base-color), 400);
    --color-on-tertiary: --u2-color-mod(var(--base-color), 40);
    --color-error: #ef4444;
    --color-on-error: --u2-color-mod(var(--color-error), 40);
    --color-success: #4caf50;
    --color-warning: #ff9800;
    --color-info: #2196f3;
    --color-background: --u2-color-mod(var(--base-color), 60);
    --color-on-background: --u2-color-mod(var(--base-color), 900);
    --color-surface: --u2-color-mod(var(--base-color), 10);
    --color-on-surface: --u2-color-mod(var(--base-color), 900);
    --color-surface-variant: --u2-color-mod(var(--base-color), 160);
    --color-on-surface-variant: --u2-color-mod(var(--base-color), 700);
    --color-outline: --u2-color-mod(var(--base-color), 300);
    --color-outline-variant: --u2-color-mod(var(--base-color), 400);
    --color-surface-container-lowest: --u2-color-mod(var(--base-color-neutral), 40);
    --color-surface-container-low: --u2-color-mod(var(--base-color-neutral), 30);
    --color-surface-container: --u2-color-mod(var(--base-color-neutral), 20);
    --color-surface-container-high: --u2-color-mod(var(--base-color-neutral), 10);
    --color-surface-container-highest: --u2-color-mod(var(--base-color-neutral), 5);
    /* WHY: Start/AppMenu plates used a dark 880 fallback when this token was missing. */
    --color-primary-container: --u2-color-mod(var(--base-color), 160);
    --color-on-primary-container: --u2-color-mod(var(--base-color), 900);
    --color-border: color-mix(in oklab, var(--color-outline-variant) 75%, transparent);
    --color-bg: var(--color-background);
    --color-text: var(--color-on-background);
    --color-fg: var(--color-on-surface);
    --on-surface-color: var(--color-on-surface);
    --surface-color: var(--color-surface);
    --fl-surface: var(--color-surface);
    --fl-on-surface: var(--color-on-surface);
    --fl-primary: var(--color-primary);
    --fl-on-primary: var(--color-on-primary);
    --fl-secondary: var(--color-secondary);
    --fl-on-secondary: var(--color-on-secondary);
    --fl-shadow-xl: var(--shadow-xl);
    --on-surface-variant: var(--color-on-surface-variant);
    --wf-md-surface: var(--color-surface);
    --wf-md-on-surface: var(--color-on-surface);
    --wf-md-on-surface-variant: var(--color-on-surface-variant);
    --wf-md-surf-container: var(--color-surface-container);
    --wf-md-surf-container-low: var(--color-surface-container-low);
    --wf-md-surf-container-high: var(--color-surface-container-high);
    --wf-md-outline-variant: var(--color-outline-variant);
    --md3-primary-container: var(--color-primary-container);
    --md-primary-container: var(--color-primary-container);
    --space-2xs: 0.125rem;
    --space-xs: 0.25rem;
    --space-sm: 0.5rem;
    --space-md: 0.75rem;
    --space-lg: 1rem;
    --space-xl: 1.25rem;
    --space-2xl: 1.5rem;
    --padding-xs: var(--space-xs);
    --padding-sm: var(--space-sm);
    --padding-md: var(--space-md);
    --padding-lg: var(--space-lg);
    --padding-xl: var(--space-xl);
    --padding-2xl: var(--space-2xl);
    --padding-3xl: 2rem;
    --padding-4xl: 2.5rem;
    --padding-5xl: 3rem;
    --padding-6xl: 4rem;
    --padding-7xl: 5rem;
    --padding-8xl: 6rem;
    --padding-9xl: 8rem;
    --gap-xs: var(--space-xs);
    --gap-sm: var(--space-sm);
    --gap-md: var(--space-md);
    --gap-lg: var(--space-lg);
    --gap-xl: var(--space-xl);
    --gap-2xl: var(--space-2xl);
    --fl-ui-gap: var(--space-md);
    /*
     * Shape scale — M3 Expressive / Android 16–17 (dp≈rem at 16px).
     * extra-small 4, small 8, medium 12, large 16, extra-large 28, full pill.
     * \`--radius-sm\` stays 4dp so dense chrome does not jump.
     */
    --radius-none: 0;
    --radius-xs: 0.25rem;
    --radius-sm: 0.25rem;
    --radius-default: 0.25rem;
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --radius-xl: 1rem;
    --radius-2xl: 1.75rem;
    --radius-3xl: 2rem;
    --radius-full: 9999px;
    --fl-ui-radius: var(--radius-md);
    --border-radius: var(--radius-md);
    --shape-extra-small: var(--radius-xs);
    --shape-small: var(--radius-md);
    --shape-medium: var(--radius-lg);
    --shape-large: var(--radius-xl);
    --shape-extra-large: var(--radius-2xl);
    --shape-full: var(--radius-full);
    --elev-0: none;
    --elev-1: 0 1px 1px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.1);
    --elev-2: 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.08);
    --elev-3: 0 6px 16px rgba(0, 0, 0, 0.14), 0 18px 48px rgba(0, 0, 0, 0.1);
    --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
    --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.1);
    --shadow-inset: inset 0 2px 4px rgba(0, 0, 0, 0.06);
    --shadow-inset-strong: inset 0 4px 8px rgba(0, 0, 0, 0.12);
    --shadow-none: 0 0 #0000;
    --text-xs: 0.8rem;
    --text-sm: 0.9rem;
    --text-base: 1rem;
    --text-lg: 1.1rem;
    --text-xl: 1.25rem;
    --text-2xl: 1.6rem;
    --text-3xl: 2rem;
    /* COMPAT: SCSS $font-* aliases and older sheets resolve these names. */
    --font-xs: var(--text-xs);
    --font-sm: var(--text-sm);
    --font-base: var(--text-base);
    --font-md: var(--text-base);
    --font-lg: var(--text-lg);
    --font-xl: var(--text-xl);
    --font-2xl: var(--text-2xl);
    /*
     * Component foundation tokens. Keep these namespaced at root scope;
     * \`ui-icon\` maps them to its internal \`--icon-*\` variables only on
     * the component host, so a window titlebar cannot resize its content.
     */
    --ui-icon-size: 1.25rem;
    --ui-icon-padding: 0px;
    --ui-icon-tile-padding: 0.45rem;
    --ui-window-icon-size: 0.95rem;
    --ui-explorer-icon-size: 1.5rem;
    --ui-explorer-icon-track: 2rem;
    --ui-explorer-action-icon-size: 1.15rem;
    --ui-explorer-row-height: 3.25rem;
    --icon-size-sm: var(--ui-icon-size);
    --icon-size-md: var(--ui-icon-size);
    --icon-size-lg: var(--ui-explorer-icon-size);
    --font-size-xs: 0.75rem;
    --font-size-sm: 0.875rem;
    --font-size-base: 1rem;
    --font-size-lg: 1.125rem;
    --font-size-xl: 1.25rem;
    --font-weight-normal: 400;
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --font-weight-bold: 700;
    --font-family: "Roboto", ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif;
    --font-family-base: var(--font-family);
    --font-family-mono: "Roboto Mono", "SF Mono", Monaco, Inconsolata, "Fira Code", monospace;
    --font-sans: var(--font-family);
    --font-mono: var(--font-family-mono);
    --leading-tight: 1.2;
    --leading-normal: 1.5;
    --leading-relaxed: 1.8;
    --line-height: var(--leading-normal);
    --ease-emphasized: cubic-bezier(0.2, 0, 0, 1);
    --ease-expressive: cubic-bezier(0.34, 1.25, 0.64, 1);
    --duration-fast: 140ms;
    --duration-normal: 220ms;
    --duration-slow: 360ms;
    --transition-fast: var(--duration-fast) var(--ease-emphasized);
    --transition-normal: var(--duration-normal) var(--ease-emphasized);
    --transition-slow: var(--duration-slow) var(--ease-emphasized);
    --motion-fast: var(--transition-fast);
    --motion-normal: var(--transition-normal);
    --motion-slow: var(--transition-slow);
    --ease-out: cubic-bezier(0, 0, 0.2, 1);
    --ease-in: cubic-bezier(0.4, 0, 1, 1);
    --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
    --focus-ring: 0 0 0 3px color-mix(in oklab, var(--color-primary) 35%, transparent);
    --z-base: 0;
    --z-dropdown: 100;
    --z-sticky: 200;
    --z-fixed: 300;
    --z-modal-backdrop: 400;
    --z-modal: 500;
    --z-popover: 600;
    --z-tooltip: 700;
    --z-toast: 800;
    --z-max: 9999;
    --view-bg: var(--color-container);
    --view-fg: var(--color-on-surface);
    --view-border: var(--color-outline-variant);
    --view-input-bg: light-dark(
        --u2-color-mod(var(--base-color, var(--color-primary)), 40),
        var(--color-surface-container-high)
    );
    --view-files-bg: var(--color-surface-container-low);
    --view-file-bg: var(--color-surface-container-lowest, var(--color-surface-container-low));
    --view-results-bg: var(--color-surface-container-low);
    --view-result-bg: var(--color-surface-container-lowest, var(--color-surface-container-low));
    --color-surface-elevated: var(--color-surface-container);
    --color-surface-hover: var(--color-surface-container-low);
    --color-surface-active: var(--color-surface-container-high);
    --color-on-surface-muted: var(--color-on-surface-variant);
    --color-background-alt: var(--color-surface-variant);
    --color-primary-hover: light-dark(
        --u2-color-mod(var(--base-color, var(--color-primary)), 620),
        --u2-color-mod(var(--base-color, var(--color-primary)), 480)
    );
    --color-primary-active: light-dark(
        --u2-color-mod(var(--base-color, var(--color-primary)), 700),
        --u2-color-mod(var(--base-color, var(--color-primary)), 400)
    );
    --color-accent: var(--color-secondary);
    --color-accent-hover: light-dark(
        --u2-color-mod(var(--base-color, var(--color-primary)), 500),
        --u2-color-mod(var(--base-color, var(--color-primary)), 600)
    );
    --color-on-accent: var(--color-on-secondary);
    --color-border-hover: var(--color-outline-variant);
    --color-border-strong: var(--color-outline);
    --color-border-focus: var(--color-primary);
    --color-text: var(--color-on-surface);
    --color-text-secondary: var(--color-on-surface-variant);
    --color-text-muted: color-mix(in oklab, var(--color-on-surface) 50%, var(--color-surface));
    --color-text-disabled: color-mix(in oklab, var(--color-on-surface) 38%, var(--color-surface));
    --color-text-inverse: var(--color-on-primary);
    --color-link: var(--color-primary);
    --color-link-hover: var(--color-primary-hover);
    --color-success-light: --u2-color-mod(var(--color-success), 280);
    --color-success-dark: --u2-color-mod(var(--color-success), 720);
    --color-warning-light: --u2-color-mod(var(--color-warning), 280);
    --color-warning-dark: --u2-color-mod(var(--color-warning), 720);
    --color-error-light: --u2-color-mod(var(--color-error), 280);
    --color-error-dark: --u2-color-mod(var(--color-error), 720);
    --color-info-light: --u2-color-mod(var(--color-info), 280);
    --color-info-dark: --u2-color-mod(var(--color-info), 720);
    --color-bg: var(--color-surface, var(--color-surface));
    --color-bg-alt: var(--color-surface-variant, var(--color-surface-variant));
    --color-fg: var(--color-on-surface, var(--color-on-surface));
    --color-fg-muted: var(--color-on-surface-variant, var(--color-on-surface-variant));
    --touch-min: 3rem;
    --btn-height-sm: 2rem;
    --btn-height-md: var(--touch-min);
    --btn-height-lg: 3.5rem;
    --btn-padding-x-sm: var(--space-md);
    --btn-padding-x-md: var(--space-lg);
    --btn-padding-x-lg: 1.5rem;
    --btn-radius: var(--radius-md);
    --btn-font-weight: var(--font-weight-medium);
    --input-height-sm: 2rem;
    --input-height-md: var(--touch-min);
    --input-height-lg: 3.5rem;
    --state-opacity-hover: 0.08;
    --state-opacity-press: 0.12;
    --state-opacity-focus: 0.12;
    --state-opacity-disabled: 0.38;
    --state-opacity-drag: 0.16;
    --input-padding-x: var(--space-md);
    --input-radius: var(--radius-md);
    --input-border-color: var(--color-border, var(--color-border));
    --input-focus-ring-color: var(--color-primary);
    --input-focus-ring-width: 2px;
    --card-padding: var(--space-lg);
    --card-radius: var(--radius-lg);
    --card-shadow: var(--shadow-sm);
    --card-border-color: var(--color-border, var(--color-border));
    --modal-backdrop-bg: light-dark(rgb(0 0 0 / 0.5), rgb(0 0 0 / 0.7));
    --modal-bg: var(--color-surface, var(--color-surface));
    --modal-radius: var(--radius-xl);
    --modal-shadow: var(--shadow-xl);
    --modal-padding: 1.5rem;
    --toast-font-family: var(--font-family, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    --toast-font-size: var(--font-size-base, 1rem);
    --toast-font-weight: var(--font-weight-medium, 500);
    --toast-letter-spacing: 0.01em;
    --toast-line-height: 1.4;
    --toast-white-space: nowrap;
    --toast-pointer-events: auto;
    --toast-user-select: none;
    --toast-cursor: default;
    --toast-opacity: 0;
    --toast-transform: translateY(100%) scale(0.9);
    --toast-transition: opacity 160ms ease-out, transform 160ms cubic-bezier(0.16, 1, 0.3, 1), background-color 100ms ease;
    --toast-text: var(--color-on-surface, var(--color-on-surface, light-dark(#ffffff, #000000)));
    --toast-bg: color-mix(in oklab, var(--color-surface-elevated, var(--color-surface-container-high, var(--color-surface, light-dark(#fafbfc, #1e293b)))) 90%, var(--color-on-surface, var(--color-on-surface, light-dark(#000000, #ffffff))));
    --toast-radius: var(--radius-lg);
    --toast-shadow: var(--shadow-lg);
    --toast-padding: var(--space-lg);
    --sidebar-width: 280px;
    --sidebar-collapsed-width: 64px;
    --nav-height: 56px;
    --nav-height-compact: 48px;
    --status-height: 24px;
    --status-bg: var(--color-surface-elevated, var(--color-surface-container-high));
    --status-font-size: var(--text-xs);
    /* ── Shell chrome tokens (cross-shell registry) ─────────────────────────
     * WHY: previously scattered across minimal/immersive/faint shells with
     * duplicated \`light-dark(var(--color-*), var(--color-*))\` and offline hex
     * fallbacks. Defined once here in terms of canonical \`--color-*\` so canonical
     * is the single value source. Shells keep only theme/state overrides and
     * documented offline/SSR hex fallbacks for when veela is not loaded.
     */
    --shell-bg: var(--sv-surface-2, var(--color-surface));
    --shell-fg: var(--sv-on-surface, var(--color-on-surface));
    --shell-nav-bg: var(--sv-surface-2, var(--color-surface-container-high));
    --shell-nav-fg: var(--sv-on-surface, var(--color-on-surface));
    --shell-nav-border: var(--sv-outline-variant, var(--color-outline-variant));
    --shell-btn-hover: var(--sv-surface-2, var(--color-surface-container));
    --shell-btn-active-bg: color-mix(in oklab, var(--color-primary) 18%, var(--sv-surface-2, var(--color-surface)));
    --shell-btn-active-fg: var(--sv-on-surface, var(--color-on-surface));
    --shell-status-bg: var(--sv-surface-1, var(--color-surface-container-low));
    --shell-status-fg: var(--sv-on-surface, var(--color-on-surface));
    /* ── Faint shell tokens (subsystem boot shells) ───────────────────────
     * Derived from canonical \`--color-*\`; previously duplicated as
     * \`light-dark(var(--color-*), var(--color-*))\` in \`subsystem/boot/shells.scss\`.
     */
    --faint-nav-bg: var(--color-surface-container-high);
    --faint-nav-border: var(--color-outline-variant);
    --faint-sidebar-bg: var(--color-surface-container-high);
    /* ── Environment-shell tokens (color subset) ──────────────────────────
     * \`--env-status-fg\` follows window chrome. \`--env-launcher-fg*\` aliases
     * \`--wallpaper-contrast-color\` / paper (WallpaperTheme + statusbar luma).
     * Non-color \`--env-*\` (z-index, safe-area, insets) stay in environment-shell.
     */
    --env-status-fg: light-dark(#1c1c1e, #f5f5f7);
    --env-status-fg-muted: color-mix(in oklab, var(--env-status-fg) 78%, transparent);
    --env-launcher-fg: var(--wallpaper-contrast-color);
    --env-launcher-fg-shadow: color-mix(in oklab, var(--wallpaper-underlying-color) 88%, transparent);
    --env-launcher-fg-glow: color-mix(in oklab, var(--wallpaper-underlying-color) 48%, transparent);
    /* ── fl.ui \`--error-color\` alias ────────────────────────────────────
     * Canonical alias so fl.ui/components can consume \`var(--error-color)\`
     * without a standalone fallback definition.
     */
    --error-color: var(--color-error, #f87171);
    /* ── Settings-view semantic tokens (\`--sv-*\`) ──────────────────────
     * View-specific semantic layer DERIVED from canonical \`--color-*\` / \`--base-color\`.
     * Source of truth for the default relationships lives here; settings-view keeps
     * only theme-pinned overrides (\`html[data-theme]\`) and shadow-DOM self-sufficiency
     * fallbacks at use sites (\`var(--sv-*, light-dark(...))\`).
     */
    --sv-bg: var(--sv-surface-2, var(--color-surface-container-low, light-dark(#eef1f6, #0f1318)));
    --sv-fg: var(--sv-on-surface, var(--color-on-surface, light-dark(#12151a, #e8edf2)));
    --sv-muted: var(--sv-on-surface-variant, var(--color-on-surface-variant, light-dark(#5c6570, #a8b0bc)));
    --sv-outline: var(--sv-outline-variant, var(--color-outline-variant, light-dark(#c5cdd8, #3d4755)));
    --sv-surface-1: var(--color-surface, light-dark(#ffffff, #171c24));
    --sv-surface-2: var(--color-surface-container-low, light-dark(#f4f6fa, #1c232d));
    --sv-primary: var(--base-color, var(--color-primary, #5a9ec8));
    --sv-danger: var(--color-error, #d32f2f);
    /* ── History-view semantic tokens (\`--vh-*\`) ──────────────────────
     * View-specific semantic layer DERIVED from canonical \`--color-*\`.
     * Source of truth for the default relationships lives here; history-view keeps
     * only the complex derived tokens (\`--vh-item-border/preview-bg/elev\`) and
     * shadow-DOM self-sufficiency fallbacks at use sites.
     */
    --vh-bg: var(--color-surface, light-dark(#eef1f6, #0f1318));
    --vh-fg: var(--color-on-surface, light-dark(#12151a, #e8edf2));
    --vh-muted: var(--color-on-surface-variant, light-dark(#5c6570, #a8b0bc));
    --vh-primary: var(--color-primary, #007acc);
    --vh-danger: var(--color-error, #d32f2f);
    --vh-on-primary: var(--color-on-primary, #ffffff);
    --vh-item-bg: var(--color-surface-container-low, light-dark(#e0e5ee, #0a0d12));
    /* ── Explorer / shared view color tokens (\`--view-*\`) ────────────
     * View-specific semantic layer DERIVED from canonical \`--color-*\`.
     * Source of truth for the default relationships lives here; explorer-view keeps
     * only \`--explorer-*\` non-color (radius/pad/font) and shadow-DOM self-sufficiency
     * fallbacks at use sites. Shared \`--view-*\` namespace also consumed by markdown-view.
     */
    --view-border: color-mix(in oklab, var(--color-outline-variant, #888) 45%, transparent);
    --view-fg-muted: color-mix(in oklab, var(--color-on-surface, #ccc) 72%, transparent);
    --view-hover-bg: color-mix(in oklab, var(--color-primary, #3794ff) 12%, transparent);
    --view-selected-bg: color-mix(in oklab, var(--color-primary, #3794ff) 18%, transparent);
    --view-selected-border: var(--color-primary, #3794ff);
  }
  /* Auto (no pin): follow OS preference with concrete tokens — not light-dark(). */
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme=light]):not([data-theme=dark]),
    :host:not([data-theme=light]):not([data-theme=dark]) {
      color-scheme: dark;
      --base-color: var(--color-primary);
      --base-color-neutralized: color-mix(in oklab, var(--base-color) 60%, gray);
      /* WHY: CSS fallback only — WallpaperTheme inline hex wins for photo paper/ink. */
      --wallpaper-underlying-color: --u2-color-mod(var(--base-color-neutralized), 940);
      --wallpaper-contrast-color: --u2-color-mod(var(--base-color-neutralized), 70);
      --wf-md-primary: var(--color-primary);
      --wf-md-seed: var(--base-color);
      --base-color-neutral: color-mix(in oklab, var(--base-color) 60%, gray);
      --color-on-primary: --u2-color-mod(var(--base-color), 920);
      --color-secondary: --u2-color-mod(var(--base-color), 680);
      --color-on-secondary: --u2-color-mod(var(--base-color), 920);
      --color-tertiary: --u2-color-mod(var(--base-color), 700);
      --color-on-tertiary: --u2-color-mod(var(--base-color), 920);
      --color-error: #f87171;
      --color-on-error: --u2-color-mod(var(--color-error), 920);
      --color-success: #66bb6a;
      --color-warning: #ffa726;
      --color-info: #42a5f5;
      --color-background: --u2-color-mod(var(--base-color), 940);
      --color-on-background: --u2-color-mod(var(--base-color), 100);
      --color-surface: --u2-color-mod(var(--base-color), 980);
      --color-on-surface: --u2-color-mod(var(--base-color), 100);
      --color-surface-variant: --u2-color-mod(var(--base-color), 840);
      --color-on-surface-variant: --u2-color-mod(var(--base-color), 280);
      --color-outline: --u2-color-mod(var(--base-color), 720);
      --color-outline-variant: --u2-color-mod(var(--base-color), 640);
      --color-surface-container-lowest: --u2-color-mod(var(--base-color-neutral), 920);
      --color-surface-container-low: --u2-color-mod(var(--base-color-neutral), 940);
      --color-surface-container: --u2-color-mod(var(--base-color-neutral), 960);
      --color-surface-container-high: --u2-color-mod(var(--base-color-neutral), 980);
      --color-surface-container-highest: --u2-color-mod(var(--base-color-neutral), 1000);
      --color-primary-container: --u2-color-mod(var(--primary-color), 820);
      --color-on-primary-container: --u2-color-mod(var(--primary-color), 100);
      --color-border: color-mix(in oklab, var(--color-outline-variant) 70%, transparent);
      --color-bg: var(--color-background);
      --color-text: var(--color-on-background);
      --color-fg: var(--color-on-surface);
      --on-surface-color: var(--color-on-surface);
      --surface-color: var(--color-surface);
      --fl-surface: var(--color-surface);
      --fl-on-surface: var(--color-on-surface);
      --fl-primary: var(--color-primary);
      --fl-on-primary: var(--color-on-primary);
      --fl-secondary: var(--color-secondary);
      --fl-on-secondary: var(--color-on-secondary);
      --fl-shadow-xl: var(--shadow-xl);
      --on-surface-variant: var(--color-on-surface-variant);
      --wf-md-surface: var(--color-surface);
      --wf-md-on-surface: var(--color-on-surface);
      --wf-md-on-surface-variant: var(--color-on-surface-variant);
      --wf-md-surf-container: var(--color-surface-container);
      --wf-md-surf-container-low: var(--color-surface-container-low);
      --wf-md-surf-container-high: var(--color-surface-container-high);
      --wf-md-outline-variant: var(--color-outline-variant);
      --md3-primary-container: var(--color-primary-container);
      --md-primary-container: var(--color-primary-container);
    }
  }
  /*
   * Pinned app theme — highest authority. Concrete surfaces so shadow/UI never mix
   * OS color-scheme with app light (Settings cream + white labels).
   */
  :root[data-theme=light],
  :host[data-theme=light],
  [data-theme=light] {
    color-scheme: light only;
    --base-color: var(--color-primary);
    --base-color-neutralized: color-mix(in oklab, var(--base-color) 60%, gray);
    /* WHY: CSS fallback only — WallpaperTheme inline hex wins for photo paper/ink. */
    --wallpaper-underlying-color: --u2-color-mod(var(--base-color-neutralized), 940);
    --wallpaper-contrast-color: --u2-color-mod(var(--base-color-neutralized), 70);
    --wf-md-primary: var(--color-primary);
    --wf-md-seed: var(--base-color);
    --base-color-neutral: color-mix(in oklab, var(--base-color) 60%, gray);
    --color-on-primary: --u2-color-mod(var(--base-color), 40);
    --color-secondary: --u2-color-mod(var(--base-color), 420);
    --color-on-secondary: --u2-color-mod(var(--base-color), 40);
    --color-tertiary: --u2-color-mod(var(--base-color), 400);
    --color-on-tertiary: --u2-color-mod(var(--base-color), 40);
    --color-error: #ef4444;
    --color-on-error: --u2-color-mod(var(--color-error), 40);
    --color-success: #4caf50;
    --color-warning: #ff9800;
    --color-info: #2196f3;
    --color-background: --u2-color-mod(var(--base-color), 60);
    --color-on-background: --u2-color-mod(var(--base-color), 900);
    --color-surface: --u2-color-mod(var(--base-color), 10);
    --color-on-surface: --u2-color-mod(var(--base-color), 900);
    --color-surface-variant: --u2-color-mod(var(--base-color), 160);
    --color-on-surface-variant: --u2-color-mod(var(--base-color), 700);
    --color-outline: --u2-color-mod(var(--base-color), 300);
    --color-outline-variant: --u2-color-mod(var(--base-color), 400);
    --color-surface-container-lowest: --u2-color-mod(var(--base-color-neutral), 40);
    --color-surface-container-low: --u2-color-mod(var(--base-color-neutral), 30);
    --color-surface-container: --u2-color-mod(var(--base-color-neutral), 20);
    --color-surface-container-high: --u2-color-mod(var(--base-color-neutral), 10);
    --color-surface-container-highest: --u2-color-mod(var(--base-color-neutral), 5);
    /* WHY: Start/AppMenu plates used a dark 880 fallback when this token was missing. */
    --color-primary-container: --u2-color-mod(var(--base-color), 160);
    --color-on-primary-container: --u2-color-mod(var(--base-color), 900);
    --color-border: color-mix(in oklab, var(--color-outline-variant) 75%, transparent);
    --color-bg: var(--color-background);
    --color-text: var(--color-on-background);
    --color-fg: var(--color-on-surface);
    --on-surface-color: var(--color-on-surface);
    --surface-color: var(--color-surface);
    --fl-surface: var(--color-surface);
    --fl-on-surface: var(--color-on-surface);
    --fl-primary: var(--color-primary);
    --fl-on-primary: var(--color-on-primary);
    --fl-secondary: var(--color-secondary);
    --fl-on-secondary: var(--color-on-secondary);
    --fl-shadow-xl: var(--shadow-xl);
    --on-surface-variant: var(--color-on-surface-variant);
    --wf-md-surface: var(--color-surface);
    --wf-md-on-surface: var(--color-on-surface);
    --wf-md-on-surface-variant: var(--color-on-surface-variant);
    --wf-md-surf-container: var(--color-surface-container);
    --wf-md-surf-container-low: var(--color-surface-container-low);
    --wf-md-surf-container-high: var(--color-surface-container-high);
    --wf-md-outline-variant: var(--color-outline-variant);
    --md3-primary-container: var(--color-primary-container);
    --md-primary-container: var(--color-primary-container);
  }
  :root[data-theme=dark],
  :host[data-theme=dark],
  [data-theme=dark] {
    color-scheme: dark only;
    --base-color: var(--color-primary);
    --base-color-neutralized: color-mix(in oklab, var(--base-color) 60%, gray);
    /* WHY: CSS fallback only — WallpaperTheme inline hex wins for photo paper/ink. */
    --wallpaper-underlying-color: --u2-color-mod(var(--base-color-neutralized), 940);
    --wallpaper-contrast-color: --u2-color-mod(var(--base-color-neutralized), 70);
    --wf-md-primary: var(--color-primary);
    --wf-md-seed: var(--base-color);
    --base-color-neutral: color-mix(in oklab, var(--base-color) 60%, gray);
    --color-on-primary: --u2-color-mod(var(--base-color), 920);
    --color-secondary: --u2-color-mod(var(--base-color), 680);
    --color-on-secondary: --u2-color-mod(var(--base-color), 920);
    --color-tertiary: --u2-color-mod(var(--base-color), 700);
    --color-on-tertiary: --u2-color-mod(var(--base-color), 920);
    --color-error: #f87171;
    --color-on-error: --u2-color-mod(var(--color-error), 920);
    --color-success: #66bb6a;
    --color-warning: #ffa726;
    --color-info: #42a5f5;
    --color-background: --u2-color-mod(var(--base-color), 940);
    --color-on-background: --u2-color-mod(var(--base-color), 100);
    --color-surface: --u2-color-mod(var(--base-color), 980);
    --color-on-surface: --u2-color-mod(var(--base-color), 100);
    --color-surface-variant: --u2-color-mod(var(--base-color), 840);
    --color-on-surface-variant: --u2-color-mod(var(--base-color), 280);
    --color-outline: --u2-color-mod(var(--base-color), 720);
    --color-outline-variant: --u2-color-mod(var(--base-color), 640);
    --color-surface-container-lowest: --u2-color-mod(var(--base-color-neutral), 920);
    --color-surface-container-low: --u2-color-mod(var(--base-color-neutral), 940);
    --color-surface-container: --u2-color-mod(var(--base-color-neutral), 960);
    --color-surface-container-high: --u2-color-mod(var(--base-color-neutral), 980);
    --color-surface-container-highest: --u2-color-mod(var(--base-color-neutral), 1000);
    --color-primary-container: --u2-color-mod(var(--primary-color), 820);
    --color-on-primary-container: --u2-color-mod(var(--primary-color), 100);
    --color-border: color-mix(in oklab, var(--color-outline-variant) 70%, transparent);
    --color-bg: var(--color-background);
    --color-text: var(--color-on-background);
    --color-fg: var(--color-on-surface);
    --on-surface-color: var(--color-on-surface);
    --surface-color: var(--color-surface);
    --fl-surface: var(--color-surface);
    --fl-on-surface: var(--color-on-surface);
    --fl-primary: var(--color-primary);
    --fl-on-primary: var(--color-on-primary);
    --fl-secondary: var(--color-secondary);
    --fl-on-secondary: var(--color-on-secondary);
    --fl-shadow-xl: var(--shadow-xl);
    --on-surface-variant: var(--color-on-surface-variant);
    --wf-md-surface: var(--color-surface);
    --wf-md-on-surface: var(--color-on-surface);
    --wf-md-on-surface-variant: var(--color-on-surface-variant);
    --wf-md-surf-container: var(--color-surface-container);
    --wf-md-surf-container-low: var(--color-surface-container-low);
    --wf-md-surf-container-high: var(--color-surface-container-high);
    --wf-md-outline-variant: var(--color-outline-variant);
    --md3-primary-container: var(--color-primary-container);
    --md-primary-container: var(--color-primary-container);
  }
  :root[data-scheme=auto]:not([data-theme=light]):not([data-theme=dark]),
  :root[data-scheme=system]:not([data-theme=light]):not([data-theme=dark]) {
    color-scheme: light dark;
  }
  @media (prefers-reduced-motion: reduce) {
    :root {
      --transition-fast: 0ms;
      --transition-normal: 0ms;
      --transition-slow: 0ms;
      --motion-fast: 0ms;
      --motion-normal: 0ms;
      --motion-slow: 0ms;
      --duration-fast: 0ms;
      --duration-normal: 0ms;
      --duration-slow: 0ms;
    }
  }
  @media (prefers-contrast: high) {
    :root {
      --color-border: var(--color-border, var(--color-outline));
      --color-border-hover: color-mix(in oklab, var(--color-border, var(--color-outline)) 80%, var(--color-on-surface, var(--color-on-surface)));
      --color-text-secondary: var(--color-on-surface, var(--color-on-surface));
      --color-text-muted: var(--color-on-surface-variant, var(--color-on-surface-variant));
    }
  }
  @media print {
    :root {
      --view-padding: 0;
      --view-content-max-width: 100%;
      --view-bg: white;
      --view-fg: black;
      --view-heading-color: black;
      --view-link-color: black;
    }
    :root:has([data-view=viewer]) {
      --view-code-bg: #f5f5f5;
      --view-code-fg: black;
      --view-blockquote-bg: #f5f5f5;
    }
  }
}
@layer base {
  @keyframes bottom-to-top {
    0% {
      opacity: 0;
      transform: translateY(10%);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  @media screen {
    *,
    *::before,
    *::after {
      /*margin: 0;
      padding: 0;*/
      box-sizing: border-box;
      box-sizing: border-box;
      dynamic-range-limit: no-limit;
    }
    :where(html) {
      -webkit-text-size-adjust: 100%;
      tab-size: 4;
      font-size-adjust: from-font;
      font-optical-sizing: auto;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      font-family: var(--font-sans);
      font-size: 16px;
      line-height: 1.5;
      dynamic-range-limit: no-limit;
      background: none;
      background-color: transparent;
      border: none 0px transparent;
      outline: none 0px transparent;
    }
    :where(body) {
      inset: 0;
      margin: 0;
      padding: 0;
      border: none;
      min-block-size: min(var(--lv-height, 100lvb), 100cqb);
      block-size: fit-content;
      background: var(--color-bg);
      color: var(--color-text);
      line-height: var(--line-height);
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      dynamic-range-limit: no-limit;
      background: none;
      background-color: transparent;
      border: none 0px transparent;
      outline: none 0px transparent;
    }
    :where(ul, ol) {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    :where(blockquote, q) {
      quotes: none;
    }
    :where(blockquote, q)::before, :where(blockquote, q)::after {
      content: "";
      content: none;
    }
    :where(article, main, aside, section, header, footer, nav) {
      border: none 0px transparent;
      outline: none 0px transparent;
      box-shadow: none 0px transparent;
    }
    :where(table) {
      border-collapse: collapse;
      border-spacing: 0;
      display: block;
      overflow-x: auto;
      inline-size: max-content;
      max-inline-size: 100%;
      margin-block: 1rem;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
    }
    :where(table) :where(th, td) {
      padding: 0.5rem 1rem;
      border-block-end: 1px solid var(--color-border);
      text-align: start;
    }
    :where(table) :where(th) {
      background-color: var(--color-table);
      color: var(--color-text);
      font-weight: bold;
    }
    :where(table) :where(tr:last-child td) {
      border-block-end: none;
    }
    :where(table) :where(tr:nth-child(even)) {
      background-color: var(--color-bg-secondary);
    }
    :focus-visible {
      outline: none;
      box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-primary, #5a7fff) 35%, transparent);
      border-radius: var(--radius-sm);
    }
    :focus:not(:focus-visible) {
      outline: none;
    }
    :where(button, input, optgroup, select, textarea) {
      font: inherit;
      color: inherit;
      letter-spacing: inherit;
      margin: 0;
      border: none;
      outline: none;
      line-height: 1.15;
      border: none 0px transparent;
      outline: none 0px transparent;
      box-shadow: none 0px transparent;
    }
    :where(button) {
      min-block-size: fit-content;
      min-inline-size: fit-content;
      padding-inline: 1rem;
      padding-block: 0.5rem;
      gap: 0.25rem;
      text-transform: none;
      user-select: none;
      pointer-events: auto;
      cursor: pointer;
      appearance: none;
      border: none;
      background: transparent;
    }
    :where(button):has(> ui-icon:only-child) {
      place-content: center;
      place-items: center;
      aspect-ratio: 1/1;
    }
    :where(button):disabled {
      pointer-events: none;
      cursor: not-allowed;
    }
    :where(select) {
      text-transform: none;
    }
    :where(button, [type=button], [type=reset], [type=submit]) {
      -webkit-appearance: button;
      cursor: pointer;
    }
    :where(button, [type=button], [type=reset], [type=submit])::-moz-focus-inner {
      border-style: none;
      padding: 0;
    }
    :where(fieldset, dialog) {
      border: none;
      padding: 0;
      margin: 0;
    }
    :where(legend) {
      padding: 0;
    }
    :where(progress) {
      vertical-align: baseline;
    }
    :where(textarea) {
      overflow: auto;
      resize: vertical;
    }
    :where([type=search]) {
      -webkit-appearance: textfield;
      outline-offset: -2px;
    }
    :where([type=search])::-webkit-search-decoration {
      -webkit-appearance: none;
    }
    :where([type=range]) {
      -webkit-appearance: none;
    }
    :where(details > summary),
    :where(summary) {
      cursor: pointer;
    }
    :where(mark) {
      background-color: transparent;
      color: inherit;
    }
    :where(sub, sup) {
      font-size: 75%;
      line-height: 0;
      position: relative;
      vertical-align: baseline;
    }
    :where(sup) {
      top: -0.5em;
    }
    :where(sub) {
      bottom: -0.25em;
    }
    :where(a) {
      color: var(--color-link, inherit);
      text-decoration: inherit;
      text-underline-offset: 0.2em;
      pointer-events: auto;
      cursor: pointer;
      transition: color var(--transition-fast);
    }
    :where(a):hover {
      color: var(--color-primary-hover);
    }
    :where(img, canvas, svg, video, iframe, picture) {
      max-inline-size: 100%;
      block-size: auto;
      border: none 0px transparent;
      outline: none 0px transparent;
      box-shadow: none 0px transparent;
      dynamic-range-limit: no-limit;
      -moz-force-broken-image-icon: 0;
      font-size: 0;
      line-height: 0;
    }
    :where(img, video, canvas, svg, picture) {
      display: block;
      max-inline-size: 100%;
      block-size: auto;
    }
    :where(img, video) {
      object-fit: contain;
      object-position: center;
    }
    :where(picture) {
      display: contents;
    }
    :where(iframe) {
      max-inline-size: 100%;
      block-size: auto;
    }
    :where(em, i) {
      font-style: normal;
    }
    :where(strong, b) {
      font-weight: normal;
    }
    :where(code, kbd, samp, pre) {
      font-family: var(--font-family-mono, "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace);
      font-size: 1em;
    }
    :where(code, pre) {
      font-family: var(--font-mono);
      font-size: 0.875em;
    }
    :where(:not(pre) > code, samp, kbd) {
      font-family: var(--font-family-mono, "SF Mono", "Monaco", "Roboto Mono", monospace);
      background-color: var(--bgColor-muted);
      border-radius: 0.3em;
      padding: 0.2em 0.4em;
      font-size: 85%;
    }
    /* WHY: Never paint \`pre > code\` as inline chips. Capacitor highlight
     * is inplace/source-only (no overlay), so the old \`code\` background
     * showed a strip per line. */
    :where(:not(pre) > code) {
      background: var(--color-bg-alt);
      padding: 0.125em 0.25em;
      border-radius: var(--radius-sm);
    }
    :where(pre) {
      background: var(--color-bg-alt);
      padding: var(--space-md);
      border-radius: var(--radius-md);
      overflow-x: auto;
    }
    :where(pre) :where(code) {
      display: block;
      background: transparent;
      padding: 0;
      border-radius: 0;
    }
    :where(input, textarea, select, button, option) {
      border: none 0px transparent;
      outline: none 0px transparent;
      accent-color: var(--color-link, currentColor);
      font-variant-emoji: text;
      border: none 0px transparent;
      outline: none 0px transparent;
      box-shadow: none 0px transparent;
    }
    :where(span) {
      font-variant-emoji: text;
    }
    :where(hr) {
      border: none;
      border-block-start: 1px solid var(--color-border);
      margin-block: var(--space-lg);
    }
    ::-webkit-scrollbar {
      inline-size: 8px;
      block-size: 8px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: var(--color-outline-variant, #d1d5db);
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: var(--color-outline, #9ca3af);
    }
    * {
      scrollbar-width: thin;
      scrollbar-color: var(--color-outline-variant, #d1d5db) transparent;
    }
    :where(input, textarea, select) {
      inline-size: 100%;
      padding: 0.5rem;
      font-size: var(--font-size-base);
      background-color: var(--color-bg-alt);
      color: var(--color-fg);
      border: 0px solid var(--color-border);
      border-radius: var(--border-radius);
    }
    :where(input, textarea, select):focus {
      outline: none;
      border-color: var(--color-primary);
    }
    :where(input, textarea, select)::placeholder {
      color: var(--color-text-secondary);
      opacity: 0.7;
    }
    :where(input, textarea, select):disabled {
      background-color: var(--color-bg-secondary);
      cursor: not-allowed;
      opacity: 0.5;
    }
    :where(input):-webkit-autofill::first-line, :where(input):autofill::first-line {
      font-size: 1em;
      text-size-adjust: 100%;
    }
    :where(input):-internal-autofill-previewed {
      letter-spacing: calc(1em / 10) !important;
    }
    :where(input):is([type=radio], [type=checkbox]) {
      inline-size: 1rem;
      block-size: 1rem;
      accent-color: var(--color-primary);
      aspect-ratio: 1/1;
    }
    :where(label) {
      font-weight: 600;
      user-select: none;
      pointer-events: none;
      margin-block-end: 0.25rem;
    }
    :where(h1, h2, h3, h4, h5, h6) {
      font-weight: 600;
      line-height: 1.2;
      margin-block: 0.5em;
      text-wrap: balance;
    }
    :where(h1) {
      font-size: 2rem;
    }
    :where(h2) {
      font-size: 1.5rem;
    }
    :where(h3) {
      font-size: 1.25rem;
    }
    :where(h4) {
      font-size: 1.125rem;
    }
    :where(h5) {
      font-size: 1rem;
    }
    :where(h6) {
      font-size: 0.875rem;
    }
    :where(p) {
      text-wrap: pretty;
      margin-block: 1em;
    }
    :where(article, .content) ul,
    :where(article, .content) ol {
      margin-block: var(--space-md);
      padding-inline-start: var(--space-lg);
    }
    :where(article, .content) ul {
      list-style: disc;
    }
    :where(article, .content) ol {
      list-style: decimal;
    }
    :where(blockquote) {
      margin-inline: 1rem;
      padding-inline: 1rem;
      border-inline-start: 0.25rem solid var(--color-secondary);
      color: var(--color-text-secondary);
      font-style: italic;
    }
    :where(body, main, aside, pre, code, textarea, [data-scrollable], .scrollable) {
      scrollbar-width: thin;
      scrollbar-color: var(--color-scrollbar, currentColor) transparent;
    }
    :where(body, main, aside, pre, code, textarea, [data-scrollable], .scrollable)::-webkit-scrollbar {
      inline-size: var(--scrollbar-size, 8px);
      block-size: var(--scrollbar-size, 8px);
    }
    :where(body, main, aside, pre, code, textarea, [data-scrollable], .scrollable)::-webkit-scrollbar-track {
      background: transparent;
    }
    :where(body, main, aside, pre, code, textarea, [data-scrollable], .scrollable)::-webkit-scrollbar-thumb {
      background-color: var(--color-scrollbar, currentColor);
      border-radius: var(--border-radius, 4px);
    }
    :where(body, main, aside, pre, code, textarea, [data-scrollable], .scrollable)::-webkit-scrollbar-thumb:hover {
      background: var(--color-outline, #9ca3af);
    }
    :where(link, head, script, style, meta),
    [hidden] {
      display: none !important;
    }
    /*:not(:defined) {
        opacity: 0;
        visibility: collapse;
        pointer-events: none;
    }*/
    :where(link, head, script, style, meta) {
      pointer-events: none !important;
    }
    [aria-hidden=true] {
      visibility: collapse;
      pointer-events: none;
      opacity: 0;
    }
    [data-dragging] {
      will-change: transform;
      cursor: grabbing;
    }
    :where(a, button, [role=button]) {
      -webkit-tap-highlight-color: transparent;
    }
  }
  @media screen and (prefers-reduced-motion: reduce) {
    *,
    *::after,
    *::before {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
@layer layout {
  @media screen {
    :where(footer, header, main) {
      margin-inline: auto;
      padding: 0;
    }
    :where(header) {
      text-align: center;
    }
    :where(nav) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      margin-block-end: 0;
    }
    :where(nav) ul {
      display: flex;
      list-style: none;
      padding: 0;
      gap: 1rem;
      margin: 0;
    }
    :where(nav) ul li {
      position: relative;
    }
    :where(nav) a {
      font-weight: bold;
      color: var(--color-link);
      text-decoration: none;
    }
    :where(section) {
      display: flex;
      flex-wrap: wrap;
      justify-content: var(--justify-important, center);
      gap: 1rem;
    }
    :where(section) :where(aside) {
      border: 1px solid var(--color-bg-secondary);
      border-radius: var(--border-radius);
      box-shadow: var(--box-shadow);
      padding: 1.25rem;
      inline-size: var(--width-card);
      flex: 1 1 var(--width-card);
    }
  }
}
@layer components {
  @media screen {
    :where(dialog) {
      margin: auto;
      padding: 1rem;
      background: var(--color-bg);
      color: var(--color-text);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      box-shadow: var(--box-shadow);
      max-inline-size: min(90vw, 600px);
      max-block-size: 85vh;
    }
    :where(dialog)::backdrop {
      background-color: rgba(0, 0, 0, 0.5);
    }
    :where(dialog)[open] {
      animation: bottom-to-top 0.25s ease-out;
    }
    :where(button, input[type=submit], input[type=button]) {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-link);
      border: 0px solid transparent;
      border-radius: var(--border-radius);
      padding: 0.5rem 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: filter 0.2s ease, transform 0.1s ease;
    }
    :where(button, input[type=submit], input[type=button]):disabled {
      opacity: 0.6;
      cursor: not-allowed;
      filter: none;
      background-color: var(--color-secondary);
    }
    :where(canvas):is([is=ui-canvas]) {
      position: fixed;
      inset: 0;
      inset-block-end: auto;
      pointer-events: none;
      z-index: 0;
      padding: 0;
      margin: 0;
      max-inline-size: max(100%, min(100cqi, 100lvi)) !important;
      max-block-size: max(100%, min(100cqb, 100lvb)) !important;
      max-inline-size: max(100%, min(100cqi, 100lvi)) !important;
      max-block-size: max(100%, min(100cqb, 100lvb)) !important;
      box-sizing: border-box !important;
      background-color: transparent !important;
      border: none 0px transparent !important;
      outline: none 0px transparent !important;
      min-inline-size: 0;
      min-block-size: 0;
      object-fit: cover;
      object-position: center;
    }
  }
}
@layer overrides {
  @media screen {
    [data-scheme=dark],
    [data-theme=dark] {
      color-scheme: dark only;
    }
    [data-scheme=dark] *,
    [data-theme=dark] * {
      color-scheme: dark;
    }
    [data-scheme=light],
    [data-theme=light] {
      color-scheme: light only;
    }
    [data-scheme=light] *,
    [data-theme=light] * {
      color-scheme: light;
    }
    [data-scheme=system],
    [data-theme=system] {
      color-scheme: light dark;
    }
    /* Scheme Overrides — align with Theme.ts data-scheme / data-theme */
    [data-scheme=dark], [data-theme=dark] {
      color-scheme: dark only;
    }
    [data-scheme=dark] *, [data-theme=dark] * {
      color-scheme: dark;
    }
    [data-scheme=light], [data-theme=light] {
      color-scheme: light only;
    }
    [data-scheme=light] *, [data-theme=light] * {
      color-scheme: light;
    }
    /*
     * WHY: When QS/Theme pins data-theme=light|dark, do NOT let stale data-scheme=auto
     * win (same specificity, later rule used to force \`light dark\` and keep OS dark).
     */
    [data-scheme=auto]:not([data-theme=light]):not([data-theme=dark]),
    [data-theme=auto],
    [data-scheme=system]:not([data-theme=light]):not([data-theme=dark]),
    [data-theme=system] {
      color-scheme: light dark;
    }
  }
}
/*
 * FIND:veela-ui
 * TAG:veela,fl-ui
 * WHY: Chrome mixins used by modal/sidebar/toolbars. SoT is veela, not fl.ui/library.
 */
/**
 * Native-first helper styles. Kept separate from \`modal()\` because legacy
 * \`ui-modal\` rules use containment that is unsafe for focusable dialog content.
 */
@position-try --just-block {
  inset-block-end: 0px;
}
@position-try --just-inline {
  inset-inline-end: 0px;
}
/* WHY: Sass 1.104+ if(sass($cond): …). Do not wrap the whole if() in sass() — that leaked as a property name. */
@keyframes percent-coef-x {
  from {
    --percent-x: 0;
  }
  to {
    --percent-x: 1;
  }
}
/* WHY: Sass 1.104+ if(sass($cond): …). Do not wrap the whole if() in sass() — that leaked as a property name. */
@keyframes percent-coef-y {
  from {
    --percent-y: 0;
  }
  to {
    --percent-y: 1;
  }
}
/**
 * Unified CSS Custom Property Registration System
 * 
 * This module consolidates property registration logic used across the library.
 * It provides a single source of truth for @property declarations via the
 * CSS Properties and Values API (CSS Houdini).
 * 
 * Used by:
 * - lib/core/_properties.scss (orientation, transform, layout properties)
 * - lib/basic/_typed-properties.scss (UI component properties)
 * - lib/advanced/design/ (MD3 design properties)
 */
/* stylelint-disable scss/function-no-unknown */
dialog.ui-modal-dialog {
  inline-size: min(100% - 2rem, 36rem);
  max-inline-size: calc(100dvi - 2rem);
  max-block-size: calc(100dvb - 2rem);
  margin: auto;
  padding: 0;
  border: 1px solid color-mix(in oklab, CanvasText 18%, transparent);
  border-radius: var(--radius-lg, 1rem);
  background: var(--modal-bg, Canvas);
  color: var(--modal-fg, CanvasText);
  box-shadow: var(--modal-shadow, 0 20px 60px rgba(0, 0, 0, 0.42));
  overflow: visible;
}
dialog.ui-modal-dialog::backdrop {
  background: var(--modal-backdrop-bg, rgba(0, 0, 0, 0.58));
  backdrop-filter: blur(4px);
}

.ui-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--ui-modal-fallback-z, 2147483646);
  display: grid;
  place-items: center;
  padding: 1rem;
  background: var(--modal-backdrop-bg, rgba(0, 0, 0, 0.58));
  backdrop-filter: blur(4px);
  pointer-events: auto;
}

.ui-modal-panel {
  inline-size: min(100%, 36rem);
  max-block-size: calc(100dvb - 2rem);
  overflow: auto;
  box-sizing: border-box;
  padding: var(--modal-padding, 1.25rem);
  border-radius: var(--modal-radius, var(--radius-lg, 1rem));
  background: var(--modal-bg, Canvas);
  color: var(--modal-fg, CanvasText);
  box-shadow: var(--modal-shadow, 0 20px 60px rgba(0, 0, 0, 0.42));
  pointer-events: auto;
}`})))()}var lc;function uc(){return(uc=e((()=>{lc=`/*
 * Filename: native-controls.scss
 * FullPath: modules/projects/veela.css/src/scss/ui/native-controls.scss
 * Reason for changes: Curated opt-in native control chrome entry-point.
 */
/*
 * Filename: _layers.scss
 * FullPath: modules/projects/veela.css/src/scss/_layers.scss
 * FIND:veela-layers
 * TAG:veela,style-lib
 * Reason for changes: One cascade-order registry; include view-transitions before overrides.
 */
/*
 * INVARIANT: this is the compiled-SCSS cascade-order prelude. Component, view,
 * and shell sheets join one of these layers instead of declaring local preludes.
 * JS wrap/unwrap/order lives in \`@fest-lib/style-lib\` \`layers.ts\` (\`VEELA_CASCADE_LAYERS\`).
 */
@layer tokens, base, layout, components, utilities, theme, overrides, print;
@layer components {
  :where(button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    padding-block: 0px;
    padding-inline: 0px;
    font-size: var(--font-size-sm);
    font-weight: 500;
    border-radius: var(--radius-md);
    background: var(--color-bg-alt);
    color: var(--color-fg);
    border: 1px solid var(--color-border);
    cursor: pointer;
    transition: all var(--transition-fast);
  }
  :where(button):hover:not(:disabled) {
    background: var(--color-border);
  }
  :where(button):focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
  :where(button):disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
@layer components {
  input,
  select,
  textarea {
    background-repeat: no-repeat;
    min-block-size: 2.5rem;
    font-size: inherit;
    max-inline-size: stretch;
    max-inline-size: 100cqi;
    text-overflow: ellipsis;
    overflow: auto;
    scrollbar-width: none;
  }
  textarea[data-multiline=true] {
    min-block-size: 5rem;
    resize: vertical;
  }
}`})))()}var dc;function fc(){return(fc=e((()=>{oc(),f(),cc(),uc(),dc=async e=>{await nc().catch(()=>void 0),await l(sc)?.catch(()=>void 0),e?.includeGlobalNativeControls&&await l(lc)?.catch(()=>void 0)}})))()}var pc;function mc(){return(mc=e((()=>{pc=`:host(ui-task), :host(ui-task) * {
  box-sizing: border-box;
  user-select: none;
  touch-action: manipulation;
  -webkit-user-drag: none;
  -webkit-tap-highlight-color: transparent;
  gap: 0px;
  margin: 0px;
  padding: 0px;
  border: 0px none transparent;
}
:host(ui-task) {
  /* WHY: Without host display, desktop taskbar buttons collapse to 0×0. */
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-inline-size: 2.25rem;
  min-block-size: 2.25rem;
  padding-inline: 0.45rem;
  padding-block: 0.25rem;
  border-radius: 0.5rem;
  user-select: none;
  pointer-events: auto;
  box-shadow: none;
  filter: none;
  cursor: pointer;
}
:host(ui-task) > * {
  pointer-events: none;
}
:host(ui-task) .task-icon {
  position: relative;
  display: inline-flex;
  place-content: center;
  place-items: center;
  line-height: 0;
  inline-size: 1.25rem;
  block-size: 1.25rem;
  min-inline-size: 1.25rem;
  min-block-size: 1.25rem;
}
:host(ui-task) .task-letter {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  place-items: center;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0;
  color: currentColor;
  opacity: 0.92;
  z-index: 0;
  pointer-events: none;
  user-select: none;
}
:host(ui-task) .task-icon-glyph {
  position: relative;
  z-index: 1;
  inline-size: 100%;
  block-size: 100%;
  min-inline-size: 1rem;
  min-block-size: 1rem;
  /* WHY: blank/missing Phosphor masks leave the letter visible underneath. */
  color: currentColor;
}
:host(ui-task) {
  /* When a real icon name is set, keep the letter under the glyph (not on top). */
}
:host(ui-task) .task-icon:has(ui-icon[icon]:not([icon=""])) .task-letter {
  opacity: 0.35;
}
:host(ui-task) .task-icon:has(ui-icon[icon]:not([icon=""]):not([icon=app-window])) .task-letter {
  opacity: 0;
}
:host(ui-task) .task-title {
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  max-inline-size: 8rem;
  overflow: hidden;
  text-overflow: ellipsis;
}

:host(ui-task:hover) {
  --background-tone-shift: 0.1;
  background-color: --c2-surface(var(--background-tone-shift, 0), var(--current));
  color: --u2-contrast-color(var(--background-tone-shift, 0), var(--current));
}

:host(ui-task[data-focus]) {
  border-block-end-color: --c2-on-surface(0, var(--current)) !important;
}

:host(ui-task:not([data-active])) {
  opacity: 0.6;
}`})))()}var hc,gc,_c,vc;function yc(){return(yc=e((()=>{lt(),f(),A(),mc(),hc=g(pc),gc=e=>{let t=``;if(typeof e==`string`)t=e;else if(typeof e==`object`&&e&&`value`in e){let n=e.value;t=n==null?``:String(n)}else e!=null&&typeof e!=`object`&&(t=String(e));t&&t!==`undefined`&&t!==`null`&&t!==`[object Object]`||(t=``);let n=t.trim().charAt(0);return n?n.toUpperCase():`?`},_c=(e,t,n)=>{let r=e.getAttribute(t);return r!=null&&String(r).trim()?String(r).trim():n},vc=class extends ct{title;icon;constructor(){super()}styles=()=>hc;render=function(){let e=_c(this,`title`,`Task`),t=_c(this,`icon`,`app-window`),n=gc(e);return T`
            <div part="icon" class="task-icon c2-contrast c2-transparent" data-letter=${n}>
                <span class="task-letter" part="letter" aria-hidden="true">${n}</span>
                <ui-icon class="c2-contrast c2-transparent task-icon-glyph" part="glyph" icon=${t} icon-style="duotone"></ui-icon>
            </div>
            <div part="title" class="task-title c2-contrast c2-transparent">${e}</div>
        `}},at([C({source:`attr`})],vc.prototype,`title`,void 0),at([C({source:`attr`})],vc.prototype,`icon`,void 0),vc=at([O(`ui-task`)],vc)})))()}var bc;function xc(){return(xc=e((()=>{bc=`ui-taskbar[data-type=desktop] > ui-task[data-focus] {
  background: --c2-surface(0, var(--current));
  color: --c2-on-surface(0, var(--current));
  color: --u2-contrast-color(var(--c2-surface(0, var(--current))));
}

:host(ui-taskbar[data-type=desktop]) ::slotted(ui-task[data-focus]) {
  background: --c2-surface(0, var(--current));
  color: --c2-on-surface(0, var(--current));
  color: --u2-contrast-color(var(--c2-surface(0, var(--current))));
}`})))()}function Sc(){return(Sc=e((()=>{_(),f(),xc(),g(bc)})))()}var Cc;function wc(){return(wc=e((()=>{Cc=`ui-taskbar[data-type=mobile] > ui-task[data-focus] {
  background: --c2-surface(0, var(--current));
  color: --c2-on-surface(0, var(--current));
  color: --u2-contrast-color(var(--c2-surface(0, var(--current))));
}

:host(ui-taskbar[data-type=mobile]) ::slotted(ui-task[data-focus]) {
  background: --c2-surface(0, var(--current));
  color: --c2-on-surface(0, var(--current));
  color: --u2-contrast-color(var(--c2-surface(0, var(--current))));
}`})))()}function Tc(){return(Tc=e((()=>{_(),f(),wc(),g(Cc)})))()}function Ec(){try{return globalThis.navigator?.windowControlsOverlay??null}catch{return null}}function Dc(){if(jc)return jc;if(typeof globalThis.matchMedia!=`function`)return`unknown`;try{if(globalThis.matchMedia(`(display-mode: window-controls-overlay)`).matches)return jc=`window-controls-overlay`;if(globalThis.matchMedia(`(display-mode: fullscreen)`).matches)return jc=`fullscreen`;if(globalThis.matchMedia(`(display-mode: standalone)`).matches)return jc=`standalone`;if(globalThis.matchMedia(`(display-mode: minimal-ui)`).matches)return jc=`minimal-ui`;if(globalThis.matchMedia(`(display-mode: browser)`).matches)return jc=`browser`}catch{}return jc=`unknown`}function Oc(e){if(!e?.visible||typeof e.getTitlebarAreaRect!=`function`)return null;try{let t=e.getTitlebarAreaRect();return t?{x:t.x,y:t.y,width:t.width,height:t.height}:null}catch{return null}}function kc(e){let t=Ec(),n=!!t?.visible,r=Dc(),i=n||r===`standalone`||r===`fullscreen`||r===`window-controls-overlay`||r===`minimal-ui`,a=`off`;return e&&(a=n?`wco`:i?`standalone`:`fallback`),{requested:e,wcoVisible:n,displayMode:r,titlebarRect:Oc(t),isStandaloneLike:i,surface:a}}function Ac(e){let t=()=>{jc=null,e.onChange(kc(e.getRequested()))},r=[];if(typeof globalThis.matchMedia==`function`)for(let e of[`(display-mode: window-controls-overlay)`,`(display-mode: standalone)`,`(display-mode: fullscreen)`,`(display-mode: minimal-ui)`,`(display-mode: browser)`])try{r.push(globalThis.matchMedia(e))}catch{}let i=()=>t();for(let e of r)try{e.addEventListener?.(`change`,i)}catch{try{e.addListener?.(i)}catch{}}let a=Ec(),o=()=>t();try{a?.addEventListener?.(`geometrychange`,o)}catch{}return n(t),()=>{for(let e of r)try{e.removeEventListener?.(`change`,i)}catch{try{e.removeListener?.(i)}catch{}}try{a?.removeEventListener?.(`geometrychange`,o)}catch{}}}var jc;function Mc(){return(Mc=e((()=>{t(),jc=null})))()}var Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc,$c,el,tl,nl,rl,il,al,ol,sl,cl;function ll(){return(ll=e((()=>{t(),Nc=null,Pc=null,Fc=null,Ic=null,Lc=null,Rc=null,zc=null,Bc=0,Vc=null,Hc=`#cbb8a4`,Uc=`__CWSP_NATIVE_THEME_COLOR_OWNED__`,Wc=e=>{let t=String(e||``).trim().toLowerCase();if(!t)return!1;if(t===`#007acc`||t===`#007accff`||t===`#36c`||t===`#3366cc`)return!0;let n=t.match(/^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/i);if(n&&(t?.startsWith?.(`#`)||t?.startsWith?.(`rgb`))){let e=Math.round(Number(n[1])),t=Math.round(Number(n[2])),r=Math.round(Number(n[3]));if(e<=20&&t>=100&&t<=140&&r>=180&&r<=220)return!0}return!1},Gc=()=>{try{return!!globalThis?.[Uc]}catch{return!1}},Kc=e=>{Lc=e;try{globalThis[Uc]=!!e}catch{}},qc=e=>!e||!e.isConnected||e.hasAttribute(`minimized`)?!1:e.hasAttribute(`native-mode`)?!0:e.hasAttribute(`maximized`)||e.hasAttribute(`data-desk-max`)||e.hasAttribute(`data-mobile-max`)||e.hasAttribute(`data-native-active`),Jc=()=>{if(typeof document>`u`)return null;if(Lc?.isConnected&&qc(Lc))return Lc;let e=Array.from(document.querySelectorAll(`ui-window[native-mode]:not([minimized])`));if(e.length)return e[e.length-1];let t=Array.from(document.querySelectorAll(`ui-window[data-desk-max]:not([minimized]), ui-window[maximized]:not([minimized]), ui-window[data-mobile-max]:not([minimized])`));for(let e=t.length-1;e>=0;e--){let n=t[e];if(qc(n))return n}return null},Yc=()=>{Pc||typeof MutationObserver>`u`||typeof document>`u`||(Pc=new MutationObserver(()=>{zc=null;let e=Jc();e?.isConnected?sl(e):rl()}),Pc.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`,`class`,`style`,`color-scheme`]}))},Xc=e=>{Fc||typeof MutationObserver>`u`||(Fc=new MutationObserver(()=>{if(!Gc())return;let t=(e.getAttribute(`content`)||``).toLowerCase(),n=(Rc||``).toLowerCase();if(n&&t===n&&!Wc(t))return;let r=Jc();r?sl(r):Wc(t)&&nl(Hc,!0)}),Fc.observe(e,{attributes:!0,attributeFilter:[`content`]}))},Zc=e=>{let t=String(e||``).trim();if(!t||t===`transparent`||t===`rgba(0, 0, 0, 0)`)return null;let n=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);if(n){let e=n[1];e.length===3?e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]:e.length===8&&(e=e.slice(0,6));let t=`#${e.toLowerCase()}`;return Wc(t)?null:t}let r=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(r){let e=r[4]===void 0?1:Number(r[4]);if(!Number.isFinite(e)||e<.5)return null;let t=`#${[Math.max(0,Math.min(255,Math.round(Number(r[1])))),Math.max(0,Math.min(255,Math.round(Number(r[2])))),Math.max(0,Math.min(255,Math.round(Number(r[3]))))].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`;return Wc(t)?null:t}let i=t.match(/^rgba?\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/i);if(i){let e=1;if(i[4]!==void 0&&(e=String(i[4]).endsWith(`%`)?Number(i[4])/100:Number(i[4])),!Number.isFinite(e)||e<.5)return null;let t=`#${[Math.max(0,Math.min(255,Math.round(Number(i[1])))),Math.max(0,Math.min(255,Math.round(Number(i[2])))),Math.max(0,Math.min(255,Math.round(Number(i[3]))))].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`;return Wc(t)?null:t}try{if(typeof document>`u`)return null;Ic||(Ic=document.createElement(`canvas`),Ic.width=1,Ic.height=1);let e=Ic.getContext(`2d`,{willReadFrequently:!0});if(!e)return null;e.fillStyle=`#000000`,e.fillStyle=t;let n=String(e.fillStyle||``);if(n.startsWith(`#`)&&n.length>=7){let e=n.slice(0,7).toLowerCase();return Wc(e)?null:e}return Zc(n)}catch{return null}},Qc=()=>{if(typeof document>`u`)return null;let e=document.querySelector(`meta[data-theme-color]`)||document.querySelector(`meta[name="theme-color"]`);e||(e=document.createElement(`meta`),e.setAttribute(`name`,`theme-color`),e.setAttribute(`data-theme-color`,``),document.head?.appendChild(e));try{let t=Array.from(document.querySelectorAll(`meta[name="theme-color"]`));for(let n of t)n!==e&&n.remove()}catch{}return Xc(e),e},$c=(e,t)=>{try{let n=document.createElement(`div`);n.setAttribute(`data-theme-color-probe`,`true`),n.style.cssText=`position:fixed;left:-8px;top:-8px;inline-size:4px;block-size:4px;pointer-events:none;opacity:0;background:${t}`,e.appendChild(n);let r=Zc(getComputedStyle(n).backgroundColor);return n.remove(),r}catch{return null}},el=()=>{if(zc)return zc;try{let e=getComputedStyle(document.documentElement).getPropertyValue(`--color-surface-container-low`).trim();zc=Zc(e)||$c(document.documentElement,`var(--color-surface-container-low, Canvas)`)||Hc}catch{zc=Hc}return zc},tl=e=>{let t=e.querySelector(`.env-ui-window__body`),n=t?.querySelector(`.settings-screen__top, .view-settings, .view-explorer, .cw-view-viewer-shell`)||t;if(n){let e=Zc(getComputedStyle(n).backgroundColor);if(e)return e}return el()},nl=(e,t=!1)=>{let n=Qc();if(!n||!e)return;let r=e.toLowerCase();Wc(r)&&(r=Hc);let i=(n.getAttribute(`content`)||``).toLowerCase();if((i!==r||t||Wc(i))&&(n.setAttribute(`content`,r),n.setAttribute(`data-theme-color`,``),n.removeAttribute(`media`),Rc=r,t||i!==r||Wc(i)))try{let e=n.parentNode||document.head;e?.removeChild(n),e?.appendChild(n)}catch{}},rl=()=>{if(typeof document>`u`||Jc())return;Kc(null),Rc=null;let e=Qc();if(!e)return;let t=document.documentElement,n=getComputedStyle(t),r=document.body?getComputedStyle(document.body):null,i=Zc(n.getPropertyValue(`--color-surface-container-low`).trim())||Zc(n.getPropertyValue(`--color-surface`).trim())||Zc(n.getPropertyValue(`--ui-win-titlebar-bg`).trim())||(r?Zc(r.backgroundColor):null)||Zc(n.backgroundColor);i?nl(i):Wc(String(e.getAttribute(`content`)||``))&&nl(Hc,!0),Yc()},il=e=>e.hasAttribute(`maximized`)||e.hasAttribute(`data-desk-max`)||e.hasAttribute(`data-mobile-max`)||e.hasAttribute(`data-native-active`),al=()=>{if(Bc){if(typeof cancelIdleCallback==`function`)try{cancelIdleCallback(Bc)}catch{clearTimeout(Bc)}else clearTimeout(Bc);Bc=0,Vc=null}},ol=e=>{if(Vc=e,Bc)return;let t=()=>{Bc=0;let e=Vc;Vc=null,e?.isConnected&&(e.hasAttribute(`minimized`)||(e.hasAttribute(`native-mode`)||il(e))&&(nl(tl(e)||Hc,!1),Yc()))};Bc=typeof requestIdleCallback==`function`?requestIdleCallback(t,{timeout:120}):setTimeout(t,0)},sl=e=>{if(!e||typeof document>`u`||e.hasAttribute(`minimized`)||!e.hasAttribute(`native-mode`)&&!il(e)&&!qc(e))return;let t=Qc();if(t){if(Nc==null){let e=t.getAttribute(`content`)||``;Nc=Wc(e)?``:e}Kc(e),Wc(String(t.getAttribute(`content`)||``))&&nl(Hc,!1),Rc&&!Wc(Rc)?(nl(Rc,!1),Yc()):ol(e)}},cl=e=>{if(typeof document>`u`||!document.querySelector(`meta[name="theme-color"]`))return;let t=Jc();if(t&&t!==e){sl(t);return}let n=Array.from(document.querySelectorAll(`ui-window[native-mode]:not([minimized]), ui-window[data-desk-max]:not([minimized]), ui-window[maximized]:not([minimized]), ui-window[data-mobile-max]:not([minimized])`)).filter(t=>t!==e&&qc(t));n.length?sl(n[n.length-1]):(Kc(null),Rc=null,al(),Nc!=null&&Nc&&!Wc(Nc)?(nl(Nc,!0),Nc=null):(Nc=null,rl()))},typeof document<`u`&&n(()=>{try{rl()}catch{}})})))()}var ul;function dl(){return(dl=e((()=>{ul=`/*
 * Filename: window.scss
 * FullPath: modules/projects/veela.css/src/scss/ui/components/window.scss
 * Change date and time: 23.09.20_23.08.2026
 * Reason for changes: Empty footer-handler collapsed — slot child broke :empty / :has-slotted.
 * FIND:win-footer
 */
/* Shadow sheets import the canonical color function definition. */
/*
 * Filename: _color-mod.scss
 * FullPath: modules/projects/veela.css/src/scss/core/_color-mod.scss
 * Reason for changes: Single source for the custom color modulation function.
 */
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
  result: oklch(from var(--base-color) calc(l + (0.985 - l) * var(--to-white) + (0.16 - l) * var(--to-black)) calc(c * var(--chroma-scale)) h);
}
@function --u2-contrast-color(--base-color-bg <color>) returns <color> {
  result: color-mix(in oklch, contrast-color(var(--base-color-bg)) 80%, var(--base-color));
}
@layer components {
  :host(ui-window) {
    /* Tokens — light defaults via light-dark(); dark flips with color-scheme / data-theme */
    --ui-win-radius: var(--radius-lg, 0.75rem);
    --ui-win-titlebar-height: 2.5rem;
    --ui-win-footer-min: 2.25rem;
    --ui-win-control-size: 1.75rem;
    --ui-win-icon-size: var(--ui-window-icon-size, 0.95rem);
    --ui-win-gap: 0.5rem;
    --ui-win-pad-inline: 0.75rem;
    --ui-win-pad-block: 0.65rem;
    /*
     * Prefer document \`--color-*\` (concrete under data-theme) so Light/Dark pins win.
     * light-dark() kept only as last-resort when veela tokens are absent.
     */
    --ui-win-seed: var(--base-color, var(--color-primary, #5a9ec8));
    --ui-win-bg: var(--color-surface-container-low, light-dark(
        --u2-color-mod(var(--ui-win-seed), 70),
        --u2-color-mod(var(--ui-win-seed), 930)
    ));
    --ui-win-fg: var(--color-on-surface, light-dark(
        --u2-color-mod(var(--ui-win-seed), 900),
        --u2-color-mod(var(--ui-win-seed), 100)
    ));
    --ui-win-muted: var(--color-on-surface-variant, light-dark(
        --u2-color-mod(var(--ui-win-seed), 700),
        --u2-color-mod(var(--ui-win-seed), 280)
    ));
    --ui-win-border: color-mix(in oklab, var(--ui-win-fg) 12%, transparent);
    --ui-win-titlebar-bg: var(--color-surface-container-low, light-dark(
        --u2-color-mod(var(--ui-win-seed), 40),
        --u2-color-mod(var(--ui-win-seed), 960)
    ));
    --ui-win-content-bg: var(--color-surface-container-low, light-dark(
        --u2-color-mod(var(--ui-win-seed), 40),
        --u2-color-mod(var(--ui-win-seed), 950)
    ));
    --ui-win-footer-bg: var(--color-surface-container-low, light-dark(
        --u2-color-mod(var(--ui-win-seed), 120),
        --u2-color-mod(var(--ui-win-seed), 900)
    ));
    --ui-win-shadow:
        light-dark(
            0 18px 40px -18px rgb(15 23 42 / 0.28),
            0 22px 48px -16px rgb(0 0 0 / 0.55)
        );
    /* WHY: transparent idle so controls share the solid titlebar fill (no “chip strip”). */
    --ui-win-control-bg: transparent;
    --ui-win-control-bg-hover: color-mix(in oklab, var(--ui-win-fg) 14%, transparent);
    --ui-win-control-fg: var(--ui-win-fg);
    --ui-win-close-bg: transparent;
    --ui-win-close-bg-hover: light-dark(
        --u2-color-mod(#ef4444, 550),
        --u2-color-mod(#ef4444, 480)
    );
    --ui-win-close-fg: var(--ui-win-fg);
    --ui-win-close-fg-hover: --u2-color-mod(var(--ui-win-seed), 40);
    --icon-color: var(--ui-win-fg);
    /* WHY: do not set --icon-size on the host — it inherits into Explorer/viewer
     * and shrinks list + toolbar glyphs to titlebar chrome size (0.95rem). */
    /*
     * WHY: \`light dark\` made window chrome follow OS while Settings locked light — cream panel
     * + dark-scheme fg. Inherit document/app scheme; explicit data-theme still wins below.
     */
    color-scheme: inherit;
    box-sizing: border-box;
    /* WHY: Prefer :host display over setting style attr in CE lifecycle (createElement rules). */
    display: block;
    position: relative;
    inline-size: var(--ui-win-width, min(32rem, 92vw));
    block-size: var(--ui-win-height, min(22rem, 70vh));
    min-inline-size: 16rem;
    min-block-size: 10rem;
    color: var(--ui-win-fg);
    font-family: "InterVariable", "Inter", "Segoe UI", ui-sans-serif, system-ui, sans-serif;
    font-size: 0.875rem;
    line-height: 1.35;
    border-radius: var(--ui-win-radius);
    overflow: hidden;
    box-shadow: var(--ui-win-shadow);
    isolation: isolate;
    contain: layout paint style;
    container-type: inline-size;
    container-name: ui-window;
  }
  :host(ui-window),
  :host(ui-window) *,
  :host(ui-window) *::before,
  :host(ui-window) *::after {
    box-sizing: border-box;
  }
  :host(ui-window) {
    /* WHY: footer always contains <slot>, so :empty / :has-slotted never hid the slab. */
  }
  :host(ui-window) .footer-handler[data-empty],
  :host(ui-window) .footer-handler[hidden] {
    display: none !important;
  }
  /* Explicit theme overrides (playground / app shell) */
  :host(ui-window[data-theme=light]),
  :host(ui-window.theme-light) {
    color-scheme: light;
  }
  :host(ui-window[data-theme=dark]),
  :host(ui-window.theme-dark) {
    color-scheme: dark;
  }
  :host(ui-window[managed]) {
    position: absolute;
    /* WHY: environment-shell owns geometry via inline left/top/width/height. */
    transform: none !important;
  }
  /* WHY: Focused window gets a slightly stronger edge so z-order changes are visible. */
  :host(ui-window[managed][data-focused]) {
    box-shadow: var(--ui-win-shadow), 0 0 0 1px color-mix(in oklab, var(--ui-win-fg) 22%, transparent);
  }
  /*
   * WHY: CWSP views own their chrome padding; default ui-window pad crushed toolbars into overlaps.
   * INVARIANT: \`native-mode\` / \`data-native-active\` need the same flex fill as \`managed\`, otherwise
   * slotted Explorer (\`.view-explorer\` → \`ui-file-manager\`) collapses to toolbar-only height.
   */
  :host(ui-window[managed]) .content-handler,
  :host(ui-window[native-mode]) .content-handler,
  :host(ui-window[data-native-active]) .content-handler {
    padding: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  :host(ui-window[managed]) .content-handler ::slotted(*),
  :host(ui-window[native-mode]) .content-handler ::slotted(*),
  :host(ui-window[data-native-active]) .content-handler ::slotted(*) {
    flex: 1 1 auto;
    min-block-size: 0;
    min-inline-size: 0;
    max-inline-size: none;
    inline-size: 100%;
    block-size: 100%;
  }
  :host(ui-window[maximized]) {
    --ui-win-radius: 0;
    inset: 0 !important;
    inline-size: 100% !important;
    block-size: 100% !important;
    border-radius: 0;
    transform: none !important;
  }
  /*
   * Mobile (env shell): full-bleed; Home FAB overlays the window (no dock slab).
   * Titlebar becomes an empty spacer under the transparent overlay statusband
   * (\`--env-status-inset-top\`) unless standalone (\`data-no-titlebar\`).
   */
  :host(ui-window[data-mobile-max]) {
    --ui-win-radius: 0;
    /* Spacer height matches overlay status / notch when status-gap is on. */
    --ui-win-titlebar-height: var(--env-status-inset-top, max(2rem, env(safe-area-inset-top, 0px)));
    inset: 0 !important;
    inline-size: 100% !important;
    block-size: 100% !important;
    border-radius: 0;
    transform: none !important;
  }
  @media screen and (pointer: coarse) and (hover: none) {
    :host(ui-window[data-mobile-max]) {
      block-size: stretch !important;
    }
  }
  :host(ui-window[data-mobile-max]) .title-minimize,
  :host(ui-window[data-mobile-max]) .title-maximize,
  :host(ui-window[data-mobile-max]) .title-close,
  :host(ui-window[data-mobile-max]) .title-exit-native {
    display: none !important;
  }
  :host(ui-window[data-mobile-max]) .title-handler {
    cursor: default;
    /* WHY: transparent spacer sampled as black theme-color and broke Settings/Launcher unity. */
    background: var(--ui-win-titlebar-bg, var(--color-surface-container-low, --u2-color-mod(var(--ui-win-seed), 940)));
    border-block-end: 0;
    min-block-size: var(--ui-win-titlebar-height);
    padding-block: 0;
    pointer-events: none;
  }
  :host(ui-window[data-mobile-max]) .title-handler-main,
  :host(ui-window[data-mobile-max]) .title-handler-actions,
  :host(ui-window[data-mobile-max]) .title-handler-buttons {
    display: none !important;
  }
  /* WHY: a squeezed desktop pane (Cursor debug) is under 640px but still has a mouse.
   * Phone chrome stays hidden; fine pointers keep close / minimize on screen. */
  @media (pointer: fine) {
    :host(ui-window[data-mobile-max]) {
      --ui-win-titlebar-height: 2.5rem;
    }
    :host(ui-window[data-mobile-max]) .title-minimize,
    :host(ui-window[data-mobile-max]) .title-maximize,
    :host(ui-window[data-mobile-max]) .title-close,
    :host(ui-window[data-mobile-max]) .title-exit-native {
      display: inline-flex !important;
    }
    :host(ui-window[data-mobile-max]) .title-handler {
      pointer-events: auto;
      cursor: default;
    }
    :host(ui-window[data-mobile-max]) .title-handler-main,
    :host(ui-window[data-mobile-max]) .title-handler-actions,
    :host(ui-window[data-mobile-max]) .title-handler-buttons {
      display: flex !important;
      pointer-events: auto;
    }
  }
  /* Standalone PWA mobile: no titlebar — content is edge-to-edge (safe-area via views if needed). */
  :host(ui-window[data-no-titlebar]) {
    --ui-win-titlebar-height: 0px;
  }
  :host(ui-window[data-no-titlebar]) .title-handler {
    display: none !important;
  }
  /* Desktop/fullscreen with status overlay: maximized windows also reserve the top band. */
  :host(ui-window[data-status-gap]:not([data-no-titlebar])) {
    --ui-win-titlebar-height: var(--env-status-inset-top, max(2rem, env(safe-area-inset-top, 0px)));
  }
  :host(ui-window[data-status-gap]:not([data-no-titlebar])) .title-handler {
    cursor: default;
    background: var(--ui-win-titlebar-bg, var(--color-surface-container-low, --u2-color-mod(var(--ui-win-seed), 940)));
    border-block-end: 0;
    min-block-size: var(--ui-win-titlebar-height);
    padding-block: 0;
    pointer-events: none;
  }
  :host(ui-window[data-status-gap]:not([data-no-titlebar])) .title-handler-main,
  :host(ui-window[data-status-gap]:not([data-no-titlebar])) .title-handler-actions,
  :host(ui-window[data-status-gap]:not([data-no-titlebar])) .title-handler-buttons {
    display: none !important;
  }
  /* WHY: status-gap hides chrome under the overlay band. A fine pointer in a
   * narrow pane still needs Close — the band is not a phone gesture surface. */
  @media (pointer: fine) {
    :host(ui-window[data-mobile-max][data-status-gap]:not([data-no-titlebar])) {
      --ui-win-titlebar-height: 2.5rem;
    }
    :host(ui-window[data-mobile-max][data-status-gap]:not([data-no-titlebar])) .title-handler {
      pointer-events: auto;
    }
    :host(ui-window[data-mobile-max][data-status-gap]:not([data-no-titlebar])) .title-handler-main,
    :host(ui-window[data-mobile-max][data-status-gap]:not([data-no-titlebar])) .title-handler-actions,
    :host(ui-window[data-mobile-max][data-status-gap]:not([data-no-titlebar])) .title-handler-buttons {
      display: flex !important;
      pointer-events: auto;
    }
  }
  :host(ui-window[data-desk-max]) {
    --ui-win-radius: 0;
    /* WHY: titlebar is inside the window — subtracting it left a shadowed slab above the taskbar (PWA). */
    inset: 0 0 var(--env-shell-chrome-stack-reserve, 2.5rem) 0 !important;
    inline-size: auto !important;
    block-size: auto !important;
    border-radius: 0;
    box-shadow: none !important;
    transform: none !important;
  }
  @media screen and (pointer: coarse) and (hover: none) {
    :host(ui-window[data-desk-max]) {
      block-size: stretch !important;
    }
  }
  :host(ui-window[managed][data-focused][data-desk-max]) {
    box-shadow: none !important;
  }
  :host(ui-window[minimized]) {
    block-size: var(--ui-win-titlebar-height) !important;
    min-block-size: var(--ui-win-titlebar-height);
  }
  :host(ui-window[minimized]) .content-handler,
  :host(ui-window[minimized]) .footer-handler,
  :host(ui-window[minimized]) .window-resizer {
    display: none;
  }
  :host(ui-window[hidden-window]) {
    visibility: hidden !important;
    pointer-events: none !important;
  }
  :host(ui-window[maximized]) .window-resizer,
  :host(ui-window[data-mobile-max]) .window-resizer,
  :host(ui-window[data-desk-max]) .window-resizer,
  :host(ui-window[data-native-active]) .window-resizer {
    display: none;
  }
  /* -------------------------------------------------------------------------- */
  /* native-mode: full-bleed + WCO / standalone / in-tab fallback               */
  /* -------------------------------------------------------------------------- */
  :host(ui-window[native-mode]),
  :host(ui-window[data-native-active]) {
    --ui-win-radius: 0;
    position: fixed !important;
    inset: 0 !important;
    inline-size: 100% !important;
    block-size: 100% !important;
    max-inline-size: none;
    max-block-size: none;
    border-radius: 0;
    transform: none !important;
    box-shadow: none;
    /* WHY: above env chrome (~2e9 in env vars can minify oddly); stay under system overlays. */
    z-index: 100000;
  }
  :host(ui-window[data-native-wco]) .title-handler,
  :host(ui-window[data-native-standalone]) .title-handler {
    /* Prefer standardized window-drag; keep Chromium legacy aliases. */
    window-drag: move;
    app-region: drag;
    -webkit-app-region: drag;
    cursor: default;
    /* Titleband: cover WCO / safe-area strip */
    min-block-size: max(var(--ui-win-titlebar-height), env(titlebar-area-height, var(--ui-win-titlebar-area-height, 0px)), env(safe-area-inset-top, 0px) + 1.75rem);
    padding-block-start: max(env(safe-area-inset-top, 0px), env(titlebar-area-y, 0px));
    padding-inline-start: max(env(safe-area-inset-left, 0px), env(titlebar-area-x, var(--ui-win-titlebar-area-x, 0px)), var(--ui-win-pad-inline));
    padding-inline-end: max(env(safe-area-inset-right, 0px), max(0px, 100vi - env(titlebar-area-x, 0px) - env(titlebar-area-width, 100vi)), var(--ui-win-pad-inline));
  }
  :host(ui-window[data-native-wco]) .title-handler-buttons,
  :host(ui-window[data-native-wco]) .title-handler-actions,
  :host(ui-window[data-native-standalone]) .title-handler-buttons,
  :host(ui-window[data-native-standalone]) .title-handler-actions,
  :host(ui-window[data-native-wco]) .title-handler-buttons button,
  :host(ui-window[data-native-standalone]) .title-handler-buttons button {
    window-drag: none;
    app-region: no-drag;
    -webkit-app-region: no-drag;
  }
  /* WCO: OS owns min/max/close — hide custom duplicates. */
  :host(ui-window[data-native-wco]) .title-minimize,
  :host(ui-window[data-native-wco]) .title-maximize,
  :host(ui-window[data-native-wco]) .title-close,
  :host(ui-window[data-native-wco]) .title-exit-native {
    display: none !important;
  }
  /* Mobile / installed standalone: hide resize-like chrome; keep exit-native for env restore. */
  :host(ui-window[data-native-standalone]) .title-minimize,
  :host(ui-window[data-native-standalone]) .title-maximize,
  :host(ui-window[data-native-standalone]) .title-close {
    display: none !important;
  }
  :host(ui-window[data-native-active]) .footer-handler[data-empty],
  :host(ui-window[data-native-active]) .footer-handler[hidden],
  :host(ui-window[data-mobile-max]) .footer-handler {
    display: none !important;
  }
  /*
   * WHY: \`.title-handler-buttons button { display: inline-flex }\` beats bare \`[hidden]\` /
   * \`.title-exit-native { display: none }\` — without !important the 4th control always leaks.
   * INVARIANT: exit-native only for installed standalone; fallback uses maximize as exit.
   */
  .title-exit-native,
  .title-exit-native[hidden] {
    display: none !important;
  }
  :host(ui-window[data-native-standalone]) .title-exit-native:not([hidden]) {
    display: inline-flex !important;
  }
  .window-container {
    display: grid;
    grid-template-rows: minmax(0, max-content) minmax(0, 1fr) minmax(0, max-content);
    grid-template-areas: "title" "content" "footer";
    inline-size: 100%;
    block-size: 100%;
    background: var(--ui-win-bg);
    color: var(--ui-win-fg);
    border: 1px solid var(--ui-win-border);
    border-radius: inherit;
    overflow: hidden;
    /* WHY: isolate title vs content stacking so slotted paint cannot cover chrome. */
    isolation: isolate;
  }
  .title-handler {
    grid-area: title;
    /*
     * WHY: Slotted view roots (e.g. settings) can create stacking contexts that paint over
     * the title grid row and swallow drag + min/max/close. Keep chrome above content.
     * INVARIANT: title z > content z (same pattern as env \`.wf-frame\` titlebar).
     */
    position: relative;
    z-index: 50;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    gap: var(--ui-win-gap);
    min-block-size: var(--ui-win-titlebar-height);
    padding-inline: var(--ui-win-pad-inline);
    padding-block: 0.35rem;
    background: var(--ui-win-titlebar-bg);
    /*border-block-end: 1px solid var(--ui-win-border);*/
    border: 0px none transparent;
    border-block-end: 0px none transparent;
    cursor: grab;
    user-select: none;
    touch-action: none;
    pointer-events: auto;
  }
  .title-handler:active {
    cursor: grabbing;
  }
  .title-handler-main {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-inline-size: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .title-handler-main ::slotted(*),
  .title-handler-main .title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .title-handler-actions {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    min-inline-size: 0;
  }
  .title-handler-buttons {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    flex-shrink: 0;
    position: relative;
    z-index: 51;
    pointer-events: auto;
    background: transparent;
    /* WHY: parent titlebar uses touch-action:none for drag; controls need click synthesis. */
    touch-action: manipulation;
  }
  .title-handler-buttons button,
  .title-handler-actions button {
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: var(--ui-win-control-size);
    block-size: var(--ui-win-control-size);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--ui-win-control-bg);
    color: var(--ui-win-control-fg);
    --icon-color: currentColor;
    cursor: pointer;
    pointer-events: auto;
    transition: background-color 0.15s ease, color 0.15s ease, transform 0.12s ease;
  }
  .title-handler-buttons button:hover,
  .title-handler-actions button:hover {
    background: var(--ui-win-control-bg-hover);
  }
  .title-handler-buttons button:active,
  .title-handler-actions button:active {
    transform: scale(0.94);
  }
  .title-handler-buttons button:focus-visible,
  .title-handler-actions button:focus-visible {
    outline: 2px solid color-mix(in oklab, var(--color-primary, #5a7fff) 70%, transparent);
    outline-offset: 2px;
  }
  .title-handler-buttons button ui-icon,
  .title-handler-actions button ui-icon {
    inline-size: var(--ui-win-icon-size);
    block-size: var(--ui-win-icon-size);
    min-inline-size: var(--ui-win-icon-size);
    min-block-size: var(--ui-win-icon-size);
    flex-shrink: 0;
    --ui-icon-size: var(--ui-win-icon-size);
    --ui-icon-padding: 0;
    pointer-events: none;
  }
  .title-handler-buttons .title-close {
    background: var(--ui-win-close-bg);
    color: var(--ui-win-close-fg);
    --icon-color: currentColor;
  }
  .title-handler-buttons .title-close:hover {
    background: var(--ui-win-close-bg-hover);
    color: var(--ui-win-close-fg-hover);
  }
  /* Maximize glyph swaps via JS (\`#syncMaximizeIcon\`) — one ui-icon, never dual corners. */
  .content-handler {
    grid-area: content;
    /*
     * WHY (radical): views with \`position: fixed; inset: 0\` (settings/markdown) escape the
     * content grid and swallow titlebar hits. \`transform\` makes this the fixed containing
     * block; \`contain: paint\` keeps compositing under the chrome row.
     */
    position: relative;
    z-index: 0;
    isolation: isolate;
    transform: translateZ(0);
    contain: paint;
    min-block-size: 0;
    min-inline-size: 0;
    overflow: auto;
    padding: 0px; /*var(--ui-win-pad-block) var(--ui-win-pad-inline);*/
    background: var(--ui-win-content-bg);
    color: var(--ui-win-fg);
    /*
     * WHY: \`:host(ui-window[hidden-window])\` sets \`pointer-events: none !important\` on the host;
     * without an explicit \`auto\` here the slotted view inherits \`none\` and the entire body
     * (settings tabs, explorer, etc.) becomes unclickable even while visible.
     */
    pointer-events: auto;
    /*
     * INVARIANT: window content does not inherit the titlebar icon token.
     * Explorer and other views choose their own component token locally.
     */
  }
  .content-handler ::slotted(*) {
    max-inline-size: 100%;
    /* WHY: keep view roots inside the content box; do not cover chrome. */
    max-block-size: 100%;
    min-block-size: 0;
    pointer-events: auto;
  }
  .footer-handler {
    grid-area: footer;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.5rem;
    min-block-size: var(--ui-win-footer-min);
    padding: 0.45rem var(--ui-win-pad-inline);
    background: var(--ui-win-footer-bg);
    border-block-start: 1px solid var(--ui-win-border);
    color: var(--ui-win-muted);
  }
  .footer-handler[data-empty], .footer-handler[hidden] {
    display: none;
  }
  /* SE resize affordance (optional slot / child) */
  .window-resizer {
    position: absolute;
    z-index: 4;
    inset-inline-end: 4px;
    inset-block-end: 4px;
    inline-size: 12px;
    block-size: 12px;
    cursor: nwse-resize;
    border-radius: 2px;
    background: linear-gradient(135deg, transparent 48%, color-mix(in oklab, var(--ui-win-muted) 55%, transparent) 50%);
    opacity: 0.55;
    pointer-events: auto;
  }
  .window-resizer:hover {
    opacity: 0.9;
  }
  /*
   * WHY: Inline \`container-type: size\` on \`.content-handler\` + print \`height: auto\` sizes
   * the box as empty (size containment). Chrome then paginates blank pages.
   * INVARIANT: Print kills size/paint containment and lets slotted markdown grow.
   */
  @media print {
    :host(ui-window) {
      display: block !important;
      position: static !important;
      inset: auto !important;
      transform: none !important;
      overflow: visible !important;
      contain: none !important;
      container-type: normal !important;
      isolation: auto !important;
      inline-size: 100% !important;
      max-inline-size: 100% !important;
      block-size: auto !important;
      min-block-size: 0 !important;
      max-block-size: none !important;
      height: auto !important;
      min-height: 0 !important;
      max-height: none !important;
      box-shadow: none !important;
      border: none !important;
      border-radius: 0 !important;
      background: #fff !important;
      color: #000 !important;
    }
    .window-container {
      display: block !important;
      overflow: visible !important;
      contain: none !important;
      isolation: auto !important;
      inline-size: 100% !important;
      block-size: auto !important;
      height: auto !important;
      min-block-size: 0 !important;
      max-block-size: none !important;
      border: none !important;
      box-shadow: none !important;
      background: #fff !important;
      color: #000 !important;
    }
    .title-handler,
    .window-resizer,
    .footer-handler {
      display: none !important;
    }
    .content-handler,
    :host(ui-window[managed]) .content-handler,
    :host(ui-window[native-mode]) .content-handler,
    :host(ui-window[data-native-active]) .content-handler {
      display: block !important;
      position: static !important;
      transform: none !important;
      contain: none !important;
      container-type: normal !important;
      overflow: visible !important;
      isolation: auto !important;
      flex: none !important;
      inline-size: 100% !important;
      block-size: auto !important;
      min-block-size: 0 !important;
      max-block-size: none !important;
      height: auto !important;
      background: #fff !important;
      color: #000 !important;
    }
    .content-handler ::slotted(*),
    :host(ui-window[managed]) .content-handler ::slotted(*),
    :host(ui-window[native-mode]) .content-handler ::slotted(*),
    :host(ui-window[data-native-active]) .content-handler ::slotted(*) {
      display: block !important;
      flex: none !important;
      overflow: visible !important;
      contain: none !important;
      inline-size: 100% !important;
      max-inline-size: 100% !important;
      block-size: auto !important;
      min-block-size: 0 !important;
      max-block-size: none !important;
      height: auto !important;
    }
  }
}`})))()}var fl,pl,ml,hl,gl,_l,vl;function yl(){return(yl=e((()=>{t(),A(),_(),f(),lt(),he(),Mc(),ll(),dl(),fl=g(ul),pl=`minus`,ml=`corners-out`,hl=`corners-in`,gl=`x`,_l=Object.freeze({w:240,h:160}),vl=class extends st{titleHandler;contentHandler;footerHandler;resizer;#e=i(0);#t=i(0);#n=null;#r=null;#i=null;#a=null;#o=null;#s=null;#c=null;#l=!1;#u=0;#d=0;#f=null;#p=null;#m=null;styles=function(){return fl};render=function(){return T`<div class="window-container" part="window-container">
            <header class="title-handler" part="title-handler">
                <div class="title-handler-main" part="title">
                    <slot name="title"></slot>
                </div>
                <div class="title-handler-actions" part="actions">
                    <slot name="actions"></slot>
                </div>
                <div class="title-handler-buttons" part="controls" data-no-drag>
                    <button class="title-minimize" type="button" aria-label="Minimize" title="Minimize" data-no-drag data-ui-win-action="minimize">
                        <ui-icon icon=${pl}></ui-icon>
                    </button>
                    <button class="title-maximize" type="button" aria-label="Maximize" title="Maximize" data-no-drag data-ui-win-action="maximize">
                        <ui-icon icon=${ml}></ui-icon>
                    </button>
                    <button
                        class="title-exit-native"
                        type="button"
                        aria-label="Exit native"
                        title="Exit native"
                        data-no-drag
                        data-ui-win-action="exit-native"
                        hidden
                    >
                        <ui-icon icon=${hl}></ui-icon>
                    </button>
                    <button class="title-close" type="button" aria-label="Close" title="Close" data-no-drag data-ui-win-action="close">
                        <ui-icon icon=${gl}></ui-icon>
                    </button>
                </div>
            </header>
            <div class="content-handler" part="content-handler" style="container-type: size;">
                <slot name="content"></slot>
                <slot></slot>
            </div>
            <footer class="footer-handler" part="footer-handler">
                <slot name="footer"></slot>
            </footer>
            <div class="window-resizer" part="resizer" aria-hidden="true" data-no-drag></div>
        </div>`};constructor(){super()}get managed(){return this.hasAttribute(`managed`)}get nativeMode(){return this.hasAttribute(`native-mode`)}set nativeMode(e){this.toggleAttribute(`native-mode`,!!e),this.#y()}get nativeSurface(){return this.#f?.surface??(this.nativeMode?`fallback`:`off`)}onInitialize(){super.onInitialize()}onRender(){super.onRender(),this.#h()}connectedCallback(){super.connectedCallback?.(),this.#h(),this.#v()}disconnectedCallback(){n(()=>{this.isConnected||(this.#s?.(),this.#s=null,this.#c?.disconnect(),this.#c=null,this.#o?.disconnect(),this.#o=null,this.#a?.(),this.#a=null,this.#l=!1,this.#u=0,this.#i?.(),this.#i=null,this.#n?.(),this.#n=null,this.#r?.(),this.#r=null,this.#p?.(),this.#p=null,this.#m=null,super.disconnectedCallback?.())})}#h(){let e=()=>{this.#A(),this.#w(),this.#n||this.#j(),this.#r||this.#M(),this.#g(),this.#l||this.#u++<12&&requestAnimationFrame(e)};n(e)}#g(){if(this.#p){this.#_();return}let e=this.shadowRoot?.querySelector?.(`slot[name="footer"]`);if(!(e instanceof HTMLSlotElement))return;let t=()=>this.#_();e.addEventListener(`slotchange`,t),this.#p=()=>e.removeEventListener(`slotchange`,t),this.#_()}#_(){let e=this.shadowRoot?.querySelector?.(`slot[name="footer"]`),t=this.shadowRoot?.querySelector?.(`.footer-handler`);if(!(e instanceof HTMLSlotElement)||!(t instanceof HTMLElement))return;let n=!e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||e.nodeType===Node.TEXT_NODE&&!!e.textContent?.trim());t.toggleAttribute(`data-empty`,n),t.hidden=n}#v(){this.#s||(this.#s=Ac({getRequested:()=>this.nativeMode,onChange:e=>this.#b(e)}),typeof MutationObserver<`u`&&!this.#c&&(this.#c=new MutationObserver(e=>{let t=!1,n=!1;for(let r of e)r.attributeName===`native-mode`&&(t=!0),(r.attributeName===`maximized`||r.attributeName===`data-desk-max`||r.attributeName===`data-mobile-max`)&&(n=!0);(t||n)&&this.#y(),n&&this.#S()}),this.#c.observe(this,{attributes:!0,attributeFilter:[`native-mode`,`maximized`,`data-desk-max`,`data-mobile-max`]})))}#y(){this.#b(kc(this.nativeMode))}#b(e){let t=this.nativeMode||this.hasAttribute(`data-desk-max`)||this.hasAttribute(`maximized`)||this.hasAttribute(`data-mobile-max`);if(this.#f?.surface===e.surface&&this.#m===t&&this.#n){this.#f=e;return}this.#f=e;let n=this;n.toggleAttribute(`data-native-wco`,e.surface===`wco`),n.toggleAttribute(`data-native-standalone`,e.surface===`standalone`),n.toggleAttribute(`data-native-fallback`,e.surface===`fallback`),n.toggleAttribute(`data-native-active`,e.surface!==`off`),this.#x(e.surface),e.titlebarRect?(n.style.setProperty(`--ui-win-titlebar-area-x`,`${e.titlebarRect.x}px`),n.style.setProperty(`--ui-win-titlebar-area-y`,`${e.titlebarRect.y}px`),n.style.setProperty(`--ui-win-titlebar-area-width`,`${e.titlebarRect.width}px`),n.style.setProperty(`--ui-win-titlebar-area-height`,`${e.titlebarRect.height}px`)):(n.style.removeProperty(`--ui-win-titlebar-area-x`),n.style.removeProperty(`--ui-win-titlebar-area-y`),n.style.removeProperty(`--ui-win-titlebar-area-width`),n.style.removeProperty(`--ui-win-titlebar-area-height`)),this.#n?.(),this.#n=null,this.#r?.(),this.#r=null,this.#j(),this.#M(),this.#S(),t!==this.#m&&(this.#m=t,t?sl(this):(cl(this),rl())),this.dispatchEvent(new CustomEvent(`window-native-change`,{bubbles:!0,composed:!0,detail:e}))}#x(e=this.nativeSurface){let t=this.shadowRoot?.querySelector(`.title-exit-native`);t&&(t.hidden=e!==`standalone`)}#S(){let e=this.shadowRoot?.querySelector(`.title-maximize`),t=e?.querySelector(`ui-icon`);if(!e||!t)return;let n=!(this.nativeMode&&this.nativeSurface===`fallback`)&&(this.hasAttribute(`maximized`)||this.hasAttribute(`data-desk-max`)||this.hasAttribute(`data-mobile-max`)),r=n?hl:ml,i=n?`Restore`:`Maximize`;t.getAttribute(`icon`)!==r&&t.setAttribute(`icon`,r),e.setAttribute(`aria-label`,i),e.setAttribute(`title`,i)}applyBounds(e){let t=this;t.style.position=`absolute`,typeof e.x==`number`&&(t.style.left=`${e.x}px`),typeof e.y==`number`&&(t.style.top=`${e.y}px`),typeof e.w==`number`&&(t.style.width=`${e.w}px`,t.style.setProperty(`--ui-win-width`,`${e.w}px`)),typeof e.h==`number`&&(t.style.height=`${e.h}px`,t.style.setProperty(`--ui-win-height`,`${e.h}px`)),typeof e.z==`number`&&(t.style.zIndex=String(e.z)),t.style.right=``,t.style.bottom=``,this.managed&&(this.#e.value=0,this.#t.value=0,t.style.transform=``)}setVisible(e){this.toggleAttribute(`hidden-window`,!e),this.style.visibility=e?``:`hidden`,this.style.pointerEvents=e?``:`none`}get isMaximized(){return this.hasAttribute(`maximized`)||this.hasAttribute(`data-desk-max`)||this.hasAttribute(`data-mobile-max`)}get isMinimized(){return this.hasAttribute(`minimized`)}get usesNativeWindowDrag(){let e=this.nativeSurface;return e===`wco`||e===`standalone`}enterNativeMode(){this.managed||(this.nativeMode=!0),this.#C(`window-native`)}exitNativeMode(){this.managed||(this.nativeMode=!1),this.#C(`window-exit-native`)}#C(e,t=!1){return this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,cancelable:t}))}toggleMaximize(){let e=this.isMaximized;if(this.managed){this.#C(e?`window-restore`:`window-maximize`);return}let t=!e;this.toggleAttribute(`maximized`,t),t&&this.removeAttribute(`minimized`),this.#S(),this.#C(t?`window-maximize`:`window-restore`)}toggleMinimize(){if(this.managed){this.#C(this.isMinimized?`window-restore`:`window-minimize`);return}let e=!this.isMinimized;this.toggleAttribute(`minimized`,e),e&&this.removeAttribute(`maximized`),this.#C(e?`window-minimize`:`window-restore`)}restoreWindow(){if(this.managed){this.#C(`window-restore`);return}let e=this.isMinimized,t=this.isMaximized;this.removeAttribute(`minimized`),this.removeAttribute(`maximized`),(e||t)&&this.#C(`window-restore`)}closeWindow(){this.#C(`window-close`,!0),this.isConnected&&this.remove()}#w(){this.#i||=h(this,`pointerdown`,()=>{this.requestFocus()},{capture:!0,passive:!0})}requestFocus(){this.dispatchEvent(new CustomEvent(`window-focus`,{bubbles:!0,composed:!0}))}bringToFront(e){let t=this;Number.isFinite(e)&&(t.style.zIndex=String(e)),t.toggleAttribute(`data-focused`,!0)}clearFocused(){this.toggleAttribute(`data-focused`,!1)}#T(e){let t=typeof e.composedPath==`function`?e.composedPath():[];for(let e of t){if(!(e instanceof Element))continue;let t=e.getAttribute?.(`data-ui-win-action`);if(t===`close`||t===`exit-native`||t===`maximize`||t===`minimize`)return t;if(e.matches?.(`.title-close`))return`close`;if(e.matches?.(`.title-exit-native`))return`exit-native`;if(e.matches?.(`.title-maximize`))return`maximize`;if(e.matches?.(`.title-minimize`))return`minimize`}let n=e.target;if(n instanceof Element){let e=n.closest?.(`[data-ui-win-action], .title-close, .title-exit-native, .title-maximize, .title-minimize`)??null;if(!e)return null;let t=e.getAttribute(`data-ui-win-action`);if(t===`close`||t===`exit-native`||t===`maximize`||t===`minimize`)return t;if(e.classList.contains(`title-close`))return`close`;if(e.classList.contains(`title-exit-native`))return`exit-native`;if(e.classList.contains(`title-maximize`))return`maximize`;if(e.classList.contains(`title-minimize`))return`minimize`}return null}#E(){let e=typeof performance<`u`?performance.now():Date.now();return e-this.#d<280?!1:(this.#d=e,!0)}#D(e){e===`close`?this.closeWindow():e===`exit-native`?this.exitNativeMode():e===`maximize`?this.nativeMode&&this.nativeSurface===`fallback`?this.exitNativeMode():this.toggleMaximize():this.toggleMinimize()}#O(e){let t=this.#T(e);return t?(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.(),this.#E()&&this.#D(t),!0):!1}#k(){let e=this.shadowRoot;if(e)for(let[t,n]of[[`minimize`,`.title-minimize`],[`maximize`,`.title-maximize`],[`close`,`.title-close`],[`exit-native`,`.title-exit-native`]]){let r=e.querySelector(n);if(!r)continue;r.setAttribute(`data-ui-win-action`,t);let i=e=>{e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.(),this.#E()&&this.#D(t)};r.onclick=i,r.onpointerup=e=>{e.button===0&&i(e)}}}#A(){let e=this.shadowRoot;if(!e)return;let t=this.titleHandler,n=t instanceof HTMLElement?t:e.querySelector(`.title-handler`),r=e.querySelector(`.title-handler-buttons`);if(!n||!r)return;if(this.#k(),this.#l){this.#x(),this.#S();return}let i=e=>{this.#O(e)},a=e=>{this.#T(e)||(typeof e.composedPath==`function`?e.composedPath():[]).some(e=>e instanceof Element&&e.classList?.contains(`title-handler`))&&(e.target?.closest?.(`button, a, input, textarea, select, [data-no-drag]`)||(e.preventDefault(),this.#E()&&this.toggleMaximize()))},o=h(e,`click`,i,{capture:!0}),s=h(e,`pointerup`,i,{capture:!0}),c=h(this,`click`,i,{capture:!0}),l=h(this,`pointerup`,i,{capture:!0}),u=h(this,`dblclick`,a,{capture:!0});typeof MutationObserver<`u`&&!this.#o&&(this.#o=new MutationObserver(()=>{this.#k(),this.#x(),this.#S()}),this.#o.observe(r,{childList:!0,subtree:!0})),this.#a=()=>{o?.(),s?.(),c?.(),l?.(),u?.(),this.#o?.disconnect(),this.#o=null,this.#a=null,this.#l=!1},this.#l=!0,this.#x(),this.#S()}#j(){let e=this.shadowRoot??this,t=this.titleHandler,n=t instanceof HTMLElement?t:e.querySelector?.(`.title-handler`);if(!n||this.#n)return;if(this.usesNativeWindowDrag){this.#n=()=>{this.#n=null};return}this.managed||u(this,m`transform: translate(${this.#e}px, ${this.#t}px)`);let r=new Map,i=h(n,`pointerdown`,e=>{if(e.button!==0||this.#T(e)||e.target?.closest(`button, a, input, textarea, select, [data-no-drag]`)||this.isMaximized||this.isMinimized||this.nativeMode)return;this.requestFocus();let t=this;r.set(e.pointerId,{sx:e.clientX,sy:e.clientY,ox:this.#e.value,oy:this.#t.value,bx:Number.parseFloat(t.style.left||`0`)||0,by:Number.parseFloat(t.style.top||`0`)||0,dragging:!1});let n=h(document.body,`pointermove`,e=>{let t=r.get(e.pointerId);if(!t)return;let n=e.clientX-t.sx,i=e.clientY-t.sy;if(!t.dragging){if(Math.hypot(n,i)<4)return;t.dragging=!0;try{e.preventDefault()}catch{}this.setPointerCapture?.(e.pointerId)}this.managed?this.dispatchEvent(new CustomEvent(`window-move`,{bubbles:!0,composed:!0,detail:{x:t.bx+n,y:t.by+i,dx:n,dy:i}})):(this.#e.value=t.ox+n,this.#t.value=t.oy+i)}),i=e=>{if(!r.has(e.pointerId))return;let t=r.get(e.pointerId);if(r.delete(e.pointerId),t?.dragging)try{this.releasePointerCapture?.(e.pointerId)}catch{}n?.(),a?.(),o?.()},a=h(document.body,`pointerup`,i),o=h(document.body,`pointercancel`,i)});this.#n=()=>{i?.()}}#M(){let e=this.shadowRoot??this,t=this.resizer,n=t instanceof HTMLElement?t:e.querySelector?.(`.window-resizer`);if(!n||this.#r)return;let r=new Map,i=h(n,`pointerdown`,e=>{if(e.button!==0||this.isMaximized||this.isMinimized||this.nativeMode)return;e.preventDefault(),e.stopPropagation(),this.requestFocus(),this.setPointerCapture?.(e.pointerId);let t=this.getBoundingClientRect();r.set(e.pointerId,{sx:e.clientX,sy:e.clientY,w:t.width,h:t.height});let n=h(document.body,`pointermove`,e=>{let t=r.get(e.pointerId);if(!t)return;let n=Math.max(_l.w,t.w+(e.clientX-t.sx)),i=Math.max(_l.h,t.h+(e.clientY-t.sy));this.managed?this.dispatchEvent(new CustomEvent(`window-resize`,{bubbles:!0,composed:!0,detail:{w:n,h:i}})):(this.style.width=`${n}px`,this.style.height=`${i}px`,this.style.setProperty(`--ui-win-width`,`${n}px`),this.style.setProperty(`--ui-win-height`,`${i}px`))}),i=e=>{if(r.has(e.pointerId)){r.delete(e.pointerId);try{this.releasePointerCapture?.(e.pointerId)}catch{}n?.(),a?.(),o?.()}},a=h(document.body,`pointerup`,i),o=h(document.body,`pointercancel`,i)});this.#r=()=>{i?.()}}},at([C({source:`query-shadow`,name:`.title-handler`})],vl.prototype,`titleHandler`,void 0),at([C({source:`query-shadow`,name:`.content-handler`})],vl.prototype,`contentHandler`,void 0),at([C({source:`query-shadow`,name:`.footer-handler`})],vl.prototype,`footerHandler`,void 0),at([C({source:`query-shadow`,name:`.window-resizer`})],vl.prototype,`resizer`,void 0),vl=at([O(`ui-window`)],vl)})))()}function bl(){return(bl=e((()=>{A()})))()}function xl(){return(xl=e((()=>{A(),bl()})))()}function Sl(){return(Sl=e((()=>{A()})))()}function Cl(){return(Cl=e((()=>{A()})))()}function wl(e,t){this.v=e,this.k=t}function Tl(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function El(e){if(Array.isArray(e))return e}function Dl(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function Ol(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function kl(e,t){return El(e)||Dl(e,t)||Al(e,t)||Ol()}function Al(e,t){if(e){if(typeof e==`string`)return Tl(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Tl(e,t):void 0}}function jl(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof wl;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}function Ml(e){return function(t){var n=[...arguments].slice(1);return Ql(e,t,n)}}function Nl(e){return function(){return $l(e,[...arguments])}}function N(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:mu;if(Wl&&Wl(e,null),!ou(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(Gl(t)||(t[r]=e),i=e)}e[i]=!0}return e}function Pl(e){for(let t=0;t<e.length;t++)wu(e,t)||(e[t]=null);return e}function Fl(e){let t=Xl(null);for(let r of Hl(e)){var n=kl(r,2);let i=n[0],a=n[1];wu(e,i)&&(t[i]=ou(a)?Pl(a):a&&typeof a==`object`&&a.constructor===Object?Fl(a):a)}return t}function Il(e){let t=Xl(null),n=Ul(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function Ll(e){switch(typeof e){case`string`:return e;case`number`:return bu(e);case`boolean`:return xu(e);case`bigint`:return Su?Su(e):`0`;case`symbol`:return Cu?Cu(e):`Symbol()`;case`undefined`:return Tu(e);case`function`:case`object`:{if(e===null)return Tu(e);let t=e,n=Rl(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:Tu(e)}return Tu(e)}default:return Tu(e)}}function Rl(e,t){for(;e!==null;){let n=ql(e,t);if(n){if(n.get)return Ml(n.get);if(typeof n.value==`function`)return Ml(n.value)}e=Kl(e)}function n(){return null}return n}function zl(e,t){for(;e!==null;){let n=ql(e,t);if(n)return n.get?Ml(n.get):null;e=Kl(e)}return null}function Bl(e){if(!e)return!1;try{return Du(e,``),!0}catch{return!1}}function Vl(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ud(),t=e=>Vl(e);if(t.version=`3.5.0`,t.removed=[],!e||!e.document||e.document.nodeType!==od.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.trustedTypes,d=s.prototype,f=Rl(d,`cloneNode`),p=Rl(d,`remove`),m=Rl(d,`removeChild`),h=Rl(d,`removeAttributeNode`),g=Rl(d,`nextSibling`),_=Rl(d,`childNodes`),v=Rl(d,`parentNode`),y=Rl(d,`shadowRoot`),b=Rl(d,`attributes`),x=o&&o.prototype?Rl(o.prototype,`nodeType`):null,S=o&&o.prototype?Rl(o.prototype,`nodeName`):null,C=o&&o.prototype?Rl(o.prototype,`ownerDocument`):null,w=function(e){return x?x(e):e.nodeType},T=function(e){return S?S(e):e.nodeName},E=zl(d,`namespaceURI`),D=function(e){return E?E(e):e.namespaceURI},O=function(e){return w(e)===od.element?b(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let k,ee=``,te,ne=!1,re=0,A=function(){if(re>0)throw Ou(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},ie=function(e){A(),re++;try{return k.createHTML(e)}finally{re--}},ae=function(e){return k&&We?ie(e):e},oe=function(e){A(),re++;try{return k.createScriptURL(e)}finally{re--}},se=function(){return ne||=(te=dd(u,i),!0),te},ce=n,le=ce.implementation,ue=ce.createNodeIterator,de=ce.createDocumentFragment,fe=ce.getElementsByTagName,pe=r.importNode,j=fd();t.isSupported=typeof Hl==`function`&&typeof v==`function`&&le&&le.createHTMLDocument!==void 0;let me=Bu,he=Vu,ge=Hu,_e=Ku,ve=qu,ye=Yu,be=Xu,xe=Qu,Se=Ju,Ce=null,we=N({},[...ku,...Au,...ju,...Nu,...Fu]),Te=null,Ee=N({},[...Iu,...Lu,...Ru,...zu]),De=null,Oe=null,ke=null,Ae=Object.seal(Xl(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),je=!0,Me=!0,Ne=!1,Pe=!0,Fe=!1,Ie=!0,Le=!1,Re=!1,ze=null,Be=null,Ve=!1,He=!1,Ue=!1,We=!1,Ge=!0,Ke=!1,qe=`user-content-`,Je=!0,Ye=!1,Xe=null,Ze=null,Qe=!1,$e=null,et=N({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),tt=null,nt=N({},[`audio`,`video`,`img`,`source`,`image`,`track`]),rt=null,it=N({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),at=`http://www.w3.org/1998/Math/MathML`,ot=`http://www.w3.org/2000/svg`,st=`http://www.w3.org/1999/xhtml`,ct=st,lt=!1,ut=null,dt=N({},[at,ot,st],hu),ft=Jl(N({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),pt=null,mt=Jl(N({},[`annotation-xml`])),ht=null,gt=Jl(Xl(null)),_t=N({},[`title`,`style`,`font`,`a`,`script`]),vt=null,yt=[`application/xhtml+xml`,`text/html`],bt=null,xt=null,St=null,Ct=n.createElement(`form`),wt=function(e){return e instanceof RegExp||e instanceof Function},Tt=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Fl(e),vt=yt.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,bt=vt===`application/xhtml+xml`?hu:mu,Ce=pd(e,`ALLOWED_TAGS`,we,{transform:bt}),Te=pd(e,`ALLOWED_ATTR`,Ee,{transform:bt}),ut=pd(e,`ALLOWED_NAMESPACES`,dt,{transform:hu}),rt=pd(e,`ADD_URI_SAFE_ATTR`,it,{transform:bt,base:it}),tt=pd(e,`ADD_DATA_URI_TAGS`,nt,{transform:bt,base:nt}),$e=pd(e,`FORBID_CONTENTS`,et,{transform:bt}),Oe=pd(e,`FORBID_TAGS`,Xl(null),{transform:bt}),ke=pd(e,`FORBID_ATTR`,Xl(null),{transform:bt}),Qe=wu(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Fl(e.USE_PROFILES):e.USE_PROFILES:!1,je=e.ALLOW_ARIA_ATTR!==!1,Me=e.ALLOW_DATA_ATTR!==!1,Ne=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Pe=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Fe=e.SAFE_FOR_TEMPLATES||!1,Ie=e.SAFE_FOR_XML!==!1,Le=e.WHOLE_DOCUMENT||!1,He=e.RETURN_DOM||!1,Ue=e.RETURN_DOM_FRAGMENT||!1,We=e.RETURN_TRUSTED_TYPE||!1,Ve=e.FORCE_BODY||!1,Ge=e.SANITIZE_DOM!==!1,Ke=e.SANITIZE_NAMED_PROPS||!1,Je=e.KEEP_CONTENT!==!1,Ye=e.IN_PLACE||!1,Se=Bl(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Ju,ct=typeof e.NAMESPACE==`string`?e.NAMESPACE:st,pt=md(e,`MATHML_TEXT_INTEGRATION_POINTS`,ft),ht=md(e,`HTML_INTEGRATION_POINTS`,mt);let t=md(e,`CUSTOM_ELEMENT_HANDLING`,gt);if(De=Xl(null),wu(t,`tagNameCheck`)&&wt(t.tagNameCheck)&&(De.tagNameCheck=t.tagNameCheck),wu(t,`attributeNameCheck`)&&wt(t.attributeNameCheck)&&(De.attributeNameCheck=t.attributeNameCheck),wu(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(De.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),Yl(De),Fe&&(Me=!1),Ue&&(He=!0),Qe&&((wu(e,`ALLOWED_TAGS`)||wu(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),Ce=N({},Fu),Te=Xl(null),Qe.html===!0&&(N(Ce,ku),N(Te,Iu)),Qe.svg===!0&&(N(Ce,Au),N(Te,Lu),N(Te,zu)),Qe.svgFilters===!0&&(N(Ce,ju),N(Te,Lu),N(Te,zu)),Qe.mathMl===!0&&(N(Ce,Nu),N(Te,Ru),N(Te,zu))),Ae.tagCheck=null,Ae.attributeCheck=null,wu(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?Ae.tagCheck=e.ADD_TAGS:ou(e.ADD_TAGS)&&(Ce===we&&(Ce=Il(Ce)),N(Ce,e.ADD_TAGS,bt))),wu(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?Ae.attributeCheck=e.ADD_ATTR:ou(e.ADD_ATTR)&&(Te===Ee&&(Te=Il(Te)),N(Te,e.ADD_ATTR,bt))),wu(e,`ADD_FORBID_CONTENTS`)&&ou(e.ADD_FORBID_CONTENTS)&&($e===et&&($e=Il($e)),N($e,e.ADD_FORBID_CONTENTS,bt)),Je&&(Ce[`#text`]=!0),Le&&N(Ce,[`html`,`head`,`body`]),Ce.table&&(Ce.tbody=!0,delete Oe.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw Ou(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw Ou(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=k;k=e.TRUSTED_TYPES_POLICY;try{ee=ie(``)}catch(e){throw k=t,e}}else e.TRUSTED_TYPES_POLICY===null?(k=void 0,ee=``):(k===void 0&&(k=se()),k&&typeof ee==`string`&&(ee=ie(``)));xt=Jl(e)},Et=N({},[...Au,...ju,...Mu]),Dt=N({},[...Nu,...Pu]),Ot=function(e,t,n){return t===st?e===`svg`:t===at?e===`svg`&&(n===`annotation-xml`||pt[n]):!!Et[e]},kt=function(e,t,n){return t===st?e===`math`:t===ot?e===`math`&&ht[n]:!!Dt[e]},At=function(e,t,n){return t===ot&&!ht[n]||t===at&&!pt[n]?!1:!Dt[e]&&(_t[e]||!Et[e])},jt=function(e){let t=D(e),n=mu(T(e)),r=v(e),i=ct,a=`template`;return r&&w(r)===od.element&&(i=D(r),a=mu(T(r))),ut[t]?t===ot?Ot(n,i,a):t===at?kt(n,i,a):t===st?At(n,i,a):vt===`application/xhtml+xml`:!1},Mt=function(e){ru(t.removed,{element:e}),Kt(e);try{v(e).removeChild(e)}catch{if(p(e),!v(e))throw Ou(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Nt=function(e,t,n){try{h(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Pt=function(e){Rt(e);let t=_(e);t&&eu(iu(t),t=>{try{m(e,t)}catch{}}),w(e)===od.element&&It(e,!1)},Ft=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(ru(t.removed,{attribute:r||null,from:n}),r)Nt(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(He||Ue)try{Mt(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},It=function(e,t){let n=b(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&Te[bt(a)])&&Nt(e,i,a)}},Lt=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&w(e)===od.element){let t=y(e);an(t)&&r.push(t)}let i=_(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},Rt=function(e){Lt(e,e=>{w(e)===od.element&&It(e,!0)})},zt=function(e){let t=[];return Lt(e,e=>{t.push(e)},!0),t},Bt=function(e,t){let n=su();eu(zt(e),e=>{w(e)===od.element&&cu(n,e)}),eu(t,e=>{w(e)===od.element&&!lu(n,e)&&It(e,!0)})},Vt=function(e,n){let r=!1;return eu(t.removed,t=>{t.element&&(r||=t.element===e,Rt(t.element))}),Bt(e,n),r},Ht=function(e,t){Pt(e),Vt(e,t)},Ut=function(e,t){let n=Xe,r=null,i=()=>(r||(r=su(),eu(t,e=>{cu(r,e)})),r);for(let t=0;;t++){let r=zt(e),a=[e],o=!1;if(eu(r,e=>{w(e)===od.documentFragment?ru(a,e):!o&&!lu(n,e)&&(o=lu(i(),e))}),!o)return;if(t>=8)throw Ou(`the tree kept changing during in-place sanitization; refusing to return it`);eu(a,(t,n)=>{Wt(t,n>0,e,i())})}},Wt=function(e,t,n,r){let i=Xt(e),a;for(;a=i.nextNode();)lu(r,a)&&!lu(Xe,a)&&(t&&sn(j.uponSanitizeShadowNode,a,null),Sn(a,n))},Gt=function(e){if(!Xe)return;cu(Xe,e);let t=fu(Ze,e);if(t!==void 0){if(t>=8)throw Ou(`the tree kept changing during in-place sanitization; refusing to return it`);pu(Ze,e,t+1)}},Kt=function(e){Xe&&(uu(Xe,e),fu(Ze,e)===void 0&&pu(Ze,e,0))},qt=function(e,t){return Ie?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Jt=function(e){Ie&&Lt(e,e=>{let t=w(e);if(t===od.processingInstruction||t===od.comment&&Du(ed,e.data)){try{p(e)}catch{}return!1}if(t===od.element){let t=e,n=bt(T(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&qt(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},Yt=function(e){let t=null,r=null;if(Ve)e=`<remove></remove>`+e;else{let t=gu(e,ad);r=t&&t[0]}vt===`application/xhtml+xml`&&ct===st&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=k?ie(e):e;if(ct===st)try{t=new l().parseFromString(i,vt)}catch{}if(!t||!t.documentElement){t=le.createDocument(ct,`template`,null);try{t.documentElement.innerHTML=lt?ee:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),ct===st?fe.call(t,Le?`html`:`body`)[0]:Le?t.documentElement:a},Xt=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=C?C(e):e.ownerDocument;return ue.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},Zt=function(e){return e=_u(e,me,` `),e=_u(e,he,` `),e=_u(e,ge,` `),e},Qt=function(e){tn(e);let t=e.querySelectorAll?.call(e,`template`);t&&eu(t,e=>{an(e.content)&&Qt(e.content)})},$t=N({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),en=function(e){if(vt===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&eu(t,t=>{eu(iu(_(t)),n=>{let r=w(n);if(!(r===od.text?Du(Wu,n.data):r===od.element&&!$t[mu(T(n))]))return;let i=t;for(;i&&mu(T(i))!==`table`;)i=i===e?null:v(i);let a=i&&i!==e?v(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},tn=function(e){en(e),e.normalize();let t=Xt(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(Du(Gu,e)&&(e=_u(e,Gu,``),r.data=e),Du(Uu,e)&&(e=Zt(e),r.data=e),e&&w(r)===od.text){if(n){let t=n.data,r=t[t.length-1]+e[0];Du(Uu,r)&&(n.data=Zt(t+e[0]))}n=r}r=t.nextNode()}},nn=function(e){let t=S?S(e):null;return typeof t!=`string`||bt(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==b(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==x(e)||e.childNodes!==_(e)},rn=function(e){if(!x||typeof e!=`object`||!e)return null;try{let t=x(e);return typeof t==`number`?t:null}catch{return null}},an=function(e){return rn(e)===od.documentFragment},on=function(e){return rn(e)!==null};function sn(e,n,r){e.length!==0&&eu(e,e=>{e.call(t,n,r,xt)})}let cn=function(e,t){let n=!!ld[t],r=!!sd[t];return!n&&!r&&!cd[t]||D(e)!==st?!1:n?e.hasChildNodes():on(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&Du($u,e.textContent)},ln=function(e,t,n){return!!(Ie&&n===od.element&&e.hasChildNodes()&&!on(e.firstElementChild)&&Du($u,e.textContent)&&Du($u,e.innerHTML)||Ie&&n===od.element&&cn(e,t)||n===od.processingInstruction||Ie&&n===od.comment&&Du(td,e.data))},un=function(e,t){return e instanceof RegExp?Du(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},dn=function(e,t,n){if(!Oe[t]&&_n(t)&&un(De.tagNameCheck,t))return!1;if(Je&&!$e[t]&&!$e[mu(t)]){let t=v(e),r=_(e);if(r&&t){let i=r.length;for(let a=i-1;a>=0;--a){let i=e===n?f(r[a],!0):r[a];t.insertBefore(i,g(e))}}}return Mt(e),!0},fn=function(e,t,n,r){return e.length===0?t:t===n||t===r?Il(t):t},pn=function(e,t){return e===t||v(e)!==null?!1:(Ye&&Rt(e),Kt(e),!0)},mn=function(e,n){if(Gt(e),sn(j.beforeSanitizeElements,e,null),pn(e,n))return!0;if(nn(e))return Mt(e),!0;let r=bt(T(e)),i=w(e);if(Ce=fn(j.uponSanitizeElement,Ce,we,ze),sn(j.uponSanitizeElement,e,{tagName:r,allowedTags:Ce}),pn(e,n))return!0;if(ln(e,r,i))return Mt(e),!0;if((Oe[r]||!(Ae.tagCheck instanceof Function&&Ae.tagCheck(r))&&!Ce[r])&&dn(e,r,n))return!0;if(i===od.element&&!jt(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&Du(nd,e.innerHTML))return Mt(e),!0;if(Fe&&i===od.text){let n=e.textContent,r=Zt(n);n!==r&&(ru(t.removed,{element:e.cloneNode()}),e.textContent=r)}return sn(j.afterSanitizeElements,e,null),pn(e,n)},hn=function(e,t,r){if(ke[t]||qt(t,e)||Ge&&(t===`id`||t===`name`)&&(r in n||r in Ct))return!1;let i=Te[t]||Ae.attributeCheck instanceof Function&&Ae.attributeCheck(t,e);if(Me&&Du(_e,t)||je&&Du(ve,t))return!0;if(!i)return _n(e)&&un(De.tagNameCheck,e)&&un(De.attributeNameCheck,t,e)||t===`is`&&De.allowCustomizedBuiltInElements&&un(De.tagNameCheck,r);if(rt[t])return!0;let a=_u(r,be,``);return Du(Se,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&vu(r,`data:`)===0&&tt[e]||Ne&&!Du(ye,a)?!0:!r},gn=N({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),_n=function(e){return!gn[mu(e)]&&Du(xe,e)},vn=function(e,t,n,r){if(k&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return ie(r);case`TrustedScriptURL`:return oe(r)}return r},yn=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!nn(e)||(Mt(e),!1)}catch{return Ft(t,e),!1}},bn=function(e,t){return Ie&&Du(id,t)?!0:mu(e)===`attributename`&&vu(t,`href`)!==-1},xn=function(e,n){if(sn(j.beforeSanitizeAttributes,e,null),pn(e,n))return;let r=O(e);if(!r||nn(e))return;Te=fn(j.uponSanitizeAttribute,Te,Ee,Be);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:Te,forceKeepAttr:void 0},a=r.length,o=bt(T(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=bt(s),d=l,f=s===`value`?d:yu(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,sn(j.uponSanitizeAttribute,e,i),f=i.attrValue,Ke&&(u===`id`||u===`name`)&&vu(f,qe)!==0&&(Ft(s,e,n),f=qe+f,p=!0),bn(s,f)?Ft(s,e,n):i.forceKeepAttr||(i.keepAttr?!Pe&&Du(rd,f)?Ft(s,e,n):(Fe&&(f=Zt(f)),hn(o,u,f)?(f=vn(o,u,c,f),f!==d&&yn(e,s,c,f)&&p&&nu(t.removed)):Ft(s,e,n)):Ft(s,e,n))}sn(j.afterSanitizeAttributes,e,null),pn(e,n)},Sn=function(e,t){mn(e,t),xn(e,t),an(e.content)&&Cn(e.content)},Cn=function(e){let t=null,n=Xt(e);for(sn(j.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(sn(j.uponSanitizeShadowNode,t,null),Sn(t,e),w(t)===od.element){let e=y(t);an(e)&&(wn(e),Cn(e))}Fe&&tn(e),sn(j.afterSanitizeShadowDOM,e,null)},wn=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){Cn(e.shadow);continue}let n=e.node,r=w(n)===od.element,i=_(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=S?S(n):null;if(typeof e==`string`&&bt(e)===`template`){let e=n.content;an(e)&&t.push({node:e,shadow:null})}}if(r){let e=y(n);an(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},Tn=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(lt=!e,lt&&(e=`<!-->`),typeof e!=`string`&&!on(e)&&(e=Ll(e),typeof e!=`string`))throw Ou(`dirty is not a string, aborting`);if(!t.isSupported)return e;Re?(Ce=ze,Te=Be):Tt(n),St=xt,t.removed=[];let c=Ye&&typeof e!=`string`&&on(e),l=[],u=Xe,d=Ze;if(c){Jt(e),l=zt(e);let t=T(e);if(typeof t==`string`){let n=bt(t);if(!Ce[n]||Oe[n])throw Ht(e,l),Ou(`root node is forbidden and cannot be sanitized in-place`)}if(nn(e))throw Ht(e,l),Ou(`root node is clobbered and cannot be sanitized in-place`);Xe=su(),Ze=du()}else if(on(e))i=Yt(`<!---->`),a=i.ownerDocument.importNode(e,!0),a.nodeType===od.element&&a.nodeName===`BODY`||a.nodeName===`HTML`?i=a:i.appendChild(a),wn(i);else{if(!He&&!Fe&&!Le&&e.indexOf(`<`)===-1)return ae(e);if(i=Yt(e),!i)return He?null:We?ee:``}i&&Ve&&Mt(i.firstChild);let f=c?e:i;try{c&&wn(e);let t=Xt(f);for(;o=t.nextNode();)Sn(o,f);c&&Ut(e,l)}catch(t){throw c&&Ht(e,l),t}finally{Xe=u,Ze=d}if(c){if(Vt(e,l))throw Ou(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return Fe&&Qt(e),e}if(He){if(Fe&&Qt(i),Ue)for(s=de.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(Te.shadowroot||Te.shadowrootmode)&&(s=pe.call(r,s,!0)),s}Fe&&tn(i);let p=Le?i.outerHTML:i.innerHTML;return Le&&Ce[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&Du(Zu,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),ae(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=St,i=Ce,a=Te,o=t.removed;St=null;try{return Tn(e,n)}finally{St=r,r&&(Re||Tt(r),Ce=i,Te=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Tt(e),Re=!0,ze=Ce,Be=Te},t.clearConfig=function(){xt=null,Re=!1,ze=null,Be=null,k=te,ee=``},t.isValidAttribute=function(e,t,n){xt||Tt({});let r=bt(e),i=bt(t);return typeof n==`string`&&(bn(t,n)||!Pe&&Du(rd,n))?!1:hn(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&wu(j,e)&&ru(j[e],t)},t.removeHook=function(e,t){if(wu(j,e)){if(t!==void 0){let n=tu(j[e],t);return n===-1?void 0:au(j[e],n,1)[0]}return nu(j[e])}},t.removeHooks=function(e){wu(j,e)&&(j[e]=[])},t.removeAllHooks=function(){j=fd()},t}var Hl,Ul,Wl,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,Du,Ou,ku,Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md;function hd(){return(hd=e((()=>{jl.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},jl.prototype.next=function(e){return this._invoke(`next`,e)},jl.prototype.throw=function(e){return this._invoke(`throw`,e)},jl.prototype.return=function(e){return this._invoke(`return`,e)},Hl=Object.entries,Ul=Object.keys,Wl=Object.setPrototypeOf,Gl=Object.isFrozen,Kl=Object.getPrototypeOf,ql=Object.getOwnPropertyDescriptor,Jl=Object.freeze,Yl=Object.seal,Xl=Object.create,Zl=typeof Reflect<`u`&&Reflect,Ql=Zl.apply,$l=Zl.construct,Jl||=function(e){return e},Yl||=function(e){return e},Ql||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},$l||=function(e){return new e(...[...arguments].slice(1))},eu=Ml(Array.prototype.forEach),tu=Ml(Array.prototype.lastIndexOf),nu=Ml(Array.prototype.pop),ru=Ml(Array.prototype.push),iu=Ml(Array.prototype.slice),au=Ml(Array.prototype.splice),ou=Array.isArray,su=Nl(Set),cu=Ml(Set.prototype.add),lu=Ml(Set.prototype.has),uu=Ml(Set.prototype.delete),du=Nl(Map),fu=Ml(Map.prototype.get),pu=Ml(Map.prototype.set),mu=Ml(String.prototype.toLowerCase),hu=Ml(String.prototype.toString),gu=Ml(String.prototype.match),_u=Ml(String.prototype.replace),vu=Ml(String.prototype.indexOf),yu=Ml(String.prototype.trim),bu=Ml(Number.prototype.toString),xu=Ml(Boolean.prototype.toString),Su=typeof BigInt>`u`?null:Ml(BigInt.prototype.toString),Cu=typeof Symbol>`u`?null:Ml(Symbol.prototype.toString),wu=Ml(Object.prototype.hasOwnProperty),Tu=Ml(Object.prototype.toString),Eu=RegExp.prototype.test,Du=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),Ql(Eu,e,[t])},Ou=Nl(TypeError),ku=Jl(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),Au=Jl(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),ju=Jl([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Mu=Jl([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Nu=Jl(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Pu=Jl([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),Fu=Jl([`#text`]),Iu=Jl(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),Lu=Jl(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),Ru=Jl(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),zu=Jl([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),Bu=Yl(/{{[\w\W]*|^[\w\W]*}}/g),Vu=Yl(/<%[\w\W]*|^[\w\W]*%>/g),Hu=Yl(/\${[\w\W]*/g),Uu=Yl(/{{|}}|\${|<%|%>/),Wu=Yl(/[^\t\n\f\r ]/),Gu=Yl(/\u0000/g),Ku=Yl(/^data-[\-\w.\u00B7-\uFFFF]+$/),qu=Yl(/^aria-[\-\w]+$/),Ju=Yl(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Yu=Yl(/^(?:\w+script|data):/i),Xu=Yl(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Zu=Yl(/^html$/i),Qu=Yl(/^[a-z][.\w]*(-[.\w]+)+$/i),$u=Yl(/<[/\w!]/g),ed=Yl(/<[/\w]/g),td=Yl(/<[/\w]|^-?>|--!?>|<!-$/g),nd=Yl(/<\/no(script|embed|frames)/i),rd=Yl(/\/>/i),id=Yl(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),ad=Yl(/^[\r\n\t ]+/),od={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},sd=Jl(N({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),cd=Jl(N({},[`textarea`,`title`])),ld=Jl(N({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),ud=function(){return typeof window>`u`?null:window},dd=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},fd=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},pd=function(e,t,n,r){return wu(e,t)&&ou(e[t])?N(r.base?Il(r.base):{},e[t],r.transform):n},md=function(e,t,n){let r=wu(e,t)?e[t]:void 0;return r&&typeof r==`object`?Fl(r):n},Vl()})))()}function gd(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}function _d(e){Gd=e}function vd(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function P(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(Yd.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}function yd(e,t){if(t){if(Yd.escapeTest.test(e))return e.replace(Yd.escapeReplace,xp)}else if(Yd.escapeTestNoEncode.test(e))return e.replace(Yd.escapeReplaceNoEncode,xp);return e}function bd(e){return Yd.numericCharacterReference.test(e)?e.replace(Yd.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):e}function xd(e){try{e=encodeURI(e).replace(Yd.percentDecode,`%`)}catch{return null}return e}function Sd(e,t){let n=e.replace(Yd.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(Yd.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(Yd.slashPipe,`|`);return n}function Cd(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function wd(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&Yd.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function Td(e,t=!1){let n=t?Yd.multipleSpaceGlobal:Yd.multipleSpaceTabGlobal;return e.trim().replace(n,` `).toLowerCase().toUpperCase().toLowerCase()}function Ed(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}function Dd(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function Od(e,t){let n=Dd(t),r=Sp.get(e);r?r.push(n):Sp.set(e,[n])}function kd(e){let t=Sp.get(e);t&&(t.pop(),t.length===0&&Sp.delete(e))}function Ad(e,t,n){let r=Sp.get(e)?.at(-1);return r&&r.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:Dd(t).lastPossibleEmStrongCloserIndex[n]}function jd(e,t){let n=Sp.get(e)?.at(-1);return n&&n.maskedSrc===t?n.lastPossibleDelCloserIndex:Dd(t).lastPossibleDelCloserIndex}function Md(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function Nd(e){let t,n=!1;return e.map(e=>{if(n)return e;let{depth:r,expanded:i,keptIndent:a,content:o}=Pd(e,t?.depth??1/0);if(t?.depth!==r&&(t=void 0),t){let e=Yd.blockquoteFenceClose.exec(o)?.[1];return!e||e[0]!==t.marker[0]||e.length<t.marker.length?a:(t=void 0,i)}if(n=Yd.blockquoteListItemStart.test(o),n)return e;let s=Yd.blockquoteFenceOpen.exec(o)?.[1];return s&&(t={marker:s,depth:r}),i}).join(`
`)}function Pd(e,t){let n=0,r=0,i=0,a=0,o=``;for(;i<t;){let t=n,s=r;for(;e[t]===` `||e[t]===`	`;)s+=Fd(e[t],s),t++;if(e[t]!==`>`||s-a>3)break;o+=` `.repeat(s-r)+`>`,i++,n=t+1,r=s+1,a=e[n]===` `||e[n]===`	`?r+1:r}if(i===0)return{depth:i,expanded:e,keptIndent:e,content:e};let s=``,c=``;for(;(e[n]===` `||e[n]===`	`)&&r<a+4;){let t=Fd(e[n],r);s+=` `.repeat(t),c+=r<a&&t>1?` `.repeat(t):e[n],r+=t,n++}let l=e.slice(n);return{depth:i,expanded:o+s+l,keptIndent:o+c+l,content:` `.repeat(Math.max(0,r-a))+l}}function Fd(e,t){return e===`	`?4-t%4:1}function Id(e,t){let n=``;for(let r=0;r<e.length;r++){if(e[r]==="`"){let i=t.inline.code.exec(e.slice(r));if(i){n+=i[0],r+=i[0].length-1;continue}}e[r]===`\\`&&(e[r+1]===`[`||e[r+1]===`]`)?(n+=e[r+1],r++):n+=e[r]}return n}function Ld(e,t,n,r,i){let a=t.href,o=t.title||null,s=Id(e[1],i),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(s),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function Rd(e,t,n,r){let i=e.match(n.other.indentCodeCompensation);if(i===null)return t;let a=i[1].length;return t.split(`
`).map(t=>{let i=t.match(n.other.beginningSpace);if(i===null)return t;let[o]=i,s=o.indexOf(`	`);if(s!==-1&&s<a){if(r)return` `.repeat(4-a)+t.slice(s+1);if(e[a]===`~`)return t}return t.slice(Math.min(o.length,a))}).join(`
`)}function zd(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}function Bd(e,t=!1){let n;for(let r=0;r<e.length;r++){let i=e[r],a=i;if(i.type===`codespan`||i.type===`escape`||t&&i.type===`text`){let e=yd(i.text,!0);e!==i.text&&(a={...i,text:e})}else if(i.type===`link`&&i.autolink){let e=yd(i.text,!0),t=i.tokens,n=t&&(t.length===1&&t[0].type===`text`&&t[0].text===i.text?e===i.text?t:[{...t[0],text:e}]:Bd(t,!0));(e!==i.text||n!==t)&&(a=n===t?{...i,text:e}:{...i,text:e,tokens:n})}else if(`tokens`in i&&i.tokens){let e=Bd(i.tokens,t);e!==i.tokens&&(a={...i,tokens:e})}a===i?n&&n.push(i):(n||=e.slice(0,r),n.push(a))}return n||e}function Vd(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}function Hd(e,t){return Ap.parse(e,t)}function Ud(e,t){return Ap.parseInline(e,t)}function Wd(...e){return Ap.use(...e),Hd.defaults=Ap.defaults,_d(Hd.defaults),Hd}var Gd,Kd,qd,Jd,Yd,Xd,Zd,Qd,$d,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf,Tf,Ef,Df,Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap;function jp(){return(jp=e((()=>{Gd=gd(),Kd={exec:()=>null},qd=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),Jd=`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)`,Yd={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:RegExp(Jd+`(?:\\n|$)`),tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:vd(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:vd(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:vd(e=>RegExp(`^ {0,${e}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:vd(e=>RegExp(`^ {0,${e}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:vd(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:vd(e=>RegExp(`^ {0,${e}}(?:</?(?:${nf})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:vd(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},Xd=/^(?:[ \t]*(?:\n|$))+/,Zd=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Qd=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,$d=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,ef=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,tf=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,nf=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,rf=P(` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,nf).getRegex(),af=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,of=P(af).replace(/bull/g,tf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,``).replace(/html/g,rf).getRegex(),sf=P(af).replace(/bull/g,tf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,rf).getRegex(),cf=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,lf=/^[^\n]+/,uf=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,df=P(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,uf).replace(`title`,/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),ff=P(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,tf).getRegex(),pf=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,mf=P(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,pf).replace(`tag`,nf).replace(`attribute`,/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),hf=e=>P(cf).replace(`hr`,$d).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,rf).getRegex(),gf=hf(Yd.listInterruptsParagraph),_f=hf(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),vf=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,yf={blockquote:P(/^(first)(?:next)*/).replace(`first`,P(vf).replace(`blank`,/[ \t]*(?:\n|$)| {4}/).getRegex()).replace(`next`,P(vf).replace(`blank`,/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,_f).getRegex(),code:Zd,def:df,fences:Qd,heading:ef,hr:$d,html:mf,lheading:of,list:ff,newline:Xd,paragraph:gf,table:Kd,text:lf},bf=P(Jd+`(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,$d).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]`).replace(`html`,rf).getRegex(),xf={...yf,lheading:sf,table:bf,paragraph:P(cf).replace(`hr`,$d).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,Yd.tableHeader).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,Yd.listInterruptsParagraph).replace(`html`,rf).getRegex()},Sf={...yf,html:P(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,pf).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Kd,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:P(cf).replace(`hr`,$d).replace(`heading`,` *#{1,6} *[^
]`).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).replace(`lheading`,of).getRegex()},Cf=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,wf=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Tf=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Ef=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Df=/[\p{P}\p{S}]/u,Of=/[\s\p{P}\p{S}]/u,kf=/[^\s\p{P}\p{S}]/u,Af=P(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,Of).getRegex(),jf=/[\p{Pi}\p{Ps}"']/u,Mf=/(?!~)[\p{P}\p{S}]/u,Nf=/(?!~)[\s\p{P}\p{S}]/u,Pf=/(?:[^\s\p{P}\p{S}]|~)/u,Ff=P(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,qd?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),If=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Lf=P(If,`u`).replace(/punct/g,Df).getRegex(),Rf=P(If,`u`).replace(/punct/g,Mf).getRegex(),zf=P(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,jf).replace(/punct/g,Df).getRegex(),Bf=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,Vf=P(Bf,`gu`).replace(/notPunctSpace/g,kf).replace(/punctSpace/g,Of).replace(/punct/g,Df).getRegex(),Hf=P(Bf,`gu`).replace(/notPunctSpace/g,Pf).replace(/punctSpace/g,Nf).replace(/punct/g,Mf).getRegex(),Uf=P(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,kf).replace(/punctSpace/g,Of).replace(/punct/g,Df).getRegex(),Wf=P(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,kf).replace(/punctSpace/g,Of).replace(/punct/g,Df).getRegex(),Gf=P(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,kf).replace(/punctSpace/g,Of).replace(/punct/g,Df).getRegex(),Kf=P(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,Df).getRegex(),qf=P(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,kf).replace(/punctSpace/g,Of).replace(/punct/g,Df).getRegex(),Jf=P(/\\(punct)/,`gu`).replace(/punct/g,Df).getRegex(),Yf=P(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,Df).getRegex(),Xf=P(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Zf=P(pf).replace(`(?:-->|$)`,`-->`).getRegex(),Qf=P(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,Zf).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),$f=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,ep=P(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,$f).getRegex(),tp=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,np=P(/\((?:char)*\)/).replace(`char`,tp).getRegex(),rp=P(/\((?:char|p1)*\)/).replace(`char`,tp).replace(`p1`,np).getRegex(),ip=P(/\((?:char|p2)*\)/).replace(`char`,tp).replace(`p2`,rp).getRegex(),ap=P(/(?!<)(?:char|p3)+/).replace(`char`,tp).replace(`p3`,ip).getRegex(),op=P(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,ep).replace(`href`,P(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace(`bareHref`,ap).getRegex()).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),sp=P(/^!?\[(label)\]\[(ref)\]/).replace(`label`,ep).replace(`ref`,uf).getRegex(),cp=P(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,uf).getRegex(),lp=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,up=P(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,$f).getRegex(),dp=P(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,P(/^!?\[(label)\]\[(ref)\]/).replace(`label`,up).replace(`ref`,lp).getRegex()).replace(`nolink`,P(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,lp).getRegex()).getRegex(),fp=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,pp=P(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),mp={_backpedal:Kd,anyPunctuation:Jf,anyPunctuationOutsideCode:Yf,autolink:Xf,blockSkip:Ff,br:Tf,code:wf,del:Kd,delLDelim:Kd,delRDelim:Kd,emStrongLDelim:Lf,emStrongRDelimAst:Vf,emStrongRDelimUnd:Wf,escape:Cf,link:op,nolink:cp,punctuation:Af,reflink:sp,reflinkSearch:dp,tag:Qf,text:Ef,url:Kd},hp={...mp,emStrongLDelim:zf,emStrongRDelimAst:Uf,emStrongRDelimUnd:Gf,link:P(/^!?\[(label)\]\((.*?)\)/).replace(`label`,ep).getRegex(),reflink:P(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,ep).getRegex()},gp={...mp,emStrongRDelimAst:Hf,emStrongLDelim:Rf,delLDelim:Kf,delRDelim:qf,url:P(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,pp).replace(`protocol`,fp).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:P(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace(`protocol`,fp).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,qd?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()},_p={...gp,br:P(Tf).replace(`{2,}`,`*`).getRegex(),text:P(gp.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},vp={normal:yf,gfm:xf,pedantic:Sf},yp={normal:mp,gfm:gp,breaks:_p,pedantic:hp},bp={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},xp=e=>bp[e],Sp=new WeakMap,Cp=class{options;rules;lexer;constructor(e){this.options=e||Gd}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:wd(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=Rd(e,t[3]||``,this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);t[3]!==void 0&&(n===``||n.endsWith(`
`))&&(n+=`
`);let r=t[2];if(r){let e=0,t=r.length;for(;e<t&&(r[e]===` `||r[e]===`	`);)e++;for(;t>e&&(r[t-1]===` `||r[t-1]===`	`);)t--;r=r.slice(e,t).replace(this.rules.inline.anyPunctuation,`$1`)}return{type:`code`,raw:e,lang:r,text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=Cd(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:Cd(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:Cd(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=Cd(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&s.includes(`	`)?Nd(a):s).replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>n.startsWith(` `)?t+` `+n.slice(1):t+Md(n,t.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top,u=this.lexer.state.inBlockquote,d=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,this.lexer.state.inBlockquote=u,e.length===0)break;let f=i.at(-1);if(f?.type===`code`||f?.type===`heading`||f?.type===`hr`||f?.type===`html`||f?.type===`table`)break;if(f?.type===`blockquote`){let t=f,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=i.at(-2);let s=this.blockquote(o);this.lexer.state.inBlockquote=u,this.lexer.state.lastToken=d,i[i.length-1]=s;let c=o.substring(s.raw.length).replace(/^\n/,``),l=c?c.split(`
`).length:0,p=l?e.slice(0,-l):e;if(p.length>0&&(n=`${n}
${p.join(`
`)}`),r=r.substring(0,r.length-t.text.length)+s.text,e=e.slice(p.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}if(f?.type===`list`){let t=f,a=t.raw+`
`+e.join(`
`);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=i.at(-2);let o=this.list(a);this.lexer.state.top=l,this.lexer.state.inBlockquote=u,this.lexer.state.lastToken=d,i[i.length-1]=o;let s=o.raw.length>t.raw.length?a.slice(t.raw.length+1,o.raw.length).split(`
`).length:0;if(s>0){let t=e.slice(0,s).join(`
`);n=`${n}
${t}`,r=`${r}
${t}`}if(e=e.slice(s),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){if(!this.options.pedantic&&this.lexer.state.lastToken?.type===`text`&&!this.rules.other.listInterruptsParagraph.test(e))return;let n=e,r=()=>n.length-e.length,i=t[1].trim(),a=i.length>1,o={type:`list`,raw:``,ordered:a,start:a?+i.slice(0,-1):``,loose:!1,items:[]};i=a?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=a?i:`[*+-]`);let s=this.rules.other.listItemRegex(i),c=!1;for(;e;){let i=!1,a=``;if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;let l=r();e=e.substring(t[0].length);let u=t[2].split(`
`,1)[0],d=t[1].length,f=this.options.pedantic?Md(u,d):u.replace(this.rules.other.leadingSpaceTab,e=>Md(e,d)),p=e.split(`
`,1)[0],m=!f.trim(),h=0;if(this.options.pedantic?(h=2,a=f.trimStart()):m?h=d+1:(h=f.search(this.rules.other.nonSpaceChar),h=h>4?1:h,a=f.slice(h),f=a,h+=d),m&&this.rules.other.blankLine.test(p)&&(e=e.substring(p.length+1),i=!0),!i){let t=this.rules.other.nextBulletRegex(h),n=this.rules.other.hrRegex(h),r=this.rules.other.fencesBeginRegex(h),i=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(h):this.rules.other.headingBeginRegex(h),o=this.rules.other.htmlBeginRegex(h),s=this.rules.other.blockquoteBeginRegex(h),c=!1;for(;e;){let l=e.split(`
`,1)[0],u;if(p=l,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,`  `),u=p):u=p.replace(this.rules.other.leadingSpaceTab,e=>Md(e)),r.test(p)||i.test(p)||o.test(p)||s.test(p)||t.test(p)||n.test(p))break;if(u.search(this.rules.other.nonSpaceChar)>=h||!p.trim())a+=`
`+u.slice(h),c=!1;else{if(m)break;let e=f;if(!this.options.pedantic&&!a.includes(`
`)&&!f.includes(`	`)){let t;for(;!n.test(e)&&(t=this.rules.other.nestedBlockMarker.exec(e));)e=e.slice(t[0].length);if(!e.trim())break}if(e.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||r.test(e)||i.test(e)||o.test(e)||n.test(e))break;if(!this.options.pedantic&&!c){let e=f.replace(this.rules.other.nestedContainerMarkers,``);if(this.rules.block.fences.test(e)||this.rules.block.heading.test(e)||this.rules.block.hr.test(e))break}let t=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(p)&&this.rules.block.lheading.test(`${f}
${p}`)?`    ${u.replace(/^ {0,3}/,``)}`:p,s=!this.options.pedantic&&!c&&u.startsWith(`    `)?this.rules.block.list.exec(f):null;if(s?.[2]){let e=s[1].length,n=s[2].replace(this.rules.other.leadingSpaceTab,t=>Md(t,e)),r=n.search(this.rules.other.nonSpaceChar);r>0&&r<=4&&!this.rules.other.nestedBlockMarker.test(n.slice(r))&&u.search(this.rules.other.nonSpaceChar)>=e+r&&this.rules.other.listInterruptsParagraph.test(u.slice(e+r))&&(t=`    ${u}`)}a+=`
`+t,c=!0}m=!p.trim(),e=e.substring(l.length+1),f=u.slice(h)}}let g=n.slice(l,r());o.loose||(c?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(c=!0)),o.items.push({type:`list_item`,raw:g,task:!!this.options.gfm&&this.rules.other.listIsTask.test(a),loose:!1,text:a,tokens:[]})}let l=o.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;o.raw=n.slice(0,r()).trimEnd();let u=[],d=this.lexer.state.top;for(let e of o.items)if(this.lexer.state.top=!1,u.push(this.lexer.inlineQueue.length),e.tokens=this.lexer.blockTokens(e.text,[]),!o.loose){let t=e.tokens.filter(e=>e.type===`space`);o.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}this.lexer.state.top=d;for(let e=0;e<o.items.length;e++){let t=o.items[e],n=t.tokens[0];if(t.task&&(n?.type===`text`||n?.type===`paragraph`)){t.text=t.text.replace(this.rules.other.listReplaceTask,``),n.raw=n.raw.replace(this.rules.other.listReplaceTask,``),n.text=n.text.replace(this.rules.other.listReplaceTask,``);let r=this.lexer.inlineQueue;for(let t=u[e];t<r.length;t++)if(r[t].tokens===n.tokens){r[t].src=r[t].src.replace(this.rules.other.listReplaceTask,``);break}let i=this.rules.other.listTaskCheckbox.exec(t.raw);if(i){let e={type:`checkbox`,raw:i[0]+` `,checked:i[0]!==`[ ]`};t.checked=e.checked,o.loose?t.tokens[0]&&[`paragraph`,`text`].includes(t.tokens[0].type)&&`tokens`in t.tokens[0]&&t.tokens[0].tokens?(t.tokens[0].raw=e.raw+t.tokens[0].raw,t.tokens[0].text=e.raw+t.tokens[0].text,t.tokens[0].tokens.unshift(e)):t.tokens.unshift({type:`paragraph`,raw:e.raw,text:e.raw,tokens:[e]}):t.tokens.unshift(e)}}else t.task&&=!1}if(o.loose)for(let e of o.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return o}}html(e){let t=this.rules.block.html.exec(e);if(t){if(this.lexer.state.lastToken?.type===`paragraph`&&!this.rules.other.htmlBeginRegex(4).test(e))return;let n=wd(t[0]);return{type:`html`,block:!0,raw:n,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:n}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&Ed(t[2],`()`)!==-1)return;let e=Td(t[1],this.options.pedantic),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:Cd(t[0],`
`),href:n,title:r}}}table(e){let t,n;if(this.options.gfm&&!this.options.pedantic){let r=this.rules.other.tableHeader.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2])||(t=Sd(r[1]),n=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`),t.length!==n.length))return}let r=this.rules.block.table.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;t??=Sd(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`);let i=r[3]?.trim()?r[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:Cd(r[0],`
`),header:[],align:[],rows:[]};if(t.length===n.length){for(let e of n)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<t.length;e++)a.header.push({text:t[e],tokens:this.lexer.inline(t[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(Sd(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:Cd(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t){let n=t[0],r=t[0],i=this.rules.other.textIndentedContinuation.exec(e.slice(n.length));return i&&(n+=i[0],r+=i[0].replace(this.rules.other.codeRemoveIndent,``)),{type:`text`,raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(e){if(e.charCodeAt(0)!==92)return;let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=e.charCodeAt(0);if(t!==91&&t!==33)return;let n=this.rules.inline.link.exec(e);if(n){let t=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&zd(e,n[1],t,this.rules))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=Cd(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=Ed(n[2],`()`);if(e===-2)return;if(e>-1){let t=(n[0].indexOf(`!`)===0?5:4)+n[1].length+e;n[2]=n[2].substring(0,e),n[0]=n[0].substring(0,t).trim(),n[3]=``}}let i=Cd(n[0].slice(0,-1),`\\`);if((n[0].length-i.length)%2==0)return;let a=n[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=n[3]?n[3].slice(1,-1):``;return this.options.pedantic&&(a=a.trim()),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),Ld(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},n[0],this.lexer,this.rules)}}reflink(e,t){let n=e.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e))){let n=r[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&zd(e,r[1],n,this.rules))return;let i=t[Td(r[2]||r[1],this.options.pedantic)];if(!i){let e=r[0].charAt(0);return{type:`text`,raw:e,text:e}}return Ld(r,i,r[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let i=r[0][0],a=n===i,o=t.length-e.length,s=o;for(;!this.options.pedantic&&s>0&&t[s-1]===i;)s--;let c=[...t.slice(Math.max(0,s-2),s)].at(-1)??``,l=c===`*`||c===`_`||!!this.rules.inline.punctuation.exec(c);s<o&&(n=c);let u=s<o?l:n===`*`||n===`_`||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=r[1]||r[3]||``;if(!d||!n||u){let n=[...r[0]].length-1,u,f,p=n,m=0,h=o-s+n,g=!this.options.pedantic&&!!c.trim()&&(!!d||i===`*`&&!l);if(i!==`*`&&i!==`_`)return;let _=i===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,v=Ad(this,t,i),y=t.length-e.length+n;if(v<y)return;t=t.slice(-1*e.length+n);let b=v-y;for(_.lastIndex=0;(r=_.exec(t))!==null&&!(r.index>b);){if(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!u)continue;f=[...u].length;let t=f>p-n;if(r[3]||r[4]){p+=f;continue}if((r[5]||r[6]||g&&t)&&h%3&&!((h+f)%3)){if(a&&(r[5]||r[6]))break;m+=f;continue}if(p-=f,p>0)continue;f=Math.min(f,f+p+m);let i=[...r[0]][0].length,o=e.slice(0,n+r.index+i+f);if(Math.min(n,f)%2){let e=o.slice(1,-1);return{type:`em`,raw:o,text:e,tokens:this.lexer.inlineTokens(e)}}let s=o.slice(2,-2);return{type:`strong`,raw:o,text:s,tokens:this.lexer.inlineTokens(s)}}}}codespan(e){if(e.charCodeAt(0)!==96)return;let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=e.charCodeAt(0);if(t!==32&&t!==92&&t!==10)return;let n=this.rules.inline.br.exec(e);if(n)return{type:`br`,raw:n[0]}}del(e,t,n=``){if(e.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim,c=jd(this,t),l=t.length-e.length+n;if(c<l)return;t=t.slice(-1*e.length+n);let u=c-l;for(s.lastIndex=0;(r=s.exec(t))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:e?t[0]:bd(t[0]),escaped:e}}}},wp=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||Gd,this.options.tokenizer=this.options.tokenizer||new Cp,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:Yd,block:vp.normal,inline:yp.normal};this.options.pedantic?(t.block=vp.pedantic,t.inline=yp.pedantic):this.options.gfm&&(t.block=vp.gfm,t.inline=this.options.breaks?yp.breaks:yp.gfm),this.tokenizer.rules=t}static get rules(){return{block:vp,inline:yp}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){let r=new e(n);return t.includes(`\r`)&&(t=t.replace(Yd.carriageReturn,`
`)),r.inlineTokens(t)}lex(e){e=e.replace(Yd.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(Yd.tabCharGlobal,`    `).replace(Yd.spaceLine,``));let i=1/0,a,o=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===Cp.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let s=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(s))){let i=t.at(-1);(n||i===a&&o)&&i?.type===`paragraph`?(i.raw+=(i.raw.endsWith(`
`)?``:`
`)+r.raw,i.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text,a=i):(t.push(r),a=r),n=s.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,Td(e.slice(n+1,-1),this.options.pedantic))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(`)`);try{return this.#e(e,t)}finally{this.state.linkParenPossible=n}}#e(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`),r=n||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==Cp.prototype.emStrong||this.tokenizer.del!==Cp.prototype.del?this.#r(e):e;if(!n)return this.#t(e,r,t);Od(this.tokenizer,r);try{return this.#t(e,r,t)}finally{kd(this.tokenizer)}}#t(e,t,n){let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(t=>(o=t.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if((o=this.tokenizer.escape(e))||(o=this.tokenizer.tag(e))||(o=this.tokenizer.link(e))){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let t=n.at(-1);o.type===`text`&&t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o);continue}let s=e[0];if(s===`*`||s===`_`){let a=t.length-e.length;if(Ad(this.tokenizer,t,s)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===s.charCodeAt(0);)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}else if(s===`~`){let a=t.length-e.length;if(jd(this.tokenizer,t)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===126;)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}if((o=this.tokenizer.emStrong(e,t,i))||(o=this.tokenizer.codespan(e))||(o=this.tokenizer.br(e))||(o=this.tokenizer.del(e,t,i))||(o=this.tokenizer.autolink(e))||!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),n.push(o);continue}let c=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(c=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(c)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n}#n(e){let{blockSkip:t,tag:n,autolink:r}=this.tokenizer.rules.inline,i=``,a=0,o;for(t.lastIndex=0;o=t.exec(e);){let s=o.index+(o[2]?o[2].length:0),c=o.index+o[0].length;if(e.charAt(s)===`<`){let i=e.slice(s),a=n.exec(i)||r.exec(i);if(!a){t.lastIndex=s+1;continue}c=s+a[0].length,t.lastIndex=c}i+=e.slice(a,s)+`[`+`a`.repeat(c-s-2)+`]`,a=c}return i+e.slice(a)}#r(e){let t=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,n=t=>{let r=t.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,Td(t.slice(r+1,-1),this.options.pedantic)))return t;if(r>1&&t.charAt(0)!==`!`){let i=t.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,n)+`][`+`a`.repeat(t.length-r-2)+`]`}return`[`+`a`.repeat(t.length-2)+`]`};t=t.replace(e,n)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replace(/`/g,`+`)+t:e),t=this.#n(t),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t,t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}},Tp=class{options;parser;constructor(e){this.options=e||Gd}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).trim().match(Yd.notSpaceStart)?.[0],i=e?e.replace(Yd.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+yd(r)+`">`+(n?i:yd(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:yd(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${yd(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?yd(n,!0):this.parser.parseInline(r),o=xd(e);if(o===null)return a;e=yd(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+yd(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(Bd(r),this.parser.textRenderer));let i=xd(e);if(i===null)return yd(n);e=i;let a=`<img src="${yd(e)}" alt="${yd(n)}"`;return t&&(a+=` title="${yd(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:yd(e.text)}},Ep=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},Dp=class e{options;renderer;textRenderer;constructor(e){this.options=e||Gd,this.options.renderer=this.options.renderer||new Tp,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Ep,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,r.type)&&i[r.type]){let e=r,n=i[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n===!1?``:n??``;continue}}let a=r;switch(a.type){case`space`:t+=this.renderer.space(a);break;case`hr`:t+=this.renderer.hr(a);break;case`heading`:t+=this.renderer.heading(a);break;case`code`:t+=this.renderer.code(a);break;case`table`:t+=this.renderer.table(a);break;case`blockquote`:t+=this.renderer.blockquote(a);break;case`list`:t+=this.renderer.list(a);break;case`checkbox`:t+=this.renderer.checkbox(a);break;case`html`:t+=this.renderer.html(a);break;case`def`:t+=this.renderer.def(a);break;case`paragraph`:t+=this.renderer.paragraph(a);break;case`text`:t+=this.renderer.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let e=a[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}let o=i;switch(o.type){case`escape`:n+=t.text(o);break;case`html`:n+=t.html(o);break;case`link`:n+=t.link(o);break;case`image`:n+=t.image(o);break;case`checkbox`:n+=t.checkbox(o);break;case`strong`:n+=t.strong(o);break;case`em`:n+=t.em(o);break;case`codespan`:n+=t.codespan(o);break;case`br`:n+=t.br(o);break;case`del`:n+=t.del(o);break;case`text`:n+=t.text(o);break;default:{let e=`Token with "`+o.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},Op=class{options;block;constructor(e){this.options=e||Gd}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?wp.lex:wp.lexInline}provideParser(e=this.block){return e?Dp.parse:Dp.parseInline}},kp=class{defaults=gd();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Dp;Renderer=Tp;TextRenderer=Ep;Lexer=wp;Tokenizer=Cp;Hooks=Op;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(Vd(n,t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)Vd(n,this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)Vd(n,this.walkTokens(e.tokens,t));break}case`list`:{let e=r;Vd(n,this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{if(e[r]){let i=e[r].flat(1/0);Vd(n,this.walkTokens(i,t))}}):e.tokens&&Vd(n,this.walkTokens(e.tokens,t))}}return n}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e&&e.renderer){let n=e.renderer,r=t.renderers[e.name];r?t.renderers[e.name]=function(...e){let t=n.apply(this,e);return t===!1&&(t=r.apply(this,e)),t}:t.renderers[e.name]=n}if(`tokenizer`in e&&e.tokenizer){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new Tp(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new Cp(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new Op;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r];if(i===void 0)continue;let a=t[r];t[r]=Op.passThroughHooks.has(n)?e=>{if(t.options.async&&Op.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(t.options.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return Vd(n,r.call(this,e)),t&&Vd(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return wp.lex(e,t??this.defaults)}parser(e,t){return Dp.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?wp.lex:wp.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?Dp.parse:Dp.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?wp.lex:wp.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?Dp.parse:Dp.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{let r=n instanceof Error?n:Error(String(n));if(r.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+yd(r.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(r);throw r}}},Ap=new kp,Hd.options=Hd.setOptions=function(e){return Ap.setOptions(e),Hd.defaults=Ap.defaults,_d(Hd.defaults),Hd},Hd.getDefaults=gd,Hd.defaults=Gd,Hd.use=Wd,Hd.walkTokens=function(e,t){return Ap.walkTokens(e,t)},Hd.parseInline=Ud,Hd.Parser=Dp,Hd.parser=Dp.parse,Hd.Renderer=Tp,Hd.TextRenderer=Ep,Hd.Lexer=wp,Hd.lexer=wp.lex,Hd.Tokenizer=Cp,Hd.Hooks=Op,Hd.parse=Hd,Hd.options,Hd.setOptions,Hd.walkTokens,Hd.parseInline,Dp.parse,wp.lex})))()}function Mp(e){for(var t=0;t<jm.length;t++)for(var n=jm[t],r=0;r<n.blocks.length;r++){var i=n.blocks[r];if(e>=i[0]&&e<=i[1])return n.name}return null}function Np(e){for(var t=0;t<Mm.length;t+=2)if(e>=Mm[t]&&e<=Mm[t+1])return!0;return!1}function Pp(e){return`toText`in e}function Fp(e){if(e instanceof sh)return e;throw Error(`Expected symbolNode but got `+String(e)+`.`)}function Ip(e){if(e instanceof rh)return e;throw Error(`Expected span<HtmlDomNode> but got `+String(e)+`.`)}function Lp(e,t,n){if(!fh[t])throw Error(`Font metrics not found for font: `+t+`.`);var r=e.charCodeAt(0),i=fh[t][r];if(!i&&e[0]in mh&&(r=mh[e[0]].charCodeAt(0),i=fh[t][r]),!i&&n===`text`&&Np(r)&&(i=fh[t][77]),i)return{depth:i[0],height:i[1],italic:i[2],skew:i[3],width:i[4]}}function Rp(e){var t=e>=5?0:e>=3?1:2;if(!hh[t]){var n=hh[t]={cssEmPerMu:ph.quad[t]/18};for(var r of Object.keys(ph))n[r]=ph[r][t]}return hh[t]}function F(e,t,n,r,i,a){gh[e][i]={font:t,group:n,replace:r},a&&r&&(gh[e][r]=gh[e][i])}function zp(e){var t=e.strict,n=e.errorCode,r=e.errorMsg,i=e.token,a=e.report,o=t;if(typeof t==`function`){if(a)o=t(n,r,i);else try{o=t(n,r,i)}catch{o=`error`}}switch(o){case!0:case`error`:if(a)throw new z(`LaTeX-incompatible input and strict mode is set to 'error': `+(r+` [`)+n+`]`,i);return!0;case!1:case`ignore`:if(!a)return!1;break;default:if(typeof console<`u`&&console.warn(`LaTeX-incompatible input and strict mode is set to 'warn': `+(r+` [`)+n+`]`),!a)return!1}}function I(e){for(var t=e.type,n=e.names,r=e.htmlBuilder,i=e.mathmlBuilder,a=0;a<n.length;++a)Dg[n[a]]=e;t&&(r&&(Og[t]=r),i&&(kg[t]=i))}function Bp(e){var t=e.type,n=e.htmlBuilder,r=e.mathmlBuilder;n&&(Og[t]=n),r&&(kg[t]=r)}function Vp(e){return new Km(e)}function Hp(e){if(!e)return!1;if(e.type===`mi`&&e.children.length===1){var t=e.children[0];return t instanceof Hg&&t.text===`.`}if(e.type===`mo`&&e.children.length===1&&e.getAttribute(`separator`)===`true`&&e.getAttribute(`lspace`)===`0em`&&e.getAttribute(`rspace`)===`0em`){var n=e.children[0];return n instanceof Hg&&n.text===`,`}return!1}function Up(e){return u_.has(e)}function L(e,t){if(!e||e.type!==t)throw Error(`Expected node of type `+t+`, but got `+(e?`node of type `+e.type:String(e)));return e}function Wp(e){var t=Gp(e);if(!t)throw Error(`Expected node of symbol group type, but got `+(e?`node of type `+e.type:String(e)));return t}function Gp(e){return e.type===`atom`||d_.has(e.type)?e:null}function Kp(e,t,n){var r=``;for(var i of e.body)if(i.type===`textord`)r+=i.text;else if(n&&i.type===`spacing`&&i.text===` `)r+=` `;else throw new z(t,e);return r}function qp(e,t){var n=Ig(e.body,t,!0);return Z([e.mclass],n,t)}function Jp(e,t){var n,r=Yg(e.body,t);return e.mclass===`minner`?n=new $(`mpadded`,r):e.mclass===`mord`?e.isCharacterBox?(n=r[0],n.type=`mi`):n=new $(`mi`,r):(e.isCharacterBox?(n=r[0],n.type=`mo`):n=new $(`mo`,r),e.mclass===`mbin`?(n.attributes.lspace=`0.22em`,n.attributes.rspace=`0.22em`):e.mclass===`mpunct`?(n.attributes.lspace=`0em`,n.attributes.rspace=`0.17em`):(e.mclass===`mopen`||e.mclass===`mclose`)&&(n.attributes.lspace=`0em`,n.attributes.rspace=`0em`)),n}function Yp(e,t,n){var r=v_[e];switch(r){case`\\\\cdrightarrow`:case`\\\\cdleftarrow`:return n.callFunction(r,[t[0]],[t[1]]);case`\\uparrow`:case`\\downarrow`:var i=n.callFunction(`\\\\cdleft`,[t[0]],[]),a={type:`atom`,text:r,mode:`math`,family:`rel`},o={type:`ordgroup`,mode:`math`,body:[i,n.callFunction(`\\Big`,[a],[]),n.callFunction(`\\\\cdright`,[t[1]],[])]};return n.callFunction(`\\\\cdparent`,[o],[]);case`\\\\cdlongequal`:return n.callFunction(`\\\\cdlongequal`,[],[]);case`\\Vert`:return n.callFunction(`\\Big`,[{type:`textord`,text:`\\Vert`,mode:`math`}],[]);default:return{type:`textord`,text:` `,mode:`math`}}}function Xp(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set(`\\cr`,`\\\\\\relax`),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,`\\\\`)),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n===`&`||n===`\\\\`)e.consume();else if(n===`\\end`){t[t.length-1].length===0&&t.pop();break}else throw new z(`Expected \\\\ or \\cr or \\end`,e.nextToken)}for(var r=[],i=[r],a=0;a<t.length;a++){for(var o=t[a],s=y_(),c=0;c<o.length;c++)if(!b_(o[c]))s.body.push(o[c]);else{r.push(s),c+=1;var l=Wp(o[c]).text,u=[,,];if(u[0]={type:`ordgroup`,mode:`math`,body:[]},u[1]={type:`ordgroup`,mode:`math`,body:[]},!`=|.`.includes(l)){if(`<>AV`.includes(l))for(var d=0;d<2;d++){for(var f=!0,p=c+1;p<o.length;p++){if(x_(o[p],l)){f=!1,c=p;break}if(b_(o[p]))throw new z(`Missing a `+l+` character to complete a CD arrow.`,o[p]);u[d].body.push(o[p])}if(f)throw new z(`Missing a `+l+` character to complete a CD arrow.`,o[c])}else throw new z(`Expected one of "<>AV=|." after @`,o[c])}var m={type:`styling`,body:[Yp(l,u,e)],mode:`math`,style:`display`,resetFont:!0};r.push(m),s=y_()}a%2==0?r.push(s):r.shift(),r=[],i.push(r)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:`array`,mode:`math`,body:i,arraystretch:1,addJot:!0,rowGaps:[null],cols:Array(i[0].length).fill({type:`align`,align:`c`,pregap:.25,postgap:.25}),colSeparationType:`CD`,hLinesBeforeRow:Array(i.length+1).fill([])}}function Zp(e){return`isMiddle`in e}function Qp(e,t){var n=Gp(e);if(n&&i1.has(n.text))return n;throw n?new z(`Invalid delimiter '`+n.text+`' after '`+t.funcName+`'`,e):new z(`Invalid delimiter type '`+e.type+`'`,e)}function $p(e){if(!e.body)throw Error(`Bug: The leftright ParseNode wasn't fully parsed.`)}function em(e){for(var t=e.type,n=e.names,r=e.props,i=e.handler,a=e.htmlBuilder,o=e.mathmlBuilder,s={type:t,numArgs:r.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:i},c=0;c<n.length;++c)s1[n[c]]=s;a&&(Og[t]=a),o&&(kg[t]=o)}function R(e,t){c1[e]=t}function tm(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n===`\\relax`&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n===`\\hline`||n===`\\hdashline`;)e.consume(),t.push(n===`\\hdashline`),e.consumeSpaces(),n=e.fetch().text;return t}function nm(e){if(!e.includes(`ed`))return!e.includes(`*`)}function rm(e,t,n){var r=t.hskipBeforeAndAfter,i=t.addJot,a=t.cols,o=t.arraystretch,s=t.colSeparationType,c=t.autoTag,l=t.singleRow,u=t.emptySingleRow,d=t.maxNumCols,f=t.leqno;if(e.gullet.beginGroup(),l||e.gullet.macros.set(`\\cr`,`\\\\\\relax`),!o){var p=e.gullet.expandMacroAsText(`\\arraystretch`);if(p==null)o=1;else if(o=parseFloat(p),!o||o<0)throw new z(`Invalid \\arraystretch: `+p)}e.gullet.beginGroup();var m=[],h=[m],g=[],_=[],v=c==null?void 0:[];function y(){c&&e.gullet.macros.set(`\\@eqnsw`,`1`,!0)}function b(){v&&(e.gullet.macros.get(`\\df@tag`)?(v.push(e.subparse([new u1(`\\df@tag`)])),e.gullet.macros.set(`\\df@tag`,void 0,!0)):v.push(!!c&&e.gullet.macros.get(`\\@eqnsw`)===`1`))}for(y(),_.push(tm(e));;){var x=e.parseExpression(!1,l?`\\end`:`\\\\`);e.gullet.endGroup(),e.gullet.beginGroup();var S={type:`ordgroup`,mode:e.mode,body:x};n&&(S={type:`styling`,mode:e.mode,style:n,resetFont:!0,body:[S]}),m.push(S);var C=e.fetch().text;if(C===`&`){if(d&&m.length===d){if(l||s)throw new z(`Too many tab characters: &`,e.nextToken);zp({strict:e.settings.strict,errorCode:`textEnv`,errorMsg:`Too few columns specified in the {array} column argument.`,report:!0})}e.consume()}else if(C===`\\end`){b(),m.length===1&&S.type===`styling`&&S.body.length===1&&S.body[0].type===`ordgroup`&&S.body[0].body.length===0&&(h.length>1||!u)&&!Array.isArray(v?.[v.length-1])&&!(c&&v?.[v.length-1]===!0)&&h.pop(),_.length<h.length+1&&_.push([]);break}else if(C===`\\\\`){e.consume();var w=void 0;e.gullet.future().text!==` `&&(w=e.parseSizeGroup(!0)),g.push(w?w.value:null),b(),_.push(tm(e)),m=[],h.push(m),y()}else throw new z(`Expected & or \\\\ or \\cr or \\end`,e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:`array`,mode:e.mode,addJot:i,arraystretch:o,body:h,cols:a,rowGaps:g,hskipBeforeAndAfter:r,hLinesBeforeRow:_,colSeparationType:s,tags:v,leqno:f}}function im(e){return e.slice(0,1)===`d`?`display`:`text`}function am(e,t,n){for(var r=Ig(e,t,!1),i=t.sizeMultiplier/n.sizeMultiplier,a=0;a<r.length;a++){var o=r[a].classes.indexOf(`katex-sizing`);o<0?Array.prototype.push.apply(r[a].classes,t.sizingClasses(n)):r[a].classes[o+1]===`reset-size`+t.size&&(r[a].classes[o+1]=`reset-size`+n.size),r[a].height*=i,r[a].depth*=i}return pg(r)}function om(e){return e in V1}var z,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,vm,ym,bm,xm,Sm,Cm,wm,Tm,Em,Dm,Om,km,Am,B,jm,Mm,Nm,Pm,Fm,Im,Lm,Rm,zm,Bm,Vm,Hm,Um,Wm,Gm,Km,qm,Jm,Ym,Xm,V,Zm,Qm,$m,eh,th,nh,rh,ih,ah,oh,sh,ch,lh,uh,dh,fh,ph,mh,hh,gh,H,U,W,G,_h,K,vh,yh,q,bh,xh,Sh,J,Ch,Y,wh,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,X,Ph,Fh,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,Wh,Gh,Kh,qh,Jh,Yh,Xh,Zh,Qh,$h,eg,tg,ng,rg,ig,ag,og,sg,cg,lg,Z,ug,dg,fg,pg,mg,hg,gg,_g,vg,yg,bg,xg,Sg,Cg,wg,Tg,Eg,Dg,Og,kg,Ag,jg,Mg,Ng,Pg,Fg,Ig,Lg,Rg,zg,Bg,Vg,Q,$,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg,Zg,Qg,$g,e_,t_,n_,r_,i_,a_,o_,s_,c_,l_,u_,d_,f_,p_,m_,h_,g_,__,v_,y_,b_,x_,S_,C_,w_,T_,E_,D_,O_,k_,A_,j_,M_,N_,P_,F_,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_,J_,Y_,X_,Z_,Q_,$_,e1,t1,n1,r1,i1,a1,o1,s1,c1,l1,u1,d1,f1,p1,m1,h1,g1,_1,v1,y1,b1,x1,S1,C1,w1,T1,E1,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1,V1,H1,U1,W1,G1,K1,q1,J1,Y1,X1,Z1,Q1,$1,e0,t0,n0,r0,i0,a0,o0,s0,c0,l0,u0,d0,f0,p0,m0,h0,g0,_0,v0,y0,b0,x0,S0,C0;function w0(){return(w0=e((()=>{for(z=class e extends Error{constructor(t,n){var r=`KaTeX parse error: `+t,i,a,o=n&&n.loc;if(o&&o.start<=o.end){var s=o.lexer.input;i=o.start,a=o.end,i===s.length?r+=` at end of input: `:r+=` at position `+(i+1)+`: `;var c=s.slice(i,a).replace(/[^]/g,`$&̲`),l=i>15?`…`+s.slice(i-15,i):s.slice(0,i),u=a+15<s.length?s.slice(a,a+15)+`…`:s.slice(a);r+=l+c+u}super(r),this.name=`ParseError`,this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,e.prototype),this.position=i,i!=null&&a!=null&&(this.length=a-i),this.rawMessage=t}},sm=/([A-Z])/g,cm=e=>e.replace(sm,`-$1`).toLowerCase(),lm={"&":`&amp;`,">":`&gt;`,"<":`&lt;`,'"':`&quot;`,"'":`&#x27;`},um=/[&><"']/g,dm=e=>String(e).replace(um,e=>lm[e]),fm=e=>e.type===`ordgroup`||e.type===`color`?e.body.length===1?fm(e.body[0]):e:e.type===`font`?fm(e.body):e,pm=new Set([`mathord`,`textord`,`atom`]),mm=e=>pm.has(fm(e).type),hm=class{constructor(e,t,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=n}sup(){return wm[Tm[this.id]]}sub(){return wm[Em[this.id]]}fracNum(){return wm[Dm[this.id]]}fracDen(){return wm[Om[this.id]]}cramp(){return wm[km[this.id]]}text(){return wm[Am[this.id]]}isTight(){return this.size>=2}},gm=0,_m=1,vm=2,ym=3,bm=4,xm=5,Sm=6,Cm=7,wm=[new hm(gm,0,!1),new hm(_m,0,!0),new hm(vm,1,!1),new hm(ym,1,!0),new hm(bm,2,!1),new hm(xm,2,!0),new hm(Sm,3,!1),new hm(Cm,3,!0)],Tm=[bm,xm,bm,xm,Sm,Cm,Sm,Cm],Em=[xm,xm,xm,xm,Cm,Cm,Cm,Cm],Dm=[vm,ym,bm,xm,Sm,Cm,Sm,Cm],Om=[ym,ym,xm,xm,Cm,Cm,Cm,Cm],km=[_m,_m,ym,ym,xm,xm,Cm,Cm],Am=[gm,_m,vm,ym,vm,ym,vm,ym],B={DISPLAY:wm[gm],TEXT:wm[vm],SCRIPT:wm[bm],SCRIPTSCRIPT:wm[Sm]},jm=[{name:`latin`,blocks:[[256,591],[768,879]]},{name:`cyrillic`,blocks:[[1024,1279]]},{name:`armenian`,blocks:[[1328,1423]]},{name:`brahmic`,blocks:[[2304,4255]]},{name:`georgian`,blocks:[[4256,4351]]},{name:`cjk`,blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:`hangul`,blocks:[[44032,55215]]}],Mm=[],jm.forEach(e=>e.blocks.forEach(e=>Mm.push(...e))),Nm=e=>e+` `+e,Pm=80,Fm=function(e,t){return`M95,`+(622+e+t)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+` -`+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},Im=function(e,t){return`M263,`+(601+e+t)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+` -`+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},Lm=function(e,t){return`M983 `+(10+e+t)+`
l`+e/3.13+` -`+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},Rm=function(e,t){return`M424,`+(2398+e+t)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+` -`+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+` `+t+`
h400000v`+(40+e)+`h-400000z`},zm=function(e,t){return`M473,`+(2713+e+t)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+` -`+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+` `+t+`h400000v`+(40+e)+`H1017.7z`},Bm=function(e){var t=e/2;return`M400000 `+e+` H0 L`+t+` 0 l65 45 L145 `+(e-80)+` H400000z`},Vm=function(e,t,n){var r=n-54-t-e;return`M702 `+(e+t)+`H400000`+(40+e)+`
H742v`+r+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+t+`H400000v`+(40+e)+`H742z`},Hm=function(e,t,n){t=1e3*t;var r=``;switch(e){case`sqrtMain`:r=Fm(t,Pm);break;case`sqrtSize1`:r=Im(t,Pm);break;case`sqrtSize2`:r=Lm(t,Pm);break;case`sqrtSize3`:r=Rm(t,Pm);break;case`sqrtSize4`:r=zm(t,Pm);break;case`sqrtTall`:r=Vm(t,Pm,n)}return r},Um=function(e,t){switch(e){case`⎜`:return Nm(`M291 0 H417 V`+t+` H291z`);case`∣`:return Nm(`M145 0 H188 V`+t+` H145z`);case`∥`:return Nm(`M145 0 H188 V`+t+` H145z`)+Nm(`M367 0 H410 V`+t+` H367z`);case`⎟`:return Nm(`M457 0 H583 V`+t+` H457z`);case`⎢`:return Nm(`M319 0 H403 V`+t+` H319z`);case`⎥`:return Nm(`M263 0 H347 V`+t+` H263z`);case`⎪`:return Nm(`M384 0 H504 V`+t+` H384z`);case`⏐`:return Nm(`M312 0 H355 V`+t+` H312z`);case`‖`:return Nm(`M257 0 H300 V`+t+` H257z`)+Nm(`M478 0 H521 V`+t+` H478z`);default:return``}},Wm={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:Nm(`M40 281 V428 H0 V94 H40 V241 H400000 v40z`),leftbracketunder:Nm(`M0 0 h120 V290 H399995 v120 H0z`),leftbracketover:Nm(`M0 440 h120 V150 H399995 v-120 H0z`),leftmapsto:Nm(`M40 281 V448H0V74H40V241H400000v40z`),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:Nm(`M0 50 h400000 v40H0z m0 194h40000v40H0z`),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:Nm(`M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`),rightbracketunder:Nm(`M399995 0 h-120 V290 H0 v120 H400000z`),rightbracketover:Nm(`M399995 440 h-120 V150 H0 v-120 H399995z`),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},Gm=function(e,t){switch(e){case`lbrack`:return`M403 1759 V84 H666 V0 H319 V1759 v`+t+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+t+` v1759 v84 h84z`;case`rbrack`:return`M347 1759 V0 H0 V84 H263 V1759 v`+t+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+t+` v1759 h84z`;case`vert`:return`M145 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z`;case`doublevert`:return`M145 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z
M367 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+t+` v585 h43z`;case`lfloor`:return`M319 602 V0 H403 V602 v`+t+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+t+` v1715 H319z`;case`rfloor`:return`M319 602 V0 H403 V602 v`+t+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+t+` v1715 H319z`;case`lceil`:return`M403 1759 V84 H666 V0 H319 V1759 v`+t+` v602 h84z
M403 1759 V0 H319 V1759 v`+t+` v602 h84z`;case`rceil`:return`M347 1759 V0 H0 V84 H263 V1759 v`+t+` v602 h84z
M347 1759 V0 h-84 V1759 v`+t+` v602 h84z`;case`lparen`:return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(t+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(t+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case`rparen`:return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(t+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(t+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw Error(`Unknown stretchy delimiter.`)}},Km=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){for(var e=document.createDocumentFragment(),t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){for(var e=``,t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){return this.children.map(e=>{if(Pp(e))return e.toText();throw Error(`Expected MathDomNode with toText, got `+e.constructor.name)}).join(``)}},qm={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:1.00375,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:1.00375},Jm={ex:!0,em:!0,mu:!0},Ym=function(e){return typeof e!=`string`&&(e=e.unit),e in qm||e in Jm||e===`ex`},Xm=function(e,t){var n;if(e.unit in qm)n=qm[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if(e.unit===`mu`)n=t.fontMetrics().cssEmPerMu;else{var r=t.style.isTight()?t.havingStyle(t.style.text()):t;if(e.unit===`ex`)n=r.fontMetrics().xHeight;else if(e.unit===`em`)n=r.fontMetrics().quad;else throw new z(`Invalid unit: '`+e.unit+`'`);r!==t&&(n*=r.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*n,t.maxSize)},V=function(e){return+e.toFixed(4)+`em`},Zm=function(e){return e.filter(e=>e).join(` `)},Qm=function(e){var t=``;for(var n of Object.keys(e)){var r=e[n];r!==void 0&&(t+=cm(n)+`:`+r+`;`)}return t},$m=function(e,t,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},t){t.style.isTight()&&this.classes.push(`mtight`);var r=t.getColor();r&&(this.style.color=r)}},eh=function(e){var t=document.createElement(e);t.className=Zm(this.classes),Object.assign(t.style,this.style);for(var n of Object.keys(this.attributes))t.setAttribute(n,this.attributes[n]);for(var r=0;r<this.children.length;r++)t.appendChild(this.children[r].toNode());return t},th=/[\s"'>/=\x00-\x1f]/,nh=function(e){var t=`<`+e;this.classes.length&&(t+=` class="`+dm(Zm(this.classes))+`"`);var n=Qm(this.style);n&&(t+=` style="`+dm(n)+`"`);for(var r of Object.keys(this.attributes)){if(th.test(r))throw new z(`Invalid attribute name '`+r+`'`);t+=` `+r+`="`+dm(this.attributes[r])+`"`}t+=`>`;for(var i=0;i<this.children.length;i++)t+=this.children[i].toMarkup();return t+=`</`+e+`>`,t},rh=class{constructor(e,t,n,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,$m.call(this,e,n,r),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return eh.call(this,`span`)}toMarkup(){return nh.call(this,`span`)}},ih=class{constructor(e,t,n,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,$m.call(this,t,r),this.children=n||[],this.setAttribute(`href`,e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return eh.call(this,`a`)}toMarkup(){return nh.call(this,`a`)}},ah=class{constructor(e,t,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=[`mord`],this.height=0,this.depth=0,this.maxFontSize=0,this.style=n}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createElement(`img`);return e.src=this.src,e.alt=this.alt,e.className=`mord`,Object.assign(e.style,this.style),e}toMarkup(){var e=`<img src="`+dm(this.src)+`" alt="`+dm(this.alt)+`"`,t=Qm(this.style);return t&&(e+=` style="`+dm(t)+`"`),e+=`'/>`,e}},oh={î:`ı̂`,ï:`ı̈`,í:`ı́`,ì:`ı̀`},sh=class{constructor(e,t,n,r,i,a,o,s){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=n||0,this.italic=r||0,this.skew=i||0,this.width=a||0,this.classes=o||[],this.style=s||{},this.maxFontSize=0;var c=Mp(this.text.charCodeAt(0));c&&this.classes.push(c+`_fallback`),/[îïíì]/.test(this.text)&&(this.text=oh[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createTextNode(this.text),t=null;return this.italic>0&&(t=document.createElement(`span`),t.style.marginRight=V(this.italic)),this.classes.length>0&&(t||=document.createElement(`span`),t.className=Zm(this.classes)),Object.keys(this.style).length>0&&(t||=document.createElement(`span`),Object.assign(t.style,this.style)),t?(t.appendChild(e),t):e}toMarkup(){var e=!1,t=`<span`;this.classes.length&&(e=!0,t+=` class="`,t+=dm(Zm(this.classes)),t+=`"`);var n=``;this.italic>0&&(n+=`margin-right:`+V(this.italic)+`;`),n+=Qm(this.style),n&&(e=!0,t+=` style="`+dm(n)+`"`);var r=dm(this.text);return e?(t+=`>`,t+=r,t+=`</span>`,t):r}},ch=class{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);for(var t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);for(var n=0;n<this.children.length;n++)e.appendChild(this.children[n].toNode());return e}toMarkup(){var e=`<svg xmlns="http://www.w3.org/2000/svg"`;for(var t of Object.keys(this.attributes))e+=` `+t+`="`+dm(this.attributes[t])+`"`;e+=`>`;for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+=`</svg>`,e}},lh=class{constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return this.alternate?e.setAttribute(`d`,this.alternate):e.setAttribute(`d`,Wm[this.pathName]),e}toMarkup(){return this.alternate?`<path d="`+dm(this.alternate)+`"/>`:`<path d="`+dm(Wm[this.pathName])+`"/>`}},uh=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`line`);for(var t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);return e}toMarkup(){var e=`<line`;for(var t of Object.keys(this.attributes))e+=` `+t+`="`+dm(this.attributes[t])+`"`;return e+=`/>`,e}},dh=e=>e instanceof rh||e instanceof ih||e instanceof Km,fh={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},ph={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},mh={Å:`A`,Ð:`D`,Þ:`o`,å:`a`,ð:`d`,þ:`o`,А:`A`,Б:`B`,В:`B`,Г:`F`,Д:`A`,Е:`E`,Ж:`K`,З:`3`,И:`N`,Й:`N`,К:`K`,Л:`N`,М:`M`,Н:`H`,О:`O`,П:`N`,Р:`P`,С:`C`,Т:`T`,У:`y`,Ф:`O`,Х:`X`,Ц:`U`,Ч:`h`,Ш:`W`,Щ:`W`,Ъ:`B`,Ы:`X`,Ь:`B`,Э:`3`,Ю:`X`,Я:`R`,а:`a`,б:`b`,в:`a`,г:`r`,д:`y`,е:`e`,ж:`m`,з:`e`,и:`n`,й:`n`,к:`n`,л:`n`,м:`m`,н:`n`,о:`o`,п:`n`,р:`p`,с:`c`,т:`o`,у:`y`,ф:`b`,х:`x`,ц:`n`,ч:`n`,ш:`w`,щ:`w`,ъ:`a`,ы:`m`,ь:`a`,э:`e`,ю:`m`,я:`r`},hh={},gh={math:{},text:{}},H=`math`,U=`text`,W=`main`,G=`ams`,_h=`accent-token`,K=`bin`,vh=`close`,yh=`inner`,q=`mathord`,bh=`op-token`,xh=`open`,Sh=`punct`,J=`rel`,Ch=`spacing`,Y=`textord`,F(H,W,J,`≡`,`\\equiv`,!0),F(H,W,J,`≺`,`\\prec`,!0),F(H,W,J,`≻`,`\\succ`,!0),F(H,W,J,`∼`,`\\sim`,!0),F(H,W,J,`⊥`,`\\perp`),F(H,W,J,`⪯`,`\\preceq`,!0),F(H,W,J,`⪰`,`\\succeq`,!0),F(H,W,J,`≃`,`\\simeq`,!0),F(H,W,J,`∣`,`\\mid`,!0),F(H,W,J,`≪`,`\\ll`,!0),F(H,W,J,`≫`,`\\gg`,!0),F(H,W,J,`≍`,`\\asymp`,!0),F(H,W,J,`∥`,`\\parallel`),F(H,W,J,`⋈`,`\\bowtie`,!0),F(H,W,J,`⌣`,`\\smile`,!0),F(H,W,J,`⊑`,`\\sqsubseteq`,!0),F(H,W,J,`⊒`,`\\sqsupseteq`,!0),F(H,W,J,`≐`,`\\doteq`,!0),F(H,W,J,`⌢`,`\\frown`,!0),F(H,W,J,`∋`,`\\ni`,!0),F(H,W,J,`∝`,`\\propto`,!0),F(H,W,J,`⊢`,`\\vdash`,!0),F(H,W,J,`⊣`,`\\dashv`,!0),F(H,W,J,`∋`,`\\owns`),F(H,W,Sh,`.`,`\\ldotp`),F(H,W,Sh,`⋅`,`\\cdotp`),F(H,W,Sh,`⋅`,`·`),F(U,W,Y,`⋅`,`·`),F(H,W,Y,`#`,`\\#`),F(U,W,Y,`#`,`\\#`),F(H,W,Y,`&`,`\\&`),F(U,W,Y,`&`,`\\&`),F(H,W,Y,`ℵ`,`\\aleph`,!0),F(H,W,Y,`∀`,`\\forall`,!0),F(H,W,Y,`ℏ`,`\\hbar`,!0),F(H,W,Y,`∃`,`\\exists`,!0),F(H,W,Y,`∇`,`\\nabla`,!0),F(H,W,Y,`♭`,`\\flat`,!0),F(H,W,Y,`ℓ`,`\\ell`,!0),F(H,W,Y,`♮`,`\\natural`,!0),F(H,W,Y,`♣`,`\\clubsuit`,!0),F(H,W,Y,`℘`,`\\wp`,!0),F(H,W,Y,`♯`,`\\sharp`,!0),F(H,W,Y,`♢`,`\\diamondsuit`,!0),F(H,W,Y,`ℜ`,`\\Re`,!0),F(H,W,Y,`♡`,`\\heartsuit`,!0),F(H,W,Y,`ℑ`,`\\Im`,!0),F(H,W,Y,`♠`,`\\spadesuit`,!0),F(H,W,Y,`§`,`\\S`,!0),F(U,W,Y,`§`,`\\S`),F(H,W,Y,`¶`,`\\P`,!0),F(U,W,Y,`¶`,`\\P`),F(H,W,Y,`†`,`\\dag`),F(U,W,Y,`†`,`\\dag`),F(U,W,Y,`†`,`\\textdagger`),F(H,W,Y,`‡`,`\\ddag`),F(U,W,Y,`‡`,`\\ddag`),F(U,W,Y,`‡`,`\\textdaggerdbl`),F(H,W,vh,`⎱`,`\\rmoustache`,!0),F(H,W,xh,`⎰`,`\\lmoustache`,!0),F(H,W,vh,`⟯`,`\\rgroup`,!0),F(H,W,xh,`⟮`,`\\lgroup`,!0),F(H,W,K,`∓`,`\\mp`,!0),F(H,W,K,`⊖`,`\\ominus`,!0),F(H,W,K,`⊎`,`\\uplus`,!0),F(H,W,K,`⊓`,`\\sqcap`,!0),F(H,W,K,`∗`,`\\ast`),F(H,W,K,`⊔`,`\\sqcup`,!0),F(H,W,K,`◯`,`\\bigcirc`,!0),F(H,W,K,`∙`,`\\bullet`,!0),F(H,W,K,`‡`,`\\ddagger`),F(H,W,K,`≀`,`\\wr`,!0),F(H,W,K,`⨿`,`\\amalg`),F(H,W,K,`&`,`\\And`),F(H,W,J,`⟵`,`\\longleftarrow`,!0),F(H,W,J,`⇐`,`\\Leftarrow`,!0),F(H,W,J,`⟸`,`\\Longleftarrow`,!0),F(H,W,J,`⟶`,`\\longrightarrow`,!0),F(H,W,J,`⇒`,`\\Rightarrow`,!0),F(H,W,J,`⟹`,`\\Longrightarrow`,!0),F(H,W,J,`↔`,`\\leftrightarrow`,!0),F(H,W,J,`⟷`,`\\longleftrightarrow`,!0),F(H,W,J,`⇔`,`\\Leftrightarrow`,!0),F(H,W,J,`⟺`,`\\Longleftrightarrow`,!0),F(H,W,J,`↦`,`\\mapsto`,!0),F(H,W,J,`⟼`,`\\longmapsto`,!0),F(H,W,J,`↗`,`\\nearrow`,!0),F(H,W,J,`↩`,`\\hookleftarrow`,!0),F(H,W,J,`↪`,`\\hookrightarrow`,!0),F(H,W,J,`↘`,`\\searrow`,!0),F(H,W,J,`↼`,`\\leftharpoonup`,!0),F(H,W,J,`⇀`,`\\rightharpoonup`,!0),F(H,W,J,`↙`,`\\swarrow`,!0),F(H,W,J,`↽`,`\\leftharpoondown`,!0),F(H,W,J,`⇁`,`\\rightharpoondown`,!0),F(H,W,J,`↖`,`\\nwarrow`,!0),F(H,W,J,`⇌`,`\\rightleftharpoons`,!0),F(H,G,J,`≮`,`\\nless`,!0),F(H,G,J,``,`\\@nleqslant`),F(H,G,J,``,`\\@nleqq`),F(H,G,J,`⪇`,`\\lneq`,!0),F(H,G,J,`≨`,`\\lneqq`,!0),F(H,G,J,``,`\\@lvertneqq`),F(H,G,J,`⋦`,`\\lnsim`,!0),F(H,G,J,`⪉`,`\\lnapprox`,!0),F(H,G,J,`⊀`,`\\nprec`,!0),F(H,G,J,`⋠`,`\\npreceq`,!0),F(H,G,J,`⋨`,`\\precnsim`,!0),F(H,G,J,`⪹`,`\\precnapprox`,!0),F(H,G,J,`≁`,`\\nsim`,!0),F(H,G,J,``,`\\@nshortmid`),F(H,G,J,`∤`,`\\nmid`,!0),F(H,G,J,`⊬`,`\\nvdash`,!0),F(H,G,J,`⊭`,`\\nvDash`,!0),F(H,G,J,`⋪`,`\\ntriangleleft`),F(H,G,J,`⋬`,`\\ntrianglelefteq`,!0),F(H,G,J,`⊊`,`\\subsetneq`,!0),F(H,G,J,``,`\\@varsubsetneq`),F(H,G,J,`⫋`,`\\subsetneqq`,!0),F(H,G,J,``,`\\@varsubsetneqq`),F(H,G,J,`≯`,`\\ngtr`,!0),F(H,G,J,``,`\\@ngeqslant`),F(H,G,J,``,`\\@ngeqq`),F(H,G,J,`⪈`,`\\gneq`,!0),F(H,G,J,`≩`,`\\gneqq`,!0),F(H,G,J,``,`\\@gvertneqq`),F(H,G,J,`⋧`,`\\gnsim`,!0),F(H,G,J,`⪊`,`\\gnapprox`,!0),F(H,G,J,`⊁`,`\\nsucc`,!0),F(H,G,J,`⋡`,`\\nsucceq`,!0),F(H,G,J,`⋩`,`\\succnsim`,!0),F(H,G,J,`⪺`,`\\succnapprox`,!0),F(H,G,J,`≆`,`\\ncong`,!0),F(H,G,J,``,`\\@nshortparallel`),F(H,G,J,`∦`,`\\nparallel`,!0),F(H,G,J,`⊯`,`\\nVDash`,!0),F(H,G,J,`⋫`,`\\ntriangleright`),F(H,G,J,`⋭`,`\\ntrianglerighteq`,!0),F(H,G,J,``,`\\@nsupseteqq`),F(H,G,J,`⊋`,`\\supsetneq`,!0),F(H,G,J,``,`\\@varsupsetneq`),F(H,G,J,`⫌`,`\\supsetneqq`,!0),F(H,G,J,``,`\\@varsupsetneqq`),F(H,G,J,`⊮`,`\\nVdash`,!0),F(H,G,J,`⪵`,`\\precneqq`,!0),F(H,G,J,`⪶`,`\\succneqq`,!0),F(H,G,J,``,`\\@nsubseteqq`),F(H,G,K,`⊴`,`\\unlhd`),F(H,G,K,`⊵`,`\\unrhd`),F(H,G,J,`↚`,`\\nleftarrow`,!0),F(H,G,J,`↛`,`\\nrightarrow`,!0),F(H,G,J,`⇍`,`\\nLeftarrow`,!0),F(H,G,J,`⇏`,`\\nRightarrow`,!0),F(H,G,J,`↮`,`\\nleftrightarrow`,!0),F(H,G,J,`⇎`,`\\nLeftrightarrow`,!0),F(H,G,J,`△`,`\\vartriangle`),F(H,G,Y,`ℏ`,`\\hslash`),F(H,G,Y,`▽`,`\\triangledown`),F(H,G,Y,`◊`,`\\lozenge`),F(H,G,Y,`Ⓢ`,`\\circledS`),F(H,G,Y,`®`,`\\circledR`),F(U,G,Y,`®`,`\\circledR`),F(H,G,Y,`∡`,`\\measuredangle`,!0),F(H,G,Y,`∄`,`\\nexists`),F(H,G,Y,`℧`,`\\mho`),F(H,G,Y,`Ⅎ`,`\\Finv`,!0),F(H,G,Y,`⅁`,`\\Game`,!0),F(H,G,Y,`‵`,`\\backprime`),F(H,G,Y,`▲`,`\\blacktriangle`),F(H,G,Y,`▼`,`\\blacktriangledown`),F(H,G,Y,`■`,`\\blacksquare`),F(H,G,Y,`⧫`,`\\blacklozenge`),F(H,G,Y,`★`,`\\bigstar`),F(H,G,Y,`∢`,`\\sphericalangle`,!0),F(H,G,Y,`∁`,`\\complement`,!0),F(H,G,Y,`ð`,`\\eth`,!0),F(U,W,Y,`ð`,`ð`),F(H,G,Y,`╱`,`\\diagup`),F(H,G,Y,`╲`,`\\diagdown`),F(H,G,Y,`□`,`\\square`),F(H,G,Y,`□`,`\\Box`),F(H,G,Y,`◊`,`\\Diamond`),F(H,G,Y,`¥`,`\\yen`,!0),F(U,G,Y,`¥`,`\\yen`,!0),F(H,G,Y,`✓`,`\\checkmark`,!0),F(U,G,Y,`✓`,`\\checkmark`),F(H,G,Y,`ℶ`,`\\beth`,!0),F(H,G,Y,`ℸ`,`\\daleth`,!0),F(H,G,Y,`ℷ`,`\\gimel`,!0),F(H,G,Y,`ϝ`,`\\digamma`,!0),F(H,G,Y,`ϰ`,`\\varkappa`),F(H,G,xh,`┌`,`\\@ulcorner`,!0),F(H,G,vh,`┐`,`\\@urcorner`,!0),F(H,G,xh,`└`,`\\@llcorner`,!0),F(H,G,vh,`┘`,`\\@lrcorner`,!0),F(H,G,J,`≦`,`\\leqq`,!0),F(H,G,J,`⩽`,`\\leqslant`,!0),F(H,G,J,`⪕`,`\\eqslantless`,!0),F(H,G,J,`≲`,`\\lesssim`,!0),F(H,G,J,`⪅`,`\\lessapprox`,!0),F(H,G,J,`≊`,`\\approxeq`,!0),F(H,G,K,`⋖`,`\\lessdot`),F(H,G,J,`⋘`,`\\lll`,!0),F(H,G,J,`≶`,`\\lessgtr`,!0),F(H,G,J,`⋚`,`\\lesseqgtr`,!0),F(H,G,J,`⪋`,`\\lesseqqgtr`,!0),F(H,G,J,`≑`,`\\doteqdot`),F(H,G,J,`≓`,`\\risingdotseq`,!0),F(H,G,J,`≒`,`\\fallingdotseq`,!0),F(H,G,J,`∽`,`\\backsim`,!0),F(H,G,J,`⋍`,`\\backsimeq`,!0),F(H,G,J,`⫅`,`\\subseteqq`,!0),F(H,G,J,`⋐`,`\\Subset`,!0),F(H,G,J,`⊏`,`\\sqsubset`,!0),F(H,G,J,`≼`,`\\preccurlyeq`,!0),F(H,G,J,`⋞`,`\\curlyeqprec`,!0),F(H,G,J,`≾`,`\\precsim`,!0),F(H,G,J,`⪷`,`\\precapprox`,!0),F(H,G,J,`⊲`,`\\vartriangleleft`),F(H,G,J,`⊴`,`\\trianglelefteq`),F(H,G,J,`⊨`,`\\vDash`,!0),F(H,G,J,`⊪`,`\\Vvdash`,!0),F(H,G,J,`⌣`,`\\smallsmile`),F(H,G,J,`⌢`,`\\smallfrown`),F(H,G,J,`≏`,`\\bumpeq`,!0),F(H,G,J,`≎`,`\\Bumpeq`,!0),F(H,G,J,`≧`,`\\geqq`,!0),F(H,G,J,`⩾`,`\\geqslant`,!0),F(H,G,J,`⪖`,`\\eqslantgtr`,!0),F(H,G,J,`≳`,`\\gtrsim`,!0),F(H,G,J,`⪆`,`\\gtrapprox`,!0),F(H,G,K,`⋗`,`\\gtrdot`),F(H,G,J,`⋙`,`\\ggg`,!0),F(H,G,J,`≷`,`\\gtrless`,!0),F(H,G,J,`⋛`,`\\gtreqless`,!0),F(H,G,J,`⪌`,`\\gtreqqless`,!0),F(H,G,J,`≖`,`\\eqcirc`,!0),F(H,G,J,`≗`,`\\circeq`,!0),F(H,G,J,`≜`,`\\triangleq`,!0),F(H,G,J,`∼`,`\\thicksim`),F(H,G,J,`≈`,`\\thickapprox`),F(H,G,J,`⫆`,`\\supseteqq`,!0),F(H,G,J,`⋑`,`\\Supset`,!0),F(H,G,J,`⊐`,`\\sqsupset`,!0),F(H,G,J,`≽`,`\\succcurlyeq`,!0),F(H,G,J,`⋟`,`\\curlyeqsucc`,!0),F(H,G,J,`≿`,`\\succsim`,!0),F(H,G,J,`⪸`,`\\succapprox`,!0),F(H,G,J,`⊳`,`\\vartriangleright`),F(H,G,J,`⊵`,`\\trianglerighteq`),F(H,G,J,`⊩`,`\\Vdash`,!0),F(H,G,J,`∣`,`\\shortmid`),F(H,G,J,`∥`,`\\shortparallel`),F(H,G,J,`≬`,`\\between`,!0),F(H,G,J,`⋔`,`\\pitchfork`,!0),F(H,G,J,`∝`,`\\varpropto`),F(H,G,J,`◀`,`\\blacktriangleleft`),F(H,G,J,`∴`,`\\therefore`,!0),F(H,G,J,`∍`,`\\backepsilon`),F(H,G,J,`▶`,`\\blacktriangleright`),F(H,G,J,`∵`,`\\because`,!0),F(H,G,J,`⋘`,`\\llless`),F(H,G,J,`⋙`,`\\gggtr`),F(H,G,K,`⊲`,`\\lhd`),F(H,G,K,`⊳`,`\\rhd`),F(H,G,J,`≂`,`\\eqsim`,!0),F(H,W,J,`⋈`,`\\Join`),F(H,G,J,`≑`,`\\Doteq`,!0),F(H,G,K,`∔`,`\\dotplus`,!0),F(H,G,K,`∖`,`\\smallsetminus`),F(H,G,K,`⋒`,`\\Cap`,!0),F(H,G,K,`⋓`,`\\Cup`,!0),F(H,G,K,`⩞`,`\\doublebarwedge`,!0),F(H,G,K,`⊟`,`\\boxminus`,!0),F(H,G,K,`⊞`,`\\boxplus`,!0),F(H,G,K,`⋇`,`\\divideontimes`,!0),F(H,G,K,`⋉`,`\\ltimes`,!0),F(H,G,K,`⋊`,`\\rtimes`,!0),F(H,G,K,`⋋`,`\\leftthreetimes`,!0),F(H,G,K,`⋌`,`\\rightthreetimes`,!0),F(H,G,K,`⋏`,`\\curlywedge`,!0),F(H,G,K,`⋎`,`\\curlyvee`,!0),F(H,G,K,`⊝`,`\\circleddash`,!0),F(H,G,K,`⊛`,`\\circledast`,!0),F(H,G,K,`⋅`,`\\centerdot`),F(H,G,K,`⊺`,`\\intercal`,!0),F(H,G,K,`⋒`,`\\doublecap`),F(H,G,K,`⋓`,`\\doublecup`),F(H,G,K,`⊠`,`\\boxtimes`,!0),F(H,G,J,`⇢`,`\\dashrightarrow`,!0),F(H,G,J,`⇠`,`\\dashleftarrow`,!0),F(H,G,J,`⇇`,`\\leftleftarrows`,!0),F(H,G,J,`⇆`,`\\leftrightarrows`,!0),F(H,G,J,`⇚`,`\\Lleftarrow`,!0),F(H,G,J,`↞`,`\\twoheadleftarrow`,!0),F(H,G,J,`↢`,`\\leftarrowtail`,!0),F(H,G,J,`↫`,`\\looparrowleft`,!0),F(H,G,J,`⇋`,`\\leftrightharpoons`,!0),F(H,G,J,`↶`,`\\curvearrowleft`,!0),F(H,G,J,`↺`,`\\circlearrowleft`,!0),F(H,G,J,`↰`,`\\Lsh`,!0),F(H,G,J,`⇈`,`\\upuparrows`,!0),F(H,G,J,`↿`,`\\upharpoonleft`,!0),F(H,G,J,`⇃`,`\\downharpoonleft`,!0),F(H,W,J,`⊶`,`\\origof`,!0),F(H,W,J,`⊷`,`\\imageof`,!0),F(H,G,J,`⊸`,`\\multimap`,!0),F(H,G,J,`↭`,`\\leftrightsquigarrow`,!0),F(H,G,J,`⇉`,`\\rightrightarrows`,!0),F(H,G,J,`⇄`,`\\rightleftarrows`,!0),F(H,G,J,`↠`,`\\twoheadrightarrow`,!0),F(H,G,J,`↣`,`\\rightarrowtail`,!0),F(H,G,J,`↬`,`\\looparrowright`,!0),F(H,G,J,`↷`,`\\curvearrowright`,!0),F(H,G,J,`↻`,`\\circlearrowright`,!0),F(H,G,J,`↱`,`\\Rsh`,!0),F(H,G,J,`⇊`,`\\downdownarrows`,!0),F(H,G,J,`↾`,`\\upharpoonright`,!0),F(H,G,J,`⇂`,`\\downharpoonright`,!0),F(H,G,J,`⇝`,`\\rightsquigarrow`,!0),F(H,G,J,`⇝`,`\\leadsto`),F(H,G,J,`⇛`,`\\Rrightarrow`,!0),F(H,G,J,`↾`,`\\restriction`),F(H,W,Y,`‘`,"`"),F(H,W,Y,`$`,`\\$`),F(U,W,Y,`$`,`\\$`),F(U,W,Y,`$`,`\\textdollar`),F(H,W,Y,`%`,`\\%`),F(U,W,Y,`%`,`\\%`),F(H,W,Y,`_`,`\\_`),F(U,W,Y,`_`,`\\_`),F(U,W,Y,`_`,`\\textunderscore`),F(H,W,Y,`∠`,`\\angle`,!0),F(H,W,Y,`∞`,`\\infty`,!0),F(H,W,Y,`′`,`\\prime`),F(H,W,Y,`△`,`\\triangle`),F(H,W,Y,`Γ`,`\\Gamma`,!0),F(H,W,Y,`Δ`,`\\Delta`,!0),F(H,W,Y,`Θ`,`\\Theta`,!0),F(H,W,Y,`Λ`,`\\Lambda`,!0),F(H,W,Y,`Ξ`,`\\Xi`,!0),F(H,W,Y,`Π`,`\\Pi`,!0),F(H,W,Y,`Σ`,`\\Sigma`,!0),F(H,W,Y,`Υ`,`\\Upsilon`,!0),F(H,W,Y,`Φ`,`\\Phi`,!0),F(H,W,Y,`Ψ`,`\\Psi`,!0),F(H,W,Y,`Ω`,`\\Omega`,!0),F(H,W,Y,`A`,`Α`),F(H,W,Y,`B`,`Β`),F(H,W,Y,`E`,`Ε`),F(H,W,Y,`Z`,`Ζ`),F(H,W,Y,`H`,`Η`),F(H,W,Y,`I`,`Ι`),F(H,W,Y,`K`,`Κ`),F(H,W,Y,`M`,`Μ`),F(H,W,Y,`N`,`Ν`),F(H,W,Y,`O`,`Ο`),F(H,W,Y,`P`,`Ρ`),F(H,W,Y,`T`,`Τ`),F(H,W,Y,`X`,`Χ`),F(H,W,Y,`¬`,`\\neg`,!0),F(H,W,Y,`¬`,`\\lnot`),F(H,W,Y,`⊤`,`\\top`),F(H,W,Y,`⊥`,`\\bot`),F(H,W,Y,`∅`,`\\emptyset`),F(H,G,Y,`∅`,`\\varnothing`),F(H,W,q,`α`,`\\alpha`,!0),F(H,W,q,`β`,`\\beta`,!0),F(H,W,q,`γ`,`\\gamma`,!0),F(H,W,q,`δ`,`\\delta`,!0),F(H,W,q,`ϵ`,`\\epsilon`,!0),F(H,W,q,`ζ`,`\\zeta`,!0),F(H,W,q,`η`,`\\eta`,!0),F(H,W,q,`θ`,`\\theta`,!0),F(H,W,q,`ι`,`\\iota`,!0),F(H,W,q,`κ`,`\\kappa`,!0),F(H,W,q,`λ`,`\\lambda`,!0),F(H,W,q,`μ`,`\\mu`,!0),F(H,W,q,`ν`,`\\nu`,!0),F(H,W,q,`ξ`,`\\xi`,!0),F(H,W,q,`ο`,`\\omicron`,!0),F(H,W,q,`π`,`\\pi`,!0),F(H,W,q,`ρ`,`\\rho`,!0),F(H,W,q,`σ`,`\\sigma`,!0),F(H,W,q,`τ`,`\\tau`,!0),F(H,W,q,`υ`,`\\upsilon`,!0),F(H,W,q,`ϕ`,`\\phi`,!0),F(H,W,q,`χ`,`\\chi`,!0),F(H,W,q,`ψ`,`\\psi`,!0),F(H,W,q,`ω`,`\\omega`,!0),F(H,W,q,`ε`,`\\varepsilon`,!0),F(H,W,q,`ϑ`,`\\vartheta`,!0),F(H,W,q,`ϖ`,`\\varpi`,!0),F(H,W,q,`ϱ`,`\\varrho`,!0),F(H,W,q,`ς`,`\\varsigma`,!0),F(H,W,q,`φ`,`\\varphi`,!0),F(H,W,K,`∗`,`*`,!0),F(H,W,K,`+`,`+`),F(H,W,K,`−`,`-`,!0),F(H,W,K,`⋅`,`\\cdot`,!0),F(H,W,K,`∘`,`\\circ`,!0),F(H,W,K,`÷`,`\\div`,!0),F(H,W,K,`±`,`\\pm`,!0),F(H,W,K,`×`,`\\times`,!0),F(H,W,K,`∩`,`\\cap`,!0),F(H,W,K,`∪`,`\\cup`,!0),F(H,W,K,`∖`,`\\setminus`,!0),F(H,W,K,`∧`,`\\land`),F(H,W,K,`∨`,`\\lor`),F(H,W,K,`∧`,`\\wedge`,!0),F(H,W,K,`∨`,`\\vee`,!0),F(H,W,Y,`√`,`\\surd`),F(H,W,xh,`⟨`,`\\langle`,!0),F(H,W,xh,`∣`,`\\lvert`),F(H,W,xh,`∥`,`\\lVert`),F(H,W,vh,`?`,`?`),F(H,W,vh,`!`,`!`),F(H,W,vh,`⟩`,`\\rangle`,!0),F(H,W,vh,`∣`,`\\rvert`),F(H,W,vh,`∥`,`\\rVert`),F(H,W,J,`=`,`=`),F(H,W,J,`:`,`:`),F(H,W,J,`≈`,`\\approx`,!0),F(H,W,J,`≅`,`\\cong`,!0),F(H,W,J,`≥`,`\\ge`),F(H,W,J,`≥`,`\\geq`,!0),F(H,W,J,`←`,`\\gets`),F(H,W,J,`>`,`\\gt`,!0),F(H,W,J,`∈`,`\\in`,!0),F(H,W,J,``,`\\@not`),F(H,W,J,`⊂`,`\\subset`,!0),F(H,W,J,`⊃`,`\\supset`,!0),F(H,W,J,`⊆`,`\\subseteq`,!0),F(H,W,J,`⊇`,`\\supseteq`,!0),F(H,G,J,`⊈`,`\\nsubseteq`,!0),F(H,G,J,`⊉`,`\\nsupseteq`,!0),F(H,W,J,`⊨`,`\\models`),F(H,W,J,`←`,`\\leftarrow`,!0),F(H,W,J,`≤`,`\\le`),F(H,W,J,`≤`,`\\leq`,!0),F(H,W,J,`<`,`\\lt`,!0),F(H,W,J,`→`,`\\rightarrow`,!0),F(H,W,J,`→`,`\\to`),F(H,G,J,`≱`,`\\ngeq`,!0),F(H,G,J,`≰`,`\\nleq`,!0),F(H,W,Ch,`\xA0`,`\\ `),F(H,W,Ch,`\xA0`,`\\space`),F(H,W,Ch,`\xA0`,`\\nobreakspace`),F(U,W,Ch,`\xA0`,`\\ `),F(U,W,Ch,`\xA0`,` `),F(U,W,Ch,`\xA0`,`\\space`),F(U,W,Ch,`\xA0`,`\\nobreakspace`),F(H,W,Ch,``,`\\nobreak`),F(H,W,Ch,``,`\\allowbreak`),F(H,W,Sh,`,`,`,`),F(H,W,Sh,`;`,`;`),F(H,G,K,`⊼`,`\\barwedge`,!0),F(H,G,K,`⊻`,`\\veebar`,!0),F(H,W,K,`⊙`,`\\odot`,!0),F(H,W,K,`⊕`,`\\oplus`,!0),F(H,W,K,`⊗`,`\\otimes`,!0),F(H,W,Y,`∂`,`\\partial`,!0),F(H,W,K,`⊘`,`\\oslash`,!0),F(H,G,K,`⊚`,`\\circledcirc`,!0),F(H,G,K,`⊡`,`\\boxdot`,!0),F(H,W,K,`△`,`\\bigtriangleup`),F(H,W,K,`▽`,`\\bigtriangledown`),F(H,W,K,`†`,`\\dagger`),F(H,W,K,`⋄`,`\\diamond`),F(H,W,K,`⋆`,`\\star`),F(H,W,K,`◃`,`\\triangleleft`),F(H,W,K,`▹`,`\\triangleright`),F(H,W,xh,`{`,`\\{`),F(U,W,Y,`{`,`\\{`),F(U,W,Y,`{`,`\\textbraceleft`),F(H,W,vh,`}`,`\\}`),F(U,W,Y,`}`,`\\}`),F(U,W,Y,`}`,`\\textbraceright`),F(H,W,xh,`{`,`\\lbrace`),F(H,W,vh,`}`,`\\rbrace`),F(H,W,xh,`[`,`\\lbrack`,!0),F(U,W,Y,`[`,`\\lbrack`,!0),F(H,W,vh,`]`,`\\rbrack`,!0),F(U,W,Y,`]`,`\\rbrack`,!0),F(H,W,xh,`(`,`\\lparen`,!0),F(H,W,vh,`)`,`\\rparen`,!0),F(U,W,Y,`<`,`\\textless`,!0),F(U,W,Y,`>`,`\\textgreater`,!0),F(H,W,xh,`⌊`,`\\lfloor`,!0),F(H,W,vh,`⌋`,`\\rfloor`,!0),F(H,W,xh,`⌈`,`\\lceil`,!0),F(H,W,vh,`⌉`,`\\rceil`,!0),F(H,W,Y,`\\`,`\\backslash`),F(H,W,Y,`∣`,`|`),F(H,W,Y,`∣`,`\\vert`),F(U,W,Y,`|`,`\\textbar`,!0),F(H,W,Y,`∥`,`\\|`),F(H,W,Y,`∥`,`\\Vert`),F(U,W,Y,`∥`,`\\textbardbl`),F(U,W,Y,`~`,`\\textasciitilde`),F(U,W,Y,`\\`,`\\textbackslash`),F(U,W,Y,`^`,`\\textasciicircum`),F(H,W,J,`↑`,`\\uparrow`,!0),F(H,W,J,`⇑`,`\\Uparrow`,!0),F(H,W,J,`↓`,`\\downarrow`,!0),F(H,W,J,`⇓`,`\\Downarrow`,!0),F(H,W,J,`↕`,`\\updownarrow`,!0),F(H,W,J,`⇕`,`\\Updownarrow`,!0),F(H,W,bh,`∐`,`\\coprod`),F(H,W,bh,`⋁`,`\\bigvee`),F(H,W,bh,`⋀`,`\\bigwedge`),F(H,W,bh,`⨄`,`\\biguplus`),F(H,W,bh,`⋂`,`\\bigcap`),F(H,W,bh,`⋃`,`\\bigcup`),F(H,W,bh,`∫`,`\\int`),F(H,W,bh,`∫`,`\\intop`),F(H,W,bh,`∬`,`\\iint`),F(H,W,bh,`∭`,`\\iiint`),F(H,W,bh,`∏`,`\\prod`),F(H,W,bh,`∑`,`\\sum`),F(H,W,bh,`⨂`,`\\bigotimes`),F(H,W,bh,`⨁`,`\\bigoplus`),F(H,W,bh,`⨀`,`\\bigodot`),F(H,W,bh,`∮`,`\\oint`),F(H,W,bh,`∯`,`\\oiint`),F(H,W,bh,`∰`,`\\oiiint`),F(H,W,bh,`⨆`,`\\bigsqcup`),F(H,W,bh,`∫`,`\\smallint`),F(U,W,yh,`…`,`\\textellipsis`),F(H,W,yh,`…`,`\\mathellipsis`),F(U,W,yh,`…`,`\\ldots`,!0),F(H,W,yh,`…`,`\\ldots`,!0),F(H,W,yh,`⋯`,`\\@cdots`,!0),F(H,W,yh,`⋱`,`\\ddots`,!0),F(H,W,Y,`⋮`,`\\varvdots`),F(U,W,Y,`⋮`,`\\varvdots`),F(H,W,_h,`ˊ`,`\\acute`),F(H,W,_h,`ˋ`,`\\grave`),F(H,W,_h,`¨`,`\\ddot`),F(H,W,_h,`~`,`\\tilde`),F(H,W,_h,`ˉ`,`\\bar`),F(H,W,_h,`˘`,`\\breve`),F(H,W,_h,`ˇ`,`\\check`),F(H,W,_h,`^`,`\\hat`),F(H,W,_h,`⃗`,`\\vec`),F(H,W,_h,`˙`,`\\dot`),F(H,W,_h,`˚`,`\\mathring`),F(H,W,q,``,`\\@imath`),F(H,W,q,``,`\\@jmath`),F(H,W,Y,`ı`,`ı`),F(H,W,Y,`ȷ`,`ȷ`),F(U,W,Y,`ı`,`\\i`,!0),F(U,W,Y,`ȷ`,`\\j`,!0),F(U,W,Y,`ß`,`\\ss`,!0),F(U,W,Y,`æ`,`\\ae`,!0),F(U,W,Y,`œ`,`\\oe`,!0),F(U,W,Y,`ø`,`\\o`,!0),F(U,W,Y,`Æ`,`\\AE`,!0),F(U,W,Y,`Œ`,`\\OE`,!0),F(U,W,Y,`Ø`,`\\O`,!0),F(U,W,_h,`ˊ`,`\\'`),F(U,W,_h,`ˋ`,"\\`"),F(U,W,_h,`ˆ`,`\\^`),F(U,W,_h,`˜`,`\\~`),F(U,W,_h,`ˉ`,`\\=`),F(U,W,_h,`˘`,`\\u`),F(U,W,_h,`˙`,`\\.`),F(U,W,_h,`¸`,`\\c`),F(U,W,_h,`˚`,`\\r`),F(U,W,_h,`ˇ`,`\\v`),F(U,W,_h,`¨`,`\\"`),F(U,W,_h,`˝`,`\\H`),F(U,W,_h,`◯`,`\\textcircled`),wh={"--":!0,"---":!0,"``":!0,"''":!0},F(U,W,Y,`–`,`--`,!0),F(U,W,Y,`–`,`\\textendash`),F(U,W,Y,`—`,`---`,!0),F(U,W,Y,`—`,`\\textemdash`),F(U,W,Y,`‘`,"`",!0),F(U,W,Y,`‘`,`\\textquoteleft`),F(U,W,Y,`’`,`'`,!0),F(U,W,Y,`’`,`\\textquoteright`),F(U,W,Y,`“`,"``",!0),F(U,W,Y,`“`,`\\textquotedblleft`),F(U,W,Y,`”`,`''`,!0),F(U,W,Y,`”`,`\\textquotedblright`),F(H,W,Y,`°`,`\\degree`,!0),F(U,W,Y,`°`,`\\degree`),F(U,W,Y,`°`,`\\textdegree`,!0),F(H,W,Y,`£`,`\\pounds`),F(H,W,Y,`£`,`\\mathsterling`,!0),F(U,W,Y,`£`,`\\pounds`),F(U,W,Y,`£`,`\\textsterling`,!0),F(H,G,Y,`✠`,`\\maltese`),F(U,G,Y,`✠`,`\\maltese`),Th=`0123456789/@."`,Eh=0;Eh<Th.length;Eh++)Dh=Th.charAt(Eh),F(H,W,Y,Dh,Dh);for(Oh=`0123456789!@*()-=+";:?/.,`,kh=0;kh<Oh.length;kh++)Ah=Oh.charAt(kh),F(U,W,Y,Ah,Ah);for(jh=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,Mh=0;Mh<jh.length;Mh++)Nh=jh.charAt(Mh),F(H,W,q,Nh,Nh),F(U,W,Y,Nh,Nh);for(F(H,G,Y,`C`,`ℂ`),F(U,G,Y,`C`,`ℂ`),F(H,G,Y,`H`,`ℍ`),F(U,G,Y,`H`,`ℍ`),F(H,G,Y,`N`,`ℕ`),F(U,G,Y,`N`,`ℕ`),F(H,G,Y,`P`,`ℙ`),F(U,G,Y,`P`,`ℙ`),F(H,G,Y,`Q`,`ℚ`),F(U,G,Y,`Q`,`ℚ`),F(H,G,Y,`R`,`ℝ`),F(U,G,Y,`R`,`ℝ`),F(H,G,Y,`Z`,`ℤ`),F(U,G,Y,`Z`,`ℤ`),F(H,W,q,`h`,`ℎ`),F(U,W,q,`h`,`ℎ`),Ph=0;Ph<jh.length;Ph++)Fh=jh.charAt(Ph),X=String.fromCharCode(55349,56320+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56372+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56424+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56580+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56684+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56736+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56788+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56840+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56944+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),Ph<26&&(X=String.fromCharCode(55349,56632+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X),X=String.fromCharCode(55349,56476+Ph),F(H,W,q,Fh,X),F(U,W,Y,Fh,X));for(X=`𝕜`,F(H,W,q,`k`,X),F(U,W,Y,`k`,X),Ih=0;Ih<10;Ih++)Lh=Ih.toString(),X=String.fromCharCode(55349,57294+Ih),F(H,W,q,Lh,X),F(U,W,Y,Lh,X),X=String.fromCharCode(55349,57314+Ih),F(H,W,q,Lh,X),F(U,W,Y,Lh,X),X=String.fromCharCode(55349,57324+Ih),F(H,W,q,Lh,X),F(U,W,Y,Lh,X),X=String.fromCharCode(55349,57334+Ih),F(H,W,q,Lh,X),F(U,W,Y,Lh,X);for(Rh=`ÐÞþ`,zh=0;zh<Rh.length;zh++)Bh=Rh.charAt(zh),F(H,W,q,Bh,Bh),F(U,W,Y,Bh,Bh);Vh={mathClass:`mathbf`,textClass:`textbf`,font:`Main-Bold`},Hh={mathClass:`mathnormal`,textClass:`textit`,font:`Math-Italic`},Uh={mathClass:`boldsymbol`,textClass:`boldsymbol`,font:`Main-BoldItalic`},Wh={mathClass:`mathscr`,textClass:`textscr`,font:`Script-Regular`},Gh={mathClass:``,textClass:``,font:``},Kh={mathClass:`mathfrak`,textClass:`textfrak`,font:`Fraktur-Regular`},qh={mathClass:`mathbb`,textClass:`textbb`,font:`AMS-Regular`},Jh={mathClass:`mathboldfrak`,textClass:`textboldfrak`,font:`Fraktur-Regular`},Yh={mathClass:`mathsf`,textClass:`textsf`,font:`SansSerif-Regular`},Xh={mathClass:`mathboldsf`,textClass:`textboldsf`,font:`SansSerif-Bold`},Zh={mathClass:`mathitsf`,textClass:`textitsf`,font:`SansSerif-Italic`},Qh={mathClass:`mathtt`,textClass:`texttt`,font:`Typewriter-Regular`},$h=[Vh,Vh,Hh,Hh,Uh,Uh,Wh,Gh,Gh,Gh,Kh,Kh,qh,qh,Jh,Jh,Yh,Yh,Xh,Xh,Zh,Zh,Gh,Gh,Qh,Qh],eg=[Vh,Gh,Yh,Xh,Qh],tg=e=>{var t=e.charCodeAt(0),n=e.charCodeAt(1),r=(t-55296)*1024+(n-56320)+65536;if(119808<=r&&r<120484)return $h[Math.floor((r-119808)/26)];if(120782<=r&&r<=120831)return eg[Math.floor((r-120782)/10)];if(r===120485||r===120486)return $h[0];if(120486<r&&r<120782)return Gh;throw new z(`Unsupported character: `+e)},ng=function(e,t,n){if(gh[n][e]){var r=gh[n][e].replace;r&&(e=r)}return{value:e,metrics:Lp(e,t,n)}},rg=function(e,t,n,r,i){var a=ng(e,t,n),o=a.metrics;e=a.value;var s;if(o){var c=o.italic;(n===`text`||r&&r.font===`mathit`)&&(c=0),s=new sh(e,o.height,o.depth,c,o.skew,o.width,i)}else zp({strict:r.strict,errorCode:`symbolNotInFont`,errorMsg:`No character metrics for '`+e+`' in style '`+t+`' and mode '`+n+`'`,report:!0}),s=new sh(e,0,0,0,0,0,i);s.maxFontSize=r.sizeMultiplier,r.style.isTight()&&s.classes.push(`mtight`);var l=r.getColor();return l&&(s.style.color=l),s},ig=function(e,t,n,r){return r===void 0&&(r=[]),n.font===`boldsymbol`&&ng(e,`Main-Bold`,t).metrics?rg(e,`Main-Bold`,t,n,r.concat([`mathbf`])):e===`\\`||gh[t][e].font===`main`?rg(e,`Main-Regular`,t,n,r):rg(e,`AMS-Regular`,t,n,r.concat([`amsrm`]))},ag=function(e,t,n){return n!==`textord`&&ng(e,`Math-BoldItalic`,t).metrics?{fontName:`Math-BoldItalic`,fontClass:`boldsymbol`}:{fontName:`Main-Bold`,fontClass:`mathbf`}},og=function(e,t){var n=e.type===`mathord`?`mathord`:`textord`,r=e.mode,i=e.text,a=[`mord`],o=t.font,s=t.fontFamily,c=t.fontWeight,l=t.fontShape,u=r===`math`||r===`text`&&!!o,d=u?o:s,f=``,p=``;if(i.charCodeAt(0)===55349){var m=tg(i);f=m.font,p=m[r+`Class`]}if(f)return rg(i,f,r,t,a.concat(p));if(d){var h,g;if(d===`boldsymbol`){var _=ag(i,r,n);h=_.fontName,g=[_.fontClass]}else u?(h=yg[o].fontName,g=[o]):(h=vg(s,c,l),g=[s,c,l]);if(ng(i,h,r).metrics)return rg(i,h,r,t,a.concat(g));if(Object.prototype.hasOwnProperty.call(wh,i)&&h.slice(0,10)===`Typewriter`){for(var v=[],y=0;y<i.length;y++)v.push(rg(i[y],h,r,t,a.concat(g)));return pg(v)}}if(n===`mathord`)return rg(i,`Math-Italic`,r,t,a.concat([`mathnormal`]));if(n===`textord`){var b=gh[r][i]&&gh[r][i].font;if(b===`ams`)return rg(i,vg(`amsrm`,c,l),r,t,a.concat(`amsrm`,c,l));if(b===`main`||!b)return rg(i,vg(`textrm`,c,l),r,t,a.concat(c,l));var x=vg(b,c,l);return rg(i,x,r,t,a.concat(x,c,l))}throw Error(`unexpected type: `+n+` in makeOrd`)},sg=(e,t)=>{if(Zm(e.classes)!==Zm(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize||e.italic!==0&&e.hasClass(`mathnormal`))return!1;if(e.classes.length===1){var n=e.classes[0];if(n===`mbin`||n===`mord`)return!1}for(var r of Object.keys(e.style))if(e.style[r]!==t.style[r])return!1;for(var i of Object.keys(t.style))if(e.style[i]!==t.style[i])return!1;return!0},cg=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],r=e[t+1];n instanceof sh&&r instanceof sh&&sg(n,r)&&(n.text+=r.text,n.height=Math.max(n.height,r.height),n.depth=Math.max(n.depth,r.depth),n.italic=r.italic,e.splice(t+1,1),t--)}return e},lg=function(e){for(var t=0,n=0,r=0,i=0;i<e.children.length;i++){var a=e.children[i];a.height>t&&(t=a.height),a.depth>n&&(n=a.depth),a.maxFontSize>r&&(r=a.maxFontSize)}e.height=t,e.depth=n,e.maxFontSize=r},Z=function(e,t,n,r){var i=new rh(e,t,n,r);return lg(i),i},ug=(e,t,n,r)=>new rh(e,t,n,r),dg=function(e,t,n){var r=Z([e],[],t);return r.height=Math.max(n||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),r.style.borderBottomWidth=V(r.height),r.maxFontSize=1,r},fg=function(e,t,n,r){var i=new ih(e,t,n,r);return lg(i),i},pg=function(e){var t=new Km(e);return lg(t),t},mg=function(e,t){return e instanceof Km?Z([],[e],t):e},hg=function(e){if(e.positionType===`individualShift`){for(var t=e.children,n=[t[0]],r=-t[0].shift-t[0].elem.depth,i=r,a=1;a<t.length;a++){var o=-t[a].shift-i-t[a].elem.depth,s=o-(t[a-1].elem.height+t[a-1].elem.depth);i+=o,n.push({type:`kern`,size:s}),n.push(t[a])}return{children:n,depth:r}}var c;if(e.positionType===`top`){for(var l=e.positionData,u=0;u<e.children.length;u++){var d=e.children[u];l-=d.type===`kern`?d.size:d.elem.height+d.elem.depth}c=l}else if(e.positionType===`bottom`)c=-e.positionData;else{var f=e.children[0];if(f.type!==`elem`)throw Error(`First child must have type "elem".`);if(e.positionType===`shift`)c=-f.elem.depth-e.positionData;else if(e.positionType===`firstBaseline`)c=-f.elem.depth;else throw Error(`Invalid positionType `+e.positionType+`.`)}return{children:e.children,depth:c}},gg=function(e,t){for(var n=hg(e),r=n.children,i=n.depth,a=0,o=0;o<r.length;o++){var s=r[o];if(s.type===`elem`){var c=s.elem;a=Math.max(a,c.maxFontSize,c.height)}}a+=2;var l=Z([`pstrut`],[]);l.style.height=V(a);for(var u=[],d=i,f=i,p=i,m=0;m<r.length;m++){var h=r[m];if(h.type===`kern`)p+=h.size;else{var g=h.elem,_=h.wrapperClasses||[],v=h.wrapperStyle||{},y=Z(_,[l,g],void 0,v);y.style.top=V(-a-p-g.depth),h.marginLeft&&(y.style.marginLeft=h.marginLeft),h.marginRight&&(y.style.marginRight=h.marginRight),u.push(y),p+=g.height+g.depth}d=Math.min(d,p),f=Math.max(f,p)}var b=Z([`vlist`],u);b.style.height=V(f);var x;if(d<0){var S=Z([`vlist`],[Z([],[])]);S.style.height=V(-d),x=[Z([`vlist-r`],[b,Z([`vlist-s`],[new sh(`​`)])]),Z([`vlist-r`],[S])]}else x=[Z([`vlist-r`],[b])];var C=Z([`vlist-t`],x);return x.length===2&&C.classes.push(`vlist-t2`),C.height=f,C.depth=-d,C},_g=(e,t)=>{var n=Z([`mspace`],[],t),r=Xm(e,t);return n.style.marginRight=V(r),n},vg=(e,t,n)=>{var r,i;switch(e){case`amsrm`:r=`AMS`;break;case`textrm`:r=`Main`;break;case`textsf`:r=`SansSerif`;break;case`texttt`:r=`Typewriter`;break;default:r=e}return i=t===`textbf`&&n===`textit`?`BoldItalic`:t===`textbf`?`Bold`:n===`textit`?`Italic`:`Regular`,r+`-`+i},yg={mathbf:{variant:`bold`,fontName:`Main-Bold`},mathrm:{variant:`normal`,fontName:`Main-Regular`},textit:{variant:`italic`,fontName:`Main-Italic`},mathit:{variant:`italic`,fontName:`Main-Italic`},mathnormal:{variant:`italic`,fontName:`Math-Italic`},mathsfit:{variant:`sans-serif-italic`,fontName:`SansSerif-Italic`},mathbb:{variant:`double-struck`,fontName:`AMS-Regular`},mathcal:{variant:`script`,fontName:`Caligraphic-Regular`},mathfrak:{variant:`fraktur`,fontName:`Fraktur-Regular`},mathscr:{variant:`script`,fontName:`Script-Regular`},mathsf:{variant:`sans-serif`,fontName:`SansSerif-Regular`},mathtt:{variant:`monospace`,fontName:`Typewriter-Regular`}},bg={vec:[`vec`,.471,.714],oiintSize1:[`oiintSize1`,.957,.499],oiintSize2:[`oiintSize2`,1.472,.659],oiiintSize1:[`oiiintSize1`,1.304,.499],oiiintSize2:[`oiiintSize2`,1.98,.659]},xg=function(e,t){var n=bg[e],r=n[0],i=n[1],a=n[2],o=new lh(r),s=ug([`katex-overlay`],[new ch([o],{width:V(i),height:V(a),style:`width:`+V(i),viewBox:`0 0 `+1e3*i+` `+1e3*a,preserveAspectRatio:`xMinYMin`})],t);return s.height=a,s.style.height=V(a),s.style.width=V(i),s},Sg={number:3,unit:`mu`},Cg={number:4,unit:`mu`},wg={number:5,unit:`mu`},Tg={mord:{mop:Sg,mbin:Cg,mrel:wg,minner:Sg},mop:{mord:Sg,mop:Sg,mrel:wg,minner:Sg},mbin:{mord:Cg,mop:Cg,mopen:Cg,minner:Cg},mrel:{mord:wg,mop:wg,mopen:wg,minner:wg},mopen:{},mclose:{mop:Sg,mbin:Cg,mrel:wg,minner:Sg},mpunct:{mord:Sg,mop:Sg,mrel:wg,mopen:Sg,mclose:Sg,mpunct:Sg,minner:Sg},minner:{mord:Sg,mop:Sg,mbin:Cg,mrel:wg,mopen:Sg,mpunct:Sg,minner:Sg}},Eg={mord:{mop:Sg},mop:{mord:Sg,mop:Sg},mbin:{},mrel:{},mopen:{},mclose:{mop:Sg},mpunct:{},minner:{mop:Sg}},Dg={},Og={},kg={},Ag=function(e){return e.type===`ordgroup`&&e.body.length===1?e.body[0]:e},jg=function(e){return e.type===`ordgroup`?e.body:[e]},Mg=new Set([`leftmost`,`mbin`,`mopen`,`mrel`,`mop`,`mpunct`]),Ng=new Set([`rightmost`,`mrel`,`mclose`,`mpunct`]),Pg={display:B.DISPLAY,text:B.TEXT,script:B.SCRIPT,scriptscript:B.SCRIPTSCRIPT},Fg={mord:`mord`,mop:`mop`,mbin:`mbin`,mrel:`mrel`,mopen:`mopen`,mclose:`mclose`,mpunct:`mpunct`,minner:`minner`},Ig=function(e,t,n,r){r===void 0&&(r=[null,null]);for(var i=[],a=0;a<e.length;a++){var o=Q(e[a],t);if(o instanceof Km){var s=o.children;i.push(...s)}else i.push(o)}if(cg(i),!n)return i;var c=t;if(e.length===1){var l=e[0];l.type===`sizing`?c=t.havingSize(l.size):l.type===`styling`&&(c=t.havingStyle(Pg[l.style]))}var u=Z([r[0]||`leftmost`],[],t),d=Z([r[1]||`rightmost`],[],t),f=n===`root`;return Lg(i,(e,t)=>{var n=t.classes[0],r=e.classes[0];n===`mbin`&&Ng.has(r)?t.classes[0]=`mord`:r===`mbin`&&Mg.has(n)&&(e.classes[0]=`mord`)},{node:u},d,f),Lg(i,(e,t)=>{var n=Bg(t),r=Bg(e),i=n&&r?e.hasClass(`mtight`)?Eg[n]?.[r]:Tg[n]?.[r]:null;if(i)return _g(i,c)},{node:u},d,f),i},Lg=function(e,t,n,r,i){r&&e.push(r);for(var a=0;a<e.length;a++){var o=e[a],s=Rg(o);if(s)Lg(s.children,t,n,null,i);else{var c=!o.hasClass(`mspace`);if(c){var l=t(o,n.node);l&&(n.insertAfter?n.insertAfter(l):(e.unshift(l),a++))}c?n.node=o:i&&o.hasClass(`katex-newline`)&&(n.node=Z([`leftmost`])),n.insertAfter=(t=>n=>{e.splice(t+1,0,n),a++})(a)}}r&&e.pop()},Rg=function(e){return e instanceof Km||e instanceof ih||e instanceof rh&&e.hasClass(`enclosing`)?e:null},zg=function(e,t){var n=Rg(e);if(n){var r=n.children;if(r.length){if(t===`right`)return zg(r[r.length-1],`right`);if(t===`left`)return zg(r[0],`left`)}}return e},Bg=function(e,t){return e?(t&&(e=zg(e,t)),Fg[e.classes[0]]||null):null},Vg=function(e,t){var n=[`nulldelimiter`].concat(e.baseSizingClasses());return Z(t.concat(n))},Q=function(e,t,n){if(!e)return Z();if(Og[e.type]){var r=Og[e.type](e,t);if(n&&t.size!==n.size){r=Z(t.sizingClasses(n),[r],t);var i=t.sizeMultiplier/n.sizeMultiplier;r.height*=i,r.depth*=i}return r}throw new z(`Got group of unknown type: '`+e.type+`'`)},$=class{constructor(e,t,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=n||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS(`http://www.w3.org/1998/Math/MathML`,this.type);for(var t of Object.entries(this.attributes)){var n=t[0],r=t[1];e.setAttribute(n,r)}this.classes.length>0&&(e.className=Zm(this.classes));for(var i=0;i<this.children.length;i++)if(this.children[i]instanceof Hg&&this.children[i+1]instanceof Hg){for(var a=this.children[i].toText()+this.children[++i].toText();this.children[i+1]instanceof Hg;)a+=this.children[++i].toText();e.appendChild(new Hg(a).toNode())}else e.appendChild(this.children[i].toNode());return e}toMarkup(){var e=`<`+this.type;for(var t of Object.entries(this.attributes)){var n=t[0],r=t[1];e+=` `+n+`="`,e+=dm(r),e+=`"`}this.classes.length>0&&(e+=` class ="`+dm(Zm(this.classes))+`"`),e+=`>`;for(var i=0;i<this.children.length;i++)e+=this.children[i].toMarkup();return e+=`</`+this.type+`>`,e}toText(){return this.children.map(e=>e.toText()).join(``)}},Hg=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return dm(this.toText())}toText(){return this.text}},Ug=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,this.character=e>=.05555&&e<=.05556?` `:e>=.1666&&e<=.1667?` `:e>=.2222&&e<=.2223?` `:e>=.2777&&e<=.2778?`  `:e>=-.05556&&e<=-.05555?` ⁣`:e>=-.1667&&e<=-.1666?` ⁣`:e>=-.2223&&e<=-.2222?` ⁣`:e>=-.2778&&e<=-.2777?` ⁣`:null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS(`http://www.w3.org/1998/Math/MathML`,`mspace`);return e.setAttribute(`width`,V(this.width)),e}toMarkup(){return this.character?`<mtext>`+this.character+`</mtext>`:`<mspace width="`+V(this.width)+`"/>`}toText(){return this.character?this.character:` `}},Wg=new Set([`\\imath`,`\\jmath`]),Gg=function(e,t,n){var r,i;return gh[t][e]&&gh[t][e].replace&&e.charCodeAt(0)!==55349&&(!Object.prototype.hasOwnProperty.call(wh,e)||(n==null||(r=n.fontFamily)==null?void 0:r.slice(4,6))!==`tt`&&(n==null||(i=n.font)==null?void 0:i.slice(4,6))!==`tt`)&&(e=gh[t][e].replace),new Hg(e)},Kg=function(e){return e.length===1?e[0]:new $(`mrow`,e)},qg={mathit:`italic`,boldsymbol:e=>e.type===`textord`?`bold`:`bold-italic`,mathbf:`bold`,mathbb:`double-struck`,mathsfit:`sans-serif-italic`,mathfrak:`fraktur`,mathscr:`script`,mathcal:`script`,mathsf:`sans-serif`,mathtt:`monospace`},Jg=(e,t)=>{if(e.mode===`text`){if(t.fontFamily===`texttt`)return`monospace`;if(t.fontFamily===`textsf`)return t.fontShape===`textit`&&t.fontWeight===`textbf`?`sans-serif-bold-italic`:t.fontShape===`textit`?`sans-serif-italic`:t.fontWeight===`textbf`?`bold-sans-serif`:`sans-serif`;if(t.fontShape===`textit`&&t.fontWeight===`textbf`)return`bold-italic`;if(t.fontShape===`textit`)return`italic`;if(t.fontWeight===`textbf`)return`bold`}var n=t.font;if(!n||n===`mathnormal`)return null;var r=e.mode,i=qg[n];if(i)return typeof i==`function`?i(e):i;var a=e.text;if(Wg.has(a))return null;if(gh[r][a]){var o=gh[r][a].replace;o&&(a=o)}var s=yg[n].fontName;return Lp(a,s,r)?yg[n].variant:null},Yg=function(e,t,n){if(e.length===1){var r=Zg(e[0],t);return n&&r instanceof $&&r.type===`mo`&&(r.setAttribute(`lspace`,`0em`),r.setAttribute(`rspace`,`0em`)),[r]}for(var i=[],a,o=0;o<e.length;o++){var s=Zg(e[o],t);if(s instanceof $&&a instanceof $){if(s.type===`mtext`&&a.type===`mtext`&&s.getAttribute(`mathvariant`)===a.getAttribute(`mathvariant`)||s.type===`mn`&&a.type===`mn`||Hp(s)&&a.type===`mn`){a.children.push(...s.children);continue}if(s.type===`mn`&&Hp(a))s.children=[...a.children,...s.children],i.pop();else if((s.type===`msup`||s.type===`msub`)&&s.children.length>=1&&(a.type===`mn`||Hp(a))){var c=s.children[0];c instanceof $&&c.type===`mn`&&(c.children=[...a.children,...c.children],i.pop())}else if(a.type===`mi`&&a.children.length===1){var l=a.children[0];if(l instanceof Hg&&l.text===`̸`&&(s.type===`mo`||s.type===`mi`||s.type===`mn`)){var u=s.children[0];u instanceof Hg&&u.text.length>0&&(u.text=u.text.slice(0,1)+`̸`+u.text.slice(1),i.pop())}}}i.push(s),a=s}return i},Xg=function(e,t,n){return Kg(Yg(e,t,n))},Zg=function(e,t){if(!e)return new $(`mrow`);if(kg[e.type])return kg[e.type](e,t);throw new z(`Got group of unknown type: '`+e.type+`'`)},Qg=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],$g=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],e_=function(e,t){return t.size<2?e:Qg[e-1][t.size-1]},t_=class e{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.strict=void 0,this.style=t.style,this.color=t.color,this.size=t.size||e.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||``,this.fontFamily=t.fontFamily||``,this.fontWeight=t.fontWeight||``,this.fontShape=t.fontShape||``,this.sizeMultiplier=$g[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this.strict=t.strict,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness,strict:this.strict};return Object.assign(n,t),new e(n)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:e_(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:$g[e-1]})}havingBaseStyle(t){t||=this.style.text();var n=e_(e.BASESIZE,t);return this.size===n&&this.textSize===e.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:``})}withTextFontWeight(e){return this.extend({fontWeight:e,font:``})}withTextFontShape(e){return this.extend({fontShape:e,font:``})}sizingClasses(e){return e.size===this.size?[]:[`katex-sizing`,`reset-size`+e.size,`size`+this.size]}baseSizingClasses(){return this.size===e.BASESIZE?[]:[`katex-sizing`,`reset-size`+this.size,`size`+e.BASESIZE]}fontMetrics(){return this._fontMetrics||=Rp(this.size),this._fontMetrics}getColor(){return this.phantom?`transparent`:this.color}},t_.BASESIZE=6,n_={widehat:`^`,widecheck:`ˇ`,widetilde:`~`,utilde:`~`,overleftarrow:`←`,underleftarrow:`←`,xleftarrow:`←`,overrightarrow:`→`,underrightarrow:`→`,xrightarrow:`→`,underbrace:`⏟`,overbrace:`⏞`,underbracket:`⎵`,overbracket:`⎴`,overgroup:`⏠`,undergroup:`⏡`,overleftrightarrow:`↔`,underleftrightarrow:`↔`,xleftrightarrow:`↔`,Overrightarrow:`⇒`,xRightarrow:`⇒`,overleftharpoon:`↼`,xleftharpoonup:`↼`,overrightharpoon:`⇀`,xrightharpoonup:`⇀`,xLeftarrow:`⇐`,xLeftrightarrow:`⇔`,xhookleftarrow:`↩`,xhookrightarrow:`↪`,xmapsto:`↦`,xrightharpoondown:`⇁`,xleftharpoondown:`↽`,xrightleftharpoons:`⇌`,xleftrightharpoons:`⇋`,xtwoheadleftarrow:`↞`,xtwoheadrightarrow:`↠`,xlongequal:`=`,xtofrom:`⇄`,xrightleftarrows:`⇄`,xrightequilibrium:`⇌`,xleftequilibrium:`⇋`,"\\cdrightarrow":`→`,"\\cdleftarrow":`←`,"\\cdlongequal":`=`},r_=function(e){var t=new $(`mo`,[new Hg(n_[e.replace(/^\\/,``)])]);return t.setAttribute(`stretchy`,`true`),t},i_={overrightarrow:[[`rightarrow`],.888,522,`xMaxYMin`],overleftarrow:[[`leftarrow`],.888,522,`xMinYMin`],underrightarrow:[[`rightarrow`],.888,522,`xMaxYMin`],underleftarrow:[[`leftarrow`],.888,522,`xMinYMin`],xrightarrow:[[`rightarrow`],1.469,522,`xMaxYMin`],"\\cdrightarrow":[[`rightarrow`],3,522,`xMaxYMin`],xleftarrow:[[`leftarrow`],1.469,522,`xMinYMin`],"\\cdleftarrow":[[`leftarrow`],3,522,`xMinYMin`],Overrightarrow:[[`doublerightarrow`],.888,560,`xMaxYMin`],xRightarrow:[[`doublerightarrow`],1.526,560,`xMaxYMin`],xLeftarrow:[[`doubleleftarrow`],1.526,560,`xMinYMin`],overleftharpoon:[[`leftharpoon`],.888,522,`xMinYMin`],xleftharpoonup:[[`leftharpoon`],.888,522,`xMinYMin`],xleftharpoondown:[[`leftharpoondown`],.888,522,`xMinYMin`],overrightharpoon:[[`rightharpoon`],.888,522,`xMaxYMin`],xrightharpoonup:[[`rightharpoon`],.888,522,`xMaxYMin`],xrightharpoondown:[[`rightharpoondown`],.888,522,`xMaxYMin`],xlongequal:[[`longequal`],.888,334,`xMinYMin`],"\\cdlongequal":[[`longequal`],3,334,`xMinYMin`],xtwoheadleftarrow:[[`twoheadleftarrow`],.888,334,`xMinYMin`],xtwoheadrightarrow:[[`twoheadrightarrow`],.888,334,`xMaxYMin`],overleftrightarrow:[[`leftarrow`,`rightarrow`],.888,522],overbrace:[[`leftbrace`,`midbrace`,`rightbrace`],1.6,548],underbrace:[[`leftbraceunder`,`midbraceunder`,`rightbraceunder`],1.6,548],underleftrightarrow:[[`leftarrow`,`rightarrow`],.888,522],xleftrightarrow:[[`leftarrow`,`rightarrow`],1.75,522],xLeftrightarrow:[[`doubleleftarrow`,`doublerightarrow`],1.75,560],xrightleftharpoons:[[`leftharpoondownplus`,`rightharpoonplus`],1.75,716],xleftrightharpoons:[[`leftharpoonplus`,`rightharpoondownplus`],1.75,716],xhookleftarrow:[[`leftarrow`,`righthook`],1.08,522],xhookrightarrow:[[`lefthook`,`rightarrow`],1.08,522],overlinesegment:[[`leftlinesegment`,`rightlinesegment`],.888,522],underlinesegment:[[`leftlinesegment`,`rightlinesegment`],.888,522],overbracket:[[`leftbracketover`,`rightbracketover`],1.6,440],underbracket:[[`leftbracketunder`,`rightbracketunder`],1.6,410],overgroup:[[`leftgroup`,`rightgroup`],.888,342],undergroup:[[`leftgroupunder`,`rightgroupunder`],.888,342],xmapsto:[[`leftmapsto`,`rightarrow`],1.5,522],xtofrom:[[`leftToFrom`,`rightToFrom`],1.75,528],xrightleftarrows:[[`baraboveleftarrow`,`rightarrowabovebar`],1.75,901],xrightequilibrium:[[`baraboveshortleftharpoon`,`rightharpoonaboveshortbar`],1.75,716],xleftequilibrium:[[`shortbaraboveleftharpoon`,`shortrightharpoonabovebar`],1.75,716]},a_=new Set([`widehat`,`widecheck`,`widetilde`,`utilde`]),o_=function(e,t){function n(){var n=4e5,r=e.label.slice(1);if(a_.has(r)&&`base`in e){var i=e.base.type===`ordgroup`?e.base.body.length:1,a,o,s;if(i>5)r===`widehat`||r===`widecheck`?(a=420,n=2364,s=.42,o=r+`4`):(a=312,n=2340,s=.34,o=`tilde4`);else{var c=[1,1,2,2,3,3][i];r===`widehat`||r===`widecheck`?(n=[0,1062,2364,2364,2364][c],a=[0,239,300,360,420][c],s=[0,.24,.3,.3,.36,.42][c],o=r+c):(n=[0,600,1033,2339,2340][c],a=[0,260,286,306,312][c],s=[0,.26,.286,.3,.306,.34][c],o=`tilde`+c)}var l=new lh(o);return{span:ug([],[new ch([l],{width:`100%`,height:V(s),viewBox:`0 0 `+n+` `+a,preserveAspectRatio:`none`})],t),minWidth:0,height:s}}var u=[],d=i_[r];if(!d)throw Error(`No SVG data for "`+r+`".`);var f=d[0],p=d[1],m=d[2],h=m/1e3,g=f.length,_,v;if(g===1){if(d.length!==4)throw Error(`Expected 4-tuple for single-path SVG data "`+r+`".`);_=[`hide-tail`],v=[d[3]]}else if(g===2)_=[`halfarrow-left`,`halfarrow-right`],v=[`xMinYMin`,`xMaxYMin`];else if(g===3)_=[`brace-left`,`brace-center`,`brace-right`],v=[`xMinYMin`,`xMidYMin`,`xMaxYMin`];else throw Error(`Correct katexImagesData or update code here to support
                    `+g+` children.`);for(var y=0;y<g;y++){var b=new lh(f[y]),x=new ch([b],{width:`400em`,height:V(h),viewBox:`0 0 `+n+` `+m,preserveAspectRatio:v[y]+` slice`}),S=ug([_[y]],[x],t);if(g===1)return{span:S,minWidth:p,height:h};S.style.height=V(h),u.push(S)}return{span:Z([`katex-stretchy`],u,t),minWidth:p,height:h}}var r=n(),i=r.span,a=r.minWidth,o=r.height;return i.height=o,i.style.height=V(o),a>0&&(i.style.minWidth=V(a)),i},s_=function(e,t,n,r,i){var a,o=e.height+e.depth+n+r;if(/fbox|color|angl/.test(t)){if(a=Z([`katex-stretchy`,t],[],i),t===`fbox`){var s=i.color&&i.getColor();s&&(a.style.borderColor=s)}}else{var c=[];/^[bx]cancel$/.test(t)&&c.push(new uh({x1:`0`,y1:`0`,x2:`100%`,y2:`100%`,"stroke-width":`0.046em`})),/^x?cancel$/.test(t)&&c.push(new uh({x1:`0`,y1:`100%`,x2:`100%`,y2:`0`,"stroke-width":`0.046em`})),a=ug([],[new ch(c,{width:`100%`,height:V(o)})],i)}return a.height=o,a.style.height=V(o),a},c_=[`bin`,`close`,`inner`,`open`,`punct`,`rel`],l_=[`accent-token`,`mathord`,`op-token`,`spacing`,`textord`],u_=new Set(c_),d_=new Set(l_),f_=e=>{if(e instanceof sh)return e;if(dh(e)&&e.children.length===1)return f_(e.children[0])},p_=(e,t)=>{var n,r,i;e&&e.type===`supsub`?(r=L(e.base,`accent`),n=r.base,e.base=n,i=Ip(Q(e,t)),e.base=r):(r=L(e,`accent`),n=r.base);var a=Q(n,t.havingCrampedStyle()),o=r.isShifty&&mm(n),s=0;o&&(s=f_(a)?.skew??0);var c=r.label===`\\c`,l=c?a.height+a.depth:Math.min(a.height,t.fontMetrics().xHeight),u;if(r.isStretchy)u=o_(r,t),u=gg({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`elem`,elem:u,wrapperClasses:[`svg-align`],wrapperStyle:s>0?{width:`calc(100% - `+V(2*s)+`)`,marginLeft:V(2*s)}:void 0}]});else{var d,f;r.label===`\\vec`?(d=xg(`vec`,t),f=bg.vec[1]):(d=og({type:`textord`,mode:r.mode,text:r.label},t),d=Fp(d),d.italic=0,f=d.width,c&&(l+=d.depth)),u=Z([`accent-body`],[d]);var p=r.label===`\\textcircled`;p&&(u.classes.push(`accent-full`),l=a.height);var m=s;p||(m-=f/2),u.style.left=V(m),r.label===`\\textcircled`&&(u.style.top=`.2em`),u=gg({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`kern`,size:-l},{type:`elem`,elem:u}]})}var h=Z([`mord`,`katex-accent`],[u],t);return i?(i.children[0]=h,i.height=Math.max(h.height,i.height),i.classes[0]=`mord`,i):h},m_=(e,t)=>{var n=e.isStretchy?r_(e.label):new $(`mo`,[Gg(e.label,e.mode)]),r=new $(`mover`,[Zg(e.base,t),n]);return r.setAttribute(`accent`,`true`),r},h_=new RegExp([`\\acute`,`\\grave`,`\\ddot`,`\\tilde`,`\\bar`,`\\breve`,`\\check`,`\\hat`,`\\vec`,`\\dot`,`\\mathring`].map(e=>`\\`+e).join(`|`)),I({type:`accent`,names:[`\\acute`,`\\grave`,`\\ddot`,`\\tilde`,`\\bar`,`\\breve`,`\\check`,`\\hat`,`\\vec`,`\\dot`,`\\mathring`,`\\widecheck`,`\\widehat`,`\\widetilde`,`\\overrightarrow`,`\\overleftarrow`,`\\Overrightarrow`,`\\overleftrightarrow`,`\\overgroup`,`\\overlinesegment`,`\\overleftharpoon`,`\\overrightharpoon`],numArgs:1,handler:(e,t)=>{var n=Ag(t[0]),r=!h_.test(e.funcName),i=!r||e.funcName===`\\widehat`||e.funcName===`\\widetilde`||e.funcName===`\\widecheck`;return{type:`accent`,mode:e.parser.mode,label:e.funcName,isStretchy:r,isShifty:i,base:n}},htmlBuilder:p_,mathmlBuilder:m_}),I({type:`accent`,names:[`\\'`,"\\`",`\\^`,`\\~`,`\\=`,`\\u`,`\\.`,`\\"`,`\\c`,`\\r`,`\\H`,`\\v`,`\\textcircled`],numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:[`primitive`],handler:(e,t)=>{var n=t[0],r=e.parser.mode;return r===`math`&&(zp({strict:e.parser.settings.strict,errorCode:`mathVsTextAccents`,errorMsg:`LaTeX's accent `+e.funcName+` works only in text mode`,report:!0}),r=`text`),{type:`accent`,mode:r,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}}}),I({type:`accentUnder`,names:[`\\underleftarrow`,`\\underrightarrow`,`\\underleftrightarrow`,`\\undergroup`,`\\underlinesegment`,`\\utilde`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`accentUnder`,mode:n.mode,label:r,base:i}},htmlBuilder:(e,t)=>{var n=Q(e.base,t),r=o_(e,t),i=e.label===`\\utilde`?.12:0;return Z([`mord`,`accentunder`],[gg({positionType:`top`,positionData:n.height,children:[{type:`elem`,elem:r,wrapperClasses:[`svg-align`]},{type:`kern`,size:i},{type:`elem`,elem:n}]})],t)},mathmlBuilder:(e,t)=>{var n=r_(e.label),r=new $(`munder`,[Zg(e.base,t),n]);return r.setAttribute(`accentunder`,`true`),r}}),g_=e=>{var t=new $(`mpadded`,e?[e]:[]);return t.setAttribute(`width`,`+0.6em`),t.setAttribute(`lspace`,`0.3em`),t},I({type:`xArrow`,names:[`\\xleftarrow`,`\\xrightarrow`,`\\xLeftarrow`,`\\xRightarrow`,`\\xleftrightarrow`,`\\xLeftrightarrow`,`\\xhookleftarrow`,`\\xhookrightarrow`,`\\xmapsto`,`\\xrightharpoondown`,`\\xrightharpoonup`,`\\xleftharpoondown`,`\\xleftharpoonup`,`\\xrightleftharpoons`,`\\xleftrightharpoons`,`\\xlongequal`,`\\xtwoheadrightarrow`,`\\xtwoheadleftarrow`,`\\xtofrom`,`\\xrightleftarrows`,`\\xrightequilibrium`,`\\xleftequilibrium`,`\\\\cdrightarrow`,`\\\\cdleftarrow`,`\\\\cdlongequal`],numArgs:1,numOptionalArgs:1,handler(e,t,n){var r=e.parser,i=e.funcName;return{type:`xArrow`,mode:r.mode,label:i,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,r=t.havingStyle(n.sup()),i=mg(Q(e.body,r,t),t),a=e.label.slice(0,2)===`\\x`?`x`:`cd`;i.classes.push(a+`-arrow-pad`);var o;e.below&&(r=t.havingStyle(n.sub()),o=mg(Q(e.below,r,t),t),o.classes.push(a+`-arrow-pad`));var s=o_(e,t),c=-t.fontMetrics().axisHeight+.5*s.height,l=-t.fontMetrics().axisHeight-.5*s.height-.111;(i.depth>.25||e.label===`\\xleftequilibrium`)&&(l-=i.depth);var u;if(o){var d=-t.fontMetrics().axisHeight+o.height+.5*s.height+.111;u=gg({positionType:`individualShift`,children:[{type:`elem`,elem:i,shift:l},{type:`elem`,elem:s,shift:c,wrapperClasses:[`svg-align`]},{type:`elem`,elem:o,shift:d}]})}else u=gg({positionType:`individualShift`,children:[{type:`elem`,elem:i,shift:l},{type:`elem`,elem:s,shift:c,wrapperClasses:[`svg-align`]}]});return Z([`mrel`,`x-arrow`],[u],t)},mathmlBuilder(e,t){var n=r_(e.label);n.setAttribute(`minsize`,e.label.charAt(0)===`x`?`1.75em`:`3.0em`);var r;if(e.body){var i=g_(Zg(e.body,t));if(e.below){var a=g_(Zg(e.below,t));r=new $(`munderover`,[n,a,i])}else r=new $(`mover`,[n,i])}else if(e.below){var o=g_(Zg(e.below,t));r=new $(`munder`,[n,o])}else r=g_(),r=new $(`mover`,[n,r]);return r}}),I({type:`mclass`,names:[`\\mathord`,`\\mathbin`,`\\mathrel`,`\\mathopen`,`\\mathclose`,`\\mathpunct`,`\\mathinner`],numArgs:1,primitive:!0,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`mclass`,mode:n.mode,mclass:`m`+r.slice(5),body:jg(i),isCharacterBox:mm(i)}},htmlBuilder:qp,mathmlBuilder:Jp}),__=e=>{var t=e.type===`ordgroup`&&e.body.length?e.body[0]:e;return t.type===`atom`&&(t.family===`bin`||t.family===`rel`)?`m`+t.family:`mord`},I({type:`mclass`,names:[`\\@binrel`],numArgs:2,handler(e,t){return{type:`mclass`,mode:e.parser.mode,mclass:__(t[0]),body:jg(t[1]),isCharacterBox:mm(t[1])}}}),I({type:`mclass`,names:[`\\stackrel`,`\\overset`,`\\underset`],numArgs:2,handler(e,t){var n=e.parser,r=e.funcName,i=t[1],a=t[0],o=r===`\\stackrel`?`mrel`:__(i),s={type:`op`,mode:i.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:r!==`\\stackrel`,body:jg(i)},c=r===`\\underset`?{type:`supsub`,mode:a.mode,base:s,sub:a}:{type:`supsub`,mode:a.mode,base:s,sup:a};return{type:`mclass`,mode:n.mode,mclass:o,body:[c],isCharacterBox:mm(c)}}}),I({type:`pmb`,names:[`\\pmb`],numArgs:1,allowedInText:!0,handler(e,t){return{type:`pmb`,mode:e.parser.mode,mclass:__(t[0]),body:jg(t[0])}},htmlBuilder(e,t){var n=Ig(e.body,t,!0),r=Z([e.mclass],n,t);return r.style.textShadow=`0.02em 0.01em 0.04px`,r},mathmlBuilder(e,t){var n=Yg(e.body,t),r=new $(`mstyle`,n);return r.setAttribute(`style`,`text-shadow: 0.02em 0.01em 0.04px`),r}}),v_={">":`\\\\cdrightarrow`,"<":`\\\\cdleftarrow`,"=":`\\\\cdlongequal`,A:`\\uparrow`,V:`\\downarrow`,"|":`\\Vert`,".":`no arrow`},y_=()=>({type:`styling`,body:[],mode:`math`,style:`display`,resetFont:!0}),b_=e=>e.type===`textord`&&e.text===`@`,x_=(e,t)=>(e.type===`mathord`||e.type===`atom`)&&e.text===t,I({type:`cdlabel`,names:[`\\\\cdleft`,`\\\\cdright`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName;return{type:`cdlabel`,mode:n.mode,side:r.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),r=mg(Q(e.label,n,t),t);return r.classes.push(`cd-label-`+e.side),r.style.bottom=V(.8-r.depth),r.height=0,r.depth=0,r},mathmlBuilder(e,t){var n=new $(`mrow`,[Zg(e.label,t)]);return n=new $(`mpadded`,[n]),n.setAttribute(`width`,`0`),e.side===`left`&&n.setAttribute(`lspace`,`-1width`),n.setAttribute(`voffset`,`0.7em`),n=new $(`mstyle`,[n]),n.setAttribute(`displaystyle`,`false`),n.setAttribute(`scriptlevel`,`1`),n}}),I({type:`cdlabelparent`,names:[`\\\\cdparent`],numArgs:1,handler(e,t){return{type:`cdlabelparent`,mode:e.parser.mode,fragment:t[0]}},htmlBuilder(e,t){var n=mg(Q(e.fragment,t),t);return n.classes.push(`cd-vert-arrow`),n},mathmlBuilder(e,t){return new $(`mrow`,[Zg(e.fragment,t)])}}),I({type:`textord`,names:[`\\@char`],numArgs:1,allowedInText:!0,handler(e,t){var n=e.parser,r=Kp(L(t[0],`ordgroup`),`\\@char has non-numeric argument`),i=parseInt(r),a;if(isNaN(i))throw new z(`\\@char has non-numeric argument `+r);if(i<0||i>1114111)throw new z(`\\@char with invalid code point `+r);return i<=65535?a=String.fromCharCode(i):(i-=65536,a=String.fromCharCode((i>>10)+55296,(i&1023)+56320)),{type:`textord`,mode:n.mode,text:a}}}),S_=(e,t)=>pg(Ig(e.body,t.withColor(e.color),!1)),C_=(e,t)=>{var n=Yg(e.body,t.withColor(e.color)),r=new $(`mstyle`,n);return r.setAttribute(`mathcolor`,e.color),r},I({type:`color`,names:[`\\textcolor`],numArgs:2,allowedInText:!0,argTypes:[`color`,`original`],handler(e,t){var n=e.parser,r=L(t[0],`color-token`).color,i=t[1];return{type:`color`,mode:n.mode,color:r,body:jg(i)}},htmlBuilder:S_,mathmlBuilder:C_}),I({type:`color`,names:[`\\color`],numArgs:1,allowedInText:!0,argTypes:[`color`],handler(e,t){var n=e.parser,r=e.breakOnTokenText,i=L(t[0],`color-token`).color;n.gullet.macros.set(`\\current@color`,i);var a=n.parseExpression(!0,r);return{type:`color`,mode:n.mode,color:i,body:a}}}),I({type:`cr`,names:[`\\\\`],numArgs:0,numOptionalArgs:0,allowedInText:!0,handler(e){var t=e.parser,n=t.gullet.future().text===`[`?t.parseSizeGroup(!0):null,r=!t.settings.displayMode||!zp({strict:t.settings.strict,errorCode:`newLineInDisplayMode`,errorMsg:`In LaTeX, \\\\ or \\newline does nothing in display mode`,report:!1});return{type:`cr`,mode:t.mode,newLine:r,size:n&&L(n,`size`).value}},htmlBuilder(e,t){var n=Z([`mspace`],[],t);return e.newLine&&(n.classes.push(`katex-newline`),e.size&&(n.style.marginTop=V(Xm(e.size,t)))),n},mathmlBuilder(e,t){var n=new $(`mspace`);return e.newLine&&(n.setAttribute(`linebreak`,`newline`),e.size&&n.setAttribute(`height`,V(Xm(e.size,t)))),n}}),w_={"\\global":`\\global`,"\\long":`\\\\globallong`,"\\\\globallong":`\\\\globallong`,"\\def":`\\gdef`,"\\gdef":`\\gdef`,"\\edef":`\\xdef`,"\\xdef":`\\xdef`,"\\let":`\\\\globallet`,"\\futurelet":`\\\\globalfuture`},T_=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new z(`Expected a control sequence`,e);return t},E_=e=>{var t=e.gullet.popToken();return t.text===`=`&&(t=e.gullet.popToken(),t.text===` `&&(t=e.gullet.popToken())),t},D_=(e,t,n,r)=>{var i=e.gullet.macros.get(n.text);i??=(n.noexpand=!0,{tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,i,r)},I({type:`internal`,names:[`\\global`,`\\long`,`\\\\globallong`],numArgs:0,allowedInText:!0,handler(e){var t=e.parser,n=e.funcName;t.consumeSpaces();var r=t.fetch();if(w_[r.text])return(n===`\\global`||n===`\\\\globallong`)&&(r.text=w_[r.text]),L(t.parseFunction(),`internal`);throw new z(`Invalid token after macro prefix`,r)}}),I({type:`internal`,names:[`\\def`,`\\gdef`,`\\edef`,`\\xdef`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=t.gullet.popToken(),i=r.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(i))throw new z(`Expected a control sequence`,r);for(var a=0,o,s=[[]];t.gullet.future().text!==`{`;)if(r=t.gullet.popToken(),r.text===`#`){if(t.gullet.future().text===`{`){o=t.gullet.future(),s[a].push(`{`);break}if(r=t.gullet.popToken(),!/^[1-9]$/.test(r.text))throw new z(`Invalid argument number "`+r.text+`"`);if(parseInt(r.text)!==a+1)throw new z(`Argument number "`+r.text+`" out of order`);a++,s.push([])}else if(r.text===`EOF`)throw new z(`Expected a macro definition`);else s[a].push(r.text);var c=t.gullet.consumeArg().tokens;return o&&c.unshift(o),(n===`\\edef`||n===`\\xdef`)&&(c=t.gullet.expandTokens(c),c.reverse()),t.gullet.macros.set(i,{tokens:c,numArgs:a,delimiters:s},n===w_[n]),{type:`internal`,mode:t.mode}}}),I({type:`internal`,names:[`\\let`,`\\\\globallet`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=T_(t.gullet.popToken());return t.gullet.consumeSpaces(),D_(t,r,E_(t),n===`\\\\globallet`),{type:`internal`,mode:t.mode}}}),I({type:`internal`,names:[`\\futurelet`,`\\\\globalfuture`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=T_(t.gullet.popToken()),i=t.gullet.popToken(),a=t.gullet.popToken();return D_(t,r,a,n===`\\\\globalfuture`),t.gullet.pushToken(a),t.gullet.pushToken(i),{type:`internal`,mode:t.mode}}}),O_=function(e,t,n){var r=Lp(gh.math[e]&&gh.math[e].replace||e,t,n);if(!r)throw Error(`Unsupported symbol `+e+` and font size `+t+`.`);return r},k_=function(e,t,n,r){var i=n.havingBaseStyle(t),a=Z(r.concat(i.sizingClasses(n)),[e],n),o=i.sizeMultiplier/n.sizeMultiplier;return a.height*=o,a.depth*=o,a.maxFontSize=i.sizeMultiplier,a},A_=function(e,t,n){var r=t.havingBaseStyle(n),i=(1-t.sizeMultiplier/r.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push(`delimcenter`),e.style.top=V(i),e.height-=i,e.depth+=i},j_=function(e,t,n,r,i,a){var o=k_(rg(e,`Main-Regular`,i,r),t,r,a);return n&&A_(o,r,t),o},M_=function(e,t,n,r){return rg(e,`Size`+t+`-Regular`,n,r)},N_=function(e,t,n,r,i,a){var o=M_(e,t,i,r),s=k_(Z([`delimsizing`,`size`+t],[o],r),B.TEXT,r,a);return n&&A_(s,r,B.TEXT),s},P_=function(e,t,n,r){return{type:`elem`,elem:Z([`delimsizinginner`,t===`Size1-Regular`?`delim-size1`:`delim-size4`],[Z([],[rg(e,t,n,r)])])}},F_=function(e,t,n){var r=fh[`Size4-Regular`][e.charCodeAt(0)]?fh[`Size4-Regular`][e.charCodeAt(0)][4]:fh[`Size1-Regular`][e.charCodeAt(0)][4],i=new lh(`inner`,Um(e,Math.round(1e3*t))),a=ug([],[new ch([i],{width:V(r),height:V(t),style:`width:`+V(r),viewBox:`0 0 `+1e3*r+` `+Math.round(1e3*t),preserveAspectRatio:`xMinYMin`})],n);return a.height=t,a.style.height=V(t),a.style.width=V(r),{type:`elem`,elem:a}},I_=.008,L_={type:`kern`,size:-1*I_},R_=new Set([`|`,`\\lvert`,`\\rvert`,`\\vert`]),z_=new Set([`\\|`,`\\lVert`,`\\rVert`,`\\Vert`]),B_=function(e,t,n,r,i,a){var o,s,c,l,u=``,d=0;o=c=l=e,s=null;var f=`Size1-Regular`;e===`\\uparrow`?c=l=`⏐`:e===`\\Uparrow`?c=l=`‖`:e===`\\downarrow`?o=c=`⏐`:e===`\\Downarrow`?o=c=`‖`:e===`\\updownarrow`?(o=`\\uparrow`,c=`⏐`,l=`\\downarrow`):e===`\\Updownarrow`?(o=`\\Uparrow`,c=`‖`,l=`\\Downarrow`):R_.has(e)?(c=`∣`,u=`vert`,d=333):z_.has(e)?(c=`∥`,u=`doublevert`,d=556):e===`[`||e===`\\lbrack`?(o=`⎡`,c=`⎢`,l=`⎣`,f=`Size4-Regular`,u=`lbrack`,d=667):e===`]`||e===`\\rbrack`?(o=`⎤`,c=`⎥`,l=`⎦`,f=`Size4-Regular`,u=`rbrack`,d=667):e===`\\lfloor`||e===`⌊`?(c=o=`⎢`,l=`⎣`,f=`Size4-Regular`,u=`lfloor`,d=667):e===`\\lceil`||e===`⌈`?(o=`⎡`,c=l=`⎢`,f=`Size4-Regular`,u=`lceil`,d=667):e===`\\rfloor`||e===`⌋`?(c=o=`⎥`,l=`⎦`,f=`Size4-Regular`,u=`rfloor`,d=667):e===`\\rceil`||e===`⌉`?(o=`⎤`,c=l=`⎥`,f=`Size4-Regular`,u=`rceil`,d=667):e===`(`||e===`\\lparen`?(o=`⎛`,c=`⎜`,l=`⎝`,f=`Size4-Regular`,u=`lparen`,d=875):e===`)`||e===`\\rparen`?(o=`⎞`,c=`⎟`,l=`⎠`,f=`Size4-Regular`,u=`rparen`,d=875):e===`\\{`||e===`\\lbrace`?(o=`⎧`,s=`⎨`,l=`⎩`,c=`⎪`,f=`Size4-Regular`):e===`\\}`||e===`\\rbrace`?(o=`⎫`,s=`⎬`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):e===`\\lgroup`||e===`⟮`?(o=`⎧`,l=`⎩`,c=`⎪`,f=`Size4-Regular`):e===`\\rgroup`||e===`⟯`?(o=`⎫`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):e===`\\lmoustache`||e===`⎰`?(o=`⎧`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):(e===`\\rmoustache`||e===`⎱`)&&(o=`⎫`,l=`⎩`,c=`⎪`,f=`Size4-Regular`);var p=O_(o,f,i),m=p.height+p.depth,h=O_(c,f,i),g=h.height+h.depth,_=O_(l,f,i),v=_.height+_.depth,y=0,b=1;if(s!==null){var x=O_(s,f,i);y=x.height+x.depth,b=2}var S=m+v+y,C=S+Math.max(0,Math.ceil((t-S)/(b*g)))*b*g,w=r.fontMetrics().axisHeight;n&&(w*=r.sizeMultiplier);var T=C/2-w,E=[];if(u.length>0){var D=C-m-v,O=Math.round(C*1e3),k=Gm(u,Math.round(D*1e3)),ee=new lh(u,k),te=V(d/1e3),ne=V(O/1e3),re=ug([],[new ch([ee],{width:te,height:ne,viewBox:`0 0 `+d+` `+O})],r);re.height=O/1e3,re.style.width=te,re.style.height=ne,E.push({type:`elem`,elem:re})}else{if(E.push(P_(l,f,i,r)),E.push(L_),s===null){var A=C-m-v+2*I_;E.push(F_(c,A,r))}else{var ie=(C-m-v-y)/2+2*I_;E.push(F_(c,ie,r)),E.push(L_),E.push(P_(s,f,i,r)),E.push(L_),E.push(F_(c,ie,r))}E.push(L_),E.push(P_(o,f,i,r))}var ae=r.havingBaseStyle(B.TEXT);return k_(Z([`delimsizing`,`mult`],[gg({positionType:`bottom`,positionData:T,children:E})],ae),B.TEXT,r,a)},V_=80,H_=.08,U_=function(e,t,n,r,i){var a=Hm(e,r,n),o=new lh(e,a);return ug([`hide-tail`],[new ch([o],{width:`400em`,height:V(t),viewBox:`0 0 400000 `+n,preserveAspectRatio:`xMinYMin slice`})],i)},W_=function(e,t){var n=t.havingBaseSizing(),r=e1(`\\surd`,e*n.sizeMultiplier,Q_,n),i=n.sizeMultiplier,a=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness),o,s,c,l,u;return r.type===`small`?(l=1e3+1e3*a+V_,e<1?i=1:e<1.4&&(i=.7),s=(1+a+H_)/i,c=(1+a)/i,o=U_(`sqrtMain`,s,l,a,t),o.style.minWidth=`0.853em`,u=.833/i):r.type===`large`?(l=(1e3+V_)*J_[r.size],c=(J_[r.size]+a)/i,s=(J_[r.size]+a+H_)/i,o=U_(`sqrtSize`+r.size,s,l,a,t),o.style.minWidth=`1.02em`,u=1/i):(s=e+a+H_,c=e+a,l=Math.floor(1e3*e+a)+V_,o=U_(`sqrtTall`,s,l,a,t),o.style.minWidth=`0.742em`,u=1.056),o.height=c,o.style.height=V(s),{span:o,advanceWidth:u,ruleWidth:(t.fontMetrics().sqrtRuleThickness+a)*i}},G_=new Set([`(`,`\\lparen`,`)`,`\\rparen`,`[`,`\\lbrack`,`]`,`\\rbrack`,`\\{`,`\\lbrace`,`\\}`,`\\rbrace`,`\\lfloor`,`\\rfloor`,`⌊`,`⌋`,`\\lceil`,`\\rceil`,`⌈`,`⌉`,`\\surd`]),K_=new Set([`\\uparrow`,`\\downarrow`,`\\updownarrow`,`\\Uparrow`,`\\Downarrow`,`\\Updownarrow`,`|`,`\\|`,`\\vert`,`\\Vert`,`\\lvert`,`\\rvert`,`\\lVert`,`\\rVert`,`\\lgroup`,`\\rgroup`,`⟮`,`⟯`,`\\lmoustache`,`\\rmoustache`,`⎰`,`⎱`]),q_=new Set([`<`,`>`,`\\langle`,`\\rangle`,`/`,`\\backslash`,`\\lt`,`\\gt`]),J_=[0,1.2,1.8,2.4,3],Y_=function(e,t,n,r,i){if(e===`<`||e===`\\lt`||e===`⟨`?e=`\\langle`:(e===`>`||e===`\\gt`||e===`⟩`)&&(e=`\\rangle`),G_.has(e)||q_.has(e))return N_(e,t,!1,n,r,i);if(K_.has(e))return B_(e,J_[t],!1,n,r,i);throw new z(`Illegal delimiter: '`+e+`'`)},X_=[{type:`small`,style:B.SCRIPTSCRIPT},{type:`small`,style:B.SCRIPT},{type:`small`,style:B.TEXT},{type:`large`,size:1},{type:`large`,size:2},{type:`large`,size:3},{type:`large`,size:4}],Z_=[{type:`small`,style:B.SCRIPTSCRIPT},{type:`small`,style:B.SCRIPT},{type:`small`,style:B.TEXT},{type:`stack`}],Q_=[{type:`small`,style:B.SCRIPTSCRIPT},{type:`small`,style:B.SCRIPT},{type:`small`,style:B.TEXT},{type:`large`,size:1},{type:`large`,size:2},{type:`large`,size:3},{type:`large`,size:4},{type:`stack`}],$_=function(e){if(e.type===`small`)return`Main-Regular`;if(e.type===`large`)return`Size`+e.size+`-Regular`;if(e.type===`stack`)return`Size4-Regular`;var t=e.type;throw Error(`Add support for delim type '`+t+`' here.`)},e1=function(e,t,n,r){for(var i=Math.min(2,3-r.style.size);i<n.length;i++){var a=n[i];if(a.type===`stack`)break;var o=O_(e,$_(a),`math`),s=o.height+o.depth;if(a.type===`small`){var c=r.havingBaseStyle(a.style);s*=c.sizeMultiplier}if(s>t)return a}return n[n.length-1]},t1=function(e,t,n,r,i,a){e===`<`||e===`\\lt`||e===`⟨`?e=`\\langle`:(e===`>`||e===`\\gt`||e===`⟩`)&&(e=`\\rangle`);var o=q_.has(e)?X_:G_.has(e)?Q_:Z_,s=e1(e,t,o,r);return s.type===`small`?j_(e,s.style,n,r,i,a):s.type===`large`?N_(e,s.size,n,r,i,a):B_(e,t,n,r,i,a)},n1=function(e,t,n,r,i,a){var o=r.fontMetrics().axisHeight*r.sizeMultiplier,s=901,c=5/r.fontMetrics().ptPerEm,l=Math.max(t-o,n+o);return t1(e,Math.max(l/500*s,2*l-c),!0,r,i,a)},r1={"\\bigl":{mclass:`mopen`,size:1},"\\Bigl":{mclass:`mopen`,size:2},"\\biggl":{mclass:`mopen`,size:3},"\\Biggl":{mclass:`mopen`,size:4},"\\bigr":{mclass:`mclose`,size:1},"\\Bigr":{mclass:`mclose`,size:2},"\\biggr":{mclass:`mclose`,size:3},"\\Biggr":{mclass:`mclose`,size:4},"\\bigm":{mclass:`mrel`,size:1},"\\Bigm":{mclass:`mrel`,size:2},"\\biggm":{mclass:`mrel`,size:3},"\\Biggm":{mclass:`mrel`,size:4},"\\big":{mclass:`mord`,size:1},"\\Big":{mclass:`mord`,size:2},"\\bigg":{mclass:`mord`,size:3},"\\Bigg":{mclass:`mord`,size:4}},i1=new Set(`(,\\lparen,),\\rparen,[,\\lbrack,],\\rbrack,\\{,\\lbrace,\\},\\rbrace,\\lfloor,\\rfloor,⌊,⌋,\\lceil,\\rceil,⌈,⌉,<,>,\\langle,⟨,\\rangle,⟩,\\lt,\\gt,\\lvert,\\rvert,\\lVert,\\rVert,\\lgroup,\\rgroup,⟮,⟯,\\lmoustache,\\rmoustache,⎰,⎱,/,\\backslash,|,\\vert,\\|,\\Vert,\\uparrow,\\Uparrow,\\downarrow,\\Downarrow,\\updownarrow,\\Updownarrow,.`.split(`,`)),I({type:`delimsizing`,names:[`\\bigl`,`\\Bigl`,`\\biggl`,`\\Biggl`,`\\bigr`,`\\Bigr`,`\\biggr`,`\\Biggr`,`\\bigm`,`\\Bigm`,`\\biggm`,`\\Biggm`,`\\big`,`\\Big`,`\\bigg`,`\\Bigg`],numArgs:1,argTypes:[`primitive`],handler:(e,t)=>{var n=Qp(Ag(t[0]),e);return{type:`delimsizing`,mode:e.parser.mode,size:r1[e.funcName].size,mclass:r1[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim===`.`?Z([e.mclass]):Y_(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!==`.`&&t.push(Gg(e.delim,e.mode));var n=new $(`mo`,t);e.mclass===`mopen`||e.mclass===`mclose`?n.setAttribute(`fence`,`true`):n.setAttribute(`fence`,`false`),n.setAttribute(`stretchy`,`true`);var r=V(J_[e.size]);return n.setAttribute(`minsize`,r),n.setAttribute(`maxsize`,r),n}}),I({type:`leftright-right`,names:[`\\right`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=e.parser.gullet.macros.get(`\\current@color`);if(n&&typeof n!=`string`)throw new z(`\\current@color set to non-string in \\right`);return{type:`leftright-right`,mode:e.parser.mode,delim:Qp(t[0],e).text,color:n}}}),I({type:`leftright`,names:[`\\left`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=Qp(t[0],e),r=e.parser;++r.leftrightDepth;var i=r.parseExpression(!1);--r.leftrightDepth,r.expect(`\\right`,!1);var a=L(r.parseFunction(),`leftright-right`);return{type:`leftright`,mode:r.mode,body:i,left:n.text,right:a.delim,rightColor:a.color}},htmlBuilder:(e,t)=>{$p(e);for(var n=Ig(e.body,t,!0,[`mopen`,`mclose`]),r=0,i=0,a=!1,o=0;o<n.length;o++)Zp(n[o])?a=!0:(r=Math.max(n[o].height,r),i=Math.max(n[o].depth,i));r*=t.sizeMultiplier,i*=t.sizeMultiplier;var s=e.left===`.`?Vg(t,[`mopen`]):n1(e.left,r,i,t,e.mode,[`mopen`]);if(n.unshift(s),a)for(var c=1;c<n.length;c++){var l=n[c];if(Zp(l)){var u=l.isMiddle;n[c]=n1(u.delim,r,i,u.options,e.mode,[])}}var d;if(e.right===`.`)d=Vg(t,[`mclose`]);else{var f=e.rightColor?t.withColor(e.rightColor):t;d=n1(e.right,r,i,f,e.mode,[`mclose`])}return n.push(d),Z([`minner`],n,t)},mathmlBuilder:(e,t)=>{$p(e);var n=Yg(e.body,t);if(e.left!==`.`){var r=new $(`mo`,[Gg(e.left,e.mode)]);r.setAttribute(`fence`,`true`),n.unshift(r)}if(e.right!==`.`){var i=new $(`mo`,[Gg(e.right,e.mode)]);i.setAttribute(`fence`,`true`),e.rightColor&&i.setAttribute(`mathcolor`,e.rightColor),n.push(i)}return Kg(n)}}),I({type:`middle`,names:[`\\middle`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=Qp(t[0],e);if(!e.parser.leftrightDepth)throw new z(`\\middle without preceding \\left`,n);return{type:`middle`,mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;return e.delim===`.`?n=Vg(t,[]):(n=Y_(e.delim,1,t,e.mode,[]),n.isMiddle={delim:e.delim,options:t}),n},mathmlBuilder:(e,t)=>{var n=e.delim===`\\vert`||e.delim===`|`?Gg(`|`,`text`):Gg(e.delim,e.mode),r=new $(`mo`,[n]);return r.setAttribute(`fence`,`true`),r.setAttribute(`lspace`,`0.05em`),r.setAttribute(`rspace`,`0.05em`),r}}),a1=(e,t)=>{var n=mg(Q(e.body,t),t),r=e.label.slice(1),i=t.sizeMultiplier,a,o,s=mm(e.body);if(r===`sout`)a=Z([`katex-stretchy`,`katex-sout`]),a.height=t.fontMetrics().defaultRuleThickness/i,o=-.5*t.fontMetrics().xHeight;else if(r===`phase`){var c=Xm({number:.6,unit:`pt`},t),l=Xm({number:.35,unit:`ex`},t),u=t.havingBaseSizing();i/=u.sizeMultiplier;var d=n.height+n.depth+c+l;n.style.paddingLeft=V(d/2+c);var f=Math.floor(1e3*d*i),p=Bm(f);a=ug([`hide-tail`],[new ch([new lh(`phase`,p)],{width:`400em`,height:V(f/1e3),viewBox:`0 0 400000 `+f,preserveAspectRatio:`xMinYMin slice`})],t),a.style.height=V(d),o=n.depth+c+l}else{/cancel/.test(r)?s||n.classes.push(`cancel-pad`):r===`angl`?n.classes.push(`anglpad`):n.classes.push(`boxpad`);var m,h,g=0;/box/.test(r)?(g=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),m=t.fontMetrics().fboxsep+(r===`colorbox`?0:g),h=m):r===`angl`?(g=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),m=4*g,h=Math.max(0,.25-n.depth)):(m=s?.2:0,h=m),a=s_(n,r,m,h,t),/fbox|boxed|fcolorbox/.test(r)?(a.style.borderStyle=`solid`,a.style.borderWidth=V(g)):r===`angl`&&g!==.049&&(a.style.borderTopWidth=V(g),a.style.borderRightWidth=V(g)),o=n.depth+h,e.backgroundColor&&(a.style.backgroundColor=e.backgroundColor,e.borderColor&&(a.style.borderColor=e.borderColor))}var _;if(e.backgroundColor)_=gg({positionType:`individualShift`,children:[{type:`elem`,elem:a,shift:o},{type:`elem`,elem:n,shift:0}]});else{var v=/cancel|phase/.test(r)?[`svg-align`]:[];_=gg({positionType:`individualShift`,children:[{type:`elem`,elem:n,shift:0},{type:`elem`,elem:a,shift:o,wrapperClasses:v}]})}return/cancel/.test(r)&&(_.height=n.height,_.depth=n.depth),/cancel/.test(r)&&!s?Z([`mord`,`cancel-lap`],[_],t):Z([`mord`],[_],t)},o1=(e,t)=>{var n,r=new $(e.label.includes(`colorbox`)?`mpadded`:`menclose`,[Zg(e.body,t)]);switch(e.label){case`\\cancel`:r.setAttribute(`notation`,`updiagonalstrike`);break;case`\\bcancel`:r.setAttribute(`notation`,`downdiagonalstrike`);break;case`\\phase`:r.setAttribute(`notation`,`phasorangle`);break;case`\\sout`:r.setAttribute(`notation`,`horizontalstrike`);break;case`\\fbox`:r.setAttribute(`notation`,`box`);break;case`\\angl`:r.setAttribute(`notation`,`actuarial`);break;case`\\fcolorbox`:case`\\colorbox`:if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,r.setAttribute(`width`,`+`+2*n+`pt`),r.setAttribute(`height`,`+`+2*n+`pt`),r.setAttribute(`lspace`,n+`pt`),r.setAttribute(`voffset`,n+`pt`),e.label===`\\fcolorbox`){var i=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);r.setAttribute(`style`,`border: `+V(i)+` solid `+e.borderColor)}break;case`\\xcancel`:r.setAttribute(`notation`,`updiagonalstrike downdiagonalstrike`)}return e.backgroundColor&&r.setAttribute(`mathbackground`,e.backgroundColor),r},I({type:`enclose`,names:[`\\colorbox`],numArgs:2,allowedInText:!0,argTypes:[`color`,`hbox`],handler(e,t,n){var r=e.parser,i=e.funcName,a=L(t[0],`color-token`).color,o=t[1];return{type:`enclose`,mode:r.mode,label:i,backgroundColor:a,body:o}},htmlBuilder:a1,mathmlBuilder:o1}),I({type:`enclose`,names:[`\\fcolorbox`],numArgs:3,allowedInText:!0,argTypes:[`color`,`color`,`hbox`],handler(e,t,n){var r=e.parser,i=e.funcName,a=L(t[0],`color-token`).color,o=L(t[1],`color-token`).color,s=t[2];return{type:`enclose`,mode:r.mode,label:i,backgroundColor:o,borderColor:a,body:s}}}),I({type:`enclose`,names:[`\\fbox`],numArgs:1,argTypes:[`hbox`],allowedInText:!0,handler(e,t){return{type:`enclose`,mode:e.parser.mode,label:`\\fbox`,body:t[0]}}}),I({type:`enclose`,names:[`\\cancel`,`\\bcancel`,`\\xcancel`,`\\phase`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`enclose`,mode:n.mode,label:r,body:i}}}),I({type:`enclose`,names:[`\\sout`],numArgs:1,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName;n.mode===`math`&&zp({strict:n.settings.strict,errorCode:`mathVsSout`,errorMsg:`LaTeX's \\sout works only in text mode`,report:!0});var i=t[0];return{type:`enclose`,mode:n.mode,label:r,body:i}}}),I({type:`enclose`,names:[`\\angl`],numArgs:1,argTypes:[`hbox`],allowedInText:!1,handler(e,t){return{type:`enclose`,mode:e.parser.mode,label:`\\angl`,body:t[0]}}}),s1={},c1={},l1=class e{constructor(e,t,n){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=t,this.end=n}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new e(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}},u1=class e{constructor(e,t){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=t}range(t,n){return new e(n,l1.range(this,t))}},d1=e=>{if(!e.parser.settings.displayMode)throw new z(`{`+e.envName+`} can be used only in display mode.`)},f1=new Set([`gather`,`gather*`]),p1=function(e,t){var n,r,i=e.body.length,a=e.hLinesBeforeRow,o=0,s=Array(i),c=[],l=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),u=1/t.fontMetrics().ptPerEm,d=5*u;e.colSeparationType&&e.colSeparationType===`small`&&(d=.2778*(t.havingStyle(B.SCRIPT).sizeMultiplier/t.sizeMultiplier));var f=e.colSeparationType===`CD`?Xm({number:3,unit:`ex`},t):12*u,p=3*u,m=e.arraystretch*f,h=.7*m,g=.3*m,_=0;function v(e){for(var t=0;t<e.length;++t)t>0&&(_+=.25),c.push({pos:_,isDashed:e[t]})}for(v(a[0]),n=0;n<e.body.length;++n){var y=e.body[n],b=h,x=g;o<y.length&&(o=y.length);var S={cells:Array(y.length),height:0,depth:0,pos:0};for(r=0;r<y.length;++r){var C=Q(y[r],t);x<C.depth&&(x=C.depth),b<C.height&&(b=C.height),S.cells[r]=C}var w=e.rowGaps[n],T=0;w&&(T=Xm(w,t),T>0&&(T+=g,x<T&&(x=T),T=0)),e.addJot&&n<e.body.length-1&&(x+=p),S.height=b,S.depth=x,_+=b,S.pos=_,_+=x+T,s[n]=S,v(a[n+1])}var E=_/2+t.fontMetrics().axisHeight,D=e.cols||[],O=[],k,ee,te=[];if(e.tags&&e.tags.some(e=>e))for(n=0;n<i;++n){var ne=s[n],re=ne.pos-E,A=e.tags[n],ie=void 0;ie=A===!0?Z([`eqn-num`],[],t):A===!1?Z([],[],t):Z([],Ig(A,t,!0),t),ie.depth=ne.depth,ie.height=ne.height,te.push({type:`elem`,elem:ie,shift:re})}for(r=0,ee=0;r<o||ee<D.length;++r,++ee){for(var ae=D[ee],oe=!0;(se=ae)?.type===`separator`;){var se;if(oe||(k=Z([`arraycolsep`],[]),k.style.width=V(t.fontMetrics().doubleRuleSep),O.push(k)),ae.separator===`|`||ae.separator===`:`){var ce=ae.separator===`|`?`solid`:`dashed`,le=Z([`vertical-separator`],[],t);le.style.height=V(_),le.style.borderRightWidth=V(l),le.style.borderRightStyle=ce,le.style.margin=`0 `+V(-l/2);var ue=_-E;ue&&(le.style.verticalAlign=V(-ue)),O.push(le)}else throw new z(`Invalid separator type: `+ae.separator);ee++,ae=D[ee],oe=!1}if(!(r>=o)){var de=void 0;(r>0||e.hskipBeforeAndAfter)&&(de=ae?.pregap??d,de!==0&&(k=Z([`arraycolsep`],[]),k.style.width=V(de),O.push(k)));var fe=[];for(n=0;n<i;++n){var pe=s[n],j=pe.cells[r];if(j){var me=pe.pos-E;j.depth=pe.depth,j.height=pe.height,fe.push({type:`elem`,elem:j,shift:me})}}var he=gg({positionType:`individualShift`,children:fe}),ge=Z([`col-align-`+(ae?.align||`c`)],[he]);O.push(ge),(r<o-1||e.hskipBeforeAndAfter)&&(de=ae?.postgap??d,de!==0&&(k=Z([`arraycolsep`],[]),k.style.width=V(de),O.push(k)))}}var _e=Z([`mtable`],O);if(c.length>0){for(var ve=dg(`katex-hline`,t,l),ye=dg(`katex-hdashline`,t,l),be=[{type:`elem`,elem:_e,shift:0}];c.length>0;){var xe=c.pop(),Se=xe.pos-E;xe.isDashed?be.push({type:`elem`,elem:ye,shift:Se}):be.push({type:`elem`,elem:ve,shift:Se})}_e=gg({positionType:`individualShift`,children:be})}if(te.length===0)return Z([`mord`],[_e],t);var Ce=Z([`katex-tag`],[gg({positionType:`individualShift`,children:te})],t);return pg([_e,Ce])},m1={c:`center `,l:`left `,r:`right `},h1=function(e,t){for(var n=[],r=new $(`mtd`,[],[`mtr-glue`]),i=new $(`mtd`,[],[`mml-eqn-num`]),a=0;a<e.body.length;a++){for(var o=e.body[a],s=[],c=0;c<o.length;c++)s.push(new $(`mtd`,[Zg(o[c],t)]));e.tags&&e.tags[a]&&(s.unshift(r),s.push(r),e.leqno?s.unshift(i):s.push(i)),n.push(new $(`mtr`,s))}var l=new $(`mtable`,n),u=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);l.setAttribute(`rowspacing`,V(u));var d=``,f=``;if(e.cols&&e.cols.length>0){var p=e.cols,m=``,h=!1,g=0,_=p.length;p[0].type===`separator`&&(d+=`top `,g=1),p[p.length-1].type===`separator`&&(d+=`bottom `,--_);for(var v=g;v<_;v++){var y=p[v];y.type===`align`?(f+=m1[y.align],h&&(m+=`none `),h=!0):y.type===`separator`&&(h&&=(m+=y.separator===`|`?`solid `:`dashed `,!1))}l.setAttribute(`columnalign`,f.trim()),/[sd]/.test(m)&&l.setAttribute(`columnlines`,m.trim())}if(e.colSeparationType===`align`){for(var b=e.cols||[],x=``,S=1;S<b.length;S++)x+=S%2?`0em `:`1em `;l.setAttribute(`columnspacing`,x.trim())}else e.colSeparationType===`alignat`||e.colSeparationType===`gather`?l.setAttribute(`columnspacing`,`0em`):e.colSeparationType===`small`?l.setAttribute(`columnspacing`,`0.2778em`):e.colSeparationType===`CD`?l.setAttribute(`columnspacing`,`0.5em`):l.setAttribute(`columnspacing`,`1em`);var C=``,w=e.hLinesBeforeRow;d+=w[0].length>0?`left `:``,d+=w[w.length-1].length>0?`right `:``;for(var T=1;T<w.length-1;T++)C+=w[T].length===0?`none `:w[T][0]?`dashed `:`solid `;return/[sd]/.test(C)&&l.setAttribute(`rowlines`,C.trim()),d!==``&&(l=new $(`menclose`,[l]),l.setAttribute(`notation`,d.trim())),e.arraystretch&&e.arraystretch<1&&(l=new $(`mstyle`,[l]),l.setAttribute(`scriptlevel`,`1`)),l},g1=function(e,t){e.envName.includes(`ed`)||d1(e);var n=[],r=e.envName===`split`,i=rm(e.parser,{cols:n,addJot:!0,autoTag:r?void 0:nm(e.envName),emptySingleRow:!0,colSeparationType:e.envName.includes(`at`)?`alignat`:`align`,maxNumCols:r?2:void 0,leqno:e.parser.settings.leqno},`display`),a=0,o=0,s={type:`ordgroup`,mode:e.mode,body:[]};if(t[0]&&t[0].type===`ordgroup`){var c=`Number of columns should be a positive integer`,l=Kp(t[0],c);if(!/^[0-9]+$/.test(l)||Number(l)<1)throw new z(c,t[0]);a=Number(l),o=a*2}var u=!o;i.body.forEach(function(e){for(var t=1;t<e.length;t+=2)L(L(e[t],`styling`).body[0],`ordgroup`).body.unshift(s);if(u)o<e.length&&(o=e.length);else{var n=e.length/2;if(a<n)throw new z(`Too many math in a row: expected `+a+`, but got `+n,e[0])}});for(var d=0;d<o;++d){var f=`r`,p=0;d%2==1?f=`l`:d>0&&u&&(p=1),n[d]={type:`align`,align:f,pregap:p,postgap:0}}return i.colSeparationType=u?`align`:`alignat`,i},em({type:`array`,names:[`array`,`darray`],props:{numArgs:1},handler(e,t){var n=(Gp(t[0])?[t[0]]:L(t[0],`ordgroup`).body).map(function(e){var t=Wp(e).text;if(`lcr`.includes(t))return{type:`align`,align:t};if(t===`|`)return{type:`separator`,separator:`|`};if(t===`:`)return{type:`separator`,separator:`:`};throw new z(`Unknown column alignment: `+t,e)}),r={cols:n,hskipBeforeAndAfter:!0,maxNumCols:n.length};return rm(e.parser,r,im(e.envName))},htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`matrix`,`pmatrix`,`bmatrix`,`Bmatrix`,`vmatrix`,`Vmatrix`,`matrix*`,`pmatrix*`,`bmatrix*`,`Bmatrix*`,`vmatrix*`,`Vmatrix*`],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:[`(`,`)`],bmatrix:[`[`,`]`],Bmatrix:[`\\{`,`\\}`],vmatrix:[`|`,`|`],Vmatrix:[`\\Vert`,`\\Vert`]}[e.envName.replace(`*`,``)],n=`c`,r={hskipBeforeAndAfter:!1,cols:[{type:`align`,align:n}]};if(e.envName.charAt(e.envName.length-1)===`*`){var i=e.parser;if(i.consumeSpaces(),i.fetch().text===`[`){if(i.consume(),i.consumeSpaces(),n=i.fetch().text,!`lcr`.includes(n))throw new z(`Expected l or c or r`,i.nextToken);i.consume(),i.consumeSpaces(),i.expect(`]`),i.consume(),r.cols=[{type:`align`,align:n}]}}var a=rm(e.parser,r,im(e.envName)),o=Math.max(0,...a.body.map(e=>e.length));return a.cols=Array(o).fill({type:`align`,align:n}),t?{type:`leftright`,mode:e.mode,body:[a],left:t[0],right:t[1],rightColor:void 0}:a},htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`smallmatrix`],props:{numArgs:0},handler(e){var t=rm(e.parser,{arraystretch:.5},`script`);return t.colSeparationType=`small`,t},htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`subarray`],props:{numArgs:1},handler(e,t){var n=(Gp(t[0])?[t[0]]:L(t[0],`ordgroup`).body).map(function(e){var t=Wp(e).text;if(`lc`.includes(t))return{type:`align`,align:t};throw new z(`Unknown column alignment: `+t,e)});if(n.length>1)throw new z(`{subarray} can contain only one column`);var r={cols:n,hskipBeforeAndAfter:!1,arraystretch:.5},i=rm(e.parser,r,`script`);if(i.body.length>0&&i.body[0].length>1)throw new z(`{subarray} can contain only one column`);return i},htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`cases`,`dcases`,`rcases`,`drcases`],props:{numArgs:0},handler(e){var t=rm(e.parser,{arraystretch:1.2,cols:[{type:`align`,align:`l`,pregap:0,postgap:1},{type:`align`,align:`l`,pregap:0,postgap:0}]},im(e.envName));return{type:`leftright`,mode:e.mode,body:[t],left:e.envName.includes(`r`)?`.`:`\\{`,right:e.envName.includes(`r`)?`\\}`:`.`,rightColor:void 0}},htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`align`,`align*`,`aligned`,`split`],props:{numArgs:0},handler:g1,htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`gathered`,`gather`,`gather*`],props:{numArgs:0},handler(e){f1.has(e.envName)&&d1(e);var t={cols:[{type:`align`,align:`c`}],addJot:!0,colSeparationType:`gather`,autoTag:nm(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return rm(e.parser,t,`display`)},htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`alignat`,`alignat*`,`alignedat`],props:{numArgs:1},handler:g1,htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`equation`,`equation*`],props:{numArgs:0},handler(e){d1(e);var t={autoTag:nm(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return rm(e.parser,t,`display`)},htmlBuilder:p1,mathmlBuilder:h1}),em({type:`array`,names:[`CD`],props:{numArgs:0},handler(e){return d1(e),Xp(e.parser)},htmlBuilder:p1,mathmlBuilder:h1}),R(`\\nonumber`,`\\gdef\\@eqnsw{0}`),R(`\\notag`,`\\nonumber`),I({type:`text`,names:[`\\hline`,`\\hdashline`],numArgs:0,allowedInText:!0,allowedInMath:!0,handler(e,t){throw new z(e.funcName+` valid only within array environment`)}}),_1=s1,I({type:`environment`,names:[`\\begin`,`\\end`],numArgs:1,argTypes:[`text`],handler(e,t){var n=e.parser,r=e.funcName,i=t[0];if(i.type!==`ordgroup`)throw new z(`Invalid environment name`,i);var a=Kp(i,`Environment name should contain only text characters and spaces`,!0);if(r===`\\begin`){if(!Object.prototype.hasOwnProperty.call(_1,a))throw new z(`No such environment: `+a,i);var o=_1[a],s=n.parseArguments(`\\begin{`+a+`}`,o),c=s.args,l=s.optArgs,u={mode:n.mode,envName:a,parser:n},d=o.handler(u,c,l);n.expect(`\\end`,!1);var f=n.nextToken,p=L(n.parseFunction(),`environment`);if(p.name!==a)throw new z(`Mismatch: \\begin{`+a+`} matched by \\end{`+p.name+`}`,f);return d}return{type:`environment`,mode:n.mode,name:a,nameGroup:i}}}),v1=(e,t)=>{var n=e.font,r=t.withFont(n);return Q(e.body,r)},y1=(e,t)=>{var n=e.font,r=t.withFont(n);return Zg(e.body,r)},b1={"\\Bbb":`\\mathbb`,"\\bold":`\\mathbf`,"\\frak":`\\mathfrak`},I({type:`font`,names:[`\\mathrm`,`\\mathit`,`\\mathbf`,`\\mathnormal`,`\\mathsfit`,`\\mathbb`,`\\mathcal`,`\\mathfrak`,`\\mathscr`,`\\mathsf`,`\\mathtt`,`\\Bbb`,`\\bold`,`\\frak`],numArgs:1,allowedInArgument:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=Ag(t[0]),a=r in b1?b1[r]:r;return{type:`font`,mode:n.mode,font:a.slice(1),body:i}},htmlBuilder:v1,mathmlBuilder:y1}),I({type:`mclass`,names:[`\\boldsymbol`,`\\bm`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`mclass`,mode:n.mode,mclass:__(r),body:[{type:`font`,mode:n.mode,font:`boldsymbol`,body:r}],isCharacterBox:mm(r)}}}),I({type:`font`,names:[`\\rm`,`\\sf`,`\\tt`,`\\bf`,`\\it`,`\\cal`],numArgs:0,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=e.breakOnTokenText,a=n.mode,o=n.parseExpression(!0,i);return{type:`font`,mode:a,font:`math`+r.slice(1),body:{type:`ordgroup`,mode:n.mode,body:o}}}}),x1=(e,t)=>{var n=t.style,r=n.fracNum(),i=n.fracDen(),a=t.havingStyle(r),o=Q(e.numer,a,t);if(e.continued){var s=8.5/t.fontMetrics().ptPerEm,c=3.5/t.fontMetrics().ptPerEm;o.height=o.height<s?s:o.height,o.depth=o.depth<c?c:o.depth}a=t.havingStyle(i);var l=Q(e.denom,a,t),u,d,f;e.hasBarLine?(e.barSize?(d=Xm(e.barSize,t),u=dg(`frac-line`,t,d)):u=dg(`frac-line`,t),d=u.height,f=u.height):(u=null,d=0,f=t.fontMetrics().defaultRuleThickness);var p,m,h;n.size===B.DISPLAY.size?(p=t.fontMetrics().num1,m=d>0?3*f:7*f,h=t.fontMetrics().denom1):(d>0?(p=t.fontMetrics().num2,m=f):(p=t.fontMetrics().num3,m=3*f),h=t.fontMetrics().denom2);var g;if(u){var _=t.fontMetrics().axisHeight;p-o.depth-(_+.5*d)<m&&(p+=m-(p-o.depth-(_+.5*d))),_-.5*d-(l.height-h)<m&&(h+=m-(_-.5*d-(l.height-h)));var v=-(_-.5*d);g=gg({positionType:`individualShift`,children:[{type:`elem`,elem:l,shift:h},{type:`elem`,elem:u,shift:v},{type:`elem`,elem:o,shift:-p}]})}else{var y=p-o.depth-(l.height-h);y<m&&(p+=.5*(m-y),h+=.5*(m-y)),g=gg({positionType:`individualShift`,children:[{type:`elem`,elem:l,shift:h},{type:`elem`,elem:o,shift:-p}]})}a=t.havingStyle(n),g.height*=a.sizeMultiplier/t.sizeMultiplier,g.depth*=a.sizeMultiplier/t.sizeMultiplier;var b=n.size===B.DISPLAY.size?t.fontMetrics().delim1:n.size===B.SCRIPTSCRIPT.size?t.havingStyle(B.SCRIPT).fontMetrics().delim2:t.fontMetrics().delim2,x=e.leftDelim==null?Vg(t,[`mopen`]):t1(e.leftDelim,b,!0,t.havingStyle(n),e.mode,[`mopen`]),S=e.continued?Z([]):e.rightDelim==null?Vg(t,[`mclose`]):t1(e.rightDelim,b,!0,t.havingStyle(n),e.mode,[`mclose`]);return Z([`mord`].concat(a.sizingClasses(t)),[x,Z([`mfrac`],[g]),S],t)},S1=(e,t)=>{var n=new $(`mfrac`,[Zg(e.numer,t),Zg(e.denom,t)]);if(!e.hasBarLine)n.setAttribute(`linethickness`,`0px`);else if(e.barSize){var r=Xm(e.barSize,t);n.setAttribute(`linethickness`,V(r))}if(e.leftDelim!=null||e.rightDelim!=null){var i=[];if(e.leftDelim!=null){var a=new $(`mo`,[new Hg(e.leftDelim.replace(`\\`,``))]);a.setAttribute(`fence`,`true`),i.push(a)}if(i.push(n),e.rightDelim!=null){var o=new $(`mo`,[new Hg(e.rightDelim.replace(`\\`,``))]);o.setAttribute(`fence`,`true`),i.push(o)}return Kg(i)}return n},C1=(e,t)=>t?{type:`styling`,mode:e.mode,style:t,body:[e]}:e,I({type:`genfrac`,names:[`\\cfrac`,`\\dfrac`,`\\frac`,`\\tfrac`,`\\dbinom`,`\\binom`,`\\tbinom`,`\\\\atopfrac`,`\\\\bracefrac`,`\\\\brackfrac`],numArgs:2,allowedInArgument:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0],a=t[1],o,s=null,c=null;switch(r){case`\\cfrac`:case`\\dfrac`:case`\\frac`:case`\\tfrac`:o=!0;break;case`\\\\atopfrac`:o=!1;break;case`\\dbinom`:case`\\binom`:case`\\tbinom`:o=!1,s=`(`,c=`)`;break;case`\\\\bracefrac`:o=!1,s=`\\{`,c=`\\}`;break;case`\\\\brackfrac`:o=!1,s=`[`,c=`]`;break;default:throw Error(`Unrecognized genfrac command`)}var l=r===`\\cfrac`,u=null;return l||r.startsWith(`\\d`)?u=`display`:r.startsWith(`\\t`)&&(u=`text`),C1({type:`genfrac`,mode:n.mode,numer:i,denom:a,continued:l,hasBarLine:o,leftDelim:s,rightDelim:c,barSize:null},u)},htmlBuilder:x1,mathmlBuilder:S1}),I({type:`infix`,names:[`\\over`,`\\choose`,`\\atop`,`\\brace`,`\\brack`],numArgs:0,infix:!0,handler(e){var t=e.parser,n=e.funcName,r=e.token,i;switch(n){case`\\over`:i=`\\frac`;break;case`\\choose`:i=`\\binom`;break;case`\\atop`:i=`\\\\atopfrac`;break;case`\\brace`:i=`\\\\bracefrac`;break;case`\\brack`:i=`\\\\brackfrac`;break;default:throw Error(`Unrecognized infix genfrac command`)}return{type:`infix`,mode:t.mode,replaceWith:i,token:r}}}),w1=[`display`,`text`,`script`,`scriptscript`],T1=function(e){var t=null;return e.length>0&&(t=e,t=t===`.`?null:t),t},I({type:`genfrac`,names:[`\\genfrac`],numArgs:6,allowedInArgument:!0,argTypes:[`math`,`math`,`size`,`text`,`math`,`math`],handler(e,t){var n=e.parser,r=t[4],i=t[5],a=Ag(t[0]),o=a.type===`atom`&&a.family===`open`?T1(a.text):null,s=Ag(t[1]),c=s.type===`atom`&&s.family===`close`?T1(s.text):null,l=L(t[2],`size`),u,d=null;l.isBlank?u=!0:(d=l.value,u=d.number>0);var f=null,p=t[3];if(p.type===`ordgroup`){if(p.body.length>0){var m=L(p.body[0],`textord`);f=w1[Number(m.text)]}}else p=L(p,`textord`),f=w1[Number(p.text)];return C1({type:`genfrac`,mode:n.mode,numer:r,denom:i,continued:!1,hasBarLine:u,barSize:d,leftDelim:o,rightDelim:c},f)}}),I({type:`infix`,names:[`\\above`],numArgs:1,argTypes:[`size`],infix:!0,handler(e,t){var n=e.parser;e.funcName;var r=e.token;return{type:`infix`,mode:n.mode,replaceWith:`\\\\abovefrac`,size:L(t[0],`size`).value,token:r}}}),I({type:`genfrac`,names:[`\\\\abovefrac`],numArgs:3,argTypes:[`math`,`size`,`math`],handler:(e,t)=>{var n=e.parser;e.funcName;var r=t[0],i=L(t[1],`infix`).size;if(!i)throw Error(`\\\\abovefrac expected size, but got `+String(i));var a=t[2],o=i.number>0;return{type:`genfrac`,mode:n.mode,numer:r,denom:a,continued:!1,hasBarLine:o,barSize:i,leftDelim:null,rightDelim:null}}}),E1=(e,t)=>{var n=t.style,r,i;e.type===`supsub`?(r=e.sup?Q(e.sup,t.havingStyle(n.sup()),t):Q(e.sub,t.havingStyle(n.sub()),t),i=L(e.base,`horizBrace`)):i=L(e,`horizBrace`);var a=Q(i.base,t.havingBaseStyle(B.DISPLAY)),o=o_(i,t),s=i.isOver?gg({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`kern`,size:.1},{type:`elem`,elem:o,wrapperClasses:[`svg-align`]}]}):gg({positionType:`bottom`,positionData:a.depth+.1+o.height,children:[{type:`elem`,elem:o,wrapperClasses:[`svg-align`]},{type:`kern`,size:.1},{type:`elem`,elem:a}]});if(r){var c=Z([`minner`,i.isOver?`mover`:`munder`],[s],t);s=i.isOver?gg({positionType:`firstBaseline`,children:[{type:`elem`,elem:c},{type:`kern`,size:.2},{type:`elem`,elem:r}]}):gg({positionType:`bottom`,positionData:c.depth+.2+r.height+r.depth,children:[{type:`elem`,elem:r},{type:`kern`,size:.2},{type:`elem`,elem:c}]})}return Z([`minner`,i.isOver?`mover`:`munder`],[s],t)},D1=(e,t)=>{var n=r_(e.label);return new $(e.isOver?`mover`:`munder`,[Zg(e.base,t),n])},I({type:`horizBrace`,names:[`\\overbrace`,`\\underbrace`,`\\overbracket`,`\\underbracket`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName;return{type:`horizBrace`,mode:n.mode,label:r,isOver:r.includes(`\\over`),base:t[0]}},htmlBuilder:E1,mathmlBuilder:D1}),I({type:`href`,names:[`\\href`],numArgs:2,argTypes:[`url`,`original`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[1],i=L(t[0],`url`).url;return n.settings.isTrusted({command:`\\href`,url:i})?{type:`href`,mode:n.mode,href:i,body:jg(r)}:n.formatUnsupportedCmd(`\\href`)},htmlBuilder:(e,t)=>{var n=Ig(e.body,t,!1);return fg(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=Xg(e.body,t);return n instanceof $||(n=new $(`mrow`,[n])),n.setAttribute(`href`,e.href),n}}),I({type:`href`,names:[`\\url`],numArgs:1,argTypes:[`url`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=L(t[0],`url`).url;if(!n.settings.isTrusted({command:`\\url`,url:r}))return n.formatUnsupportedCmd(`\\url`);for(var i=[],a=0;a<r.length;a++){var o=r[a];o===`~`&&(o=`\\textasciitilde`),i.push({type:`textord`,mode:`text`,text:o})}var s={type:`text`,mode:n.mode,font:`\\texttt`,body:i};return{type:`href`,mode:n.mode,href:r,body:jg(s)}}}),I({type:`hbox`,names:[`\\hbox`],numArgs:1,argTypes:[`text`],allowedInText:!0,primitive:!0,handler(e,t){return{type:`hbox`,mode:e.parser.mode,body:jg(t[0])}},htmlBuilder(e,t){return pg(Ig(e.body,t.withFont(``),!1))},mathmlBuilder(e,t){return new $(`mrow`,Yg(e.body,t.withFont(``)))}}),I({type:`html`,names:[`\\htmlClass`,`\\htmlId`,`\\htmlStyle`,`\\htmlData`],numArgs:2,argTypes:[`raw`,`original`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName;e.token;var i=L(t[0],`raw`).string,a=t[1];n.settings.strict&&zp({strict:n.settings.strict,errorCode:`htmlExtension`,errorMsg:`HTML extension is disabled on strict mode`,report:!0});var o,s={};switch(r){case`\\htmlClass`:s.class=i,o={command:`\\htmlClass`,class:i};break;case`\\htmlId`:s.id=i,o={command:`\\htmlId`,id:i};break;case`\\htmlStyle`:s.style=i,o={command:`\\htmlStyle`,style:i};break;case`\\htmlData`:for(var c=`{,}`,l=[],u=``,d=0;d<i.length;d++)i.startsWith(c,d)?(u+=`,`,d+=c.length-1):i[d]===`,`?(l.push(u),u=``):u+=i[d];l.push(u);for(var f=0;f<l.length;f++){var p=l[f],m=p.indexOf(`=`);if(m<0)throw new z(`\\htmlData key/value '`+p+`' missing equals sign`);var h=p.slice(0,m),g=p.slice(m+1);s[`data-`+h.trim()]=g}o={command:`\\htmlData`,attributes:s};break;default:throw Error(`Unrecognized html command`)}return n.settings.isTrusted(o)?{type:`html`,mode:n.mode,attributes:s,body:jg(a)}:n.formatUnsupportedCmd(r)},htmlBuilder:(e,t)=>{var n=Ig(e.body,t,!1),r=[`enclosing`];e.attributes.class&&r.push(...e.attributes.class.trim().split(/\s+/));var i=Z(r,n,t);for(var a of Object.entries(e.attributes)){var o=a[0],s=a[1];o!==`class`&&i.setAttribute(o,s)}return i},mathmlBuilder:(e,t)=>Xg(e.body,t)}),I({type:`htmlmathml`,names:[`\\html@mathml`],numArgs:2,allowedInArgument:!0,allowedInText:!0,handler:(e,t)=>({type:`htmlmathml`,mode:e.parser.mode,html:jg(t[0]),mathml:jg(t[1])}),htmlBuilder:(e,t)=>pg(Ig(e.html,t,!1)),mathmlBuilder:(e,t)=>Xg(e.mathml,t)}),O1=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:`bp`};var t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new z(`Invalid size: '`+e+`' in \\includegraphics`);var n={number:+(t[1]+t[2]),unit:t[3]};if(!Ym(n))throw new z(`Invalid unit: '`+n.unit+`' in \\includegraphics.`);return n},I({type:`includegraphics`,names:[`\\includegraphics`],numArgs:1,numOptionalArgs:1,argTypes:[`raw`,`url`],allowedInText:!1,handler:(e,t,n)=>{var r=e.parser,i={number:0,unit:`em`},a={number:.9,unit:`em`},o={number:0,unit:`em`},s=``;if(n[0])for(var c=L(n[0],`raw`).string.split(`,`),l=0;l<c.length;l++){var u=c[l].split(`=`);if(u.length===2){var d=u[1].trim();switch(u[0].trim()){case`alt`:s=d;break;case`width`:i=O1(d);break;case`height`:a=O1(d);break;case`totalheight`:o=O1(d);break;default:throw new z(`Invalid key: '`+u[0]+`' in \\includegraphics.`)}}}var f=L(t[0],`url`).url;return s===``&&(s=f,s=s.replace(/^.*[\\/]/,``),s=s.substring(0,s.lastIndexOf(`.`))),r.settings.isTrusted({command:`\\includegraphics`,url:f})?{type:`includegraphics`,mode:r.mode,alt:s,width:i,height:a,totalheight:o,src:f}:r.formatUnsupportedCmd(`\\includegraphics`)},htmlBuilder:(e,t)=>{var n=Xm(e.height,t),r=0;e.totalheight.number>0&&(r=Xm(e.totalheight,t)-n);var i=0;e.width.number>0&&(i=Xm(e.width,t));var a={height:V(n+r)};i>0&&(a.width=V(i)),r>0&&(a.verticalAlign=V(-r));var o=new ah(e.src,e.alt,a);return o.height=n,o.depth=r,o},mathmlBuilder:(e,t)=>{var n=new $(`mglyph`,[]);n.setAttribute(`alt`,e.alt);var r=Xm(e.height,t),i=0;if(e.totalheight.number>0&&(i=Xm(e.totalheight,t)-r,n.setAttribute(`valign`,V(-i))),n.setAttribute(`height`,V(r+i)),e.width.number>0){var a=Xm(e.width,t);n.setAttribute(`width`,V(a))}return n.setAttribute(`src`,e.src),n}}),I({type:`kern`,names:[`\\kern`,`\\mkern`,`\\hskip`,`\\mskip`],numArgs:1,argTypes:[`size`],primitive:!0,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName,i=L(t[0],`size`);if(n.settings.strict){var a=r[1]===`m`,o=i.value.unit===`mu`;a?(o||zp({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` supports only mu units, not `+i.value.unit+` units`,report:!0}),n.mode!==`math`&&zp({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` works only in math mode`,report:!0})):o&&zp({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` doesn't support mu units`,report:!0})}return{type:`kern`,mode:n.mode,dimension:i.value}},htmlBuilder(e,t){return _g(e.dimension,t)},mathmlBuilder(e,t){var n=Xm(e.dimension,t);return new Ug(n)}}),I({type:`lap`,names:[`\\mathllap`,`\\mathrlap`,`\\mathclap`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`lap`,mode:n.mode,alignment:r.slice(5),body:i}},htmlBuilder:(e,t)=>{var n;e.alignment===`clap`?(n=Z([],[Q(e.body,t)]),n=Z([`katex-inner`],[n],t)):n=Z([`katex-inner`],[Q(e.body,t)]);var r=Z([`katex-fix`],[]),i=Z([e.alignment],[n,r],t),a=Z([`katex-strut`]);return a.style.height=V(i.height+i.depth),i.depth&&(a.style.verticalAlign=V(-i.depth)),i.children.unshift(a),i=Z([`katex-thinbox`],[i],t),Z([`mord`,`katex-vbox`],[i],t)},mathmlBuilder:(e,t)=>{var n=new $(`mpadded`,[Zg(e.body,t)]);if(e.alignment!==`rlap`){var r=e.alignment===`llap`?`-1`:`-0.5`;n.setAttribute(`lspace`,r+`width`)}return n.setAttribute(`width`,`0px`),n}}),I({type:`styling`,names:[`\\(`,`$`],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){var n=e.funcName,r=e.parser,i=r.mode;r.switchMode(`math`);var a=n===`\\(`?`\\)`:`$`,o=r.parseExpression(!1,a);return r.expect(a),r.switchMode(i),{type:`styling`,mode:r.mode,style:`text`,resetFont:!0,body:o}}}),I({type:`text`,names:[`\\)`,`\\]`],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){throw new z(`Mismatched `+e.funcName)}}),k1=(e,t)=>{switch(t.style.size){case B.DISPLAY.size:return e.display;case B.TEXT.size:return e.text;case B.SCRIPT.size:return e.script;case B.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}},I({type:`mathchoice`,names:[`\\mathchoice`],numArgs:4,primitive:!0,handler:(e,t)=>({type:`mathchoice`,mode:e.parser.mode,display:jg(t[0]),text:jg(t[1]),script:jg(t[2]),scriptscript:jg(t[3])}),htmlBuilder:(e,t)=>pg(Ig(k1(e,t),t,!1)),mathmlBuilder:(e,t)=>Xg(k1(e,t),t)}),A1=(e,t,n,r,i,a,o)=>{e=Z([],[e]);var s=n&&mm(n),c,l;if(t){var u=Q(t,r.havingStyle(i.sup()),r);l={elem:u,kern:Math.max(r.fontMetrics().bigOpSpacing1,r.fontMetrics().bigOpSpacing3-u.depth)}}if(n){var d=Q(n,r.havingStyle(i.sub()),r);c={elem:d,kern:Math.max(r.fontMetrics().bigOpSpacing2,r.fontMetrics().bigOpSpacing4-d.height)}}var f;if(l&&c)f=gg({positionType:`bottom`,positionData:r.fontMetrics().bigOpSpacing5+c.elem.height+c.elem.depth+c.kern+e.depth+o,children:[{type:`kern`,size:r.fontMetrics().bigOpSpacing5},{type:`elem`,elem:c.elem,marginLeft:V(-a)},{type:`kern`,size:c.kern},{type:`elem`,elem:e},{type:`kern`,size:l.kern},{type:`elem`,elem:l.elem,marginLeft:V(a)},{type:`kern`,size:r.fontMetrics().bigOpSpacing5}]});else if(c)f=gg({positionType:`top`,positionData:e.height-o,children:[{type:`kern`,size:r.fontMetrics().bigOpSpacing5},{type:`elem`,elem:c.elem,marginLeft:V(-a)},{type:`kern`,size:c.kern},{type:`elem`,elem:e}]});else if(l)f=gg({positionType:`bottom`,positionData:e.depth+o,children:[{type:`elem`,elem:e},{type:`kern`,size:l.kern},{type:`elem`,elem:l.elem,marginLeft:V(a)},{type:`kern`,size:r.fontMetrics().bigOpSpacing5}]});else return e;var p=[f];if(c&&a!==0&&!s){var m=Z([`mspace`],[],r);m.style.marginRight=V(a),p.unshift(m)}return Z([`mop`,`op-limits`],p,r)},j1=new Set([`\\smallint`]),M1=(e,t)=>{var n,r,i=!1,a;e.type===`supsub`?(n=e.sup,r=e.sub,a=L(e.base,`op`),i=!0):a=L(e,`op`);var o=t.style,s=!1;o.size===B.DISPLAY.size&&a.symbol&&!j1.has(a.name)&&(s=!0);var c,l;if(a.symbol){var u=s?`Size2-Regular`:`Size1-Regular`,d=``;if((a.name===`\\oiint`||a.name===`\\oiiint`)&&(d=a.name.slice(1),a.name=d===`oiint`?`\\iint`:`\\iiint`),c=rg(a.name,u,`math`,t,[`mop`,`op-symbol`,s?`large-op`:`small-op`]),l=c.italic,d.length>0){var f=xg(d+`Size`+(s?`2`:`1`),t);c=gg({positionType:`individualShift`,children:[{type:`elem`,elem:c,shift:0},{type:`elem`,elem:f,shift:s?.08:0}]}),a.name=`\\`+d,c.classes.unshift(`mop`),c.italic=l}}else if(a.body){var p=Ig(a.body,t,!0);p.length===1&&p[0]instanceof sh?(c=p[0],c.classes[0]=`mop`):c=Z([`mop`],p,t)}else{for(var m=[],h=1;h<a.name.length;h++)m.push(ig(a.name[h],a.mode,t));c=Z([`mop`],m,t)}var g=0,_=0;return(c instanceof sh||a.name===`\\oiint`||a.name===`\\oiiint`)&&!a.suppressBaseShift&&(g=(c.height-c.depth)/2-t.fontMetrics().axisHeight,_=c.italic??0),i?A1(c,n,r,t,o,_,g):(g&&(c.style.position=`relative`,c.style.top=V(g)),c)},N1=(e,t)=>{var n;if(e.symbol)n=new $(`mo`,[Gg(e.name,e.mode)]),j1.has(e.name)&&n.setAttribute(`largeop`,`false`);else if(e.body)n=new $(`mo`,Yg(e.body,t));else{n=new $(`mi`,[new Hg(e.name.slice(1))]);var r=new $(`mo`,[Gg(`⁡`,`text`)]);n=e.parentIsSupSub?new $(`mrow`,[n,r]):Vp([n,r])}return n},P1={"∏":`\\prod`,"∐":`\\coprod`,"∑":`\\sum`,"⋀":`\\bigwedge`,"⋁":`\\bigvee`,"⋂":`\\bigcap`,"⋃":`\\bigcup`,"⨀":`\\bigodot`,"⨁":`\\bigoplus`,"⨂":`\\bigotimes`,"⨄":`\\biguplus`,"⨆":`\\bigsqcup`},I({type:`op`,names:`\\coprod.\\bigvee.\\bigwedge.\\biguplus.\\bigcap.\\bigcup.\\intop.\\prod.\\sum.\\bigotimes.\\bigoplus.\\bigodot.\\bigsqcup.\\smallint.∏.∐.∑.⋀.⋁.⋂.⋃.⨀.⨁.⨂.⨄.⨆`.split(`.`),numArgs:0,handler:(e,t)=>{var n=e.parser,r=e.funcName;return r.length===1&&(r=P1[r]),{type:`op`,mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:M1,mathmlBuilder:N1}),I({type:`op`,names:[`\\mathop`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`op`,mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:jg(r)}}}),F1={"∫":`\\int`,"∬":`\\iint`,"∭":`\\iiint`,"∮":`\\oint`,"∯":`\\oiint`,"∰":`\\oiiint`},I({type:`op`,names:`\\arcsin.\\arccos.\\arctan.\\arctg.\\arcctg.\\arg.\\ch.\\cos.\\cosec.\\cosh.\\cot.\\cotg.\\coth.\\csc.\\ctg.\\cth.\\deg.\\dim.\\exp.\\hom.\\ker.\\lg.\\ln.\\log.\\sec.\\sin.\\sinh.\\sh.\\tan.\\tanh.\\tg.\\th`.split(`.`),numArgs:0,handler(e){var t=e.parser,n=e.funcName;return{type:`op`,mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}}}),I({type:`op`,names:[`\\det`,`\\gcd`,`\\inf`,`\\lim`,`\\max`,`\\min`,`\\Pr`,`\\sup`],numArgs:0,handler(e){var t=e.parser,n=e.funcName;return{type:`op`,mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}}}),I({type:`op`,names:[`\\int`,`\\iint`,`\\iiint`,`\\oint`,`\\oiint`,`\\oiiint`,`∫`,`∬`,`∭`,`∮`,`∯`,`∰`],numArgs:0,allowedInArgument:!0,handler(e){var t=e.parser,n=e.funcName;return n.length===1&&(n=F1[n]),{type:`op`,mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:n}}}),I1=(e,t)=>{var n,r,i=!1,a;e.type===`supsub`?(n=e.sup,r=e.sub,a=L(e.base,`operatorname`),i=!0):a=L(e,`operatorname`);var o;if(a.body.length>0){for(var s=Ig(a.body.map(e=>{var t=`text`in e?e.text:void 0;return typeof t==`string`?{type:`textord`,mode:e.mode,text:t}:e}),t.withFont(`mathrm`),!0),c=0;c<s.length;c++){var l=s[c];l instanceof sh&&(l.text=l.text.replace(/\u2212/,`-`).replace(/\u2217/,`*`))}o=Z([`mop`],s,t)}else o=Z([`mop`],[],t);return i?A1(o,n,r,t,t.style,0,0):o},L1=(e,t)=>{for(var n=Yg(e.body,t.withFont(`mathrm`)),r=!0,i=0;i<n.length;i++){var a=n[i];if(!(a instanceof Ug)){if(a instanceof $)switch(a.type){case`mi`:case`mn`:case`mspace`:case`mtext`:break;case`mo`:var o=a.children[0];a.children.length===1&&o instanceof Hg?o.text=o.text.replace(/\u2212/,`-`).replace(/\u2217/,`*`):r=!1;break;default:r=!1}else r=!1}}if(r){var s=n.map(e=>e.toText()).join(``);n=[new Hg(s)]}var c=new $(`mi`,n);c.setAttribute(`mathvariant`,`normal`);var l=new $(`mo`,[Gg(`⁡`,`text`)]);return e.parentIsSupSub?new $(`mrow`,[c,l]):Vp([c,l])},I({type:`operatorname`,names:[`\\operatorname@`,`\\operatornamewithlimits`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`operatorname`,mode:n.mode,body:jg(i),alwaysHandleSupSub:r===`\\operatornamewithlimits`,limits:!1,parentIsSupSub:!1}},htmlBuilder:I1,mathmlBuilder:L1}),R(`\\operatorname`,`\\@ifstar\\operatornamewithlimits\\operatorname@`),Bp({type:`ordgroup`,htmlBuilder(e,t){return e.semisimple?pg(Ig(e.body,t,!1)):Z([`mord`],Ig(e.body,t,!0),t)},mathmlBuilder(e,t){return Xg(e.body,t,!0)}}),I({type:`overline`,names:[`\\overline`],numArgs:1,handler(e,t){var n=e.parser,r=t[0];return{type:`overline`,mode:n.mode,body:r}},htmlBuilder(e,t){var n=Q(e.body,t.havingCrampedStyle()),r=dg(`overline-line`,t),i=t.fontMetrics().defaultRuleThickness;return Z([`mord`,`katex-overline`],[gg({positionType:`firstBaseline`,children:[{type:`elem`,elem:n},{type:`kern`,size:3*i},{type:`elem`,elem:r},{type:`kern`,size:i}]})],t)},mathmlBuilder(e,t){var n=new $(`mo`,[new Hg(`‾`)]);n.setAttribute(`stretchy`,`true`);var r=new $(`mover`,[Zg(e.body,t),n]);return r.setAttribute(`accent`,`true`),r}}),I({type:`phantom`,names:[`\\phantom`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`phantom`,mode:n.mode,body:jg(r)}},htmlBuilder:(e,t)=>pg(Ig(e.body,t.withPhantom(),!1)),mathmlBuilder:(e,t)=>{var n=Yg(e.body,t);return new $(`mphantom`,n)}}),R(`\\hphantom`,`\\smash{\\phantom{#1}}`),I({type:`vphantom`,names:[`\\vphantom`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`vphantom`,mode:n.mode,body:r}},htmlBuilder:(e,t)=>Z([`mord`,`rlap`],[Z([`katex-inner`],[Q(e.body,t.withPhantom())]),Z([`katex-fix`],[])],t),mathmlBuilder:(e,t)=>{var n=Yg(jg(e.body),t),r=new $(`mphantom`,n),i=new $(`mpadded`,[r]);return i.setAttribute(`width`,`0px`),i}}),I({type:`raisebox`,names:[`\\raisebox`],numArgs:2,argTypes:[`size`,`hbox`],allowedInText:!0,handler(e,t){var n=e.parser,r=L(t[0],`size`).value,i=t[1];return{type:`raisebox`,mode:n.mode,dy:r,body:i}},htmlBuilder(e,t){var n=Q(e.body,t);return gg({positionType:`shift`,positionData:-Xm(e.dy,t),children:[{type:`elem`,elem:n}]})},mathmlBuilder(e,t){var n=new $(`mpadded`,[Zg(e.body,t)]),r=e.dy.number+e.dy.unit;return n.setAttribute(`voffset`,r),n}}),R1=(e,t)=>({type:`reflectbox`,mode:e.parser.mode,body:t[0]}),I({type:`reflectbox`,names:[`\\reflectbox`],numArgs:1,argTypes:[`hbox`],allowedInText:!0,handler:R1,htmlBuilder(e,t){return Z([`mord`,`reflectbox`],[Q(e.body,t)],t)},mathmlBuilder(e,t){return Zg(e.body,t)}}),I({type:`reflectbox`,names:[`\\mathreflectbox`],numArgs:1,argTypes:[`math`],handler:R1}),I({type:`internal`,names:[`\\relax`],numArgs:0,allowedInText:!0,allowedInArgument:!0,handler(e){return{type:`internal`,mode:e.parser.mode}}}),I({type:`rule`,names:[`\\rule`],numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:[`size`,`size`,`size`],handler(e,t,n){var r=e.parser,i=n[0],a=L(t[0],`size`),o=L(t[1],`size`);return{type:`rule`,mode:r.mode,shift:i&&L(i,`size`).value,width:a.value,height:o.value}},htmlBuilder(e,t){var n=Z([`mord`,`katex-rule`],[],t),r=Xm(e.width,t),i=Xm(e.height,t),a=e.shift?Xm(e.shift,t):0;return n.style.borderRightWidth=V(r),n.style.borderTopWidth=V(i),n.style.bottom=V(a),n.width=r,n.height=i+a,n.depth=-a,n.maxFontSize=i*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=Xm(e.width,t),r=Xm(e.height,t),i=e.shift?Xm(e.shift,t):0,a=t.color&&t.getColor()||`black`,o=new $(`mspace`);o.setAttribute(`mathbackground`,a),o.setAttribute(`width`,V(n)),o.setAttribute(`height`,V(r));var s=new $(`mpadded`,[o]);return i>=0?s.setAttribute(`height`,V(i)):(s.setAttribute(`height`,V(i)),s.setAttribute(`depth`,V(-i))),s.setAttribute(`voffset`,V(i)),s}}),z1=[`\\tiny`,`\\sixptsize`,`\\scriptsize`,`\\footnotesize`,`\\small`,`\\normalsize`,`\\large`,`\\Large`,`\\LARGE`,`\\huge`,`\\Huge`],B1=(e,t)=>{var n=t.havingSize(e.size);return am(e.body,n,t)},I({type:`sizing`,names:z1,numArgs:0,allowedInText:!0,handler:(e,t)=>{var n=e.breakOnTokenText,r=e.funcName,i=e.parser,a=i.parseExpression(!1,n);return{type:`sizing`,mode:i.mode,size:z1.indexOf(r)+1,body:a}},htmlBuilder:B1,mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),r=Yg(e.body,n),i=new $(`mstyle`,r);return i.setAttribute(`mathsize`,V(n.sizeMultiplier)),i}}),I({type:`smash`,names:[`\\smash`],numArgs:1,numOptionalArgs:1,allowedInText:!0,handler:(e,t,n)=>{var r=e.parser,i=!1,a=!1,o=n[0]&&L(n[0],`ordgroup`);if(o)for(var s,c=0;c<o.body.length;++c)if(s=Wp(o.body[c]).text,s===`t`)i=!0;else if(s===`b`)a=!0;else{i=!1,a=!1;break}else i=!0,a=!0;var l=t[0];return{type:`smash`,mode:r.mode,body:l,smashHeight:i,smashDepth:a}},htmlBuilder:(e,t)=>{var n=Z([],[Q(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0),e.smashDepth&&(n.depth=0),e.smashHeight&&e.smashDepth)return Z([`mord`,`katex-smash`],[n],t);if(n.children)for(var r=0;r<n.children.length;r++)e.smashHeight&&(n.children[r].height=0),e.smashDepth&&(n.children[r].depth=0);return Z([`mord`],[gg({positionType:`firstBaseline`,children:[{type:`elem`,elem:n}]})],t)},mathmlBuilder:(e,t)=>{var n=new $(`mpadded`,[Zg(e.body,t)]);return e.smashHeight&&n.setAttribute(`height`,`0px`),e.smashDepth&&n.setAttribute(`depth`,`0px`),n}}),I({type:`sqrt`,names:[`\\sqrt`],numArgs:1,numOptionalArgs:1,handler(e,t,n){var r=e.parser,i=n[0],a=t[0];return{type:`sqrt`,mode:r.mode,body:a,index:i}},htmlBuilder(e,t){var n=Q(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=mg(n,t);var r=t.fontMetrics().defaultRuleThickness,i=r;t.style.id<B.TEXT.id&&(i=t.fontMetrics().xHeight);var a=r+i/4,o=W_(n.height+n.depth+a+r,t),s=o.span,c=o.ruleWidth,l=o.advanceWidth,u=s.height-c;u>n.height+n.depth+a&&(a=(a+u-n.height-n.depth)/2);var d=s.height-n.height-a-c;n.style.paddingLeft=V(l);var f=gg({positionType:`firstBaseline`,children:[{type:`elem`,elem:n,wrapperClasses:[`svg-align`]},{type:`kern`,size:-(n.height+d)},{type:`elem`,elem:s},{type:`kern`,size:c}]});if(e.index){var p=t.havingStyle(B.SCRIPTSCRIPT),m=Q(e.index,p,t);return Z([`mord`,`sqrt`],[Z([`katex-root`],[gg({positionType:`shift`,positionData:-(.6*(f.height-f.depth)),children:[{type:`elem`,elem:m}]})]),f],t)}return Z([`mord`,`sqrt`],[f],t)},mathmlBuilder(e,t){var n=e.body,r=e.index;return r?new $(`mroot`,[Zg(n,t),Zg(r,t)]):new $(`msqrt`,[Zg(n,t)])}}),V1={display:B.DISPLAY,text:B.TEXT,script:B.SCRIPT,scriptscript:B.SCRIPTSCRIPT},I({type:`styling`,names:[`\\displaystyle`,`\\textstyle`,`\\scriptstyle`,`\\scriptscriptstyle`],numArgs:0,allowedInText:!0,primitive:!0,handler(e,t){var n=e.breakOnTokenText,r=e.funcName,i=e.parser,a=i.parseExpression(!0,n),o=r.slice(1,r.length-5);if(!om(o))throw Error(`Unknown style: `+o);return{type:`styling`,mode:i.mode,style:o,body:a}},htmlBuilder(e,t){var n=V1[e.style],r=t.havingStyle(n);return e.resetFont&&(r=r.withFont(``)),am(e.body,r,t)},mathmlBuilder(e,t){var n=V1[e.style],r=t.havingStyle(n);e.resetFont&&(r=r.withFont(``));var i=Yg(e.body,r),a=new $(`mstyle`,i),o={display:[`0`,`true`],text:[`0`,`false`],script:[`1`,`false`],scriptscript:[`2`,`false`]}[e.style];return a.setAttribute(`scriptlevel`,o[0]),a.setAttribute(`displaystyle`,o[1]),a}}),H1=function(e,t){var n=e.base;return n?n.type===`op`?n.limits&&(t.style.size===B.DISPLAY.size||n.alwaysHandleSupSub)?M1:null:n.type===`operatorname`?n.alwaysHandleSupSub&&(t.style.size===B.DISPLAY.size||n.limits)?I1:null:n.type===`accent`?mm(n.base)?p_:null:n.type===`horizBrace`&&!e.sub===n.isOver?E1:null:null},Bp({type:`supsub`,htmlBuilder(e,t){var n=H1(e,t);if(n)return n(e,t);var r=e.base,i=e.sup,a=e.sub,o=Q(r,t),s,c,l=t.fontMetrics(),u=0,d=0,f=r&&mm(r);if(i){var p=t.havingStyle(t.style.sup());s=Q(i,p,t),f||(u=o.height-p.fontMetrics().supDrop*p.sizeMultiplier/t.sizeMultiplier)}if(a){var m=t.havingStyle(t.style.sub());c=Q(a,m,t),f||(d=o.depth+m.fontMetrics().subDrop*m.sizeMultiplier/t.sizeMultiplier)}var h=t.style===B.DISPLAY?l.sup1:t.style.cramped?l.sup3:l.sup2,g=t.sizeMultiplier,_=V(.5/l.ptPerEm/g),v=null;if(c){var y=e.base&&e.base.type===`op`&&e.base.name&&(e.base.name===`\\oiint`||e.base.name===`\\oiiint`);(o instanceof sh||y)&&(v=V(-(o.italic??0)))}var b;if(s&&c){u=Math.max(u,h,s.depth+.25*l.xHeight),d=Math.max(d,l.sub2);var x=4*l.defaultRuleThickness;if(u-s.depth-(c.height-d)<x){d=x-(u-s.depth)+c.height;var S=.8*l.xHeight-(u-s.depth);S>0&&(u+=S,d-=S)}b=gg({positionType:`individualShift`,children:[{type:`elem`,elem:c,shift:d,marginRight:_,marginLeft:v},{type:`elem`,elem:s,shift:-u,marginRight:_}]})}else if(c)d=Math.max(d,l.sub1,c.height-.8*l.xHeight),b=gg({positionType:`shift`,positionData:d,children:[{type:`elem`,elem:c,marginLeft:v,marginRight:_}]});else if(s)u=Math.max(u,h,s.depth+.25*l.xHeight),b=gg({positionType:`shift`,positionData:-u,children:[{type:`elem`,elem:s,marginRight:_}]});else throw Error(`supsub must have either sup or sub.`);return Z([Bg(o,`right`)||`mord`],[o,Z([`msupsub`],[b])],t)},mathmlBuilder(e,t){var n=!1,r,i;e.base&&e.base.type===`horizBrace`&&(i=!!e.sup,i===e.base.isOver&&(n=!0,r=e.base.isOver)),e.base&&(e.base.type===`op`||e.base.type===`operatorname`)&&(e.base.parentIsSupSub=!0);var a=[Zg(e.base,t)];e.sub&&a.push(Zg(e.sub,t)),e.sup&&a.push(Zg(e.sup,t));var o;if(n)o=r?`mover`:`munder`;else if(!e.sub){var s=e.base;o=s&&s.type===`op`&&s.limits&&(t.style===B.DISPLAY||s.alwaysHandleSupSub)||s&&s.type===`operatorname`&&s.alwaysHandleSupSub&&(s.limits||t.style===B.DISPLAY)?`mover`:`msup`}else if(e.sup){var c=e.base;o=c&&c.type===`op`&&c.limits&&t.style===B.DISPLAY||c&&c.type===`operatorname`&&c.alwaysHandleSupSub&&(t.style===B.DISPLAY||c.limits)?`munderover`:`msubsup`}else{var l=e.base;o=l&&l.type===`op`&&l.limits&&(t.style===B.DISPLAY||l.alwaysHandleSupSub)||l&&l.type===`operatorname`&&l.alwaysHandleSupSub&&(l.limits||t.style===B.DISPLAY)?`munder`:`msub`}return new $(o,a)}}),Bp({type:`atom`,htmlBuilder(e,t){return ig(e.text,e.mode,t,[`m`+e.family])},mathmlBuilder(e,t){var n=new $(`mo`,[Gg(e.text,e.mode)]);if(e.family===`bin`){var r=Jg(e,t);r===`bold-italic`&&n.setAttribute(`mathvariant`,r)}else e.family===`punct`?n.setAttribute(`separator`,`true`):(e.family===`open`||e.family===`close`)&&n.setAttribute(`stretchy`,`false`);return n}}),U1={mi:`italic`,mn:`normal`,mtext:`normal`},Bp({type:`mathord`,htmlBuilder(e,t){return og(e,t)},mathmlBuilder(e,t){var n=new $(`mi`,[Gg(e.text,e.mode,t)]),r=Jg(e,t)||`italic`;return r!==U1[n.type]&&n.setAttribute(`mathvariant`,r),n}}),Bp({type:`textord`,htmlBuilder(e,t){return og(e,t)},mathmlBuilder(e,t){var n=Gg(e.text,e.mode,t),r=Jg(e,t)||`normal`,i=e.mode===`text`?new $(`mtext`,[n]):/[0-9]/.test(e.text)?new $(`mn`,[n]):e.text===`\\prime`?new $(`mo`,[n]):new $(`mi`,[n]);return r!==U1[i.type]&&i.setAttribute(`mathvariant`,r),i}}),W1=new Map([[`\\nobreak`,`nobreak`],[`\\allowbreak`,`allowbreak`]]),G1=new Map([[` `,{}],[`\\ `,{}],[`~`,{className:`nobreak`}],[`\\space`,{}],[`\\nobreakspace`,{className:`nobreak`}]]),Bp({type:`spacing`,htmlBuilder(e,t){var n=G1.get(e.text),r=W1.get(e.text);if(n){var i=n.className||``;if(e.mode===`text`){var a=og(e,t);return a.classes.push(i),a}return Z([`mspace`,i],[ig(e.text,e.mode,t)],t)}if(r)return Z([`mspace`,r],[],t);throw new z(`Unknown type of space "`+e.text+`"`)},mathmlBuilder(e,t){var n;if(G1.has(e.text))n=new $(`mtext`,[new Hg(`\xA0`)]);else if(W1.has(e.text))return new $(`mspace`);else throw new z(`Unknown type of space "`+e.text+`"`);return n}}),K1=()=>{var e=new $(`mtd`,[]);return e.setAttribute(`width`,`50%`),e},Bp({type:`tag`,mathmlBuilder(e,t){var n=new $(`mtable`,[new $(`mtr`,[K1(),new $(`mtd`,[Xg(e.body,t)]),K1(),new $(`mtd`,[Xg(e.tag,t)])])]);return n.setAttribute(`width`,`100%`),n}}),q1={"\\text":void 0,"\\textrm":`textrm`,"\\textsf":`textsf`,"\\texttt":`texttt`,"\\textnormal":`textrm`},J1={"\\textbf":`textbf`,"\\textmd":`textmd`},Y1={"\\textit":`textit`,"\\textup":`textup`},X1=(e,t)=>{var n=e.font;return n?q1[n]?t.withTextFontFamily(q1[n]):J1[n]?t.withTextFontWeight(J1[n]):n===`\\emph`?t.fontShape===`textit`?t.withTextFontShape(`textup`):t.withTextFontShape(`textit`):t.withTextFontShape(Y1[n]):t},I({type:`text`,names:[`\\text`,`\\textrm`,`\\textsf`,`\\texttt`,`\\textnormal`,`\\textbf`,`\\textmd`,`\\textit`,`\\textup`,`\\emph`],numArgs:1,argTypes:[`text`],allowedInArgument:!0,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`text`,mode:n.mode,body:jg(i),font:r}},htmlBuilder(e,t){var n=X1(e,t);return Z([`mord`,`text`],Ig(e.body,n,!0),n)},mathmlBuilder(e,t){var n=X1(e,t);return Xg(e.body,n)}}),I({type:`underline`,names:[`\\underline`],numArgs:1,allowedInText:!0,handler(e,t){return{type:`underline`,mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){var n=Q(e.body,t),r=dg(`underline-line`,t),i=t.fontMetrics().defaultRuleThickness;return Z([`mord`,`katex-underline`],[gg({positionType:`top`,positionData:n.height,children:[{type:`kern`,size:i},{type:`elem`,elem:r},{type:`kern`,size:3*i},{type:`elem`,elem:n}]})],t)},mathmlBuilder(e,t){var n=new $(`mo`,[new Hg(`‾`)]);n.setAttribute(`stretchy`,`true`);var r=new $(`munder`,[Zg(e.body,t),n]);return r.setAttribute(`accentunder`,`true`),r}}),I({type:`vcenter`,names:[`\\vcenter`],numArgs:1,argTypes:[`original`],allowedInText:!1,handler(e,t){return{type:`vcenter`,mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){var n=Q(e.body,t),r=t.fontMetrics().axisHeight;return gg({positionType:`shift`,positionData:.5*(n.height-r-(n.depth+r)),children:[{type:`elem`,elem:n}]})},mathmlBuilder(e,t){var n=new $(`mpadded`,[Zg(e.body,t)],[`vcenter`]);return new $(`mrow`,[n])}}),I({type:`verb`,names:[`\\verb`],numArgs:0,allowedInText:!0,handler(e,t,n){throw new z(`\\verb ended by end of line instead of matching delimiter`)},htmlBuilder(e,t){for(var n=Z1(e),r=[],i=t.havingStyle(t.style.text()),a=0;a<n.length;a++){var o=n[a];o===`~`&&(o=`\\textasciitilde`),r.push(rg(o,`Typewriter-Regular`,e.mode,i,[`mord`,`texttt`]))}return Z([`mord`,`text`].concat(i.sizingClasses(t)),cg(r),i)},mathmlBuilder(e,t){var n=new Hg(Z1(e)),r=new $(`mtext`,[n]);return r.setAttribute(`mathvariant`,`monospace`),r}}),Z1=e=>e.body.replace(/ /g,e.star?`␣`:`\xA0`),Q1=Dg,$1=`[ \r
	]`,e0=`\\\\[a-zA-Z@]+`,t0=`\\\\[^\ud800-\udfff]`,n0=`(`+e0+`)`+$1+`*`,r0=`\\\\(
|[ \r	]+
?)[ \r	]*`,i0=`[̀-ͯ]`,a0=RegExp(i0+`+$`),o0=`(`+$1+`+)|`+(r0+`|`)+`([!-\\[\\]-‧‪-퟿豈-￿]`+(i0+`*`)+`|[\ud800-\udbff][\udc00-\udfff]`+(i0+`*`)+`|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5|`+n0+`|`+t0+`)`,s0=class{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(o0,`g`),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){var e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new u1(`EOF`,new l1(this,t,t));var n=this.tokenRegex.exec(e);if(n===null||n.index!==t)throw new z(`Unexpected character: '`+e[t]+`'`,new u1(e[t],new l1(this,t,t+1)));var r=n[6]||n[3]||(n[2]?`\\ `:` `);if(this.catcodes[r]===14){var i=e.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=e.length,zp({strict:this.settings.strict,errorCode:`commentAtEnd`,errorMsg:`% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)`,report:!0})):this.tokenRegex.lastIndex=i+1,this.lex()}return new u1(r,new l1(this,t,this.tokenRegex.lastIndex))}},c0=class{constructor(e,t){e===void 0&&(e={}),t===void 0&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new z(`Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug`);var e=this.undefStack.pop();for(var t of Object.keys(e))e[t]===void 0?delete this.current[t]:this.current[t]=e[t]}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return Object.prototype.hasOwnProperty.call(this.current,e)||Object.prototype.hasOwnProperty.call(this.builtins,e)}get(e){if(Object.prototype.hasOwnProperty.call(this.current,e))return this.current[e];if(Object.prototype.hasOwnProperty.call(this.builtins,e))return this.builtins[e]}set(e,t,n){if(n===void 0&&(n=!1),n){for(var r=0;r<this.undefStack.length;r++)delete this.undefStack[r][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{var i=this.undefStack[this.undefStack.length-1];i&&!Object.prototype.hasOwnProperty.call(i,e)&&(i[e]=Object.prototype.hasOwnProperty.call(this.current,e)?this.current[e]:void 0)}t==null?delete this.current[e]:this.current[e]=t}},l0=c1,R(`\\noexpand`,function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}}),R(`\\expandafter`,function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}}),R(`\\@firstoftwo`,function(e){return{tokens:e.consumeArgs(2)[0],numArgs:0}}),R(`\\@secondoftwo`,function(e){return{tokens:e.consumeArgs(2)[1],numArgs:0}}),R(`\\@ifnextchar`,function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}}),R(`\\@ifstar`,`\\@ifnextchar *{\\@firstoftwo{#1}}`),R(`\\TextOrMath`,function(e){var t=e.consumeArgs(2);return e.mode===`text`?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}}),u0={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15},R(`\\char`,function(e){var t=e.popToken(),n,r=0;if(t.text===`'`)n=8,t=e.popToken();else if(t.text===`"`)n=16,t=e.popToken();else if(t.text==="`"){if(t=e.popToken(),t.text[0]===`\\`)r=t.text.charCodeAt(1);else if(t.text===`EOF`)throw new z("\\char` missing argument");else r=t.text.charCodeAt(0)}else n=10;if(n){if(r=u0[t.text],r==null||r>=n)throw new z(`Invalid base-`+n+` digit `+t.text);for(var i;(i=u0[e.future().text])!=null&&i<n;)r*=n,r+=i,e.popToken()}return`\\@char{`+r+`}`}),d0=(e,t,n,r)=>{var i=e.consumeArg().tokens;if(i.length!==1)throw new z(`\\newcommand's first argument must be a macro name`);var a=i[0].text,o=e.isDefined(a);if(o&&!t)throw new z(`\\newcommand{`+a+`} attempting to redefine `+(a+`; use \\renewcommand`));if(!o&&!n)throw new z(`\\renewcommand{`+a+`} when command `+a+` does not yet exist; use \\newcommand`);var s=0;if(i=e.consumeArg().tokens,i.length===1&&i[0].text===`[`){for(var c=``,l=e.expandNextToken();l.text!==`]`&&l.text!==`EOF`;)c+=l.text,l=e.expandNextToken();if(!c.match(/^\s*[0-9]+\s*$/))throw new z(`Invalid number of arguments: `+c);s=parseInt(c),i=e.consumeArg().tokens}return o&&r||e.macros.set(a,{tokens:i,numArgs:s}),``},R(`\\newcommand`,e=>d0(e,!1,!0,!1)),R(`\\renewcommand`,e=>d0(e,!0,!1,!1)),R(`\\providecommand`,e=>d0(e,!0,!0,!0)),R(`\\message`,e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(e=>e.text).join(``)),``}),R(`\\errmessage`,e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(e=>e.text).join(``)),``}),R(`\\show`,e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),Q1[n],gh.math[n],gh.text[n]),``}),R(`\\bgroup`,`{`),R(`\\egroup`,`}`),R(`~`,`\\nobreakspace`),R(`\\lq`,"`"),R(`\\rq`,`'`),R(`\\aa`,`\\r a`),R(`\\AA`,`\\r A`),R(`\\textcopyright`,"\\html@mathml{\\textcircled{c}}{\\char`©}"),R(`\\copyright`,`\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}`),R(`\\textregistered`,"\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}"),R(`ℬ`,`\\mathscr{B}`),R(`ℰ`,`\\mathscr{E}`),R(`ℱ`,`\\mathscr{F}`),R(`ℋ`,`\\mathscr{H}`),R(`ℐ`,`\\mathscr{I}`),R(`ℒ`,`\\mathscr{L}`),R(`ℳ`,`\\mathscr{M}`),R(`ℛ`,`\\mathscr{R}`),R(`ℭ`,`\\mathfrak{C}`),R(`ℌ`,`\\mathfrak{H}`),R(`ℨ`,`\\mathfrak{Z}`),R(`\\Bbbk`,`\\Bbb{k}`),R(`\\llap`,`\\mathllap{\\textrm{#1}}`),R(`\\rlap`,`\\mathrlap{\\textrm{#1}}`),R(`\\clap`,`\\mathclap{\\textrm{#1}}`),R(`\\mathstrut`,`\\vphantom{(}`),R(`\\underbar`,`\\underline{\\text{#1}}`),R(`\\not`,`\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}`),R(`\\neq`,"\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}"),R(`\\ne`,`\\neq`),R(`≠`,`\\neq`),R(`\\notin`,"\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}"),R(`∉`,`\\notin`),R(`≘`,"\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}"),R(`≙`,"\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}"),R(`≚`,"\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}"),R(`≛`,"\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}"),R(`≝`,"\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}"),R(`≞`,"\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}"),R(`≟`,"\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}"),R(`⟂`,`\\perp`),R(`‼`,`\\mathclose{!\\mkern-0.8mu!}`),R(`∌`,`\\notni`),R(`⌜`,`\\ulcorner`),R(`⌝`,`\\urcorner`),R(`⌞`,`\\llcorner`),R(`⌟`,`\\lrcorner`),R(`©`,`\\copyright`),R(`®`,`\\textregistered`),R(`\\ulcorner`,`\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}`),R(`\\urcorner`,`\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}`),R(`\\llcorner`,`\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}`),R(`\\lrcorner`,`\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}`),R(`\\vdots`,`{\\varvdots\\rule{0pt}{15pt}}`),R(`⋮`,`\\vdots`),R(`\\varGamma`,`\\mathit{\\Gamma}`),R(`\\varDelta`,`\\mathit{\\Delta}`),R(`\\varTheta`,`\\mathit{\\Theta}`),R(`\\varLambda`,`\\mathit{\\Lambda}`),R(`\\varXi`,`\\mathit{\\Xi}`),R(`\\varPi`,`\\mathit{\\Pi}`),R(`\\varSigma`,`\\mathit{\\Sigma}`),R(`\\varUpsilon`,`\\mathit{\\Upsilon}`),R(`\\varPhi`,`\\mathit{\\Phi}`),R(`\\varPsi`,`\\mathit{\\Psi}`),R(`\\varOmega`,`\\mathit{\\Omega}`),R(`\\substack`,`\\begin{subarray}{c}#1\\end{subarray}`),R(`\\colon`,`\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax`),R(`\\boxed`,`\\fbox{$\\displaystyle{#1}$}`),R(`\\iff`,`\\DOTSB\\;\\Longleftrightarrow\\;`),R(`\\implies`,`\\DOTSB\\;\\Longrightarrow\\;`),R(`\\impliedby`,`\\DOTSB\\;\\Longleftarrow\\;`),R(`\\dddot`,`{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}`),R(`\\ddddot`,`{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}`),f0={",":`\\dotsc`,"\\not":`\\dotsb`,"+":`\\dotsb`,"=":`\\dotsb`,"<":`\\dotsb`,">":`\\dotsb`,"-":`\\dotsb`,"*":`\\dotsb`,":":`\\dotsb`,"\\DOTSB":`\\dotsb`,"\\coprod":`\\dotsb`,"\\bigvee":`\\dotsb`,"\\bigwedge":`\\dotsb`,"\\biguplus":`\\dotsb`,"\\bigcap":`\\dotsb`,"\\bigcup":`\\dotsb`,"\\prod":`\\dotsb`,"\\sum":`\\dotsb`,"\\bigotimes":`\\dotsb`,"\\bigoplus":`\\dotsb`,"\\bigodot":`\\dotsb`,"\\bigsqcup":`\\dotsb`,"\\And":`\\dotsb`,"\\longrightarrow":`\\dotsb`,"\\Longrightarrow":`\\dotsb`,"\\longleftarrow":`\\dotsb`,"\\Longleftarrow":`\\dotsb`,"\\longleftrightarrow":`\\dotsb`,"\\Longleftrightarrow":`\\dotsb`,"\\mapsto":`\\dotsb`,"\\longmapsto":`\\dotsb`,"\\hookrightarrow":`\\dotsb`,"\\doteq":`\\dotsb`,"\\mathbin":`\\dotsb`,"\\mathrel":`\\dotsb`,"\\relbar":`\\dotsb`,"\\Relbar":`\\dotsb`,"\\xrightarrow":`\\dotsb`,"\\xleftarrow":`\\dotsb`,"\\DOTSI":`\\dotsi`,"\\int":`\\dotsi`,"\\oint":`\\dotsi`,"\\iint":`\\dotsi`,"\\iiint":`\\dotsi`,"\\iiiint":`\\dotsi`,"\\idotsint":`\\dotsi`,"\\DOTSX":`\\dotsx`},p0=new Set([`bin`,`rel`]),R(`\\dots`,function(e){var t=`\\dotso`,n=e.expandAfterFuture().text;return n in f0?t=f0[n]:(n.slice(0,4)===`\\not`||n in gh.math&&p0.has(gh.math[n].group))&&(t=`\\dotsb`),t}),m0={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0},R(`\\dotso`,function(e){return e.future().text in m0?`\\ldots\\,`:`\\ldots`}),R(`\\dotsc`,function(e){var t=e.future().text;return t in m0&&t!==`,`?`\\ldots\\,`:`\\ldots`}),R(`\\cdots`,function(e){return e.future().text in m0?`\\@cdots\\,`:`\\@cdots`}),R(`\\dotsb`,`\\cdots`),R(`\\dotsm`,`\\cdots`),R(`\\dotsi`,`\\!\\cdots`),R(`\\dotsx`,`\\ldots\\,`),R(`\\DOTSI`,`\\relax`),R(`\\DOTSB`,`\\relax`),R(`\\DOTSX`,`\\relax`),R(`\\tmspace`,`\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax`),R(`\\,`,`\\tmspace+{3mu}{.1667em}`),R(`\\thinspace`,`\\,`),R(`\\>`,`\\mskip{4mu}`),R(`\\:`,`\\tmspace+{4mu}{.2222em}`),R(`\\medspace`,`\\:`),R(`\\;`,`\\tmspace+{5mu}{.2777em}`),R(`\\thickspace`,`\\;`),R(`\\!`,`\\tmspace-{3mu}{.1667em}`),R(`\\negthinspace`,`\\!`),R(`\\negmedspace`,`\\tmspace-{4mu}{.2222em}`),R(`\\negthickspace`,`\\tmspace-{5mu}{.277em}`),R(`\\enspace`,`\\kern.5em `),R(`\\enskip`,`\\hskip.5em\\relax`),R(`\\quad`,`\\hskip1em\\relax`),R(`\\qquad`,`\\hskip2em\\relax`),R(`\\tag`,`\\@ifstar\\tag@literal\\tag@paren`),R(`\\tag@paren`,`\\tag@literal{({#1})}`),R(`\\tag@literal`,e=>{if(e.macros.get(`\\df@tag`))throw new z(`Multiple \\tag`);return`\\gdef\\df@tag{\\text{#1}}`}),R(`\\bmod`,`\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}`),R(`\\pod`,`\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)`),R(`\\pmod`,`\\pod{{\\rm mod}\\mkern6mu#1}`),R(`\\mod`,`\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1`),R(`\\newline`,`\\\\\\relax`),R(`\\TeX`,`\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}`),h0=V(fh[`Main-Regular`][84][1]-.7*fh[`Main-Regular`][65][1]),R(`\\LaTeX`,`\\textrm{\\html@mathml{L\\kern-.36em\\raisebox{`+h0+`}{\\scriptstyle A}\\kern-.15em\\TeX}{LaTeX}}`),R(`\\KaTeX`,`\\textrm{\\html@mathml{K\\kern-.17em\\raisebox{`+h0+`}{\\scriptstyle A}\\kern-.15em\\TeX}{KaTeX}}`),R(`\\hspace`,`\\@ifstar\\@hspacer\\@hspace`),R(`\\@hspace`,`\\hskip #1\\relax`),R(`\\@hspacer`,`\\rule{0pt}{0pt}\\hskip #1\\relax`),R(`\\ordinarycolon`,`:`),R(`\\vcentcolon`,`\\mathrel{\\mathop\\ordinarycolon}`),R(`\\dblcolon`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}`),R(`\\coloneqq`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}`),R(`\\Coloneqq`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}`),R(`\\coloneq`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}`),R(`\\Coloneq`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}`),R(`\\eqqcolon`,`\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}`),R(`\\Eqqcolon`,`\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}`),R(`\\eqcolon`,`\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}`),R(`\\Eqcolon`,`\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}`),R(`\\colonapprox`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}`),R(`\\Colonapprox`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}`),R(`\\colonsim`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}`),R(`\\Colonsim`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}`),R(`∷`,`\\dblcolon`),R(`∹`,`\\eqcolon`),R(`≔`,`\\coloneqq`),R(`≕`,`\\eqqcolon`),R(`⩴`,`\\Coloneqq`),R(`\\ratio`,`\\vcentcolon`),R(`\\coloncolon`,`\\dblcolon`),R(`\\colonequals`,`\\coloneqq`),R(`\\coloncolonequals`,`\\Coloneqq`),R(`\\equalscolon`,`\\eqqcolon`),R(`\\equalscoloncolon`,`\\Eqqcolon`),R(`\\colonminus`,`\\coloneq`),R(`\\coloncolonminus`,`\\Coloneq`),R(`\\minuscolon`,`\\eqcolon`),R(`\\minuscoloncolon`,`\\Eqcolon`),R(`\\coloncolonapprox`,`\\Colonapprox`),R(`\\coloncolonsim`,`\\Colonsim`),R(`\\simcolon`,`\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}`),R(`\\simcoloncolon`,`\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}`),R(`\\approxcolon`,`\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}`),R(`\\approxcoloncolon`,`\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}`),R(`\\notni`,"\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}"),R(`\\limsup`,`\\DOTSB\\operatorname*{lim\\,sup}`),R(`\\liminf`,`\\DOTSB\\operatorname*{lim\\,inf}`),R(`\\injlim`,`\\DOTSB\\operatorname*{inj\\,lim}`),R(`\\projlim`,`\\DOTSB\\operatorname*{proj\\,lim}`),R(`\\varlimsup`,`\\DOTSB\\operatorname*{\\overline{lim}}`),R(`\\varliminf`,`\\DOTSB\\operatorname*{\\underline{lim}}`),R(`\\varinjlim`,`\\DOTSB\\operatorname*{\\underrightarrow{lim}}`),R(`\\varprojlim`,`\\DOTSB\\operatorname*{\\underleftarrow{lim}}`),R(`\\gvertneqq`,`\\html@mathml{\\@gvertneqq}{≩}`),R(`\\lvertneqq`,`\\html@mathml{\\@lvertneqq}{≨}`),R(`\\ngeqq`,`\\html@mathml{\\@ngeqq}{≱}`),R(`\\ngeqslant`,`\\html@mathml{\\@ngeqslant}{≱}`),R(`\\nleqq`,`\\html@mathml{\\@nleqq}{≰}`),R(`\\nleqslant`,`\\html@mathml{\\@nleqslant}{≰}`),R(`\\nshortmid`,`\\html@mathml{\\@nshortmid}{∤}`),R(`\\nshortparallel`,`\\html@mathml{\\@nshortparallel}{∦}`),R(`\\nsubseteqq`,`\\html@mathml{\\@nsubseteqq}{⊈}`),R(`\\nsupseteqq`,`\\html@mathml{\\@nsupseteqq}{⊉}`),R(`\\varsubsetneq`,`\\html@mathml{\\@varsubsetneq}{⊊}`),R(`\\varsubsetneqq`,`\\html@mathml{\\@varsubsetneqq}{⫋}`),R(`\\varsupsetneq`,`\\html@mathml{\\@varsupsetneq}{⊋}`),R(`\\varsupsetneqq`,`\\html@mathml{\\@varsupsetneqq}{⫌}`),R(`\\imath`,`\\html@mathml{\\@imath}{ı}`),R(`\\jmath`,`\\html@mathml{\\@jmath}{ȷ}`),R(`\\llbracket`,"\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}"),R(`\\rrbracket`,"\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}"),R(`⟦`,`\\llbracket`),R(`⟧`,`\\rrbracket`),R(`\\lBrace`,"\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}"),R(`\\rBrace`,"\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}"),R(`↤`,`\\mapsfrom`),R(`\\mapsfrom`,"\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`↤}}"),R(`⦃`,`\\lBrace`),R(`⦄`,`\\rBrace`),R(`\\minuso`,"\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}"),R(`⦵`,`\\minuso`),R(`\\darr`,`\\downarrow`),R(`\\dArr`,`\\Downarrow`),R(`\\Darr`,`\\Downarrow`),R(`\\lang`,`\\langle`),R(`\\rang`,`\\rangle`),R(`\\uarr`,`\\uparrow`),R(`\\uArr`,`\\Uparrow`),R(`\\Uarr`,`\\Uparrow`),R(`\\N`,`\\mathbb{N}`),R(`\\R`,`\\mathbb{R}`),R(`\\Z`,`\\mathbb{Z}`),R(`\\alef`,`\\aleph`),R(`\\alefsym`,`\\aleph`),R(`\\Alpha`,`\\mathrm{A}`),R(`\\Beta`,`\\mathrm{B}`),R(`\\bull`,`\\bullet`),R(`\\Chi`,`\\mathrm{X}`),R(`\\clubs`,`\\clubsuit`),R(`\\cnums`,`\\mathbb{C}`),R(`\\Complex`,`\\mathbb{C}`),R(`\\Dagger`,`\\ddagger`),R(`\\diamonds`,`\\diamondsuit`),R(`\\empty`,`\\emptyset`),R(`\\Epsilon`,`\\mathrm{E}`),R(`\\Eta`,`\\mathrm{H}`),R(`\\exist`,`\\exists`),R(`\\harr`,`\\leftrightarrow`),R(`\\hArr`,`\\Leftrightarrow`),R(`\\Harr`,`\\Leftrightarrow`),R(`\\hearts`,`\\heartsuit`),R(`\\image`,`\\Im`),R(`\\infin`,`\\infty`),R(`\\Iota`,`\\mathrm{I}`),R(`\\isin`,`\\in`),R(`\\Kappa`,`\\mathrm{K}`),R(`\\larr`,`\\leftarrow`),R(`\\lArr`,`\\Leftarrow`),R(`\\Larr`,`\\Leftarrow`),R(`\\lrarr`,`\\leftrightarrow`),R(`\\lrArr`,`\\Leftrightarrow`),R(`\\Lrarr`,`\\Leftrightarrow`),R(`\\Mu`,`\\mathrm{M}`),R(`\\natnums`,`\\mathbb{N}`),R(`\\Nu`,`\\mathrm{N}`),R(`\\Omicron`,`\\mathrm{O}`),R(`\\plusmn`,`\\pm`),R(`\\rarr`,`\\rightarrow`),R(`\\rArr`,`\\Rightarrow`),R(`\\Rarr`,`\\Rightarrow`),R(`\\real`,`\\Re`),R(`\\reals`,`\\mathbb{R}`),R(`\\Reals`,`\\mathbb{R}`),R(`\\Rho`,`\\mathrm{P}`),R(`\\sdot`,`\\cdot`),R(`\\sect`,`\\S`),R(`\\spades`,`\\spadesuit`),R(`\\sub`,`\\subset`),R(`\\sube`,`\\subseteq`),R(`\\supe`,`\\supseteq`),R(`\\Tau`,`\\mathrm{T}`),R(`\\thetasym`,`\\vartheta`),R(`\\weierp`,`\\wp`),R(`\\Zeta`,`\\mathrm{Z}`),R(`\\argmin`,`\\DOTSB\\operatorname*{arg\\,min}`),R(`\\argmax`,`\\DOTSB\\operatorname*{arg\\,max}`),R(`\\plim`,`\\DOTSB\\mathop{\\operatorname{plim}}\\limits`),R(`\\bra`,`\\mathinner{\\langle{#1}|}`),R(`\\ket`,`\\mathinner{|{#1}\\rangle}`),R(`\\braket`,`\\mathinner{\\langle{#1}\\rangle}`),R(`\\Bra`,`\\left\\langle#1\\right|`),R(`\\Ket`,`\\left|#1\\right\\rangle`),g0=e=>t=>{var n=t.consumeArg().tokens,r=t.consumeArg().tokens,i=t.consumeArg().tokens,a=t.consumeArg().tokens,o=t.macros.get(`|`),s=t.macros.get(`\\|`);t.macros.beginGroup();var c=t=>n=>{e&&(n.macros.set(`|`,o),i.length&&n.macros.set(`\\|`,s));var a=t;return!t&&i.length&&n.future().text===`|`&&(n.popToken(),a=!0),{tokens:a?i:r,numArgs:0}};t.macros.set(`|`,c(!1)),i.length&&t.macros.set(`\\|`,c(!0));var l=t.consumeArg().tokens,u=t.expandTokens([...a,...l,...n]);return t.macros.endGroup(),{tokens:u.reverse(),numArgs:0}},R(`\\bra@ket`,g0(!1)),R(`\\bra@set`,g0(!0)),R(`\\Braket`,`\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}`),R(`\\Set`,`\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}`),R(`\\set`,`\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}`),R(`\\angln`,`{\\angl n}`),R(`\\blue`,`\\textcolor{##6495ed}{#1}`),R(`\\orange`,`\\textcolor{##ffa500}{#1}`),R(`\\pink`,`\\textcolor{##ff00af}{#1}`),R(`\\red`,`\\textcolor{##df0030}{#1}`),R(`\\green`,`\\textcolor{##28ae7b}{#1}`),R(`\\gray`,`\\textcolor{gray}{#1}`),R(`\\purple`,`\\textcolor{##9d38bd}{#1}`),R(`\\blueA`,`\\textcolor{##ccfaff}{#1}`),R(`\\blueB`,`\\textcolor{##80f6ff}{#1}`),R(`\\blueC`,`\\textcolor{##63d9ea}{#1}`),R(`\\blueD`,`\\textcolor{##11accd}{#1}`),R(`\\blueE`,`\\textcolor{##0c7f99}{#1}`),R(`\\tealA`,`\\textcolor{##94fff5}{#1}`),R(`\\tealB`,`\\textcolor{##26edd5}{#1}`),R(`\\tealC`,`\\textcolor{##01d1c1}{#1}`),R(`\\tealD`,`\\textcolor{##01a995}{#1}`),R(`\\tealE`,`\\textcolor{##208170}{#1}`),R(`\\greenA`,`\\textcolor{##b6ffb0}{#1}`),R(`\\greenB`,`\\textcolor{##8af281}{#1}`),R(`\\greenC`,`\\textcolor{##74cf70}{#1}`),R(`\\greenD`,`\\textcolor{##1fab54}{#1}`),R(`\\greenE`,`\\textcolor{##0d923f}{#1}`),R(`\\goldA`,`\\textcolor{##ffd0a9}{#1}`),R(`\\goldB`,`\\textcolor{##ffbb71}{#1}`),R(`\\goldC`,`\\textcolor{##ff9c39}{#1}`),R(`\\goldD`,`\\textcolor{##e07d10}{#1}`),R(`\\goldE`,`\\textcolor{##a75a05}{#1}`),R(`\\redA`,`\\textcolor{##fca9a9}{#1}`),R(`\\redB`,`\\textcolor{##ff8482}{#1}`),R(`\\redC`,`\\textcolor{##f9685d}{#1}`),R(`\\redD`,`\\textcolor{##e84d39}{#1}`),R(`\\redE`,`\\textcolor{##bc2612}{#1}`),R(`\\maroonA`,`\\textcolor{##ffbde0}{#1}`),R(`\\maroonB`,`\\textcolor{##ff92c6}{#1}`),R(`\\maroonC`,`\\textcolor{##ed5fa6}{#1}`),R(`\\maroonD`,`\\textcolor{##ca337c}{#1}`),R(`\\maroonE`,`\\textcolor{##9e034e}{#1}`),R(`\\purpleA`,`\\textcolor{##ddd7ff}{#1}`),R(`\\purpleB`,`\\textcolor{##c6b9fc}{#1}`),R(`\\purpleC`,`\\textcolor{##aa87ff}{#1}`),R(`\\purpleD`,`\\textcolor{##7854ab}{#1}`),R(`\\purpleE`,`\\textcolor{##543b78}{#1}`),R(`\\mintA`,`\\textcolor{##f5f9e8}{#1}`),R(`\\mintB`,`\\textcolor{##edf2df}{#1}`),R(`\\mintC`,`\\textcolor{##e0e5cc}{#1}`),R(`\\grayA`,`\\textcolor{##f6f7f7}{#1}`),R(`\\grayB`,`\\textcolor{##f0f1f2}{#1}`),R(`\\grayC`,`\\textcolor{##e3e5e6}{#1}`),R(`\\grayD`,`\\textcolor{##d6d8da}{#1}`),R(`\\grayE`,`\\textcolor{##babec2}{#1}`),R(`\\grayF`,`\\textcolor{##888d93}{#1}`),R(`\\grayG`,`\\textcolor{##626569}{#1}`),R(`\\grayH`,`\\textcolor{##3b3e40}{#1}`),R(`\\grayI`,`\\textcolor{##21242c}{#1}`),R(`\\kaBlue`,`\\textcolor{##314453}{#1}`),R(`\\kaGreen`,`\\textcolor{##71B307}{#1}`),_0={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},v0=class{constructor(e,t,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new c0(l0,t.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new s0(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var t,n,r;if(e){if(this.consumeSpaces(),this.future().text!==`[`)return null;t=this.popToken();var i=this.consumeArg([`]`]);r=i.tokens,n=i.end}else{var a=this.consumeArg();r=a.tokens,t=a.start,n=a.end}return this.pushToken(new u1(`EOF`,n.loc)),this.pushTokens(r),new u1(``,l1.range(t,n))}consumeSpaces(){for(;this.future().text===` `;)this.stack.pop()}consumeArg(e){var t=[],n=e&&e.length>0;n||this.consumeSpaces();var r=this.future(),i,a=0,o=0;do{if(i=this.popToken(),t.push(i),i.text===`{`)++a;else if(i.text===`}`){if(--a,a===-1)throw new z(`Extra }`,i)}else if(i.text===`EOF`)throw new z(`Unexpected end of input in a macro argument, expected '`+(e&&n?e[o]:`}`)+`'`,i);if(e&&n){if((a===0||a===1&&e[o]===`{`)&&i.text===e[o]){if(++o,o===e.length){t.splice(-o,o);break}}else o=0}}while(a!==0||n);return r.text===`{`&&t[t.length-1].text===`}`&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:r,end:i}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new z(`The length of delimiters doesn't match the number of args!`);for(var n=t[0],r=0;r<n.length;r++){var i=this.popToken();if(n[r]!==i.text)throw new z(`Use of the macro doesn't match its definition`,i)}}for(var a=[],o=0;o<e;o++)a.push(this.consumeArg(t&&t[o+1]).tokens);return a}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new z(`Too many expansions: infinite loop or need to increase maxExpand setting`)}expandOnce(e){var t=this.popToken(),n=t.text,r=t.noexpand?null:this._getExpansion(n);if(r==null||e&&r.unexpandable){if(e&&r==null&&n[0]===`\\`&&!this.isDefined(n))throw new z(`Undefined control sequence: `+n);return this.pushToken(t),!1}this.countExpansion(1);var i=r.tokens,a=this.consumeArgs(r.numArgs,r.delimiters);if(r.numArgs){i=i.slice();for(var o=i.length-1;o>=0;--o){var s=i[o];if(s.text===`#`){if(o===0)throw new z(`Incomplete placeholder at end of macro body`,s);if(s=i[--o],s.text===`#`)i.splice(o+1,1);else if(/^[1-9]$/.test(s.text))i.splice(o,2,...a[s.text-1]);else throw new z(`Not a valid argument number`,s)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text=`\\relax`),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new u1(e)]):void 0}expandTokens(e){var t=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var r=this.stack.pop();r.treatAsRelax&&=(r.noexpand=!1,!1),t.push(r)}return this.countExpansion(t.length),t}expandMacroAsText(e){var t=this.expandMacro(e);return t&&t.map(e=>e.text).join(``)}_getExpansion(e){var t=this.macros.get(e);if(t==null)return t;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var r=typeof t==`function`?t(this):t;if(typeof r==`string`){var i=0;if(r.includes(`#`))for(var a=r.replace(/##/g,``);a.includes(`#`+(i+1));)++i;for(var o=new s0(r,this.settings),s=[],c=o.lex();c.text!==`EOF`;)s.push(c),c=o.lex();return s.reverse(),{tokens:s,numArgs:i}}return r}isDefined(e){return this.macros.has(e)||Object.prototype.hasOwnProperty.call(Q1,e)||Object.prototype.hasOwnProperty.call(gh.math,e)||Object.prototype.hasOwnProperty.call(gh.text,e)||Object.prototype.hasOwnProperty.call(_0,e)}isExpandable(e){var t=this.macros.get(e);return t==null?Object.prototype.hasOwnProperty.call(Q1,e)&&!Q1[e].primitive:typeof t==`string`||typeof t==`function`||!t.unexpandable}},y0=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,b0=Object.freeze({"₊":`+`,"₋":`-`,"₌":`=`,"₍":`(`,"₎":`)`,"₀":`0`,"₁":`1`,"₂":`2`,"₃":`3`,"₄":`4`,"₅":`5`,"₆":`6`,"₇":`7`,"₈":`8`,"₉":`9`,ₐ:`a`,ₑ:`e`,ₕ:`h`,ᵢ:`i`,ⱼ:`j`,ₖ:`k`,ₗ:`l`,ₘ:`m`,ₙ:`n`,ₒ:`o`,ₚ:`p`,ᵣ:`r`,ₛ:`s`,ₜ:`t`,ᵤ:`u`,ᵥ:`v`,ₓ:`x`,ᵦ:`β`,ᵧ:`γ`,ᵨ:`ρ`,ᵩ:`ϕ`,ᵪ:`χ`,"⁺":`+`,"⁻":`-`,"⁼":`=`,"⁽":`(`,"⁾":`)`,"⁰":`0`,"¹":`1`,"²":`2`,"³":`3`,"⁴":`4`,"⁵":`5`,"⁶":`6`,"⁷":`7`,"⁸":`8`,"⁹":`9`,ᴬ:`A`,ᴮ:`B`,ᴰ:`D`,ᴱ:`E`,ᴳ:`G`,ᴴ:`H`,ᴵ:`I`,ᴶ:`J`,ᴷ:`K`,ᴸ:`L`,ᴹ:`M`,ᴺ:`N`,ᴼ:`O`,ᴾ:`P`,ᴿ:`R`,ᵀ:`T`,ᵁ:`U`,ⱽ:`V`,ᵂ:`W`,ᵃ:`a`,ᵇ:`b`,ᶜ:`c`,ᵈ:`d`,ᵉ:`e`,ᶠ:`f`,ᵍ:`g`,ʰ:`h`,ⁱ:`i`,ʲ:`j`,ᵏ:`k`,ˡ:`l`,ᵐ:`m`,ⁿ:`n`,ᵒ:`o`,ᵖ:`p`,ʳ:`r`,ˢ:`s`,ᵗ:`t`,ᵘ:`u`,ᵛ:`v`,ʷ:`w`,ˣ:`x`,ʸ:`y`,ᶻ:`z`,ᵝ:`β`,ᵞ:`γ`,ᵟ:`δ`,ᵠ:`ϕ`,ᵡ:`χ`,ᶿ:`θ`}),x0={"́":{text:`\\'`,math:`\\acute`},"̀":{text:"\\`",math:`\\grave`},"̈":{text:`\\"`,math:`\\ddot`},"̃":{text:`\\~`,math:`\\tilde`},"̄":{text:`\\=`,math:`\\bar`},"̆":{text:`\\u`,math:`\\breve`},"̌":{text:`\\v`,math:`\\check`},"̂":{text:`\\^`,math:`\\hat`},"̇":{text:`\\.`,math:`\\dot`},"̊":{text:`\\r`,math:`\\mathring`},"̋":{text:`\\H`},"̧":{text:`\\c`}},S0={á:`á`,à:`à`,ä:`ä`,ǟ:`ǟ`,ã:`ã`,ā:`ā`,ă:`ă`,ắ:`ắ`,ằ:`ằ`,ẵ:`ẵ`,ǎ:`ǎ`,â:`â`,ấ:`ấ`,ầ:`ầ`,ẫ:`ẫ`,ȧ:`ȧ`,ǡ:`ǡ`,å:`å`,ǻ:`ǻ`,ḃ:`ḃ`,ć:`ć`,ḉ:`ḉ`,č:`č`,ĉ:`ĉ`,ċ:`ċ`,ç:`ç`,ď:`ď`,ḋ:`ḋ`,ḑ:`ḑ`,é:`é`,è:`è`,ë:`ë`,ẽ:`ẽ`,ē:`ē`,ḗ:`ḗ`,ḕ:`ḕ`,ĕ:`ĕ`,ḝ:`ḝ`,ě:`ě`,ê:`ê`,ế:`ế`,ề:`ề`,ễ:`ễ`,ė:`ė`,ȩ:`ȩ`,ḟ:`ḟ`,ǵ:`ǵ`,ḡ:`ḡ`,ğ:`ğ`,ǧ:`ǧ`,ĝ:`ĝ`,ġ:`ġ`,ģ:`ģ`,ḧ:`ḧ`,ȟ:`ȟ`,ĥ:`ĥ`,ḣ:`ḣ`,ḩ:`ḩ`,í:`í`,ì:`ì`,ï:`ï`,ḯ:`ḯ`,ĩ:`ĩ`,ī:`ī`,ĭ:`ĭ`,ǐ:`ǐ`,î:`î`,ǰ:`ǰ`,ĵ:`ĵ`,ḱ:`ḱ`,ǩ:`ǩ`,ķ:`ķ`,ĺ:`ĺ`,ľ:`ľ`,ļ:`ļ`,ḿ:`ḿ`,ṁ:`ṁ`,ń:`ń`,ǹ:`ǹ`,ñ:`ñ`,ň:`ň`,ṅ:`ṅ`,ņ:`ņ`,ó:`ó`,ò:`ò`,ö:`ö`,ȫ:`ȫ`,õ:`õ`,ṍ:`ṍ`,ṏ:`ṏ`,ȭ:`ȭ`,ō:`ō`,ṓ:`ṓ`,ṑ:`ṑ`,ŏ:`ŏ`,ǒ:`ǒ`,ô:`ô`,ố:`ố`,ồ:`ồ`,ỗ:`ỗ`,ȯ:`ȯ`,ȱ:`ȱ`,ő:`ő`,ṕ:`ṕ`,ṗ:`ṗ`,ŕ:`ŕ`,ř:`ř`,ṙ:`ṙ`,ŗ:`ŗ`,ś:`ś`,ṥ:`ṥ`,š:`š`,ṧ:`ṧ`,ŝ:`ŝ`,ṡ:`ṡ`,ş:`ş`,ẗ:`ẗ`,ť:`ť`,ṫ:`ṫ`,ţ:`ţ`,ú:`ú`,ù:`ù`,ü:`ü`,ǘ:`ǘ`,ǜ:`ǜ`,ǖ:`ǖ`,ǚ:`ǚ`,ũ:`ũ`,ṹ:`ṹ`,ū:`ū`,ṻ:`ṻ`,ŭ:`ŭ`,ǔ:`ǔ`,û:`û`,ů:`ů`,ű:`ű`,ṽ:`ṽ`,ẃ:`ẃ`,ẁ:`ẁ`,ẅ:`ẅ`,ŵ:`ŵ`,ẇ:`ẇ`,ẘ:`ẘ`,ẍ:`ẍ`,ẋ:`ẋ`,ý:`ý`,ỳ:`ỳ`,ÿ:`ÿ`,ỹ:`ỹ`,ȳ:`ȳ`,ŷ:`ŷ`,ẏ:`ẏ`,ẙ:`ẙ`,ź:`ź`,ž:`ž`,ẑ:`ẑ`,ż:`ż`,Á:`Á`,À:`À`,Ä:`Ä`,Ǟ:`Ǟ`,Ã:`Ã`,Ā:`Ā`,Ă:`Ă`,Ắ:`Ắ`,Ằ:`Ằ`,Ẵ:`Ẵ`,Ǎ:`Ǎ`,Â:`Â`,Ấ:`Ấ`,Ầ:`Ầ`,Ẫ:`Ẫ`,Ȧ:`Ȧ`,Ǡ:`Ǡ`,Å:`Å`,Ǻ:`Ǻ`,Ḃ:`Ḃ`,Ć:`Ć`,Ḉ:`Ḉ`,Č:`Č`,Ĉ:`Ĉ`,Ċ:`Ċ`,Ç:`Ç`,Ď:`Ď`,Ḋ:`Ḋ`,Ḑ:`Ḑ`,É:`É`,È:`È`,Ë:`Ë`,Ẽ:`Ẽ`,Ē:`Ē`,Ḗ:`Ḗ`,Ḕ:`Ḕ`,Ĕ:`Ĕ`,Ḝ:`Ḝ`,Ě:`Ě`,Ê:`Ê`,Ế:`Ế`,Ề:`Ề`,Ễ:`Ễ`,Ė:`Ė`,Ȩ:`Ȩ`,Ḟ:`Ḟ`,Ǵ:`Ǵ`,Ḡ:`Ḡ`,Ğ:`Ğ`,Ǧ:`Ǧ`,Ĝ:`Ĝ`,Ġ:`Ġ`,Ģ:`Ģ`,Ḧ:`Ḧ`,Ȟ:`Ȟ`,Ĥ:`Ĥ`,Ḣ:`Ḣ`,Ḩ:`Ḩ`,Í:`Í`,Ì:`Ì`,Ï:`Ï`,Ḯ:`Ḯ`,Ĩ:`Ĩ`,Ī:`Ī`,Ĭ:`Ĭ`,Ǐ:`Ǐ`,Î:`Î`,İ:`İ`,Ĵ:`Ĵ`,Ḱ:`Ḱ`,Ǩ:`Ǩ`,Ķ:`Ķ`,Ĺ:`Ĺ`,Ľ:`Ľ`,Ļ:`Ļ`,Ḿ:`Ḿ`,Ṁ:`Ṁ`,Ń:`Ń`,Ǹ:`Ǹ`,Ñ:`Ñ`,Ň:`Ň`,Ṅ:`Ṅ`,Ņ:`Ņ`,Ó:`Ó`,Ò:`Ò`,Ö:`Ö`,Ȫ:`Ȫ`,Õ:`Õ`,Ṍ:`Ṍ`,Ṏ:`Ṏ`,Ȭ:`Ȭ`,Ō:`Ō`,Ṓ:`Ṓ`,Ṑ:`Ṑ`,Ŏ:`Ŏ`,Ǒ:`Ǒ`,Ô:`Ô`,Ố:`Ố`,Ồ:`Ồ`,Ỗ:`Ỗ`,Ȯ:`Ȯ`,Ȱ:`Ȱ`,Ő:`Ő`,Ṕ:`Ṕ`,Ṗ:`Ṗ`,Ŕ:`Ŕ`,Ř:`Ř`,Ṙ:`Ṙ`,Ŗ:`Ŗ`,Ś:`Ś`,Ṥ:`Ṥ`,Š:`Š`,Ṧ:`Ṧ`,Ŝ:`Ŝ`,Ṡ:`Ṡ`,Ş:`Ş`,Ť:`Ť`,Ṫ:`Ṫ`,Ţ:`Ţ`,Ú:`Ú`,Ù:`Ù`,Ü:`Ü`,Ǘ:`Ǘ`,Ǜ:`Ǜ`,Ǖ:`Ǖ`,Ǚ:`Ǚ`,Ũ:`Ũ`,Ṹ:`Ṹ`,Ū:`Ū`,Ṻ:`Ṻ`,Ŭ:`Ŭ`,Ǔ:`Ǔ`,Û:`Û`,Ů:`Ů`,Ű:`Ű`,Ṽ:`Ṽ`,Ẃ:`Ẃ`,Ẁ:`Ẁ`,Ẅ:`Ẅ`,Ŵ:`Ŵ`,Ẇ:`Ẇ`,Ẍ:`Ẍ`,Ẋ:`Ẋ`,Ý:`Ý`,Ỳ:`Ỳ`,Ÿ:`Ÿ`,Ỹ:`Ỹ`,Ȳ:`Ȳ`,Ŷ:`Ŷ`,Ẏ:`Ẏ`,Ź:`Ź`,Ž:`Ž`,Ẑ:`Ẑ`,Ż:`Ż`,ά:`ά`,ὰ:`ὰ`,ᾱ:`ᾱ`,ᾰ:`ᾰ`,έ:`έ`,ὲ:`ὲ`,ή:`ή`,ὴ:`ὴ`,ί:`ί`,ὶ:`ὶ`,ϊ:`ϊ`,ΐ:`ΐ`,ῒ:`ῒ`,ῑ:`ῑ`,ῐ:`ῐ`,ό:`ό`,ὸ:`ὸ`,ύ:`ύ`,ὺ:`ὺ`,ϋ:`ϋ`,ΰ:`ΰ`,ῢ:`ῢ`,ῡ:`ῡ`,ῠ:`ῠ`,ώ:`ώ`,ὼ:`ὼ`,Ύ:`Ύ`,Ὺ:`Ὺ`,Ϋ:`Ϋ`,Ῡ:`Ῡ`,Ῠ:`Ῠ`,Ώ:`Ώ`,Ὼ:`Ὼ`},C0=class e{constructor(e,t){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode=`math`,this.gullet=new v0(e,t,this.mode),this.settings=t,this.leftrightDepth=0,this.nextToken=null}expect(e,t){if(t===void 0&&(t=!0),this.fetch().text!==e)throw new z(`Expected '`+e+`', got '`+this.fetch().text+`'`,this.fetch());t&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken??=this.gullet.expandNextToken(),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set(`\\color`,`\\textcolor`);try{var e=this.parseExpression(!1);return this.expect(`EOF`),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var t=this.nextToken;this.consume(),this.gullet.pushToken(new u1(`}`)),this.gullet.pushTokens(e);var n=this.parseExpression(!1);return this.expect(`}`),this.nextToken=t,n}parseExpression(t,n){for(var r=[];;){this.mode===`math`&&this.consumeSpaces();var i=this.fetch();if(e.endOfExpression.has(i.text)||n&&i.text===n||t&&Q1[i.text]&&Q1[i.text].infix)break;var a=this.parseAtom(n);if(!a)break;a.type!==`internal`&&r.push(a)}return this.mode===`text`&&this.formLigatures(r),this.handleInfixNodes(r)}handleInfixNodes(e){for(var t=-1,n,r=0;r<e.length;r++){var i=e[r];if(i.type===`infix`){if(t!==-1)throw new z(`only one infix operator per group`,i.token);t=r,n=i.replaceWith}}if(t!==-1&&n){var a,o,s=e.slice(0,t),c=e.slice(t+1);return a=s.length===1&&s[0].type===`ordgroup`?s[0]:{type:`ordgroup`,mode:this.mode,body:s},o=c.length===1&&c[0].type===`ordgroup`?c[0]:{type:`ordgroup`,mode:this.mode,body:c},[n===`\\\\abovefrac`?this.callFunction(n,[a,e[t],o],[]):this.callFunction(n,[a,o],[])]}return e}handleSupSubscript(e){var t=this.fetch(),n=t.text;this.consume(),this.consumeSpaces();var r;do r=this.parseGroup(e);while(r?.type===`internal`);if(!r)throw new z(`Expected group after '`+n+`'`,t);return r}formatUnsupportedCmd(e){for(var t=[],n=0;n<e.length;n++)t.push({type:`textord`,mode:`text`,text:e[n]});var r={type:`text`,mode:this.mode,body:t};return{type:`color`,mode:this.mode,color:this.settings.errorColor,body:[r]}}parseAtom(e){var t=this.parseGroup(`atom`,e);if(t?.type===`internal`||this.mode===`text`)return t;for(var n,r;;){this.consumeSpaces();var i=this.fetch();if(i.text===`\\limits`||i.text===`\\nolimits`){if(t&&t.type===`op`)t.limits=i.text===`\\limits`,t.alwaysHandleSupSub=!0;else if(t&&t.type===`operatorname`)t.alwaysHandleSupSub&&(t.limits=i.text===`\\limits`);else throw new z(`Limit controls must follow a math operator`,i);this.consume()}else if(i.text===`^`){if(n)throw new z(`Double superscript`,i);n=this.handleSupSubscript(`superscript`)}else if(i.text===`_`){if(r)throw new z(`Double subscript`,i);r=this.handleSupSubscript(`subscript`)}else if(i.text===`'`){if(n)throw new z(`Double superscript`,i);var a={type:`textord`,mode:this.mode,text:`\\prime`},o=[a];for(this.consume();this.fetch().text===`'`;)o.push(a),this.consume();this.fetch().text===`^`&&o.push(this.handleSupSubscript(`superscript`)),n={type:`ordgroup`,mode:this.mode,body:o}}else if(b0[i.text]){var s=y0.test(i.text),c=[];for(c.push(new u1(b0[i.text])),this.consume();;){var l=this.fetch().text;if(!b0[l]||y0.test(l)!==s)break;c.unshift(new u1(b0[l])),this.consume()}var u=this.subparse(c);s?r={type:`ordgroup`,mode:`math`,body:u}:n={type:`ordgroup`,mode:`math`,body:u}}else break}return n&&r?{type:`supsub`,mode:this.mode,base:t,sup:n,sub:r}:n?{type:`supsub`,mode:this.mode,base:t,sup:n}:r?{type:`supsub`,mode:this.mode,base:t,sub:r}:t}parseFunction(e,t){var n=this.fetch(),r=n.text,i=Q1[r];if(!i)return null;if(this.consume(),t&&t!==`atom`&&!i.allowedInArgument)throw new z(`Got function '`+r+`' with no arguments`+(t?` as `+t:``),n);if(this.mode===`text`&&!i.allowedInText)throw new z(`Can't use function '`+r+`' in text mode`,n);if(this.mode===`math`&&i.allowedInMath===!1)throw new z(`Can't use function '`+r+`' in math mode`,n);var a=this.parseArguments(r,i),o=a.args,s=a.optArgs;return this.callFunction(r,o,s,n,e)}callFunction(e,t,n,r,i){var a={funcName:e,parser:this,token:r,breakOnTokenText:i},o=Q1[e];if(o&&o.handler)return o.handler(a,t,n);throw new z(`No function handler for `+e)}parseArguments(e,t){var n=t.numOptionalArgs??0,r=t.numArgs+n;if(r===0)return{args:[],optArgs:[]};for(var i=[],a=[],o=0;o<r;o++){var s=t.argTypes?.[o],c=o<n;(`primitive`in t&&t.primitive&&s==null||t.type===`sqrt`&&o===1&&a[0]==null)&&(s=`primitive`);var l=this.parseGroupOfType(`argument to '`+e+`'`,s,c);if(c)a.push(l);else if(l!=null)i.push(l);else throw new z(`Null argument, please report this as a bug`)}return{args:i,optArgs:a}}parseGroupOfType(e,t,n){switch(t){case`color`:return this.parseColorGroup(n);case`size`:return this.parseSizeGroup(n);case`url`:return this.parseUrlGroup(n);case`math`:case`text`:return this.parseArgumentGroup(n,t);case`hbox`:var r=this.parseArgumentGroup(n,`text`);return r==null?null:{type:`styling`,mode:r.mode,body:[r],style:`text`,resetFont:!0};case`raw`:this.gullet.consumeSpaces();var i=this.gullet.lexer.catcodes[`%`];this.gullet.lexer.setCatcode(`%`,12);var a=this.parseStringGroup(n);return this.gullet.lexer.setCatcode(`%`,i),a==null?null:{type:`raw`,mode:`text`,string:a.text};case`primitive`:if(n)throw new z(`A primitive argument cannot be optional`);var o=this.parseGroup(e);if(o==null)throw new z(`Expected group as `+e,this.fetch());return o;case`original`:case void 0:return this.parseArgumentGroup(n);default:throw new z(`Unknown group type as `+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===` `;)this.consume()}parseStringGroup(e){var t=this.gullet.scanArgument(e);if(t==null)return null;for(var n=``,r;(r=this.fetch()).text!==`EOF`;)n+=r.text,this.consume();return this.consume(),t.text=n,t}parseRegexGroup(e,t){for(var n=this.fetch(),r=n,i=``,a;(a=this.fetch()).text!==`EOF`&&e.test(i+a.text);)r=a,i+=r.text,this.consume();if(i===``)throw new z(`Invalid `+t+`: '`+n.text+`'`,n);return n.range(r,i)}parseColorGroup(e){var t=this.parseStringGroup(e);if(t==null)return null;var n=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(t.text);if(!n)throw new z(`Invalid color: '`+t.text+`'`,t);var r=n[0];return/^[0-9a-f]{6}$/i.test(r)&&(r=`#`+r),{type:`color-token`,mode:this.mode,color:r}}parseSizeGroup(e){var t,n=!1;if(this.gullet.consumeSpaces(),t=!e&&this.gullet.future().text!==`{`?this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,`size`):this.parseStringGroup(e),!t)return null;!e&&t.text.length===0&&(t.text=`0pt`,n=!0);var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t.text);if(!r)throw new z(`Invalid size: '`+t.text+`'`,t);var i={number:+(r[1]+r[2]),unit:r[3]};if(!Ym(i))throw new z(`Invalid unit: '`+i.unit+`'`,t);return{type:`size`,mode:this.mode,value:i,isBlank:n}}parseUrlGroup(e){var t=this.gullet.lexer.catcodes[`%`],n=this.gullet.lexer.catcodes[`~`];this.gullet.lexer.setCatcode(`%`,13),this.gullet.lexer.setCatcode(`~`,12);var r=this.parseStringGroup(e);if(this.gullet.lexer.setCatcode(`%`,t),this.gullet.lexer.setCatcode(`~`,n),r==null)return null;var i=r.text.replace(/\\([#$%&~_^{}])/g,`$1`);return{type:`url`,mode:this.mode,url:i}}parseArgumentGroup(e,t){var n=this.gullet.scanArgument(e);if(n==null)return null;var r=this.mode;t&&this.switchMode(t),this.gullet.beginGroup();var i=this.parseExpression(!1,`EOF`);this.expect(`EOF`),this.gullet.endGroup();var a={type:`ordgroup`,mode:this.mode,loc:n.loc,body:i};return t&&this.switchMode(r),a}parseGroup(e,t){var n=this.fetch(),r=n.text,i;if(r===`{`||r===`\\begingroup`){this.consume();var a=r===`{`?`}`:`\\endgroup`;this.gullet.beginGroup();var o=this.parseExpression(!1,a),s=this.fetch();this.expect(a),this.gullet.endGroup(),i={type:`ordgroup`,mode:this.mode,loc:l1.range(n,s),body:o,semisimple:r===`\\begingroup`||void 0}}else if(i=this.parseFunction(t,e)||this.parseSymbol(),i==null&&r[0]===`\\`&&!Object.prototype.hasOwnProperty.call(_0,r)){if(this.settings.throwOnError)throw new z(`Undefined control sequence: `+r,n);i=this.formatUnsupportedCmd(r),this.consume()}return i}formLigatures(e){for(var t=e.length-1,n=0;n<t;++n){var r=e[n];if(r.type===`textord`){var i=r.text,a=e[n+1];if(a&&a.type===`textord`){if(i===`-`&&a.text===`-`){var o=e[n+2];n+1<t&&o&&o.type===`textord`&&o.text===`-`?(e.splice(n,3,{type:`textord`,mode:`text`,loc:l1.range(r,o),text:`---`}),t-=2):(e.splice(n,2,{type:`textord`,mode:`text`,loc:l1.range(r,a),text:`--`}),--t)}(i===`'`||i==="`")&&a.text===i&&(e.splice(n,2,{type:`textord`,mode:`text`,loc:l1.range(r,a),text:i+i}),--t)}}}}parseSymbol(){var e=this.fetch(),t=e.text;if(/^\\verb[^a-zA-Z]/.test(t)){this.consume();var n=t.slice(5),r=n.charAt(0)===`*`;if(r&&(n=n.slice(1)),n.length<2||n.charAt(0)!==n.slice(-1))throw new z(`\\verb assertion failed --
                    please report what input caused this bug`);return n=n.slice(1,-1),{type:`verb`,mode:`text`,body:n,star:r}}Object.prototype.hasOwnProperty.call(S0,t[0])&&!gh[this.mode][t[0]]&&(this.settings.strict&&this.mode===`math`&&zp({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Accented Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e}),t=S0[t[0]]+t.slice(1));var i=a0.exec(t);i&&(t=t.substring(0,i.index),t===`i`?t=`ı`:t===`j`&&(t=`ȷ`));var a;if(gh[this.mode][t]){this.settings.strict&&this.mode===`math`&&Rh.includes(t)&&zp({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Latin-1/Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e});var o=gh[this.mode][t].group,s=l1.range(e);a=Up(o)?{type:`atom`,mode:this.mode,family:o,loc:s,text:t}:{type:o,mode:this.mode,loc:s,text:t}}else if(t.charCodeAt(0)>=128)this.settings.strict&&(Np(t.charCodeAt(0))?this.mode===`math`&&zp({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e}):zp({strict:this.settings.strict,errorCode:`unknownSymbol`,errorMsg:`Unrecognized Unicode character "`+t[0]+`" (`+t.charCodeAt(0)+`)`,report:!0,token:e})),a={type:`textord`,mode:`text`,loc:l1.range(e),text:t};else return null;if(this.consume(),i)for(var c=0;c<i[0].length;c++){var l=i[0][c];if(!x0[l])throw new z(`Unknown accent ' `+l+`'`,e);var u=x0[l][this.mode]||x0[l].text;if(!u)throw new z(`Accent `+l+` unsupported in `+this.mode+` mode`,e);a={type:`accent`,mode:this.mode,loc:l1.range(e),label:u,isStretchy:!1,isShifty:!0,base:a}}return a}},C0.endOfExpression=new Set([`}`,`\\endgroup`,`\\end`,`\\right`,`&`]),typeof document<`u`&&document.compatMode!==`CSS1Compat`&&typeof console<`u`&&console.warn(`Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype.`)})))()}function T0(){return(T0=e((()=>{w0()})))()}function E0(){return(E0=e((()=>{w0()})))()}var D0,O0,k0;function A0(){return(A0=e((()=>{hd(),jp(),T0(),E0(),D0=`data-language`,O0=/^[\w.+#-]+$/,k0=e=>{let t=String(e||``).trim().split(/\s+/)[0]||``;return O0.test(t)?t:``}})))()}function j0(){return(j0=e((()=>{lt(),Gn(),Ys(),yc(),Sc(),Tc(),wt(),zt(),On(),Io(),yl(),bl(),xl(),Sl(),Cl(),A0()})))()}function M0(){return{...N0}}var N0;function P0(){return(P0=e((()=>{fc(),j0(),N0={loadStyles:!0,includeGlobalNativeControlStyles:!1,styleVariant:`veela-basic`},(async()=>{let e=M0();e.loadStyles!==!1&&await dc({includeGlobalNativeControls:e.includeGlobalNativeControlStyles===!0})})()?.catch?.(()=>void 0)})))()}export{wt as C,at as D,lt as E,ot as O,zt as S,st as T,jn as _,Ys as a,On as b,Zi as c,fr as d,Bn as f,Mn as g,Nn as h,k0 as i,pr as l,Gn as m,D0 as n,Vs as o,Ln as p,A0 as r,fa as s,P0 as t,Hr as u,Hn as v,_t as w,bn as x,Pn as y};