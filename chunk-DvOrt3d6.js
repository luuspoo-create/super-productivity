import{i as _,n as I,r as N,t as A}from"./chunk-BZst_ik1.js";import{$v as zi,Ag as II,C_ as XT,Cg as Hb,Dg as Hw,Dn as as,Ev as rT,Fd as se,Fv as to,Ig as Jw,J_ as hf,Lg as KT,Mu as Vr,Nd as he,Oh as y,Pg as Jl,Sn as Ye$1,T_ as Ym,Ts as K,Ud as Pt,Ug as Lm,Un as zs,Vg as Kw,Vm as E$1,Vn as Pt$1,Wa as y$1,Y_ as hi,Zg as Pm,Zh as $w,_d as xn,ac as c,bn as Xs,cm as rt,d_ as Ud,dv as mg,eg as AT,fn as He$1,hv as og,ic as a,iy as s,j_ as _$1,kv as ru,lv as lD,mv as oT,nd as q,oc as d,pg as Fm,pn as Ja,rc as S,ry as r,sm as De$1,uc as $,v_ as Wd,vg as Gm,vn as Xa,wn as Za,xn as Ya,yn as Xe$1}from"./main-M7X7B4YK.js";var Ae=`
  /* Button variants (combine with <button>) */
  .btn-primary {
    background-color: var(--c-primary);
    border-color: transparent;
    color: var(--c-contrast);
  }
  /* Filled buttons take their state layer from the label color, like Material */
  .btn-primary:hover:not(:disabled) {
    background-image: linear-gradient(
      color-mix(in srgb, currentColor 8%, transparent),
      color-mix(in srgb, currentColor 8%, transparent)
    );
  }
  .btn-primary:active:not(:disabled) {
    background-image: linear-gradient(
      color-mix(in srgb, currentColor 14%, transparent),
      color-mix(in srgb, currentColor 14%, transparent)
    );
  }
  .btn-outline {
    border-color: var(--button-primary-label);
    color: var(--button-primary-label);
  }
  .btn-text {
    border-color: transparent;
    padding: 0 var(--s);
  }
  .btn-icon {
    width: 40px;
    min-width: 40px;
    padding: 0;
    border-color: transparent;
    border-radius: 50%;
    color: var(--text-color-muted);
  }
  .btn-icon:hover:not(:disabled) { color: var(--text-color); }
  .btn-icon > svg { width: 20px; height: 20px; }
  .btn-danger { color: var(--button-warn-label); }
  .btn-outline.btn-danger { border-color: var(--button-warn-label); }
  .btn-primary.btn-danger {
    background-color: var(--c-warn);
    color: var(--c-warn-contrast);
  }

  /* Surfaces (before layout so .card.stack / .card.row keep their layout) */
  .card {
    display: block;
    padding: var(--s2);
    background: var(--card-bg);
    color: var(--text-color);
    border: 1px solid var(--extra-border-color);
    border-radius: var(--card-border-radius);
    text-align: left;
  }
  .card > :last-child { margin-bottom: 0; }
  button.card {
    width: 100%;
    min-height: 0;
    font-weight: inherit;
  }
  .card-clickable { cursor: pointer; }
  .card-clickable:hover {
    border-color: color-mix(in srgb, var(--c-primary) 50%, transparent);
    background-image: linear-gradient(var(--state-hover), var(--state-hover));
  }

  /* Layout */
  .page {
    max-width: 800px;
    margin: 0 auto;
    padding: var(--s2);
  }
  .page-header {
    display: flex;
    align-items: center;
    gap: var(--s);
    margin-bottom: var(--s2);
  }
  .page-header > :is(h1, h2, h3) { flex: 1; min-width: 0; margin: 0; }
  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--s2);
  }
  /* The gap owns the spacing; children's own margins would double it */
  .stack > * { margin-top: 0; margin-bottom: 0; }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--s);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
    gap: var(--s2);
  }
  .grow { flex: 1; min-width: 0; }

  /* List rows, like the app's settings rows */
  .list {
    display: flex;
    flex-direction: column;
    gap: var(--s);
    margin: 0 0 var(--s2) 0;
    padding: 0;
    list-style: none;
  }
  .list-item {
    display: flex;
    align-items: center;
    gap: var(--s2);
    min-height: 48px;
    padding: var(--s) var(--s2);
    background: var(--input-bg);
    color: var(--text-color);
    border: 1px solid var(--input-border-color);
    border-radius: var(--card-border-radius);
    text-align: left;
  }
  button.list-item { width: 100%; justify-content: flex-start; font-weight: inherit; }
  a.list-item { text-decoration: none; }
  :is(a, button).list-item:hover {
    background-image: linear-gradient(var(--state-hover), var(--state-hover));
  }

  /* Forms */
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--s-half);
    margin-bottom: var(--s2);
  }
  .field > label { margin: 0; }
  .field-hint, .field-error { margin: 0; font-size: var(--font-size-sm); }
  .field-hint { color: var(--text-color-muted); }
  .field-error { color: var(--color-danger); }

  /* Callouts: same tones as the app's .callout */
  .callout {
    --callout-c: var(--c-primary);
    margin-bottom: var(--s2);
    padding: var(--s2);
    border: 1px solid color-mix(in srgb, var(--callout-c) 30%, transparent);
    border-radius: var(--card-border-radius);
    background: color-mix(in srgb, var(--callout-c) 10%, transparent);
  }
  .callout > :last-child { margin-bottom: 0; }
  /* Only an icon makes it a row; flex would split plain inline text apart */
  .callout:has(> svg) { display: flex; align-items: flex-start; gap: var(--s); }
  .callout > svg { flex-shrink: 0; width: 20px; height: 20px; color: var(--callout-c); }
  .callout--success { --callout-c: var(--color-success); }
  .callout--warning { --callout-c: var(--color-warning); }
  .callout--danger { --callout-c: var(--color-danger); }

  /* Chips */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: var(--s-half);
    min-height: 24px;
    padding: 0 var(--s);
    border: 1px solid var(--chip-outline-color);
    border-radius: var(--radius-xs);
    color: var(--text-color);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-tight);
    white-space: nowrap;
  }

  /* Icons: the app's Material Symbols font, e.g. <span class="material-icons">edit</span> */
  .material-icons {
    display: inline-block;
    font-family: 'Material Symbols Outlined';
    font-size: 24px;
    font-style: normal;
    font-weight: normal;
    font-feature-settings: 'liga';
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    white-space: nowrap;
    overflow-wrap: normal;
    direction: ltr;
  }
  /* Next to a button label icons shrink to Material's 18px */
  button:not(.btn-icon) .material-icons { font-size: 18px; }

  /* Feedback states */
  .empty-state {
    padding: var(--s4) var(--s2);
    color: var(--text-color-muted);
    text-align: center;
  }
  .spinner {
    display: inline-block;
    width: 24px;
    height: 24px;
    border: 3px solid color-mix(in srgb, var(--c-primary) 20%, transparent);
    border-top-color: var(--c-primary);
    border-radius: 50%;
    animation: sp-spin 0.8s linear infinite;
  }
  /* Inside a button the spinner sits inline with the label */
  button .spinner { width: 1em; height: 1em; border-width: 2px; }
  @keyframes sp-spin { to { transform: rotate(360deg); } }

  /* Text utilities */
  .text-muted { color: var(--text-color-muted); }
  .text-primary { color: var(--c-primary); }
  .text-danger { color: var(--color-danger); }
  .text-sm { font-size: var(--font-size-sm); }

  /* Page transition */
  /* Keyframe name predates the kit upgrade; plugins may reference it */
  .page-fade { animation: fadeIn var(--transition-duration-m) ease; }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    .page-fade { animation: none; }
    .spinner { animation-duration: 2s; }
  }
`;var E=`:is(input:not([type='checkbox'], [type='radio'], [type='range'], [type='color'], [type='file']), textarea, select)`;var Me=`
<style id="sp-ui-kit">
@layer sp-ui-kit {
${`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-size: var(--font-size-md);
    line-height: var(--line-height-normal);
    -webkit-font-smoothing: antialiased;
  }

  :focus-visible {
    outline: var(--focus-ring-width) solid var(--focus-ring-color);
    outline-offset: var(--focus-ring-offset);
  }

  ::selection {
    background: color-mix(in srgb, var(--c-primary) 30%, transparent);
  }

  ::placeholder {
    color: var(--text-color-muted);
    opacity: 1;
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    margin: 0 0 var(--s) 0;
    color: var(--text-color-most-intense);
    font-weight: var(--font-weight-semibold);
    line-height: var(--line-height-snug);
  }
  h1 { font-size: var(--font-size-2xl); letter-spacing: var(--letter-spacing-tighter); margin-bottom: var(--s2); }
  h2 { font-size: var(--font-size-xl); letter-spacing: var(--letter-spacing-tight); }
  h3 { font-size: var(--font-size-lg); }
  h4 { font-size: var(--font-size-md); }
  h5 { font-size: var(--font-size-sm); }
  h6 { font-size: var(--font-size-xs); text-transform: uppercase; letter-spacing: var(--letter-spacing-wide); }

  p { margin: 0 0 var(--s2) 0; }
  small { font-size: var(--font-size-sm); }

  a { color: var(--c-primary); text-decoration: none; }
  a:hover { text-decoration: underline; }

  ul, ol { padding-left: var(--s3); margin: 0 0 var(--s2) 0; }

  hr {
    border: none;
    border-top: 1px solid var(--divider-color);
    margin: var(--s2) 0;
  }

  blockquote {
    margin: 0 0 var(--s2) 0;
    padding-left: var(--s2);
    border-left: 3px solid var(--divider-color);
    color: var(--text-color-muted);
  }

  code, kbd, pre {
    font-family: var(--font-mono-stack);
    font-size: 0.9em;
  }
  code, kbd {
    background: var(--input-bg);
    padding: var(--s-quarter) var(--s-half);
    border-radius: var(--radius-xs);
  }
  pre {
    background: var(--input-bg);
    padding: var(--s2);
    border-radius: var(--card-border-radius);
    overflow-x: auto;
    margin: 0 0 var(--s2) 0;
  }
  pre > code { background: none; padding: 0; }

  img, svg, video { max-width: 100%; }

  table { border-collapse: collapse; width: 100%; }
  th, td {
    padding: var(--s) var(--s2);
    border-bottom: 1px solid var(--divider-color);
    text-align: left;
  }
  th {
    color: var(--text-color-muted);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
  }

  /* Buttons: default = Material stroked button */
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--s);
    min-height: 40px;
    padding: 0 var(--s2);
    border: 1px solid var(--divider-color);
    border-radius: var(--radius-xs);
    background: transparent;
    color: var(--text-color);
    font-family: inherit;
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-medium);
    line-height: var(--line-height-normal);
    letter-spacing: var(--letter-spacing-normal);
    cursor: pointer;
    transition:
      background-color var(--transition-duration-s) ease-out,
      border-color var(--transition-duration-s) ease-out;
  }
  /* State layers are drawn as an image so they tint any background color */
  button:hover:not(:disabled) {
    background-image: linear-gradient(var(--state-hover), var(--state-hover));
  }
  button:active:not(:disabled) {
    background-image: linear-gradient(var(--state-pressed), var(--state-pressed));
  }
  /* :where keeps this below variant classes, so a pressed .btn-primary stays filled */
  button:where([aria-pressed='true']) {
    background-color: var(--state-selected);
  }
  button:disabled {
    opacity: var(--state-disabled-alpha);
    cursor: default;
  }

  /* Inputs: Material filled form field, as restyled by the host app */
  ${E} {
    width: 100%;
    min-height: 40px;
    padding: var(--s) var(--s2);
    background: var(--input-bg);
    color: var(--text-color);
    border: 1px solid var(--input-border-color);
    border-radius: var(--input-border-radius);
    font-family: inherit;
    font-size: var(--font-size-md);
    line-height: var(--line-height-normal);
    transition:
      background-color var(--transition-duration-s) ease-out,
      border-color var(--transition-duration-s) ease-out,
      box-shadow var(--transition-duration-s) ease-out;
  }
  ${E}:hover:not(:disabled) {
    background-color: var(--input-bg-hover);
  }
  ${E}:focus {
    outline: none;
    background-color: var(--input-bg-hover);
    border-color: var(--input-border-color-focus);
    box-shadow: 0 0 0 1px var(--input-border-color-focus);
  }
  ${E}:is(:user-invalid, [aria-invalid='true']) {
    border-color: var(--input-border-color-invalid);
  }
  ${E}:disabled {
    opacity: var(--state-disabled-alpha);
    cursor: default;
  }
  textarea { resize: vertical; }
  select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right var(--s2) center;
    padding-right: var(--s4);
  }
  option { background: var(--card-bg); color: var(--text-color); }

  input[type='checkbox'], input[type='radio'] {
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: var(--c-primary);
    cursor: pointer;
  }
  input[type='range'], progress { accent-color: var(--c-primary); }
  progress { width: 100%; }

  label {
    display: block;
    margin-bottom: var(--s-half);
    color: var(--text-color-muted);
    font-size: var(--font-size-sm);
    cursor: pointer;
  }
  /* A label wrapping its checkbox/radio reads as one inline control */
  label:has(> input:is([type='checkbox'], [type='radio'])) {
    display: inline-flex;
    align-items: center;
    gap: var(--s);
    color: var(--text-color);
    font-size: var(--font-size-md);
  }

  fieldset { margin: 0 0 var(--s2) 0; padding: 0; border: none; }
  legend { padding: 0; margin-bottom: var(--s); font-weight: var(--font-weight-medium); }

  /* Native <dialog>: Material dialog surface */
  dialog {
    width: min(560px, calc(100vw - var(--s4)));
    max-height: calc(100vh - var(--s4));
    padding: var(--s3);
    border: none;
    border-radius: var(--radius-lg);
    background: var(--card-bg);
    color: var(--text-color);
    box-shadow: var(--whiteframe-shadow-24dp);
  }
  dialog::backdrop { background: var(--c-backdrop); }
