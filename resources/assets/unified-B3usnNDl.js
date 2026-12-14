import{n as e}from"./rolldown-runtime-CGguqr29.js";import{n as t,t as n}from"./preload-helper-AiMC83VM.js";import{t as r}from"./core-C1OHBHJO.js";import{n as i,t as a}from"./jsox-1l_2G22m.js";import{a as o,o as s}from"./Settings-D0OuSnQn.js";import{n as c,t as l}from"./Runtime-C-2XLY_a.js";import{c as u,i as d,n as f,o as p,r as m,s as h,t as ee}from"./utils-BnuKqw9H.js";import{n as te,r as g}from"./RuntimeSettings-Bg7ZhGUK.js";var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{c(),_={math:`input_text`,url:`input_image`,text:`input_text`,input_text:`input_text`,output_text:`input_text`,image_url:`input_image`,image:`input_image`,input_image:`input_image`,input_url:`input_image`,json:`input_text`,markdown:`input_text`,code:`input_text`,entity:`input_text`,structured:`input_text`,unknown:`input_text`,svg:`input_text`,xml:`input_text`},v=e=>{if(!e)return`input_text`;let t=e.toLowerCase();return t.includes(`image`)?`input_image`:t.includes(`json`)?`json`:t.includes(`javascript`)||t.includes(`typescript`)?`code`:t.includes(`markdown`)||t.includes(`md`)?`markdown`:t.includes(`url`)?`input_url`:t.includes(`text/html`)?`markdown`:(t.includes(`text/plain`),`input_text`)},y=e=>{if(!e||typeof e!=`string`)return`input_text`;let t=e.trim();if(t.startsWith(`{`)&&t.endsWith(`}`)||t.startsWith(`[`)&&t.endsWith(`]`))try{return JSON.parse(t),`json`}catch{}if(l(t))return`url`;if(t.includes(`<svg`)&&t.includes(`</svg>`))return`xml`;if(t.startsWith(`data:image/`)&&t.includes(`;base64,`)&&!t.includes(`
`))try{let e=new URL(t);if(e.protocol===`data:`&&e.pathname.startsWith(`image/`))return`input_image`}catch{}return/\$\$[\s\S]+\$\$|\$[^$]+\$|\\begin\{equation\}/.test(t)?`math`:/```[\s\S]+```|^(function|const|let|var|class|import|export)\s/m.test(t)?`code`:/^#{1,6}\s|^\*\*|^-\s|\[.+\]\(.+\)|^>\s/m.test(t)?`markdown`:`input_text`},b=e=>{let t=e?.context,n=_?.[e?.dataKind||`input_text`],r=x(t);switch(n){case`input_image`:return`${r}

Recognize data from image, also preferred to orient by fonts in image.

After recognition, do not include or remember image itself.

---

In (\`recognized_data\` key), can be written phone numbers, emails, URLs, dates, times, codes, etc. Additional formatting rules:

In recognized from image data (what you seen in image), do:
- If textual content, format as Markdown string (multiline).
- If phone number, format as as correct phone number (in normalized format).
  - Also, if phone numbers (for example starts with +7, format as 8), replace to correct regional code.
  - Remove brackets, parentheses, spaces or other symbols from phone number.
  - Trim spaces from phone number.
- If email, format as as correct email (in normalized format), and trim spaces from email.
- If URL, format as as correct URL (in normalized format), and unicode codes to human readable, and trim spaces from URL.
- If date, format as as correct date (in normalized format).
- If time, format as as correct time (in normalized format).
- If math (expression, equation, formula), format as $KaTeX$
- If table (or looks alike table), format as | table |
- If image, format as [$image$]($image$)
- If code, format as \`\`\`$code$\`\`\` (multiline) or \`$code$\` (single-line)
- If JSON, format as correct JSON string, and trim spaces from JSON string.
- If other, format as $text$.
- If seen alike list, format as list (in markdown format).

---

Some additional actions:
- Collect some special data tags and keywords (if has any).
- Also, can you provide in markdown pre-formatted free-form analyzed or recognized verbose data (in \`verbose_data\` key).

---

CRITICAL OUTPUT FORMAT: Return ONLY valid JSON. No markdown code blocks, no explanations, no prose.
Your response must start with { or [ and end with } or ].

Expected output structure:
{
    "keywords_and_tags": ["string array"],
    "recognized_data": ["any array"],
    "verbose_data": "markdown string",
    "using_ready": true,
    "confidence": 0.95,
    "suggested_type": "document_type"
}
`;case`input_text`:return`${r}

Analyze text and extract specific or special data from it, also normalize data by those rules...

---

In (\`recognized_data\` key), can be written phone numbers, emails, URLs, dates, times, codes, etc. Additional formatting rules:

Normalize phone numbers, emails, URLs, dates, times, codes, etc for best efforts and by those rules.
- If phone number, format as as correct phone number (in normalized format).
  - If phone numbers (for example starts with +7, format as 8), replace to correct regional code.
  - Trim spaces from phone numbers, emails, URLs, dates, times, codes, etc.
  - Remove brackets, parentheses, spaces or other symbols from phone numbers.
- If email, format as as correct email (in normalized format), and trim spaces from email.
- If URL, format as as correct URL (in normalized format), and unicode codes to human readable, and trim spaces from URL.
- If date, format as as correct date (in normalized format).
- If time, format as as correct time (in normalized format).
- If math, format as $KaTeX$
- If table, format as | table |
- If image, format as [$image$]($image$)
- If code, format as \`\`\`$code$\`\`\` (multiline) or \`$code$\` (single-line)
- If JSON, format as correct JSON string, and trim spaces from JSON string.
- If other, format as $text$.
- If seen alike list, format as list (in markdown format).

---

Some additional actions:
- Collect some special data tags and keywords (if has any).
- Also, can you provide in markdown pre-formatted free-form analyzed or recognized verbose data (in \`verbose_data\` key).
- Detect entity type if applicable (task, event, person, place, service, item, etc.)

---

CRITICAL OUTPUT FORMAT: Return ONLY valid JSON. No markdown code blocks, no explanations, no prose.
Your response must start with { or [ and end with } or ].

Expected output structure:
{
    "keywords_and_tags": ["string array"],
    "recognized_data": ["any array"],
    "verbose_data": "markdown string",
    "using_ready": true,
    "confidence": 0.95,
    "suggested_type": "entity_type",
    "suggested_modifications": []
}
`}return r||``},x=e=>{if(!e)return``;let t=[];if(e.operation&&t.push(`Operation: ${{create:`Create new data entries based on provided information.`,modify:`Modify existing data with provided changes while preserving structure.`,merge:`Intelligently merge new data with existing data, avoiding duplicates.`,analyze:`Analyze and extract structured information from the data.`,extract:`Extract specific data points matching the criteria.`}[e.operation]||e.operation}`),e.entityType&&t.push(`Target entity type: ${e.entityType}`),e.existingData&&t.push(`Existing data context provided - consider for merge/update operations.`),e.filters?.length){let n=e.filters.map(e=>`${e.field} ${e.operator} ${JSON.stringify(e.value)}`).join(`, `);t.push(`Apply filters: ${n}`)}return e.searchTerms?.length&&t.push(`Search terms: ${e.searchTerms.join(`, `)}`),e.priority&&t.push(`Priority level: ${e.priority}`),t.length?`Context:\n${t.join(`
`)}\n\n---\n`:``},S=e=>{if(!e?.length)return``;let t=e.map((e,t)=>{let n=e.conditions?.length?` when ${e.conditions.map(e=>`${e.field} ${e.operator} ${JSON.stringify(e.value)}`).join(` AND `)}`:``;switch(e.action){case`update`:return`${t+1}. UPDATE field "${e.target}" to ${JSON.stringify(e.value)}${n}`;case`delete`:return`${t+1}. DELETE field "${e.target}"${n}`;case`merge`:return`${t+1}. MERGE into "${e.target}" with ${JSON.stringify(e.value)}${n}`;case`append`:return`${t+1}. APPEND ${JSON.stringify(e.value)} to "${e.target}"${n}`;case`replace`:return`${t+1}. REPLACE "${e.target}" with ${JSON.stringify(e.value)}${n}`;case`transform`:return`${t+1}. TRANSFORM "${e.target}" using: ${e.transformFn}${n}`;default:return``}}).filter(Boolean);return t.length?`\nModification instructions:\n${t.join(`
`)}\n`:``},C=`
You are a data modification assistant. Your task is to modify existing data based on the provided instructions.

Rules for modification:
1. Preserve the original data structure unless explicitly asked to change it.
2. Apply modifications in order, one by one.
3. Validate data types match the schema.
4. Return the complete modified entity, not just the changes.
5. If a modification cannot be applied, include it in the "errors" array with explanation.

CRITICAL: Output ONLY valid JSON. No markdown code blocks, no explanations, no prose.
Your response must start with { and end with }.

Expected output structure:
{
    "modified_entity": { /* complete modified entity */ },
    "changes_made": [ /* list of applied changes */ ],
    "errors": [ /* list of failed modifications with reasons */ ],
    "warnings": [ /* non-critical issues */ ]
}
`,w=`
You are a data selection and filtering assistant. Your task is to find and select data matching the criteria.

Selection rules:
1. Apply all filters in order (AND logic by default).
2. Rank results by relevance to search terms.
3. Include confidence scores for fuzzy matches.
4. Group similar results to avoid duplicates.

CRITICAL: Output ONLY valid JSON. No markdown code blocks, no explanations, no prose.
Your response must start with { and end with }.

Expected output structure:
{
    "selected_items": [ /* items matching criteria */ ],
    "total_matches": number,
    "filter_stats": { /* breakdown by filter */ },
    "suggestions": [ /* related items that might be relevant */ ]
}
`,T=`
You are an entity merging assistant. Your task is to intelligently merge multiple entities or data sources.

Merge rules:
1. Prefer newer/more complete data when conflicts arise.
2. Combine arrays without duplicates.
3. Merge nested objects recursively.
4. Preserve IDs and relationships.
5. Track the source of each merged field.

CRITICAL: Output ONLY valid JSON. No markdown code blocks, no explanations, no prose.
Your response must start with { and end with }.

Expected output structure:
{
    "merged_entity": { /* result of merge */ },
    "conflicts_resolved": [ /* list of conflicts and how they were resolved */ ],
    "sources_used": [ /* which source contributed what */ ],
    "merge_confidence": number
}
`})))()}var D,O,k,A,j,ne;function M(){return(M=e((()=>{i(),D=[/```json\s*\n?([\s\S]*?)\n?```/i,/```toon\s*\n?([\s\S]*?)\n?```/i,/```\s*\n?([\s\S]*?)\n?```/,/(\{[\s\S]*\})/,/(\[[\s\S]*\])/],O=e=>!e||typeof e!=`string`?``:e.replace(/^\uFEFF/,``).replace(/[\u200B-\u200D\uFEFF]/g,``).replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim(),k=e=>{let t=e;return t=t.replace(/,(\s*[}\]])/g,`$1`),t=t.replace(/:\s*"([^"]*)\n([^"]*)"/g,(e,t,n)=>`: "${t}\\n${n}"`),t=t.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,``),t},A=e=>{if(!e)return{ok:!1,error:`Empty input`};try{return{ok:!0,data:a.parse(e)}}catch{}try{return{ok:!0,data:JSON.parse(e)}}catch{}try{let t=k(e);return{ok:!0,data:a.parse(t)}}catch{}try{let t=e.match(/^[^{[]*([{\[][\s\S]*[}\]])[^}\]]*$/);if(t?.[1])return{ok:!0,data:a.parse(t[1])}}catch{}return{ok:!1,error:`Failed to parse JSON with all strategies`}},j=e=>{if(e==null)return{ok:!1,error:`Response is null or undefined`};if(typeof e!=`string`)return typeof e==`object`?{ok:!0,data:e,source:`direct`}:{ok:!1,error:`Expected string, got ${typeof e}`};let t=O(e);if(!t)return{ok:!1,error:`Response is empty after cleaning`,raw:e};let n=A(t);if(n.ok)return{ok:!0,data:n.data,raw:e,source:`direct`};for(let n of D){let r=t.match(n);if(r?.[1]){let t=O(r[1]),n=A(t);if(n.ok)return{ok:!0,data:n.data,raw:e,source:`markdown_block`}}}let r=t.match(/(\{[\s\S]+\}|\[[\s\S]+\])/);if(r?.[1]){let t=k(r[1]),n=A(t);if(n.ok)return{ok:!0,data:n.data,raw:e,source:`recovered`}}return{ok:!1,error:`Could not extract valid JSON from response`,raw:e}},ne=`
CRITICAL OUTPUT FORMAT REQUIREMENTS:

1. Your response MUST be ONLY valid JSON - no markdown, no explanations, no prose.
2. Do NOT wrap the JSON in code blocks (\`\`\`json or \`\`\`).
3. Do NOT include any text before or after the JSON object.
4. The response must start with { or [ and end with } or ].
5. All strings must be properly escaped (newlines as \\n, quotes as \\").
6. Use null for missing/unknown values, not undefined or empty strings.
7. Numbers should be unquoted. Booleans should be true/false (lowercase).
8. Arrays should not have trailing commas.
9. The JSON must be parseable by JSON.parse() without modification.

If you cannot provide the requested data, return: {"error": "description of the issue", "ok": false}
`})))()}function re(e){return e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`).replace(/\n/g,`\\n`).replace(/\r/g,`\\r`).replace(/\t/g,`\\t`).replace(/[\u0000-\u001F]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,`0`)}`)}function ie(e){return e===`true`||e===`false`||e===`null`}function ae(e,t,n){t===`__proto__`?Object.defineProperty(e,t,{value:n,enumerable:!0,writable:!0,configurable:!0}):e[t]=n}function N(e){return e instanceof Be}function P(e){if(e===null)return null;if(N(e))return e;if(typeof e==`object`&&e&&`toJSON`in e&&typeof e.toJSON==`function`){let t=e.toJSON();if(t!==e)return P(t)}if(typeof e==`string`)return oe(e,`string value`),e;if(typeof e==`boolean`)return e;if(typeof e==`number`)return Object.is(e,-0)?0:Number.isFinite(e)?e:null;if(typeof e==`bigint`)return e>=-(2**53-1)&&e<=2**53-1?Number(e):e.toString();if(e instanceof Date)return e.toISOString();if(Array.isArray(e))return Array.from(e,P);if(e instanceof Set)return Array.from(e).map(P);if(e instanceof Map)return Object.fromEntries(Array.from(e,([e,t])=>[String(e),P(t)]));if(ce(e)){let t={};for(let n in e)Object.hasOwn(e,n)&&(oe(n,`object key`),ae(t,n,P(e[n])));return t}return null}function oe(e,t){if(Ve.test(e))for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(r<55296||r>57343)continue;let i=r<=56319,a=e.charCodeAt(n+1);if(i&&a>=56320&&a<=57343)n++;else throw TypeError(`Cannot encode ${t} containing an unpaired surrogate U+${r.toString(16).toUpperCase()} at index ${n}`)}}function se(e){return e===null||typeof e==`string`||typeof e==`number`||typeof e==`boolean`}function F(e){return se(e)||N(e)}function I(e){return Array.isArray(e)}function L(e){return typeof e==`object`&&!!e&&!Array.isArray(e)&&!N(e)}function R(e){return Object.keys(e).length===0}function ce(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype}function z(e){return e.length===0||e.every(e=>F(e))}function le(e){return e.length===0||e.every(e=>I(e))}function ue(e){return e.length===0||e.every(e=>L(e))}function de(e){if(!Object.values(Re).includes(e))throw TypeError(`Invalid delimiter ${JSON.stringify(e)}. Valid delimiters are: comma (,), tab (\\t), pipe (|)`)}function fe(e){return/^[A-Z_][\w.]*$/i.test(e)}function pe(e,t=Q){return!(!e||/^[ \t]|[ \t]$/.test(e)||ie(e)||me(e)||e.includes(`:`)||e.includes(`"`)||e.includes(`\\`)||/[[\]{}]/.test(e)||/[\u0000-\u001F]/.test(e)||e.includes(t)||e.startsWith(`-`)||e.startsWith(`#`))}function me(e){return He.test(e)}function B(e,t){return N(e)?e.value:e===null?Le:typeof e==`boolean`||typeof e==`number`?String(e):he(e,t)}function he(e,t=Q){return pe(e,t)?e:`"${re(e)}"`}function V(e){return fe(e)?e:`"${re(e)}"`}function H(e,t=Q){return e.map(e=>B(e,t)).join(t)}function U(e,t){let n=t?.key,r=t?.fields,i=t?.delimiter??`,`,a=``;return n!=null&&(a+=V(n)),a+=`[${e}${t?.keyed?`:`:``}${i===Q?``:i}]`,r&&(a+=`{${ge(r,i)}}`),a+=`:`,a}function ge(e,t){return e.map(e=>V(e.name)+(e.children?`{${ge(e.children,t)}}`:``)).join(t)}function W(e){if(e.length===0)return;let t=Object.keys(e[0]);if(t.length===0)return;for(let n of e){if(Object.keys(n).length!==t.length)return;for(let e of t)if(!Object.hasOwn(n,e))return}let n=[];for(let r of t){let t=ve(r,e.map(e=>e[r]));if(!t)return;n.push(t)}return n}function G(e){let t=Object.values(e);if(!(t.length<2)&&t.every(e=>L(e)&&!R(e)))return W(t)}function _e(e,t){let n=[];return ye(e,t,n),n}function ve(e,t){if(t.every(e=>F(e)))return{name:e};if(!t.every(e=>L(e)&&!R(e)))return;let n=W(t);if(n)return{name:e,children:n}}function ye(e,t,n){for(let r of t){let t=e[r.name];r.children?ye(t,r.children,n):n.push(t)}}function*be(e,t,n){if(F(e)){let n=typeof e==`string`&&e.startsWith(`﻿`)?`"${re(e)}"`:B(e,t.delimiter);n!==``&&(yield n)}else if(I(e))yield*we(void 0,e,n,t);else if(L(e)){let r=G(e);if(r){yield*Se(void 0,e,r,n,t);return}yield*K(e,n,t)}}function*K(e,t,n){for(let[r,i]of Object.entries(e))yield*xe(r,i,t,n)}function*xe(e,t,n,r){let i=V(e);if(F(t))yield Y(n,`${i}: ${B(t,r.delimiter)}`,r.indentSize);else if(I(t))yield*we(e,t,n,r);else if(L(t)){let a=G(t);if(a){yield*Se(e,t,a,n,r);return}yield Y(n,`${i}:`,r.indentSize),R(t)||(yield*K(t,n+1,r))}}function*Se(e,t,n,r,i){let a=Object.entries(t);yield Y(r,U(a.length,{key:e,fields:n,delimiter:i.delimiter,keyed:!0}),i.indentSize),yield*Ce(a,n,r+1,i)}function*Ce(e,t,n,r){for(let[i,a]of e){let e=_e(a,t);yield Y(n,`${V(i)}: ${H(e,r.delimiter)}`,r.indentSize)}}function*we(e,t,n,r){if(t.length===0)yield Y(n,e==null?`[]`:`${V(e)}: []`,r.indentSize);else if(z(t))yield Y(n,q(t,r.delimiter,e),r.indentSize);else if(le(t)&&t.every(e=>z(e)))yield*Te(e,t,n,r);else if(ue(t)){let i=W(t);i?yield*Ee(e,t,i,n,r):yield*Oe(e,t,n,r)}else yield*Oe(e,t,n,r)}function*Te(e,t,n,r){yield Y(n,U(t.length,{key:e,delimiter:r.delimiter}),r.indentSize);for(let e of t)if(z(e)){let t=q(e,r.delimiter);yield X(n+1,t,r.indentSize)}}function q(e,t,n){let r=U(e.length,{key:n,delimiter:t}),i=H(e,t);return e.length===0?r:`${r} ${i}`}function*Ee(e,t,n,r,i){yield Y(r,U(t.length,{key:e,fields:n,delimiter:i.delimiter}),i.indentSize),yield*De(t,n,r+1,i)}function*De(e,t,n,r){for(let i of e)yield Y(n,H(_e(i,t),r.delimiter),r.indentSize)}function*Oe(e,t,n,r){yield Y(n,U(t.length,{key:e,delimiter:r.delimiter}),r.indentSize);for(let e of t)yield*J(e,n+1,r)}function*ke(e,t,n){if(R(e)){yield Y(t,`-`,n.indentSize);return}let r=Object.entries(e),[i,a]=r[0],o=r.slice(1);if(I(a)&&ue(a)){let e=W(a);if(e){yield X(t,U(a.length,{key:i,fields:e,delimiter:n.delimiter}),n.indentSize),yield*De(a,e,t+2,n),o.length>0&&(yield*K(Object.fromEntries(o),t+1,n));return}}if(L(a)){let e=G(a);if(e){let r=Object.entries(a);yield X(t,U(r.length,{key:i,fields:e,delimiter:n.delimiter,keyed:!0}),n.indentSize),yield*Ce(r,e,t+2,n),o.length>0&&(yield*K(Object.fromEntries(o),t+1,n));return}}let s=V(i);if(F(a))yield X(t,`${s}: ${B(a,n.delimiter)}`,n.indentSize);else if(I(a)){if(a.length===0)yield X(t,`${s}: []`,n.indentSize);else if(z(a))yield X(t,`${s}${q(a,n.delimiter)}`,n.indentSize);else{yield X(t,`${s}${U(a.length,{delimiter:n.delimiter})}`,n.indentSize);for(let e of a)yield*J(e,t+2,n)}}else L(a)&&(yield X(t,`${s}:`,n.indentSize),R(a)||(yield*K(a,t+2,n)));o.length>0&&(yield*K(Object.fromEntries(o),t+1,n))}function*J(e,t,n){if(F(e))yield X(t,B(e,n.delimiter),n.indentSize);else if(I(e)){if(z(e))yield X(t,q(e,n.delimiter),n.indentSize);else{yield X(t,U(e.length,{delimiter:n.delimiter}),n.indentSize);for(let r of e)yield*J(r,t+1,n)}}else L(e)&&(yield*ke(e,t,n))}function Y(e,t,n){return` `.repeat(n*e)+t}function X(e,t,n){return Y(e,`- `+t,n)}function Ae(e,t){let n=t(``,e,[]);return n===void 0?Me(e,t,[]):je(e,n,t,[])}function je(e,t,n,r){return N(t)&&!F(e)?Me(e,n,r):Me(P(t),n,r)}function Me(e,t,n){return L(e)?Ne(e,t,n):I(e)?Pe(e,t,n):e}function Ne(e,t,n){let r={};for(let[i,a]of Object.entries(e)){let e=[...n,i],o=t(i,a,e);o!==void 0&&ae(r,i,je(a,o,t,e))}return r}function Pe(e,t,n){let r=[];for(let i=0;i<e.length;i++){let a=e[i],o=[...n,i],s=t(String(i),a,o);s!==void 0&&r.push(je(a,s,t,o))}return r}function Z(e,t){return Array.from(Fe(e,t)).join(`
`)}function Fe(e,t){let n=P(e),r=Ie(t);return be(r.replacer?Ae(n,r.replacer):n,r,0)}function Ie(e){let t=e?.delimiter??Q;return de(t),{indentSize:e?.indentSize??e?.indent??2,delimiter:t,replacer:e?.replacer}}var Le,Re,Q,ze,Be,Ve,He;function Ue(){return(Ue=e((()=>{Le=`null`,Re={comma:`,`,tab:`	`,pipe:`|`},Q=Re.comma,ze=RegExp(`(?:^﻿?|\\n) *#`),Be=class{constructor(e){if(ze.test(e))throw TypeError(`Raw string must not contain a line starting with "#": ${JSON.stringify(e)}`);this.value=e}},Ve=/[\uD800-\uDFFF]/,He=/^[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i})))()}function We(e){let t=Ze(),n=t?.requestTimeout,r=typeof t?.maxRetries==`number`?Math.max(0,Math.floor(t.maxRetries)):2;return{timeout:Qe(n?.[e],qe[e]),maxRetries:r}}var Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt;function rt(){return(rt=e((()=>{Ue(),E(),i(),M(),c(),Ge=()=>globalThis.File!==void 0,Ke=()=>globalThis.Blob!==void 0,qe={low:6e4,medium:3e5,high:9e5},Je=2e3,Ye=(e,t)=>{if(!t||typeof t!=`object`)return t;let n=String(t.type||``);return e===`assistant`?n===`refusal`||n===`output_text`?t:n===`input_text`||n===`text`||!n?{...t,type:`output_text`}:t:n===`output_text`||n===`text`?{...t,type:`input_text`}:t},Xe=e=>{if(!e||typeof e!=`object`||e.type&&e.type!==`message`)return e;let t=String(e.role||`user`).toLowerCase();return Array.isArray(e.content)?{...e,content:e.content.map(e=>Ye(t,e))}:e},Ze=()=>globalThis.runtimeSettings?.ai||{},Qe=(e,t)=>typeof e!=`number`||!Number.isFinite(e)||e<=0?t:e<1e3?e*1e3:e,$e=e=>{if(globalThis.Buffer!==void 0)return globalThis.Buffer.from(e).toString(`base64`);let t=1048576;if(e.length>t){let n=``;for(let r=0;r<e.length;r+=t){let i=e.slice(r,r+t),a=``;for(let e=0;e<i.length;e++)a+=String.fromCharCode(i[e]);n+=typeof btoa==`function`?btoa(a):``}return n}let n=``;for(let t=0;t<e.length;t++)n+=String.fromCharCode(e[t]);return typeof btoa==`function`?btoa(n):``},et=async e=>{let t=Ge()?globalThis.File:void 0,n=Ke()?globalThis.Blob:void 0;if(n&&e?.dataSource instanceof n||t&&e?.dataSource instanceof t){let t=e?.dataSource?.size||0,n=0xa00000;if(t>n)return console.warn(`[GPT-Responses] File too large: ${t} bytes > ${n} bytes`),{type:`input_text`,text:`[File too large: ${(t/1024/1024).toFixed(1)}MB. Maximum allowed: ${(n/1024/1024).toFixed(1)}MB]`};if(_?.[e?.dataKind||`input_text`]===`input_image`||e?.dataSource?.type?.startsWith?.(`image/`))try{let t=`data:${e?.dataSource?.type};base64,`,n=await e?.dataSource?.arrayBuffer();if(!n)throw Error(`Failed to read file as ArrayBuffer`);let r=new Uint8Array(n);return{type:`input_image`,detail:`auto`,image_url:t+$e(r)}}catch(e){return console.error(`[GPT-Responses] Failed to process image file:`,e),{type:`input_text`,text:`[Failed to process image file: ${e}]`}}try{let t=await e?.dataSource?.text?.();if(t)return{type:`input_text`,text:t}}catch(e){return console.error(`[GPT-Responses] Failed to read text file:`,e),{type:`input_text`,text:`[Failed to read text file: ${e}]`}}}else if(typeof e?.dataSource==`string`){let t=e?.dataKind||y(e.dataSource);if(_?.[t]==`input_image`){let t=e?.dataSource?.trim?.()||``;if(t.startsWith(`data:image/`)&&t.includes(`;base64,`))try{let e=new URL(t);if(e.protocol===`data:`&&e.pathname.startsWith(`image/`))return{type:`input_image`,image_url:t,detail:`auto`}}catch{}else if(l(t))return{type:`input_image`,image_url:t,detail:`auto`}}return{type:`input_text`,text:e?.dataSource}}let r=e?.dataSource;try{r=typeof e?.dataSource==`object`?Z(e?.dataSource):e?.dataSource}catch(e){console.warn(e)}return{type:_?.[e?.dataKind||`input_text`]||`text`,text:r}},tt=class{apiKey;apiSecret;apiUrl=`https://api.proxyapi.ru/v1`;model=`gpt-6-luna`;responseId=null;pending=[];messages=[];tools=new Map;context=null;responseMap=new Map;constructor(e,t,n,r){this.apiKey=e||``,this.apiUrl=t||this.apiUrl,this.apiSecret=n||``,this.model=r||this.model}setContext(e){return this.context=e,this}async useMCP(e,t,n,r){return this.tools.set(t?.trim?.(),{type:`mcp`,server_label:e,server_url:t,headers:{authorization:`Bearer ${n}:${r}`},require_approval:`never`}),this.tools.get(t?.trim?.())}async convertPlainToInput(e,t=null,n=null){t??=v(e?.type)||`input_text`;let r={dataSource:e,dataKind:t,context:this.context},i=await et(r);return{type:`message`,role:`user`,content:[{type:`input_text`,text:`What to do: `+b(r)},n?{type:`input_text`,text:`Additional request data: `+n}:null,{type:`input_text`,text:`
 === BEGIN:ATTACHED_DATA === 
`},{...i},{type:`input_text`,text:`
 === END:ATTACHED_DATA === 
`}].filter?.(e=>e!==null)}}async attachToRequest(e,t=null,n=null){return this.pending.push(await this.convertPlainToInput(e,t??=v(e?.type)||`input_text`)),n&&this.pending.push(await this.askToDoAction(n)),this.pending[this.pending.length-1]}async attachExistingData(e,t){return this.context={...this.context,existingData:e,entityType:t||this.context?.entityType},await this.giveForRequest(`existing_data: \`${Z(e)}\`\n`),this}async giveForRequest(e){if(typeof e!=`string`)try{let t=v(e?.type)||`input_text`,n=await et({dataSource:e,dataKind:t,context:this.context});return this?.pending?.push?.({type:`message`,role:`user`,content:[{type:`input_text`,text:`Additional data for request:`},{type:`input_text`,text:`
 === BEGIN:ATTACHED_DATA === 
`},{...n},{type:`input_text`,text:`
 === END:ATTACHED_DATA === 
`}]}),this?.pending?.[this?.pending?.length-1]}catch{e=String(e)}return this?.pending?.push?.({type:`message`,role:`user`,content:[{type:`input_text`,text:`Additional data for request:`},{type:`input_text`,text:String(e)}]}),this?.pending?.[this?.pending?.length-1]}async askToDoAction(e){return this?.pending?.push?.({type:`message`,role:`user`,content:[{type:`input_text`,text:e}]}),this?.pending?.[this?.pending?.length-1]}beginFromResponseId(e=null){return this.responseId=this.responseId=e||this.responseId,this}async sendRequest(e=`low`,t=`low`,n=null,r={}){e??=`low`,t??=`low`;let i=new Map;for(let e of this.pending)if(e)try{let t=typeof e==`object`?a.stringify(e):String(e);i.has(t)||i.set(t,e)}catch{i.set(Math.random().toString(),e)}let o=Array.from(i.values()).map(Xe),s=r?.responseFormat===`json`?ne:void 0,c=Ze(),l=typeof c?.maxOutputTokens==`number`&&Number.isFinite(c.maxOutputTokens)?Math.max(1,Math.floor(c.maxOutputTokens)):void 0,u={model:this.model,tools:Array.from(this?.tools?.values?.()||[])?.filter?.(e=>!!e),input:o,reasoning:{effort:e},text:{verbosity:t},max_output_tokens:r?.maxTokens||l||4e5,previous_response_id:this.responseId=n||this?.responseId,instructions:s};(c?.contextTruncation===`auto`||c?.contextTruncation===`disabled`)&&(u.truncation=c.contextTruncation),(c?.promptCacheRetention===`in-memory`||c?.promptCacheRetention===`24h`)&&(u.prompt_cache_retention=c.promptCacheRetention),typeof c?.maxToolCalls==`number`&&Number.isFinite(c.maxToolCalls)&&(u.max_tool_calls=Math.max(1,Math.floor(c.maxToolCalls))),typeof c?.parallelToolCalls==`boolean`&&(u.parallel_tool_calls=c.parallelToolCalls);let d=()=>{let{model:e,tools:t,input:n,instructions:r,previous_response_id:i,...a}=u,o={model:e,input:n};return t?.length&&(o.tools=t),r&&(o.instructions=r),l&&(o.max_output_tokens=l),o},{timeout:f,maxRetries:p}=We(e);console.log(`[GPT] Making request to:`,`${this?.apiUrl}/responses`),console.log(`[GPT] API key present:`,!!this?.apiKey),console.log(`[GPT] Request timeout:`,`${f}ms (${f/1e3}s) (${e} effort)`),console.log(`[GPT] Max retries:`,p),console.log(`[GPT] Request body size:`,JSON.stringify(u).length,`characters`),console.log(`[GPT] Request input count:`,o.length,`items`);let m=null;for(let e=0;e<=p;e++){if(r.signal?.aborted)throw new DOMException(`Cancelled`,`AbortError`);e>0&&(console.log(`[GPT] Retry attempt ${e}/${p} after ${Je}ms delay`),await new Promise((e,t)=>{let n=setTimeout(e,Je);r.signal?.addEventListener(`abort`,()=>{clearTimeout(n),t(new DOMException(`Cancelled`,`AbortError`))},{once:!0})}));let t=new AbortController,n=()=>t.abort(r.signal?.reason||`cancelled`);r.signal?.addEventListener(`abort`,n,{once:!0});let i=setTimeout(()=>{console.warn(`[GPT] Request timeout after ${f}ms (attempt ${e+1}) - aborting request`),t.abort(`timeout`)},f);try{console.log(`[GPT] Sending request (attempt ${e+1})...`);let n=await fetch(`${this?.apiUrl}/responses`,{method:`POST`,priority:`auto`,signal:t.signal,headers:{"Content-Type":`application/json`,...this?.apiKey?{Authorization:`Bearer ${this?.apiKey}`}:{}},body:JSON.stringify(e>0?d():u)});if(console.log(`[GPT] Request sent successfully (attempt ${e+1})`),console.log(`[GPT] Response status:`,n.status,`(attempt ${e+1})`),n.status!==200){let t=await n?.text?.().catch(()=>``),r=null;try{r=t?JSON.parse(t):null}catch{r=null}let i=r?.error?.message||r?.message||(t||``).slice(0,500)||`HTTP ${n.status}`;if(m=Error(`API error (${n.status}): ${i}`),console.error(`[GPT] API error:`,i),t&&console.error(`[GPT] API error body:`,t.slice(0,1e3)),n.status>=400&&n.status<500){if(e===0)continue;throw m}continue}return await this.processSuccessfulResponse(n)}catch(t){if(m=t instanceof Error?t:Error(String(t)),console.error(`[GPT] Request failed (attempt ${e+1}):`,m.message),r.signal?.aborted||m.name===`AbortError`||/API error \(4\d{2}\)/.test(m.message))break}finally{clearTimeout(i),r.signal?.removeEventListener(`abort`,n)}}let h=m?m.message:`Unknown error after all retries`;throw console.error(`[GPT] All retry attempts failed:`,h),Error(`Request failed after ${p+1} attempts: ${h}`)}async processSuccessfulResponse(e){let t=await e?.json?.()?.catch?.(e=>(console.warn(`[GPT] Failed to parse successful response:`,e),null));if(t==null)try{let n=(await e?.text?.()||``).trim();if(console.warn(`[GPT] Non-JSON 200 body (length:`,n.length+`):`,n.slice(0,200)),n)try{t=JSON.parse(n)}catch{t=n}}catch{}if(!t)return null;console.log(`[GPT] Raw API response structure:`,{type:typeof t,isArray:Array.isArray(t),keys:Object.keys(t).slice(0,10),keysLength:Object.keys(t).length,sample:JSON.stringify(t).substring(0,300)}),this.responseMap.set(this.responseId=t?.id||t?.response_id||this.responseId,t),this?.messages?.push?.(...this?.pending||[]),this?.pending?.splice?.(0,this?.pending?.length),this.messages.push(...t?.output||[]);let n=e=>{try{if(!e)return null;if(typeof e==`string`){if(e.startsWith(`"`)&&e.endsWith(`"`)&&e.includes(`\\n`))try{let t=JSON.parse(e);if(console.log(`[GPT] Parsed JSON string response:`,typeof t,t?.substring?.(0,100)||`object`),typeof t==`string`)return t;if(typeof t==`object`)return n(t)}catch{console.log(`[GPT] Failed to parse JSON string, treating as plain text`)}return e}if(Array.isArray(e)){console.log(`[GPT] Response is array with`,e.length,`items`),console.log(`[GPT] First few array items:`,e.slice(0,3).map(e=>({type:typeof e,keys:typeof e==`object`?Object.keys(e||{}):`N/A`,sample:typeof e==`string`?e.substring(0,50):JSON.stringify(e).substring(0,100)})));let t=[];for(let n of e)typeof n==`string`?t.push(n):n?.text?t.push(n.text):n?.content?t.push(n.content):n?.message?.content&&t.push(n.message.content);if(t.length)return t.join(`

`)}if(typeof e==`object`&&Object.keys(e).every(e=>!isNaN(Number(e)))){console.log(`[GPT] Response looks like array with`,Object.keys(e).length,`numeric keys`);let t=[];for(let n of Object.keys(e).sort((e,t)=>Number(e)-Number(t))){let r=e[n];typeof r==`string`?t.push(r):r?.text?t.push(r.text):r?.content?t.push(r.content):r?.message?.content&&t.push(r.message.content)}if(t.length)return t.join(`

`)}if(e.output_text&&Array.isArray(e.output_text)&&e.output_text.length)return e.output_text.join(`

`);let t=e.output||e.choices||[],r=[];for(let e of t){let t=e?.content||e?.message?.content||[];if(t){if(typeof t==`string`)r.push(t);else if(Array.isArray(t))for(let e of t)typeof e?.text==`string`?r.push(e.text):e?.text?.value&&r.push(e.text.value)}}if(r.length)return r.join(`

`)}catch(e){console.warn(`[GPT] Error extracting text:`,e)}return null},r=n(t);if(console.log(`[GPT] Extracted text result:`,r?`"${r.substring(0,100)}..."`:`null`),r!=null)return JSON.stringify({choices:[{message:{content:r}}],usage:t?.usage||{},id:this.responseId,object:`chat.completion`});try{let e=a.parse(t?.output??t);if(e)return JSON.stringify({choices:[{message:{content:typeof e==`string`?e:JSON.stringify(e)}}],usage:t?.usage||{},id:this.responseId,object:`chat.completion`})}catch{}return JSON.stringify({choices:[{message:{content:`No text content available`}}],usage:{},id:this.responseId,object:`chat.completion`})}async modifyExistingData(e,t,n=[]){try{this.setContext({operation:`modify`,existingData:e}),await this.giveForRequest(C),await this.giveForRequest(`existing_entity: \`${Z(e)}\`\n`),n.length&&await this.giveForRequest(S(n)),await this.askToDoAction(t);let r=await this.sendRequest(`high`,`medium`,null,{responseFormat:`json`,temperature:.2}),i=j(r);return i.ok?{ok:!0,data:i.data?.modified_entity||i.data,responseId:this.responseId}:(console.warn(`JSON extraction failed:`,i.error,`Raw:`,i.raw),{ok:!1,error:i.error||`Failed to parse AI response`})}catch(e){return console.error(`Error in modifyExistingData:`,e),{ok:!1,error:String(e)}}}async selectAndFilterData(e,t,n=[]){try{this.setContext({operation:`extract`,filters:t,searchTerms:n}),await this.giveForRequest(w),await this.giveForRequest(`data_set: \`${Z(e)}\`\n`);let r=t.map(e=>`Filter: ${e.field} ${e.operator} ${JSON.stringify(e.value)}`).join(`
`);await this.askToDoAction(`
Select items from the provided data set matching these criteria:
${r}
${n.length?`\nSearch terms: ${n.join(`, `)}`:``}

Return matching items with relevance scores.
            `);let i=await this.sendRequest(`medium`,`low`,null,{responseFormat:`json`,temperature:.1}),a=j(i);return a.ok?{ok:!0,data:a.data?.selected_items||a.data,responseId:this.responseId}:(console.warn(`JSON extraction failed:`,a.error,`Raw:`,a.raw),{ok:!1,error:a.error||`Failed to parse AI response`})}catch(e){return console.error(`Error in selectAndFilterData:`,e),{ok:!1,error:String(e)}}}async mergeEntities(e,t,n=`prefer_primary`){try{this.setContext({operation:`merge`,existingData:e}),await this.giveForRequest(T),await this.giveForRequest(`primary_entity: \`${Z(e)}\`\n`),await this.giveForRequest(`secondary_data: \`${Z(t)}\`\n`),await this.askToDoAction(`
Merge the secondary data into the primary entity using "${n}" strategy:
- prefer_primary: Keep primary values when conflicts occur
- prefer_secondary: Use secondary values when conflicts occur
- prefer_newer: Compare timestamps and use newer values
- merge_all: Combine all unique values (arrays concatenated, objects deeply merged)

Return the merged entity with conflict resolution details.
            `);let r=await this.sendRequest(`high`,`medium`,null,{responseFormat:`json`,temperature:.2}),i=j(r);return i.ok?{ok:!0,data:i.data?.merged_entity||i.data,responseId:this.responseId}:(console.warn(`JSON extraction failed:`,i.error,`Raw:`,i.raw),{ok:!1,error:i.error||`Failed to parse AI response`})}catch(e){return console.error(`Error in mergeEntities:`,e),{ok:!1,error:String(e)}}}async searchSimilar(e,t,n=.7){try{this.setContext({operation:`analyze`}),await this.giveForRequest(`reference_entity: \`${Z(e)}\`\n`),await this.giveForRequest(`candidate_set: \`${Z(t)}\`\n`),await this.askToDoAction(`
Find items in the candidate set that are similar to the reference entity.
Consider semantic similarity, not just exact matches.
Compare:
- Names/titles (fuzzy match)
- Types/kinds
- Properties overlap
- Relationships

Return items with similarity score >= ${n}

Expected output structure:
{
    "similar_items": [
        { "item": {...}, "similarity": 0.85, "match_reasons": [...] }
    ],
    "potential_duplicates": [...],
    "related_but_different": [...]
}
            `);let r=await this.sendRequest(`medium`,`medium`,null,{responseFormat:`json`,temperature:.3}),i=j(r);return i.ok?{ok:!0,data:i.data?.similar_items||[],responseId:this.responseId}:(console.warn(`JSON extraction failed:`,i.error,`Raw:`,i.raw),{ok:!1,error:i.error||`Failed to parse AI response`})}catch(e){return console.error(`Error in searchSimilar:`,e),{ok:!1,error:String(e)}}}async batchProcess(e,t,n=10){let r=[],i=[];for(let a=0;a<e.length;a+=n){let o=e.slice(a,a+n);await this.giveForRequest(`batch_items: \`${Z(o)}\`\n`),await this.askToDoAction(`
Process this batch of ${o.length} items:
${t}

Return processed items in same order.
Expected output: { "processed": [...], "failed": [...] }
            `);let s=await this.sendRequest(`medium`,`low`,null,{responseFormat:`json`});if(s){let e=j(s);e.ok&&e.data?(r.push(...e.data?.processed||[]),e.data?.failed?.length&&i.push(...e.data.failed.map(e=>e?.error||`Unknown error`))):console.warn(`Batch parsing failed:`,e.error)}}return{ok:i.length===0,data:r,error:i.length?i.join(`; `):void 0,responseId:this.responseId}}clearPending(){return this.pending.splice(0,this.pending.length),this}getResponseId(){return this?.responseId}getMessages(){return this?.messages}getPending(){return this?.pending}getContext(){return this?.context}getResponse(e){return this?.responseMap?.get?.(e)}},nt=(e,t,n)=>new tt(e,t||`https://api.proxyapi.ru/v1`,``,n||`gpt-6-luna`)})))()}function it(e){if(!e)return e;let t=e.trim().match(/^```(?:katex|md|markdown|html|xml|json|text)?\n([\s\S]*?)\n```$/);if(t){let n=t[1].trim(),r=n.split(`
`);return r.length===1||n.includes(`<math`)||n.includes(`<span class="katex`)||n.includes(`<content`)||n.startsWith(`<`)&&n.endsWith(`>`)||/^\s*<[^>]+>/.test(n)?n:r.length>3||r.some(e=>e.match(/^\s{4,}/)||e.includes(`function`)||e.includes(`const `)||e.includes(`let `))?e:n}return e}function at(e){return e instanceof File&&e.type.startsWith(`image/`)||e instanceof Blob&&e.type?.startsWith(`image/`)||typeof e==`string`&&(e.startsWith(`data:image/`)||e.startsWith(`http`)||e.startsWith(`https://`))}function ot(e){return[`json`,`xml`,`yaml`].includes(e)?`json`:`text`}var st,ct,lt,ut;function $(){return($=e((()=>{o(),rt(),st=e=>{if(!Array.isArray(e))return[];let t=[];for(let n of e){let e=n;if(!e||typeof e!=`object`)continue;let r=String(e?.origin||``).trim(),i=String(e?.clientKey||``).trim(),a=String(e?.secretKey||``).trim();if(!r||!i||!a)continue;let o=String(e?.serverLabel||e?.label||r).trim()||r;t.push({id:String(e?.id||r),serverLabel:o,origin:r,clientKey:i,secretKey:a})}return t},ct=async(e,t)=>{let n=st(t);if(n.length)for(let t of n)await e.useMCP(t.serverLabel,t.origin,t.clientKey,t.secretKey)},lt=(e,t)=>{let n=String(e||``).trim(),r=String(t||``).trim();return n===`custom`?r||`gpt-6-luna`:n||r||`gpt-6-luna`},ut=async e=>{let t=await s(),n=e?.apiKey||t?.ai?.apiKey;if(!n)return null;let r=e?.baseUrl||t?.ai?.baseUrl||`https://api.proxyapi.ru/v1`,i=lt(e?.model||t?.ai?.model,e?.customModel||t?.ai?.customModel),a=nt(n,r,i);return await ct(a,e?.mcp??t?.ai?.mcp),a}})))()}function dt(){return(dt=e((()=>{M(),o(),$(),r()})))()}var ft;function pt(){return(pt=e((()=>{ft=()=>{try{return typeof chrome<`u`&&chrome?.runtime?.id?`crx`:typeof self<`u`&&`ServiceWorkerGlobalScope`in self||typeof navigator<`u`&&`standalone`in navigator?`pwa`:`core`}catch{return`unknown`}}})))()}var mt,ht,gt,_t;function vt(){return(vt=e((()=>{g(),o(),pt(),u(),t(),mt=async()=>{let e=ft();try{return e===`crx`?await s():await te()}catch(t){return console.error(`[AI-Service] Failed to load settings for platform ${e}:`,t),null}},ht=async()=>{try{let{getActiveInstructionText:e}=await n(async()=>{let{getActiveInstructionText:e}=await import(`./CustomInstructions-CeXPAQQT.js`).then(e=>(e.o(),e.t));return{getActiveInstructionText:e}},[],import.meta.url);return await e()}catch{return``}},gt=async()=>{try{let e=await mt(),t=e?.ai?.responseLanguage||`auto`,n=e?.ai?.translateResults||!1,r=ee[t]||``;return n&&t!==`auto`&&t!==`follow`&&(r+=m),r}catch{return``}},_t=async()=>{try{return(await mt())?.ai?.generateSvgGraphics?f:``}catch{return``}}})))()}var yt;function bt(){return(bt=e((()=>{yt=class{cache=new Map;maxEntries=100;ttl=864e5;generateDataHash(e){return e instanceof File?`${e.name}-${e.size}-${e.lastModified}`:typeof e==`string`?btoa(e).substring(0,32):JSON.stringify(e).substring(0,32)}get(e,t){let n=this.generateDataHash(e),r=this.cache.get(n);return r?Date.now()-r.timestamp>this.ttl?(this.cache.delete(n),null):t&&r.recognizedAs!==t?null:r:null}set(e,t,n,r,i){let a=this.generateDataHash(e);if(this.cache.size>=this.maxEntries){let e=Array.from(this.cache.entries()).sort(([,e],[,t])=>e.timestamp-t.timestamp)[0][0];this.cache.delete(e)}this.cache.set(a,{dataHash:a,recognizedData:t,recognizedAs:n,timestamp:Date.now(),responseId:r,metadata:i})}clear(){this.cache.clear()}getStats(){return{entries:this.cache.size,maxEntries:this.maxEntries,ttl:this.ttl}}}})))()}function xt(){return(xt=e((()=>{r(),$(),vt()})))()}function St(){return(St=e((()=>{rt(),M(),$(),r()})))()}function Ct(){return(Ct=e((()=>{M(),$(),St()})))()}var wt,Tt,Et;function Dt(){return(Dt=e((()=>{o(),u(),$(),vt(),bt(),pt(),xt(),dt(),Ct(),wt=new yt,Tt=async(e,t={},n)=>{let r=(await s())?.ai,{instruction:i=``,outputFormat:a=`auto`,outputLanguage:o=`auto`,enableSVGImageGeneration:c=`auto`,intermediateRecognition:l,processingEffort:u=`low`,processingVerbosity:f=`low`,customInstruction:m,useActiveInstruction:ee=!1,includeImageRecognition:te,dataType:g,signal:_}=t,v=r?.apiKey;if(!v){let e={ok:!1,error:`No API key available`};return n?.(e),e}if(!e){let e={ok:!1,error:`No input provided`};return n?.(e),e}if(_?.aborted){let e={ok:!1,error:`Cancelled`};return n?.(e),e}let y=i;if(m)y=d(y,m);else if(ee){let e=await ht();e&&(y=d(y,e))}let b=await gt();if(b&&(y+=b),c===!0||c===`auto`&&a===`html`){let e=await _t();e&&(y+=e)}if(a!==`auto`){let e=h(a);e&&(y+=e)}let x=await ut({apiKey:v,baseUrl:r?.baseUrl,model:r?.model,mcp:r?.mcp});if(!x){let e={ok:!1,error:`AI initialization failed`};return n?.(e),e}x.clearPending();let S=1,C=!1,w=[];if(Array.isArray(e)&&(e?.[0]?.type===`message`||e?.[0]?.role))await x.getPending()?.push(...e);else{let t=Array.isArray(e)?e:[e];for(let e of t){let t=e;if(typeof e==`string`&&g===`svg`||typeof e==`string`&&e.trim().startsWith(`<svg`))t=e;else if(at(e)&&(C=!0,l?.enabled!==!1&&(l?.enabled||te))){S=2;let n=l?.forceRefresh?null:wt.get(e,l?.outputFormat),i,a;if(n)i=n.recognizedData,a=n.responseId;else{let t=l?.dataPriorityInstruction||p(l?.outputFormat||`markdown`),n=await Et(e,t,void 0,{apiKey:v,baseUrl:r?.baseUrl,model:r?.model,mcp:r?.mcp},{customInstruction:void 0,useActiveInstruction:!1});if(!n.ok||!n.data)i=``,a=``;else if(i=n.data,a=n.responseId||``,l?.cacheResults!==!1){let t=l?.outputFormat||`markdown`;wt.set(e,i,t,a)}}w.push({originalData:e,recognizedData:i,recognizedAs:l?.outputFormat||`markdown`,responseId:a}),i&&(t=i)}if(t!=null){let e=g===`image`||at(t)?`input_image`:null;await x?.attachToRequest?.(t,e)}}}await x.askToDoAction(y);let T,E;try{T=await x?.sendRequest?.(u,f,null,{responseFormat:ot(a),temperature:.3,signal:_})}catch(e){E=String(e)}let D=T;if(typeof T==`string`)try{D=JSON.parse(T)}catch{D=null}let O=D?.choices?.[0]?.message?.content,k=O?it(O.trim()):null;k&&k.trim().toLowerCase()===`no text content available`&&(k=null);let A=k;if(k&&i?.includes(`Recognize data from image`))try{let e=JSON.parse(k);A=e?.recognized_data?Array.isArray(e.recognized_data)?e.recognized_data.join(`
`):typeof e.recognized_data==`string`?e.recognized_data:JSON.stringify(e.recognized_data):e?.ok===!1?null:k}catch{A=k}let j={ok:!!A&&!E,data:A||void 0,error:E||(A?void 0:C&&!w?.length?`No data recognized (model returned no text for the image)`:`No data recognized`),responseId:D?.id||x?.getResponseId?.(),processingStages:S,recognizedImages:C,intermediateRecognizedData:w.length>0?w:void 0};return n?.(j),j},Et=async(e,t,n,r,i)=>{let a=await Tt(e,{instruction:t,customInstruction:i?.customInstruction,useActiveInstruction:i?.useActiveInstruction,processingEffort:i?.recognitionEffort||`low`,processingVerbosity:i?.recognitionVerbosity||`low`,outputFormat:`auto`,outputLanguage:`auto`,enableSVGImageGeneration:`auto`}),o={ok:a.ok,data:a.data,error:a.error,responseId:a.responseId};return n?.(o),o}})))()}Dt();export{Tt as processDataWithInstruction,Et as recognizeByInstructions};