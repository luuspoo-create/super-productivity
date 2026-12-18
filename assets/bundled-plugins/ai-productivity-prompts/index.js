(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={context:void 0,registry:void 0,effects:void 0,done:!1,getContextId(){return t(this.context.count)},getNextContextId(){return t(this.context.count++)}};function t(t){let n=String(t),r=n.length-1;return e.context.id+(r?String.fromCharCode(96+r):``)+n}function n(t){e.context=t}var r=(e,t)=>e===t,i=Symbol(`solid-track`),a={equals:r},o=null,s=re,c=1,l=2,u={owned:null,cleanups:null,context:null,owner:null},d=null,f=null,p=null,m=null,h=null,g=0;function _(e,t){let n=p,r=d,i=e.length===0,a=t===void 0?r:t,o=i?u:{owned:null,cleanups:null,context:a?a.context:null,owner:a},s=i?e:()=>e(()=>S(()=>F(o)));d=o,p=null;try{return N(s,!0)}finally{p=n,d=r}}function v(e,t){t=t?Object.assign({},a,t):a;let n={value:e,observers:null,observerSlots:null,comparator:t.equals||void 0};return[ee.bind(n),e=>(typeof e==`function`&&(e=f&&f.running&&f.sources.has(n)?e(n.tValue):e(n.value)),te(n,e))]}function y(e,t,n){k(j(e,t,!1,c))}function b(e,t,n){s=ie;let r=j(e,t,!1,c),i=O&&D(O);i&&(r.suspense=i),(!n||!n.render)&&(r.user=!0),h?h.push(r):k(r)}function x(e,t,n){n=n?Object.assign({},a,n):a;let r=j(e,t,!0,0);return r.observers=null,r.observerSlots=null,r.comparator=n.equals||void 0,k(r),ee.bind(r)}function S(e){if(p===null)return e();let t=p;p=null;try{return e()}finally{p=t}}function C(e){b(()=>S(e))}function w(e){return d===null||(d.cleanups===null?d.cleanups=[e]:d.cleanups.push(e)),e}var[T,E]=v(!1);function D(e){let t;return d&&d.context&&(t=d.context[e.id])!==void 0?t:e.defaultValue}var O;function ee(){let e=f&&f.running;if(this.sources&&(e?this.tState:this.state)){if((e?this.tState:this.state)===c)k(this);else{let e=m;m=null,N(()=>P(this),!1),m=e}}if(p){let e=this.observers;if(!e||e[e.length-1]!==p){let t=e?e.length:0;p.sources?(p.sources.push(this),p.sourceSlots.push(t)):(p.sources=[this],p.sourceSlots=[t]),e?(e.push(p),this.observerSlots.push(p.sources.length-1)):(this.observers=[p],this.observerSlots=[p.sources.length-1])}}return e&&f.sources.has(this)?this.tValue:this.value}function te(e,t,n){let r=f&&f.running&&f.sources.has(e)?e.tValue:e.value;if(!e.comparator||!e.comparator(r,t)){if(f){let r=f.running;(r||!n&&f.sources.has(e))&&(f.sources.add(e),e.tValue=t),r||(e.value=t)}else e.value=t;e.observers&&e.observers.length&&N(()=>{for(let t=0;t<e.observers.length;t+=1){let n=e.observers[t],r=f&&f.running;r&&f.disposed.has(n)||((r?!n.tState:!n.state)&&(n.pure?m.push(n):h.push(n),n.observers&&ae(n)),r?n.tState=c:n.state=c)}if(m.length>1e6)throw m=[],Error()},!1)}return t}function k(e){if(!e.fn)return;F(e);let t=g;A(e,f&&f.running&&f.sources.has(e)?e.tValue:e.value,t),f&&!f.running&&f.sources.has(e)&&queueMicrotask(()=>{N(()=>{f&&(f.running=!0),p=d=e,A(e,e.tValue,t),p=d=null},!1)})}function A(e,t,n){let r,i=d,a=p;p=d=e;try{r=e.fn(t)}catch(t){return e.pure&&(f&&f.running?(e.tState=c,e.tOwned&&e.tOwned.forEach(F),e.tOwned=void 0):(e.state=c,e.owned&&e.owned.forEach(F),e.owned=null)),e.updatedAt=n+1,I(t)}finally{p=a,d=i}(!e.updatedAt||e.updatedAt<=n)&&(e.updatedAt!=null&&`observers`in e?te(e,r,!0):f&&f.running&&e.pure?(f.sources.has(e)||(e.value=r),f.sources.add(e),e.tValue=r):e.value=r,e.updatedAt=n)}function j(e,t,n,r=c,i){let a={fn:e,state:r,updatedAt:null,owned:null,sources:null,sourceSlots:null,cleanups:null,value:t,owner:d,context:d?d.context:null,pure:n};return f&&f.running&&(a.state=0,a.tState=r),d===null||d!==u&&(f&&f.running&&d.pure?d.tOwned?d.tOwned.push(a):d.tOwned=[a]:d.owned?d.owned.push(a):d.owned=[a]),a}function M(e){let t=f&&f.running;if((t?e.tState:e.state)===0)return;if((t?e.tState:e.state)===l)return P(e);if(e.suspense&&S(e.suspense.inFallback))return e.suspense.effects.push(e);let n=[e];for(;(e=e.owner)&&(!e.updatedAt||e.updatedAt<g);){if(t&&f.disposed.has(e))return;(t?e.tState:e.state)&&n.push(e)}for(let r=n.length-1;r>=0;r--){if(e=n[r],t){let t=e,i=n[r+1];for(;(t=t.owner)&&t!==i;)if(f.disposed.has(t))return}if((t?e.tState:e.state)===c)k(e);else if((t?e.tState:e.state)===l){let t=m;m=null,N(()=>P(e,n[0]),!1),m=t}}}function N(e,t){if(m)return e();let n=!1;t||(m=[]),h?n=!0:h=[],g++;try{let t=e();return ne(n),t}catch(e){n||(h=null),m=null,I(e)}}function ne(e){if(m&&=(re(m),null),e)return;let t;if(f){if(!f.promises.size&&!f.queue.size){let e=f.sources,n=f.disposed;h.push.apply(h,f.effects),t=f.resolve;for(let e of h)`tState`in e&&(e.state=e.tState),delete e.tState;f=null,N(()=>{for(let e of n)F(e);for(let t of e){if(t.value=t.tValue,t.owned)for(let e=0,n=t.owned.length;e<n;e++)F(t.owned[e]);t.tOwned&&(t.owned=t.tOwned),delete t.tValue,delete t.tOwned,t.tState=0}E(!1)},!1)}else if(f.running){f.running=!1,f.effects.push.apply(f.effects,h),h=null,E(!0);return}}let n=h;h=null,n.length&&N(()=>s(n),!1),t&&t()}function re(e){for(let t=0;t<e.length;t++)M(e[t])}function ie(t){let r,i=0;for(r=0;r<t.length;r++){let e=t[r];e.user?t[i++]=e:M(e)}if(e.context){if(e.count){e.effects||=[],e.effects.push(...t.slice(0,i));return}n()}for(e.effects&&(e.done||!e.count)&&(t=[...e.effects,...t],i+=e.effects.length,delete e.effects),r=0;r<i;r++)M(t[r])}function P(e,t){let n=f&&f.running;n?e.tState=0:e.state=0;for(let r=0;r<e.sources.length;r+=1){let i=e.sources[r];if(i.sources){let e=n?i.tState:i.state;e===c?i!==t&&(!i.updatedAt||i.updatedAt<g)&&M(i):e===l&&P(i,t)}}}function ae(e){let t=f&&f.running;for(let n=0;n<e.observers.length;n+=1){let r=e.observers[n];(t?!r.tState:!r.state)&&(t?r.tState=l:r.state=l,r.pure?m.push(r):h.push(r),r.observers&&ae(r))}}function F(e){let t;if(e.sources)for(;e.sources.length;){let t=e.sources.pop(),n=e.sourceSlots.pop(),r=t.observers;if(r&&r.length){let e=r.pop(),i=t.observerSlots.pop();n<r.length&&(e.sourceSlots[i]=n,r[n]=e,t.observerSlots[n]=i)}}if(e.tOwned){for(t=e.tOwned.length-1;t>=0;t--)F(e.tOwned[t]);delete e.tOwned}if(f&&f.running&&e.pure)oe(e,!0);else if(e.owned){for(t=e.owned.length-1;t>=0;t--)F(e.owned[t]);e.owned=null}if(e.cleanups){for(t=e.cleanups.length-1;t>=0;t--)e.cleanups[t]();e.cleanups=null}f&&f.running?e.tState=0:e.state=0}function oe(e,t){if(t||(e.tState=0,f.disposed.add(e)),e.owned)for(let t=0;t<e.owned.length;t++)oe(e.owned[t])}function se(e){return e instanceof Error?e:Error(typeof e==`string`?e:`Unknown error`,{cause:e})}function ce(e,t,n){try{for(let n of t)n(e)}catch(e){I(e,n&&n.owner||null)}}function I(e,t=d){let n=o&&t&&t.context&&t.context[o],r=se(e);if(!n)throw r;h?h.push({fn(){ce(r,n,t)},state:c}):ce(r,n,t)}var le=Symbol(`fallback`);function L(e){for(let t=0;t<e.length;t++)e[t]()}function ue(e,t,n={}){let r=[],a=[],o=[],s=0,c=t.length>1?[]:null;return w(()=>L(o)),()=>{let l=e()||[],u=l.length,d,f;return l[i],S(()=>{let e,t,i,m,h,g,v,y,b;if(u===0)s!==0&&(L(o),o=[],r=[],a=[],s=0,c&&=[]),n.fallback&&(r=[le],a[0]=_(e=>(o[0]=e,n.fallback())),s=1);else if(s===0){for(a=Array(u),f=0;f<u;f++)r[f]=l[f],a[f]=_(p);s=u}else{for(i=Array(u),m=Array(u),c&&(h=Array(u)),g=0,v=Math.min(s,u);g<v&&r[g]===l[g];g++);for(v=s-1,y=u-1;v>=g&&y>=g&&r[v]===l[y];v--,y--)i[y]=a[v],m[y]=o[v],c&&(h[y]=c[v]);for(e=new Map,t=Array(y+1),f=y;f>=g;f--)b=l[f],d=e.get(b),t[f]=d===void 0?-1:d,e.set(b,f);for(d=g;d<=v;d++)b=r[d],f=e.get(b),f!==void 0&&f!==-1?(i[f]=a[d],m[f]=o[d],c&&(h[f]=c[d]),f=t[f],e.set(b,f)):o[d]();for(f=g;f<u;f++)f in i?(a[f]=i[f],o[f]=m[f],c&&(c[f]=h[f],c[f](f))):a[f]=_(p);a=a.slice(0,s=u),r=l.slice(0)}return a});function p(e){if(o[f]=e,c){let[e,n]=v(f);return c[f]=n,t(l[f],e)}return t(l[f])}}}function R(e,t){return S(()=>e(t||{}))}var de=e=>`Stale read from <${e}>.`;function z(e){let t=`fallback`in e&&{fallback:()=>e.fallback};return x(ue(()=>e.each,e.children,t||void 0))}function B(e){let t=e.keyed,n=x(()=>e.when,void 0,void 0),r=t?n:x(n,void 0,{equals:(e,t)=>!e==!t});return x(()=>{let i=r();if(i){let a=e.children;return typeof a==`function`&&a.length>0?S(()=>a(t?i:()=>{if(!S(r))throw de(`Show`);return n()})):a}return e.fallback},void 0,void 0)}var V=e=>x(()=>e());function fe(e,t,n){let r=n.length,i=t.length,a=r,o=0,s=0,c=t[i-1].nextSibling,l=null;for(;o<i||s<a;)if(t[o]===n[s])o++,s++;else{for(;t[i-1]===n[a-1];)i--,a--;if(i===o){let t=a<r?s?n[s-1].nextSibling:n[a-s]:c;for(;s<a;)e.insertBefore(n[s++],t)}else if(a===s)for(;o<i;)(!l||!l.has(t[o]))&&t[o].remove(),o++;else if(t[o]===n[a-1]&&n[s]===t[i-1]){let r=t[--i].nextSibling;e.insertBefore(n[s++],t[o++].nextSibling),e.insertBefore(n[--a],r),t[i]=n[a]}else{if(!l){l=new Map;let e=s;for(;e<a;)l.set(n[e],e++)}let r=l.get(t[o]);if(r!=null){if(s<r&&r<a){let c=o,u=1,d;for(;++c<i&&c<a&&(d=l.get(t[c]))!=null&&d===r+u;)u++;if(u>r-s){let i=t[o];for(;s<r;)e.insertBefore(n[s++],i)}else e.replaceChild(n[s++],t[o++])}else o++}else t[o++].remove()}}}var H=`_$DX_DELEGATE`;function pe(e,t,n,r={}){let i;return _(r=>{i=r,t===document?e():q(t,e(),!n&&t.firstChild?null:void 0,n)},r.owner),()=>{i(),t.textContent=``}}function U(e,t,n,r){let i,a=()=>{let t=r?document.createElementNS(`http://www.w3.org/1998/Math/MathML`,`template`):document.createElement(`template`);return t.innerHTML=e,n?t.content.firstChild.firstChild:r?t.firstChild:t.content.firstChild},o=t?()=>S(()=>document.importNode(i||=a(),!0)):()=>(i||=a()).cloneNode(!0);return o.cloneNode=o,o}function W(e,t=window.document){let n=t[H]||(t[H]=new Set);for(let r=0,i=e.length;r<i;r++){let i=e[r];n.has(i)||(n.add(i),t.addEventListener(i,he))}}function me(e,t,n){J(e)||(n==null?e.removeAttribute(t):e.setAttribute(t,n))}function G(e,t){J(e)||(t==null?e.removeAttribute(`class`):e.className=t)}function K(e,t,n,r){if(r)Array.isArray(n)?(e[`$$${t}`]=n[0],e[`$$${t}Data`]=n[1]):e[`$$${t}`]=n;else if(Array.isArray(n)){let r=n[0];e.addEventListener(t,n[0]=t=>r.call(e,n[1],t))}else e.addEventListener(t,n,typeof n!=`function`&&n)}function q(e,t,n,r){if(n!==void 0&&!r&&(r=[]),typeof t!=`function`)return Y(e,t,r,n);y(r=>Y(e,t(),r,n),r)}function J(t){return!!e.context&&!e.done&&(!t||t.isConnected)}function he(t){if(e.registry&&e.events&&e.events.find(([e,n])=>n===t))return;let n=t.target,r=`$$${t.type}`,i=t.target,a=t.currentTarget,o=e=>Object.defineProperty(t,"target",{configurable:!0,value:e}),s=()=>{let e=n[r];if(e&&!n.disabled){let i=n[`${r}Data`];if(i===void 0?e.call(n,t):e.call(n,i,t),t.cancelBubble)return}return n.host&&typeof n.host!=`string`&&!n.host._$host&&n.contains(t.target)&&o(n.host),!0},c=()=>{for(;s()&&(n=n._$host||n.parentNode||n.host););};Object.defineProperty(t,"currentTarget",{configurable:!0,get(){return n||document}}),e.registry&&!e.done&&(e.done=_$HY.done=!0);try{if(t.composedPath){let e=t.composedPath();o(e[0]);for(let t=0;t<e.length-2&&(n=e[t],s());t++){if(n._$host){n=n._$host,c();break}if(n.parentNode===a)break}}else c();o(i)}finally{t=n=null}}function Y(e,t,n,r,i){let a=J(e);if(a){!n&&(n=[...e.childNodes]);let t=[];for(let e=0;e<n.length;e++){let r=n[e];r.nodeType===8&&r.data.slice(0,2)===`!$`?r.remove():t.push(r)}n=t}for(;typeof n==`function`;)n=n();if(t===n)return n;let o=typeof t,s=r!==void 0;if(e=s&&n[0]&&n[0].parentNode||e,o===`string`||o===`number`){if(a||o===`number`&&(t=t.toString(),t===n))return n;if(s){let i=n[0];i&&i.nodeType===3?i.data!==t&&(i.data=t):i=document.createTextNode(t),n=Z(e,n,r,i)}else n=n!==``&&typeof n==`string`?e.firstChild.data=t:e.textContent=t}else if(t==null||o===`boolean`){if(a)return n;n=Z(e,n,r)}else if(o===`function`)return y(()=>{let i=t();for(;typeof i==`function`;)i=i();n=Y(e,i,n,r)}),()=>n;else if(Array.isArray(t)){let o=[],c=n&&Array.isArray(n);if(X(o,t,n,i))return y(()=>n=Y(e,o,n,r,!0)),()=>n;if(a){if(!o.length)return n;if(r===void 0)return n=[...e.childNodes];let t=o[0];if(t.parentNode!==e)return n;let i=[t];for(;(t=t.nextSibling)!==r;)i.push(t);return n=i}if(o.length===0){if(n=Z(e,n,r),s)return n}else c?n.length===0?ge(e,o,r):fe(e,n,o):(n&&Z(e),ge(e,o));n=o}else if(t.nodeType){if(a&&t.parentNode)return n=s?[t]:t;if(Array.isArray(n)){if(s)return n=Z(e,n,r,t);Z(e,n,null,t)}else n==null||n===``||!e.firstChild?e.appendChild(t):e.replaceChild(t,e.firstChild);n=t}return n}function X(e,t,n,r){let i=!1;for(let a=0,o=t.length;a<o;a++){let o=t[a],s=n&&n[e.length],c;if(o!=null&&o!==!0&&o!==!1){if((c=typeof o)==`object`&&o.nodeType)e.push(o);else if(Array.isArray(o))i=X(e,o,s)||i;else if(c===`function`){if(r){for(;typeof o==`function`;)o=o();i=X(e,Array.isArray(o)?o:[o],Array.isArray(s)?s:[s])||i}else e.push(o),i=!0}else{let t=String(o);s&&s.nodeType===3&&s.data===t?e.push(s):e.push(document.createTextNode(t))}}}return i}function ge(e,t,n=null){for(let r=0,i=t.length;r<i;r++)e.insertBefore(t[r],n)}function Z(e,t,n,r){if(n===void 0)return e.textContent=``;let i=r||document.createTextNode(``);if(t.length){let r=!1;for(let a=t.length-1;a>=0;a--){let o=t[a];if(i!==o){let t=o.parentNode===e;!r&&!a?t?e.replaceChild(i,o):e.insertBefore(i,n):t&&o.remove()}else r=!0}}else e.insertBefore(i,n);return[i]}var _e=[{title:`What to do now?`,prompts:[{title:`Next Best Action`,template:`I need to decide what to work on right now. Analyze my tasks and recommend the SINGLE best thing to do next.

Consider:
1. Current time of day and my likely energy level
2. Dependencies - what's blocking other work?
3. Deadlines - what's truly urgent?
4. Impact - what moves the needle most?
5. Context - what can I realistically complete now?

Give me:
- ONE specific task to focus on
- Why this task (2-3 bullet points)
- First concrete action to start (under 2 minutes)
- Expected time to complete`},{title:`90-Minute Power Block`,template:`Help me structure the next 90 minutes for maximum productivity.

Review my tasks and create:

**The ONE Thing** (15 words max)
What single outcome would make this block a success?

**Action Steps** (3-5 specific tasks)
- [Exact action verb + specific deliverable]
- Include time estimates for each

**Success Metrics**
How will I know I've succeeded? Be specific.

**Potential Blockers**
What might stop me? How do I prevent/handle it?

Format as a flat markdown checklist I can follow without thinking.`},{title:`Quick Win Hunter`,template:`Find me 1-2 tasks I can complete in the next 30 minutes that will give me momentum.

Criteria:
- Can be FULLY completed (not just started)
- Requires no external input or waiting
- Has visible/tangible output
- Moves a project forward OR removes a mental burden

For each task, tell me:
1. The specific task
2. Time estimate (be realistic)
3. What I'll have when done
4. Why this creates momentum

Give as a markdown checklist.`}]},{title:`Plan my day`,prompts:[{title:`Daily Blueprint`,template:`Create my daily plan. Be specific and realistic.

**Non-Negotiables** (max 3)
What MUST happen today no matter what?
1. [Task] - [Time needed] - [When]
2. 
3. 

**Energy Matching**
Morning (high energy): [Which complex/creative task?]
Afternoon (medium): [Which routine work?]
Late day (low): [Which admin/cleanup task?]

**Time Blocks**
[Start-End]: [Specific task/outcome]
Include 15-min buffers between major tasks

**End-of-Day Win**
One small task to complete last that will feel satisfying

**Contingency**
If I only have 2 hours today, which ONE task gets done?

Output as a flat markdown checklist (- [ ] Task name) that I can paste into my task manager.`},{title:`Reality-Based Schedule`,template:`Build a schedule that actually works with my real life.

First, identify:
- Fixed commitments (meetings, appointments)
- Realistic work windows between them
- My actual (not ideal) energy patterns today

Now create:

**Protected Time** (1-2 blocks max)
[Time]: [Most important work] - phone off, door closed

**Batch Windows**
[Time]: Communications (email, messages, calls)
[Time]: Quick tasks under 15 min each
[Time]: Admin/planning/review

**Flex Buffer**
30-60 minutes unscheduled for the unexpected

Give me exact times and specific tasks, not categories.
Output as a flat markdown checklist (- [ ] Task name) I can paste into my task manager.`},{title:`Minimum Viable Day`,template:`I'm overwhelmed. Help me plan the absolute minimum for a successful day.

**The ONE Thing**
If only one task gets done today, which creates the most relief or progress?
Task: [Specific task]
Time needed: [Realistic estimate]
When: [Specific time block]

**Two Supporting Tasks**
What two smaller tasks would most support the main one?
1. [15-30 min task]
2. [15-30 min task]

**Maintenance Minimum**
What's the bare minimum to keep things from falling apart?
- [5-10 min critical check-in]
- [5-10 min critical response]

Total time commitment: [Should be under 4 focused hours]

Everything else can wait.
Output as a simple markdown checklist.`}]},{title:`Plan my week`,prompts:[{title:`Weekly Big Rocks`,template:`Define my week's priorities using the Big Rocks principle.

**Three Big Rocks** (major outcomes)
What three things, if completed, would make this a successful week?
1. [Specific, measurable outcome] - Due: [Day]
2. [Specific, measurable outcome] - Due: [Day]
3. [Specific, measurable outcome] - Due: [Day]

**Rock Schedule**
Monday: [Which rock gets focus? How many hours?]
Tuesday: [Which rock gets focus? How many hours?]
Wednesday: [Which rock gets focus? How many hours?]
Thursday: [Which rock gets focus? How many hours?]
Friday: [Wrap-up, review, or overflow?]

**Pebbles** (important but smaller)
5-7 tasks that support the big rocks or maintain momentum
- [Task]: [Which day, how long?]

**Sand** (nice if time)
Tasks to do ONLY after rocks and pebbles are handled

What gets cut if I lose a day this week?

Provide as a flat markdown checklist for my task manager.`},{title:`Realistic Week Planner`,template:`Plan a week that accounts for how weeks actually go.

**Reality Check**
- Actual available hours: [Subtract meetings, commute, breaks]
- Energy reality: [When am I actually productive?]
- Interruption buffer: [How much time gets eaten by unexpected?]

**Must-Win Battles**
Maximum 3 things that MUST be done this week:
1. [Task] - [Hours needed] - [Spread across which days?]
2. 
3. 

**Daily Minimums**
What's the ONE thing for each day that defines success?
Mon: [30-90 min task]
Tue: [30-90 min task]
Wed: [30-90 min task]
Thu: [30-90 min task]
Fri: [30-90 min task]

**Overflow Plan**
Where does unfinished work go?
What can be dropped without consequence?

Give me a flat markdown checklist for the week.`}]},{title:`Help, I'm procrastinating`,prompts:[{title:`Procrastination Buster`,template:`I'm stuck. Get me unstuck with ONE specific action.

Looking at my tasks, identify:

**The Real Blocker** (pick the most likely)
□ Fear: "What if I fail/succeed/get judged?"
□ Confusion: "I don't know where to start"
□ Overwhelm: "This is too big"
□ Perfectionism: "It won't be good enough"
□ Boredom: "This feels pointless"

**The Antidote**
Based on the blocker, give me:
1. The absolute smallest next step (under 2 minutes)
2. Exact words/action to take (not concepts)
3. What to do immediately after that step

**Permission Slip**
Write me a 1-sentence permission to do this imperfectly.

**Momentum Builder**
If this works, what's the next 10-minute task?

Output as a simple markdown checklist.`},{title:`2-Minute Momentum`,template:`Pick ONE task I'm avoiding. Break it down to start NOW.

**The Task:** [Identify the specific task I'm avoiding most]

**2-Minute Start** 
Not "work on X" but the EXACT first action:
- Open [specific file/app/website]
- Write [specific first sentence/line]
- Send [specific message to specific person]
- Move [specific thing to specific place]

**Remove Friction**
What do I need to close/hide/prepare right now?
- Close: [Specific tabs/apps]
- Prepare: [Specific materials/files]
- Set timer for: [Exactly 2 minutes]

**The Deal**
"Do ONLY this 2-minute task. Permission to stop after. No commitment beyond that."

**If Momentum Happens**
Next 2-minute task ready: [Specific action]

Give me ultra-specific 2-minute actions as a markdown checklist.`},{title:`Pattern Interrupt`,template:`I'm in a procrastination spiral. Break the pattern.

**Physical Reset** (pick one, do now)
□ Stand up and stretch for 30 seconds
□ Get a glass of water
□ Walk to a different room
□ Do 5 push-ups or jumping jacks

**Mental Reset**
Answer: "What would this look like if it were easy?"
[Your response]

**The Ridiculous Version**
What's the laughably small version of this task?
Example: Instead of "write report" → "write the title"
Your task: [Make it absurdly small]

**Time Boxing**
"I'll work on this for exactly 10 minutes, then I'm free."
Start time: [Now]
End time: [Now + 10 min]
Task: [The ridiculous version]

**Reward Ready**
What will you do immediately after those 10 minutes?
[Specific reward/break activity]`}]},{title:`Better Habits`,prompts:[{title:`Micro Habit Designer`,template:`Design a habit so small it's impossible to fail.

**The Habit I Want:** [End goal habit]

**The 2-Minute Version:** [Scale it down to 2 minutes max]

**The Stack Formula:**
"After I [existing habit], I will [new 2-min habit]"

**Make It Obvious**
□ Visual cue: [What will I see?]
□ Phone reminder at: [Specific time]
□ Physical prep: [What to set out tonight?]

**The First Week Plan**
Days 1-3: [Even tinier version - 30 seconds]
Days 4-7: [The 2-minute version]
Week 2: [Slightly expanded - 3-5 minutes]

**Track It Simply**
□ Check off on: [Calendar/app/paper - pick ONE]
□ Celebration: [5-second celebration after doing it]

**If I Miss a Day**
"Never miss twice. Do 30-second version to maintain chain."`},{title:`Keystone Habit Finder`,template:`Identify the ONE habit that will trigger positive chain reactions.

**Potential Keystone Habits**
Analyze which ONE of these would impact the most areas:
□ Morning movement (affects: energy, mood, discipline)
□ Evening planning (affects: next day, sleep, anxiety)
□ Meal prep (affects: health, time, decisions)
□ Daily reading (affects: learning, wind-down, screen time)
□ Time blocking (affects: productivity, boundaries, focus)

**Your Keystone Selection**
The ONE to focus on: [Choose from above or identify your own]

**Ripple Effects**
If I do this consistently, what else improves?
1. [Secondary benefit]
2. [Secondary benefit]
3. [Secondary benefit]

**30-Day Experiment**
Start date: [Specific date]
Minimum daily dose: [5-15 minutes max]
Success metric: [What changes am I tracking?]

Focus ONLY on this one habit for 30 days.`},{title:`Bad Habit Replacer`,template:`Replace a bad habit with a better one using the same trigger.

**The Habit to Change:** [Specific bad habit]

**The Trigger Audit**
When does this happen?
- Time: [When in the day?]
- Location: [Where am I?]
- Emotion: [What am I feeling?]
- Preceding action: [What happens right before?]

**The Need It Meets**
What am I really seeking?
□ Stress relief
□ Stimulation/excitement
□ Connection
□ Escape/numbing
□ Energy boost
□ Reward/pleasure

**The Replacement**
New behavior that meets the SAME need:
[Specific alternative action]

**Implementation**
When [trigger] happens,
Instead of [bad habit],
I will [replacement behavior],
Because it gives me [same reward].

**Friction Design**
Make bad habit harder: [Specific action]
Make good habit easier: [Specific action]`}]},{title:`Various`,prompts:[{title:`Quick Decision Maker`,template:`I need to make a decision. Help me choose in the next 5 minutes.

**The Decision:** [State it in one sentence]

**Real Options** (2-4 max)
A: [Option]
B: [Option]
C: [Option if applicable]

**10-10-10 Test**
How will I feel about each option:
- In 10 minutes?
- In 10 months?
- In 10 years?

**Gut Check**
If I had to decide in 10 seconds: [Which option?]
What's my hesitation about that choice?

**The Decider**
Which option:
- Aligns with my values? [A/B/C]
- I'd recommend to a friend? [A/B/C]
- I'll regret NOT trying? [A/B/C]
- Is reversible if wrong? [A/B/C]

**Decision:** [Choose now]
**First action:** [What do I do in next hour?]`},{title:`Problem Solver Express`,template:`Solve my problem in 5 steps or less.

**Problem in one sentence:** [What's wrong?]

**Why this matters:** [Impact if unsolved]

**Root Cause** (pick most likely)
□ Resource issue (time/money/tools)
□ Knowledge gap (don't know how)
□ System failure (process broken)
□ People issue (communication/alignment)
□ External blocker (waiting on others)

**Three Solutions** (brainstorm fast)
1. Quick fix: [Band-aid solution for now]
2. Proper fix: [Real solution, more effort]
3. Workaround: [Different approach entirely]

**The Choice**
Going with: [Pick one]
Because: [One reason]
First step: [Specific action today]
Success looks like: [Measurable outcome]`},{title:`Stuck → Unstuck`,template:`I'm stuck on something. Get me moving in any direction.

**Where I'm Stuck:** [Describe in 1-2 sentences]

**Pattern Breaker** (do one now)
□ Explain it to a rubber duck
□ Draw it instead of writing
□ Work backwards from the end
□ Do the opposite for 5 minutes
□ Ask "What would [expert] do?"
□ List 10 bad solutions quickly

**New Angle**
What if:
- This were easy? [What would I do?]
- I had unlimited resources? [What would I do?]
- I had only 1 hour? [What would I do?]
- Someone else had to do it? [What would I tell them?]

**Minimum Viable Progress**
Smallest step that's still progress: [Define it]
Time needed: [5-15 minutes max]
Do it when: [Specific time today]

**If Still Stuck**
Who can help: [Specific person]
What to ask: [Specific question]`},{title:`Weekly Review Template`,template:`Quick weekly review. Keep it under 15 minutes.

**Last Week's Wins** (3 max)
1. [What went well?]
2. [What went well?]
3. [What went well?]

**Lessons Learned** (2 max)
1. [What didn't work?] → [What to try instead]
2. [What surprised me?] → [How to adapt]

**Progress Check**
Main goal progress: [X%]
On track? [Yes/No]
If no, what ONE thing needs to change?

**Next Week's Focus**
THE priority: [One main outcome]
Supporting tasks: [2-3 that enable the priority]
What I'm saying NO to: [Specifically]

**System Tweaks**
One small process improvement: [What and how]

**Energy Management**
When was I most productive? [Day/time]
When was I least productive? [Day/time]
Schedule adjustment: [What to change]`}]}],ve=U(`<button>`),ye=U(`<div>`),Q=e=>{let t=()=>e.class||``;return R(B,{get when(){return e.onClick},get fallback(){return(()=>{var n=ye();return q(n,()=>e.children),y(()=>G(n,`card ${t()}`.trim())),n})()},get children(){var n=ve();return K(n,`click`,e.onClick,!0),q(n,()=>e.children),y(()=>G(n,`card card-clickable ${t()}`.trim())),n}})};W([`click`]);var be=U(`<div class="intro page-fade"><h2>AI Productivity Prompts</h2><p class=text-muted>Choose what you need help with:`),xe=U(`<h3>My Custom Prompts`),Se=U(`<p class=text-muted>Create & manage your own prompts`),Ce=U(`<div class="grid page-fade">`),we=U(`<h3>`),Te=U(`<p class=text-muted> prompts`),Ee=e=>[be(),(()=>{var t=Ce();return q(t,R(z,{each:_e,children:t=>R(De,{category:t,onClick:()=>e.onSelectCategory(t)})}),null),q(t,R(Q,{get onClick(){return e.onCustomPromptsClick},get children(){return[xe(),Se()]}}),null),t})()],De=e=>R(Q,{get onClick(){return e.onClick},get children(){return[(()=>{var t=we();return q(t,()=>e.category.title),t})(),(()=>{var t=Te(),n=t.firstChild;return q(t,()=>e.category.prompts.length,n),t})()]}}),Oe=U(`<div class="stack page-fade"><h2 class=intro></h2><h3>Available Prompts:</h3><div class=stack>`),ke=U(`<h4>`),Ae=e=>(()=>{var t=Oe(),n=t.firstChild,r=n.nextSibling.nextSibling;return q(n,()=>e.category.title),q(r,R(z,{get each(){return e.category.prompts},children:t=>R(Q,{onClick:()=>e.onSelectPrompt(t),get children(){var e=ke();return q(e,()=>t.title),e}})})),t})(),je=(e,t)=>t?`${e}

Current tasks:
${t}`:e,Me=e=>e.map(e=>`- [ ] ${e.title}`).join(`
`),Ne=(e,t=80)=>{if(!e)return`No preview available`;let n=e.split(`
`)[0]?.trim()||``;return n.length>t?n.substring(0,t)+`...`:n},Pe=async e=>{try{return await navigator.clipboard.writeText(e),!0}catch(e){return console.error(`Failed to copy to clipboard:`,e),!1}},Fe=e=>{let t=e.replace(/\./g,` `).replace(/-/g,` `);return`https://chat.openai.com/?q=${encodeURI(t)}`},Ie=(e,t)=>{if(!e.startsWith(`project-`))return!0;let n=e.replace(`project-`,``);return t.some(e=>e.id===n)},Le=(e,t)=>{let[n,r]=v(i());function i(){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch(n){return console.error(`Error reading localStorage key "${e}":`,n),t}}return[n,t=>{try{let i=t instanceof Function?t(n()):t;r(()=>i),localStorage.setItem(e,JSON.stringify(i))}catch(t){console.error(`Error setting localStorage key "${e}":`,t)}}]},Re=()=>{let e=window.PluginAPI;return{getTasks:()=>e?.getTasks?.(),getCurrentContextTasks:()=>e?.getCurrentContextTasks?.(),getAllProjects:()=>e?.getAllProjects?.()}},ze=()=>{let[e,t]=v(!1),n=Re();return{isLoading:e,loadTaskCounts:async()=>{t(!0);let e={},r={},i=[];try{let[t,a,o]=await Promise.all([n.getTasks(),n.getCurrentContextTasks(),n.getAllProjects()]);if(t){let n=t.filter(e=>!e.isDone);e.all=n.length,r.all=n.map(e=>e.title);let a=new Date,s=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}-${String(a.getDate()).padStart(2,`0`)}`,c=n.filter(e=>e.timeSpentOnDay?.[s]>0||new Date(e.created).toDateString()===a.toDateString());if(e.today=c.length,r.today=c.map(e=>e.title),o){let t=o.filter(e=>!e.isArchived);i.push(...t.map(e=>({id:e.id,title:e.title}))),t.forEach(t=>{let i=n.filter(e=>e.projectId===t.id);e[`project-${t.id}`]=i.length,r[`project-${t.id}`]=i.map(e=>e.title)})}}if(a){let t=a.filter(e=>!e.isDone);e.context=t.length,r.context=t.map(e=>e.title)}}catch(e){console.error(`Error loading task data:`,e)}finally{t(!1)}return{counts:e,previews:r,projects:i}},getTasksForSelection:async e=>{let t=Re(),n=[];try{if(e===`today`){let e=await t.getTasks();if(e){let t=new Date,r=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`;n=e.filter(e=>e.isDone?!1:e.timeSpentOnDay?.[r]>0||new Date(e.created).toDateString()===t.toDateString())}}else if(e===`context`){let e=await t.getCurrentContextTasks();e&&(n=e.filter(e=>!e.isDone))}else if(e===`all`){let e=await t.getTasks();e&&(n=e.filter(e=>!e.isDone))}else if(e.startsWith(`project-`)){let r=e.replace(`project-`,``),i=await t.getTasks();i&&(n=i.filter(e=>!e.isDone&&e.projectId===r))}}catch(e){console.error(`Error fetching tasks for selection:`,e)}return n}}},Be=U(`<button>`),$=e=>{let t=()=>{let t=e.class||``;switch(e.variant){case`icon`:return`btn-icon ${t}`.trim();case`back`:case`secondary`:return`btn-outline ${t}`.trim();default:return`btn-primary ${t}`.trim()}};return(()=>{var n=Be();return K(n,`click`,e.onClick,!0),q(n,()=>e.children),y(r=>{var i=t(),a=e.disabled,o=e.title;return i!==r.e&&G(n,r.e=i),a!==r.t&&(n.disabled=r.t=a),o!==r.a&&me(n,`title`,r.a=o),r},{e:void 0,t:void 0,a:void 0}),n})()};W([`click`]);var Ve=U(`<div class=row><span class=spinner></span><span class=text-muted>`),He=e=>(()=>{var t=Ve(),n=t.firstChild.nextSibling;return q(n,()=>e.message||`Loading...`),t})(),Ue=U(`<span class="text-muted text-sm">No tasks will be included`),We=U(`<div class="stack page-fade"><h2 class=intro></h2><div class=card><div class=stack><div class=field><label for=task-selection>Include tasks in prompt:</label><select id=task-selection><option value=none>No tasks</option><option value=today>Today's tasks (<!> tasks)</option><option value=context>Current project/context (<!> tasks)</option><optgroup label="Individual Projects"></optgroup><option value=all>All tasks (<!> tasks)</option></select></div><div></div></div></div><textarea readonly rows=15></textarea><div class=actions><button class=btn-outline>🤖 Open in ChatGPT`),Ge=U(`<option> (<!> tasks)`),Ke=U(`<span class="text-muted text-sm">No tasks available for this selection`),qe=U(`<div class=text-primary> (<!>):`),Je=U(`<div class=text-muted>...and <!> more`),Ye=U(`<div>`),Xe=U(`<div class=text-sm>`),Ze=U(`<div>• `),Qe=`ai-productivity-task-selection`,$e=e=>{let[t,n]=Le(Qe,`none`),[r,i]=v({}),[a,o]=v({}),[s,c]=v([]),[l,u]=v(``),[d,f]=v(`📋 Copy to clipboard`),{isLoading:p,loadTaskCounts:m,getTasksForSelection:h}=ze(),g=async()=>{let{counts:e,previews:t,projects:n}=await m();i(e),o(t),c(n)},_=()=>{Ie(t(),s())||n(`none`)},b=async()=>{let n=e.selectedPrompt?.prompt;if(!n)return;let r=``,i=t();if(i!==`none`){let e=await h(i);e.length>0&&(r=Me(e))}let a=je(n.template,r);u(a),e.onUpdatePrompt(a)},x=async e=>{n(e),await b()},S=async()=>{await Pe(l())&&(f(`Copied!`),setTimeout(()=>f(`📋 Copy to clipboard`),1500))},w=()=>{let e=t();return e===`today`?`Today's tasks`:e===`context`?`Context tasks`:e===`all`?`All tasks`:e.startsWith(`project-`)?s().find(t=>`project-${t.id}`===e)?.title||`Project`:``};return C(async()=>{await g(),_(),await b()}),(()=>{var n=We(),i=n.firstChild,o=i.nextSibling,c=o.firstChild.firstChild,u=c.firstChild.nextSibling,f=u.firstChild.nextSibling,m=f.firstChild.nextSibling;m.nextSibling;var h=f.nextSibling,g=h.firstChild.nextSibling;g.nextSibling;var _=h.nextSibling,v=_.nextSibling,b=v.firstChild.nextSibling;b.nextSibling;var C=c.nextSibling,T=o.nextSibling,E=T.nextSibling,D=E.firstChild;return q(i,()=>e.selectedPrompt.prompt.title),u.addEventListener(`change`,e=>x(e.target.value)),q(f,()=>r().today||0,m),q(h,()=>r().context||0,g),q(_,R(z,{get each(){return s()},children:e=>(()=>{var t=Ge(),n=t.firstChild,i=n.nextSibling;return i.nextSibling,q(t,()=>e.title,n),q(t,()=>r()[`project-${e.id}`]||0,i),y(()=>t.value=`project-${e.id}`),t})()})),q(v,()=>r().all||0,b),q(C,R(B,{get when(){return p()},get children(){return R(He,{message:`Loading tasks...`})}}),null),q(C,R(B,{get when(){return!p()},get children(){return[R(B,{get when(){return t()===`none`},get children(){return Ue()}}),R(B,{get when(){return t()!==`none`},get children(){return R(et,{get selection(){return t()},get previews(){return a()},get counts(){return r()},get displayName(){return w()}})}})]}}),null),q(E,R($,{onClick:S,get children(){return d()}}),D),D.$$click=()=>window.open(Fe(l()),`_blank`,`noopener,noreferrer`),y(()=>u.value=t()),y(()=>T.value=l()),n})()},et=e=>{let t=()=>e.previews[e.selection]||[],n=()=>t().length===0;return(()=>{var r=Xe();return q(r,R(B,{get when(){return n()},get children(){return Ke()}}),null),q(r,R(B,{get when(){return!n()},get children(){return[(()=>{var t=qe(),n=t.firstChild,r=n.nextSibling;return r.nextSibling,q(t,()=>e.displayName,n),q(t,()=>e.counts[e.selection]||0,r),t})(),(()=>{var e=Ye();return q(e,R(z,{get each(){return t().slice(0,3)},children:e=>(()=>{var t=Ze();return t.firstChild,q(t,e,null),t})()}),null),q(e,R(B,{get when(){return t().length>3},get children(){var e=Je(),n=e.firstChild.nextSibling;return n.nextSibling,q(e,()=>t().length-3,n),e}}),null),e})()]}}),null),r})()};W([`click`]);var tt=`ai-productivity-custom-prompts`,nt=1,rt=class e{constructor(){this.pluginAPI=window.PluginAPI}static getInstance(){return e.instance||=new e,e.instance}async loadPrompts(){try{if(!this.pluginAPI?.loadSyncedData)return console.warn(`loadSyncedData not available, using localStorage fallback`),this.loadFromLocalStorage();let e=await this.pluginAPI.loadSyncedData();return e?(JSON.parse(e).prompts||[]).filter(e=>e&&typeof e==`object`&&typeof e.title==`string`&&typeof e.template==`string`):[]}catch(e){return console.error(`Error loading custom prompts:`,e),this.loadFromLocalStorage()}}async savePrompts(e){let t={prompts:e,version:nt};try{if(!this.pluginAPI?.persistDataSynced){console.warn(`persistDataSynced not available, using localStorage fallback`),this.saveToLocalStorage(e);return}await this.pluginAPI.persistDataSynced(JSON.stringify(t))}catch(t){console.error(`Error saving custom prompts:`,t),this.saveToLocalStorage(e)}}async addPrompt(e,t){let n=await this.loadPrompts();n.push({title:e,template:t}),await this.savePrompts(n)}async updatePrompt(e,t,n){let r=await this.loadPrompts();if(e<0||e>=r.length)throw Error(`Prompt index out of range`);r[e]={title:t,template:n},await this.savePrompts(r)}async deletePrompt(e){let t=await this.loadPrompts();if(e<0||e>=t.length)throw Error(`Prompt index out of range`);t.splice(e,1),await this.savePrompts(t)}loadFromLocalStorage(){try{let e=localStorage.getItem(tt);return e?(JSON.parse(e).prompts||[]).filter(e=>e&&typeof e==`object`&&typeof e.title==`string`&&typeof e.template==`string`):[]}catch(e){return console.error(`Error loading from localStorage:`,e),[]}}saveToLocalStorage(e){try{let t={prompts:e,version:nt};localStorage.setItem(tt,JSON.stringify(t))}catch(e){console.error(`Error saving to localStorage:`,e)}}},it=U(`<div class=empty-state><p class=text-muted>`),at=U(`<p class=text-muted>`),ot=e=>(()=>{var t=it(),n=t.firstChild;return q(n,()=>e.title),q(t,(()=>{var t=V(()=>!!e.message);return()=>t()&&(()=>{var t=at();return q(t,()=>e.message),t})()})(),null),q(t,()=>e.action,null),t})(),st=U(`<div class=page-fade><div class=page-header><h2>My Custom Prompts`),ct=U(`<div class=stack>`),lt=U(`<span class=material-icons aria-hidden=true>edit`),ut=U(`<span class=material-icons aria-hidden=true>delete`),dt=U(`<div class=card><div class=stack><div class=page-header><h3></h3><div class=row></div></div><p class=text-muted></p><div class=actions>`),ft=e=>{let[t,n]=v([]),[r,i]=v(!1),a=rt.getInstance(),o=async()=>{i(!0);try{let e=await a.loadPrompts();n(e)}catch(e){console.error(`Error loading custom prompts:`,e)}finally{i(!1)}},s=async e=>{let n=t()[e];if(confirm(`Delete prompt "${n.title}"? This cannot be undone.`))try{await a.deletePrompt(e),await o()}catch(e){console.error(`Error deleting prompt:`,e),alert(`Error deleting prompt. Please try again.`)}},c=()=>R($,{onClick:()=>e.onEditPrompt(null),children:`➕ Add Custom Prompt`});return C(o),(()=>{var n=st(),i=n.firstChild;return i.firstChild,q(i,R(c,{}),null),q(n,(()=>{var n=V(()=>!!r());return()=>n()?R(He,{message:`Loading custom prompts...`}):V(()=>t().length===0)()?R(ot,{title:`No custom prompts yet.`,message:`Create your first custom prompt to get started!`,get action(){return R(c,{})}}):(()=>{var n=ct();return q(n,R(z,{get each(){return t()},children:(t,n)=>R(pt,{prompt:t,get index(){return n()},onSelect:()=>e.onSelectPrompt(t,n()),onEdit:()=>e.onEditPrompt(t,n()),onDelete:()=>s(n())})})),n})()})(),null),n})()},pt=e=>(()=>{var t=dt(),n=t.firstChild.firstChild,r=n.firstChild,i=r.nextSibling,a=n.nextSibling,o=a.nextSibling;return q(r,()=>e.prompt.title),q(i,R($,{variant:`icon`,get onClick(){return e.onEdit},title:`Edit prompt`,get children(){return lt()}}),null),q(i,R($,{variant:`icon`,get onClick(){return e.onDelete},title:`Delete prompt`,get children(){return ut()}}),null),q(a,()=>Ne(e.prompt.template)),q(o,R($,{get onClick(){return e.onSelect},children:`Use This Prompt`})),t})(),mt=U(`<div class=page-fade><h2></h2><div class=stack><div class=callout><div class=stack><p class=text-muted>Create a custom prompt template. Your current tasks will be automatically appended when you use this prompt.</p><p class=text-muted><strong>Tip:</strong> Press Ctrl+Enter (or Cmd+Enter) to save quickly.</p></div></div><div class=field><label for=prompt-title>Prompt Title:</label><input id=prompt-title type=text placeholder="e.g., Daily Priority Planner"autocomplete=off></div><div class=field><label for=prompt-textarea>Prompt Template:</label><textarea id=prompt-textarea placeholder="Enter your custom prompt here... 

Example:
Help me prioritize my tasks for maximum impact today. Consider:
- Urgency vs importance
- Dependencies between tasks  
- My current energy level
- Available time blocks

Give me a specific action plan with time estimates."rows=12 autocomplete=off></textarea></div><div class=actions><button class=btn-outline>Cancel</button><button class=btn-primary>`),ht=e=>{let[t,n]=v(``),[r,i]=v(``),[a,o]=v(!1),s=rt.getInstance(),c=()=>e.prompt!==null;C(()=>{e.prompt&&(n(e.prompt.title),i(e.prompt.template))});let l=async()=>{let n=t().trim(),i=r().trim();if(!n)alert(`Please enter a title for your prompt.`);else if(!i)alert(`Please enter a prompt template.`);else{o(!0);try{c()&&e.index!==void 0?await s.updatePrompt(e.index,n,i):await s.addPrompt(n,i),e.onSave()}catch(e){console.error(`Error saving prompt:`,e),alert(`Error saving prompt. Please try again.`)}finally{o(!1)}}},u=e=>{(e.ctrlKey||e.metaKey)&&e.key===`Enter`&&(e.preventDefault(),l())};return(()=>{var o=mt(),s=o.firstChild,d=s.nextSibling.firstChild.nextSibling,f=d.firstChild.nextSibling,p=d.nextSibling,m=p.firstChild.nextSibling,h=p.nextSibling.firstChild,g=h.nextSibling;return q(s,()=>c()?`Edit Custom Prompt`:`Create Custom Prompt`),f.$$input=e=>n(e.currentTarget.value),m.$$keydown=u,m.$$input=e=>i(e.currentTarget.value),me(m,`spellcheck`,!0),K(h,`click`,e.onCancel,!0),g.$$click=l,q(g,(()=>{var e=V(()=>!!a());return()=>e()?`Saving...`:c()?`Update Prompt`:`Save Prompt`})()),y(e=>{var n=a(),i=a()||!t().trim()||!r().trim();return n!==e.e&&(h.disabled=e.e=n),i!==e.t&&(g.disabled=e.t=i),e},{e:void 0,t:void 0}),y(()=>f.value=t()),y(()=>m.value=r()),o})()};W([`input`,`keydown`,`click`]);var gt=()=>{let[e,t]=v(`home`),[n,r]=v(null),[i,a]=v(null),[o,s]=v(null),[c,l]=v(null);return{currentView:e,selectedCategory:n,selectedPrompt:i,selectedCustomPrompt:o,editingPrompt:c,navigateToCategory:e=>{r(e),t(`category`)},navigateToPrompt:e=>{let r=n();r&&(a({category:r,prompt:e}),t(`prompt`))},navigateToCustomPrompts:()=>{t(`custom`)},navigateToCustomPrompt:(e,n)=>{s({prompt:e,index:n}),a({category:{title:`Custom Prompts`,prompts:[]},prompt:{title:e.title,template:e.template}}),t(`prompt`)},navigateToCustomPromptEditor:(e,n)=>{l({prompt:e,index:n}),t(`custom-editor`)},navigateBack:()=>{let n=e();n===`prompt`?o()?(t(`custom`),a(null),s(null)):(t(`category`),a(null)):n===`category`?(t(`home`),r(null)):n===`custom`?t(`home`):n===`custom-editor`&&(t(`custom`),l(null))},saveCustomPrompt:()=>{t(`custom`),l(null)},cancelCustomPromptEdit:()=>{t(`custom`),l(null)}}},_t=U(`<header class="page-header page-fade">`),vt=U(`<div class=page><main>`),yt=()=>{let[e,t]=v(``),{currentView:n,selectedCategory:r,selectedPrompt:i,editingPrompt:a,navigateToCategory:o,navigateToPrompt:s,navigateToCustomPrompts:c,navigateToCustomPrompt:l,navigateToCustomPromptEditor:u,navigateBack:d,saveCustomPrompt:f,cancelCustomPromptEdit:p}=gt(),m=e=>{t(e)},h=()=>n()!==`home`;return(()=>{var e=vt(),t=e.firstChild;return q(e,R(B,{get when(){return h()},get children(){var e=_t();return q(e,R($,{variant:`back`,onClick:d,children:`← Back`})),e}}),t),q(t,R(B,{get when(){return n()===`home`},get children(){return R(Ee,{onSelectCategory:o,onCustomPromptsClick:c})}}),null),q(t,R(B,{get when(){return V(()=>n()===`category`)()&&r()},get children(){return R(Ae,{get category(){return r()},onSelectPrompt:s})}}),null),q(t,R(B,{get when(){return V(()=>n()===`prompt`)()&&i()},get children(){return R($e,{get selectedPrompt(){return i()},onUpdatePrompt:m})}}),null),q(t,R(B,{get when(){return n()===`custom`},get children(){return R(ft,{onSelectPrompt:l,onEditPrompt:u})}}),null),q(t,R(B,{get when(){return n()===`custom-editor`},get children(){return R(ht,{get prompt(){return a()?.prompt||null},get index(){return a()?.index},onSave:f,onCancel:p})}}),null),e})()},bt=document.getElementById(`root`);function xt(){window.PluginAPI===void 0?setTimeout(xt,100):bt&&pe(()=>R(yt,{}),bt)}xt();