`}
${Ae}
}
</style>
`;var Ee=[`--bg`,`--bg-darker`,`--bg-lighter`,`--text-color`,`--text-color-less-intense`,`--text-color-muted`,`--text-color-most-intense`,`--card-shadow`,`--card-border-radius`,`--divider-color`,`--extra-border-color`,`--select-hover-bg`,`--c-backdrop`,`--c-primary`,`--c-accent`,`--c-warn`,`--c-contrast`,`--button-primary-label`,`--button-warn-label`,`--color-success`,`--color-danger`,`--color-warning`,`--chip-outline-color`,`--state-hover`,`--state-focus`,`--state-pressed`,`--state-selected`,`--state-disabled-alpha`,`--focus-ring-width`,`--focus-ring-offset`,`--focus-ring-color`,`--input-bg`,`--input-bg-hover`,`--input-border-color`,`--input-border-color-focus`,`--input-border-color-invalid`,`--input-border-radius`,`--scrollbar-thumb`,`--scrollbar-thumb-hover`,`--scrollbar-track`,`--whiteframe-shadow-1dp`,`--whiteframe-shadow-2dp`,`--whiteframe-shadow-3dp`,`--whiteframe-shadow-4dp`,`--whiteframe-shadow-6dp`,`--whiteframe-shadow-8dp`,`--whiteframe-shadow-12dp`,`--whiteframe-shadow-24dp`,`--s`,`--s-quarter`,`--s-half`,`--s2`,`--s3`,`--s4`,`--radius-xs`,`--radius-sm`,`--radius-md`,`--radius-lg`,`--radius-xl`,`--radius-pill`,`--transition-duration-xs`,`--transition-duration-s`,`--transition-duration-m`,`--transition-duration-l`,`--transition-standard`,`--ani-standard-timing`,`--font-primary-stack`,`--font-mono-stack`,`--font-size-xs`,`--font-size-sm`,`--font-size-md`,`--font-size-lg`,`--font-size-xl`,`--font-size-2xl`,`--font-size-3xl`,`--font-weight-medium`,`--font-weight-semibold`,`--font-weight-bold`,`--line-height-tight`,`--line-height-snug`,`--line-height-normal`,`--letter-spacing-tighter`,`--letter-spacing-tight`,`--letter-spacing-normal`,`--letter-spacing-wide`,`--task-first-line-min-height`,`--task-icon-default-opacity`,`--task-inner-padding-top-bottom`,`--task-is-done-dim-opacity`,`--task-border-radius`,`--task-c-bg`,`--task-c-selected-bg`,`--sub-task-c-bg`,`--sub-task-c-bg-done`,`--task-c-bg-done`,`--task-c-current-bg`,`--task-c-drag-drop-bg`,`--sub-task-c-bg-in-selected`,`--task-shadow`,`--task-shadow-sub-task`,`--task-current-shadow`,`--task-selected-shadow`,`--task-detail-value-color`,`--task-detail-bg`,`--task-detail-bg-hover`,`--task-detail-shadow`];var He=/* @__PURE__ */ new Set([`getTasks`,`getArchivedTasks`,`getCurrentContextTasks`,`getSelectedTask`,`getFocusedTask`,`selectTask`,`reInitData`,`updateTask`,`addTask`,`deleteTask`,`batchUpdateForProject`,`reorderTasks`,`getAllProjects`,`addProject`,`updateProject`,`deleteProject`,`getAllTags`,`addTag`,`updateTag`,`addTaskRepeatCfg`,`updateTaskRepeatCfg`,`showSnack`,`notify`,`request`,`startOAuthFlow`,`clearOAuthToken`,`translate`,`formatDate`,`getCurrentLanguage`,`openDialog`,`showIndexHtmlAsView`,`showIndexHtmlInSidePanel`,`showInWorkContext`,`closeWorkContextView`,`getActiveWorkContext`,`getDayContext`,`startTracking`,`stopTracking`,`openProject`,`getAppState`,`persistDataSynced`,`loadPersistedData`,`triggerSync`,`listSyncedDataKeys`,`registerHook`,`registerWorkContextHeaderButton`,`executeNodeScript`,`dispatchAction`,`setCounter`,`getCounter`,`incrementCounter`,`decrementCounter`,`deleteCounter`,`getAllCounters`,`getAllSimpleCounters`]);var Oe=t=>{let r=t.trim().replace(/\s+/g,``).toLowerCase();return!r||r===`transparent`||/^#[\da-f]{3}0$/.test(r)||/^#[\da-f]{6}00$/.test(r)||/^.+\/0(?:\.0+)?%?\)$/.test(r)?!0:/^(?:rgba?|hsla?)\([^,]+,[^,]+,[^,]+,0(?:\.0+)?%?\)$/.test(r)};var ze=(t,r,e)=>Oe(t)?Oe(r)?e:r:t;var U=`__hasDialogButtonHandler`;var Ne=`injected-theme-vars`;var Re=()=>{let t=document.body.classList.contains(`isDarkTheme`),r=getComputedStyle(document.body),e=i=>r.getPropertyValue(i).trim(),n=ze(e(`--card-bg`),e(`--bg-lighter`),e(`--bg`));return`
      :root {
${Ee.map(i=>`        ${i}: ${e(i)};`).join(`
`)}
        --card-bg: ${n};
        --c-warn-contrast: ${e(`--palette-warn-contrast-500`)};
        --is-dark-theme: ${t?`1`:`0`};
      }`};var Be=t=>{try{return Array.from(t.cssRules)}catch{return[]}};var Ge=()=>Array.from(document.styleSheets).flatMap(t=>{let r=new URL(t.href??document.baseURI,document.baseURI);return Be(t).filter(e=>e instanceof CSSFontFaceRule).map(e=>e.cssText.replace(/url\((['"]?)([^'")]+)\1\)/g,(n,a,i)=>`url("${new URL(i,r).href}")`))}).join(`
`);var $e=()=>`
    <style id="injected-fonts">${Ge()}</style>
    <style id="${Ne}">${Re()}</style>
    <style id="injected-base">
      body {
        background: transparent;
        color: var(--text-color);
        font-family: var(--font-primary-stack);
      }

      /* Custom scrollbar styles for plugins */
      :root {
        scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
        scrollbar-width: thin;
      }

      ::-webkit-scrollbar {
        width: 4px;
        height: 4px;
      }

      /* Track */
      ::-webkit-scrollbar-track {
        background: var(--scrollbar-track);
        border-radius: 4px;
      }

      /* Handle */
      ::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb);
        border-radius: 16px;
      }

      /* Handle on hover */
      ::-webkit-scrollbar-thumb:hover {
        background: var(--scrollbar-thumb-hover);
      }
    </style>
  `;var j=t=>{let r=t.contentDocument?.getElementById(Ne);r&&(r.textContent=Re())};var Ue=t=>`
    <script>
      (function() {
        let callId = 0;
        const bridgeToken = ${JSON.stringify(t.bridgeToken)};
        const bridgeGeneration = ${JSON.stringify(t.bridgeGeneration)};
        const pendingCalls = new Map();
        const dialogButtonHandlers = new Map();
        const hookHandlers = new Map(); // Store hook handlers by hook type
        const workContextBtnHandlers = new Map(); // button label -> onClick

        // Handle responses from parent
        window.addEventListener('message', function(event) {
          // Accept messages only from the host (our parent window).
          // Without this check, any other iframe / sibling window could
          // spoof API responses, hook events, or work-context button
          // clicks. The host always posts via the iframe's contentWindow,
          // so event.source will be window.parent in the legitimate case.
          if (event.source !== window.parent) return;
          const data = event.data;
          if (data?.type === '${as.API_RESPONSE}' && data.callId) {
            const resolver = pendingCalls.get(data.callId);
            if (resolver) {
              pendingCalls.delete(data.callId);
              resolver.resolve(data.result);
            }
          } else if (data?.type === '${as.API_ERROR}' && data.callId) {
            const resolver = pendingCalls.get(data.callId);
            if (resolver) {
              pendingCalls.delete(data.callId);
              resolver.reject(new Error(data.error));
            }
          } else if (data?.type === '${as.DIALOG_BUTTON_CLICK}') {
            // Handle dialog button clicks
            const key = data.dialogCallId + ':' + data.buttonIndex;
            const handler = dialogButtonHandlers.get(key);
            if (handler) {
              Promise.resolve()
                .then(() => handler())
                .then((result) => {
                  window.parent.postMessage({
                    type: '${as.DIALOG_BUTTON_RESPONSE}',
                    bridgeToken: bridgeToken,
                    bridgeGeneration: bridgeGeneration,
                    dialogCallId: data.dialogCallId,
                    buttonIndex: data.buttonIndex,
                    result: result
                  }, '*');
                })
                .catch((error) => {
                  window.parent.postMessage({
                    type: '${as.DIALOG_BUTTON_RESPONSE}',
                    bridgeToken: bridgeToken,
                    bridgeGeneration: bridgeGeneration,
                    dialogCallId: data.dialogCallId,
                    buttonIndex: data.buttonIndex,
                    error: error instanceof Error ? error.message : 'Unknown dialog button error'
                  }, '*');
                });
            }
          } else if (data?.type === '${as.WORK_CONTEXT_BTN_CLICK}') {
            const handler = workContextBtnHandlers.get(data.buttonHandlerId);
            if (handler) {
              try {
                handler(data.ctx);
              } catch (error) {
                console.error('Plugin work-context button handler error:', error);
              }
            }
          } else if (data?.type === '${as.HOOK_EVENT}') {
            // Handle hook events
            const handlers = hookHandlers.get(data.hook);
            if (handlers && handlers.length > 0) {
              handlers.forEach(handler => {
                try {
                  handler(data.payload);
                } catch (error) {
                  // console, not PluginLog: this runs inside the iframe, where
                  // the host's PluginLog global does not exist.
                  console.error('Plugin hook handler error:', error);
                }
              });
            }
          }
        });

        // Simple API call function
        function callApi(method, args) {
          return new Promise((resolve, reject) => {
            const id = ++callId;
            pendingCalls.set(id, { resolve, reject });

            // Special handling for openDialog to store button handlers
            let processedArgs = args;
            if (method === 'openDialog' && args && args[0] && args[0].buttons) {
              processedArgs = [...args];
              processedArgs[0] = {
                ...args[0],
                buttons: args[0].buttons.map((button, index) => {
                  if (button.onClick) {
                    // Store the handler
                    const key = id + ':' + index;
                    dialogButtonHandlers.set(key, button.onClick);
                    // Remove onClick from serialized data
                    const { onClick, ...buttonWithoutHandler } = button;
                    return { ...buttonWithoutHandler, ${U}: true };
                  }
                  return button;
                })
              };
            }

            // Special handling for registerHook to store handlers locally
            if (method === 'registerHook' && args && args.length >= 2) {
              const [hook, handler] = args;
              if (typeof handler === 'function') {
                // Store handler locally
                if (!hookHandlers.has(hook)) {
                  hookHandlers.set(hook, []);
                }
                hookHandlers.get(hook).push(handler);

                // Pass a placeholder to parent - parent will send events back to us
                processedArgs = [hook, 'IFRAME_HANDLER'];
              } else {
                processedArgs = args;
              }
            }

            window.parent.postMessage({
              type: '${as.API_CALL}',
              bridgeToken: bridgeToken,
              bridgeGeneration: bridgeGeneration,
              method: method,
              args: processedArgs || [],
              callId: id
            }, '*');

            // Timeout after 30 seconds; sign-in waits on the user, so it gets
            // the host's OAUTH_REDIRECT_TIMEOUT_MS (5 min, plugin-oauth.service) plus a margin.
            setTimeout(() => {
              if (pendingCalls.has(id)) {
                pendingCalls.delete(id);
                reject(new Error('API call timeout'));
              }
            }, method === 'startOAuthFlow' ? 330000 : 30000);
          });
        }

        function unsupportedIframeRegistration(method) {
          return () => Promise.reject(
            new Error(method + ' is only supported in plugin.js, not iframe index.html')
          );
        }

        // Create the PluginAPI object with all methods
        const pluginApi = {
          cfg: ${JSON.stringify(t.baseCfg).replace(/</g,`\\u003c`)},

          // Add Hooks enum (kept in sync with PluginHooks via JSON.stringify
          // of the real source \u2014 no hand-edited mirror to drift).
          Hooks: ${JSON.stringify(r({},He$1))},

          // Task methods
          getTasks: () => callApi('getTasks'),
          getArchivedTasks: () => callApi('getArchivedTasks'),
          getCurrentContextTasks: () => callApi('getCurrentContextTasks'),
          getSelectedTask: () => callApi('getSelectedTask'),
          getFocusedTask: () => callApi('getFocusedTask'),
          selectTask: (taskId) => callApi('selectTask', [taskId]),
          reInitData: () => callApi('reInitData'),
          updateTask: (taskId, updates, options) =>
            callApi('updateTask', options ? [taskId, updates, options] : [taskId, updates]),
          addTask: (taskData) => callApi('addTask', [taskData]),
          deleteTask: (taskId) => callApi('deleteTask', [taskId]),
          batchUpdateForProject: (request) => callApi('batchUpdateForProject', [request]),

          // Project methods
          getAllProjects: () => callApi('getAllProjects'),
          addProject: (projectData) => callApi('addProject', [projectData]),
          updateProject: (projectId, updates) => callApi('updateProject', [projectId, updates]),
          deleteProject: (projectId) => callApi('deleteProject', [projectId]),

          // Tag methods
          getAllTags: () => callApi('getAllTags'),
          addTag: (tagData) => callApi('addTag', [tagData]),
          updateTag: (tagId, updates) => callApi('updateTag', [tagId, updates]),

          // Task repeat config methods
          addTaskRepeatCfg: (taskId, schedule) => callApi('addTaskRepeatCfg', [taskId, schedule]),
          updateTaskRepeatCfg: (repeatCfgId, updates) => callApi('updateTaskRepeatCfg', [repeatCfgId, updates]),

          // Task ordering
          reorderTasks: (taskIds, contextId, contextType) => callApi('reorderTasks', [taskIds, contextId, contextType]),

          // UI methods
          // A snack action's onClick cannot cross postMessage (DataCloneError would drop
          // the whole snack); show the message without the button instead.
          showSnack: (cfg) => {
            const { action, ...rest } = cfg || {};
            return callApi('showSnack', [rest]);
          },
          notify: (cfg) => callApi('notify', [cfg]),
          request: (url, options) => callApi('request', [url, options]),
          // published, unscoped OAuth API only \u2014 tokenKey is a host \u2194 bundled
          // Google Calendar contract
          startOAuthFlow: (config) => callApi('startOAuthFlow', [config]),
          clearOAuthToken: () => callApi('clearOAuthToken'),
          openDialog: (cfg) => callApi('openDialog', [cfg]),
          showIndexHtmlAsView: () => callApi('showIndexHtmlAsView'),
          showIndexHtmlInSidePanel: () => callApi('showIndexHtmlInSidePanel'),
          showInWorkContext: () => callApi('showInWorkContext'),
          closeWorkContextView: () => callApi('closeWorkContextView'),
          getActiveWorkContext: () => callApi('getActiveWorkContext'),
          getDayContext: () => callApi('getDayContext'),
          startTracking: (taskId) => callApi('startTracking', [taskId]),
          stopTracking: () => callApi('stopTracking'),
          openProject: (projectId) => callApi('openProject', [projectId]),
          getAppState: () => callApi('getAppState'),

          // Persistence methods (optional second arg = key, forwarded by callApi)
          persistDataSynced: (data, key) => callApi('persistDataSynced', [data, key]),
          loadPersistedData: (key) => callApi('loadPersistedData', [key]),
          loadSyncedData: (key) => callApi('loadPersistedData', [key]), // Alias
          triggerSync: () => callApi('triggerSync'),
          listSyncedDataKeys: (prefix) => callApi('listSyncedDataKeys', [prefix]),

          // Registration methods
          registerHook: (hook, handler) => callApi('registerHook', [hook, handler]),
          registerHeaderButton: unsupportedIframeRegistration('registerHeaderButton'),
          registerMenuEntry: unsupportedIframeRegistration('registerMenuEntry'),
          registerTaskContextMenuEntry: unsupportedIframeRegistration('registerTaskContextMenuEntry'),
          registerTaskDetailBlock: unsupportedIframeRegistration('registerTaskDetailBlock'),
          registerConfigHandler: unsupportedIframeRegistration('registerConfigHandler'),
          registerShortcut: unsupportedIframeRegistration('registerShortcut'),
          unregisterShortcut: unsupportedIframeRegistration('unregisterShortcut'),
          registerSidePanelButton: unsupportedIframeRegistration('registerSidePanelButton'),
          registerWorkContextHeaderButton: (cfg) => {
            // onClick is not structured-cloneable across postMessage; keep it
            // locally, keyed by the button's label, and send the rest of the
            // cfg. The host rebuilds onClick as a proxy and posts a
            // WORK_CONTEXT_BTN_CLICK back (carrying the label) on invocation.
            // Keying by label \u2014 which the host also dedups on \u2014 means
            // re-registering a button overwrites instead of leaking.
            workContextBtnHandlers.set(cfg.label, cfg.onClick);
            const { onClick, ...rest } = cfg;
            return callApi('registerWorkContextHeaderButton', [rest]);
          },

          // Node execution (if available)
          executeNodeScript: (request) => callApi('executeNodeScript', [request]),

          // Action dispatch
          dispatchAction: (action) => callApi('dispatchAction', [action]),

          // Simple counters
          setCounter: (id, value) => callApi('setCounter', [id, value]),
          getCounter: (id) => callApi('getCounter', [id]),
          incrementCounter: (id, incrementBy) => callApi('incrementCounter', [id, incrementBy]),
          decrementCounter: (id, decrementBy) => callApi('decrementCounter', [id, decrementBy]),
          deleteCounter: (id) => callApi('deleteCounter', [id]),
          getAllCounters: () => callApi('getAllCounters'),
          getAllSimpleCounters: () => callApi('getAllSimpleCounters'),

          // i18n
          translate: (key, params) => callApi('translate', [key, params]),
          formatDate: (date, format) => callApi('formatDate', [date, format]),
          getCurrentLanguage: () => callApi('getCurrentLanguage'),

          // Readiness signal for iframe plugins.
          //
          // NOTE \u2014 semantic difference from host-side onReady:
          // The host implementation pings the Electron IPC bridge with retry before
          // firing the callback (handles cold-boot races for nodeExecution plugins).
          // Here, we just fire on the next microtask. This is acceptable because:
          //   1. Iframe plugins are rendered on user navigation, long after host
          //      startup \u2014 the cold-boot window has already passed.
          //   2. executeNodeScript calls in iframe plugins proxy through the host
          //      via callApi(); the host applies its own ping logic per call site.
          // If iframe plugins ever auto-render at startup, route this through a
          // host-side RPC that calls PluginService._fireOnReady.
          onReady: (fn) => {
            queueMicrotask(() => {
              try {
                Promise.resolve(fn()).catch((err) => {
                  console.error('[Plugin] onReady callback error:', err);
                });
              } catch (err) {
                console.error('[Plugin] onReady callback error:', err);
              }
            });
          },

          // Teardown signal \u2014 no-op in iframes: the host unmounts the iframe on
          // unload, which takes its timers/listeners with it. Provided so plugin
          // code can call onUnload unconditionally on both execution paths.
          onUnload: (fn) => {},

          // Message handling
          onMessage: (handler) => {
            // Store the handler and set up message listener
            window.__pluginMessageHandler = handler;
            window.addEventListener('message', async (event) => {
              // Same origin-check rationale as the listener above \u2014
              // accept only messages from our parent host.
              if (event.source !== window.parent) return;
              if (event.data?.type === '${as.MESSAGE}' && window.__pluginMessageHandler) {
                try {
                  const result = await window.__pluginMessageHandler(event.data.message);
                  event.source?.postMessage({
                    type: '${as.MESSAGE_RESPONSE}',
                    messageId: event.data.messageId,
                    result
                  }, '*');
                } catch (error) {
                  event.source?.postMessage({
                    type: '${as.MESSAGE_ERROR}',
                    messageId: event.data.messageId,
                    error: error instanceof Error ? error.message : 'Unknown error'
                  }, '*');
                }
              }
            });
          }
        };

        // Name the real alternatives when plugin code reads a member the
        // iframe lacks (see unknown-plugin-api-member.util.ts); reads still
        // return undefined so feature detection keeps working.
        const unknownMemberMessage = (${Za.toString()});
        const knownMembers = ${JSON.stringify(Ja)};
        const ignoredProbes = ${JSON.stringify([...Ya])};
        const warnedMembers = new Set();
        window.PluginAPI = new Proxy(pluginApi, {
          get: (target, prop) => {
            if (
              typeof prop === 'string' &&
              !(prop in target) &&
              !ignoredProbes.includes(prop) &&
              !warnedMembers.has(prop)
            ) {
              warnedMembers.add(prop);
              console.warn('[Plugin] ' + (knownMembers.includes(prop)
                ? 'PluginAPI.' + prop + ' is only available in plugin.js, not in iframe index.html.'
                : unknownMemberMessage(prop, knownMembers, '${Xa}')));
            }
            return target[prop];
          },
        });

        // Notify parent that plugin is ready
        window.parent.postMessage({
          type: '${as.READY}',
          bridgeToken: bridgeToken,
          bridgeGeneration: bridgeGeneration,
          pluginId: '${t.pluginId}'
        }, '*');
      })();
    <\/script>
  `;var De=t=>{let r=Ue(t),a=$e()+(t.manifest.uiKit!==!1?Me:``)+r,i=t.indexHtml,g=i.match(/<head[^>]*>/i);if(g){let p=g.index+g[0].length;return i.slice(0,p)+a+i.slice(p)}return a+i};var Le=async(t,r$1)=>{let{data:e}=t;if(!(!e||typeof e!=`object`)&&je(e,r$1)){if(r$1.boundMethods||(r$1.boundMethods=r$1.pluginBridge.createBoundMethods(r$1.pluginId,r$1.manifest)),e.type===as.API_CALL&&e.callId){let{method:n,args:a=[],callId:i}=e;try{if(!He.has(n))throw new Error(`Unknown API method: ${n}`);if(n===`registerWorkContextHeaderButton`&&a.length>=1){let d=a[0],c=d.label;if(typeof c!=`string`||!c)throw new Error(`registerWorkContextHeaderButton requires a string label`);let l=s(r({},d),{onClick:O=>{t.source?.postMessage({type:as.WORK_CONTEXT_BTN_CLICK,buttonHandlerId:c,ctx:O},`*`)}}),y=r$1.boundMethods.registerWorkContextHeaderButton,I=await y(l);t.source?.postMessage({type:as.API_RESPONSE,callId:i,result:I},{targetOrigin:`*`});return}if(n===`registerHook`){let d=r$1.pluginBridge;if(a.length>=2){let[c,l]=a;y.log(`Plugin iframe registerHook:`,{hook:c,handlerPlaceholder:l,pluginId:r$1.pluginId});let h;if(l===`IFRAME_HANDLER`){let y=I=>{t.source?.postMessage({type:as.HOOK_EVENT,hook:c,payload:I},`*`)};h=await d.registerHook(r$1.pluginId,c,y)}else throw new Error(`Iframe registerHook calls must use IFRAME_HANDLER`);t.source?.postMessage({type:as.API_RESPONSE,callId:i,result:h},{targetOrigin:`*`});return}}let g=r$1.boundMethods;if(g&&typeof g[n]==`function`){let d=await g[n](...a||[]);t.source?.postMessage({type:as.API_RESPONSE,callId:i,result:d},`*`);return}let p=r$1.pluginBridge;if(typeof p[n]!=`function`)throw new Error(`Unknown API method: ${n}`);if(n===`openDialog`&&a.length>=1){let d=a[0];d.buttons&&(d.buttons=d.buttons.map((l,h)=>{if(l[U]){let y=r({},l);return delete y[U],s(r({},y),{onClick:async()=>(t.source?.postMessage({type:as.DIALOG_BUTTON_CLICK,buttonIndex:h,dialogCallId:i},{targetOrigin:`*`}),new Promise((I,O)=>{let F=k=>{k.source===t.source&&k.data?.bridgeToken===r$1.bridgeToken&&k.data?.bridgeGeneration===r$1.bridgeGeneration&&k.data?.type===as.DIALOG_BUTTON_RESPONSE&&k.data?.dialogCallId===i&&k.data?.buttonIndex===h&&(window.removeEventListener(`message`,F),k.data.error?O(new Error(k.data.error)):I(k.data.result))};window.addEventListener(`message`,F)}))})}return l}));let c=await p[n](d);t.source?.postMessage({type:as.API_RESPONSE,callId:i,result:c},`*`)}else{let d=await p[n](...a||[]);t.source?.postMessage({type:as.API_RESPONSE,callId:i,result:d},`*`)}}catch(g){t.source?.postMessage({type:as.API_ERROR,callId:i,error:g instanceof Error?g.message:`Unknown error`},`*`)}}if(e.type===as.MESSAGE&&e.messageId)try{let n=await r$1.pluginBridge.sendMessageToPlugin(r$1.pluginId,e.message);t.source?.postMessage({type:as.MESSAGE_RESPONSE,messageId:e.messageId,result:n},`*`)}catch(n){t.source?.postMessage({type:as.MESSAGE_ERROR,messageId:e.messageId,error:n instanceof Error?n.message:`Unknown error`},`*`)}e.type===as.READY&&e.pluginId===r$1.pluginId&&y.log(`Plugin ${r$1.pluginId} is ready`)}};var je=(t,r)=>!(/* @__PURE__ */ new Set([as.API_CALL,as.MESSAGE,as.READY])).has(t.type)||t.type===as.MESSAGE?!0:t.bridgeToken===r.bridgeToken&&t.bridgeGeneration===r.bridgeGeneration;var Fe=[`iframe`];function We(t,r){if(t&1&&(zi(0,`mat-card`,3)(1,`mat-card-content`)(2,`div`,5),Fm(3,`mat-progress-spinner`,6),zi(4,`p`),AT(5),KT(6,`translate`),Jl()()()()),t&2){let e=Jw(2);lD(5),mg(XT(6,1,e.T.PLUGINS.LOADING_INTERFACE))}}function Ve(t,r){if(t&1&&(zi(0,`div`,4),Fm(1,`mat-progress-spinner`,7),zi(2,`p`),AT(3),KT(4,`translate`),Jl()()),t&2){let e=Jw(2);lD(3),mg(XT(4,1,e.T.PLUGINS.LOADING_PLUGIN))}}function Ke(t,r){if(t&1&&Hw(0,We,7,3,`mat-card`,3)(1,Ve,5,3,`div`,4),t&2){let e=Jw();$w(e.showFullUI?0:1)}}function qe(t,r){if(t&1){let e=Kw();zi(0,`mat-card`,8)(1,`mat-card-header`)(2,`mat-card-title`)(3,`mat-icon`,10),AT(4,`error`),Jl(),AT(5),KT(6,`translate`),Jl()(),zi(7,`mat-card-content`)(8,`p`),AT(9),Jl(),zi(10,`button`,11),Gm(`click`,function(){Ud(e);let a=Jw(2);return Wd(a.goBack())}),AT(11),KT(12,`translate`),Jl()()()}if(t&2){let e=Jw(2);lD(5),ru(` `,XT(6,3,e.T.PLUGINS.ERROR_LOADING_PLUGIN),` `),lD(4),mg(e.error()),lD(2),ru(` `,XT(12,5,e.T.PLUGINS.GO_BACK),` `)}}function Je(t,r){if(t&1&&(zi(0,`div`,9)(1,`mat-icon`),AT(2,`error_outline`),Jl(),zi(3,`p`),AT(4),Jl()()),t&2){let e=Jw(2);lD(4),mg(e.error())}}function Xe(t,r){if(t&1&&Hw(0,qe,13,7,`mat-card`,8)(1,Je,5,1,`div`,9),t&2){let e=Jw();$w(e.showFullUI?0:1)}}function Ye(t,r){if(t&1){let e=Kw();zi(0,`div`,12)(1,`iframe`,13,0),Gm(`load`,function(){Ud(e);let a=Jw();return Wd(a.onIframeLoad())}),Jl()()}if(t&2){let e=Jw();og(`is-resizing`,e.isResizing()),lD(),og(`hidden`,e.isLoading()),Pm(`srcdoc`,e.iframeSrcdoc(),II),Lm(`data-plugin-id`,e.pluginId())}}var Lt=(()=>{class t{constructor(){this.showFullUI=!0,this.useSidePanelConfig=!1,this.skipCleanupOnDestroy=!1,this._route=_$1(he),this._router=_$1(se),this._elRef=_$1(to),this._sanitizer=_$1(Pt),this._pluginService=_$1(Xs),this._pluginBridge=_$1(Ye$1),this._cleanupService=_$1(Xe$1),this._translateService=_$1(rt),this._layoutService=_$1(Vr),this._globalThemeService=_$1(zs),this._customThemeService=_$1(Pt$1),this.T=E$1,this.pluginId=hi(``),this.isLoading=hi(!0),this.error=hi(null),this.iframeSrcdoc=hi(null),this.isResizing=this._layoutService.isPanelResizing,this._themeSync=hf(()=>{this._globalThemeService.isDarkTheme(),this._customThemeService.appliedThemeVersion();let e=this.iframeRef?.nativeElement;e&&j(e)}),this._isDestroyed=!1}async ngOnInit(){if(this.directPluginId){this.pluginId.set(this.directPluginId),await this._waitForPluginSystem();try{await this._loadPluginIndex(this.directPluginId)}catch(e){y.err(`Failed to load plugin index:`,e),this.error.set(e instanceof Error?e.message:`Failed to load plugin`),this.isLoading.set(!1)}return}this._routeSubscription=this._route.paramMap.subscribe(async e=>{let n=e.get(`pluginId`);if(y.log(`Route paramMap changed, newPluginId:`,n,`currentPluginId:`,this.pluginId()),!n){this.error.set(`Plugin ID not provided`),this.isLoading.set(!1);return}if(this.pluginId()===n){y.log(`Same plugin ID, skipping reload`);return}y.log(`Navigating from plugin "${this.pluginId()}" to plugin "${n}"`),this._cleanupIframeCommunication(),this.isLoading.set(!0),this.error.set(null),this.pluginId.set(n),await this._waitForPluginSystem();try{await this._loadPluginIndex(n)}catch(a){y.err(`Failed to load plugin index:`,a),this.error.set(a instanceof Error?a.message:`Failed to load plugin`),this.isLoading.set(!1)}})}async _waitForPluginSystem(){if(!this._pluginService.isInitialized())try{await this._pluginService.initializePlugins()}catch(e){throw y.err(`Failed to initialize plugin system:`,e),/* @__PURE__ */ new Error(`Failed to initialize plugin system`)}}ngOnDestroy(){this._isDestroyed=!0,this._cleanupIframeCommunication(),this._routeSubscription&&this._routeSubscription.unsubscribe()}goBack(){this._router.navigate([`/config`],{fragment:`plugins`})}async _getIndexHtmlWhenLoaded(e){return this._pluginService.getPluginIndexHtml(e)||(this._pluginService.pluginStates().get(e)?.status!==`loading`?null:(y.log(`Plugin ${e} is still loading, waiting before opening index`),await this._pluginService.activatePlugin(e),this._pluginService.getPluginIndexHtml(e)))}async _loadPluginIndex(e){y.log(`Loading plugin index for: ${e}`);let n=await this._getIndexHtmlWhenLoaded(e);if(this.pluginId()!==e){y.log(`Plugin ${e} load superseded by ${this.pluginId()}`);return}if(!n){y.err(`No index.html content found for plugin: ${e}`);let l=(await this._pluginService.getAllPlugins()).find(h=>h.manifest.id===e);throw l?l.manifest.iFrame?l.error?new Error(l.error):/* @__PURE__ */ new Error(`Plugin index.html not loaded`):/* @__PURE__ */ new Error(`Plugin does not support iframes`):/* @__PURE__ */ new Error(`Plugin not found`)}let i=(await this._pluginService.getAllPlugins()).find(c=>c.manifest.id===e);if(!i)throw new Error(`Plugin not found`);let g=await this._pluginService.getBaseCfg();if(this._isDestroyed)return;let p={pluginId:e,manifest:i.manifest,indexHtml:n,baseCfg:this.taskDetailContext?s(r({},g),{taskDetail:this.taskDetailContext}):g,pluginBridge:this._pluginBridge,bridgeToken:this._createBridgeToken(),bridgeGeneration:this._pluginService.getPluginIframeGeneration(e),boundMethods:this._pluginBridge.createBoundMethods(e,i.manifest)},d=De(p);this._messageListener=async c=>{let l=c,h=this._getPluginIframeWindow();!h||l.source!==h||this._pluginService.getPluginIframeGeneration(p.pluginId)===p.bridgeGeneration&&this._pluginService.getPluginIndexHtml(p.pluginId)&&await Le(l,p)},window.addEventListener(`message`,this._messageListener),this.iframeSrcdoc.set(this._sanitizer.bypassSecurityTrustHtml(d)),this.isLoading.set(!1),y.log(`Plugin ${e} iframe srcdoc set, loading complete`)}_createBridgeToken(){let e=/* @__PURE__ */ new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,n=>n.toString(16).padStart(2,`0`)).join(``)}_getPluginIframeWindow(){return this._elRef.nativeElement.querySelector(`iframe[data-plugin-iframe]`)?.contentWindow??null}_cleanupIframeCommunication(){let e=this.pluginId();y.log(`Cleaning up iframe communication for plugin: ${e}`),this._messageListener&&(window.removeEventListener(`message`,this._messageListener),this._messageListener=void 0,y.log(`Removed message listener for plugin: ${e}`)),e&&!this.skipCleanupOnDestroy&&!this.taskDetailContext&&(this._cleanupService.cleanupPlugin(e),y.log(`Cleaned up plugin references for: ${e}`)),this.iframeSrcdoc.set(this._sanitizer.bypassSecurityTrustHtml(`<html><body></body></html>`)),y.log(`Reset iframe to empty document for plugin: ${e}`)}onIframeLoad(){y.log(`Plugin iframe loaded for plugin:`,this.pluginId()),this.iframeRef?.nativeElement&&this.pluginId()&&!this.taskDetailContext&&this._cleanupService.registerIframe(this.pluginId(),this.iframeRef.nativeElement),this.iframeRef?.nativeElement&&j(this.iframeRef.nativeElement)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Hb({type:t,selectors:[[`plugin-index`]],viewQuery:function(n,a){if(n&1&&Ym(Fe,5),n&2){let i;rT(i=oT())&&(a.iframeRef=i.first)}},inputs:{directPluginId:`directPluginId`,showFullUI:`showFullUI`,useSidePanelConfig:`useSidePanelConfig`,skipCleanupOnDestroy:`skipCleanupOnDestroy`,taskDetailContext:`taskDetailContext`},decls:4,vars:4,consts:[[`iframe`,``],[1,`plugin-index-container`],[1,`iframe-container`,3,`is-resizing`],[1,`loading-card`],[1,`simple-loading`],[1,`loading-content`],[`mode`,`indeterminate`,`diameter`,`40`],[`mode`,`indeterminate`,`diameter`,`24`],[1,`error-card`],[1,`simple-error`],[`color`,`warn`],[`mat-button`,``,`color`,`primary`,3,`click`],[1,`iframe-container`],[`data-plugin-iframe`,``,`sandbox`,`allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads`,1,`plugin-iframe`,3,`load`,`srcdoc`]],template:function(n,a){n&1&&(zi(0,`div`,1),Hw(1,Ke,2,1),Hw(2,Xe,2,1),Hw(3,Ye,3,6,`div`,2),Jl()),n&2&&(Pm(`@pluginSwitch`,a.pluginId()),lD(),$w(a.isLoading()?1:-1),lD(),$w(a.error()?2:-1),lD(),$w(a.iframeSrcdoc()&&!a.error()?3:-1))},dependencies:[q,xn,K,N,_,A,I,De$1],styles:[`@media screen and (min-width:600px){.isNoMac[_ngcontent-%COMP%]{scrollbar-color:var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);scrollbar-width:4px}.isNoMac[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar{width:4px;height:4px}.isNoMac[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-track{background:var(--%NS%scrollbar-track);border-radius:var(--%NS%card-border-radius)}.isNoMac[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{background:var(--%NS%scrollbar-thumb);border-radius:16px}.isNoMac[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover{background:var(--%NS%scrollbar-thumb-hover)}}@media screen and (max-width:599px){.isNoTouchOnly[_ngcontent-%COMP%]{scrollbar-color:var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);scrollbar-width:4px}.isNoTouchOnly[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar{width:4px;height:4px}.isNoTouchOnly[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-track{background:var(--%NS%scrollbar-track);border-radius:var(--%NS%card-border-radius)}.isNoTouchOnly[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{background:var(--%NS%scrollbar-thumb);border-radius:16px}.isNoTouchOnly[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover{background:var(--%NS%scrollbar-thumb-hover)}}.plugin-index-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;overflow:hidden}.loading-card[_ngcontent-%COMP%], .error-card[_ngcontent-%COMP%]{margin:2rem;max-width:600px;align-self:center}.loading-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem}.loading-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--%NS%text-color-muted)}.error-card[_ngcontent-%COMP%]   .mat-card-header[_ngcontent-%COMP%]   .mat-card-title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;color:var(--%NS%color-danger)}.error-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-bottom:1rem;color:var(--%NS%text-color)}.simple-loading[_ngcontent-%COMP%], .simple-error[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:var(--%NS%s2)}.simple-error[_ngcontent-%COMP%]{color:var(--%NS%color-danger)}.simple-error[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:48px;width:48px;height:48px}.simple-loading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .simple-error[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;opacity:.7}.iframe-container[_ngcontent-%COMP%]{flex:1;position:relative;overflow:hidden}.iframe-container.is-resizing[_ngcontent-%COMP%], .iframe-container.is-resizing[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%]{pointer-events:none}.plugin-iframe[_ngcontent-%COMP%]{width:100%;height:100%;border:none;background:transparent;scrollbar-color:var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);scrollbar-width:4px}.plugin-iframe[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar{width:4px;height:4px}.plugin-iframe[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-track{background:var(--%NS%scrollbar-track);border-radius:var(--%NS%card-border-radius)}.plugin-iframe[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{background:var(--%NS%scrollbar-thumb);border-radius:16px}.plugin-iframe[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover{background:var(--%NS%scrollbar-thumb-hover)}.plugin-iframe.hidden[_ngcontent-%COMP%]{visibility:hidden}`],data:{animation:[a(`pluginSwitch`,[d(`* => *`,[S({opacity:0,transform:y$1}),c($,S({opacity:1,transform:`none`}))])])]}})}}return t})();export{Lt as t};