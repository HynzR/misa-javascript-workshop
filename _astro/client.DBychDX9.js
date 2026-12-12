var e=new Set([`return`,`typeof`,`instanceof`,`in`,`of`,`new`,`delete`,`void`,`throw`,`case`,`do`,`else`,`yield`,`await`]),t=/^(?:>>>=|\.\.\.|===|!==|\*\*=|<<=|>>=|>>>|&&=|\|\|=|\?\?=|=>|==|!=|<=|>=|&&|\|\||\?\?|\?\.|\+\+|--|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|\*\*|<<|>>)/,n=/^(?:0[xX][\da-fA-F_]+n?|0[bB][01_]+n?|0[oO][0-7_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?n?)/,r=/[A-Za-z_$À-￿]/,i=/^[A-Za-z_$À-￿][\w$À-￿]*/,a=/^\/(?![*/])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[a-z]*/;function o(o){let s=[],c=[],l=o.length,u=null,d=0;function f(e,t,n){let r={type:e,value:o.slice(t,n),start:t,end:n};s.push(r),e!==`ws`&&e!==`comment`&&(u=r)}function p(){let t=u;return t?t.type===`word`?e.has(t.value):t.type===`punct`?t.value!==`)`&&t.value!==`]`&&t.value!==`}`:t.type===`tplOpen`:!0}function m(e,t){let n=t;for(;n<l;){let t=o[n];if(t===`\\`){n+=2;continue}if(t==="`")return f(`template`,e,n+1),n+1;if(t===`$`&&o[n+1]===`{`)return n>e&&f(`template`,e,n),f(`tplOpen`,n,n+2),c.push(`template`),n+2;n++}return f(`template`,e,l),l}for(;d<l;){let e=o[d],s=o[d+1];if(e===` `||e===`	`||e===`
`||e===`\r`){let e=d+1;for(;e<l&&/[ \t\n\r]/.test(o[e]);)e++;f(`ws`,d,e),d=e;continue}if(e===`/`&&s===`/`){let e=o.indexOf(`
`,d);e===-1&&(e=l),f(`comment`,d,e),d=e;continue}if(e===`/`&&s===`*`){let e=o.indexOf(`*/`,d+2),t=e===-1?l:e+2;f(`comment`,d,t),d=t;continue}if(e===`"`||e===`'`){let t=d+1;for(;t<l&&o[t]!==e&&o[t]!==`
`;)o[t]===`\\`&&t++,t++;t<l&&o[t]===e&&t++,f(`string`,d,t),d=t;continue}if(e==="`"){d=m(d,d+1);continue}if(e===`}`&&c[c.length-1]===`template`){c.pop(),f(`tplClose`,d,d+1),d=m(d+1,d+1);continue}if(e===`{`){c.push(`brace`),f(`punct`,d,d+1),d++;continue}if(e===`}`){c.pop(),f(`punct`,d,d+1),d++;continue}if(/\d/.test(e)||e===`.`&&/\d/.test(s||``)){let e=n.exec(o.slice(d,d+64)),t=d+(e?e[0].length:1);f(`number`,d,t),d=t;continue}if(r.test(e)){let e=i.exec(o.slice(d,d+256)),t=d+e[0].length;f(`word`,d,t),d=t;continue}if(e===`/`&&p()){let e=a.exec(o.slice(d,d+512));if(e){f(`regex`,d,d+e[0].length),d+=e[0].length;continue}}let u=t.exec(o.slice(d,d+4)),h=d+(u?u[0].length:1);f(`punct`,d,h),d=h}return s}function s(e){return e.type!==`ws`&&e.type!==`comment`}var c=new Set(`const.let.var.function.return.if.else.for.while.do.break.continue.class.extends.new.this.super.import.export.default.from.as.async.await.try.catch.finally.throw.typeof.instanceof.in.of.switch.case.delete.void.yield.static.get.set`.split(`.`)),l=new Set([`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`]),u=new Set([`console`,`document`,`window`,`Math`,`JSON`,`Number`,`String`,`Boolean`,`Array`,`Object`,`Date`,`Promise`,`Error`,`Map`,`Set`,`localStorage`,`setTimeout`,`setInterval`,`clearTimeout`,`clearInterval`,`prompt`,`alert`,`confirm`,`parseInt`,`parseFloat`]),d=new Set([`(`,`)`,`[`,`]`,`{`,`}`,`,`,`;`,`.`,`?.`]);function f(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function p(e,t){return`<span class="tk-${e}">${f(t)}</span>`}function m(e,t,n){for(let r=t+n;r>=0&&r<e.length;r+=n)if(s(e[r]))return e[r];return null}function h(e,t){let n=e[t].value,r=m(e,t,-1),i=m(e,t,1),a=i&&i.type===`punct`&&i.value===`(`;return r&&r.type===`punct`&&(r.value===`.`||r.value===`?.`)?a?`fn`:`prop`:c.has(n)?`kw`:l.has(n)?`lit`:u.has(n)?`glob`:a?`fn`:/^[A-Z]/.test(n)?`cls`:`id`}function g(e){let t=o(e),n=``;return t.forEach((e,r)=>{switch(e.type){case`ws`:n+=e.value;break;case`comment`:n+=p(`com`,e.value);break;case`string`:case`template`:case`regex`:n+=p(`str`,e.value);break;case`tplOpen`:case`tplClose`:n+=p(`tpl`,e.value);break;case`number`:n+=p(`num`,e.value);break;case`word`:n+=p(h(t,r),e.value);break;default:n+=d.has(e.value)?f(e.value):p(`op`,e.value)}}),n}function _(e){let t=``,n=0;for(;n<e.length;){if(e.startsWith(`<!--`,n)){let r=e.indexOf(`-->`,n+4),i=r===-1?e.length:r+3;t+=p(`com`,e.slice(n,i)),n=i;continue}let r=/^<\/?[A-Za-z][\w-]*/.exec(e.slice(n,n+64));if(r){for(t+=p(`tag`,r[0]),n+=r[0].length;n<e.length&&e[n]!==`>`;){let r=e.slice(n,n+2048),i=/^\s+/.exec(r);if(i){t+=i[0],n+=i[0].length;continue}let a=/^=\s*("[^"]*"?|'[^']*'?|[^\s>]+)/.exec(r);if(a){t+=f(`=`)+p(`str`,a[0].slice(1).trimStart()),n+=a[0].length;continue}let o=/^[^\s=>]+/.exec(r);if(o){t+=o[0]===`/`?p(`tag`,`/`):p(`attr`,o[0]),n+=o[0].length;continue}t+=f(e[n]),n++}e[n]===`>`&&(t+=p(`tag`,`>`),n++);continue}let i=/^[^<]+/.exec(e.slice(n));i?(t+=f(i[0]),n+=i[0].length):(t+=f(e[n]),n++)}return t}function v(e){let t=``,n=0,r=0,i=!1;for(;n<e.length;){let a=e.slice(n,n+1024),o=e[n];if(a.startsWith(`/*`)){let r=e.indexOf(`*/`,n+2),i=r===-1?e.length:r+2;t+=p(`com`,e.slice(n,i)),n=i;continue}if(o===`"`||o===`'`){let r=n+1;for(;r<e.length&&e[r]!==o&&e[r]!==`
`;)r++;r=Math.min(r+1,e.length),t+=p(`str`,e.slice(n,r)),n=r;continue}if(o===`{`){r++,i=!1,t+=`{`,n++;continue}if(o===`}`){r=Math.max(0,r-1),i=!1,t+=`}`,n++;continue}if(o===`;`){i=!1,t+=`;`,n++;continue}if(r>0&&!i){let e=/^(\s*)([-\w]+)(\s*):/.exec(a);if(e){t+=e[1]+p(`prop`,e[2])+e[3]+`:`,n+=e[0].length,i=!0;continue}}if(r===0){let e=/^[^{/"']+/.exec(a);if(e){t+=p(`sel`,e[0].replace(/\s+$/,``))+e[0].slice(e[0].replace(/\s+$/,``).length),n+=e[0].length;continue}}let s=/^(#[\da-fA-F]{3,8}\b|-?\d*\.?\d+(?:%|[a-z]+)?)/.exec(a);if(i&&s){t+=p(`num`,s[0]),n+=s[0].length;continue}t+=f(o),n++}return t}function y(e,t){return t===`html`?_(e):t===`css`?v(e):g(e)}var b={"{":`}`,"[":`]`,"(":`)`},x=0;function S({value:e=``,lang:t=`js`,label:n=`Code editor`,onRun:r,onChange:i}={}){let a=`pg-editor-${++x}`,o=document.createElement(`div`);o.className=`pg-editor`;let s=document.createElement(`pre`);s.className=`pg-gutter`,s.setAttribute(`aria-hidden`,`true`);let c=document.createElement(`div`);c.className=`pg-stack`;let l=document.createElement(`pre`);l.className=`pg-paint`,l.setAttribute(`aria-hidden`,`true`);let u=document.createElement(`code`);l.append(u);let d=document.createElement(`span`);d.id=`${a}-help`,d.className=`sr-only`,d.textContent=`Tab indents. Press Escape, then Tab, to leave the editor. Control or Command plus Enter runs the code.`;let f=document.createElement(`textarea`);f.className=`pg-input`,f.value=e,f.rows=1,f.spellcheck=!1,f.setAttribute(`wrap`,`off`),f.setAttribute(`autocapitalize`,`off`),f.setAttribute(`autocomplete`,`off`),f.setAttribute(`autocorrect`,`off`),f.setAttribute(`aria-label`,n),f.setAttribute(`aria-describedby`,d.id),c.append(l,f),o.append(s,c,d);let p=0,m=!1;function h(){let e=f.value;u.innerHTML=`${y(e,t)}\n`;let n=e.split(`
`).length,r=``;for(let e=1;e<=n;e++)r+=e===p?`<span class="pg-gutter-error">${e}</span>`:String(e),e<n&&(r+=`
`);s.innerHTML=r}function g(){p=0,h(),i?.(f.value)}function _(e){f.focus();let t=!1;try{t=document.execCommand(`insertText`,!1,e)}catch{t=!1}t||(f.setRangeText(e,f.selectionStart,f.selectionEnd,`end`),g())}function v(e){return f.value.lastIndexOf(`
`,e-1)+1}function S(e){let{selectionStart:t,selectionEnd:n,value:r}=f;if(!e&&t===n){_(`  `);return}let i=v(t),a=r.indexOf(`
`,n-+(n>t&&r[n-1]===`
`)),o=a===-1?r.length:a,s=r.slice(i,o),c=s.split(`
`),l=c.map(t=>e?t.replace(/^ {1,2}/,``):`  ${t}`).join(`
`);if(l===s)return;f.setSelectionRange(i,o),_(l);let u=e?-(c[0].length-c[0].replace(/^ {1,2}/,``).length):2;f.setSelectionRange(Math.max(i,t+u),i+l.length)}function C(){let{selectionStart:e,value:t}=f,n=v(e),r=/^[ \t]*/.exec(t.slice(n,e))[0],i=t[e-1],a=t[f.selectionEnd];if(b[i]){if(a===b[i]){_(`\n${r}  \n${r}`);let e=f.selectionStart-r.length-1;f.setSelectionRange(e,e)}else _(`\n${r}  `);return}_(`\n${r}`)}return f.addEventListener(`input`,g),f.addEventListener(`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key===`Enter`){e.preventDefault(),r?.();return}if(e.key===`Escape`){m=!0;return}if(e.key===`Tab`){if(m){m=!1;return}e.preventDefault(),S(e.shiftKey);return}m=!1,e.key===`Enter`&&!e.shiftKey&&!e.isComposing&&!e.altKey&&(e.preventDefault(),C())}),f.addEventListener(`blur`,()=>{m=!1}),h(),{element:o,textarea:f,getValue:()=>f.value,setValue(e){f.value=e,g()},setErrorLine(e){p=e||0,h()},focus:()=>f.focus()}}var C=`// This file runs INSIDE the sandboxed preview frame, before the learner's code.\r
// runner.js reads it as text, so it must stay plain browser JavaScript with no imports.\r
// It captures console output and errors, guards loops, and (in check mode)\r
// replaces prompt/alert, speeds up timers, and records event listeners.\r
function __pgRuntime(CONFIG) {\r
  'use strict';\r
  var parentWindow = window.parent;\r
  var realSetTimeout = window.setTimeout.bind(window);\r
  var realSetInterval = window.setInterval.bind(window);\r
  var state = {\r
    logs: [],\r
    errors: [],\r
    prompts: [],\r
    alerts: [],\r
    listeners: [],\r
    realSetTimeout: realSetTimeout,\r
    timeScale: CONFIG.mode === 'check' ? CONFIG.timeScale || 20 : 1,\r
  };\r
  Object.defineProperty(window, '__pgState', { value: state });\r
\r
  function send(type, data) {\r
    var message = { __pg: CONFIG.token, type: type };\r
    for (var key in data) message[key] = data[key];\r
    try {\r
      parentWindow.postMessage(message, '*');\r
    } catch (error) {\r
      /* the parent page is gone */\r
    }\r
  }\r
\r
  // ---------- Formatting values the way a browser console would ----------\r
  function constructorName(value) {\r
    try {\r
      var proto = Object.getPrototypeOf(value);\r
      if (proto === null) return 'Object';\r
      return (proto.constructor && proto.constructor.name) || 'Object';\r
    } catch (error) {\r
      return 'Object';\r
    }\r
  }\r
\r
  function quote(text) {\r
    return '"' + String(text).replace(/\\\\/g, '\\\\\\\\').replace(/"/g, '\\\\"').replace(/\\n/g, '\\\\n') + '"';\r
  }\r
\r
  function propertyKey(key) {\r
    return /^[A-Za-z_$][\\w$]*$/.test(key) ? key : quote(key);\r
  }\r
\r
  function elementTag(element) {\r
    var tag = '<' + element.tagName.toLowerCase();\r
    if (element.id) tag += ' id="' + element.id + '"';\r
    if (element.className && typeof element.className === 'string') tag += ' class="' + element.className + '"';\r
    for (var name in element.dataset) tag += ' data-' + name.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }) + '="' + element.dataset[name] + '"';\r
    tag += '>';\r
    if (element.children.length || (element.textContent && element.textContent.trim())) tag += '…</' + element.tagName.toLowerCase() + '>';\r
    return tag;\r
  }\r
\r
  function eventSummary(event) {\r
    var fields = ['type'];\r
    if (typeof MouseEvent !== 'undefined' && event instanceof MouseEvent) fields.push('clientX', 'clientY', 'button');\r
    if (typeof KeyboardEvent !== 'undefined' && event instanceof KeyboardEvent) fields.push('key', 'code', 'repeat');\r
    var parts = fields.map(function (field) {\r
      var value = event[field];\r
      return field + ': ' + (typeof value === 'string' ? quote(value) : String(value));\r
    });\r
    if (event.target && event.target.tagName) parts.push('target: ' + elementTag(event.target).replace(/….*$/, ''));\r
    return constructorName(event) + ' { ' + parts.join(', ') + ', … }';\r
  }\r
\r
  function format(value, depth, seen, nested) {\r
    if (typeof value === 'string') return nested ? quote(value) : value;\r
    if (typeof value === 'number') return Object.is(value, -0) ? '-0' : String(value);\r
    if (typeof value === 'bigint') return value + 'n';\r
    if (value === undefined) return 'undefined';\r
    if (value === null) return 'null';\r
    if (typeof value === 'boolean') return String(value);\r
    if (typeof value === 'symbol') return value.toString();\r
    if (typeof value === 'function') {\r
      var source = '';\r
      try { source = Function.prototype.toString.call(value); } catch (error) { /* ignore */ }\r
      if (/^class\\b/.test(source)) return 'class ' + (value.name || '(anonymous)');\r
      return 'ƒ ' + (value.name || '(anonymous)') + '()';\r
    }\r
    if (value instanceof Error) return value.name + ': ' + value.message;\r
    if (typeof Element !== 'undefined' && value instanceof Element) return elementTag(value);\r
    if (typeof Event !== 'undefined' && value instanceof Event) return eventSummary(value);\r
    if (value === window) return 'Window';\r
    if (value === document) return '#document';\r
    if (seen.indexOf(value) !== -1) return '[Circular]';\r
    var name = constructorName(value);\r
    if (depth > 2) return Array.isArray(value) ? 'Array(' + value.length + ')' : (name === 'Object' ? '{…}' : name + ' {…}');\r
    seen.push(value);\r
    var text;\r
    try {\r
      if (Array.isArray(value) || (typeof NodeList !== 'undefined' && value instanceof NodeList) || (typeof HTMLCollection !== 'undefined' && value instanceof HTMLCollection)) {\r
        var items = [];\r
        for (var index = 0; index < Math.min(value.length, 100); index++) items.push(format(value[index], depth + 1, seen, true));\r
        if (value.length > 100) items.push('… ' + (value.length - 100) + ' more');\r
        text = (Array.isArray(value) ? '' : name + '(' + value.length + ') ') + '[' + items.join(', ') + ']';\r
      } else if (value instanceof Map) {\r
        var entries = [];\r
        value.forEach(function (entryValue, entryKey) { entries.push(format(entryKey, depth + 1, seen, true) + ' => ' + format(entryValue, depth + 1, seen, true)); });\r
        text = 'Map(' + value.size + ') {' + (entries.length ? ' ' + entries.join(', ') + ' ' : '') + '}';\r
      } else if (value instanceof Set) {\r
        var members = [];\r
        value.forEach(function (member) { members.push(format(member, depth + 1, seen, true)); });\r
        text = 'Set(' + value.size + ') {' + (members.length ? ' ' + members.join(', ') + ' ' : '') + '}';\r
      } else if (value instanceof Promise) {\r
        text = 'Promise {…}';\r
      } else {\r
        var keys = Object.keys(value);\r
        var props = keys.slice(0, 40).map(function (key) {\r
          var propertyValue;\r
          try { propertyValue = value[key]; } catch (error) { propertyValue = '(error)'; }\r
          return propertyKey(key) + ': ' + format(propertyValue, depth + 1, seen, true);\r
        });\r
        if (keys.length > 40) props.push('…');\r
        var prefix = name === 'Object' ? '' : name + ' ';\r
        text = prefix + '{' + (props.length ? ' ' + props.join(', ') + ' ' : '') + '}';\r
      }\r
    } finally {\r
      seen.pop();\r
    }\r
    return text;\r
  }\r
\r
  function formatArgs(args) {\r
    var parts = [];\r
    var start = 0;\r
    if (typeof args[0] === 'string' && /%[sdifoOc]/.test(args[0]) && args.length > 1) {\r
      var argIndex = 1;\r
      var first = args[0].replace(/%([sdifoOc])/g, function (match, kind) {\r
        if (argIndex >= args.length) return match;\r
        var arg = args[argIndex++];\r
        if (kind === 'c') return '';\r
        if (kind === 'd' || kind === 'i') return String(parseInt(arg, 10));\r
        if (kind === 'f') return String(parseFloat(arg));\r
        if (kind === 's') return typeof arg === 'string' ? arg : format(arg, 0, [], false);\r
        return format(arg, 0, [], true);\r
      });\r
      parts.push(first);\r
      start = argIndex;\r
    }\r
    for (var index = start; index < args.length; index++) parts.push(format(args[index], 0, [], false));\r
    return parts.join(' ');\r
  }\r
\r
  // ---------- Console ----------\r
  // Output is capped so a loop that logs forever can't flood the page.\r
  var MAX_SENT = 300;\r
  var MAX_KEPT = 5000;\r
  var sent = 0;\r
  ['log', 'info', 'warn', 'error', 'debug', 'table', 'dir'].forEach(function (level) {\r
    var original = console[level];\r
    console[level] = function () {\r
      var args = Array.prototype.slice.call(arguments);\r
      var text = formatArgs(args);\r
      if (state.logs.length < MAX_KEPT) state.logs.push(text);\r
      if (sent < MAX_SENT) {\r
        send('console', { level: level === 'table' || level === 'dir' ? 'log' : level, text: text });\r
      } else if (sent === MAX_SENT) {\r
        send('console', { level: 'warn', text: 'Output stopped after ' + MAX_SENT + ' lines. Is something logging inside a loop that never ends?' });\r
      }\r
      sent++;\r
      if (original && sent <= MAX_SENT) {\r
        try { original.apply(console, args); } catch (error) { /* ignore */ }\r
      }\r
    };\r
  });\r
  console.clear = function () {\r
    send('clear', {});\r
  };\r
\r
  // ---------- Errors ----------\r
  window.addEventListener('error', function (event) {\r
    var message = event.message || (event.error ? String(event.error) : 'Unknown error');\r
    if (event.error && event.error.name && message.indexOf(event.error.name) === -1) message = event.error.name + ': ' + message;\r
    state.errors.push(message);\r
    send('error', { message: message, filename: event.filename || '', lineno: event.lineno || 0 });\r
  });\r
  window.addEventListener('unhandledrejection', function (event) {\r
    var reason = event.reason;\r
    var message = reason && reason.message ? (reason.name || 'Error') + ': ' + reason.message : String(reason);\r
    state.errors.push(message);\r
    send('error', { message: 'Uncaught (in promise) ' + message, filename: '', lineno: 0 });\r
  });\r
\r
  // ---------- Check mode: scripted answers, fast timers, listener tracking ----------\r
  if (CONFIG.mode === 'check') {\r
    var answers = (CONFIG.prompts || []).slice();\r
    window.prompt = function (message) {\r
      state.prompts.push(message === undefined ? '' : String(message));\r
      return answers.length ? answers.shift() : null;\r
    };\r
    window.alert = function (message) {\r
      state.alerts.push(String(message));\r
    };\r
    window.confirm = function (message) {\r
      state.alerts.push(String(message));\r
      return true;\r
    };\r
    var scale = state.timeScale;\r
    window.setTimeout = function (callback, delay) {\r
      var rest = Array.prototype.slice.call(arguments, 2);\r
      return realSetTimeout.apply(window, [callback, Math.max(0, (Number(delay) || 0) / scale)].concat(rest));\r
    };\r
    window.setInterval = function (callback, delay) {\r
      var rest = Array.prototype.slice.call(arguments, 2);\r
      return realSetInterval.apply(window, [callback, Math.max(1, (Number(delay) || 0) / scale)].concat(rest));\r
    };\r
    var realAddEventListener = EventTarget.prototype.addEventListener;\r
    EventTarget.prototype.addEventListener = function (type, listener, options) {\r
      state.listeners.push({ target: this, type: type });\r
      return realAddEventListener.call(this, type, listener, options);\r
    };\r
  }\r
\r
  // ---------- Storage ----------\r
  // The sandbox has no origin, so the real localStorage throws. Give lessons an\r
  // in-memory version instead. It starts empty every time the code runs.\r
  function memoryStorage() {\r
    var data = {};\r
    return {\r
      getItem: function (key) { return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null; },\r
      setItem: function (key, value) { data[String(key)] = String(value); },\r
      removeItem: function (key) { delete data[key]; },\r
      clear: function () { data = {}; },\r
      key: function (index) { return Object.keys(data)[index] || null; },\r
      get length() { return Object.keys(data).length; },\r
    };\r
  }\r
  ['localStorage', 'sessionStorage'].forEach(function (name) {\r
    try {\r
      void window[name].length;\r
    } catch (error) {\r
      try { Object.defineProperty(window, name, { value: memoryStorage(), configurable: true }); } catch (ignored) { /* leave it */ }\r
    }\r
  });\r
\r
  // ---------- Loop guard (see guard.js) ----------\r
  var loopCount = 0;\r
  var loopStart = 0;\r
  var resetScheduled = false;\r
  Object.defineProperty(window, '__pgLoop', {\r
    value: function () {\r
      if (!resetScheduled) {\r
        resetScheduled = true;\r
        loopStart = Date.now();\r
        realSetTimeout(function () {\r
          loopCount = 0;\r
          resetScheduled = false;\r
        }, 0);\r
      }\r
      loopCount++;\r
      // Checking the clock is slow, so only look every 1,024 passes.\r
      if ((loopCount & 1023) === 0 && Date.now() - loopStart > 1000) {\r
        loopCount = 0;\r
        throw new RangeError('This loop ran for over a second without stopping. Check that its condition can become false.');\r
      }\r
    },\r
  });\r
\r
  window.addEventListener('load', function () {\r
    realSetTimeout(function () {\r
      send('loaded', {});\r
    }, 0);\r
  });\r
\r
  // ---------- Helpers handed to exercise checks as \`t\` ----------\r
  var MISSING = Object.freeze({ missing: true });\r
  var keyCodes = { ' ': 'Space', Enter: 'Enter', Escape: 'Escape', Tab: 'Tab', Backspace: 'Backspace', '/': 'Slash', '?': 'Slash', '.': 'Period', ',': 'Comma' };\r
  function codeFor(key) {\r
    if (keyCodes[key]) return keyCodes[key];\r
    if (/^[a-z]$/i.test(key)) return 'Key' + key.toUpperCase();\r
    if (/^[0-9]$/.test(key)) return 'Digit' + key;\r
    return key;\r
  }\r
  function mouse(type, element, init) {\r
    var options = { bubbles: true, cancelable: true, view: window, button: 0 };\r
    for (var key in init) options[key] = init[key];\r
    if (options.buttons === undefined) options.buttons = type === 'mousedown' || type === 'mousemove' ? (options.button === 2 ? 2 : 1) : 0;\r
    var event = new MouseEvent(type, options);\r
    (element || document.body).dispatchEvent(event);\r
    return event;\r
  }\r
  var helpers = {\r
    MISSING: MISSING,\r
    logs: state.logs,\r
    errors: state.errors,\r
    prompts: state.prompts,\r
    alerts: state.alerts,\r
    listeners: state.listeners,\r
    value: function (name) {\r
      try {\r
        return (0, eval)(name);\r
      } catch (error) {\r
        return MISSING;\r
      }\r
    },\r
    has: function (name) {\r
      return helpers.value(name) !== MISSING;\r
    },\r
    logged: function (text) {\r
      return state.logs.some(function (line) { return line.indexOf(text) !== -1; });\r
    },\r
    $: function (selector) {\r
      return document.querySelector(selector);\r
    },\r
    $$: function (selector) {\r
      return Array.prototype.slice.call(document.querySelectorAll(selector));\r
    },\r
    text: function (selector) {\r
      var element = document.querySelector(selector);\r
      return element ? element.textContent : null;\r
    },\r
    mouse: mouse,\r
    click: function (element, init) {\r
      mouse('mousedown', element, init);\r
      mouse('mouseup', element, init);\r
      return mouse('click', element, init);\r
    },\r
    key: function (type, key, init) {\r
      var options = { key: key, code: codeFor(key), bubbles: true, cancelable: true };\r
      var target = document.activeElement || document.body;\r
      for (var name in init) {\r
        if (name === 'target') target = init[name];\r
        else options[name] = init[name];\r
      }\r
      var event = new KeyboardEvent(type, options);\r
      target.dispatchEvent(event);\r
      return event;\r
    },\r
    press: function (key, init) {\r
      var down = helpers.key('keydown', key, init);\r
      helpers.key('keyup', key, init);\r
      return down;\r
    },\r
    wait: function (ms) {\r
      return new Promise(function (resolve) {\r
        realSetTimeout(resolve, (ms || 0) / state.timeScale);\r
      });\r
    },\r
    importFile: function (name) {\r
      return import('pg:/' + name);\r
    },\r
  };\r
  Object.defineProperty(window, '__pgHelpers', { value: helpers });\r
\r
  // Runs the exercise checks after the page (and any modules) have loaded.\r
  Object.defineProperty(window, '__pgRunChecks', {\r
    value: function (checks) {\r
      window.addEventListener('load', function () {\r
        realSetTimeout(function () {\r
          var results = [];\r
          var index = 0;\r
          function next() {\r
            if (index >= checks.length) {\r
              send('results', { results: results });\r
              return;\r
            }\r
            var check = checks[index++];\r
            var outcome;\r
            try {\r
              outcome = check.fn(helpers);\r
            } catch (error) {\r
              results.push({ label: check.label, pass: false, message: error && error.message ? error.message : String(error) });\r
              next();\r
              return;\r
            }\r
            Promise.resolve(outcome).then(function (value) {\r
              if (value === true) results.push({ label: check.label, pass: true });\r
              else results.push({ label: check.label, pass: false, message: typeof value === 'string' ? value : '' });\r
              next();\r
            }, function (error) {\r
              results.push({ label: check.label, pass: false, message: error && error.message ? error.message : String(error) });\r
              next();\r
            });\r
          }\r
          next();\r
        }, 30);\r
      });\r
    },\r
  });\r
}\r
`;function w(e,t=`__pgLoop();`){let n=o(e).filter(s),r=[];for(let e=0;e<n.length;e++){let t=n[e];if(t.type!==`word`)continue;let i=n[e-1];if(i&&i.type===`punct`&&(i.value===`.`||i.value===`?.`))continue;if(t.value===`do`){let t=n[e+1];t&&t.type===`punct`&&t.value===`{`&&r.push(t.end);continue}if(t.value!==`for`&&t.value!==`while`)continue;let a=e+1;if(n[a]&&n[a].type===`word`&&n[a].value===`await`&&a++,!n[a]||n[a].value!==`(`)continue;let o=0;for(;a<n.length;a++){let e=n[a];if(e.type===`punct`&&(e.value===`(`&&o++,e.value===`)`&&(o--,o===0)))break}let s=n[a+1];s&&s.type===`punct`&&s.value===`{`&&r.push(s.end)}let i=e;for(let e of r.sort((e,t)=>t-e))i=i.slice(0,e)+t+i.slice(e);return i}var T=`pg:/`,E=`allow-scripts allow-modals`;function D(e){return e.replace(/<\/script/gi,`<\\/script`).replace(/<!--/g,`<\\!--`)}function O(e){return e.replace(/(\bfrom\s*|\bimport\s*\(?\s*)(["'])\.\/([^"'\n]+)\2/g,(e,t,n,r)=>`${t}${n}${T}${r}${n}`)}function k(e){return`data:text/javascript;charset=utf-8,${encodeURIComponent(O(w(e)))}`}function A(e,t){let n=e.search(/<\/body>/i);return n===-1?e+t:e.slice(0,n)+t+e.slice(n)}function j(e,t){let n=1;for(let r=0;r<t;r++)e.charCodeAt(r)===10&&n++;return n}function M(e,t){let n=RegExp(`\\b${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,`i`).exec(e);return n?n[1]??n[2]??n[3]:null}function N({files:e,mode:t,setup:n=``,prompts:r=[],checks:i=[],token:a,assetBase:o=``,baseStyle:s=``}){let c=e[`index.html`]??`<!doctype html><html><head></head><body></body></html>`,l=[],u={},d=[];c=c.replace(/<link\b[^>]*>/gi,t=>{let n=M(t,`href`);if((M(t,`rel`)||``).toLowerCase()!==`stylesheet`||!n)return t;let r=n.replace(/^\.\//,``);return r in e?`<style data-pg-file="${r}">\n${e[r]}\n</style>`:t});let f=-1;c=c.replace(/<script\b([^>]*)>\s*<\/script>/gi,(t,n,r)=>{let i=M(n,`src`);if(!i)return t;let a=i.replace(/^\.\//,``);if(!(a in e))return t;if(f===-1&&(f=r),(M(n,`type`)||``).toLowerCase()===`module`)return`<script type="module">import "${T}${a}";<\/script>`;let o=`__PG_CLASSIC_${d.length}__`;return d.push({marker:o,name:a}),`<script data-pg-file="${a}">${o}<\/script>`});let p={};for(let[t,n]of Object.entries(e)){if(!t.endsWith(`.js`))continue;let e=k(n);p[`${T}${t}`]=e,u[e]=t}let m={token:a,mode:t,prompts:r,timeScale:20},h=[o?`<base href="${o}">`:``,`<script>${D(C)}\n__pgRuntime(${D(JSON.stringify(m))});<\/script>`,`<script type="importmap">${JSON.stringify({imports:p})}<\/script>`,s?`<style data-pg-base>${s}</style>`:``].join(``);if(c=/<head\b[^>]*>/i.test(c)?c.replace(/<head\b[^>]*>/i,e=>`${e}${h}`):/<html\b[^>]*>/i.test(c)?c.replace(/<html\b[^>]*>/i,e=>`${e}<head>${h}</head>`):`<!doctype html><html><head>${h}</head><body>${c}</body></html>`,n){let e=`<script data-pg-setup>${D(n)}<\/script>`,t=c.search(/<script data-pg-file=|<script type="module">import "pg:\//);c=t===-1?A(c,e):c.slice(0,t)+e+c.slice(t)}if(t===`check`&&i.length){let e=`<script data-pg-checks>window.__pgRunChecks([\n${D(i.map(e=>`{label:${JSON.stringify(e.label)},fn:(${e.source})}`).join(`,
`))}\n]);<\/script>`;c=A(c,e)}for(let{marker:t,name:n}of d){let r=c.indexOf(t),i=D(w(e[n]));l.push({name:n,offset:j(c,r)-1,lines:e[n].split(`
`).length}),c=c.slice(0,r)+i+c.slice(r+t.length)}return{html:c,lineMap:{classicFiles:l,moduleFiles:u}}}var P=[[/Cannot read properties of null/,`querySelector found nothing. Check the selector (# for an id, . for a class) and that the element exists.`],[/Cannot set properties of null/,`querySelector found nothing. Check the selector (# for an id, . for a class) and that the element exists.`],[/is not defined/,`Check the spelling and capital letters, and that the name was created before this line.`],[/Assignment to constant variable/,`This value was made with const. Use let when a variable needs a new value later.`],[/has already been declared/,`This name was created twice. Exercises sometimes give you variables already; use them instead of making new ones.`],[/is not a function/,`Check the name, and add parentheses only to things that are functions.`],[/does not provide an export named/,`Check the export in that file and the name inside the import braces.`],[/Failed to resolve module specifier/,`File paths in imports need to start with ./, like "./board.js".`],[/Failed to fetch|error loading dynamically imported module|Importing a module script failed|Failed to load module/,`That file does not exist here. Check the file name after ./ in your import.`],[/Unexpected token|Unexpected identifier|missing \) after|Unexpected end of input|Invalid or unexpected token/,`Look for a missing or extra bracket, quote, or comma on this line or the one before it.`]];function F(e){for(let[t,n]of P)if(t.test(e))return n;return``}function I(e,t){let n=(e.message||``).replace(/^Uncaught\s+/,``).split(T).join(`./`),r=null,i=0;if(e.filename&&t.moduleFiles[e.filename])r=t.moduleFiles[e.filename],i=e.lineno;else if(e.lineno)for(let n of t.classicFiles)e.lineno>n.offset&&e.lineno<=n.offset+n.lines&&(r=n.name,i=e.lineno-n.offset);return{message:n,file:r,line:i,hint:F(n)}}var L=new Map;typeof window<`u`&&window.addEventListener(`message`,e=>{let t=e.data;if(!t||typeof t.__pg!=`string`)return;let n=L.get(t.__pg);n&&n.iframe&&e.source===n.iframe.contentWindow&&n.receive(t)});function R(){return Math.random().toString(36).slice(2)+Date.now().toString(36)}var z=class{constructor(e,t={},n=`Code preview`){this.host=e,this.handlers=t,this.title=n,this.token=null,this.iframe=null,this.lineMap={classicFiles:[],moduleFiles:{}},this.pending=null}start(e){this.stop(),this.token=R(),L.set(this.token,this);let{html:t,lineMap:n}=N({...e,token:this.token});this.lineMap=n;let r=document.createElement(`iframe`);return r.setAttribute(`sandbox`,E),r.setAttribute(`title`,this.title),r.className=`pg-frame`,r.srcdoc=t,this.iframe=r,this.host.replaceChildren(r),r}check(e,t=8e3){return new Promise(n=>{let r=setTimeout(()=>{this.pending=null,n({results:null,timedOut:!0})},t);this.pending=e=>{clearTimeout(r),this.pending=null,n({results:e,timedOut:!1})},this.start({...e,mode:`check`})})}stop(){this.token&&L.delete(this.token),this.token=null,this.iframe&&this.iframe.remove(),this.iframe=null}receive(e){let{onConsole:t,onError:n,onClear:r,onLoaded:i}=this.handlers;e.type===`console`?t?.(e.level,e.text):e.type===`error`?n?.(I(e,this.lineMap)):e.type===`clear`?r?.():e.type===`loaded`?i?.():e.type===`results`&&this.pending?.(e.results)}};function B(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function V(e,t,n){let r=B(`button`,t,e);return r.type=`button`,n&&r.addEventListener(`click`,n),r}function H(e,t,n){let r=B(`div`,`pg-static`);n&&r.append(B(`div`,`pg-static-title`,n));let i=B(`pre`,`pg-static-code`),a=B(`code`);return a.innerHTML=y(e,t),i.append(a),r.append(i),r}function U(e){return e.endsWith(`.html`)?`html`:e.endsWith(`.css`)?`css`:`js`}var W=`html{color-scheme:light}body{margin:0;padding:12px 14px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#102a2c;background:#fff}button,input,select{font:inherit}`;function G(){try{let e=window.localStorage,t=`__misa_js_probe__`;return e.setItem(t,t),e.removeItem(t),e}catch{return null}}function K({emptyText:e=`Press Run to see output here.`}={}){let t=B(`div`,`pg-console`),n=B(`div`,`pg-console-head`);n.append(B(`span`,`pg-console-label`,`Console`));let r=V(`Clear`,`pg-link-button`,()=>c.clear());n.append(r);let i=B(`div`,`pg-console-body`);i.setAttribute(`role`,`log`),i.setAttribute(`aria-live`,`polite`),i.setAttribute(`aria-label`,`Console output`);let a=B(`div`,`pg-console-empty`,e);i.append(a),t.append(n,i);let o=0;function s(e){a.isConnected&&a.remove(),i.append(e),o++,o>400&&(i.firstElementChild?.remove(),o--),i.scrollTop=i.scrollHeight}let c={element:t,clear(){i.replaceChildren(a),o=0},log(e,t){let n=B(`div`,`pg-line pg-line-${e}`);n.textContent=t,s(n)},error({message:e,file:t,line:n,hint:r}){let i=B(`div`,`pg-line pg-line-error`),a=t?` (${t}${n?`, line ${n}`:``})`:``;i.append(B(`span`,`pg-error-text`,`Uncaught ${e}${a}`)),r&&i.append(B(`span`,`pg-error-hint`,r)),s(i)},note(e){s(B(`div`,`pg-line pg-line-note`,e))}};return c}function q(){return new URL(`${`/misa-javascript-workshop`.replace(/\/?$/,`/`)}workshop/`,window.location.href).href}function J(e,t){let n=``,r=``,i=[],a={};for(let t of e)t.lang===`html`?n=t.code:t.lang===`css`?r=t.code:(i.push(t.name),a[t.name]=t.code);let o=``;if(t){let e=i.includes(`main.js`)?`main.js`:i[i.length-1];e&&(o=`<script type="module" src="${e}"><\/script>`)}else o=i.map(e=>`<script src="${e}"><\/script>`).join(`
`);return r&&(a[`style.css`]=r),a[`index.html`]=`<!doctype html><html lang="en"><head><meta charset="utf-8">${r?`<link rel="stylesheet" href="style.css">`:``}</head><body>\n${n}\n${o}\n</body></html>`,a}function Y(e,t){let n=e.querySelector(`:scope > .pg-fallback`);n?(n.hidden=!0,n.after(t)):e.append(t)}function X(e){return e.label?e.label:e.lang===`html`?`HTML`:e.lang===`css`?`CSS`:e.name}function Z({files:e,title:t,onRun:n,onChange:r,actions:i=[]}){let a=B(`div`,`pg-workspace`),o=B(`div`,`pg-bar`),s=B(`div`,`pg-tabs`);s.setAttribute(`role`,`tablist`);let c=[],l=B(`div`,`pg-panes`);e.forEach((e,i)=>{let a=S({value:e.code,lang:e.lang,label:`${t?`${t}: `:``}${X(e)} editor`,onRun:n,onChange:()=>r?.()});a.element.hidden=i!==0,c.push(a),l.append(a.element);let o=V(X(e),`pg-tab`,()=>u(i));o.setAttribute(`role`,`tab`),o.setAttribute(`aria-selected`,String(i===0)),s.append(o)});function u(e){c.forEach((t,n)=>{t.element.hidden=n!==e}),[...s.children].forEach((t,n)=>t.setAttribute(`aria-selected`,String(n===e)))}let d=e.findIndex(e=>e.lang===`js`);u(d===-1?0:d);let f=B(`div`,`pg-actions`);for(let e of i)f.append(e);return t&&o.append(B(`span`,`pg-title`,t)),o.append(s,f),a.append(o,l),{element:a,editors:c,select:u,current(){return e.map((e,t)=>({...e,code:c[t].getValue()}))},reset(t=e){t.forEach((e,t)=>c[t]?.setValue(e.code))},showError(t){if(!t.file)return;let n=e.findIndex(e=>e.name===t.file);n!==-1&&(c[n].setErrorLine(t.line),u(n))}}}function Q({preview:e,height:t,title:n}){let r=B(`div`,`pg-output`),i=B(`div`,e?`pg-preview`:`pg-preview pg-preview-hidden`);e&&(i.style.setProperty(`--pg-preview-height`,`${t}px`),i.append(B(`div`,`pg-preview-empty`,`Press Run to load the page.`)));let a=K();if(e){let e=B(`div`,`pg-preview-label`,`Preview`);r.append(e,i,a.element)}else r.append(i,a.element);return{element:r,frameHost:i,console:a,title:n}}var ee=class extends HTMLElement{connectedCallback(){if(this.dataset.ready)return;this.dataset.ready=`true`;let e=JSON.parse(this.dataset.config||`{}`),t=e.files.map(e=>({...e})),n=!!e.preview,r=V(`▶ Run`,`pg-button pg-run`),i=V(`Reset`,`pg-button pg-quiet`),a=Z({files:t,title:e.title||(t.length===1?`Try it`:``),onRun:()=>c(),actions:[i,r]}),o=Q({preview:n,height:e.height||180}),s=new z(o.frameHost,{onConsole:(e,t)=>o.console.log(e,t),onClear:()=>o.console.clear(),onError:e=>{o.console.error(e),a.showError(e)}},`Playground preview`),c=()=>{o.console.clear(),s.start({mode:`run`,files:J(a.current(),e.module),assetBase:q(),baseStyle:W})};r.addEventListener(`click`,c),i.addEventListener(`click`,()=>{a.reset(),o.console.clear(),s.stop(),n&&o.frameHost.replaceChildren(B(`div`,`pg-preview-empty`,`Press Run to load the page.`))});let l=B(`div`,`pg`);l.append(a.element,o.element),e.note&&l.append(B(`p`,`pg-note`,e.note)),Y(this,l),e.autorun&&c()}},te=class extends HTMLElement{connectedCallback(){if(this.dataset.ready)return;this.dataset.ready=`true`;let e=JSON.parse(this.dataset.config||`{}`),t=G(),n=`misa-js:exercise:${e.id}`,r=`misa-js:solved:${e.id}`,i=e.files.map(e=>({...e})),a=null;try{a=t?JSON.parse(t.getItem(n)||`null`):null}catch{a=null}let o=i.map(e=>({...e,code:a&&typeof a[e.name]==`string`?a[e.name]:e.code})),s=this.querySelector(`.pg-ex-status`),c=e=>{s&&(s.hidden=!e),this.classList.toggle(`is-solved`,e)};c(!!(t&&t.getItem(r)));let l=V(`▶ Run`,`pg-button pg-quiet`),u=V(`Check my answer`,`pg-button pg-run`),d=V(`Reset`,`pg-button pg-quiet`),f=Z({files:o,title:``,onRun:()=>b(),onChange:()=>y(),actions:[d,l,u]}),p=!!e.html,m=Q({preview:p,height:e.height||170}),h=B(`div`,`pg-results`);h.setAttribute(`aria-live`,`polite`),h.hidden=!0;let g=new z(m.frameHost,{onConsole:(e,t)=>m.console.log(e,t),onClear:()=>m.console.clear(),onError:e=>{m.console.error(e),f.showError(e)}},`${e.title} preview`),_=B(`div`,`pg-check-host`);_.setAttribute(`aria-hidden`,`true`);let v=()=>{let t=[];return e.html&&t.push({name:`page.html`,lang:`html`,code:e.html}),e.css&&t.push({name:`style.css`,lang:`css`,code:e.css}),t.concat(f.current())};function y(){if(!t)return;let e={};for(let t of f.current())e[t.name]=t.code;try{t.setItem(n,JSON.stringify(e))}catch{}}let b=()=>{m.console.clear();let t=e.scenarios[0]||{};g.start({mode:`run`,files:J(v(),e.module),setup:t.setup||``,assetBase:q(),baseStyle:W})};l.addEventListener(`click`,b),u.addEventListener(`click`,async()=>{u.disabled=!0,u.textContent=`Checking…`,h.hidden=!1,h.replaceChildren(B(`p`,`pg-results-wait`,`Running the checks…`));let n=[],i=[],a=new z(_,{onError:e=>i.push(e)},`Checks`);for(let t of e.scenarios){let r=await a.check({files:J(v(),e.module),setup:t.setup||``,prompts:t.prompts||[],checks:t.checks,assetBase:q()});if(r.timedOut){n.push({label:t.label?`${t.label}: checks finished`:`Checks finished`,pass:!1,message:`The checks took too long. Look for a loop or timer that never stops.`});break}for(let e of r.results)n.push({...e,label:t.label?`${t.label}: ${e.label}`:e.label})}a.stop();let o=n.length>0&&n.every(e=>e.pass),s=B(`ul`,`pg-results-list`);for(let e of n){let t=B(`li`,e.pass?`pg-pass`:`pg-fail`);t.append(B(`span`,`pg-result-icon`,e.pass?`✓`:`✗`));let n=B(`span`,`pg-result-body`);n.append(B(`span`,`pg-result-label`,e.label)),!e.pass&&e.message&&n.append(B(`span`,`pg-result-message`,e.message)),t.append(n),s.append(t)}let l=B(`p`,o?`pg-results-summary pg-results-pass`:`pg-results-summary`,o?`All checks passed. Nice work!`:`${n.filter(e=>e.pass).length} of ${n.length} checks passed. Read the first ✗ and try again.`);h.replaceChildren(l,s);let d=[...new Map(i.map(e=>[e.message,e])).values()].slice(0,3);for(let e of d){let t=B(`p`,`pg-results-error`,`Your code threw: ${e.message}${e.file?` (${e.file}${e.line?`, line ${e.line}`:``})`:``}`);e.hint&&t.append(B(`span`,`pg-error-hint`,e.hint)),h.append(t)}if(o&&t)try{t.setItem(r,`1`)}catch{}c(o||!!(t&&t.getItem(r))),u.disabled=!1,u.textContent=`Check my answer`}),d.addEventListener(`click`,()=>{f.reset(i),m.console.clear(),g.stop(),h.hidden=!0,t&&t.removeItem(n),p&&m.frameHost.replaceChildren(B(`div`,`pg-preview-empty`,`Press Run to load the page.`))});let x=B(`div`,`pg pg-exercise-body`);if(e.html){let t=B(`details`,`pg-given`);t.append(B(`summary`,``,`The page’s HTML`),H(e.html,`html`)),x.append(t)}if(e.given){let t=B(`details`,`pg-given`);t.open=!0,t.append(B(`summary`,``,`Given: ready to use in your code`),H(e.given,`js`)),x.append(t)}x.append(f.element,m.element,h);let S=B(`div`,`pg-help`);if((e.hints||[]).forEach((e,t)=>{let n=B(`details`,`pg-hint`);n.append(B(`summary`,``,`Hint ${t+1}`),B(`p`,``,e)),S.append(n)}),e.solution&&e.solution.length){let t=B(`details`,`pg-hint pg-solution`);t.append(B(`summary`,``,`Show one possible solution`));for(let n of e.solution)t.append(H(n.code,U(n.name),e.solution.length>1||n.name!==`script.js`?n.name:``));t.append(V(`Copy into the editor`,`pg-link-button`,()=>{f.reset(i.map(t=>({...t,code:e.solution.find(e=>e.name===t.name)?.code??t.code}))),y()})),S.append(t)}x.append(S,_),Y(this,x)}},ne=class extends HTMLElement{connectedCallback(){if(this.dataset.ready)return;this.dataset.ready=`true`;let e=JSON.parse(this.dataset.options||`[]`),t=Number(this.dataset.answer),n=this.querySelector(`:scope > .pg-predict-body`);if(!n)return;let r=[...n.children],i=r.findIndex(e=>e.matches(`.expressive-code, pre`)),a=B(`div`,`pg-predict-explain`);a.hidden=!0;for(let e of r.slice(i+1))a.append(e);let o=B(`div`,`pg-choices`);o.setAttribute(`role`,`group`),o.setAttribute(`aria-label`,`Answer choices`);let s=B(`p`,`pg-feedback`);s.setAttribute(`aria-live`,`polite`),e.forEach((n,r)=>{let i=V(n,`pg-choice`,()=>{for(let e of o.children)e.disabled=!0;i.classList.add(r===t?`is-right`:`is-wrong`),o.children[t].classList.add(`is-right`),s.textContent=r===t?`Correct!`:`Not quite. The answer is ${e[t]}.`,s.className=`pg-feedback ${r===t?`is-right`:`is-wrong`}`,a.hidden=!1});o.append(i)}),n.append(o,s,a),this.querySelector(`:scope > noscript`)?.remove()}};customElements.get(`js-playground`)||customElements.define(`js-playground`,ee),customElements.get(`js-exercise`)||customElements.define(`js-exercise`,te),customElements.get(`js-predict`)||customElements.define(`js-predict`,ne);function $(e){return e===` `?`" " (Space)`:JSON.stringify(e)}var re=class extends HTMLElement{connectedCallback(){if(this.dataset.ready)return;this.dataset.ready=`true`;let e=this.dataset.kind===`keyboard`?`keyboard`:`mouse`,t=B(`div`,`lab`),n=this.querySelector(`:scope > .lab-fallback`);e===`mouse`?this.buildMouse(t):this.buildKeyboard(t),n?n.replaceWith(t):this.append(t)}buildLog(){let e=B(`ol`,`lab-log`);e.setAttribute(`aria-live`,`polite`),e.setAttribute(`aria-label`,`Events, newest first`);let t=B(`li`,`lab-log-empty`,`Nothing yet.`);e.append(t);let n=null;return{log:e,add:(r,i)=>{if(t.isConnected&&t.remove(),n&&n.dataset.type===r&&r.endsWith(`move`)){let e=Number(n.dataset.count)+1;n.dataset.count=String(e),n.querySelector(`.lab-count`).textContent=`×${e}`,n.querySelector(`.lab-detail`).textContent=i;return}let a=B(`li`,`lab-item`);for(a.dataset.type=r,a.dataset.count=`1`,a.append(B(`code`,`lab-type`,r),B(`span`,`lab-count`,``),B(`span`,`lab-detail`,i)),e.prepend(a),n=a;e.children.length>14;)e.lastElementChild.remove()},clear:()=>{e.replaceChildren(t),n=null}}}buildMouse(e){let t=B(`div`,`lab-pad`);t.tabIndex=-1;let n=B(`div`,`lab-pad-inner`,`Move, click, double-click, or right-click here`);t.append(n);let r=B(`dl`,`lab-readout`),i={};for(let e of[`type`,`clientX / clientY`,`offsetX / offsetY`,`button`,`target`])r.append(B(`dt`,``,e)),i[e]=B(`dd`,``,`–`),r.append(i[e]);let a=B(`div`,`lab-options`),o=(e,t)=>{let n=B(`label`,`lab-toggle`),r=B(`input`);return r.type=`checkbox`,r.checked=t,n.append(r,document.createTextNode(` ${e}`)),a.append(n),r},s=o(`Show mousemove`,!0),c=o(`Show mouseover / mouseout`,!1),l=o(`preventDefault() on contextmenu`,!0),{log:u,add:d,clear:f}=this.buildLog();for(let e of[`mousedown`,`mouseup`,`click`,`dblclick`,`contextmenu`,`mouseenter`,`mouseleave`,`mousemove`,`mouseover`,`mouseout`])t.addEventListener(e,t=>{if(e===`contextmenu`&&l.checked&&t.preventDefault(),e===`mousemove`&&!s.checked||(e===`mouseover`||e===`mouseout`)&&!c.checked)return;let r=t.target===n?`the inner text box`:`the pad`;i.type.textContent=e,i[`clientX / clientY`].textContent=`${t.clientX} / ${t.clientY}`,i[`offsetX / offsetY`].textContent=`${t.offsetX} / ${t.offsetY}`,i.button.textContent=`${t.button}${[`  (main)`,`  (middle)`,`  (secondary)`][t.button]||``}`,i.target.textContent=r;let a=e.startsWith(`mouse`)&&(e===`mousedown`||e===`mouseup`)?`button ${t.button}`:`x ${t.offsetX}, y ${t.offsetY}`;d(e,a)});let p=B(`div`,`lab-head`);p.append(B(`strong`,``,`Mouse event lab`),V(`Clear log`,`pg-link-button`,f));let m=B(`div`,`lab-grid`),h=B(`div`,`lab-col`);h.append(t,a);let g=B(`div`,`lab-col`);g.append(r,B(`p`,`lab-log-title`,`Events, newest first`),u),m.append(h,g),e.append(p,m)}buildKeyboard(e){let t=B(`div`,`lab-pad lab-keys`);t.tabIndex=0,t.setAttribute(`role`,`textbox`),t.setAttribute(`aria-label`,`Keyboard test area. Press keys while this is focused.`);let n=B(`div`,`lab-pad-inner`,`Click here, then press keys. Try Shift + 1, arrows, and holding a key down.`),r=B(`div`,`lab-big`,``);t.append(n,r);let i=B(`dl`,`lab-readout`),a={};for(let e of[`event.key`,`event.code`,`event.repeat`,`modifiers`])i.append(B(`dt`,``,e)),a[e]=B(`dd`,``,`–`),i.append(a[e]);let o=B(`div`,`lab-options`),s=B(`label`,`lab-toggle`),c=B(`input`);c.type=`checkbox`,c.checked=!0,s.append(c,document.createTextNode(` Show repeated keydown`)),o.append(s);let{log:l,add:u,clear:d}=this.buildLog(),f=e=>{if((e.key===` `||e.key.startsWith(`Arrow`)||e.key===`PageDown`||e.key===`PageUp`)&&e.preventDefault(),e.repeat&&!c.checked)return;let t=[`shiftKey`,`ctrlKey`,`altKey`,`metaKey`].filter(t=>e[t]);a[`event.key`].textContent=$(e.key),a[`event.code`].textContent=JSON.stringify(e.code),a[`event.repeat`].textContent=String(e.repeat),a.modifiers.textContent=t.length?t.join(` + `):`none`,e.type===`keydown`&&(r.textContent=e.key===` `?`Space`:e.key),u(e.type,`key ${$(e.key)} · code "${e.code}"${e.repeat?` · repeat`:``}`)};t.addEventListener(`keydown`,f),t.addEventListener(`keyup`,f),t.addEventListener(`focus`,()=>t.classList.add(`is-focused`)),t.addEventListener(`blur`,()=>t.classList.remove(`is-focused`));let p=B(`div`,`lab-head`);p.append(B(`strong`,``,`Keyboard event lab`),V(`Clear log`,`pg-link-button`,d));let m=B(`div`,`lab-grid`),h=B(`div`,`lab-col`);h.append(t,o);let g=B(`div`,`lab-col`);g.append(i,B(`p`,`lab-log-title`,`Events, newest first`),l),m.append(h,g),e.append(p,m)}};customElements.get(`js-event-lab`)||customElements.define(`js-event-lab`,re);var ie=/^[A-Za-z0-9_-]+\.(js|css|html)$/,ae=class extends HTMLElement{connectedCallback(){if(this.dataset.ready)return;this.dataset.ready=`true`,this.checkpoints=JSON.parse(this.dataset.checkpoints||`[]`),this.store=G(),this.base=new URL(`${`/misa-javascript-workshop`.replace(/\/?$/,`/`)}workshop/`,window.location.href).href;let e=new URLSearchParams(window.location.search).get(`checkpoint`),t=this.checkpoints[this.checkpoints.length-1]?.id;this.current=this.checkpoints.some(t=>t.id===e)?e:t,this.build(),this.load(this.current)}build(){let e=B(`div`,`ide-toolbar`),t=B(`label`,`ide-picker`);t.append(document.createTextNode(`Checkpoint `)),this.select=B(`select`);for(let e of this.checkpoints){let t=B(`option`,``,`${e.id} · ${e.title}`);t.value=e.id,this.select.append(t)}this.select.addEventListener(`change`,()=>{this.load(this.select.value);let e=new URL(window.location.href);e.searchParams.set(`checkpoint`,this.select.value),window.history.replaceState(null,``,e)}),t.append(this.select),this.runButton=V(`▶ Run`,`pg-button pg-run`,()=>this.run());let n=V(`Reset checkpoint`,`pg-button pg-quiet`,()=>this.reset()),r=V(`New file`,`pg-button pg-quiet`,()=>this.newFile()),i=V(`Download file`,`pg-button pg-quiet`,()=>this.download()),a=B(`div`,`ide-actions`);a.append(r,i,n,this.runButton),e.append(t,a),this.tabs=B(`div`,`pg-tabs ide-tabs`),this.tabs.setAttribute(`role`,`tablist`),this.panes=B(`div`,`pg-panes ide-panes`);let o=B(`div`,`pg-workspace`),s=B(`div`,`pg-bar`);s.append(this.tabs),o.append(s,this.panes),this.frameHost=B(`div`,`pg-preview ide-preview`),this.frameHost.style.setProperty(`--pg-preview-height`,`560px`),this.console=K({emptyText:`Console output from your page appears here.`}),this.runner=new z(this.frameHost,{onConsole:(e,t)=>this.console.log(e,t),onClear:()=>this.console.clear(),onError:e=>{this.console.error(e);let t=this.files.find(t=>t.name===e.file);t&&(t.editor.setErrorLine(e.line),this.show(e.file))}},`Your page`),this.status=B(`p`,`ide-status`),this.status.setAttribute(`aria-live`,`polite`);let c=B(`div`,`pg ide`);c.append(e,this.status,o,B(`div`,`pg-preview-label`,`Preview`),this.frameHost,this.console.element),this.querySelector(`:scope > .ide-fallback`)?.replaceWith(c),c.isConnected||this.append(c)}checkpoint(e){return this.checkpoints.find(t=>t.id===e)}saved(e){if(!this.store)return null;try{return JSON.parse(this.store.getItem(`misa-js:ide:${e}`)||`null`)}catch{return null}}save(){if(!this.store)return;let e=this.files.map(e=>({name:e.name,code:e.editor.getValue()}));try{this.store.setItem(`misa-js:ide:${this.current}`,JSON.stringify(e))}catch{}}load(e){this.current=e,this.select.value=e;let t=this.checkpoint(e),n=this.saved(e),r=n||t.files;this.files=[],this.tabs.replaceChildren(),this.panes.replaceChildren();for(let e of r)this.addFile(e.name,e.code);this.show(this.files.find(e=>e.name.endsWith(`.js`))?.name||this.files[0].name),this.status.textContent=n?`Loaded your saved edits for ${e}. “Reset checkpoint” brings back the original files.`:`Loaded ${e}: ${t.expected}.`,this.runner.stop(),this.console.clear(),this.frameHost.replaceChildren(B(`div`,`pg-preview-empty`,`Press Run to load the page.`)),this.files.some(e=>e.name.endsWith(`.js`)&&e.editor.getValue().includes(`prompt(`))||this.run()}addFile(e,t){let n=S({value:t,lang:U(e),label:`${e} editor`,onRun:()=>this.run(),onChange:()=>this.save()}),r=V(e,`pg-tab`,()=>this.show(e));r.setAttribute(`role`,`tab`);let i={name:e,editor:n,tab:r};return this.files.push(i),this.tabs.append(r),this.panes.append(n.element),i}show(e){this.active=e;for(let t of this.files)t.editor.element.hidden=t.name!==e,t.tab.setAttribute(`aria-selected`,String(t.name===e))}run(){this.console.clear();let e={};for(let t of this.files)e[t.name]=t.editor.getValue();if(!e[`index.html`]){this.console.note(`This checkpoint needs an index.html file to run.`);return}this.runner.start({mode:`run`,files:e,assetBase:this.base})}reset(){window.confirm(`Replace your edits to ${this.current} with the original checkpoint files?`)&&(this.store&&this.store.removeItem(`misa-js:ide:${this.current}`),this.load(this.current))}newFile(){let e=(window.prompt(`New file name, for example board.js`)||``).trim();if(e){if(!ie.test(e)){this.status.textContent=`Use letters, numbers, dashes, or underscores, ending in .js, .css, or .html.`;return}if(this.files.some(t=>t.name===e)){this.status.textContent=`${e} already exists.`,this.show(e);return}this.addFile(e,``),this.show(e),this.save(),this.status.textContent=`Created ${e}. Import it with "./${e}" from a module.`}}download(){let e=this.files.find(e=>e.name===this.active);if(!e)return;let t=e.name.endsWith(`.html`)?`text/html`:e.name.endsWith(`.css`)?`text/css`:`text/javascript`,n=URL.createObjectURL(new Blob([e.editor.getValue()],{type:t})),r=B(`a`);r.href=n,r.download=e.name,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}};customElements.get(`js-ide`)||customElements.define(`js-ide`,ae);