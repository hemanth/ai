(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function r(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=r(a);fetch(a.href,s)}})();const Am="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-genai/+esm",Om="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-genai@latest/wasm",Rm=["/ai/llm-inference/gemma3-270m-it-q8-web.task","https://h3manth.com/ai/llm-inference/gemma3-270m-it-q8-web.task"],Bm="https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it-web.task",vi=`You are Nadha, an intelligent and concise on-device voice assistant.
Respond in 1 to 3 natural spoken sentences.
Use plain prose only: no markdown, no bullet points, no asterisks, no emojis.
Answer directly without filler phrases like "Sure!" or "Here is".
If you are unsure, say so briefly.`;async function Mm(){try{if(typeof LanguageModel<"u"&&typeof LanguageModel.availability=="function"){const e=await LanguageModel.availability({expectedInputs:[{type:"text",languages:["en"]}],expectedOutputs:[{type:"text",languages:["en"]}]});if(e==="available"||e==="readily")return"global"}if(window.ai?.languageModel){const e=typeof window.ai.languageModel.capabilities=="function"?await window.ai.languageModel.capabilities():{available:"readily"};if(e.available&&e.available!=="no"&&e.available!=="after-download")return"window.ai"}}catch{}return null}function Nr(e){return e?e.replace(/<\|thought>[\s\S]*?<thought\|>/g,"").replace(/<\|thought>[\s\S]*$/g,"").replace(/<turn\|>/g,"").replace(/<end_of_turn>/g,"").replace(/<start_of_turn>\s*model\s*/g,"").replace(/<\|turn>\s*model\s*/g,"").replace(/[*_`#]/g,"").trim():""}function Nm(e,t){const r=e.slice(-4);let i="";for(let s=0;s<r.length;s++){const o=r[s];if(o.role==="user"){const u=s===0?`${vi}

`:"";i+=`<start_of_turn>user
${u}${o.text}<end_of_turn>
`}else i+=`<start_of_turn>model
${o.text}<end_of_turn>
`}const a=r.length===0?`${vi}

`:"";return i+=`<start_of_turn>user
${a}${t}<end_of_turn>
<start_of_turn>model
`,i}function Dm(e,t){const r=e.slice(-4);let i=`<|turn>system
${vi}<turn|>
`;for(const a of r){const s=a.role==="user"?"user":"model";i+=`<|turn>${s}
${a.text}<turn|>
`}return i+=`<|turn>user
${t}<turn|>
<|turn>model
<|thought>
<thought|>`,i}function Pm(){let e=null,t="",r=null,i=null,a=null,s=[],o=0;async function u(){if(r){try{r.destroy?.()}catch{}r=null}if(i){try{i.close?.()}catch{}i=null}e=null,t=""}async function d(y,_){_?.({progress:40,label:"Starting Gemini Nano..."});let w=null;return y==="global"?w=await LanguageModel.create({systemPrompt:vi,expectedInputs:[{type:"text",languages:["en"]}],expectedOutputs:[{type:"text",languages:["en"]}]}):w=await window.ai.languageModel.create({systemPrompt:vi}),r=w,e="chrome-ai",t="Gemini Nano",_?.({progress:100,label:"Gemini Nano ready (0 MB)"}),{backend:e,label:t}}async function p(){const y=await import(Am),{FilesetResolver:_,LlmInference:w}=y;return a||(a=await _.forGenAiTasks(Om)),{fileset:a,LlmInference:w}}async function f(y,_,w){const x=y==="gemma4-e2b",v=x?"Gemma 4 E2B":"Gemma 3 270M",$=x?"1.9 GB":"276 MB";_?.({progress:12,label:`Loading ${v} (${$} WebGPU)...`});const{fileset:k,LlmInference:T}=await p();if(w!==o)return null;const S=x?[Bm]:Rm;let z=null;for(const E of S)try{_?.({progress:25,label:`Fetching ${v} (${$})...`});const A=await T.createFromOptions(k,{baseOptions:{modelAssetPath:E},maxTokens:x?2048:1024,temperature:.7,topK:40});if(w!==o){try{A.close?.()}catch{}return null}return i=A,e=y,t=v,_?.({progress:100,label:`${v} ready`}),{backend:e,label:t}}catch(A){z=A}throw z||new Error(`Could not load ${v}`)}async function h(y="auto",_){const w=++o;if(await u(),s=[],y==="auto"||y==="chrome-ai"){const x=await Mm();if(w!==o)return null;if(x)try{return await d(x,_)}catch(v){if(y==="chrome-ai")throw v;console.warn("[Nadha LLM] Gemini Nano init failed, falling back to Gemma 3 270M:",v)}else if(y==="chrome-ai")throw new Error("Chrome Built-in Gemini Nano is not available on this device.");return await f("gemma3-270m",_,w)}return y==="gemma4-e2b"?await f("gemma4-e2b",_,w):await f("gemma3-270m",_,w)}async function g(y,_){const w=(y||"").trim();if(!w)return"";if(!e)throw new Error("LLM is still loading.");let x="";if(e==="chrome-ai"&&r)if(typeof r.promptStreaming=="function"){const $=r.promptStreaming(w);let k="";for await(const T of $){k&&T.startsWith(k)?k=T:k+=T;const S=Nr(k);S&&_?.(S)}x=k}else x=await r.prompt(w);else if(i){const $=e==="gemma4-e2b"?Dm(s,w):Nm(s,w);let k="";await new Promise((T,S)=>{try{i.generateResponse($,(z,E)=>{if(typeof z=="string"){k+=z;const A=Nr(k);A&&_?.(A)}E&&T()})}catch(z){S(z)}}),x=k}const v=Nr(x);return v&&(s.push({role:"user",text:w}),s.push({role:"model",text:v}),s.length>8&&(s=s.slice(-8))),v}return{load:h,switchModel:h,generate:g,getBackend:()=>e,getLabel:()=>t,isReady:()=>!!e,resetHistory:()=>{s=[]},dispose:u}}/*!
 * ONNX Runtime Web v1.23.2
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Ja=Object.defineProperty,Um=Object.getOwnPropertyDescriptor,Lm=Object.getOwnPropertyNames,Wm=Object.prototype.hasOwnProperty,qm=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),L=(e,t)=>()=>(e&&(t=e(e=0)),t),Yt=(e,t)=>{for(var r in t)Ja(e,r,{get:t[r],enumerable:!0})},jm=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Lm(t))!Wm.call(e,a)&&a!==r&&Ja(e,a,{get:()=>t[a],enumerable:!(i=Um(t,a))||i.enumerable});return e},xi=e=>jm(Ja({},"__esModule",{value:!0}),e),ai,_t,Mt,Ls,vd,xd=L(()=>{ai=new Map,_t=[],Mt=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=ai.get(e);if(i===void 0)ai.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let a=_t.indexOf(e);a!==-1&&_t.splice(a,1);for(let s=0;s<_t.length;s++)if(ai.get(_t[s]).priority<=r){_t.splice(s,0,e);return}_t.push(e)}return}throw new TypeError("not a valid backend")},Ls=async e=>{let t=ai.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},vd=async e=>{let t=e.executionProviders||[],r=t.map(d=>typeof d=="string"?d:d.name),i=r.length===0?_t:r,a,s=[],o=new Set;for(let d of i){let p=await Ls(d);typeof p=="string"?s.push({name:d,err:p}):(a||(a=p),a===p&&o.add(d))}if(!a)throw new Error(`no available backend found. ERR: ${s.map(d=>`[${d.name}] ${d.err}`).join(", ")}`);for(let{name:d,err:p}of s)r.includes(d)&&console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${p}`);let u=t.filter(d=>o.has(typeof d=="string"?d:d.name));return[a,new Proxy(e,{get:(d,p)=>p==="executionProviders"?u:Reflect.get(d,p)})]}}),Vm=L(()=>{xd()}),Td,Gm=L(()=>{Td="1.23.2"}),Dr,ze,Cd=L(()=>{Gm(),Dr="warning",ze={wasm:{},webgl:{},webgpu:{},versions:{common:Td},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Dr=e}},get logLevel(){return Dr}},Object.defineProperty(ze,"logLevel",{enumerable:!0})}),we,Hm=L(()=>{Cd(),we=ze}),kd,Sd,Fm=L(()=>{kd=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[3]):(a=e.dims[3],s=e.dims[2]);let o=t?.format!==void 0?t.format:"RGB",u=t?.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],0],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let f=s*a,h=0,g=f,y=f*2,_=-1;o==="RGBA"?(h=0,g=f,y=f*2,_=f*3):o==="RGB"?(h=0,g=f,y=f*2):o==="RBG"&&(h=0,y=f,g=f*2);for(let w=0;w<s;w++)for(let x=0;x<a;x++){let v=(e.data[h++]-p[0])*d[0],$=(e.data[g++]-p[1])*d[1],k=(e.data[y++]-p[2])*d[2],T=_===-1?255:(e.data[_++]-p[3])*d[3];i.fillStyle="rgba("+v+","+$+","+k+","+T+")",i.fillRect(x,w,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Sd=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let a,s,o;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[1],o=e.dims[3]):(a=e.dims[3],s=e.dims[2],o=e.dims[1]);let u=t!==void 0&&t.format!==void 0?t.format:"RGB",d=t?.norm,p,f;d===void 0||d.mean===void 0?p=[255,255,255,255]:typeof d.mean=="number"?p=[d.mean,d.mean,d.mean,d.mean]:(p=[d.mean[0],d.mean[1],d.mean[2],255],d.mean[3]!==void 0&&(p[3]=d.mean[3])),d===void 0||d.bias===void 0?f=[0,0,0,0]:typeof d.bias=="number"?f=[d.bias,d.bias,d.bias,d.bias]:(f=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(f[3]=d.bias[3]));let h=s*a;if(t!==void 0&&(t.format!==void 0&&o===4&&t.format!=="RGBA"||o===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,y=0,_=1,w=2,x=3,v=0,$=h,k=h*2,T=-1;u==="RGBA"?(v=0,$=h,k=h*2,T=h*3):u==="RGB"?(v=0,$=h,k=h*2):u==="RBG"&&(v=0,k=h,$=h*2),i=r.createImageData(a,s);for(let S=0;S<s*a;y+=g,_+=g,w+=g,x+=g,S++)i.data[y]=(e.data[v++]-f[0])*p[0],i.data[_]=(e.data[$++]-f[1])*p[1],i.data[w]=(e.data[k++]-f[2])*p[2],i.data[x]=T===-1?255:(e.data[T++]-f[3])*p[3]}else throw new Error("Can not access image data");return i}}),Ui,Id,Ed,zd,Ad,Od,Km=L(()=>{en(),Ui=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,a=t.norm??{mean:255,bias:0},s,o;typeof a.mean=="number"?s=[a.mean,a.mean,a.mean,a.mean]:s=[a.mean[0],a.mean[1],a.mean[2],a.mean[3]??255],typeof a.bias=="number"?o=[a.bias,a.bias,a.bias,a.bias]:o=[a.bias[0],a.bias[1],a.bias[2],a.bias[3]??0];let u=t.format!==void 0?t.format:"RGBA",d=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",p=r*i,f=d==="RGBA"?new Float32Array(p*4):new Float32Array(p*3),h=4,g=0,y=1,_=2,w=3,x=0,v=p,$=p*2,k=-1;u==="RGB"&&(h=3,g=0,y=1,_=2,w=-1),d==="RGBA"?k=p*3:d==="RBG"?(x=0,$=p,v=p*2):d==="BGR"&&($=0,v=p,x=p*2);for(let T=0;T<p;T++,g+=h,_+=h,y+=h,w+=h)f[x++]=(e[g]+o[0])/s[0],f[v++]=(e[y]+o[1])/s[1],f[$++]=(e[_]+o[2])/s[2],k!==-1&&w!==-1&&(f[k++]=(e[w]+o[3])/s[3]);return d==="RGBA"?new Ue("float32",f,[1,4,r,i]):new Ue("float32",f,[1,3,r,i])},Id=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,a=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",o,u=t??{},d=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},p=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=d();f.width=e.width,f.height=e.height;let h=p(f);if(h!=null){let g=e.height,y=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,y=t.resizedWidth),t!==void 0){if(u=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");u.tensorFormat="RGBA",u.height=g,u.width=y}else u.tensorFormat="RGBA",u.height=g,u.width=y;h.drawImage(e,0,0),o=h.getImageData(0,0,y,g).data}else throw new Error("Can not access image data")}else if(i){let f,h;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,h=t.resizedWidth):(f=e.height,h=e.width),t!==void 0&&(u=t),u.format="RGBA",u.height=f,u.width=h,t!==void 0){let g=d();g.width=h,g.height=f;let y=p(g);if(y!=null)y.putImageData(e,0,0),o=y.getImageData(0,0,h,f).data;else throw new Error("Can not access image data")}else o=e.data}else if(a){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=d();f.width=e.width,f.height=e.height;let h=p(f);if(h!=null){let g=e.height,y=e.width;return h.drawImage(e,0,0,y,g),o=h.getImageData(0,0,y,g).data,u.height=g,u.width=y,Ui(o,u)}else throw new Error("Can not access image data")}else{if(s)return new Promise((f,h)=>{let g=d(),y=p(g);if(!e||!y)return h();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{g.width=_.width,g.height=_.height,y.drawImage(_,0,0,g.width,g.height);let w=y.getImageData(0,0,g.width,g.height);u.height=g.height,u.width=g.width,f(Ui(w.data,u))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(o!==void 0)return Ui(o,u);throw new Error("Input data provided is not supported - aborted tensor creation")},Ed=(e,t)=>{let{width:r,height:i,download:a,dispose:s}=t,o=[1,i,r,4];return new Ue({location:"texture",type:"float32",texture:e,dims:o,download:a,dispose:s})},zd=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new Ue({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:a,dispose:s})},Ad=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new Ue({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:a,dispose:s})},Od=(e,t,r)=>new Ue({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Ot,gi,Pr,Rd,Zm=L(()=>{Ot=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),gi=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Pr=!1,Rd=()=>{if(!Pr){Pr=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(Ot.set("int64",BigInt64Array),gi.set(BigInt64Array,"int64")),t&&(Ot.set("uint64",BigUint64Array),gi.set(BigUint64Array,"uint64")),i?(Ot.set("float16",r),gi.set(r,"float16")):Ot.set("float16",Uint16Array)}}}),Bd,Md,Ym=L(()=>{en(),Bd=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},Md=(e,t)=>{switch(e.location){case"cpu":return new Ue(e.type,e.data,t);case"cpu-pinned":return new Ue({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Ue({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Ue({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Ue({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Ue,en=L(()=>{Fm(),Km(),Zm(),Ym(),Ue=class{constructor(e,t,r){Rd();let i,a;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,a=e.dims,e.location){case"cpu-pinned":{let o=Ot.get(i);if(!o)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof o))throw new TypeError(`buffer should be of type ${o.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let o,u;if(typeof e=="string")if(i=e,u=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");o=t}else{let d=Ot.get(e);if(d===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&d===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);e==="uint64"||e==="int64"?o=d.from(t,BigInt):o=d.from(t)}else if(t instanceof d)o=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")o=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&d!==Uint16Array)o=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${d}`)}else if(u=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let d=typeof e[0];if(d==="string")i="string",o=e;else if(d==="boolean")i="bool",o=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${d}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",o=Uint8Array.from(e);else{let d=gi.get(e.constructor);if(d===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=d,o=e}if(u===void 0)u=[o.length];else if(!Array.isArray(u))throw new TypeError("A tensor's dims must be a number array");a=u,this.cpuData=o,this.dataLocation="cpu"}let s=Bd(a);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=a,this.size=s}static async fromImage(e,t){return Id(e,t)}static fromTexture(e,t){return Ed(e,t)}static fromGpuBuffer(e,t){return zd(e,t)}static fromMLTensor(e,t){return Ad(e,t)}static fromPinnedBuffer(e,t,r){return Od(e,t,r)}toDataURL(e){return kd(this,e)}toImageData(e){return Sd(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Md(this,e)}}}),Qe,Nd=L(()=>{en(),Qe=Ue}),Ti,Ur,Je,je,$t,vt,Dd=L(()=>{Cd(),Ti=(e,t)=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ur=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let a=0;a<r.length;a++){if(i&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Ti("CPU",s);return}r[a].includes("TRACE_FUNC")&&(i=!0)}},Je=e=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||Ur("BEGIN",e)},je=e=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||Ur("END",e)},$t=e=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||console.time(`ORT::${e}`)},vt=e=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||console.timeEnd(`ORT::${e}`)}}),Pd,Xm=L(()=>{xd(),Nd(),Dd(),Pd=class Ud{constructor(t){this.handler=t}async run(t,r,i){Je(),$t("InferenceSession.run");let a={},s={};if(typeof t!="object"||t===null||t instanceof Qe||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let o=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Qe)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");o=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);a[p]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,f=Object.getOwnPropertyNames(r);for(let h of this.outputNames)if(f.indexOf(h)!==-1){let g=r[h];(g===null||g instanceof Qe)&&(p=!0,o=!1,a[h]=g)}if(p){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(o)for(let p of this.outputNames)a[p]=null;let u=await this.handler.run(t,a,s),d={};for(let p in u)if(Object.hasOwnProperty.call(u,p)){let f=u[p];f instanceof Qe?d[p]=f:d[p]=new Qe(f.type,f.data,f.dims)}return vt("InferenceSession.run"),je(),d}async release(){return this.handler.dispose()}static async create(t,r,i,a){Je(),$t("InferenceSession.create");let s,o={};if(typeof t=="string"){if(s=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,h=0,g=t.byteLength;if(typeof r=="object"&&r!==null)o=r;else if(typeof r=="number"){if(h=r,!Number.isSafeInteger(h))throw new RangeError("'byteOffset' must be an integer.");if(h<0||h>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-h,typeof i=="number"){if(g=i,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||h+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-h}].`);if(typeof a=="object"&&a!==null)o=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(f,h,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[u,d]=await vd(o),p=await u.createInferenceSessionHandler(s,d);return vt("InferenceSession.create"),je(),new Ud(p)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),lr,Qm=L(()=>{Xm(),lr=Pd}),Jm=L(()=>{}),eg=L(()=>{}),tg=L(()=>{}),ig=L(()=>{}),Ld={};Yt(Ld,{InferenceSession:()=>lr,TRACE:()=>Ti,TRACE_EVENT_BEGIN:()=>$t,TRACE_EVENT_END:()=>vt,TRACE_FUNC_BEGIN:()=>Je,TRACE_FUNC_END:()=>je,Tensor:()=>Qe,env:()=>we,registerBackend:()=>Mt});var Ve=L(()=>{Vm(),Hm(),Qm(),Nd(),Jm(),eg(),Dd(),tg(),ig()}),tn=L(()=>{}),Wd={};Yt(Wd,{default:()=>qd});var Lr,Wr,qd,rg=L(()=>{Kf(),Ut(),rn(),Lr="ort-wasm-proxy-worker",Wr=globalThis.self?.name===Lr,Wr&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":an(r.wasm).then(()=>{$n(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:a}=r;vn(a,i).then(()=>{postMessage({type:t})},s=>{postMessage({type:t,err:s})});break}case"copy-from":{let{buffer:i}=r,a=sr(i);postMessage({type:t,out:a});break}case"create":{let{model:i,options:a}=r;xn(i,a).then(s=>{postMessage({type:t,out:s})},s=>{postMessage({type:t,err:s})});break}case"release":Tn(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=r;Cn(i,a,s,o,new Array(o.length).fill(null),u).then(d=>{d.some(p=>p[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:d},Sn([...s,...d]))},d=>{postMessage({type:t,err:d})});break}case"end-profiling":kn(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),qd=Wr?null:e=>new Worker(e??Pe,{type:"module",name:Lr})}),jd={};Yt(jd,{default:()=>Vd});var qr,Vd,Ws,ag=L(()=>{qr=async function(e={}){var t,r,i=e,a=new Promise((n,l)=>{t=n,r=l}),s=typeof window=="object",o=typeof WorkerGlobalScope<"u",u=o&&self.name?.startsWith("em-pthread");i.mountExternalData=(n,l)=>{n.startsWith("./")&&(n=n.substring(2)),(i.Fb||(i.Fb=new Map)).set(n,l)},i.unmountExternalData=()=>{delete i.Fb};var d=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,qc:!0}).buffer.constructor;let p=n=>async(...l)=>{try{if(i.Gb)throw Error("Session already started");let c=i.Gb={ec:l[0],errors:[]},m=await n(...l);if(i.Gb!==c)throw Error("Session mismatch");i.Kb?.flush();let b=c.errors;if(0<b.length){let C=await Promise.all(b);if(C=C.filter(I=>I),0<C.length)throw Error(C.join(`
`))}return m}finally{i.Gb=null}};i.jsepInit=(n,l)=>{if(n==="webgpu"){[i.Kb,i.Vb,i.Zb,i.Lb,i.Yb,i.Ab,i.$b,i.bc,i.Wb,i.Xb,i.ac]=l;let c=i.Kb;i.jsepRegisterBuffer=(m,b,C,I)=>c.registerBuffer(m,b,C,I),i.jsepGetBuffer=m=>c.getBuffer(m),i.jsepCreateDownloader=(m,b,C)=>c.createDownloader(m,b,C),i.jsepOnCreateSession=m=>{c.onCreateSession(m)},i.jsepOnReleaseSession=m=>{c.onReleaseSession(m)},i.jsepOnRunStart=m=>c.onRunStart(m),i.cc=(m,b)=>{c.upload(m,b)}}else if(n==="webnn"){let c=l[0];[i.oc,i.Ob,i.webnnEnsureTensor,i.Pb,i.webnnDownloadTensor,i.nc,i.webnnEnableTraceEvent]=l.slice(1),i.webnnReleaseTensorId=i.Ob,i.webnnUploadTensor=i.Pb,i.webnnRegisterMLContext=i.nc,i.webnnOnRunStart=m=>c.onRunStart(m),i.webnnOnRunEnd=c.onRunEnd.bind(c),i.webnnOnReleaseSession=m=>{c.onReleaseSession(m)},i.webnnCreateMLTensorDownloader=(m,b)=>c.createMLTensorDownloader(m,b),i.webnnRegisterMLTensor=(m,b,C,I)=>c.registerMLTensor(m,b,C,I),i.webnnCreateMLContext=m=>c.createMLContext(m),i.webnnRegisterMLConstant=(m,b,C,I,R,D)=>c.registerMLConstant(m,b,C,I,R,i.Fb,D),i.webnnRegisterGraphInput=c.registerGraphInput.bind(c),i.webnnIsGraphInput=c.isGraphInput.bind(c),i.webnnRegisterGraphOutput=c.registerGraphOutput.bind(c),i.webnnIsGraphOutput=c.isGraphOutput.bind(c),i.webnnCreateTemporaryTensor=c.createTemporaryTensor.bind(c),i.webnnIsGraphInputOutputTypeSupported=c.isGraphInputOutputTypeSupported.bind(c)}};let f=()=>{let n=(l,c,m)=>(...b)=>{let C=it,I=c?.();b=l(...b);let R=c?.();return I!==R&&(l=R,m(I),c=m=null),it!=C?new Promise((D,W)=>{Cr={resolve:D,reject:W}}):b};(()=>{for(let l of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])i[l]=n(i[l],()=>i[l],c=>i[l]=c)})(),p!==void 0&&(i._OrtRun=p(i._OrtRun),i._OrtRunWithBinding=p(i._OrtRunWithBinding)),f=void 0};i.asyncInit=()=>{f?.()};var h,g,y=(n,l)=>{throw l},_=import.meta.url,w="";if(s||o){try{w=new URL(".",_).href}catch{}o&&(g=n=>{var l=new XMLHttpRequest;return l.open("GET",n,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),h=async n=>{if(_e(n))return new Promise((c,m)=>{var b=new XMLHttpRequest;b.open("GET",n,!0),b.responseType="arraybuffer",b.onload=()=>{b.status==200||b.status==0&&b.response?c(b.response):m(b.status)},b.onerror=m,b.send(null)});var l=await fetch(n,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw Error(l.status+" : "+l.url)}}var x,v,$,k,T,S,z,E,A,P,j,G,Q,ae,V,oe=console.log.bind(console),ee=console.error.bind(console),F=oe,ne=ee,H=!1,_e=n=>n.startsWith("file://");function U(){return v.buffer!=T.buffer&&ke(),T}function q(){return v.buffer!=T.buffer&&ke(),S}function re(){return v.buffer!=T.buffer&&ke(),z}function ce(){return v.buffer!=T.buffer&&ke(),E}function N(){return v.buffer!=T.buffer&&ke(),A}function de(){return v.buffer!=T.buffer&&ke(),P}function et(){return v.buffer!=T.buffer&&ke(),j}function $e(){return v.buffer!=T.buffer&&ke(),ae}if(u){let n=function(l){try{var c=l.data,m=c.Db;if(m==="load"){let b=[];self.onmessage=C=>b.push(C),self.startWorker=()=>{postMessage({Db:"loaded"});for(let C of b)n(C);self.onmessage=n};for(let C of c.Sb)i[C]&&!i[C].proxy||(i[C]=(...I)=>{postMessage({Db:"callHandler",Rb:C,args:I})},C=="print"&&(F=i[C]),C=="printErr"&&(ne=i[C]));v=c.kc,ke(),V(c.lc)}else if(m==="run"){ph(c.Bb),Ar(c.Bb,0,0,1,0,0),Nn(),xr(c.Bb),ve||(Is(),ve=!0);try{ch(c.hc,c.Jb)}catch(b){if(b!="unwind")throw b}}else c.target!=="setimmediate"&&(m==="checkMailbox"?ve&&Ei():m&&(ne(`worker: received unknown command ${m}`),ne(c)))}catch(b){throw Es(),b}};var ve=!1;self.onunhandledrejection=l=>{throw l.reason||l},self.onmessage=n}function ke(){var n=v.buffer;i.HEAP8=T=new Int8Array(n),z=new Int16Array(n),i.HEAPU8=S=new Uint8Array(n),E=new Uint16Array(n),i.HEAP32=A=new Int32Array(n),i.HEAPU32=P=new Uint32Array(n),j=new Float32Array(n),ae=new Float64Array(n),G=new BigInt64Array(n),Q=new BigUint64Array(n)}function Ii(){u?startWorker(i):B.Da()}var Xt,Qt=0,Jt=null;function En(){if(--Qt==0&&Jt){var n=Jt;Jt=null,n()}}function ft(n){throw ne(n="Aborted("+n+")"),H=!0,n=new WebAssembly.RuntimeError(n+". Build with -sASSERTIONS for more info."),r(n),n}function zn(){return{a:{L:Em,Aa:Im,b:hh,$:Ln,A:jn,pa:Vn,X:Gn,Z:Hn,qa:Fn,na:Kn,ga:Zn,ma:Yn,J:Xn,Y:Qn,V:Jn,oa:es,W:ts,va:mh,E:gh,Q:yh,O:bh,D:$h,v:vh,s:xh,P:Th,z:Ah,R:Oh,ja:Rh,T:Bh,aa:Mh,M:Nh,F:Dh,ia:xr,sa:Ph,r:Uh,Ca:Lh,w:jh,o:Vh,m:Hh,c:br,Ba:Fh,n:Kh,j:Xh,u:Qh,p:Jh,f:em,t:tm,l:im,e:rm,k:am,h:nm,g:sm,d:om,da:um,ea:lm,fa:dm,ba:hs,ca:ms,N:gs,xa:cm,ua:hm,i:mm,C:gm,G:ym,ta:fm,x:_m,ra:bm,U:wm,q:pm,y:$m,K:vm,S:xm,za:Tm,ya:Cm,ka:ws,la:$s,_:mr,B:vs,I:xs,ha:Ts,H:Cs,a:v,wa:hr}}}class cr{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var An=n=>{n.terminate(),n.onmessage=()=>{}},fr=[],On=n=>{mt.length==0&&(Pn(),Dn(mt[0]));var l=mt.pop();if(!l)return 6;ei.push(l),Ct[n.Bb]=l,l.Bb=n.Bb;var c={Db:"run",hc:n.fc,Jb:n.Jb,Bb:n.Bb};return l.postMessage(c,n.Nb),0},ht=0,xe=(n,l,...c)=>{for(var m=2*c.length,b=Br(),C=Rr(8*m),I=C>>>3,R=0;R<c.length;R++){var D=c[R];typeof D=="bigint"?(G[I+2*R]=1n,G[I+2*R+1]=D):(G[I+2*R]=0n,$e()[I+2*R+1>>>0]=D)}return n=zs(n,0,m,C,l),Pi(b),n};function hr(n){if(u)return xe(0,1,n);if(k=n,!(0<ht)){for(var l of ei)An(l);for(l of mt)An(l);mt=[],ei=[],Ct={},H=!0}y(0,new cr(n))}function Rn(n){if(u)return xe(1,0,n);mr(n)}var mr=n=>{if(k=n,u)throw Rn(n),"unwind";hr(n)},mt=[],ei=[],Bn=[],Ct={},Mn=n=>{var l=n.Bb;delete Ct[l],mt.push(n),ei.splice(ei.indexOf(n),1),n.Bb=0,As(l)};function Nn(){Bn.forEach(n=>n())}var Dn=n=>new Promise(l=>{n.onmessage=b=>{var C=(b=b.data).Db;if(b.Hb&&b.Hb!=zr()){var I=Ct[b.Hb];I?I.postMessage(b,b.Nb):ne(`Internal error! Worker sent a message "${C}" to target pthread ${b.Hb}, but that thread no longer exists!`)}else C==="checkMailbox"?Ei():C==="spawnThread"?On(b):C==="cleanupThread"?Mn(Ct[b.ic]):C==="loaded"?(n.loaded=!0,l(n)):b.target==="setimmediate"?n.postMessage(b):C==="callHandler"?i[b.Rb](...b.args):C&&ne(`worker sent an unknown command ${C}`)},n.onerror=b=>{throw ne(`worker sent an error! ${b.filename}:${b.lineno}: ${b.message}`),b};var c,m=[];for(c of[])i.propertyIsEnumerable(c)&&m.push(c);n.postMessage({Db:"load",Sb:m,kc:v,lc:$})});function Pn(){var n=new Worker((()=>{let l=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new l("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});mt.push(n)}var ph=n=>{ke();var l=de()[n+52>>>2>>>0];n=de()[n+56>>>2>>>0],Bs(l,l-n),Pi(l)},ch=(n,l)=>{ht=0,n=Ms(n,l),0<ht?k=n:Or(n)};class fh{constructor(l){this.Ib=l-24}}function hh(n,l,c){var m=new fh(n>>>=0);throw l>>>=0,c>>>=0,de()[m.Ib+16>>>2>>>0]=0,de()[m.Ib+4>>>2>>>0]=l,de()[m.Ib+8>>>2>>>0]=c,n}function Un(n,l,c,m){return u?xe(2,1,n,l,c,m):Ln(n,l,c,m)}function Ln(n,l,c,m){if(n>>>=0,c>>>=0,m>>>=0,d===void 0)return 6;var b=[];return u&&b.length===0?Un(n,l>>>=0,c,m):(n={fc:c,Bb:n,Jb:m,Nb:b},u?(n.Db="spawnThread",postMessage(n,b),0):On(n))}var Wn=typeof TextDecoder<"u"?new TextDecoder:void 0,qn=(n,l=0,c=NaN)=>{var m=(l>>>=0)+c;for(c=l;n[c]&&!(c>=m);)++c;if(16<c-l&&n.buffer&&Wn)return Wn.decode(n.buffer instanceof ArrayBuffer?n.subarray(l,c):n.slice(l,c));for(m="";l<c;){var b=n[l++];if(128&b){var C=63&n[l++];if((224&b)==192)m+=String.fromCharCode((31&b)<<6|C);else{var I=63&n[l++];65536>(b=(240&b)==224?(15&b)<<12|C<<6|I:(7&b)<<18|C<<12|I<<6|63&n[l++])?m+=String.fromCharCode(b):(b-=65536,m+=String.fromCharCode(55296|b>>10,56320|1023&b))}}else m+=String.fromCharCode(b)}return m},Se=(n,l)=>(n>>>=0)?qn(q(),n,l):"";function jn(n,l,c){return u?xe(3,1,n,l,c):0}function Vn(n,l){if(u)return xe(4,1,n,l)}function Gn(n,l){if(u)return xe(5,1,n,l)}function Hn(n,l,c){if(u)return xe(6,1,n,l,c)}function Fn(n,l,c){return u?xe(7,1,n,l,c):0}function Kn(n,l){if(u)return xe(8,1,n,l)}function Zn(n,l,c){if(u)return xe(9,1,n,l,c)}function Yn(n,l,c,m){if(u)return xe(10,1,n,l,c,m)}function Xn(n,l,c,m){if(u)return xe(11,1,n,l,c,m)}function Qn(n,l,c,m){if(u)return xe(12,1,n,l,c,m)}function Jn(n){if(u)return xe(13,1,n)}function es(n,l){if(u)return xe(14,1,n,l)}function ts(n,l,c){if(u)return xe(15,1,n,l,c)}var is,mh=()=>ft(""),tt=n=>{for(var l="";q()[n>>>0];)l+=is[q()[n++>>>0]];return l},gr={},yr={},Wt=i.BindingError=class extends Error{constructor(n){super(n),this.name="BindingError"}};function st(n,l,c={}){return function(m,b,C={}){var I=b.name;if(!m)throw new Wt(`type "${I}" must have a positive integer typeid pointer`);if(yr.hasOwnProperty(m)){if(C.Tb)return;throw new Wt(`Cannot register type '${I}' twice`)}yr[m]=b,gr.hasOwnProperty(m)&&(b=gr[m],delete gr[m],b.forEach(R=>R()))}(n,l,c)}var rs=(n,l,c)=>{switch(l){case 1:return c?m=>U()[m>>>0]:m=>q()[m>>>0];case 2:return c?m=>re()[m>>>1>>>0]:m=>ce()[m>>>1>>>0];case 4:return c?m=>N()[m>>>2>>>0]:m=>de()[m>>>2>>>0];case 8:return c?m=>G[m>>>3]:m=>Q[m>>>3];default:throw new TypeError(`invalid integer width (${l}): ${n}`)}};function gh(n,l,c){c>>>=0,st(n>>>=0,{name:l=tt(l>>>0),fromWireType:m=>m,toWireType:function(m,b){if(typeof b!="bigint"&&typeof b!="number")throw b=b===null?"null":(m=typeof b)=="object"||m==="array"||m==="function"?b.toString():""+b,new TypeError(`Cannot convert "${b}" to ${this.name}`);return typeof b=="number"&&(b=BigInt(b)),b},Cb:gt,readValueFromPointer:rs(l,c,l.indexOf("u")==-1),Eb:null})}var gt=8;function yh(n,l,c,m){st(n>>>=0,{name:l=tt(l>>>0),fromWireType:function(b){return!!b},toWireType:function(b,C){return C?c:m},Cb:gt,readValueFromPointer:function(b){return this.fromWireType(q()[b>>>0])},Eb:null})}var _r=[],ot=[];function br(n){9<(n>>>=0)&&--ot[n+1]==0&&(ot[n]=void 0,_r.push(n))}var Re=n=>{if(!n)throw new Wt(`Cannot use deleted val. handle = ${n}`);return ot[n]},We=n=>{switch(n){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let l=_r.pop()||ot.length;return ot[l]=n,ot[l+1]=1,l}};function wr(n){return this.fromWireType(de()[n>>>2>>>0])}var _h={name:"emscripten::val",fromWireType:n=>{var l=Re(n);return br(n),l},toWireType:(n,l)=>We(l),Cb:gt,readValueFromPointer:wr,Eb:null};function bh(n){return st(n>>>0,_h)}var wh=(n,l)=>{switch(l){case 4:return function(c){return this.fromWireType(et()[c>>>2>>>0])};case 8:return function(c){return this.fromWireType($e()[c>>>3>>>0])};default:throw new TypeError(`invalid float width (${l}): ${n}`)}};function $h(n,l,c){c>>>=0,st(n>>>=0,{name:l=tt(l>>>0),fromWireType:m=>m,toWireType:(m,b)=>b,Cb:gt,readValueFromPointer:wh(l,c),Eb:null})}function vh(n,l,c,m,b){if(n>>>=0,c>>>=0,l=tt(l>>>0),b===-1&&(b=4294967295),b=R=>R,m===0){var C=32-8*c;b=R=>R<<C>>>C}var I=l.includes("unsigned")?function(R,D){return D>>>0}:function(R,D){return D};st(n,{name:l,fromWireType:b,toWireType:I,Cb:gt,readValueFromPointer:rs(l,c,m!==0),Eb:null})}function xh(n,l,c){function m(C){var I=de()[C>>>2>>>0];return C=de()[C+4>>>2>>>0],new b(U().buffer,C,I)}var b=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][l];st(n>>>=0,{name:c=tt(c>>>0),fromWireType:m,Cb:gt,readValueFromPointer:m},{Tb:!0})}var kt=(n,l,c)=>{var m=q();if(l>>>=0,0<c){var b=l;c=l+c-1;for(var C=0;C<n.length;++C){var I=n.charCodeAt(C);if(55296<=I&&57343>=I&&(I=65536+((1023&I)<<10)|1023&n.charCodeAt(++C)),127>=I){if(l>=c)break;m[l++>>>0]=I}else{if(2047>=I){if(l+1>=c)break;m[l++>>>0]=192|I>>6}else{if(65535>=I){if(l+2>=c)break;m[l++>>>0]=224|I>>12}else{if(l+3>=c)break;m[l++>>>0]=240|I>>18,m[l++>>>0]=128|I>>12&63}m[l++>>>0]=128|I>>6&63}m[l++>>>0]=128|63&I}}m[l>>>0]=0,n=l-b}else n=0;return n},$r=n=>{for(var l=0,c=0;c<n.length;++c){var m=n.charCodeAt(c);127>=m?l++:2047>=m?l+=2:55296<=m&&57343>=m?(l+=4,++c):l+=3}return l};function Th(n,l){st(n>>>=0,{name:l=tt(l>>>0),fromWireType:function(c){for(var m,b=de()[c>>>2>>>0],C=c+4,I=C,R=0;R<=b;++R){var D=C+R;R!=b&&q()[D>>>0]!=0||(I=Se(I,D-I),m===void 0?m=I:(m+="\0",m+=I),I=D+1)}return ut(c),m},toWireType:function(c,m){m instanceof ArrayBuffer&&(m=new Uint8Array(m));var b=typeof m=="string";if(!(b||ArrayBuffer.isView(m)&&m.BYTES_PER_ELEMENT==1))throw new Wt("Cannot pass non-string to std::string");var C=b?$r(m):m.length,I=Di(4+C+1),R=I+4;return de()[I>>>2>>>0]=C,b?kt(m,R,C+1):q().set(m,R>>>0),c!==null&&c.push(ut,I),I},Cb:gt,readValueFromPointer:wr,Eb(c){ut(c)}})}var as=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Ch=(n,l)=>{for(var c=n>>1,m=c+l/2;!(c>=m)&&ce()[c>>>0];)++c;if(32<(c<<=1)-n&&as)return as.decode(q().slice(n,c));for(c="",m=0;!(m>=l/2);++m){var b=re()[n+2*m>>>1>>>0];if(b==0)break;c+=String.fromCharCode(b)}return c},kh=(n,l,c)=>{if(c??=2147483647,2>c)return 0;var m=l;c=(c-=2)<2*n.length?c/2:n.length;for(var b=0;b<c;++b){var C=n.charCodeAt(b);re()[l>>>1>>>0]=C,l+=2}return re()[l>>>1>>>0]=0,l-m},Sh=n=>2*n.length,Ih=(n,l)=>{for(var c=0,m="";!(c>=l/4);){var b=N()[n+4*c>>>2>>>0];if(b==0)break;++c,65536<=b?(b-=65536,m+=String.fromCharCode(55296|b>>10,56320|1023&b)):m+=String.fromCharCode(b)}return m},Eh=(n,l,c)=>{if(l>>>=0,c??=2147483647,4>c)return 0;var m=l;c=m+c-4;for(var b=0;b<n.length;++b){var C=n.charCodeAt(b);if(55296<=C&&57343>=C&&(C=65536+((1023&C)<<10)|1023&n.charCodeAt(++b)),N()[l>>>2>>>0]=C,(l+=4)+4>c)break}return N()[l>>>2>>>0]=0,l-m},zh=n=>{for(var l=0,c=0;c<n.length;++c){var m=n.charCodeAt(c);55296<=m&&57343>=m&&++c,l+=4}return l};function Ah(n,l,c){if(n>>>=0,l>>>=0,c=tt(c>>>=0),l===2)var m=Ch,b=kh,C=Sh,I=R=>ce()[R>>>1>>>0];else l===4&&(m=Ih,b=Eh,C=zh,I=R=>de()[R>>>2>>>0]);st(n,{name:c,fromWireType:R=>{for(var D,W=de()[R>>>2>>>0],K=R+4,te=0;te<=W;++te){var le=R+4+te*l;te!=W&&I(le)!=0||(K=m(K,le-K),D===void 0?D=K:(D+="\0",D+=K),K=le+l)}return ut(R),D},toWireType:(R,D)=>{if(typeof D!="string")throw new Wt(`Cannot pass non-string to C++ string type ${c}`);var W=C(D),K=Di(4+W+l);return de()[K>>>2>>>0]=W/l,b(D,K+4,W+l),R!==null&&R.push(ut,K),K},Cb:gt,readValueFromPointer:wr,Eb(R){ut(R)}})}function Oh(n,l){st(n>>>=0,{Ub:!0,name:l=tt(l>>>0),Cb:0,fromWireType:()=>{},toWireType:()=>{}})}function Rh(n){Ar(n>>>0,!o,1,!s,131072,!1),Nn()}var vr=n=>{if(!H)try{if(n(),!(0<ht))try{u?Or(k):mr(k)}catch(l){l instanceof cr||l=="unwind"||y(0,l)}}catch(l){l instanceof cr||l=="unwind"||y(0,l)}};function xr(n){n>>>=0,typeof Atomics.jc=="function"&&(Atomics.jc(N(),n>>>2,n).value.then(Ei),n+=128,Atomics.store(N(),n>>>2,1))}var Ei=()=>{var n=zr();n&&(xr(n),vr(Rs))};function Bh(n,l){(n>>>=0)==l>>>0?setTimeout(Ei):u?postMessage({Hb:n,Db:"checkMailbox"}):(n=Ct[n])&&n.postMessage({Db:"checkMailbox"})}var Tr=[];function Mh(n,l,c,m,b){for(l>>>=0,m/=2,Tr.length=m,c=b>>>0>>>3,b=0;b<m;b++)Tr[b]=G[c+2*b]?G[c+2*b+1]:$e()[c+2*b+1>>>0];return(l?Er[l]:Sm[n])(...Tr)}var Nh=()=>{ht=0};function Dh(n){n>>>=0,u?postMessage({Db:"cleanupThread",ic:n}):Mn(Ct[n])}function Ph(n){}var zi=(n,l)=>{var c=yr[n];if(c===void 0)throw n=Ss(n),c=tt(n),ut(n),new Wt(`${l} has unknown type ${c}`);return c},ns=(n,l,c)=>{var m=[];return n=n.toWireType(m,c),m.length&&(de()[l>>>2>>>0]=We(m)),n};function Uh(n,l,c){return l>>>=0,c>>>=0,n=Re(n>>>0),l=zi(l,"emval::as"),ns(l,c,n)}function Lh(n,l){return l>>>=0,n=Re(n>>>0),(l=zi(l,"emval::as")).toWireType(null,n)}var Ai=n=>{try{n()}catch(l){ft(l)}},yt=0,it=null,ss=0,Oi=[],os={},us={},Wh=0,Cr=null,qh=[];function ls(n){return function(l){if(!H){if(yt===0){var c=!1,m=!1;l((b=0)=>{if(!H&&(ss=b,c=!0,m)){yt=2,Ai(()=>Ps(it)),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.resume(),b=!1;try{var C=function(){var D=N()[it+8>>>2>>>0];return D=B[us[D]],--ht,D()}()}catch(D){C=D,b=!0}var I=!1;if(!it){var R=Cr;R&&(Cr=null,(b?R.reject:R.resolve)(C),I=!0)}if(b&&!I)throw C}}),m=!0,c||(yt=1,it=function(){var b=Di(65548),C=b+12;de()[b>>>2>>>0]=C,de()[b+4>>>2>>>0]=C+65536,C=Oi[0];var I=os[C];return I===void 0&&(I=Wh++,os[C]=I,us[I]=C),C=I,N()[b+8>>>2>>>0]=C,b}(),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.pause(),Ai(()=>Ns(it)))}else yt===2?(yt=0,Ai(Us),ut(it),it=null,qh.forEach(vr)):ft(`invalid state: ${yt}`);return ss}}(l=>{n().then(l)})}function jh(n){return n>>>=0,ls(async()=>{var l=await Re(n);return We(l)})}var Ri=[];function Vh(n,l,c,m){return c>>>=0,m>>>=0,(n=Ri[n>>>0])(null,l=Re(l>>>0),c,m)}var Gh={},Bi=n=>{var l=Gh[n];return l===void 0?tt(n):l};function Hh(n,l,c,m,b){return c>>>=0,m>>>=0,b>>>=0,(n=Ri[n>>>0])(l=Re(l>>>0),l[c=Bi(c)],m,b)}function Fh(n,l){return l>>>=0,(n=Re(n>>>0))==Re(l)}var ds=()=>typeof globalThis=="object"?globalThis:Function("return this")();function Kh(n){return(n>>>=0)==0?We(ds()):(n=Bi(n),We(ds()[n]))}var Zh=n=>{var l=Ri.length;return Ri.push(n),l},Yh=(n,l)=>{for(var c=Array(n),m=0;m<n;++m)c[m]=zi(de()[l+4*m>>>2>>>0],`parameter ${m}`);return c};function Xh(n,l,c){var m=(l=Yh(n,l>>>0)).shift();n--;var b=`return function (obj, func, destructorsRef, args) {
`,C=0,I=[];c===0&&I.push("obj");for(var R=["retType"],D=[m],W=0;W<n;++W)I.push(`arg${W}`),R.push(`argType${W}`),D.push(l[W]),b+=`  var arg${W} = argType${W}.readValueFromPointer(args${C?"+"+C:""});
`,C+=l[W].Cb;return b+=`  var rv = ${c===1?"new func":"func.call"}(${I.join(", ")});
`,m.Ub||(R.push("emval_returnValue"),D.push(ns),b+=`  return emval_returnValue(retType, destructorsRef, rv);
`),n=new Function(...R,b+`};
`)(...D),c=`methodCaller<(${l.map(K=>K.name).join(", ")}) => ${m.name}>`,Zh(Object.defineProperty(n,"name",{value:c}))}function Qh(n){return n=Bi(n>>>0),We(i[n])}function Jh(n,l){return l>>>=0,n=Re(n>>>0),l=Re(l),We(n[l])}function em(n){9<(n>>>=0)&&(ot[n+1]+=1)}function tm(){return We([])}function im(n){n=Re(n>>>0);for(var l=Array(n.length),c=0;c<n.length;c++)l[c]=n[c];return We(l)}function rm(n){return We(Bi(n>>>0))}function am(){return We({})}function nm(n){for(var l=Re(n>>>=0);l.length;){var c=l.pop();l.pop()(c)}br(n)}function sm(n,l,c){l>>>=0,c>>>=0,n=Re(n>>>0),l=Re(l),c=Re(c),n[l]=c}function om(n,l){return l>>>=0,n=(n=zi(n>>>0,"_emval_take_value")).readValueFromPointer(l),We(n)}function um(n,l){n=-9007199254740992>n||9007199254740992<n?NaN:Number(n),l>>>=0,n=new Date(1e3*n),N()[l>>>2>>>0]=n.getUTCSeconds(),N()[l+4>>>2>>>0]=n.getUTCMinutes(),N()[l+8>>>2>>>0]=n.getUTCHours(),N()[l+12>>>2>>>0]=n.getUTCDate(),N()[l+16>>>2>>>0]=n.getUTCMonth(),N()[l+20>>>2>>>0]=n.getUTCFullYear()-1900,N()[l+24>>>2>>>0]=n.getUTCDay(),n=(n.getTime()-Date.UTC(n.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,N()[l+28>>>2>>>0]=n}var ps=n=>n%4==0&&(n%100!=0||n%400==0),cs=[0,31,60,91,121,152,182,213,244,274,305,335],fs=[0,31,59,90,120,151,181,212,243,273,304,334];function lm(n,l){n=-9007199254740992>n||9007199254740992<n?NaN:Number(n),l>>>=0,n=new Date(1e3*n),N()[l>>>2>>>0]=n.getSeconds(),N()[l+4>>>2>>>0]=n.getMinutes(),N()[l+8>>>2>>>0]=n.getHours(),N()[l+12>>>2>>>0]=n.getDate(),N()[l+16>>>2>>>0]=n.getMonth(),N()[l+20>>>2>>>0]=n.getFullYear()-1900,N()[l+24>>>2>>>0]=n.getDay();var c=(ps(n.getFullYear())?cs:fs)[n.getMonth()]+n.getDate()-1|0;N()[l+28>>>2>>>0]=c,N()[l+36>>>2>>>0]=-60*n.getTimezoneOffset(),c=new Date(n.getFullYear(),6,1).getTimezoneOffset();var m=new Date(n.getFullYear(),0,1).getTimezoneOffset();n=0|(c!=m&&n.getTimezoneOffset()==Math.min(m,c)),N()[l+32>>>2>>>0]=n}function dm(n){n>>>=0;var l=new Date(N()[n+20>>>2>>>0]+1900,N()[n+16>>>2>>>0],N()[n+12>>>2>>>0],N()[n+8>>>2>>>0],N()[n+4>>>2>>>0],N()[n>>>2>>>0],0),c=N()[n+32>>>2>>>0],m=l.getTimezoneOffset(),b=new Date(l.getFullYear(),6,1).getTimezoneOffset(),C=new Date(l.getFullYear(),0,1).getTimezoneOffset(),I=Math.min(C,b);return 0>c?N()[n+32>>>2>>>0]=+(b!=C&&I==m):0<c!=(I==m)&&(b=Math.max(C,b),l.setTime(l.getTime()+6e4*((0<c?I:b)-m))),N()[n+24>>>2>>>0]=l.getDay(),c=(ps(l.getFullYear())?cs:fs)[l.getMonth()]+l.getDate()-1|0,N()[n+28>>>2>>>0]=c,N()[n>>>2>>>0]=l.getSeconds(),N()[n+4>>>2>>>0]=l.getMinutes(),N()[n+8>>>2>>>0]=l.getHours(),N()[n+12>>>2>>>0]=l.getDate(),N()[n+16>>>2>>>0]=l.getMonth(),N()[n+20>>>2>>>0]=l.getYear(),n=l.getTime(),BigInt(isNaN(n)?-1:n/1e3)}function hs(n,l,c,m,b,C,I){return u?xe(16,1,n,l,c,m,b,C,I):-52}function ms(n,l,c,m,b,C){if(u)return xe(17,1,n,l,c,m,b,C)}var ti={},pm=()=>performance.timeOrigin+performance.now();function gs(n,l){if(u)return xe(18,1,n,l);if(ti[n]&&(clearTimeout(ti[n].id),delete ti[n]),!l)return 0;var c=setTimeout(()=>{delete ti[n],vr(()=>Os(n,performance.timeOrigin+performance.now()))},l);return ti[n]={id:c,rc:l},0}function cm(n,l,c,m){n>>>=0,l>>>=0,c>>>=0,m>>>=0;var b=new Date().getFullYear(),C=new Date(b,0,1).getTimezoneOffset();b=new Date(b,6,1).getTimezoneOffset();var I=Math.max(C,b);de()[n>>>2>>>0]=60*I,N()[l>>>2>>>0]=+(C!=b),n=(l=R=>{var D=Math.abs(R);return`UTC${0<=R?"-":"+"}${String(Math.floor(D/60)).padStart(2,"0")}${String(D%60).padStart(2,"0")}`})(C),l=l(b),b<C?(kt(n,c,17),kt(l,m,17)):(kt(n,m,17),kt(l,c,17))}var fm=()=>Date.now();function hm(n,l,c){return 0<=n&&3>=n?(n===0?n=Date.now():n=performance.timeOrigin+performance.now(),G[c>>>0>>>3]=BigInt(Math.round(1e6*n)),0):28}var kr=[],ys=(n,l)=>{kr.length=0;for(var c;c=q()[n++>>>0];){var m=c!=105;l+=(m&=c!=112)&&l%8?4:0,kr.push(c==112?de()[l>>>2>>>0]:c==106?G[l>>>3]:c==105?N()[l>>>2>>>0]:$e()[l>>>3>>>0]),l+=m?8:4}return kr};function mm(n,l,c){return n>>>=0,l=ys(l>>>0,c>>>0),Er[n](...l)}function gm(n,l,c){return n>>>=0,l=ys(l>>>0,c>>>0),Er[n](...l)}var ym=()=>{};function _m(n,l){return ne(Se(n>>>0,l>>>0))}var bm=()=>{throw ht+=1,"unwind"};function wm(){return 4294901760}var $m=()=>navigator.hardwareConcurrency;function vm(){return ft("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function xm(n){n>>>=0;var l=q().length;if(n<=l||4294901760<n)return!1;for(var c=1;4>=c;c*=2){var m=l*(1+.2/c);m=Math.min(m,n+100663296);e:{m=(Math.min(4294901760,65536*Math.ceil(Math.max(n,m)/65536))-v.buffer.byteLength+65535)/65536|0;try{v.grow(m),ke();var b=1;break e}catch{}b=void 0}if(b)return!0}return!1}var Mi=()=>(ft("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),ii={},_s=n=>{n.forEach(l=>{Mi()})};function Tm(){var n=Error().stack.toString().split(`
`);return n[0]=="Error"&&n.shift(),_s(n),ii.Mb=Mi(),ii.dc=n,ii.Mb}function Cm(n,l,c){if(n>>>=0,l>>>=0,ii.Mb==n)var m=ii.dc;else(m=Error().stack.toString().split(`
`))[0]=="Error"&&m.shift(),_s(m);for(var b=3;m[b]&&Mi()!=n;)++b;for(n=0;n<c&&m[n+b];++n)N()[l+4*n>>>2>>>0]=Mi();return n}var Sr,Ir={},bs=()=>{if(!Sr){var n,l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(n in Ir)Ir[n]===void 0?delete l[n]:l[n]=Ir[n];var c=[];for(n in l)c.push(`${n}=${l[n]}`);Sr=c}return Sr};function ws(n,l){if(u)return xe(19,1,n,l);n>>>=0,l>>>=0;var c,m=0,b=0;for(c of bs()){var C=l+m;de()[n+b>>>2>>>0]=C,m+=kt(c,C,1/0)+1,b+=4}return 0}function $s(n,l){if(u)return xe(20,1,n,l);n>>>=0,l>>>=0;var c=bs();for(var m of(de()[n>>>2>>>0]=c.length,n=0,c))n+=$r(m)+1;return de()[l>>>2>>>0]=n,0}function vs(n){return u?xe(21,1,n):52}function xs(n,l,c,m){return u?xe(22,1,n,l,c,m):52}function Ts(n,l,c,m){return u?xe(23,1,n,l,c,m):70}var km=[null,[],[]];function Cs(n,l,c,m){if(u)return xe(24,1,n,l,c,m);l>>>=0,c>>>=0,m>>>=0;for(var b=0,C=0;C<c;C++){var I=de()[l>>>2>>>0],R=de()[l+4>>>2>>>0];l+=8;for(var D=0;D<R;D++){var W=n,K=q()[I+D>>>0],te=km[W];K===0||K===10?((W===1?F:ne)(qn(te)),te.length=0):te.push(K)}b+=R}return de()[m>>>2>>>0]=b,0}u||function(){for(var n=i.numThreads-1;n--;)Pn();fr.push(()=>{Qt++,function(l){u?l():Promise.all(mt.map(Dn)).then(l)}(()=>En())})}();for(var ks=Array(256),Ni=0;256>Ni;++Ni)ks[Ni]=String.fromCharCode(Ni);is=ks,ot.push(0,1,void 0,1,null,1,!0,1,!1,1),i.count_emval_handles=()=>ot.length/2-5-_r.length,u||(v=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ke()),i.wasmBinary&&(x=i.wasmBinary),i.stackSave=()=>Br(),i.stackRestore=n=>Pi(n),i.stackAlloc=n=>Rr(n),i.setValue=function(n,l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":U()[n>>>0]=l;break;case"i16":re()[n>>>1>>>0]=l;break;case"i32":N()[n>>>2>>>0]=l;break;case"i64":G[n>>>3]=BigInt(l);break;case"float":et()[n>>>2>>>0]=l;break;case"double":$e()[n>>>3>>>0]=l;break;case"*":de()[n>>>2>>>0]=l;break;default:ft(`invalid type for setValue: ${c}`)}},i.getValue=function(n,l="i8"){switch(l.endsWith("*")&&(l="*"),l){case"i1":case"i8":return U()[n>>>0];case"i16":return re()[n>>>1>>>0];case"i32":return N()[n>>>2>>>0];case"i64":return G[n>>>3];case"float":return et()[n>>>2>>>0];case"double":return $e()[n>>>3>>>0];case"*":return de()[n>>>2>>>0];default:ft(`invalid type for getValue: ${l}`)}},i.UTF8ToString=Se,i.stringToUTF8=kt,i.lengthBytesUTF8=$r;var Sm=[hr,Rn,Un,jn,Vn,Gn,Hn,Fn,Kn,Zn,Yn,Xn,Qn,Jn,es,ts,hs,ms,gs,ws,$s,vs,xs,Ts,Cs],Er={893836:(n,l,c,m,b)=>{if(i===void 0||!i.Fb)return 1;if((n=Se(Number(n>>>0))).startsWith("./")&&(n=n.substring(2)),!(n=i.Fb.get(n)))return 2;if(l=Number(l>>>0),c=Number(c>>>0),m=Number(m>>>0),l+c>n.byteLength)return 3;try{let C=n.subarray(l,l+c);switch(b){case 0:q().set(C,m>>>0);break;case 1:i.mc?i.mc(m,C):i.cc(m,C);break;default:return 4}return 0}catch{return 4}},894660:(n,l,c)=>{i.Pb(n,q().subarray(l>>>0,l+c>>>0))},894724:()=>i.oc(),894766:n=>{i.Ob(n)},894803:()=>{i.Wb()},894834:()=>{i.Xb()},894863:()=>{i.ac()},894888:n=>i.Vb(n),894921:n=>i.Zb(n),894953:(n,l,c)=>{i.Lb(Number(n),Number(l),Number(c),!0)},895016:(n,l,c)=>{i.Lb(Number(n),Number(l),Number(c))},895073:()=>typeof wasmOffsetConverter<"u",895130:n=>{i.Ab("Abs",n,void 0)},895181:n=>{i.Ab("Neg",n,void 0)},895232:n=>{i.Ab("Floor",n,void 0)},895285:n=>{i.Ab("Ceil",n,void 0)},895337:n=>{i.Ab("Reciprocal",n,void 0)},895395:n=>{i.Ab("Sqrt",n,void 0)},895447:n=>{i.Ab("Exp",n,void 0)},895498:n=>{i.Ab("Erf",n,void 0)},895549:n=>{i.Ab("Sigmoid",n,void 0)},895604:(n,l,c)=>{i.Ab("HardSigmoid",n,{alpha:l,beta:c})},895683:n=>{i.Ab("Log",n,void 0)},895734:n=>{i.Ab("Sin",n,void 0)},895785:n=>{i.Ab("Cos",n,void 0)},895836:n=>{i.Ab("Tan",n,void 0)},895887:n=>{i.Ab("Asin",n,void 0)},895939:n=>{i.Ab("Acos",n,void 0)},895991:n=>{i.Ab("Atan",n,void 0)},896043:n=>{i.Ab("Sinh",n,void 0)},896095:n=>{i.Ab("Cosh",n,void 0)},896147:n=>{i.Ab("Asinh",n,void 0)},896200:n=>{i.Ab("Acosh",n,void 0)},896253:n=>{i.Ab("Atanh",n,void 0)},896306:n=>{i.Ab("Tanh",n,void 0)},896358:n=>{i.Ab("Not",n,void 0)},896409:(n,l,c)=>{i.Ab("Clip",n,{min:l,max:c})},896478:n=>{i.Ab("Clip",n,void 0)},896530:(n,l)=>{i.Ab("Elu",n,{alpha:l})},896588:n=>{i.Ab("Gelu",n,void 0)},896640:n=>{i.Ab("Relu",n,void 0)},896692:(n,l)=>{i.Ab("LeakyRelu",n,{alpha:l})},896756:(n,l)=>{i.Ab("ThresholdedRelu",n,{alpha:l})},896826:(n,l)=>{i.Ab("Cast",n,{to:l})},896884:n=>{i.Ab("Add",n,void 0)},896935:n=>{i.Ab("Sub",n,void 0)},896986:n=>{i.Ab("Mul",n,void 0)},897037:n=>{i.Ab("Div",n,void 0)},897088:n=>{i.Ab("Pow",n,void 0)},897139:n=>{i.Ab("Equal",n,void 0)},897192:n=>{i.Ab("Greater",n,void 0)},897247:n=>{i.Ab("GreaterOrEqual",n,void 0)},897309:n=>{i.Ab("Less",n,void 0)},897361:n=>{i.Ab("LessOrEqual",n,void 0)},897420:(n,l,c,m,b)=>{i.Ab("ReduceMean",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},897595:(n,l,c,m,b)=>{i.Ab("ReduceMax",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},897769:(n,l,c,m,b)=>{i.Ab("ReduceMin",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},897943:(n,l,c,m,b)=>{i.Ab("ReduceProd",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},898118:(n,l,c,m,b)=>{i.Ab("ReduceSum",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},898292:(n,l,c,m,b)=>{i.Ab("ReduceL1",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},898465:(n,l,c,m,b)=>{i.Ab("ReduceL2",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},898638:(n,l,c,m,b)=>{i.Ab("ReduceLogSum",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},898815:(n,l,c,m,b)=>{i.Ab("ReduceSumSquare",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},898995:(n,l,c,m,b)=>{i.Ab("ReduceLogSumExp",n,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},899175:n=>{i.Ab("Where",n,void 0)},899228:(n,l,c)=>{i.Ab("Transpose",n,{perm:l?Array.from(N().subarray(Number(l)>>>0,Number(c)>>>0)):[]})},899352:(n,l,c,m)=>{i.Ab("DepthToSpace",n,{blocksize:l,mode:Se(c),format:m?"NHWC":"NCHW"})},899485:(n,l,c,m)=>{i.Ab("DepthToSpace",n,{blocksize:l,mode:Se(c),format:m?"NHWC":"NCHW"})},899618:(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie)=>{i.Ab("ConvTranspose",n,{format:D?"NHWC":"NCHW",autoPad:l,dilations:[c],group:m,kernelShape:[b],pads:[C,I],strides:[R],wIsConst:()=>!!U()[W>>>0],outputPadding:K?Array.from(N().subarray(Number(K)>>>0,Number(te)>>>0)):[],outputShape:le?Array.from(N().subarray(Number(le)>>>0,Number(he)>>>0)):[],activation:Se(Ie)})},900051:(n,l,c,m,b,C,I,R,D,W,K,te,le,he)=>{i.Ab("ConvTranspose",n,{format:R?"NHWC":"NCHW",autoPad:l,dilations:Array.from(N().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:m,kernelShape:Array.from(N().subarray(Number(b)>>>0,2+(Number(b)>>>0)>>>0)),pads:Array.from(N().subarray(Number(C)>>>0,4+(Number(C)>>>0)>>>0)),strides:Array.from(N().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!U()[D>>>0],outputPadding:W?Array.from(N().subarray(Number(W)>>>0,Number(K)>>>0)):[],outputShape:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[],activation:Se(he)})},900712:(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie)=>{i.Ab("ConvTranspose",n,{format:D?"NHWC":"NCHW",autoPad:l,dilations:[c],group:m,kernelShape:[b],pads:[C,I],strides:[R],wIsConst:()=>!!U()[W>>>0],outputPadding:K?Array.from(N().subarray(Number(K)>>>0,Number(te)>>>0)):[],outputShape:le?Array.from(N().subarray(Number(le)>>>0,Number(he)>>>0)):[],activation:Se(Ie)})},901145:(n,l,c,m,b,C,I,R,D,W,K,te,le,he)=>{i.Ab("ConvTranspose",n,{format:R?"NHWC":"NCHW",autoPad:l,dilations:Array.from(N().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:m,kernelShape:Array.from(N().subarray(Number(b)>>>0,2+(Number(b)>>>0)>>>0)),pads:Array.from(N().subarray(Number(C)>>>0,4+(Number(C)>>>0)>>>0)),strides:Array.from(N().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!U()[D>>>0],outputPadding:W?Array.from(N().subarray(Number(W)>>>0,Number(K)>>>0)):[],outputShape:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[],activation:Se(he)})},901806:(n,l)=>{i.Ab("GlobalAveragePool",n,{format:l?"NHWC":"NCHW"})},901897:(n,l,c,m,b,C,I,R,D,W,K,te,le,he)=>{i.Ab("AveragePool",n,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:b,dilations:C?Array.from(N().subarray(Number(C)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(D)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(K)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},902376:(n,l)=>{i.Ab("GlobalAveragePool",n,{format:l?"NHWC":"NCHW"})},902467:(n,l,c,m,b,C,I,R,D,W,K,te,le,he)=>{i.Ab("AveragePool",n,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:b,dilations:C?Array.from(N().subarray(Number(C)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(D)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(K)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},902946:(n,l)=>{i.Ab("GlobalMaxPool",n,{format:l?"NHWC":"NCHW"})},903033:(n,l,c,m,b,C,I,R,D,W,K,te,le,he)=>{i.Ab("MaxPool",n,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:b,dilations:C?Array.from(N().subarray(Number(C)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(D)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(K)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},903508:(n,l)=>{i.Ab("GlobalMaxPool",n,{format:l?"NHWC":"NCHW"})},903595:(n,l,c,m,b,C,I,R,D,W,K,te,le,he)=>{i.Ab("MaxPool",n,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:b,dilations:C?Array.from(N().subarray(Number(C)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(D)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(K)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},904070:(n,l,c,m,b)=>{i.Ab("Gemm",n,{alpha:l,beta:c,transA:m,transB:b})},904174:n=>{i.Ab("MatMul",n,void 0)},904228:(n,l,c,m)=>{i.Ab("ArgMax",n,{keepDims:!!l,selectLastIndex:!!c,axis:m})},904336:(n,l,c,m)=>{i.Ab("ArgMin",n,{keepDims:!!l,selectLastIndex:!!c,axis:m})},904444:(n,l)=>{i.Ab("Softmax",n,{axis:l})},904507:(n,l)=>{i.Ab("Concat",n,{axis:l})},904567:(n,l,c,m,b)=>{i.Ab("Split",n,{axis:l,numOutputs:c,splitSizes:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},904723:n=>{i.Ab("Expand",n,void 0)},904777:(n,l)=>{i.Ab("Gather",n,{axis:Number(l)})},904848:(n,l)=>{i.Ab("GatherElements",n,{axis:Number(l)})},904927:(n,l)=>{i.Ab("GatherND",n,{batch_dims:Number(l)})},905006:(n,l,c,m,b,C,I,R,D,W,K)=>{i.Ab("Resize",n,{antialias:l,axes:c?Array.from(N().subarray(Number(c)>>>0,Number(m)>>>0)):[],coordinateTransformMode:Se(b),cubicCoeffA:C,excludeOutside:I,extrapolationValue:R,keepAspectRatioPolicy:Se(D),mode:Se(W),nearestMode:Se(K)})},905368:(n,l,c,m,b,C,I)=>{i.Ab("Slice",n,{starts:l?Array.from(N().subarray(Number(l)>>>0,Number(c)>>>0)):[],ends:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[],axes:C?Array.from(N().subarray(Number(C)>>>0,Number(I)>>>0)):[]})},905632:n=>{i.Ab("Tile",n,void 0)},905684:(n,l,c)=>{i.Ab("InstanceNormalization",n,{epsilon:l,format:c?"NHWC":"NCHW"})},905798:(n,l,c)=>{i.Ab("InstanceNormalization",n,{epsilon:l,format:c?"NHWC":"NCHW"})},905912:n=>{i.Ab("Range",n,void 0)},905965:(n,l)=>{i.Ab("Einsum",n,{equation:Se(l)})},906046:(n,l,c,m,b)=>{i.Ab("Pad",n,{mode:l,value:c,pads:m?Array.from(N().subarray(Number(m)>>>0,Number(b)>>>0)):[]})},906189:(n,l,c,m,b,C)=>{i.Ab("BatchNormalization",n,{epsilon:l,momentum:c,spatial:!!b,trainingMode:!!m,format:C?"NHWC":"NCHW"})},906358:(n,l,c,m,b,C)=>{i.Ab("BatchNormalization",n,{epsilon:l,momentum:c,spatial:!!b,trainingMode:!!m,format:C?"NHWC":"NCHW"})},906527:(n,l,c)=>{i.Ab("CumSum",n,{exclusive:Number(l),reverse:Number(c)})},906624:(n,l,c)=>{i.Ab("DequantizeLinear",n,{axis:l,blockSize:c})},906714:(n,l,c,m,b)=>{i.Ab("GridSample",n,{align_corners:l,mode:Se(c),padding_mode:Se(m),format:b?"NHWC":"NCHW"})},906884:(n,l,c,m,b)=>{i.Ab("GridSample",n,{align_corners:l,mode:Se(c),padding_mode:Se(m),format:b?"NHWC":"NCHW"})},907054:(n,l)=>{i.Ab("ScatterND",n,{reduction:Se(l)})},907139:(n,l,c,m,b,C,I,R,D)=>{i.Ab("Attention",n,{numHeads:l,isUnidirectional:c,maskFilterValue:m,scale:b,doRotary:C,qkvHiddenSizes:I?Array.from(N().subarray(Number(R)>>>0,Number(R)+I>>>0)):[],pastPresentShareBuffer:!!D})},907411:n=>{i.Ab("BiasAdd",n,void 0)},907466:n=>{i.Ab("BiasSplitGelu",n,void 0)},907527:n=>{i.Ab("FastGelu",n,void 0)},907583:(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De)=>{i.Ab("Conv",n,{format:te?"NHWC":"NCHW",auto_pad:l,dilations:c?Array.from(N().subarray(Number(c)>>>0,Number(m)>>>0)):[],group:b,kernel_shape:C?Array.from(N().subarray(Number(C)>>>0,Number(I)>>>0)):[],pads:R?Array.from(N().subarray(Number(R)>>>0,Number(D)>>>0)):[],strides:W?Array.from(N().subarray(Number(W)>>>0,Number(K)>>>0)):[],w_is_const:()=>!!U()[Number(le)>>>0],activation:Se(he),activation_params:Ie?Array.from(et().subarray(Number(Ie)>>>0,Number(De)>>>0)):[]})},908167:n=>{i.Ab("Gelu",n,void 0)},908219:(n,l,c,m,b,C,I,R,D)=>{i.Ab("GroupQueryAttention",n,{numHeads:l,kvNumHeads:c,scale:m,softcap:b,doRotary:C,rotaryInterleaved:I,smoothSoftmax:R,localWindowSize:D})},908436:(n,l,c,m)=>{i.Ab("LayerNormalization",n,{axis:l,epsilon:c,simplified:!!m})},908547:(n,l,c,m)=>{i.Ab("LayerNormalization",n,{axis:l,epsilon:c,simplified:!!m})},908658:(n,l,c,m,b,C)=>{i.Ab("MatMulNBits",n,{k:l,n:c,accuracyLevel:m,bits:b,blockSize:C})},908785:(n,l,c,m,b,C)=>{i.Ab("MultiHeadAttention",n,{numHeads:l,isUnidirectional:c,maskFilterValue:m,scale:b,doRotary:C})},908944:(n,l)=>{i.Ab("QuickGelu",n,{alpha:l})},909008:(n,l,c,m,b)=>{i.Ab("RotaryEmbedding",n,{interleaved:!!l,numHeads:c,rotaryEmbeddingDim:m,scale:b})},909147:(n,l,c)=>{i.Ab("SkipLayerNormalization",n,{epsilon:l,simplified:!!c})},909249:(n,l,c)=>{i.Ab("SkipLayerNormalization",n,{epsilon:l,simplified:!!c})},909351:(n,l,c,m)=>{i.Ab("GatherBlockQuantized",n,{gatherAxis:l,quantizeAxis:c,blockSize:m})},909472:n=>{i.$b(n)},909506:(n,l)=>i.bc(Number(n),Number(l),i.Gb.ec,i.Gb.errors)};function Im(n,l,c){return ls(async()=>{await i.Yb(Number(n),Number(l),Number(c))})}function Em(){return typeof wasmOffsetConverter<"u"}var B=await async function(){function n(m,b){return B=m.exports,B=function(){var C=B,I={};for(let[R,D]of Object.entries(C))I[R]=typeof D=="function"?(...W)=>{Oi.push(R);try{return D(...W)}finally{H||(Oi.pop(),it&&yt===1&&Oi.length===0&&(yt=0,ht+=1,Ai(Ds),typeof Fibers<"u"&&Fibers.sc()))}}:D;return I}(),B=function(){var C=B,I=D=>W=>D(W)>>>0,R=D=>()=>D()>>>0;return(C=Object.assign({},C)).Ea=I(C.Ea),C.gb=R(C.gb),C.ib=I(C.ib),C.tb=I(C.tb),C.ub=R(C.ub),C.__cxa_get_exception_ptr=I(C.__cxa_get_exception_ptr),C}(),Bn.push(B.jb),$=b,En(),B}Qt++;var l=zn();if(i.instantiateWasm)return new Promise(m=>{i.instantiateWasm(l,(b,C)=>{m(n(b,C))})});if(u)return new Promise(m=>{V=b=>{var C=new WebAssembly.Instance(b,zn());m(n(C,b))}});Xt??=i.locateFile?i.locateFile?i.locateFile("ort-wasm-simd-threaded.jsep.wasm",w):w+"ort-wasm-simd-threaded.jsep.wasm":new URL("/ai/nadha/assets/ort-wasm-simd-threaded.jsep-BGTZ4Y7F.wasm",import.meta.url).href;try{var c=await async function(m){var b=Xt;if(!x&&typeof WebAssembly.instantiateStreaming=="function"&&!_e(b))try{var C=fetch(b,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(C,m)}catch(I){ne(`wasm streaming compile failed: ${I}`),ne("falling back to ArrayBuffer instantiation")}return async function(I,R){try{var D=await async function(W){if(!x)try{var K=await h(W);return new Uint8Array(K)}catch{}if(W==Xt&&x)W=new Uint8Array(x);else{if(!g)throw"both async and sync fetching of the wasm failed";W=g(W)}return W}(I);return await WebAssembly.instantiate(D,R)}catch(W){ne(`failed to asynchronously prepare wasm: ${W}`),ft(W)}}(b,m)}(l);return n(c.instance,c.module)}catch(m){return r(m),Promise.reject(m)}}(),Ss=n=>(Ss=B.Ea)(n),Is=()=>(Is=B.Fa)();i._OrtInit=(n,l)=>(i._OrtInit=B.Ga)(n,l),i._OrtGetLastError=(n,l)=>(i._OrtGetLastError=B.Ha)(n,l),i._OrtCreateSessionOptions=(n,l,c,m,b,C,I,R,D,W)=>(i._OrtCreateSessionOptions=B.Ia)(n,l,c,m,b,C,I,R,D,W),i._OrtAppendExecutionProvider=(n,l,c,m,b)=>(i._OrtAppendExecutionProvider=B.Ja)(n,l,c,m,b),i._OrtAddFreeDimensionOverride=(n,l,c)=>(i._OrtAddFreeDimensionOverride=B.Ka)(n,l,c),i._OrtAddSessionConfigEntry=(n,l,c)=>(i._OrtAddSessionConfigEntry=B.La)(n,l,c),i._OrtReleaseSessionOptions=n=>(i._OrtReleaseSessionOptions=B.Ma)(n),i._OrtCreateSession=(n,l,c)=>(i._OrtCreateSession=B.Na)(n,l,c),i._OrtReleaseSession=n=>(i._OrtReleaseSession=B.Oa)(n),i._OrtGetInputOutputCount=(n,l,c)=>(i._OrtGetInputOutputCount=B.Pa)(n,l,c),i._OrtGetInputOutputMetadata=(n,l,c,m)=>(i._OrtGetInputOutputMetadata=B.Qa)(n,l,c,m),i._OrtFree=n=>(i._OrtFree=B.Ra)(n),i._OrtCreateTensor=(n,l,c,m,b,C)=>(i._OrtCreateTensor=B.Sa)(n,l,c,m,b,C),i._OrtGetTensorData=(n,l,c,m,b)=>(i._OrtGetTensorData=B.Ta)(n,l,c,m,b),i._OrtReleaseTensor=n=>(i._OrtReleaseTensor=B.Ua)(n),i._OrtCreateRunOptions=(n,l,c,m)=>(i._OrtCreateRunOptions=B.Va)(n,l,c,m),i._OrtAddRunConfigEntry=(n,l,c)=>(i._OrtAddRunConfigEntry=B.Wa)(n,l,c),i._OrtReleaseRunOptions=n=>(i._OrtReleaseRunOptions=B.Xa)(n),i._OrtCreateBinding=n=>(i._OrtCreateBinding=B.Ya)(n),i._OrtBindInput=(n,l,c)=>(i._OrtBindInput=B.Za)(n,l,c),i._OrtBindOutput=(n,l,c,m)=>(i._OrtBindOutput=B._a)(n,l,c,m),i._OrtClearBoundOutputs=n=>(i._OrtClearBoundOutputs=B.$a)(n),i._OrtReleaseBinding=n=>(i._OrtReleaseBinding=B.ab)(n),i._OrtRunWithBinding=(n,l,c,m,b)=>(i._OrtRunWithBinding=B.bb)(n,l,c,m,b),i._OrtRun=(n,l,c,m,b,C,I,R)=>(i._OrtRun=B.cb)(n,l,c,m,b,C,I,R),i._OrtEndProfiling=n=>(i._OrtEndProfiling=B.db)(n),i._JsepOutput=(n,l,c)=>(i._JsepOutput=B.eb)(n,l,c),i._JsepGetNodeName=n=>(i._JsepGetNodeName=B.fb)(n);var zr=()=>(zr=B.gb)(),ut=i._free=n=>(ut=i._free=B.hb)(n),Di=i._malloc=n=>(Di=i._malloc=B.ib)(n),Ar=(n,l,c,m,b,C)=>(Ar=B.kb)(n,l,c,m,b,C),Es=()=>(Es=B.lb)(),zs=(n,l,c,m,b)=>(zs=B.mb)(n,l,c,m,b),As=n=>(As=B.nb)(n),Or=n=>(Or=B.ob)(n),Os=(n,l)=>(Os=B.pb)(n,l),Rs=()=>(Rs=B.qb)(),Bs=(n,l)=>(Bs=B.rb)(n,l),Pi=n=>(Pi=B.sb)(n),Rr=n=>(Rr=B.tb)(n),Br=()=>(Br=B.ub)(),Ms=i.dynCall_ii=(n,l)=>(Ms=i.dynCall_ii=B.vb)(n,l);i.dynCall_vii=(n,l,c)=>(i.dynCall_vii=B.dynCall_vii)(n,l,c),i.dynCall_iiiii=(n,l,c,m,b)=>(i.dynCall_iiiii=B.dynCall_iiiii)(n,l,c,m,b),i.dynCall_iii=(n,l,c)=>(i.dynCall_iii=B.dynCall_iii)(n,l,c),i.dynCall_iiiiii=(n,l,c,m,b,C)=>(i.dynCall_iiiiii=B.dynCall_iiiiii)(n,l,c,m,b,C),i.dynCall_iiiiiiii=(n,l,c,m,b,C,I,R)=>(i.dynCall_iiiiiiii=B.dynCall_iiiiiiii)(n,l,c,m,b,C,I,R),i.dynCall_iiiiiii=(n,l,c,m,b,C,I)=>(i.dynCall_iiiiiii=B.dynCall_iiiiiii)(n,l,c,m,b,C,I),i.dynCall_vi=(n,l)=>(i.dynCall_vi=B.dynCall_vi)(n,l),i.dynCall_iiii=(n,l,c,m)=>(i.dynCall_iiii=B.dynCall_iiii)(n,l,c,m),i.dynCall_i=n=>(i.dynCall_i=B.dynCall_i)(n),i.dynCall_viiiiiiii=(n,l,c,m,b,C,I,R,D)=>(i.dynCall_viiiiiiii=B.dynCall_viiiiiiii)(n,l,c,m,b,C,I,R,D),i.dynCall_viii=(n,l,c,m)=>(i.dynCall_viii=B.dynCall_viii)(n,l,c,m),i.dynCall_viijj=(n,l,c,m,b)=>(i.dynCall_viijj=B.dynCall_viijj)(n,l,c,m,b),i.dynCall_viiiiii=(n,l,c,m,b,C,I)=>(i.dynCall_viiiiii=B.dynCall_viiiiii)(n,l,c,m,b,C,I),i.dynCall_viiii=(n,l,c,m,b)=>(i.dynCall_viiii=B.dynCall_viiii)(n,l,c,m,b),i.dynCall_viiiii=(n,l,c,m,b,C)=>(i.dynCall_viiiii=B.dynCall_viiiii)(n,l,c,m,b,C),i.dynCall_vfiii=(n,l,c,m,b)=>(i.dynCall_vfiii=B.dynCall_vfiii)(n,l,c,m,b),i.dynCall_viiiiff=(n,l,c,m,b,C,I)=>(i.dynCall_viiiiff=B.dynCall_viiiiff)(n,l,c,m,b,C,I),i.dynCall_viiiiiff=(n,l,c,m,b,C,I,R)=>(i.dynCall_viiiiiff=B.dynCall_viiiiiff)(n,l,c,m,b,C,I,R),i.dynCall_ffff=(n,l,c,m)=>(i.dynCall_ffff=B.dynCall_ffff)(n,l,c,m),i.dynCall_viiff=(n,l,c,m,b)=>(i.dynCall_viiff=B.dynCall_viiff)(n,l,c,m,b),i.dynCall_fffffff=(n,l,c,m,b,C,I)=>(i.dynCall_fffffff=B.dynCall_fffffff)(n,l,c,m,b,C,I),i.dynCall_jjjjjjj=(n,l,c,m,b,C,I)=>(i.dynCall_jjjjjjj=B.dynCall_jjjjjjj)(n,l,c,m,b,C,I),i.dynCall_jjjjjj=(n,l,c,m,b,C)=>(i.dynCall_jjjjjj=B.dynCall_jjjjjj)(n,l,c,m,b,C),i.dynCall_iijjii=(n,l,c,m,b,C)=>(i.dynCall_iijjii=B.dynCall_iijjii)(n,l,c,m,b,C),i.dynCall_viiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he)=>(i.dynCall_viiiiiiiiiiiii=B.dynCall_viiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he),i.dynCall_viiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K)=>(i.dynCall_viiiiiiiiii=B.dynCall_viiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K),i.dynCall_viiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te)=>(i.dynCall_viiiiiiiiiii=B.dynCall_viiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te),i.dynCall_viiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le)=>(i.dynCall_viiiiiiiiiiii=B.dynCall_viiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le),i.dynCall_viiiiiiiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St,ri)=>(i.dynCall_viiiiiiiiiiiiiiiiii=B.dynCall_viiiiiiiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St,ri),i.dynCall_viiiiiiiii=(n,l,c,m,b,C,I,R,D,W)=>(i.dynCall_viiiiiiiii=B.dynCall_viiiiiiiii)(n,l,c,m,b,C,I,R,D,W),i.dynCall_viiiiiiiiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St,ri,Mr)=>(i.dynCall_viiiiiiiiiiiiiiiiiii=B.dynCall_viiiiiiiiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St,ri,Mr),i.dynCall_viiiiiii=(n,l,c,m,b,C,I,R)=>(i.dynCall_viiiiiii=B.dynCall_viiiiiii)(n,l,c,m,b,C,I,R),i.dynCall_viiiiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De)=>(i.dynCall_viiiiiiiiiiiiiii=B.dynCall_viiiiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De),i.dynCall_jiji=(n,l,c,m)=>(i.dynCall_jiji=B.dynCall_jiji)(n,l,c,m),i.dynCall_v=n=>(i.dynCall_v=B.dynCall_v)(n),i.dynCall_iidiiii=(n,l,c,m,b,C,I)=>(i.dynCall_iidiiii=B.dynCall_iidiiii)(n,l,c,m,b,C,I),i.dynCall_iiiiiiiii=(n,l,c,m,b,C,I,R,D)=>(i.dynCall_iiiiiiiii=B.dynCall_iiiiiiiii)(n,l,c,m,b,C,I,R,D),i.dynCall_iiij=(n,l,c,m)=>(i.dynCall_iiij=B.dynCall_iiij)(n,l,c,m),i.dynCall_iiiiiiiiii=(n,l,c,m,b,C,I,R,D,W)=>(i.dynCall_iiiiiiiiii=B.dynCall_iiiiiiiiii)(n,l,c,m,b,C,I,R,D,W),i.dynCall_iiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le)=>(i.dynCall_iiiiiiiiiiiii=B.dynCall_iiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le),i.dynCall_iiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K)=>(i.dynCall_iiiiiiiiiii=B.dynCall_iiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K),i.dynCall_ji=(n,l)=>(i.dynCall_ji=B.dynCall_ji)(n,l),i.dynCall_iijii=(n,l,c,m,b)=>(i.dynCall_iijii=B.dynCall_iijii)(n,l,c,m,b),i.dynCall_vij=(n,l,c)=>(i.dynCall_vij=B.dynCall_vij)(n,l,c),i.dynCall_viiijii=(n,l,c,m,b,C,I)=>(i.dynCall_viiijii=B.dynCall_viiijii)(n,l,c,m,b,C,I),i.dynCall_viijiiiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St)=>(i.dynCall_viijiiiiiiiiiiiiii=B.dynCall_viijiiiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St),i.dynCall_viiiji=(n,l,c,m,b,C)=>(i.dynCall_viiiji=B.dynCall_viiiji)(n,l,c,m,b,C),i.dynCall_fiii=(n,l,c,m)=>(i.dynCall_fiii=B.dynCall_fiii)(n,l,c,m),i.dynCall_viijii=(n,l,c,m,b,C)=>(i.dynCall_viijii=B.dynCall_viijii)(n,l,c,m,b,C),i.dynCall_viij=(n,l,c,m)=>(i.dynCall_viij=B.dynCall_viij)(n,l,c,m),i.dynCall_jiij=(n,l,c,m)=>(i.dynCall_jiij=B.dynCall_jiij)(n,l,c,m),i.dynCall_fi=(n,l)=>(i.dynCall_fi=B.dynCall_fi)(n,l),i.dynCall_fii=(n,l,c)=>(i.dynCall_fii=B.dynCall_fii)(n,l,c),i.dynCall_jii=(n,l,c)=>(i.dynCall_jii=B.dynCall_jii)(n,l,c),i.dynCall_dii=(n,l,c)=>(i.dynCall_dii=B.dynCall_dii)(n,l,c),i.dynCall_fiiii=(n,l,c,m,b)=>(i.dynCall_fiiii=B.dynCall_fiiii)(n,l,c,m,b),i.dynCall_fif=(n,l,c)=>(i.dynCall_fif=B.dynCall_fif)(n,l,c),i.dynCall_jfi=(n,l,c)=>(i.dynCall_jfi=B.dynCall_jfi)(n,l,c),i.dynCall_viiiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie)=>(i.dynCall_viiiiiiiiiiiiii=B.dynCall_viiiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie),i.dynCall_viiiiiiiiiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St,ri,Mr,zm)=>(i.dynCall_viiiiiiiiiiiiiiiiiiii=B.dynCall_viiiiiiiiiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt,St,ri,Mr,zm),i.dynCall_viiiiiiiiiiiiiiii=(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt)=>(i.dynCall_viiiiiiiiiiiiiiii=B.dynCall_viiiiiiiiiiiiiiii)(n,l,c,m,b,C,I,R,D,W,K,te,le,he,Ie,De,lt),i.dynCall_iif=(n,l,c)=>(i.dynCall_iif=B.dynCall_iif)(n,l,c),i.dynCall_jiiii=(n,l,c,m,b)=>(i.dynCall_jiiii=B.dynCall_jiiii)(n,l,c,m,b),i.dynCall_jiii=(n,l,c,m)=>(i.dynCall_jiii=B.dynCall_jiii)(n,l,c,m),i.dynCall_viif=(n,l,c,m)=>(i.dynCall_viif=B.dynCall_viif)(n,l,c,m),i.dynCall_viiij=(n,l,c,m,b)=>(i.dynCall_viiij=B.dynCall_viiij)(n,l,c,m,b),i.dynCall_viiiijii=(n,l,c,m,b,C,I,R)=>(i.dynCall_viiiijii=B.dynCall_viiiijii)(n,l,c,m,b,C,I,R),i.dynCall_iiiiij=(n,l,c,m,b,C)=>(i.dynCall_iiiiij=B.dynCall_iiiiij)(n,l,c,m,b,C),i.dynCall_iiiiid=(n,l,c,m,b,C)=>(i.dynCall_iiiiid=B.dynCall_iiiiid)(n,l,c,m,b,C),i.dynCall_iiiiijj=(n,l,c,m,b,C,I)=>(i.dynCall_iiiiijj=B.dynCall_iiiiijj)(n,l,c,m,b,C,I),i.dynCall_iiiiiijj=(n,l,c,m,b,C,I,R)=>(i.dynCall_iiiiiijj=B.dynCall_iiiiiijj)(n,l,c,m,b,C,I,R);var Ns=n=>(Ns=B.wb)(n),Ds=()=>(Ds=B.xb)(),Ps=n=>(Ps=B.yb)(n),Us=()=>(Us=B.zb)();return function n(){if(0<Qt)Jt=n;else if(u)t(i),Ii();else{for(;0<fr.length;)fr.shift()(i);0<Qt?Jt=n:(i.calledRun=!0,H||(Ii(),t(i)))}}(),i.PTR_SIZE=4,a},Vd=qr,Ws=globalThis.self?.name?.startsWith("em-pthread"),Ws&&qr()}),jr,Na,qs,Pe,Gd,Li,js,Vs,Vr,Gs,Gr,Hd,Hr,Fd,rn=L(()=>{tn(),jr=typeof location>"u"?void 0:location.origin,Na=import.meta.url>"file:"&&import.meta.url<"file;",qs=()=>{{if(Na){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,jr).href}return import.meta.url}},Pe=qs(),Gd=()=>{if(Pe&&!Pe.startsWith("blob:"))return Pe.substring(0,Pe.lastIndexOf("/")+1)},Li=(e,t)=>{try{let r=t??Pe;return(r?new URL(e,r):new URL(e)).origin===jr}catch{return!1}},js=(e,t)=>{let r=t??Pe;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Vs=(e,t)=>`${t??"./"}${e}`,Vr=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Gs=async e=>(await import(e)).default,Gr=(rg(),xi(Wd)).default,Hd=async()=>{if(!Pe)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Li(Pe))return[void 0,Gr()];let e=await Vr(Pe);return[e,Gr(e)]},Hr=(ag(),xi(jd)).default,Fd=async(e,t,r,i)=>{let a=Hr&&!(e||t);if(a)if(Pe)a=Li(Pe);else if(i&&!r)a=!0;else throw new Error("cannot determine the script source URL.");if(a)return[void 0,Hr];{let s="ort-wasm-simd-threaded.jsep.mjs",o=e??js(s,t),u=r&&o&&!Li(o,t),d=u?await Vr(o):o??Vs(s,t);return[u?d:void 0,await Gs(d)]}}}),Fr,Wi,ni,Kr,Hs,Fs,Ks,an,be,Ut=L(()=>{rn(),Wi=!1,ni=!1,Kr=!1,Hs=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Fs=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Ks=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},an=async e=>{if(Wi)return Promise.resolve();if(ni)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Kr)throw new Error("previous call to 'initializeWebAssembly()' failed.");ni=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Ks())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Fs())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Hs();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let a=e.wasmPaths,s=typeof a=="string"?a:void 0,o=a?.mjs,u=o?.href??o,d=a?.wasm,p=d?.href??d,f=e.wasmBinary,[h,g]=await Fd(u,s,r>1,!!f||!!p),y=!1,_=[];if(t>0&&_.push(new Promise(w=>{setTimeout(()=>{y=!0,w()},t)})),_.push(new Promise((w,x)=>{let v={numThreads:r};if(f)v.wasmBinary=f;else if(p||s)v.locateFile=$=>p??s+$;else if(u&&u.indexOf("blob:")!==0)v.locateFile=$=>new URL($,u).href;else if(h){let $=Gd();$&&(v.locateFile=k=>$+k)}g(v).then($=>{ni=!1,Wi=!0,Fr=$,w(),h&&URL.revokeObjectURL(h)},$=>{ni=!1,Kr=!0,x($)})})),await Promise.race(_),y)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},be=()=>{if(Wi&&Fr)return Fr;throw new Error("WebAssembly is not initialized yet.")}}),Xe,er,ye,nn=L(()=>{Ut(),Xe=(e,t)=>{let r=be(),i=r.lengthBytesUTF8(e)+1,a=r._malloc(i);return r.stringToUTF8(e,a,i),t.push(a),a},er=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([a,s])=>{let o=t?t+a:a;if(typeof s=="object")er(s,o+".",r,i);else if(typeof s=="string"||typeof s=="number")i(o,s.toString());else if(typeof s=="boolean")i(o,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},ye=e=>{let t=be(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetLastError(a,a+i);let s=Number(t.getValue(a,i===4?"i32":"i64")),o=t.getValue(a+i,"*"),u=o?t.UTF8ToString(o):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${u}`)}finally{t.stackRestore(r)}}}),Kd,ng=L(()=>{Ut(),nn(),Kd=e=>{let t=be(),r=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let s=0;return e?.tag!==void 0&&(s=Xe(e.tag,i)),r=t._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),r===0&&ye("Can't create run options."),e?.extra!==void 0&&er(e.extra,"",new WeakSet,(o,u)=>{let d=Xe(o,i),p=Xe(u,i);t._OrtAddRunConfigEntry(r,d,p)!==0&&ye(`Can't set a run config entry: ${o} - ${u}.`)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseRunOptions(r),i.forEach(o=>t._free(o)),s}}}),Zs,Ys,Xs,si,Qs,Zd,sg=L(()=>{Ut(),nn(),Zs=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Ys=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Xs=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},si=(e,t,r,i)=>{let a=Xe(t,i),s=Xe(r,i);be()._OrtAddSessionConfigEntry(e,a,s)!==0&&ye(`Can't set a session config entry: ${t} - ${r}.`)},Qs=async(e,t,r)=>{for(let i of t){let a=typeof i=="string"?i:i.name,s=[];switch(a){case"webnn":if(a="WEBNN",typeof i!="string"){let f=i?.deviceType;f&&si(e,"deviceType",f,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let f=i;if(f?.preferredLayout){if(f.preferredLayout!=="NCHW"&&f.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${f.preferredLayout}`);si(e,"preferredLayout",f.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let o=Xe(a,r),u=s.length,d=0,p=0;if(u>0){d=be()._malloc(u*be().PTR_SIZE),r.push(d),p=be()._malloc(u*be().PTR_SIZE),r.push(p);for(let f=0;f<u;f++)be().setValue(d+f*be().PTR_SIZE,s[f][0],"*"),be().setValue(p+f*be().PTR_SIZE,s[f][1],"*")}await be()._OrtAppendExecutionProvider(e,o,d,p,u)!==0&&ye(`Can't append execution provider: ${a}.`)}},Zd=async e=>{let t=be(),r=0,i=[],a=e||{};Xs(a);try{let s=Zs(a.graphOptimizationLevel??"all"),o=Ys(a.executionMode??"sequential"),u=typeof a.logId=="string"?Xe(a.logId,i):0,d=a.logSeverityLevel??2;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log severity level is not valid: ${d}`);let p=a.logVerbosityLevel??0;if(!Number.isInteger(p)||p<0||p>4)throw new Error(`log verbosity level is not valid: ${p}`);let f=typeof a.optimizedModelFilePath=="string"?Xe(a.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(s,!!a.enableCpuMemArena,!!a.enableMemPattern,o,!!a.enableProfiling,0,u,d,p,f),r===0&&ye("Can't create session options."),a.executionProviders&&await Qs(r,a.executionProviders,i),a.enableGraphCapture!==void 0){if(typeof a.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);si(r,"enableGraphCapture",a.enableGraphCapture.toString(),i)}if(a.freeDimensionOverrides)for(let[h,g]of Object.entries(a.freeDimensionOverrides)){if(typeof h!="string")throw new Error(`free dimension override name must be a string: ${h}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let y=Xe(h,i);t._OrtAddFreeDimensionOverride(r,y,g)!==0&&ye(`Can't set a free dimension override: ${h} - ${g}.`)}return a.extra!==void 0&&er(a.extra,"",new WeakSet,(h,g)=>{si(r,h,g,i)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&ye("Can't release session options."),i.forEach(o=>t._free(o)),s}}}),Rt,pt,Bt,dr,tr,sn,on,Da,ie=L(()=>{Rt=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},pt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Bt=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((a,s)=>a*s,1);return r>0?Math.ceil(i*r):void 0},dr=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},tr=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},sn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",on=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Da=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),un,Yd=L(()=>{tn(),un=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let a=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(u){if(u instanceof RangeError){let d=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:d,maximum:d}).buffer}else throw u}let o=0;for(;;){let{done:u,value:d}=await a.read();if(u)break;let p=d.byteLength;new Uint8Array(s,o,p).set(d),o+=p}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Js,eo,to,io,ln,ro,pe,ct=L(()=>{ie(),Js=["V","I","W","E","F"],eo=(e,t)=>{console.log(`[${Js[e]},${new Date().toISOString()}]${t}`)},ln=(e,t)=>{to=e,io=t},ro=(e,t)=>{let r=tr(e),i=tr(to);r>=i&&eo(r,typeof t=="function"?t():t)},pe=(...e)=>{io&&ro(...e)}}),ao,Kt,O,ir,Xd,Qd,Jd,se=L(()=>{ao=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Kt=class{static calcShape(e,t,r=!1){let i=e.length,a=t.length;if(i===0)return t;if(a===0)return e;let s=Math.max(e.length,t.length),o=new Array(s);if(r){if(i<2||a<2)return;let u=ao.calcMatMulShape([e[i-2],e[i-1]],[t[a-2],t[a-1]]);if(u===void 0)return;[o[s-2],o[s-1]]=u}for(let u=r?3:1;u<=s;u++){let d=i-u<0?1:e[i-u],p=a-u<0?1:t[a-u];if(d!==p&&d>1&&p>1)return;let f=Math.max(d,p);if(d&&p)o[s-u]=Math.max(d,p);else{if(f>1)return;o[s-u]=0}}return o}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let a=1;a<=r;a++)if(e[r-a]!==1&&e[r-a]!==t[i-a])return!1;return!0}},O=class Qi{static size(t){return Qi.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let a=new Array(i),s=i-1;for(;s>=0;){if(t[s]%r===0){a[s]=t[s]/r;break}if(r%t[s]!==0)throw new Error("cannot convert shape");a[s]=1,r/=t[s],s--}for(s--;s>=0;s--)a[s]=t[s];return a}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Qi.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Qi.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let a=1;for(let s=r;s<i;s++){if(t[s]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");a*=Number(t[s])}return a}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let a=r-3;a>=0;--a)i[a]=i[a+1]*t[a+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((a,s)=>a+r[s]+r[s+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,a)=>i===r[a])}},ir=class yi{static adjustPoolAttributes(t,r,i,a,s,o){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let u=0;u<r.length-2;u++)u>=i.length?i.push(r[u+2]):i[u]=r[u+2];for(let u=0;u<i.length;u++)if(u<a.length){if(a[u]<0)throw new Error("strides should be greater than or equal to 1")}else a.push(1);for(let u=0;u<i.length;u++)if(u<s.length){if(s[u]<0)throw new Error("dilations should be greater than or equal to 1")}else s.push(1);for(let u=0;u<i.length*2;u++)if(u<o.length){if(o[u]<0)throw new Error("pad should be greater than or equal to 1")}else o.push(0);for(let u=0;u<i.length;u++){if(i[u]<=0)throw new Error("kernel shapes need to be greater than 0");if(o[u]>=i[u]||o[u+i.length]>=i[u])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,a,s,o,u){if(u){if(s.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(a.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)yi.adjustPadAndReturnShape(t[d+(o?1:2)],r[d],i[d],a[d],s,d,d+t.length-2,u)}}static computePoolOutputShape(t,r,i,a,s,o,u){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return yi.computeShapeHelper(t,r,d,i,a,s,o,u),d}static computeConvOutputShape(t,r,i,a,s,o,u){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let d=[t[0],r[0]];return yi.computeShapeHelper(!1,t,d,i,a,s,o,u),d}static computeShapeHelper(t,r,i,a,s,o,u,d){if(t)for(let p=0;p<r.length-2;p++)i.push(1);else for(let p=0;p<r.length-2;p++)i.push(yi.adjustPadAndReturnShape(r[p+2],a[p],s[p],o[p],u,p,p+r.length-2,d))}static adjustPadAndReturnShape(t,r,i,a,s,o,u,d){let p=i*(a-1)+1;if(d&&d!=="NOTSET")switch(d){case"VALID":return s[o]=0,s[u]=0,Math.floor((t-p)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+a-t;return s[o]=Math.floor(d==="SAME_LOWER"?(f+1)/2:f/2),s[u]=f-s[o],Math.floor((t+f-a)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+s[o]+s[u]-p)/r+1)}},Xd=class{static getShapeOfGemmResult(e,t,r,i,a){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let s,o,u;t?(s=e[1],o=e[0]):(s=e[0],o=e[1]);let d=-1;if(i?(u=r[0],d=1):(u=r[1],d=0),r[d]!==o)throw new Error("dimension mismatch");if(s<=0||u<=0||o<=0)throw new Error("invalid shape specified");if(a&&!Kt.isValidBroadcast(a,[s,u]))throw new Error("gemm: invalid bias shape for broadcast");return[s,u,o]}},Qd=-34028234663852886e22,Jd=34028234663852886e22}),dn,ep=L(()=>{ie(),dn=(e,t)=>new(dr(t))(e)}),Zr,Pa,Yr,no,Xr,so,Qr,Jr,ea,oo,tp,og=L(()=>{ie(),ct(),Zr=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Pa=(e,t)=>{if(t==="int32")return e;let r=Zr.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let a=e.byteLength/i,s=new(dr(t))(e.buffer,e.byteOffset,a);switch(t){case"int64":case"uint64":{let o=new Int32Array(a);for(let u=0;u<a;u++){let d=s[u];if(d>2147483647n||d<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");o[u]=Number(d)}return new Uint8Array(o.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&s.some(u=>u>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let o=Int32Array.from(s,Number);return new Uint8Array(o.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Yr=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let a=BigInt64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"uint64":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let a=BigUint64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"int8":{if(i.some(s=>s<-128||s>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let a=Int8Array.from(i,Number);return new Uint8Array(a.buffer)}case"uint8":{if(i.some(a=>a<0||a>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let a=Uint32Array.from(i,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},no=1,Xr=()=>no++,so=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Qr=(e,t)=>{let r=Zr.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,a)=>i*a)*r/8):0},Jr=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:a,shape:s,fallbackDataType:o}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=a,this.tensorShape=s,this.fallbackDataType=o}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Qr(this.dataType,this.tensorShape)}destroy(){pe("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Yr(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,a)=>i===r[a])}setIsDataConverted(e){this.isDataConverted=e}},ea=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let a=this.tensorManager.getMLContext(e),s;if(!a.opSupportLimits().input.dataTypes.includes(t)){if(s=so.get(t),!s||!a.opSupportLimits().input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);pe("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(a,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Qr(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Pa(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else pe("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Yr(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},oo=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=Xr();return this.tensorTrackersById.set(e,new ea(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,a){pe("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${a}}`);let s=this.tensorTrackersById.get(t);if(!s)throw new Error("Tensor not found.");return s.ensureTensor(e,r,i,a)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){pe("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let a=this.getMLContext(e),s=Xr(),o=new Jr({sessionId:e,context:a,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(s,new ea(this,o)),this.externalTensors.add(o),s}async getCachedTensor(e,t,r,i,a,s,o){let u=this.getMLContext(e);for(let[p,f]of this.freeTensors.entries())if(f.canReuseTensor(u,t,r)){pe("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:""} shape: ${r}`);let h=this.freeTensors.splice(p,1)[0];return h.sessionId=e,h}pe("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:""} shape: ${r}}`);let d=await u.createTensor({dataType:o??t,shape:r,dimensions:r,usage:i,writable:a,readable:s});return new Jr({sessionId:e,context:u,tensor:d,dataType:t,shape:r,fallbackDataType:o})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},tp=(...e)=>new oo(...e)}),oi,uo,ip,ug=L(()=>{ie(),Ut(),ep(),og(),ct(),oi=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),uo=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((a,s)=>a===i[s]&&e[a]===t[a])},ip=class{constructor(e){this.tensorManager=tp(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,ln(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){pe("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){pe("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)pe("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>uo(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(a=>a.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){pe("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,a){let s=oi.get(r);if(!s)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,s,i,a)}async createTemporaryTensor(e,t,r){pe("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=oi.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let a=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,a,i,r,!1);let s=this.temporarySessionTensorIds.get(e);return s?s.push(a):this.temporarySessionTensorIds.set(e,[a]),a}uploadTensor(e,t){if(!be().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");pe("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return dn(r,t)}}registerMLTensor(e,t,r,i){let a=oi.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);let s=this.tensorManager.registerTensor(e,t,a,i);return pe("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${a}, dimensions: ${i}} -> {tensorId: ${s}}`),s}registerMLConstant(e,t,r,i,a,s,o=!1){if(!s)throw new Error("External mounted files are not available.");let u=e;e.startsWith("./")&&(u=e.substring(2));let d=s.get(u);if(!d)throw new Error(`File with name ${u} not found in preloaded files.`);if(t+r>d.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let p=d.slice(t,t+r).buffer,f;switch(a.dataType){case"float32":f=new Float32Array(p);break;case"float16":f=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(p):new Uint16Array(p);break;case"int32":f=new Int32Array(p);break;case"uint32":f=new Uint32Array(p);break;case"int64":if(o){let h=Pa(new Uint8Array(p),"int64");f=new Int32Array(h.buffer),a.dataType="int32"}else f=new BigInt64Array(p);break;case"uint64":f=new BigUint64Array(p);break;case"int8":f=new Int8Array(p);break;case"int4":case"uint4":case"uint8":f=new Uint8Array(p);break;default:throw new Error(`Unsupported data type: ${a.dataType} in creating WebNN Constant from external data.`)}return pe("verbose",()=>`[WebNN] registerMLConstant {dataType: ${a.dataType}, shape: ${a.shape}}} ${o?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),i.constant(a,f)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=this.mlContextBySessionId.get(e),a=oi.get(Rt(t));return typeof a>"u"?!1:r?!!i?.opSupportLimits().input.dataTypes.includes(a):!!i?.opSupportLimits().output.dataTypes.includes(a)}flush(){}}}),pn=L(()=>{}),ta,qi,ji,lo,po,ia,Ua,co,rp,lg=L(()=>{ct(),pn(),ta=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),qi=[],ji=e=>Math.ceil(Number(e)/16)*16,lo=e=>{for(let t=0;t<qi.length;t++){let r=qi[t];if(e<=r)return r}return Math.ceil(e/16)*16},po=1,ia=()=>po++,Ua=async(e,t,r,i)=>{let a=ji(r),s=e.device.createBuffer({size:a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=e.getCommandEncoder();e.endComputePass(),o.copyBufferToBuffer(t,0,s,0,a),e.flush(),await s.mapAsync(GPUMapMode.READ);let u=s.getMappedRange();if(i){let d=i();return d.set(new Uint8Array(u,0,r)),d}else return new Uint8Array(u.slice(0,r))}finally{s.destroy()}},co=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of ta)qi.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,a=t.byteLength,s=ji(a),o=this.storageCache.get(e);if(!o)throw new Error("gpu data for uploading does not exist");if(Number(o.originalSize)!==a)throw new Error(`inconsistent data size. gpu data size=${o.originalSize}, data size=${a}`);let u=this.backend.device.createBuffer({mappedAtCreation:!0,size:s,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),d=u.getMappedRange();new Uint8Array(d).set(new Uint8Array(r,i,a)),u.unmap();let p=this.backend.device.createCommandEncoder();p.copyBufferToBuffer(u,0,o.gpuData.buffer,0,s),this.backend.device.queue.submit([p.finish()]),u.destroy(),pe("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let a=ji(r.originalSize),s=this.backend.getCommandEncoder();this.backend.endComputePass(),s.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,a)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return pe("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=ia();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),pe("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),pe("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=lo(e),i,a=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,s=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(a||s){let u=(a?this.freeBuffers:this.freeUniformBuffers).get(r);u?u.length>0?i=u.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let o={id:ia(),type:0,buffer:i};return this.storageCache.set(o.id,{gpuData:o,originalSize:Number(e)}),pe("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${o.id}`),o}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return pe("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Ua(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=ta.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(pe("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},rp=(...e)=>new co(...e)}),fo,me,Ce=L(()=>{fo=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},me=e=>new fo(e)}),Zt,Vi,Ee,Oe,J,Te,La,Ht,xt,Y,ui,M,Z,ap,cn,ho,np,ue=L(()=>{ie(),se(),Zt=64,Vi=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ee=(e,t=1)=>{let r=Vi(e,t);return typeof r=="string"?r:r[0]},Oe=(e,t=1)=>{let r=Vi(e,t);return typeof r=="string"?r:r[1]},J=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:O.computeStrides(r)})}),t},Te=e=>e%4===0?4:e%2===0?2:1,La=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Ht=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,xt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Y=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,ui=(e,t,r,i,a)=>{let s=typeof r=="number",o=s?r:r.length,u=[...new Array(o).keys()],d=o<2?"u32":o<=4?`vec${o}<u32>`:`array<u32, ${o}>`,p=Vi(t,a),f=typeof p=="string"?p:p[1],h=typeof p=="string"?p:p[0],g={indices:d,value:f,storage:h,tensor:t},y=U=>typeof U=="string"?U:`${U}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},w=s?"uniforms.":"",x=`${w}${e}_shape`,v=`${w}${e}_strides`,$="";for(let U=0;U<o-1;U++)$+=`
    let dim${U} = current / ${Y(v,U,o)};
    let rest${U} = current % ${Y(v,U,o)};
    indices[${U}] = dim${U};
    current = rest${U};
    `;$+=`indices[${o-1}] = current;`;let k=o<2?"":`
  fn o2i_${e}(offset: u32) -> ${g.indices} {
    var indices: ${g.indices};
    var current = offset;
    ${$}
    return indices;
  }`,T=U=>(_.offsetToIndices=!0,o<2?U:`o2i_${e}(${U})`),S=[];if(o>=2)for(let U=o-1;U>=0;U--)S.push(`${Y(v,U,o)} * (indices[${U}])`);let z=o<2?"":`
  fn i2o_${e}(indices: ${g.indices}) -> u32 {
    return ${S.join("+")};
  }`,E=U=>(_.indicesToOffset=!0,o<2?U:`i2o_${e}(${U})`),A=(...U)=>o===0?"0u":`${g.indices}(${U.map(y).join(",")})`,P=(U,q)=>o<2?`${U}`:`${Y(U,q,o)}`,j=(U,q,re)=>o<2?`${U}=${re};`:`${Y(U,q,o)}=${re};`,G={},Q=(U,q)=>{_.broadcastedIndicesToOffset=!0;let re=`${q.name}broadcastedIndicesTo${e}Offset`;if(re in G)return`${re}(${U})`;let ce=[];for(let N=o-1;N>=0;N--){let de=q.indicesGet("outputIndices",N+q.rank-o);ce.push(`${P(v,N)} * (${de} % ${P(x,N)})`)}return G[re]=`fn ${re}(outputIndices: ${q.type.indices}) -> u32 {
             return ${ce.length>0?ce.join("+"):"0u"};
           }`,`${re}(${U})`},ae=(U,q)=>(()=>{if(g.storage===g.value)return`${e}[${U}]=${q};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${U}]=vec2<u32>(u32(${q}), select(0u, 0xFFFFFFFFu, ${q} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${U}]=vec2<u32>(u32(${q}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${U}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${q}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),V=U=>(()=>{if(g.storage===g.value)return`${e}[${U}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${U}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${U}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${U}] & 0xFFu), bool(${e}[${U}] & 0xFF00u), bool(${e}[${U}] & 0xFF0000u), bool(${e}[${U}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),oe=o<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${f} {
    return ${V(`i2o_${e}(indices)`)};
  }`,ee=o<2?"":(()=>{let U=u.map(re=>`d${re}: u32`).join(", "),q=u.map(re=>`d${re}`).join(", ");return`
  fn get_${e}(${U}) -> ${f} {
    return get_${e}ByIndices(${A(q)});
  }`})(),F=(...U)=>{if(U.length!==o)throw new Error(`indices length must be ${o}`);let q=U.map(y).join(",");return o===0?V("0u"):o===1?V(q[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}(${q})`)},ne=U=>o<2?V(U):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}ByIndices(${U})`),H=o<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${f}) {
    ${ae(`i2o_${e}(indices)`,"value")}
  }`,_e=o<2?"":(()=>{let U=u.map(re=>`d${re}: u32`).join(", "),q=u.map(re=>`d${re}`).join(", ");return`
  fn set_${e}(${U}, value: ${f}) {
    set_${e}ByIndices(${A(q)}, value);
  }`})();return{impl:()=>{let U=[],q=!1;return _.offsetToIndices&&(U.push(k),q=!0),_.indicesToOffset&&(U.push(z),q=!0),_.broadcastedIndicesToOffset&&(Object.values(G).forEach(re=>U.push(re)),q=!0),_.set&&(U.push(_e),q=!0),_.setByIndices&&(U.push(H),q=!0),_.get&&(U.push(ee),q=!0),_.getByIndices&&(U.push(oe),q=!0),!s&&q&&U.unshift(`const ${x} = ${g.indices}(${r.join(",")});`,`const ${v} = ${g.indices}(${O.computeStrides(r).join(",")});`),U.join(`
`)},type:g,offsetToIndices:T,indicesToOffset:E,broadcastedIndicesToOffset:Q,indices:A,indicesGet:P,indicesSet:j,set:(...U)=>{if(U.length!==o+1)throw new Error(`indices length must be ${o}`);let q=U[o];if(typeof q!="string")throw new Error("value must be string");let re=U.slice(0,o).map(y).join(",");return o===0?ae("0u",q):o===1?ae(re[0],q):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}(${re}, ${q})`)},setByOffset:ae,setByIndices:(U,q)=>o<2?ae(U,q):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}ByIndices(${U}, ${q});`),get:F,getByOffset:V,getByIndices:ne,usage:i,name:e,strides:v,shape:x,rank:o}},M=(e,t,r,i=1)=>ui(e,t,r,"input",i),Z=(e,t,r,i=1)=>ui(e,t,r,"output",i),ap=(e,t,r)=>ui(e,t,r,"atomicOutput",1),cn=(e,t,r,i=1)=>ui(e,t,r,"internal",i),ho=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Zt){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let a=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,s=a?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,o=a?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${s}) {
    ${o}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let a=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${a}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},np=(e,t)=>new ho(e,t)}),mo,ra,go,yo,_o,bo,Le,sp,op,Tt=L(()=>{ie(),se(),Ce(),ue(),mo=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},ra=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),go=(e,t)=>O.sortBasedOnPerm(e,ra(e.length,t)),yo=(e,t,r,i)=>{let a=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let s=0;s<t;++s)a+=`a[${e[s]}]=i[${s}];`;return a+="return a;}"},_o=(e,t)=>{let r=[],i=[];for(let a=0;a<e.length;++a)e[a]!==1&&r.push(e[a]),e[t[a]]!==1&&i.push(t[a]);return{newShape:r,newPerm:i}},bo=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},Le=(e,t)=>{let r=e.dataType,i=e.dims.length,a=ra(i,t),s=go(e.dims,a),o=e.dims,u=s,d=i<2||bo(a,e.dims),p;if(d)return p=_=>{let w=M("input",r,o,4),x=Z("output",r,u,4);return`
  ${_.registerUniform("output_size","u32").declareVariables(w,x)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:p};let{newShape:f,newPerm:h}=_o(e.dims,a),g=O.areEqual(h,[2,3,1]),y=O.areEqual(h,[3,1,2]);if(f.length===2||g||y){o=g?[f[0],f[1]*f[2]]:y?[f[0]*f[1],f[2]]:f,u=[o[1],o[0]];let _=16;return p=w=>{let x=M("a",r,o.length),v=Z("output",r,u.length);return`
  ${w.registerUniform("output_size","u32").declareVariables(x,v)}
  var<workgroup> tile : array<array<${v.type.value}, ${_+1}>, ${_}>;
  ${w.mainStart([_,_,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${_} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${_}u + local_id.x;
    let input_row = workgroup_id_x * ${_}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${x.getByIndices(`${x.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${_}u + local_id.x;
    let output_row = workgroup_id_y * ${_}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${v.setByIndices(`${v.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let w=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(u[1]/_),y:Math.ceil(u[0]/_)},programUniforms:[{type:12,data:w},...J(o,u)]}},getShaderSource:p}}return p=_=>{let w=M("a",r,o.length),x=Z("output",r,u.length);return`
  ${_.registerUniform("output_size","u32").declareVariables(w,x)}

  ${yo(a,i,w,x)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",w.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let _=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...J(o,u)]}},getShaderSource:p}},sp=(e,t)=>{mo(e.inputs,t.perm),e.compute(Le(e.inputs[0],t.perm))},op=e=>me({perm:e.perm})}),wo,$o,vo,xo,To,Co,ko,So,Io,Eo,Ge,up,lp,dp,pp,cp,fp,hp,mp,gp,yp,dg=L(()=>{ie(),se(),ue(),fn(),Tt(),wo={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},$o={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},vo={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},xo={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},To=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},Co=(e,t)=>{let r=[],i=e.length;for(let s=0;s<i;s++)t.indexOf(s)===-1&&r.push(e[s]);let a=t.map(s=>e[s]);return[r,a]},ko=(e,t)=>{let r=e.length+t.length,i=[],a=0;for(let s=0;s<r;s++)t.indexOf(s)===-1?i.push(e[a++]):i.push(1);return i},So=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Io=(e,t)=>{let r=[];if(!So(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},Eo=(e,t,r,i,a,s,o)=>{let u=r[0].dims,d=O.size(s),p=O.size(o),f=M("_A",r[0].dataType,u),h=Z("output",a,s),g=64;d===1&&(g=256);let y=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,_=w=>`
        ${w.registerUniform("reduceSize","u32").declareVariables(f,h)}
        ${y}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${w.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${vo[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${wo[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${$o[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${h.setByOffset("outputIndex",`${i==="mean"?`${h.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${h.type.storage}(${xo[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:d},programUniforms:[{type:12,data:p}]})}},Ge=(e,t,r,i)=>{let a=e.inputs.length===1?r:Wa(e.inputs,r),s=a.axes;s.length===0&&!a.noopWithEmptyAxes&&(s=e.inputs[0].dims.map((y,_)=>_));let o=O.normalizeAxes(s,e.inputs[0].dims.length),u=o,d=e.inputs[0],p=Io(u,e.inputs[0].dims.length);p.length>0&&(d=e.compute(Le(e.inputs[0],p),{inputs:[0],outputs:[-1]})[0],u=To(u.length,d.dims.length));let[f,h]=Co(d.dims,u),g=f;a.keepDims&&(g=ko(f,o)),e.compute(Eo(t,a.cacheKey,[d],i,e.inputs[0].dataType,g,h),{inputs:[d]})},up=(e,t)=>{Ge(e,"ReduceMeanShared",t,"mean")},lp=(e,t)=>{Ge(e,"ReduceL1Shared",t,"l1")},dp=(e,t)=>{Ge(e,"ReduceL2Shared",t,"l2")},pp=(e,t)=>{Ge(e,"ReduceLogSumExpShared",t,"logSumExp")},cp=(e,t)=>{Ge(e,"ReduceMaxShared",t,"max")},fp=(e,t)=>{Ge(e,"ReduceMinShared",t,"min")},hp=(e,t)=>{Ge(e,"ReduceProdShared",t,"prod")},mp=(e,t)=>{Ge(e,"ReduceSumShared",t,"sum")},gp=(e,t)=>{Ge(e,"ReduceSumSquareShared",t,"sumSquare")},yp=(e,t)=>{Ge(e,"ReduceLogSumShared",t,"logSum")}}),He,zo,rr,Wa,Fe,Ao,Oo,Ro,Bo,Mo,No,Do,Po,Uo,Lo,Ke,_p,bp,wp,$p,vp,xp,Tp,Cp,kp,Sp,fn=L(()=>{ie(),se(),Ce(),ue(),dg(),He=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},zo=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],rr=(e,t,r,i,a,s,o=!1,u=!1)=>{let d=[],p=r[0].dims,f=p.length,h=O.normalizeAxes(a,f),g=!u&&h.length===0;p.forEach((w,x)=>{g||h.indexOf(x)>=0?o&&d.push(1):d.push(w)});let y=d.length,_=O.size(d);return{name:e,shaderCache:t,getShaderSource:w=>{let x=[],v=M("_A",r[0].dataType,f),$=Z("output",s,y),k=i(v,$,h),T=k[2];for(let S=0,z=0;S<f;S++)g||h.indexOf(S)>=0?(o&&z++,T=`for(var j${S}: u32 = 0; j${S} < ${p[S]}; j${S}++) {
                  ${k[2].includes("last_index")?`let last_index = j${S};`:""}
                  ${v.indicesSet("input_indices",S,`j${S}`)}
                  ${T}
                }`):(x.push(`${v.indicesSet("input_indices",S,$.indicesGet("output_indices",z))};`),z++);return`

        ${w.registerUniform("output_size","u32").declareVariables(v,$)}

        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${v.type.indices};
          let output_indices = ${$.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${k[0]}       // init ops for reduce max/min
          ${k[1]}
          ${T}
          ${k[3]}
          ${k.length===4?$.setByOffset("global_idx","value"):k.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:d,dataType:s}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...J(p,d)]})}},Wa=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),me({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Fe=(e,t,r,i)=>{let a=e.inputs,s=a.length===1?r:Wa(a,r);e.compute(rr(t,{hint:s.cacheKey,inputDependencies:["rank"]},[a[0]],s.noopWithEmptyAxes&&s.axes.length===0?zo:i,s.axes,a[0].dataType,s.keepDims,s.noopWithEmptyAxes),{inputs:[0]})},Ao=(e,t)=>{He(e.inputs),Fe(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Oo=(e,t)=>{He(e.inputs),Fe(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Ro=(e,t)=>{He(e.inputs),Fe(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Bo=(e,t)=>{He(e.inputs),Fe(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Mo=(e,t)=>{He(e.inputs),Fe(e,"ReduceMax",t,(r,i,a)=>{let s=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(r.indicesSet("input_indices",o,0));return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},No=(e,t)=>{He(e.inputs),Fe(e,"ReduceMean",t,(r,i,a)=>{let s=1;for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&(s*=e.inputs[0].dims[o]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${s});`]})},Do=(e,t)=>{He(e.inputs),Fe(e,"ReduceMin",t,(r,i,a)=>{let s=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Po=(e,t)=>{He(e.inputs),Fe(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},Uo=(e,t)=>{He(e.inputs),Fe(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Lo=(e,t)=>{He(e.inputs),Fe(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Ke=(e,t,r)=>{if(t.length===0)return r;let i=1,a=1;for(let s=0;s<t.length;s++)t.indexOf(s)===-1?i*=e[s]:a*=e[s];return a<32&&i>1024},_p=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?No(e,t):up(e,t)},bp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Oo(e,t):lp(e,t)},wp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ro(e,t):dp(e,t)},$p=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Bo(e,t):pp(e,t)},vp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Mo(e,t):cp(e,t)},xp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Do(e,t):fp(e,t)},Tp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Po(e,t):hp(e,t)},Cp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Uo(e,t):mp(e,t)},kp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Lo(e,t):gp(e,t)},Sp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ao(e,t):yp(e,t)}}),aa,Ip,Ep,qa,pg=L(()=>{ie(),Ce(),fn(),aa=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Ip=(e,t)=>{aa(e.inputs);let r=(i,a,s)=>{let o=[];for(let u=0;u<i.rank;u++)(s.indexOf(u)>=0||s.length===0)&&o.push(`input_indices[${u}] = 0;`);return[`${o.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(rr("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Ep=(e,t)=>{aa(e.inputs);let r=(i,a,s)=>{let o=[];for(let u=0;u<i.rank;u++)(s.indexOf(u)>=0||s.length===0)&&o.push(`input_indices[${u}] = 0;`);return[`${o.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(rr("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},qa=e=>me(e)}),Wo,Gi,qo,jo,Vo,Ci,Go,zp,hn=L(()=>{ie(),se(),pn(),ue(),Wo=(e,t)=>{let r=e[0],i=e[1],a=e[2],s=e[3],o=e[4],u=e[5];if(o&&u)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let d=r.dims[0],p=r.dims[1],f=r.dims[2];if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(a.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let h=a.dims[0]/3,g=h,y=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let k of t.qkvHiddenSizes)if(k%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");h=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],y=t.qkvHiddenSizes[2]}let _=p;if(h!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(a.dims[0]!==h+g+y)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let w=0;if(o){if(g!==y)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(o.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(o.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(o.dims[1]!==d)throw new Error('Input "past" second dimension must be batch_size');if(o.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(o.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(w=o.dims[3])}let x=_+w,v=-1,$=0;if(s)throw new Error("Mask not supported");if(o)throw new Error("past is not supported");if(u){if(u.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(u.dims[0]!==d||u.dims[1]!==t.numHeads||u.dims[2]!==p||u.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:p,pastSequenceLength:w,kvSequenceLength:_,totalSequenceLength:x,maxSequenceLength:v,inputHiddenSize:f,hiddenSize:h,vHiddenSize:y,headSize:Math.floor(h/t.numHeads),vHeadSize:Math.floor(y/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Gi=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,qo=(e,t,r,i,a,s,o,u)=>{let d=Te(o?1:s),p=64,f=s/d;f<p&&(p=32);let h=Math.ceil(s/d/p),g=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:f},{type:12,data:h}],y=Ee(e.dataType,d),_=Oe(1,d),w=["type"];o&&w.push("type"),u&&w.push("type");let x=v=>{let $=Z("x",e.dataType,e.dims,d),k=[$],T=o?M("seq_lens",o.dataType,o.dims):void 0;T&&k.push(T);let S=u?M("total_sequence_length_input",u.dataType,u.dims):void 0;S&&k.push(S);let z=Oe(e.dataType),E=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${p}>;
  var<workgroup> thread_sum: array<f32, ${p}>;
  ${v.registerUniforms(E).declareVariables(...k)}
  ${v.mainStart([p,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Gi(T,S,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${p}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${o?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${_}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${_}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(d){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${p}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${_}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${_}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(d){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${p}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${$.type.value}(${z}(1.0) / ${z}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${$.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${o?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${$.type.value}(${z}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${p};${y};${d}`,inputDependencies:w},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:a,z:t*r},programUniforms:g})}},jo=(e,t,r,i,a,s,o,u,d)=>{let p=o+s.kvSequenceLength,f=[s.batchSize,s.numHeads,s.sequenceLength,p],h=e>1&&i,g=s.kvNumHeads?s.kvNumHeads:s.numHeads,y=h?[s.batchSize,g,p,s.headSize]:void 0,_=s.nReps?s.nReps:1,w=s.scale===0?1/Math.sqrt(s.headSize):s.scale,x=Te(s.headSize),v=s.headSize/x,$=12,k={x:Math.ceil(p/$),y:Math.ceil(s.sequenceLength/$),z:s.batchSize*s.numHeads},T=[{type:12,data:s.sequenceLength},{type:12,data:v},{type:12,data:p},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:1,data:w},{type:12,data:o},{type:12,data:s.kvSequenceLength},{type:12,data:_}],S=h&&i&&O.size(i.dims)>0,z=["type","type"];S&&z.push("type"),a&&z.push("type"),u&&z.push("type"),d&&z.push("type");let E=[{dims:f,dataType:t.dataType,gpuDataType:0}];h&&E.push({dims:y,dataType:t.dataType,gpuDataType:0});let A=P=>{let j=M("q",t.dataType,t.dims,x),G=M("key",r.dataType,r.dims,x),Q=[j,G];if(S){let H=M("past_key",i.dataType,i.dims,x);Q.push(H)}a&&Q.push(M("attention_bias",a.dataType,a.dims));let ae=u?M("seq_lens",u.dataType,u.dims):void 0;ae&&Q.push(ae);let V=d?M("total_sequence_length_input",d.dataType,d.dims):void 0;V&&Q.push(V);let oe=Z("output",t.dataType,f),ee=[oe];h&&ee.push(Z("present_key",t.dataType,y,x));let F=Oe(1,x),ne=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;

  var<workgroup> tileQ: array<${j.type.storage}, ${$*$}>;
  var<workgroup> tileK: array<${j.type.storage}, ${$*$}>;
  ${P.registerUniforms(ne).declareVariables(...Q,...ee)}
  ${P.mainStart([$,$,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Gi(ae,V,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${S&&h?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${h?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${F}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${S&&h?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${h?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${F}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${oe.type.value} (sum * uniforms.alpha) + ${a?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${a!==void 0};${i!==void 0};${e}`,inputDependencies:z},getRunData:()=>({outputs:E,dispatchGroup:k,programUniforms:T}),getShaderSource:A}},Vo=(e,t,r,i,a,s,o=void 0,u=void 0)=>{let d=s+a.kvSequenceLength,p=a.nReps?a.nReps:1,f=a.vHiddenSize*p,h=e>1&&i,g=a.kvNumHeads?a.kvNumHeads:a.numHeads,y=h?[a.batchSize,g,d,a.headSize]:void 0,_=[a.batchSize,a.sequenceLength,f],w=12,x={x:Math.ceil(a.vHeadSize/w),y:Math.ceil(a.sequenceLength/w),z:a.batchSize*a.numHeads},v=[{type:12,data:a.sequenceLength},{type:12,data:d},{type:12,data:a.vHeadSize},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:12,data:f},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:p}],$=h&&i&&O.size(i.dims)>0,k=["type","type"];$&&k.push("type"),o&&k.push("type"),u&&k.push("type");let T=[{dims:_,dataType:t.dataType,gpuDataType:0}];h&&T.push({dims:y,dataType:t.dataType,gpuDataType:0});let S=z=>{let E=M("probs",t.dataType,t.dims),A=M("v",r.dataType,r.dims),P=[E,A];$&&P.push(M("past_value",i.dataType,i.dims));let j=o?M("seq_lens",o.dataType,o.dims):void 0;o&&P.push(j);let G=u?M("total_sequence_length_input",u.dataType,u.dims):void 0;u&&P.push(G);let Q=[Z("output",t.dataType,_)];h&&Q.push(Z("present_value",t.dataType,y));let ae=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;
  var<workgroup> tileQ: array<${E.type.value}, ${w*w}>;
  var<workgroup> tileV: array<${E.type.value}, ${w*w}>;
  ${z.registerUniforms(ae).declareVariables(...P,...Q)}
  ${z.mainStart([w,w,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${p===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${p===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Gi(j,G,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${$&&h?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${h?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${E.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${$&&h?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${h?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:k},getRunData:()=>({outputs:T,dispatchGroup:x,programUniforms:v}),getShaderSource:S}},Ci=(e,t,r,i,a,s,o,u,d,p,f=void 0,h=void 0)=>{let g=Math.min(e.outputCount,1+(o?1:0)+(u?1:0)),y=g>1?p.pastSequenceLength:0,_=y+p.kvSequenceLength,w=d&&O.size(d.dims)>0?d:void 0,x=[t,r];g>1&&o&&O.size(o.dims)>0&&x.push(o),w&&x.push(w),f&&x.push(f),h&&x.push(h);let v=e.compute(jo(g,t,r,o,w,p,y,f,h),{inputs:x,outputs:g>1?[-1,1]:[-1]})[0];e.compute(qo(v,p.batchSize,p.numHeads,y,p.sequenceLength,_,f,h),{inputs:f&&h?[v,f,h]:[v],outputs:[]});let $=[v,i];g>1&&u&&O.size(u.dims)>0&&$.push(u),f&&$.push(f),h&&$.push(h),e.compute(Vo(g,v,i,u,p,y,f,h),{inputs:$,outputs:g>1?[0,2]:[0]})},Go=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,a=t.inputHiddenSize,s=t.headSize,o=12,u={x:Math.ceil(t.headSize/o),y:Math.ceil(t.sequenceLength/o),z:t.batchSize*t.numHeads},d=[e.inputs[0],e.inputs[1],e.inputs[2]],p=[{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=h=>{let g=Z("output_q",d[0].dataType,r),y=Z("output_k",d[0].dataType,r),_=Z("output_v",d[0].dataType,r),w=M("input",d[0].dataType,d[0].dims),x=M("weight",d[1].dataType,d[1].dims),v=M("bias",d[2].dataType,d[2].dims),$=w.type.storage,k=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${o}u;
  var<workgroup> tileInput: array<${$}, ${o*o}>;
  var<workgroup> tileWeightQ: array<${$}, ${o*o}>;
  var<workgroup> tileWeightK: array<${$}, ${o*o}>;
  var<workgroup> tileWeightV: array<${$}, ${o*o}>;
  ${h.registerUniforms(k).declareVariables(w,x,v,g,y,_)}
  ${h.mainStart([o,o,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${$}(0);
    var valueK = ${$}(0);
    var valueV = ${$}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:u,programUniforms:p}),getShaderSource:f},{inputs:d,outputs:[-1,-1,-1]})},zp=(e,t)=>{let r=Wo(e.inputs,t),[i,a,s]=Go(e,r);return Ci(e,i,a,s,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Ho,Fo,Ko,Ap,cg=L(()=>{Ve(),ie(),se(),Ce(),ue(),Ho=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,a,s)=>{let o=a.length;if(o!==i.length)throw new Error(`${s}: num dimensions != ${o}`);a.forEach((u,d)=>{if(u!==i[d])throw new Error(`${s}: dim[${d}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},Fo=(e,t)=>{let{epsilon:r,spatial:i,format:a}=t,s=e[0].dims,o=i?Te(s[s.length-1]):1,u=a==="NHWC"&&s.length>1?o:1,d=O.size(s)/o,p=i,f=p?s.length:s,h=M("x",e[0].dataType,e[0].dims,o),g=M("scale",e[1].dataType,e[1].dims,u),y=M("bias",e[2].dataType,e[2].dims,u),_=M("inputMean",e[3].dataType,e[3].dims,u),w=M("inputVar",e[4].dataType,e[4].dims,u),x=Z("y",e[0].dataType,f,o),v=()=>{let k="";if(i)k=`let cOffset = ${s.length===1?"0u":a==="NHWC"?`outputIndices[${s.length-1}] / ${o}`:"outputIndices[1]"};`;else if(a==="NCHW")k=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{k=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${s.length-1}];`;for(let T=1;T<g.rank;T++)k+=`cIndices[${T}] = outputIndices[${T}];`;k+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return k},$=k=>`
  const epsilon = ${r};
  ${k.registerUniform("outputSize","u32").declareVariables(h,g,y,_,w,x)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${o}`)};
    ${v()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${y.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${w.getByOffset("cOffset")};
    let x = ${h.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${o}`,inputDependencies:p?["rank","type","type","type","type"]:void 0},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p?[{type:12,data:d},...J(s)]:[{type:12,data:d}]})}},Ko=e=>me(e),Ap=(e,t)=>{let{inputs:r,outputCount:i}=e,a=Ko({...t,outputCount:i});if(we.webgpu.validateInputContent&&Ho(r,a),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Fo(r,a))}}),Zo,Yo,Op,fg=L(()=>{se(),ue(),Zo=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Yo=e=>{let t=e[0].dims,r=e[0].dims[2],i=O.size(t)/4,a=e[0].dataType,s=M("input",a,t,4),o=M("bias",a,[r],4),u=M("residual",a,t,4),d=Z("output",a,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:p=>`
  const channels = ${r}u / 4;
  ${p.declareVariables(s,o,u,d)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${s.getByOffset("global_idx")}
      + ${o.getByOffset("global_idx % channels")} + ${u.getByOffset("global_idx")};
    ${d.setByOffset("global_idx","value")}
  }`}},Op=e=>{Zo(e.inputs),e.compute(Yo(e.inputs))}}),Xo,fe,Rp,Bp,Mp,Np,Dp,Pp,Up,Lp,Wp,Qo,qp,jp,Vp,Gp,_i,Hp,Ji,Fp,Kp,Zp,Yp,Xp,Qp,Jp,ec,tc,ic,rc,ac,nc,sc,oc,uc,na,lc,ja,Va,dc,pc,cc,Jo,eu,fc,mn=L(()=>{ie(),se(),Ce(),ue(),Xo=(e,t,r,i,a,s,o)=>{let u=Math.ceil(t/4),d="";typeof a=="string"?d=`${a}(a)`:d=a("a");let p=M("inputData",r,[u],4),f=Z("outputData",i,[u],4),h=[{name:"vec_size",type:"u32"}];return o&&h.push(...o),`
      ${e.registerUniforms(h).declareVariables(p,f)}

  ${s??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",d)}
  }`},fe=(e,t,r,i,a,s=e.dataType,o,u)=>{let d=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return o&&d.push(...o),{name:t,shaderCache:{hint:a,inputDependencies:["type"]},getShaderSource:p=>Xo(p,O.size(e.dims),e.dataType,s,r,i,u),getRunData:p=>({outputs:[{dims:e.dims,dataType:s}],dispatchGroup:{x:Math.ceil(O.size(p[0].dims)/64/4)},programUniforms:d})}},Rp=e=>{e.compute(fe(e.inputs[0],"Abs","abs"))},Bp=e=>{e.compute(fe(e.inputs[0],"Acos","acos"))},Mp=e=>{e.compute(fe(e.inputs[0],"Acosh","acosh"))},Np=e=>{e.compute(fe(e.inputs[0],"Asin","asin"))},Dp=e=>{e.compute(fe(e.inputs[0],"Asinh","asinh"))},Pp=e=>{e.compute(fe(e.inputs[0],"Atan","atan"))},Up=e=>{e.compute(fe(e.inputs[0],"Atanh","atanh"))},Lp=e=>me(e),Wp=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(fe(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Qo=e=>{let t,r,i=e.length>=2&&e[1].data!==0,a=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=a?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=a?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return me({min:t,max:r})},qp=(e,t)=>{let r=t||Qo(e.inputs),i=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Clip",a=>`clamp(${a}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},jp=e=>{e.compute(fe(e.inputs[0],"Ceil","ceil"))},Vp=e=>{e.compute(fe(e.inputs[0],"Cos","cos"))},Gp=e=>{e.compute(fe(e.inputs[0],"Cosh","cosh"))},_i=e=>me(e),Hp=(e,t)=>{let r=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Ji=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Fp=e=>{let t=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Ji(t)))},Kp=e=>{e.compute(fe(e.inputs[0],"Exp","exp"))},Zp=e=>{e.compute(fe(e.inputs[0],"Floor","floor"))},Yp=e=>{let t=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Ji(t)))},Xp=(e,t)=>{let r=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Qp=e=>{e.compute(fe(e.inputs[0],"Not",t=>`!${t}`))},Jp=e=>{e.compute(fe(e.inputs[0],"Neg",t=>`-${t}`))},ec=e=>{e.compute(fe(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},tc=e=>{let t=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},ic=e=>{e.compute(fe(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},rc=e=>me(e),ac=(e,t)=>{let r=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},nc=e=>{e.compute(fe(e.inputs[0],"Sin","sin"))},sc=e=>{e.compute(fe(e.inputs[0],"Sinh","sinh"))},oc=e=>{e.compute(fe(e.inputs[0],"Sqrt","sqrt"))},uc=e=>{e.compute(fe(e.inputs[0],"Tan","tan"))},na=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,lc=e=>{e.compute(fe(e.inputs[0],"Tanh",na))},ja=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${na("v")};
}
`,Va=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,dc=e=>{let t=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"FastGelu",Va,ja(t),void 0,e.inputs[0].dataType))},pc=(e,t)=>{let r=Oe(e.inputs[0].dataType);return e.compute(fe(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},cc=e=>{e.compute(fe(e.inputs[0],"Log","log"))},Jo=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,eu=e=>`quick_gelu_impl(${e})`,fc=(e,t)=>{let r=Oe(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"QuickGelu",eu,Jo(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),tu,iu,hc,hg=L(()=>{se(),ue(),mn(),tu=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},iu=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=M("input",e[0].dataType,e[0].dims,4),i=M("bias",e[0].dataType,[e[0].dims[2]],4),a=Z("output",e[0].dataType,t,4),s=O.size(t)/4,o=Ee(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:u=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${u.declareVariables(r,i,a)}

  ${Ji(o)}

  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${a.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},hc=e=>{tu(e.inputs),e.compute(iu(e.inputs))}}),ru,au,Ze,mc,gc,yc,_c,bc,wc,$c,vc,xc,Tc,mg=L(()=>{ie(),se(),ue(),ru=(e,t,r,i,a,s,o,u,d,p,f,h)=>{let g,y;typeof u=="string"?g=y=($,k)=>`${u}((${$}),(${k}))`:typeof u=="function"?g=y=u:(g=u.scalar,y=u.vector);let _=Z("outputData",f,i.length,4),w=M("aData",d,t.length,4),x=M("bData",p,r.length,4),v;if(a)if(s){let $=O.size(t)===1,k=O.size(r)===1,T=t.length>0&&t[t.length-1]%4===0,S=r.length>0&&r[r.length-1]%4===0;$||k?v=_.setByOffset("global_idx",y($?`${w.type.value}(${w.getByOffset("0")}.x)`:w.getByOffset("global_idx"),k?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):v=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${w.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",y(o||T?w.getByOffset("offsetA / 4u"):`${w.type.value}(${w.getByOffset("offsetA / 4u")}[offsetA % 4u])`,o||S?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else v=_.setByOffset("global_idx",y(w.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!s)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let $=(k,T,S="")=>{let z=`aData[indexA${T}][componentA${T}]`,E=`bData[indexB${T}][componentB${T}]`;return`
            let outputIndices${T} = ${_.offsetToIndices(`global_idx * 4u + ${T}u`)};
            let offsetA${T} = ${w.broadcastedIndicesToOffset(`outputIndices${T}`,_)};
            let offsetB${T} = ${x.broadcastedIndicesToOffset(`outputIndices${T}`,_)};
            let indexA${T} = offsetA${T} / 4u;
            let indexB${T} = offsetB${T} / 4u;
            let componentA${T} = offsetA${T} % 4u;
            let componentB${T} = offsetB${T} % 4u;
            ${k}[${T}] = ${S}(${g(z,E)});
          `};f===9?v=`
            var data = vec4<u32>(0);
            ${$("data",0,"u32")}
            ${$("data",1,"u32")}
            ${$("data",2,"u32")}
            ${$("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:v=`
            ${$("outputData[global_idx]",0)}
            ${$("outputData[global_idx]",1)}
            ${$("outputData[global_idx]",2)}
            ${$("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(w,x,_)}

        ${h??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${v}
      }`},au=(e,t,r,i,a,s,o=r.dataType)=>{let u=r.dims.map(w=>Number(w)??1),d=i.dims.map(w=>Number(w)??1),p=!O.areEqual(u,d),f=u,h=O.size(u),g=!1,y=!1,_=[p];if(p){let w=Kt.calcShape(u,d,!1);if(!w)throw new Error("Can't perform binary op on the given tensors");f=w.slice(),h=O.size(f);let x=O.size(u)===1,v=O.size(d)===1,$=u.length>0&&u[u.length-1]%4===0,k=d.length>0&&d[d.length-1]%4===0;_.push(x),_.push(v),_.push($),_.push(k);let T=1;for(let S=1;S<f.length;S++){let z=u[u.length-S],E=d[d.length-S];if(z===E)T*=z;else break}T%4===0?(y=!0,g=!0):(x||v||$||k)&&(g=!0)}else g=!0;return _.push(g),{name:e,shaderCache:{hint:t+_.map(w=>w.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:w=>ru(w,u,d,f,g,p,y,a,r.dataType,i.dataType,o,s),getRunData:()=>({outputs:[{dims:f,dataType:o}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(f)/4)},...J(u,d,f)]})}},Ze=(e,t,r,i,a,s)=>{e.compute(au(t,a??"",e.inputs[0],e.inputs[1],r,i,s))},mc=e=>{Ze(e,"Add",(t,r)=>`${t}+${r}`)},gc=e=>{Ze(e,"Div",(t,r)=>`${t}/${r}`)},yc=e=>{Ze(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},_c=e=>{Ze(e,"Mul",(t,r)=>`${t}*${r}`)},bc=e=>{let t=M("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ze(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},wc=e=>{Ze(e,"Sub",(t,r)=>`${t}-${r}`)},$c=e=>{Ze(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},vc=e=>{Ze(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},xc=e=>{Ze(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Tc=e=>{Ze(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),nu,su,ou,uu,Cc,kc,gg=L(()=>{ie(),se(),Ce(),ue(),nu=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],a=i.dataType,s=i.dims.length;e.forEach((o,u)=>{if(u!==r){if(o.dataType!==a)throw new Error("input tensors should be one type");if(o.dims.length!==s)throw new Error("input tensors should have the same shape");o.dims.forEach((d,p)=>{if(p!==t&&d!==i.dims[p])throw new Error("non concat dimensions must match")})}})},su=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,ou=(e,t)=>{let r=e.length,i=[];for(let a=0;a<r;++a){let s=t.setByOffset("global_idx",e[a].getByIndices("indices"));r===1?i.push(s):a===0?i.push(`if (inputIndex == ${a}u) { ${s} }`):a===r-1?i.push(`else { ${s} }`):i.push(`else if (inputIndex == ${a}) { ${s} }`)}return i.join(`
`)},uu=(e,t,r,i)=>{let a=O.size(r),s=new Array(e.length),o=new Array(e.length),u=0,d=[],p=[],f=[{type:12,data:a}];for(let w=0;w<e.length;++w)u+=e[w].dims[t],s[w]=u,p.push(e[w].dims.length),o[w]=M(`input${w}`,i,p[w]),d.push("rank"),f.push({type:12,data:s[w]});for(let w=0;w<e.length;++w)f.push(...J(e[w].dims));f.push(...J(r));let h=Z("output",i,r.length),g=h.indicesGet("indices",t),y=Array.from(Array(s.length).keys()).map(w=>`uniforms.sizeInConcatAxis${w}`).join(","),_=w=>`

  ${(()=>{w.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)w.registerUniform(`sizeInConcatAxis${x}`,"u32");return w.declareVariables(...o,h)})()}

  ${su(s.length,y)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${h.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${g});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${s.length}u>(${y});
      ${g} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${ou(o,h)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:f}),getShaderSource:_}},Cc=(e,t)=>{let r=e.inputs,i=r[0].dims,a=O.normalizeAxis(t.axis,i.length);nu(r,a);let s=i.slice();s[a]=r.reduce((u,d)=>u+(d.dims.length>a?d.dims[a]:0),0);let o=r.filter(u=>O.size(u.dims)>0);e.compute(uu(o,a,s,r[0].dataType),{inputs:o})},kc=e=>me({axis:e.axis})}),Nt,Dt,Pt,gn,Lt=L(()=>{ie(),se(),Nt=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Dt=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Pt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},gn=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[Qd,Jd];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Ae,Sc,yn=L(()=>{Ae=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Sc=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Ic,yg=L(()=>{Ic=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),wi,_n,bn=L(()=>{ie(),se(),ue(),Lt(),wi=(e,t,r,i,a)=>{let s=i-r;return`
      ${Array.from({length:r}).map((o,u)=>`
      if (${Y(t.shape,u,t.rank)} != 1) {
        ${t.indicesSet(e,u,Y(a,u+s,i))}
      } else {
        ${t.indicesSet(e,u,0)}
      }`).join("")}
`},_n=(e,t,r,i,a=!1,s)=>{let o=e[0].dims,u=e[1].dims,d=o[o.length-2],p=u[u.length-1],f=o[o.length-1],h=Te(p),g=Te(f),y=Te(d),_=O.size(r)/h/y,w=e.length>2,x=i?i.slice(0,-2):r.slice(0,-2),v=[O.size(x),d,p],$=[{type:12,data:_},{type:12,data:d},{type:12,data:p},{type:12,data:f}];Dt(t,$),$.push(...J(x,o,u)),w&&$.push(...J(e[2].dims)),$.push(...J(v));let k=T=>{let S=cn("batch_dims",e[0].dataType,x.length),z=M("a",e[0].dataType,o.length,g),E=M("b",e[1].dataType,u.length,h),A=Z("output",e[0].dataType,v.length,h),P=Ee(A.type.tensor),j=Nt(t,A.type.value,P),G=[z,E],Q="";if(w){let oe=a?h:1;G.push(M("bias",e[2].dataType,e[2].dims.length,oe)),Q=`${a?`value += bias[col / ${oe}];`:`value += ${A.type.value}(bias[row + i]);`}`}let ae=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Pt(t,ae);let V=()=>{let oe=`var a_data: ${z.type.value};`;for(let ee=0;ee<g;ee++)oe+=`
              let b_data${ee} = b[(b_offset + (k + ${ee}) * uniforms.N + col) / ${h}];`;for(let ee=0;ee<y;ee++){oe+=`a_data = a[(a_offset + (row + ${ee}) * uniforms.K + k) / ${g}];`;for(let F=0;F<g;F++)oe+=`
            values[${ee}] = fma(${E.type.value}(a_data${g===1?"":`[${F}]`}), b_data${F}, values[${ee}]);
`}return oe};return`
  ${T.registerUniforms(ae).registerInternalVariables(S).declareVariables(...G,A)}
  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${h})) * ${h};
    var index1 = global_idx / (uniforms.N / ${h});
    let stride1 = uniforms.M / ${y};
    let row = (index1 % stride1) * ${y};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${S.offsetToIndices("batch")};`}

    var a_indices: ${z.type.indices};
    ${wi("a_indices",z,z.rank-2,S.rank,"batch_indices")}
    ${z.indicesSet("a_indices",z.rank-2,0)}
    ${z.indicesSet("a_indices",z.rank-1,0)}
    let a_offset = ${z.indicesToOffset("a_indices")};

    var b_indices: ${E.type.indices};
    ${wi("b_indices",E,E.rank-2,S.rank,"batch_indices")}
    ${E.indicesSet("b_indices",E.rank-2,0)}
    ${E.indicesSet("b_indices",E.rank-1,0)}
    let b_offset = ${E.indicesToOffset("b_indices")};
    var values: array<${A.type.value}, ${y}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${V()}
    }
    for (var i = 0u; i < ${y}u; i++) {
      var value = values[i];
      ${Q}
      ${j}
      let cur_indices = ${A.type.indices}(batch, row + i, col);
      let offset = ${A.indicesToOffset("cur_indices")};
      ${A.setByOffset(`offset / ${h}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${h};${g};${y};${a}`,inputDependencies:w?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:$}),getShaderSource:k}}}),lu,du,Ga,sa,pu,Ha,cu,ar,wn=L(()=>{ie(),se(),ue(),Lt(),bn(),yn(),lu=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,du=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Ga=(e,t,r="f32",i,a=!1,s=32,o=!1,u=32)=>{let d=t[1]*e[1],p=t[0]*e[0],f=a?d:s,h=a?s:d,g=f/t[0],y=s/t[1];if(!((a&&g===4&&e[1]===4||!a&&(g===3||g===4))&&f%t[0]===0&&s%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${a} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${s} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${r}>, ${f/g}>, ${h}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${p/e[0]}>, ${s}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${g};
const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${o?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${d};

  let num_tiles = ${o?`${Math.ceil(u/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${o?`i32(globalId.z) * ${u}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${y};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${lu(a,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${g===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${du(a,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},sa=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,pu=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Ha=(e,t,r="f32",i,a=!1,s=32,o=!1,u=32,d=!1)=>{let p=e[1]*t[1],f=e[0]*t[0],h=a?p:s,g=a?s:p;if(!(g%t[1]===0&&h%t[0]===0&&s%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${h} must be divisible by workgroupSize[0]${t[0]}, tileInner ${s} must be divisible by workgroupSize[1]${t[1]}`);let y=g/t[1],_=h/t[0],w=s/t[1],x=d?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${p};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${h}; inputCol = inputCol + ${t[0]}) {
          ${sa(a,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${s}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${a?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${p};

let tileRowA = i32(localId.y) * ${y};
let tileColA = i32(localId.x) * ${_};
let tileRowB = i32(localId.y) * ${w};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${sa(a,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${w}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${pu(a)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${h}>, ${g}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${s}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${o?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${o?`${Math.ceil(u/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${o?`i32(globalId.z) * ${u}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${x}
  }
`},cu=(e,t,r,i,a=!1)=>{let[s,o,u,d]=i,p=Ee(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${Ae(e,p)} {
      var value = ${Ae(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${o.type.indices};
        ${wi("aIndices",o,o.rank-2,s.rank,"batchIndices")}
        ${o.indicesSet("aIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("aIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${Ae(e,p)} {
      var value = ${Ae(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${u.type.indices};
        ${wi("bIndices",u,u.rank-2,s.rank,"batchIndices")}
        ${u.indicesSet("bIndices",u.rank-2,"u32(row)")}
        ${u.indicesSet("bIndices",u.rank-1,"u32(colIn)")}
        value = ${u.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ae(e,p)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${a?"bias[colIn]":`${Ae(e,p)}(bias[row])`};`:""}
        ${r}
        ${d.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},ar=(e,t,r,i,a=!1,s)=>{let o=e[0].dims,u=e[1].dims,d=o.slice(0,-2),p=u.slice(0,-2),f=i?i.slice(0,-2):r.slice(0,-2),h=O.size(f),g=o[o.length-2],y=o[o.length-1],_=u[u.length-1],w=y%4===0&&_%4===0,x=g<=8?[4,1,1]:[4,4,1],v=[8,8,1],$=[Math.ceil(_/v[0]/x[0]),Math.ceil(g/v[1]/x[1]),Math.ceil(h/v[2]/x[2])],k=w?4:1,T=[...d,g,y/k],S=T.length,z=[...p,y,_/k],E=z.length,A=[h,g,_/k],P=[{type:6,data:g},{type:6,data:_},{type:6,data:y}];Dt(t,P),P.push(...J(f,T,z));let j=["rank","rank"],G=e.length>2;G&&(P.push(...J(e[2].dims)),j.push("rank")),P.push(...J(A));let Q=ae=>{let V=f.length,oe=cn("batchDims",e[0].dataType,V,1),ee=Ee(e[0].dataType),F=M("a",e[0].dataType,S,k),ne=M("b",e[1].dataType,E,k),H=Z("result",e[0].dataType,A.length,k),_e=[F,ne];if(G){let N=a?k:1;_e.push(M("bias",e[2].dataType,e[2].dims.length,N))}let U=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Pt(t,U);let q=Ee(H.type.tensor),re=Nt(t,H.type.value,q),ce=cu(k,G,re,[oe,F,ne,H],a);return`
  ${ae.registerUniforms(U).registerInternalVariables(oe).declareVariables(..._e,H)}
  ${ce}
  ${w?Ga(x,v,ee,oe):Ha(x,v,ee,oe)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${w};${a}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:$[0],y:$[1],z:$[2]},programUniforms:P}),getShaderSource:Q}}}),fu,Ec,_g=L(()=>{ie(),ct(),ue(),Lt(),yn(),yg(),wn(),fu=(e,t,r,i,a=!1,s,o=4,u=4,d=4,p="f32")=>{let f=P=>{switch(P){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${p}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},h=P=>{switch(P){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},g=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,y=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,_=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",w=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",v=e?"col":"row",$=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${v} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${v} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${v} % inChannels;
    var resData = ${Ae(o,p)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${w}) {
      ${g}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(o)}
    }
    return resData;`,k=e?t&&i?`
    let col = colIn * ${o};
    ${$}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${$}
    }
    return ${Ae(o,p)}(0.0);`:i&&r?`
    let col = colIn * ${o};
    ${$}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${$}
    }
    return ${Ae(o,p)}(0.0);`,T=e?i&&r?h(u):`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${h(u)}
    }
    return ${Ae(u,p)}(0.0);`:`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${h(u)}
    }
    return ${Ae(u,p)}(0.0);`,S=Ae(d,p),z=Ae(e?o:u,p),E=Ae(e?u:o,p),A=Nt(s,S,p);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?k:T}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?T:k}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${S}) {
      let col = colIn * ${d};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${y}
      ${Sc(a)}
      ${A}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Ec=(e,t,r,i,a,s,o,u,d)=>{let p=t.format==="NHWC",f=p?e[0].dims[3]:e[0].dims[1],h=r[0],g=p?r[2]:r[3],y=p?r[1]:r[2],_=p?r[3]:r[1],w=p&&(f%4===0||f%3===0)&&_%4===0,x=p?_:g*y,v=p?g*y:_,$=[8,8,1],k=i<=8?[4,1,1]:[4,4,1],T=[Math.ceil(x/$[0]/k[0]),Math.ceil(v/$[1]/k[1]),Math.ceil(h/$[2]/k[2])];pe("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${T}`);let S=w?p&&f%4!==0?3:4:1,z=$[1]*k[1],E=$[0]*k[0],A=Math.max($[0]*S,$[1]),P=i%z===0,j=a%E===0,G=s%A===0,Q=w?[S,4,4]:[1,1,1],ae=[{type:6,data:i},{type:6,data:a},{type:6,data:s},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Dt(t,ae),ae.push(...J(e[0].dims,e[1].dims));let V=["rank","rank"];o&&(ae.push(...J(e[2].dims)),V.push("rank")),ae.push(...J(r));let oe=ee=>{let F=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Pt(t,F);let ne=w?4:1,H=Ee(e[0].dataType),_e=`
      fn setOutputAtIndex(flatIndex : i32, value : ${w?`vec4<${H}>`:H}) {
        result[flatIndex] = ${w?`vec4<${H}>`:H}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${w?`vec4<${H}>`:H}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${w?"/ 4":""}, value);
      }`,U=M("x",e[0].dataType,e[0].dims.length,S===3?1:S),q=M("w",e[1].dataType,e[1].dims.length,ne),re=[U,q],ce=Z("result",e[0].dataType,r.length,ne);if(o){let N=M("bias",e[2].dataType,e[2].dims.length,ne);re.push(N),_e+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${w?`vec4<${H}>`:H} {
          return bias[coords.${p?"w":"y"}${w?"/ 4":""}];
        }`}return`
        ${Ic("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${ee.registerUniforms(F).declareVariables(...re,ce)}
        ${_e}
        ${fu(p,P,j,G,o,t,Q[0],Q[1],Q[2],H)}
        ${w?Ga(k,$,H,void 0,!p,A):Ha(k,$,H,void 0,!p,A,!1,void 0,u)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${S};${w};${P};${j};${G};${z};${E};${A}`,inputDependencies:V},getRunData:()=>({outputs:[{dims:d?d(r):r,dataType:e[0].dataType}],dispatchGroup:{x:T[0],y:T[1],z:T[2]},programUniforms:ae}),getShaderSource:oe}}}),hu,oa,li,mu,ua,gu,zc,Ac,bg=L(()=>{ie(),ct(),se(),ue(),Lt(),yn(),hu=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},oa=e=>typeof e=="number"?[e,e,e]:e,li=(e,t)=>t<=1?e:e+(e-1)*(t-1),mu=(e,t,r,i=1)=>{let a=li(t,i);return Math.floor((e[0]*(r-1)-r+a)/2)},ua=(e,t,r,i,a)=>{a==null&&(a=mu(e,t[0],i[0]));let s=[0,0,0,r];for(let o=0;o<3;o++)e[o]+2*a>=t[o]&&(s[o]=Math.trunc((e[o]-t[o]+2*a)/i[o]+1));return s},gu=(e,t,r,i,a,s,o,u,d,p)=>{let f,h,g,y;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let _=ua([t,r,i,1],[u,d,p],1,[a,s,o],e);h=_[0],g=_[1],y=_[2]}else if(Array.isArray(e)){if(!e.every((w,x,v)=>w===v[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let _=ua([t,r,i,1],[u,d,p],1,[a,s,o],e[0]);h=_[0],g=_[1],y=_[2]}else if(e==="SAME_UPPER"){h=Math.ceil(t/a),g=Math.ceil(r/s),y=Math.ceil(i/o);let _=(h-1)*a+u-t,w=(g-1)*s+d-r,x=(y-1)*o+p-i,v=Math.floor(_/2),$=_-v,k=Math.floor(w/2),T=w-k,S=Math.floor(x/2),z=x-S;f={top:k,bottom:T,left:S,right:z,front:v,back:$}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:h,outHeight:g,outWidth:y}},zc=(e,t,r,i,a,s=!1,o="channelsLast")=>{let u,d,p,f,h;if(o==="channelsLast")[u,d,p,f,h]=e;else if(o==="channelsFirst")[u,h,d,p,f]=e;else throw new Error(`Unknown dataFormat ${o}`);let[g,,y,_,w]=t,[x,v,$]=oa(r),[k,T,S]=oa(i),z=li(y,k),E=li(_,T),A=li(w,S),{padInfo:P,outDepth:j,outHeight:G,outWidth:Q}=gu(a,d,p,f,x,v,$,z,E,A),ae=s?g*h:g,V=[0,0,0,0,0];return o==="channelsFirst"?V=[u,ae,j,G,Q]:o==="channelsLast"&&(V=[u,j,G,Q,ae]),{batchSize:u,dataFormat:o,inDepth:d,inHeight:p,inWidth:f,inChannels:h,outDepth:j,outHeight:G,outWidth:Q,outChannels:ae,padInfo:P,strideDepth:x,strideHeight:v,strideWidth:$,filterDepth:y,filterHeight:_,filterWidth:w,effectiveFilterDepth:z,effectiveFilterHeight:E,effectiveFilterWidth:A,dilationDepth:k,dilationHeight:T,dilationWidth:S,inShape:e,outShape:V,filterShape:t}},Ac=(e,t,r,i,a,s)=>{let o=s==="channelsLast";o?e[0].dims[3]:e[0].dims[1];let u=[64,1,1],d={x:r.map((x,v)=>v)},p=[Math.ceil(hu(d.x.map(x=>r[x]))/u[0]),1,1];pe("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${p}`);let f=1,h=O.size(r),g=[{type:12,data:h},{type:12,data:i},{type:12,data:a},{type:12,data:t.strides},{type:12,data:t.dilations}];Dt(t,g),g.push(...J(e[0].dims,e[1].dims));let y=["rank","rank"],_=e.length===3;_&&(g.push(...J(e[2].dims)),y.push("rank")),g.push(...J(r));let w=x=>{let v=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:a.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Pt(t,v);let $=1,k=Ee(e[0].dataType),T=M("x",e[0].dataType,e[0].dims.length,f),S=M("W",e[1].dataType,e[1].dims.length,$),z=[T,S],E=Z("result",e[0].dataType,r.length,$),A="";if(_){let G=M("bias",e[2].dataType,e[2].dims.length,$);z.push(G),A+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${k} {
          return bias[${o?Y("coords",4,5):Y("coords",1,5)}];
        }`}let P=Ae(f,k),j=Nt(t,P,k);return`
            ${A}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${S.getByIndices("aIndices")};
            }
          ${x.registerUniforms(v).declareVariables(...z,E)}
          ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${E.offsetToIndices("global_idx")};
              let batch = ${Y("coords",0,T.rank)};
              let d2 = ${o?Y("coords",T.rank-1,T.rank):Y("coords",1,T.rank)};
              let xFRCCorner = vec3<u32>(${o?Y("coords",1,T.rank):Y("coords",2,T.rank)},
              ${o?Y("coords",2,T.rank):Y("coords",3,T.rank)},
              ${o?Y("coords",3,T.rank):Y("coords",4,T.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${o?Y("uniforms.x_shape",1,T.rank):Y("uniforms.x_shape",2,T.rank)};
              let xShapeZ = ${o?Y("uniforms.x_shape",2,T.rank):Y("uniforms.x_shape",3,T.rank)};
              let xShapeW = ${o?Y("uniforms.x_shape",3,T.rank):Y("uniforms.x_shape",4,T.rank)};
              let xShapeU = ${o?Y("uniforms.x_shape",4,T.rank):Y("uniforms.x_shape",1,T.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${o?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${o?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${o?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${o?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${_?"value = value + getBiasByOutputCoords(coords)":""};
              ${j}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${o};${f};${_}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:p[0],y:p[1],z:p[2]},programUniforms:g}),getShaderSource:w}}}),Oc,Rc,wg=L(()=>{ie(),se(),ue(),Lt(),Oc=(e,t,r,i)=>{let a=e.length>2,s=a?"value += b[output_channel];":"",o=e[0].dims,u=e[1].dims,d=t.format==="NHWC",p=d?r[3]:r[1],f=p/t.group,h=d&&f>=4?Te(p):1,g=O.size(r)/h,y=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];Dt(t,y),y.push(...J(o,[u[0],u[1],u[2],u[3]/h]));let _=a?["rank","rank","rank"]:["rank","rank"];y.push(...J([r[0],r[1],r[2],r[3]/h]));let w=x=>{let v=Z("output",e[0].dataType,r.length,h),$=Ee(v.type.tensor),k=Nt(t,v.type.value,$),T=M("x",e[0].dataType,o.length),S=M("w",e[1].dataType,u.length,h),z=[T,S];a&&z.push(M("b",e[2].dataType,e[2].dims,h));let E=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Pt(t,E);let A=d?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${T.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${S.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${T.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${S.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(E).declareVariables(...z,v)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${v.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d?1:2}], outputIndices[${d?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${h} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d?2:1}];

    var value: ${v.type.value} = ${v.type.value}(0);
    ${A}
    ${s}
    ${k}
    ${v.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${h}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:y}),getShaderSource:w}},Rc=(e,t,r,i)=>{let a=e.length>2,s=Te(r[3]),o=Te(r[2]),u=O.size(r)/s/o,d=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/s],p=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/s],f=[r[0],r[1],r[2],r[3]/s],h=[{type:12,data:u},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Dt(t,h),h.push(...J(d,p,f));let g=(o-1)*t.strides[1]+p[1],y=_=>{let w=Z("output",e[0].dataType,f.length,s),x=Ee(w.type.tensor),v=Nt(t,w.type.value,x),$=M("x",e[0].dataType,d.length,s),k=M("w",e[1].dataType,p.length,s),T=[$,k];a&&T.push(M("b",e[2].dataType,e[2].dims,s));let S=a?"value += b[output_channel];":"",z=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Pt(t,z),`
  ${_.registerUniforms(z).declareVariables(...T,w)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${o}u;
    let col = (index1 % width1) * ${o}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${$.type.value}, ${g}>;
    var values: array<${w.type.value}, ${o}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${p[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${g}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${$.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${$.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${p[1]}; w_width++) {
          let w_val = ${k.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${o}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${o}u; i++) {
      var value = values[i];
      ${S}
      ${v}
      ${w.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${s};${o};${g};${p[0]};${p[1]}`,inputDependencies:a?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h}),getShaderSource:y}}}),yu,Hi,_u,Fi,Fa,la,bu,wu,Ka,$g=L(()=>{se(),_g(),bg(),wn(),wg(),Lt(),bn(),Tt(),yu=(e,t,r,i,a,s)=>{let o=e[0],u=e.slice(s?1:2,s?3:4),d=u.length,p=t[0],f=t.slice(2).map((g,y)=>g+(g-1)*(r[y]-1)),h=u.map((g,y)=>g+i[y]+i[y+d]).map((g,y)=>Math.floor((g-f[y]+a[y])/a[y]));return h.splice(0,0,o),h.splice(s?3:1,0,p),h},Hi=[2,3,1,0],_u=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Fi=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let s=2;s<t[1].dims.length;++s)r[s-2]===0&&(r[s-2]=t[1].dims[s]);let i=e.pads.slice();ir.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let a=Object.assign({},e);return Object.assign(a,{kernelShape:r,pads:i}),a},Fa=e=>{let t=gn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],a=e.dilations,s=e.group,o=e.kernel_shape,u=e.pads,d=e.strides,p=e.w_is_const();return{autoPad:i,format:r,dilations:a,group:s,kernelShape:o,pads:u,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},la=(e,t,r,i)=>{let a=r.format==="NHWC",s=yu(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,a);if(r.group!==1){let z=[t[0]];if(a){let E=e.kernelCustomData.wT??e.compute(Le(t[1],Hi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=E),z.push(E)}else z.push(t[1]);t.length===3&&z.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&a&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Rc(z,r,s,i),{inputs:z}):e.compute(Oc(z,r,s,i),{inputs:z});return}let o=t.length===3,u=t[0].dims[a?1:2],d=t[0].dims[a?2:3],p=t[0].dims[a?3:1],f=t[1].dims[2],h=t[1].dims[3],g=s[a?1:2],y=s[a?2:3],_=s[a?3:1],w=a&&f===u&&h===d&&r.pads[0]===0&&r.pads[1]===0;if(w||f===1&&h===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let z=s[0],E,A,P,j=[];if(a){let ae=e.kernelCustomData.wT??e.compute(Le(t[1],Hi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=ae),w){let V=u*d*p;E=t[0].reshape([1,z,V]),A=ae.reshape([1,V,_]),P=[1,z,_]}else E=t[0].reshape([z,u*d,p]),A=ae.reshape([1,p,_]),P=[z,g*y,_];j.push(E),j.push(A)}else E=t[0].reshape([z,p,u*d]),A=t[1].reshape([1,_,p]),P=[z,_,g*y],j.push(A),j.push(E);o&&j.push(t[2]);let G=P[2],Q=j[0].dims[j[0].dims.length-1];G<8&&Q<8?e.compute(_n(j,r,s,P,a,i),{inputs:j}):e.compute(ar(j,r,s,P,a,i),{inputs:j});return}let x=!0,v=e.kernelCustomData.wT??e.compute(Le(t[1],Hi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=v);let $=[t[0],v];o&&$.push(t[2]);let k=a?g*y:_,T=a?_:g*y,S=f*h*p;e.compute(Ec($,r,s,k,T,S,o,x,i),{inputs:$})},bu=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=[0,t.pads[0],0,t.pads[1]],s=[1].concat(t.strides),o=[1].concat(t.dilations),u=[1].concat(t.kernelShape),d=Fi({...t,pads:a,strides:s,dilations:o,kernelShape:u},i);la(e,i,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},wu=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",a=Fi(r,t),s=r.autoPad==="NOTSET"?r.pads:r.autoPad,o=zc(t[0].dims,t[1].dims,r.strides,r.dilations,s,!1,i);e.compute(Ac(t,a,o.outShape,[o.filterDepth,o.filterHeight,o.filterWidth],[o.padInfo.front,o.padInfo.top,o.padInfo.left],i))},Ka=(e,t)=>{if(_u(e.inputs,t),e.inputs[0].dims.length===3)bu(e,t);else if(e.inputs[0].dims.length===5)wu(e,e.inputs,t);else{let r=Fi(t,e.inputs);la(e,e.inputs,r)}}}),Bc,vg=L(()=>{ie(),ct(),se(),ue(),Bc=(e,t,r)=>{let i=e.length>2,a=t.outputShape,s=t.format==="NHWC",o=t.group,u=e[1].dims,d=u[2]/o,p=u[3],f=s?Te(d):1,h=s&&p===1&&d>=4,g=h?Math.floor(d/4)*4:Math.floor(d/f)*f,y=d-g,_=s?Te(p):1,w=s?p===1?f:_:1,x=O.size(a)/_,v=[Math.ceil(x/64),1,1];pe("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${v}`);let $=["rank","rank"],k=[t.strides[0],t.strides[1]],T=[t.kernelShape[s?1:2],t.kernelShape[s?2:3]],S=[t.dilations[0],t.dilations[1]],z=[T[0]+(t.dilations[0]<=1?0:(t.kernelShape[s?1:2]-1)*(t.dilations[0]-1)),T[1]+(t.dilations[1]<=1?0:(t.kernelShape[s?2:3]-1)*(t.dilations[1]-1))],E=[z[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),z[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],A=[{type:12,data:x},{type:12,data:k},{type:12,data:T},{type:12,data:S},{type:12,data:z},{type:6,data:E},{type:12,data:g},{type:12,data:d},{type:12,data:p},...J(e[0].dims,e[1].dims)];i&&(A.push(...J(e[2].dims)),$.push("rank")),A.push(...J(a));let P=j=>{let G=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:k.length},{name:"filter_dims",type:"u32",length:T.length},{name:"dilations",type:"u32",length:T.length},{name:"effective_filter_dims",type:"u32",length:z.length},{name:"pads",type:"i32",length:E.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],Q=Ee(e[0].dataType),ae=s?1:2,V=s?2:3,oe=s?3:1,ee=M("W",e[1].dataType,e[1].dims.length,w),F=M("Dy",e[0].dataType,e[0].dims.length,f),ne=[F,ee];i&&ne.push(M("bias",e[2].dataType,[a[oe]].length,_));let H=Z("result",e[0].dataType,a.length,_),_e=()=>{let re="";if(h)f===4?re+=`
        let xValue = ${F.getByOffset("x_offset")};
        let wValue = ${ee.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:f===2?re+=`
          dotProd = dotProd + dot(vec4<${Q}>(${F.getByOffset("x_offset")}, ${F.getByOffset("x_offset + 1u")}), vec4<${Q}>(${ee.getByOffset("w_offset")}, ${ee.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:f===1&&(re+=`
          dotProd = dotProd + dot(vec4<${Q}>(${F.getByOffset("x_offset")}, ${F.getByOffset("x_offset + 1u")}, ${F.getByOffset("x_offset + 2u")}, ${F.getByOffset("x_offset + 3u")}), vec4<${Q}>(${ee.getByOffset("w_offset")}, ${ee.getByOffset("w_offset + 1u")}, ${ee.getByOffset("w_offset + 2u")}, ${ee.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(re+=`
                  let xValue = ${s?F.getByOffset(`${F.indicesToOffset(`${F.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):F.get("batch","inputChannel","idyR","idyC")};
        `,f===1)re+=`
          let w_offset = ${ee.indicesToOffset(`${ee.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${ee.getByOffset(`w_offset / ${w}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let ce=0;ce<f;ce++)re+=`
            let wValue${ce} = ${ee.getByOffset(`${ee.indicesToOffset(`${ee.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${ce}, wOutChannel)`)} / ${w}`)};
            dotProd = dotProd + xValue[${ce}] * wValue${ce};`;return re},U=()=>{if(y===0)return"";if(!h)throw new Error(`packInputAs4 ${h} is not true.`);let re="";if(f===1){re+="dotProd = dotProd";for(let ce=0;ce<y;ce++)re+=`
            + ${F.getByOffset(`x_offset + ${ce}`)} * ${ee.getByOffset(`w_offset + ${ce}`)}`;re+=";"}else if(f===2){if(y!==2)throw new Error(`Invalid inputChannelsRemainder ${y}.`);re+=`
          let xValue = ${F.getByOffset("x_offset")};
          let wValue = ${ee.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return re},q=`
            let outputIndices = ${H.offsetToIndices(`global_idx * ${_}`)};
            let batch = ${H.indicesGet("outputIndices",0)};
            let d1 = ${H.indicesGet("outputIndices",oe)};
            let r = ${H.indicesGet("outputIndices",ae)};
            let c = ${H.indicesGet("outputIndices",V)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${H.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${Q}(dyRCorner) + ${Q}(wR)) / ${Q}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${Q}(uniforms.Dy_shape[${ae}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${Q}(dyCCorner) + ${Q}(wC)) / ${Q}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${Q}(uniforms.Dy_shape[${V}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${h?`
                var x_offset = ${F.indicesToOffset(`${F.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f};
                var w_offset = ${ee.indicesToOffset(`${ee.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${w};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${h?4:f}) {
                  ${_e()}
                  inputChannel = inputChannel + ${h?4:f};
                }
                ${U()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${_}]`:""};
            ${H.setByOffset("global_idx","value")};
          `;return`
    ${j.registerUniforms(G).declareVariables(...ne,H)}
      ${j.mainStart()}
      ${j.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${q}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${w}${_}${h}${y}`,inputDependencies:$},getRunData:()=>({dispatchGroup:{x:v[0],y:v[1],z:v[2]},outputs:[{dims:r?r(a):a,dataType:e[0].dataType}],programUniforms:A}),getShaderSource:P}}}),$u,vu,xu,da,Mc,Tu,pa,Cu,Nc,xg=L(()=>{vg(),Lt(),Tt(),$u=(e,t,r,i,a,s)=>(e-1)*t+r+(i-1)*a+1-s,vu=(e,t,r,i,a)=>{let s=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=s,r[a]=e-s):t==="SAME_LOWER"&&(r[i]=e-s,r[a]=s)},xu=(e,t,r,i,a,s,o,u,d,p)=>{let f=e.length-2,h=p.length===0;d.length<f&&d.push(...Array(f-d.length).fill(0));let g=e[0],y=t[u?3:1]*a;for(let _=0,w=e.length-f-(u?1:0);_<f;++_,++w){let x=e[w],v=h?x*o[_]:p[_],$=$u(x,o[_],s[_],t[w],r[_],v);vu($,i,s,_,_+f),h&&p.push(o[_]*(x-1)+d[_]+(t[w]-1)*r[_]+1-s[_]-s[_+f])}p.splice(0,0,g),p.splice(u?3:1,0,y)},da=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((h,g)=>h*g,1)===0){r.length=0;for(let h=2;h<t[1].dims.length;++h)r.push(t[1].dims[h])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let a=e.pads.slice(),s=e.outputShape.slice(),o=e.outputPadding.slice(),u=t[0].dims,d=e.dilations.slice();if(d.reduce((h,g)=>h+g,0)===0){let h=t[0].dims.length-2;d=new Array(h).fill(1)}let p=e.strides.slice();if(p.reduce((h,g)=>h+g,0)===0){let h=t[0].dims.length-2;p=new Array(h).fill(1)}xu(u,r,d,e.autoPad,e.group,a,p,i,o,s);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:a,outputPadding:o,outputShape:s,dilations:d,strides:p}),f},Mc=e=>{let t=gn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],a=e.dilations,s=e.group,o=e.kernelShape,u=e.pads,d=e.strides,p=e.wIsConst(),f=e.outputPadding,h=e.outputShape;return{autoPad:i,format:r,dilations:a,group:s,kernelShape:o,outputPadding:f,outputShape:h,pads:u,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},Tu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let a=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==a))throw new Error("invalid bias");let s=e[0].dims.length-2;if(t.dilations.reduce((o,u)=>o+u,0)>0&&t.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(t.strides.reduce((o,u)=>o+u,0)>0&&t.strides.length!==s)throw new Error(`strides should be ${s}D`);if(t.pads.reduce((o,u)=>o+u,0)>0&&t.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(t.outputPadding.length!==s&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${s}D`);if(t.kernelShape.reduce((o,u)=>o+u,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},pa=(e,t,r,i)=>{let a=e.kernelCustomData.wT??e.compute(Le(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=a);let s=[t[0],a];t.length===3&&s.push(t[2]),e.compute(Bc(s,r,i),{inputs:s})},Cu=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=t.kernelShape;(a.length===0||a[0]===0)&&(a=[e.inputs[1].dims[2]]);let s=t.dilations;(s.length===0||s[0]===0)&&(s=[1]);let o=t.strides;(o.length===0||o[0]===0)&&(o=[1]);let u=t.pads;u.length===0&&(u=[0,0]),u=[0,u[0],0,u[1]],o=[1].concat(o),s=[1].concat(s),a=[1].concat(a);let d=t.outputPadding;d=[0].concat(d);let p=da({...t,pads:u,strides:o,dilations:s,kernelShape:a,outputPadding:d},i);pa(e,i,p,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},Nc=(e,t)=>{if(Tu(e.inputs,t),e.inputs[0].dims.length===3)Cu(e,t);else{let r=da(t,e.inputs);pa(e,e.inputs,r)}}}),ku,Dc,Pc,Tg=L(()=>{ie(),se(),Ce(),ue(),ku=(e,t,r,i)=>{let a=O.size(t),s=t.length,o=M("input",e,s),u=Z("output",e,s),d=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),p=O.normalizeAxis(d,s),f=h=>{let g=` i32(${o.indicesGet("inputIndices","uniforms.axis")}) `,y=Y("uniforms.input_shape","uniforms.axis",s),_=i.reverse?g+(i.exclusive?" + 1":""):"0",w=i.reverse?y:g+(i.exclusive?"":" + 1");return`
                ${h.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(o,u)}
                ${h.mainStart()}
                  ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${u.offsetToIndices("global_idx")};
                  var sum = ${u.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${w};
                  for (var i : i32 = first; i < last; i++) {
                    ${o.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${o.getByIndices("inputIndices")};
                  }
                  ${u.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},{type:12,data:p},...J(t,t)]}),getShaderSource:f}},Dc=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,a=e.inputs[1];e.compute(ku(i,r,a,t),{inputs:[0]})},Pc=e=>{let t=e.exclusive===1,r=e.reverse===1;return me({exclusive:t,reverse:r})}}),Su,Iu,Eu,Uc,Lc,Cg=L(()=>{ie(),se(),Ce(),ue(),Su=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Iu=(e,t,r,i)=>{let a=[];a.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let s=0;s<t;++s)a.push(r.indicesSet("a",e[s],`i[${s}]`));return a.push("return a;}"),a.join(`
`)},Eu=(e,t)=>{let r,i,a,s,o,u,d=t.format==="NHWC",p=t.blocksize,f=t.mode==="DCR";d?([r,i,a,s]=e.dims,o=f?[r,i,a,p,p,s/p**2]:[r,i,a,s/p**2,p,p],u=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,a,s]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],o=f?[r,p,p,s/p**2,i,a]:[r,s/p**2,p,p,i,a],u=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let h=e.reshape(o),g=h.dims.length,y=e.dataType,_=M("a",y,g),w=Z("output",y,g),x=v=>`
  ${v.registerUniform("output_size","u32").declareVariables(_,w)}

  ${Iu(u,g,_,w)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${w.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${w.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:v=>{let $=d?[r,i*p,a*p,s/p**2]:[r,s/p**2,i*p,a*p],k=O.size($),T=h.dims,S=O.sortBasedOnPerm(T,u);return{outputs:[{dims:$,dataType:v[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...J(T,S)]}},getShaderSource:x}},Uc=(e,t)=>{Su(e.inputs),e.compute(Eu(e.inputs[0],t))},Lc=e=>me({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Ki,di,ca,zu,Au,Ou,Ru,fa,Bu,Wc,qc,kg=L(()=>{ie(),se(),Ce(),ue(),Ki="[a-zA-Z]|\\.\\.\\.",di="("+Ki+")+",ca="^"+di+"$",zu="("+di+",)*"+di,Au="^"+zu+"$",Ou=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Ru=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Au)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,s)=>{let o=e[s].dims.slice();if(!a.match(RegExp(ca)))throw new Error("Invalid LHS term");let u=this.processTerm(a,!0,o,s);this.lhs.push(u)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([a,s])=>s.count===1||a==="...").map(([a])=>a).join("");else if(!i.match(RegExp(di)))throw new Error("Invalid RHS");i.match(RegExp(Ki,"g"))?.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(a);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let a=r.length,s=!1,o=[],u=0;if(!e.match(RegExp(ca))&&!t&&e!=="")throw new Error("Invalid LHS term");let d=e.match(RegExp(Ki,"g")),p=new Ou(i);return d?.forEach((f,h)=>{if(f==="..."){if(s)throw new Error("Only one ellipsis is allowed per input term");s=!0;let g=a-d.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(o=r.slice(u,u+g),this.hasEllipsis){if(this.ellipsisDims.length!==o.length||this.ellipsisDims.toString()!==o.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=o;else throw new Error("Ellipsis must be specified in the LHS");for(let y=0;y<o.length;y++){let _=String.fromCharCode(48+y);p.addSymbol(_,h+y),this.addSymbol(_,r[u++],i)}}else p.addSymbol(f,h+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[u++],i)}),p}},fa=e=>e+"_max",Bu=(e,t,r,i)=>{let a=e.map(p=>p.length).map((p,f)=>M(`input${f}`,t,p)),s=O.size(i),o=Z("output",t,i.length),u=[...r.symbolToInfo.keys()].filter(p=>!r.rhs.symbolToIndices.has(p)),d=p=>{let f=[],h="var prod = 1.0;",g="var sum = 0.0;",y="sum += prod;",_=[],w=[],x=[],v=[],$=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((T,S)=>{if(r.rhs.symbolToIndices.has(S)){let z=r.rhs.symbolToIndices.get(S)?.[0];z!==void 0&&r.lhs.forEach((E,A)=>{if(T.inputIndices.includes(A)){let P=E.symbolToIndices.get(S);if(P===void 0)throw new Error("Invalid symbol error");P.forEach(j=>{f.push(`${a[A].indicesSet(`input${A}Indices`,j,o.indicesGet("outputIndices",z))}`)})}})}else r.lhs.forEach((z,E)=>{if(T.inputIndices.includes(E)){let A=z.symbolToIndices.get(S);if(A===void 0)throw new Error("Invalid symbol error");A.forEach(P=>{_.push(`${a[E].indicesSet(`input${E}Indices`,P,`${S}`)}`)}),v.push(`prod *= ${a[E].getByIndices(`input${E}Indices`)};`)}}),w.push(`for(var ${S}: u32 = 0; ${S} < uniforms.${fa(S)}; ${S}++) {`),x.push("}")});let k=$?[...f,`let sum = ${a.map((T,S)=>T.getByIndices(`input${S}Indices`)).join(" * ")};`]:[...f,g,...w,..._,h,...v,y,...x];return`
            ${p.registerUniforms(u.map(T=>({name:`${fa(T)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...a,o)}

            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${o.offsetToIndices("global_idx")};
            ${a.map((T,S)=>`var input${S}Indices: ${a[S].type.indices};`).join(`
`)}
            ${k.join(`
`)};
            ${o.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let p=u.filter(h=>r.symbolToInfo.has(h)).map(h=>({type:12,data:r.symbolToInfo.get(h)?.dimValue||0}));p.push({type:12,data:s});let f=e.map((h,g)=>[...J(h)]).reduce((h,g)=>h.concat(g),p);return f.push(...J(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:f}},getShaderSource:d}},Wc=(e,t)=>{let r=new Ru(e.inputs,t.equation),i=r.outputDims,a=e.inputs.map((s,o)=>s.dims);e.compute(Bu(a,e.inputs[0].dataType,r,i))},qc=e=>{let t=e.equation.replace(/\s+/g,"");return me({equation:t})}}),Mu,ha,Nu,Du,jc,Sg=L(()=>{ie(),se(),ue(),Mu=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,a=t.length<r.length?0:t.length-r.length;for(;i<r.length&&a<t.length;++i,++a)if(r[i]!==t[a]&&r[i]!==1&&t[a]!==1)throw new Error("Expand requires shape to be broadcastable to input")},ha=(e,t)=>{let r=e.length-t.length,i=[];for(let a=0;a<r;++a)i.push(e[a]);for(let a=0;a<t.length;++a)i.push(t[a]===1?e[a+r]:t[a]);return i},Nu=(e,t)=>e.length>t.length?ha(e,t):ha(t,e),Du=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=Nu(t,r),a=e[0].dataType,s=a===9||O.size(t)===1,o=a===9||t.length>0&&t[t.length-1]%4===0?4:1,u=s||i.length>0&&i[i.length-1]%4===0?4:1,d=Math.ceil(O.size(i)/u),p=h=>{let g=M("input",a,t.length,o),y=Z("output",a,i.length,u),_;if(a===9){let w=(x,v,$="")=>`
          let outputIndices${v} = ${y.offsetToIndices(`outputOffset + ${v}u`)};
          let offset${v} = ${g.broadcastedIndicesToOffset(`outputIndices${v}`,y)};
          let index${v} = offset${v} / 4u;
          let component${v} = offset${v} % 4u;
          ${x}[${v}] = ${$}(${g.getByOffset(`index${v}`)}[component${v}]);
        `;_=`
        let outputOffset = global_idx * ${u};
        var data = vec4<u32>(0);
        ${w("data",0,"u32")}
        ${w("data",1,"u32")}
        ${w("data",2,"u32")}
        ${w("data",3,"u32")}
        ${y.setByOffset("global_idx","data")}
      }`}else _=`
        let outputIndices = ${y.offsetToIndices(`global_idx * ${u}`)};
        let inputOffset = ${g.broadcastedIndicesToOffset("outputIndices",y)};
        let data = ${y.type.value}(${g.getByOffset(`inputOffset / ${o}`)});
        ${y.setByOffset("global_idx","data")}
      }`;return`
    ${h.registerUniform("vec_size","u32").declareVariables(g,y)}
    ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${_}`},f=[{type:12,data:d},...J(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${o}${u}`,inputDependencies:["rank"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f})}},jc=e=>{Mu(e.inputs),e.compute(Du(e.inputs),{inputs:[0]})}}),Pu,Vc,Ig=L(()=>{ie(),se(),ue(),mn(),Pu=e=>{let t=e[0].dataType,r=O.size(e[0].dims),i=O.size(e[1].dims),a=i%4===0,s=o=>{let u=M("x",t,[1],4),d=M("bias",t,[1],4),p=Z("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],h=y=>`
      let bias${y}_offset: u32 = (global_idx * 4 + ${y}) % uniforms.bias_size;
      let bias${y} = ${d.getByOffset(`bias${y}_offset / 4`)}[bias${y}_offset % 4];`,g=a?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${h(0)}${h(1)}${h(2)}${h(3)}
      let bias = ${u.type.value}(bias0, bias1, bias2, bias3);`;return`${o.registerUniforms(f).declareVariables(u,d,p)}

    ${ja(Oe(t))}

    ${o.mainStart(Zt)}
      ${o.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${u.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${p.setByOffset("global_idx",Va("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${a}`,inputDependencies:["type","type"]},getShaderSource:s,getRunData:o=>({outputs:[{dims:o[0].dims,dataType:o[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/Zt/4)}})}},Vc=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?dc(e):e.compute(Pu(e.inputs))}}),Uu,Lu,Gc,Hc,Eg=L(()=>{ie(),se(),Ce(),ue(),Uu=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Lu=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,s=O.normalizeAxis(t.axis,a),o=r.slice(0);o.splice(s,1,...i);let u=r[s],d=e[0].dataType===9?4:1,p=Math.ceil(O.size(o)/d),f=[{type:12,data:p},{type:6,data:u},{type:12,data:s},...J(e[0].dims,e[1].dims,o)],h=g=>{let y=M("data",e[0].dataType,e[0].dims.length,d),_=M("inputIndices",e[1].dataType,e[1].dims.length),w=Z("output",e[0].dataType,o.length,d),x=$=>{let k=i.length,T=`var indicesIndices${$}  = ${_.type.indices}(0);`;for(let S=0;S<k;S++)T+=`${k>1?`indicesIndices${$}[${S}]`:`indicesIndices${$}`} = ${o.length>1?`outputIndices${$}[uniforms.axis + ${S}]`:`outputIndices${$}`};`;T+=`
          var idx${$} = ${_.getByIndices(`indicesIndices${$}`)};
          if (idx${$} < 0) {
            idx${$} = idx${$} + uniforms.axisDimLimit;
          }
          var dataIndices${$} : ${y.type.indices};
        `;for(let S=0,z=0;S<a;S++)S===s?(T+=`${a>1?`dataIndices${$}[${S}]`:`dataIndices${$}`} = u32(idx${$});`,z+=k):(T+=`${a>1?`dataIndices${$}[${S}]`:`dataIndices${$}`} = ${o.length>1?`outputIndices${$}[${z}]`:`outputIndices${$}`};`,z++);return T},v;if(e[0].dataType===9){let $=(k,T,S="")=>`
          let outputIndices${T} = ${w.offsetToIndices(`outputOffset + ${T}u`)};
          ${x(T)};
          let offset${T} = ${y.indicesToOffset(`dataIndices${T}`)};
          let index${T} = offset${T} / 4u;
          let component${T} = offset${T} % 4u;
          ${k}[${T}] = ${S}(${y.getByOffset(`index${T}`)}[component${T}]);
        `;v=`
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${$("value",0,"u32")}
        ${$("value",1,"u32")}
        ${$("value",2,"u32")}
        ${$("value",3,"u32")}
        ${w.setByOffset("global_idx","value")}
      `}else v=`
      let outputIndices = ${w.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${y.getByIndices("dataIndices")};
      ${w.setByOffset("global_idx","value")};
      `;return`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(y,_,w)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${v}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:h}},Gc=e=>me({axis:e.axis}),Hc=(e,t)=>{let r=e.inputs;Uu(r),e.compute(Lu(e.inputs,t))}}),Wu,Fc,Kc,zg=L(()=>{ie(),se(),ue(),Wu=(e,t,r,i,a,s,o,u,d)=>{let p=[{type:12,data:s},{type:12,data:i},{type:12,data:a},{type:12,data:r},{type:12,data:o},{type:12,data:u},{type:12,data:d}],f=[s];p.push(...J(t.dims,f));let h=g=>{let y=M("indices_data",t.dataType,t.dims.length),_=Z("input_slice_offsets_data",12,1,1),w=[y,_],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:a.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${g.registerUniforms(x).declareVariables(...w)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${a.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${a.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:p}),getShaderSource:h},{inputs:[t],outputs:[-1]})[0]},Fc=(e,t)=>{let r=e.inputs,i=r[0].dims,a=r[0].dataType,s=r[1].dims,o=s[s.length-1],u=O.sizeToDimension(s,s.length-1),d=O.sizeFromDimension(i,t.batchDims+o),p=O.sizeToDimension(i,t.batchDims),f=O.sizeFromDimension(i,t.batchDims),h=u/p,g=new Array(o),y=d;for(let T=0;T<o;++T)g[o-1-T]=y,y*=i[t.batchDims+o-1-T];let _=Wu(e,r[1],g,t.batchDims,i,u,h,f,o),w=t.batchDims+o;if(w>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=s.slice(0,-1).concat(i.slice(w)),v=O.size(x),$=[{type:12,data:v},{type:12,data:d},...J(r[0].dims,_.dims,x)],k=T=>{let S=M("data",r[0].dataType,r[0].dims.length),z=M("slice_offsets",12,_.dims.length),E=Z("output",r[0].dataType,x.length);return`
          ${T.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(S,z,E)}
            ${T.mainStart()}
            ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:a}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:$}),getShaderSource:k},{inputs:[r[0],_]})},Kc=e=>({batchDims:e.batch_dims,cacheKey:""})}),qu,ju,Zc,Yc,Ag=L(()=>{ie(),se(),Ce(),ue(),qu=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,a=e[0],s=e[2],o=e.length===4?e[3]:void 0;if(s.dims.length!==a.dims.length||!a.dims.map((u,d)=>d===r?Math.ceil(u/i)===s.dims[d]:u===s.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(o){if(o.dataType!==a.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(o.dims.length!==s.dims.length||!o.dims.map((u,d)=>u===s.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},ju=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,s=O.normalizeAxis(t.gatherAxis,a),o=O.normalizeAxis(t.quantizeAxis,a),u=r.slice(0);u.splice(s,1,...i);let d=O.size(u),p=e[2].dataType,f=e[0].dataType===22,h=[{type:12,data:d},{type:12,data:o},{type:12,data:s},{type:12,data:t.blockSize},...J(...e.map((y,_)=>y.dims),u)],g=y=>{let _=M("data",e[0].dataType,e[0].dims.length),w=M("inputIndices",e[1].dataType,e[1].dims.length),x=M("scales",e[2].dataType,e[2].dims.length),v=e.length>3?M("zeroPoint",e[3].dataType,e[3].dims.length):void 0,$=Z("output",p,u.length),k=[_,w,x];v&&k.push(v);let T=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${y.registerUniforms(T).declareVariables(...k,$)}
        ${y.mainStart()}
        let output_indices = ${$.offsetToIndices("global_idx")};
        var indices_indices = ${w.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${$.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${w.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${$.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${$.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${w.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[s]};
        }
        ${_.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${u.length}; i++) {
          let index = ${$.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${_.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${_.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${_.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${x.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${x.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${x.getByIndices("scale_indices")};
        ${v?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${v.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${v.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Oe(p)}(quantized_data - zero_point) * scale;
        ${$.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((y,_)=>_!==1).map(y=>y.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(y,_)=>"rank")},getRunData:()=>({outputs:[{dims:u,dataType:p}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:h}),getShaderSource:g}},Zc=(e,t)=>{let r=e.inputs;qu(r,t),e.compute(ju(e.inputs,t))},Yc=e=>me({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Vu,Gu,Xc,Qc,Og=L(()=>{ie(),se(),Ce(),ue(),Vu=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Gu=(e,t)=>{let r=e[0].dims,i=e[0].dataType,a=r.length,s=e[1].dims,o=e[1].dataType,u=O.normalizeAxis(t.axis,a),d=r[u],p=s.slice(0),f=O.size(p),h=M("input",i,a),g=M("indicesInput",o,s.length),y=Z("output",i,p.length),_=[{type:12,data:f},{type:6,data:d},{type:12,data:u}];return _.push(...J(r,s,p)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:_}),getShaderSource:w=>`
      ${w.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,g,y)}
      ${w.mainStart()}
      ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${y.offsetToIndices("global_idx")};

      var idx = ${g.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${h.type.indices}(outputIndices);
      ${h.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${h.getByIndices("inputIndices")};

      ${y.setByOffset("global_idx","value")};
  }`}},Xc=e=>me({axis:e.axis}),Qc=(e,t)=>{let r=e.inputs;Vu(r),e.compute(Gu(e.inputs,t))}}),Hu,Fu,Jc,ef,Rg=L(()=>{ie(),se(),ue(),Hu=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Fu=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[a,s,o]=Xd.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),u=[a,s];if(!u)throw new Error("Can't use gemm on the given tensors");let d=16,p=Math.ceil(s/d),f=Math.ceil(a/d),h=!0,g=O.size(u),y=[{type:12,data:h?p:g},{type:12,data:a},{type:12,data:s},{type:12,data:o},{type:1,data:t.alpha},{type:1,data:t.beta}],_=["type","type"];e.length===3&&(y.push(...J(e[2].dims)),_.push("rank")),y.push(...J(u));let w=v=>{let $="";t.transA&&t.transB?$="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?$="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?$="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&($="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let k=t.alpha===1?"":"value *= uniforms.alpha;",T=M("a",e[0].dataType,e[0].dims),S=M("b",e[1].dataType,e[1].dims),z=T.type.value,E=null,A=[T,S];e.length===3&&(E=M("c",e[2].dataType,e[2].dims.length),A.push(E));let P=Z("output",e[0].dataType,u.length);A.push(P);let j=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${v.registerUniforms(j).declareVariables(...A)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${z}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${$}
    }

    ${k}
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${z}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=v=>{let $=M("a",e[0].dataType,e[0].dims),k=M("b",e[1].dataType,e[1].dims),T=null,S=[$,k];e.length===3&&(T=M("c",e[2].dataType,e[2].dims.length),S.push(T));let z=Z("output",e[0].dataType,u.length);S.push(z);let E=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],A="",P="";t.transA&&t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,A="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,A="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,A="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,A="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let j=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${v.registerUniforms(E).declareVariables(...S)}
  var<workgroup> tile_a: array<array<${$.type.storage}, ${d}>, ${d}>;
  var<workgroup> tile_b: array<array<${k.type.storage}, ${d}>, ${d}>;
  ${v.mainStart([d,d,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${d};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${d};
    let num_tiles = (uniforms.K - 1) / ${d} + 1;
    var k_start = 0u;
    var value = ${z.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${P}
      k_start = k_start + ${d};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${d}; k++) {
        ${A}
      }
      workgroupBarrier();
    }

    ${j}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${T!=null?`let cOffset = ${T.broadcastedIndicesToOffset("vec2(m, n)",z)}; value += ${z.type.value}(uniforms.beta) * ${T.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return h?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:p*f},programUniforms:y}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:y}),getShaderSource:w}},Jc=e=>{let t=e.transA,r=e.transB,i=e.alpha,a=e.beta;return{transA:t,transB:r,alpha:i,beta:a,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},ef=(e,t)=>{Hu(e.inputs),e.compute(Fu(e.inputs,t))}}),rt,dt,It,Et,Ku,Zu,Yu,Xu,Qu,Ju,el,tl,tf,rf,Bg=L(()=>{ie(),se(),Ce(),ue(),[rt,dt,It,Et]=[0,1,2,3],Ku=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Zu=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Yu=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Xu=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Qu=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Ju=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${rt}] = batch;
     indices[${dt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${It}] = u32(r);
            indices[${Et}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${It}] = u32(clamp(r, 0, H - 1));
          indices[${Et}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${It}] = gs_reflect(r, border[1], border[3]);
          indices[${Et}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,el=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${rt}], indices[${dt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${rt}], indices[${dt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${rt}], indices[${dt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${rt}], indices[${dt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${rt}], indices[${dt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${rt}], indices[${dt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,tl=(e,t)=>{let r=M("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],a=M("grid",e[1].dataType,i.length,2),s=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(s=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[rt,dt,It,Et]=[0,3,1,2]);let o=Z("output",e[0].dataType,s.length),u=r.type.value,d=O.size(s),p=[{type:12,data:d},...J(e[0].dims,i,s)],f=h=>`
  ${h.registerUniform("output_size","u32").declareVariables(r,a,o)}
  ${Zu}
  ${Yu(u)}
  ${Xu(t)}
  ${Qu(t)}
  ${Ju(r,u,t)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${It}]);
      let W_in = i32(uniforms.x_shape[${Et}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${o.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${rt}], indices[${It}], indices[${Et}]);
      let nxy = ${a.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${el(o,u,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:h=>{let g=O.size(s);return{outputs:[{dims:s,dataType:h[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:p}},getShaderSource:f}},tf=(e,t)=>{Ku(e.inputs),e.compute(tl(e.inputs,t))},rf=e=>me({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Be,il,af,ma,rl,bi,nf,sf=L(()=>{ie(),se(),Ce(),pn(),hn(),ue(),Tt(),Be=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,il=(e,t)=>{let r=e[0],i=Be(e,1),a=Be(e,2),s=Be(e,3),o=Be(e,4),u=Be(e,5),d=Be(e,6),p=Be(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],h=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],y=h,_=0,w=0,x=Math.floor(g/t.numHeads);if(d&&p&&O.size(d.dims)&&O.size(p.dims)){if(d.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims[0]!==f||d.dims[1]!==t.numHeads||d.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(p.dims[0]!==f||p.dims[1]!==t.numHeads||p.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[2]!==p.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(p.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=d.dims[2],w=d.dims[2]}else if(d&&O.size(d.dims)||p&&O.size(p.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v;if(i&&O.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');v=2,y=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');v=5,y=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');v=0,y=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}if(s&&O.size(s.dims)>0){if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let $=_+y,k=0;if(o&&O.size(o.dims)>0){k=8;let E=o.dims;throw E.length===1?E[0]===f?k=1:E[0]===3*f+2&&(k=3):E.length===2&&E[0]===f&&E[1]===$&&(k=5),k===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let T=!1,S=g;if(a&&O.size(a.dims)>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(y!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');S=a.dims[2]}else{if(y!==a.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');S=a.dims[1]*a.dims[3],T=!0}}let z=!1;if(o&&O.size(o.dims)>0)throw new Error("Key padding mask is not supported");if(u&&O.size(u.dims)>0){if(u.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(u.dims[0]!==f||u.dims[1]!==t.numHeads||u.dims[2]!==h||u.dims[3]!==$)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:h,pastSequenceLength:_,kvSequenceLength:y,totalSequenceLength:$,maxSequenceLength:w,inputHiddenSize:0,hiddenSize:g,vHiddenSize:S,headSize:x,vHeadSize:Math.floor(S/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:k,scale:t.scale,broadcastResPosBias:z,passPastInKv:T,qkvFormat:v}},af=e=>me({...e}),ma=me({perm:[0,2,1,3]}),rl=(e,t,r,i,a,s,o)=>{let u=[i,a,s],d=O.size(u),p=[{type:12,data:d},{type:12,data:o},{type:12,data:s}],f=h=>{let g=Z("qkv_with_bias",t.dataType,u),y=M("qkv",t.dataType,u),_=M("bias",r.dataType,u),w=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${h.registerUniforms(w).declareVariables(y,_,g)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},bi=(e,t,r,i,a,s,o,u)=>{let d=s;if(o&&O.size(o.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return d=rl(e,s,o,t,i,r*a,u),d=d.reshape([t,i,r,a]),r===1||i===1?d:e.compute(Le(d,ma.perm),{inputs:[d],outputs:[-1]})[0]}else return s.dims.length===3&&(d=s.reshape([t,i,r,a])),r===1||i===1?d:e.compute(Le(d,ma.perm),{inputs:[d],outputs:[-1]})[0]},nf=(e,t)=>{let r=il(e.inputs,t),i=e.inputs[0],a=Be(e.inputs,1),s=Be(e.inputs,2),o=Be(e.inputs,3),u=Be(e.inputs,4),d=Be(e.inputs,5),p=Be(e.inputs,6),f=Be(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(a?.dims.length===5)throw new Error("Packed KV is not implemented");let h=a&&s&&a.dims.length===4&&s.dims.length===4,g=bi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,o,0);if(h)return Ci(e,g,a,s,u,void 0,p,f,d,r);if(!a||!s)throw new Error("key and value must be provided");let y=bi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,a,o,r.hiddenSize),_=bi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,s,o,2*r.hiddenSize);Ci(e,g,y,_,u,void 0,p,f,d,r)}}),al,nl,sl,ol,Za,of,uf,lf=L(()=>{ie(),se(),Ce(),ue(),al=e=>{if(!e||e.length<1)throw new Error("too few inputs")},nl=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),i=r.length),me({numOutputs:i,axis:t.axis,splitSizes:r})},sl=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Y("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,ol=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let a=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(a):i===0?r.push(`if (output_number == ${i}u) { ${a} }`):i===t-1?r.push(`else { ${a} }`):r.push(`else if (output_number == ${i}) { ${a} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Za=(e,t)=>{let r=e[0].dims,i=O.size(r),a=e[0].dataType,s=O.normalizeAxis(t.axis,r.length),o=new Array(t.numOutputs),u=M("input",a,r.length),d=new Array(t.numOutputs),p=[],f=[],h=0,g=[{type:12,data:i}];for(let _=0;_<t.numOutputs;_++){h+=t.splitSizes[_],d[_]=h;let w=r.slice();w[s]=t.splitSizes[_],f.push(w),o[_]=Z(`output${_}`,a,w.length),p.push({dims:f[_],dataType:e[0].dataType})}g.push({type:12,data:d},...J(r,...f));let y=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",d.length).declareVariables(u,...o)}
  ${sl(d.length)}
  ${ol(o)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${u.offsetToIndices("global_idx")};
    var index = ${u.indicesGet("indices",s)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Y("uniforms.size_in_split_axis","output_number - 1u",d.length)};
      ${u.indicesSet("indices",s,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:p,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:g})}},of=(e,t)=>{al(e.inputs);let r=e.inputs.length===1?t:nl(e.inputs,t);e.compute(Za(e.inputs,r),{inputs:[0]})},uf=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return me({axis:t,numOutputs:i,splitSizes:r})}}),ul,nr,df,pf=L(()=>{ie(),se(),Ce(),ue(),ul=(e,t)=>{let[r,i,a,s]=e,{numHeads:o,rotaryEmbeddingDim:u}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!O.areEqual(i.dims,[])&&!O.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(!O.areEqual(a.dims,s.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(u>0&&o===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let d=r.dims[0],p=r.dims[r.dims.length-2],f=a.dims[0],h=O.sizeFromDimension(r.dims,1)/p,g=u===0?a.dims[1]*2:h/o;if(u>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(d!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(p!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(g/2!==a.dims[1]&&u/2!==a.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${a.dims[1]}`);if(p>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},nr=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:a,scale:s}=t,o=e[0].dims[0],u=O.sizeFromDimension(e[0].dims,1),d=e[0].dims[e[0].dims.length-2],p=u/d,f=e[2].dims[1],h=a===0?f*2:p/i,g=new Array(o,d,p/h,h-f),y=O.computeStrides(g),_=[{type:1,data:s},{type:12,data:g},{type:12,data:y},...e[0].dims.length===3?new Array({type:12,data:[u,p,h,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[u,h,d*h,1]}):[],...J(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],w=x=>{let v=M("input",e[0].dataType,e[0].dims.length),$=M("position_ids",e[1].dataType,e[1].dims.length),k=M("cos_cache",e[2].dataType,e[2].dims.length),T=M("sin_cache",e[3].dataType,e[3].dims.length),S=Z("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:y.length},{name:"input_output_strides",type:"u32",length:y.length}]),`
        ${x.declareVariables(v,$,k,T,S)}

        ${x.mainStart(Zt)}
          let half_rotary_emb_dim = uniforms.${k.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${$.broadcastedIndicesToOffset("bsnh.xy",Z("",$.type.tensor,2))};
            let position_id =
                u32(${$.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${v.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} -
                ${v.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${S.setByOffset("i","re")}
            let im = ${v.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} +
                ${v.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${S.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${S.setByOffset("k",v.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:me({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(g)/Zt)},programUniforms:_})}},df=(e,t)=>{ul(e.inputs,t),e.compute(nr(e.inputs,t))}}),ll,dl,ga,pl,cf,Mg=L(()=>{Ce(),ie(),hn(),sf(),lf(),Tt(),pf(),ue(),ll=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],a=e[2],s=e[3],o=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let u=!1,d=r.dims[0],p=r.dims[1],f=r.dims.length===3?u?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],h=p,g=0,y=!i||i.dims.length===0,_=Math.floor(y?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);y&&(f=_*t.numHeads);let w=s&&s.dims.length!==0,x=o&&o.dims.length!==0;if(w&&s.dims.length===4&&s.dims[0]===d&&s.dims[1]!==t.kvNumHeads&&s.dims[2]===t.kvNumHeads&&s.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if(w&&x){if(s.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=s.dims[2]}else if(w||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');h=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');h=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');h=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}let $=0,k=!1,T=t.kvNumHeads?_*t.kvNumHeads:f;if(a&&a.dims.length>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(h!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=a.dims[2]}else{if(h!==a.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');T=a.dims[1]*a.dims[3],k=!0}}let S=e.length>4?e[5]:void 0;if(S&&S.dims.length!==1&&S.dims[0]!==d)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:d,sequenceLength:p,pastSequenceLength:g,kvSequenceLength:h,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:T,headSize:_,vHeadSize:Math.floor(T/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:k,qkvFormat:v}},dl=me({perm:[0,2,1,3]}),ga=(e,t,r)=>{let i=t,a=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,a,r.headSize]),i=e.compute(Le(i,dl.perm),{inputs:[i],outputs:[-1]})[0]),i},pl=(e,t,r,i)=>{let a=7,s=["type","type"],o=[e*t],u=e*t,d=[{type:12,data:u},{type:12,data:t},{type:12,data:e}],p=f=>{let h=M("seq_lens",r.dataType,r.dims),g=M("total_seq_lens",i.dataType,i.dims),y=Z("pos_ids",a,o),_=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${f.registerUniforms(_).declareVariables(h,g,y)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${g.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${h.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${y.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:o,dataType:a}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p}},cf=(e,t)=>{let r=ll(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],a=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,s=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,o=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,u=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,d=e.inputs.length>4?e.inputs[5]:void 0,p=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,h=me({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[g,y,_]=!a&&!s?e.compute(Za([i],h),{inputs:[i],outputs:[-1,-1,-1]}):[i,a,s],w,x;if(t.doRotary){let T=e.compute(pl(r.batchSize,r.sequenceLength,d,p),{inputs:[d,p],outputs:[-1]})[0],S=e.inputs[7],z=e.inputs[8],E=me({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),A=[g,T,S,z],P=[-1];w=e.compute(nr(A,E),{inputs:A,outputs:P})[0],A.splice(0,1,y);let j=me({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute(nr(A,j),{inputs:A,outputs:P})[0]}let v=bi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?w:g,void 0,0),$=ga(e,t.doRotary?x:y,r),k=ga(e,_,r);Ci(e,v,$,k,void 0,void 0,o,u,void 0,r,d,p)}}),ya,cl,fl,ff,Ng=L(()=>{ie(),se(),Tt(),ue(),ya=(e,t,r,i,a,s,o,u)=>{let d=Te(s),p=d===1?"f32":`vec${d}f`,f=d===1?"vec2f":`mat2x${d}f`,h=a*o,g=64;h===1&&(g=256);let y=[a,o,s/d],_=[a,o,2],w=["rank","type","type"],x=[];x.push(...J(y,_));let v=$=>{let k=M("x",t.dataType,3,d),T=M("scale",r.dataType,r.dims),S=M("bias",i.dataType,i.dims),z=Z("output",1,3,2),E=[k,T,S,z];return`
  var<workgroup> workgroup_shared : array<${f}, ${g}>;
  const workgroup_size = ${g}u;
  ${$.declareVariables(...E)}
  ${$.mainStart(g)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${p}(0);
    var squared_sum = ${p}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${p}(${k.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${xt("workgroup_shared[0][0]",d)} / f32(hight * ${d});
      let squared_sum_final = ${xt("workgroup_shared[0][1]",d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${u}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${d};${u};${g}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:h},programUniforms:x}),getShaderSource:v},{inputs:[t,r,i],outputs:[-1]})[0]},cl=(e,t,r)=>{let i=t[0].dims,a=i,s=2,o=i[0],u=i[1],d=O.sizeFromDimension(i,s),p=Te(d),f=O.size(a)/p,h=ya(e,t[0],t[1],t[2],o,d,u,r.epsilon),g=[o,u,d/p],y=[o,u],_=["type","none"],w=x=>{let v=M("x",t[0].dataType,g.length,p),$=M("scale_shift",1,y.length,2),k=Z("output",t[0].dataType,g.length,p),T=[v,$,k];return`
  ${x.registerUniform("output_size","u32").declareVariables(...T)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${k.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${$.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${v.getByOffset("global_idx")} * ${k.type.value}(scale_shift.x) + ${k.type.value}(scale_shift.y);
      ${k.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${p}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...J(g,y,g)]}),getShaderSource:w},{inputs:[t[0],h]})},fl=(e,t,r)=>{let i=t[0].dims,a=i,s=i[0],o=i[i.length-1],u=O.sizeFromDimension(i,1)/o,d=Te(o),p=O.size(a)/d,f=[{type:12,data:u},{type:12,data:Math.floor(o/d)}],h=["type","type"],g=!1,y=[0,i.length-1];for(let v=0;v<i.length-2;v++)g=g||i[v+1]!==1,y.push(v+1);g=g&&i[i.length-1]!==1;let _=g?e.compute(Le(e.inputs[0],y),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(v,$)=>i[y[$]])),w=ya(e,_,t[1],t[2],s,u,o,r.epsilon),x=v=>{let $=Ee(t[0].dataType),k=d===1?"vec2f":`mat${d}x2f`,T=E=>{let A=E===0?"x":"y",P=d===1?"f32":`vec${d}f`;switch(d){case 1:return`${$}(${P}(scale.${A}))`;case 2:return`vec2<${$}>(${P}(scale[0].${A}, scale[1].${A}))`;case 4:return`vec4<${$}>(${P}(scale[0].${A}, scale[1].${A}, scale[2].${A}, scale[3].${A}))`;default:throw new Error(`Not supported compoents ${d}`)}},S=M("input",t[0].dataType,t[0].dims,d),z=Z("output",t[0].dataType,a,d);return`
  @group(0) @binding(0) var<storage, read> input : array<${S.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${k}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${z.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${v.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${T(0)}, ${T(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${d}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:x},{inputs:[t[0],w]})},ff=(e,t)=>{t.format==="NHWC"?fl(e,e.inputs,t):cl(e,e.inputs,t)}}),hl,ml,hf,Dg=L(()=>{ie(),se(),ue(),hl=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},ml=(e,t,r)=>{let i=t.simplified,a=e[0].dims,s=e[1],o=!i&&e[2],u=a,d=O.normalizeAxis(t.axis,a.length),p=O.sizeToDimension(a,d),f=O.sizeFromDimension(a,d),h=O.size(s.dims),g=o?O.size(o.dims):0;if(h!==f||o&&g!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${h} and bias size of ${g}`);let y=[];for(let S=0;S<a.length;++S)S<d?y.push(a[S]):y.push(1);let _=Te(f),w=["type","type"],x=[{type:12,data:p},{type:1,data:f},{type:12,data:Math.floor(f/_)},{type:1,data:t.epsilon}];o&&w.push("type");let v=r>1,$=r>2,k=S=>{let z=Ee(e[0].dataType),E=[M("x",e[0].dataType,e[0].dims,_),M("scale",s.dataType,s.dims,_)];o&&E.push(M("bias",o.dataType,o.dims,_)),E.push(Z("output",e[0].dataType,u,_)),v&&E.push(Z("mean_data_output",1,y)),$&&E.push(Z("inv_std_output",1,y));let A=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${S.registerUniforms(A).declareVariables(...E)}
  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${La("f32",_)};
    var mean_square_vector = ${La("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Ht(z,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${xt("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${xt("mean_square_vector",_)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Ht(z,_,"x[j + offset]")};
      let f32scale = ${Ht(z,_,"scale[j]")};
      output[j + offset] = ${E[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${o?`+ ${Ht(z,_,"bias[j]")}`:""}
      );
    }

    ${v?"mean_data_output[global_idx] = mean":""};
    ${$?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},T=[{dims:u,dataType:e[0].dataType}];return v&&T.push({dims:y,dataType:1}),$&&T.push({dims:y,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${r};${i}`,inputDependencies:w},getRunData:()=>({outputs:T,dispatchGroup:{x:Math.ceil(p/64)},programUniforms:x}),getShaderSource:k}},hf=(e,t)=>{hl(e.inputs),e.compute(ml(e.inputs,t,e.outputCount))}}),gl,mf,Pg=L(()=>{se(),bn(),wn(),gl=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},mf=e=>{gl(e.inputs);let t=Kt.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(_n(e.inputs,{activation:""},t));else{let a=t[t.length-2],s=O.size(e.inputs[0].dims.slice(0,-2)),o=O.size(e.inputs[1].dims.slice(0,-2));if(s!==1&&a===1&&o===1){let u=e.inputs[0].reshape([1,s,i]),d=e.inputs[1].reshape([1,i,r]),p=[1,s,r],f=[u,d];e.compute(ar(f,{activation:""},t,p),{inputs:f})}else e.compute(ar(e.inputs,{activation:""},t))}}}),yl,_l,bl,gf,yf,Ug=L(()=>{ie(),se(),Ce(),ue(),yl=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let a=Math.floor((t.k+t.blockSize-1)/t.blockSize),s=t.blockSize/8*t.bits,o=e[1];if(!O.areEqual(o.dims,[t.n,a,s]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let u=e[2].dims;if(O.size(u)!==t.n*a)throw new Error("scales input size error.");if(e.length===4){let d=e[3].dims,p=t.n*(t.bits===8?a:Math.floor((a*t.bits+7)/8));if(O.size(d)!==p)throw new Error("zeroPoints input size error.")}},_l=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],s=t.k,o=t.n,u=r.slice(0,i-2),d=O.size(u),p=e[1].dims[2]/4,f=e[0].dataType,h=Te(t.k),g=Te(p),y=Te(o),_=u.concat([a,o]),w=a>1&&o/y%2===0?2:1,x=O.size(_)/y/w,v=64,$=[],k=[d,a,s/h],T=O.convertShape(e[1].dims).slice();T.splice(-1,1,p/g),$.push(...J(k)),$.push(...J(T)),$.push(...J(e[2].dims)),e.length===4&&$.push(...J(O.convertShape(e[3].dims)));let S=[d,a,o/y];$.push(...J(S));let z=E=>{let A=k.length,P=M("a",e[0].dataType,A,h),j=M("b",12,T.length,g),G=M("scales",e[2].dataType,e[2].dims.length),Q=[P,j,G],ae=e.length===4?M("zero_points",12,e[3].dims.length):void 0;ae&&Q.push(ae);let V=S.length,oe=Z("output",e[0].dataType,V,y),ee=Ee(e[0].dataType),F=(()=>{switch(h){case 1:return`array<${ee}, 8>`;case 2:return`mat4x2<${ee}>`;case 4:return`mat2x4<${ee}>`;default:throw new Error(`${h}-component is not supported.`)}})(),ne=()=>{let U=`
          // reuse a data
            var input_offset = ${P.indicesToOffset(`${P.type.indices}(batch, row, word_offset)`)};
            var a_data: ${F};
            for (var j: u32 = 0; j < ${8/h}; j++) {
              a_data[j] = ${P.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let q=0;q<y*w;q++)U+=`
            b_value = ${g===1?`b${q}_data`:`b${q}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${F}(${Array.from({length:4},(re,ce)=>`${ee}(b_value_lower[${ce}]), ${ee}(b_value_upper[${ce}])`).join(", ")});
            b_dequantized_values = ${h===1?`${F}(${Array.from({length:8},(re,ce)=>`(b_quantized_values[${ce}] - ${ae?`zero_point${q}`:"zero_point"}) * scale${q}`).join(", ")});`:`(b_quantized_values - ${F}(${Array(8).fill(`${ae?`zero_point${q}`:"zero_point"}`).join(",")})) * scale${q};`};
            workgroup_shared[local_id.x * ${w} + ${Math.floor(q/y)}]${y>1?`[${q%y}]`:""} += ${Array.from({length:8/h},(re,ce)=>`${h===1?`a_data[${ce}] * b_dequantized_values[${ce}]`:`dot(a_data[${ce}], b_dequantized_values[${ce}])`}`).join(" + ")};
          `;return U},H=()=>{let U=`
            var col_index = col * ${y};
            ${ae?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${ee}(8);`}
            `;for(let q=0;q<y*w;q++)U+=`
            let scale${q} = ${G.getByOffset("col_index * nBlocksPerCol + block")};
            ${ae?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${ae.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${q} = ${ee}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return U},_e=()=>{let U=`col_index = col * ${y};`;for(let q=0;q<y*w;q++)U+=`
            let b${q}_data = ${j.getByIndices(`${j.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return U+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${F};
            var b_dequantized_values: ${F};`,U};return`
        var<workgroup> workgroup_shared: array<${oe.type.value}, ${w*v}>;
        ${E.declareVariables(...Q,oe)}
        ${E.mainStart([v,1,1])}
          let output_indices = ${oe.offsetToIndices(`(global_idx / ${v}) * ${w}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${v}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/h};
            ${H()}
            for (var word: u32 = 0; word < ${p}; word += ${g}) {
              ${_e()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${ne()}
                word_offset += ${8/h};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${w}) {
            var output_value: ${oe.type.value} = ${oe.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${v}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${w};
            }
            ${oe.setByIndices(`${oe.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${h};${g};${y};${w};${v}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x},programUniforms:$}),getShaderSource:z}},bl=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],s=t.k,o=t.n,u=r.slice(0,i-2),d=O.size(u),p=e[1].dims[2]/4,f=e[0].dataType,h=Te(t.k),g=Te(p),y=u.concat([a,o]),_=128,w=o%8===0?8:o%4===0?4:1,x=_/w,v=x*g*8,$=v/h,k=v/t.blockSize,T=O.size(y)/w,S=[],z=[d,a,s/h],E=O.convertShape(e[1].dims).slice();E.splice(-1,1,p/g),S.push(...J(z)),S.push(...J(E)),S.push(...J(e[2].dims)),e.length===4&&S.push(...J(O.convertShape(e[3].dims)));let A=[d,a,o];S.push(...J(A));let P=j=>{let G=z.length,Q=M("a",e[0].dataType,G,h),ae=M("b",12,E.length,g),V=M("scales",e[2].dataType,e[2].dims.length),oe=[Q,ae,V],ee=e.length===4?M("zero_points",12,e[3].dims.length):void 0;ee&&oe.push(ee);let F=A.length,ne=Z("output",e[0].dataType,F),H=Ee(e[0].dataType),_e=()=>{switch(h){case 1:return`
          let a_data0 = vec4<${H}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${H}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${H}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${H}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${h}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${Q.type.value}, ${$}>;
        var<workgroup> inter_results: array<array<${ne.type.value}, ${x}>, ${w}>;
        ${j.declareVariables(...oe,ne)}
        ${j.mainStart([x,w,1])}
          let output_indices = ${ne.offsetToIndices(`workgroup_index * ${w}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${k} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${$};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${$}; a_offset += ${_})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${Q.getByIndices(`${Q.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${Q.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${k} + local_id.x;
            ${ee?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${ee.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${H}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${H}(8);`}
            let scale = ${V.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${ae.getByIndices(`${ae.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/h};
            for (var i: u32 = 0; i < ${g}; i++) {
              ${_e()}
              let b_value = ${g===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${H}>(${Array.from({length:4},(U,q)=>`${H}(b_value_lower[${q}]), ${H}(b_value_upper[${q}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${H}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(U,q)=>`${`dot(a_data${q}, b_dequantized_values[${q}])`}`).join(" + ")};
              word_offset += ${8/h};
            }
            workgroupBarrier();
          }

          if (local_idx < ${w}) {
            var output_value: ${ne.type.value} = ${ne.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${ne.setByIndices(`${ne.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${h};${g};${x};${w}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:f}],dispatchGroup:{x:T},programUniforms:S}),getShaderSource:P}},gf=(e,t)=>{yl(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(bl(e.inputs,t)):e.compute(_l(e.inputs,t))},yf=e=>me(e)}),wl,$l,vl,xl,Tl,Cl,kl,Sl,_f,Lg=L(()=>{ie(),se(),ue(),wl=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},$l=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
            k = i32(${e.indicesGet("indices",a)}) - ${Y("uniforms.pads",a,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Y("uniforms.x_shape",a,t)})) {
              break;
            }
            offset += k * i32(${Y("uniforms.x_strides",a,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},vl=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${Y("uniforms.pads",a,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Y("uniforms.x_shape",a,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Y("uniforms.x_shape",a,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Y("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},xl=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${Y("uniforms.pads",a,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Y("uniforms.x_shape",a,t)})) {
                  k = i32(${Y("uniforms.x_shape",a,t)}) - 1;
                }
                offset += k * i32(${Y("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Tl=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${Y("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${Y("uniforms.x_shape",a,t)}]);
                }
                if (k >= i32(${Y("uniforms.x_shape",a,t)})) {
                  k -= i32(${Y("uniforms.x_shape",a,t)});
                }
                offset += k * i32(${Y("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Cl=(e,t,r)=>{switch(r.mode){case 0:return $l(e,t,r.pads.length);case 1:return vl(e,t,r.pads.length);case 2:return xl(e,t,r.pads.length);case 3:return Tl(e,t,r.pads.length);default:throw new Error("Invalid mode")}},kl=(e,t)=>{let r=O.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,a=O.size(r),s=[{type:12,data:a},{type:6,data:t.pads}],o=e.length>=3&&e[2].data;t.mode===0&&s.push({type:o?e[2].dataType:1,data:t.value}),s.push(...J(e[0].dims,r));let u=["rank"],d=p=>{let f=Z("output",e[0].dataType,r.length),h=M("x",e[0].dataType,i.length),g=h.type.value,y=Cl(f,i.length,t),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&_.push({name:"constant_value",type:o?g:"f32"}),`
            ${p.registerUniforms(_).declareVariables(h,f)}
            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${y}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${o}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(r)/64)},programUniforms:s}),getShaderSource:d}},Sl=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,a=e[0].dims.length,s=new Int32Array(2*a).fill(0);if(e.length>=4){let u=e[3].getBigInt64Array();for(let d=0;d<u.length;d++)s[Number(u[d])]=Number(r[d]),s[Number(u[d])+a]=Number(r[d+u.length])}else r.forEach((u,d)=>s[Number(d)]=Number(u));let o=[];return s.forEach(u=>o.push(u)),{mode:t.mode,value:i,pads:o}}else return t},_f=(e,t)=>{wl(e.inputs);let r=Sl(e.inputs,t);e.compute(kl(e.inputs,r),{inputs:[0]})}}),pi,_a,ba,wa,$a,Il,El,va,xa,bf,wf,Ta,$f,vf,Ca,xf,Tf,Cf,kf,Wg=L(()=>{Ve(),ie(),se(),ue(),pi=e=>{if(we.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},_a=(e,t,r)=>{let i=t.format==="NHWC",a=e.dims.slice();i&&a.splice(1,0,a.pop());let s=Object.hasOwnProperty.call(t,"dilations"),o=t.kernelShape.slice(),u=t.strides.slice(),d=s?t.dilations.slice():[],p=t.pads.slice();ir.adjustPoolAttributes(r,a,o,u,d,p);let f=ir.computePoolOutputShape(r,a,u,d,o,p,t.autoPad),h=Object.assign({},t);s?Object.assign(h,{kernelShape:o,strides:u,pads:p,dilations:d,cacheKey:t.cacheKey}):Object.assign(h,{kernelShape:o,strides:u,pads:p,cacheKey:t.cacheKey});let g=f.slice();return g.push(g.splice(1,1)[0]),[h,i?g:f]},ba=(e,t)=>{let r=t.format==="NHWC",i=O.size(e),a=O.size(t.kernelShape),s=[{type:12,data:i},{type:12,data:a}],o=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let u=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],p=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],h=!!(p+f);s.push({type:12,data:u},{type:12,data:d},{type:12,data:p},{type:12,data:f}),o.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let y=t.kernelShape[t.kernelShape.length-2],_=t.strides[t.strides.length-2],w=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];g=!!(w+x),s.push({type:12,data:y},{type:12,data:_},{type:12,data:w},{type:12,data:x}),o.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[s,o,!0,h,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let u=O.computeStrides(t.kernelShape);s.push({type:12,data:u},{type:12,data:t.pads},{type:12,data:t.strides}),o.push({name:"kernelStrides",type:"u32",length:u.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let d=t.pads.reduce((p,f)=>p+f);return[s,o,!!d,!1,!1]}},wa=(e,t,r,i,a,s,o,u,d,p,f,h)=>{let g=a.format==="NHWC",y=t.type.value,_=Z("output",t.type.tensor,i);if(a.kernelShape.length<=2){let w="",x="",v="",$=r-(g?2:1);if(f?w=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${$}] < 0 || xIndices[${$}]
                      >= uniforms.x_shape[${$}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`:w=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`,a.kernelShape.length===2){let k=r-(g?3:2);h?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${k}] < 0 || xIndices[${k}] >= uniforms.x_shape[${k}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                `,v=`
              }
            `}return`
            ${e.registerUniforms(d).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var value = ${y}(${u});
              var pad = 0;
              ${x}
              ${w}
              ${v}
              ${o}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let w=a.kernelShape.length,x=a.pads.length,v="";return p?v=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${s}
              }`:v=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${s}
            `,`
            ${e.registerUniforms(d).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var offsets: array<u32, ${w}>;

              var value = ${y}(${u});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${w-1}u; j++) {
                  offsets[j] = offset / ${Y("uniforms.kernelStrides","j",w)};
                  offset -= offsets[j] * ${Y("uniforms.kernelStrides","j",w)};
                }
                offsets[${w-1}] = offset;

                isPad = false;
                for (var j = ${r-w}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${Y("uniforms.strides",`j - ${r-w}u`,w)}
                    + offsets[j - ${r-w}u] - ${Y("uniforms.pads","j - 2u",x)};
                  ${v}
              }
              ${o}

              output[global_idx] = value;
            }`}},$a=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Il=e=>`${$a(e)};${e.countIncludePad}`,El=e=>`${$a(e)};${e.storageOrder};${e.dilations}`,va=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),xa=(e,t,r,i)=>{let[a,s]=_a(t,i,r),o=M("x",t.dataType,t.dims.length),u=o.type.value,d="value += x_val;",p="";a.countIncludePad?p+=`value /= ${u}(uniforms.kernelSize);`:p+=`value /= ${u}(i32(uniforms.kernelSize) - pad);`;let[f,h,g,y,_]=ba(s,a);f.push(...J(t.dims,s));let w=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${g};${y};${_}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(s)/64)},programUniforms:f}),getShaderSource:x=>wa(x,o,t.dims.length,s.length,a,d,p,0,h,g,y,_)}},bf=e=>{let t=e.count_include_pad!==0,r=va(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Il(i)}},wf=(e,t)=>{pi(e.inputs),e.compute(xa("AveragePool",e.inputs[0],!1,t))},Ta={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},$f=e=>{let t=e.format;return{format:t,...Ta,cacheKey:t}},vf=(e,t)=>{pi(e.inputs),e.compute(xa("GlobalAveragePool",e.inputs[0],!0,t))},Ca=(e,t,r,i)=>{let[a,s]=_a(t,i,r),o=`
      value = max(x_val, value);
    `,u="",d=M("x",t.dataType,t.dims.length),p=["rank"],[f,h,g,y,_]=ba(s,a);return f.push(...J(t.dims,s)),{name:e,shaderCache:{hint:`${i.cacheKey};${g};${y};${_}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(s)/64)},programUniforms:f}),getShaderSource:w=>wa(w,d,t.dims.length,s.length,a,o,u,t.dataType===10?-65504:-1e5,h,g,y,_)}},xf=(e,t)=>{pi(e.inputs),e.compute(Ca("MaxPool",e.inputs[0],!1,t))},Tf=e=>{let t=e.storage_order,r=e.dilations,i=va(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let a={storageOrder:t,dilations:r,...i,cacheKey:""};return{...a,cacheKey:El(a)}},Cf=e=>{let t=e.format;return{format:t,...Ta,cacheKey:t}},kf=(e,t)=>{pi(e.inputs),e.compute(Ca("GlobalMaxPool",e.inputs[0],!0,t))}}),zl,Al,Sf,If,qg=L(()=>{ie(),se(),Ce(),ue(),zl=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((a,s)=>s===t.axis||a===e[0].dims[s]).reduce((a,s)=>a&&s,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Al=(e,t)=>{let r=O.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,a=i===3,s=e[0].dims,o=e[1].dataType,u=O.size(s),d=i===3||i===2,p=d?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,h=e.length>2?e[2]:void 0,g=h?d?[Math.ceil(O.size(h.dims)/4)]:h.dims:void 0,y=f.length===0||f.length===1&&f[0]===1,_=y===!1&&f.length===1,w=Te(u),x=y&&(!d||w===4),v=x?w:1,$=x&&!d?w:1,k=M("input",d?12:i,p.length,$),T=M("scale",o,f.length),S=h?M("zero_point",d?12:i,g.length):void 0,z=Z("output",o,s.length,v),E=[k,T];S&&E.push(S);let A=[p,f];h&&A.push(g);let P=[{type:12,data:u/v},{type:12,data:r},{type:12,data:t.blockSize},...J(...A,s)],j=G=>{let Q=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${G.registerUniforms(Q).declareVariables(...E,z)}
      ${G.mainStart()}
          ${G.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${z.offsetToIndices("global_idx")};

          // Set input x
          ${d?`
            let input = ${k.getByOffset("global_idx / 4")};
            let x_vec = ${a?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${v===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${k.getByOffset("global_idx")};`};

          // Set scale input
          ${y?`let scale_value= ${T.getByOffset("0")}`:_?`
            let scale_index = ${z.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${T.getByOffset("scale_index")};`:`
            var scale_indices: ${T.type.indices} = output_indices;
            let index = ${T.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${T.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${T.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${S?y?d?`
                let zero_point_input = ${S.getByOffset("0")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${S.getByOffset("0")}`:_?d?`
                let zero_point_index = ${z.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${S.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${z.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${S.getByOffset("zero_point_index")};`:d?`
                let zero_point_offset = ${T.indicesToOffset("scale_indices")};
                let zero_point_input = ${S.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${S.getByIndices("scale_indices")};`:`let zero_point_value = ${d?a?"i32":"u32":k.type.value}(0);`};
      // Compute and write output
      ${z.setByOffset("global_idx",`${z.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:S?["rank","rank","rank"]:["rank","rank"]},getShaderSource:j,getRunData:()=>({outputs:[{dims:s,dataType:o}],dispatchGroup:{x:Math.ceil(u/v/64),y:1,z:1},programUniforms:P})}},Sf=(e,t)=>{zl(e.inputs,t),e.compute(Al(e.inputs,t))},If=e=>me({axis:e.axis,blockSize:e.blockSize})}),Ol,Rl,Ef,jg=L(()=>{Ve(),ie(),ue(),Ol=(e,t,r)=>{let i=e===t,a=e<t&&r<0,s=e>t&&r>0;if(i||a||s)throw new Error("Range these inputs' contents are invalid.")},Rl=(e,t,r,i)=>{let a=Math.abs(Math.ceil((t-e)/r)),s=[a],o=a,u=[{type:12,data:o},{type:i,data:e},{type:i,data:r},...J(s)],d=p=>{let f=Z("output",i,s.length),h=f.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:h},{name:"delta",type:h}];return`
        ${p.registerUniforms(g).declareVariables(f)}
        ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${h}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:d,getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u})}},Ef=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),we.webgpu.validateInputContent&&Ol(t,r,i),e.compute(Rl(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),Bl,Ml,zf,Af,Vg=L(()=>{ie(),se(),Ce(),ue(),Bl=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let a=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,s=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${a}bitcast<${i}>(oldValue) + (${r})${s}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${a}max(bitcast<f32>(oldValue), (${r}))${s}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${a}min(bitcast<${i}>(oldValue), (${r}))${s}`;case"mul":return`${a}(bitcast<${i}>(oldValue) * (${r}))${s}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Ml=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r,s=1,o=Math.ceil(O.sizeToDimension(i,i.length-1)/s),u=i[i.length-1],d=O.sizeFromDimension(r,u),p=[{type:12,data:o},{type:12,data:u},{type:12,data:d},...J(e[1].dims,e[2].dims,a)],f=h=>{let g=M("indices",e[1].dataType,e[1].dims.length),y=M("updates",e[2].dataType,e[2].dims.length,s),_=t.reduction!=="none"&&t.reduction!==""?ap("output",e[0].dataType,a.length):Z("output",e[0].dataType,a.length,s);return`
      ${h.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,y,_)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Bl(t.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:f}},zf=e=>me({reduction:e.reduction}),Af=(e,t)=>{e.compute(Ml(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Nl,Dl,Pl,ka,Ul,Ll,Wl,ql,jl,Vl,Gl,Hl,Sa,Fl,Kl,Zl,Yl,Xl,Of,Rf,Gg=L(()=>{ie(),se(),Ce(),ue(),Nl=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Dl=(e,t,r)=>{t.every(a=>a>=0&&a<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((a,s)=>i[a]=e[s]),i},Pl=(e,t,r,i,a,s)=>{let[o,u,d]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],p=e[0].dims.length;if(o>0&&e.length>o&&e[o].dims.length>0)e[o].getFloat32Array().forEach(f=>s.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0){if(e[u].getFloat32Array().forEach(f=>i.push(f)),i.length!==0&&i.length!==p&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Nl(i,t),t.axes.length>0&&Dl(i,t.axes,p).forEach((f,h)=>i[h]=f)}if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0&&(e[d].getBigInt64Array().forEach(f=>a.push(Number(f))),a.length!==0&&a.length!==p&&r>=18&&a.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof a<"u"&&i.length>0&&a.length>p)throw new Error("Resize requires only of scales or sizes to be specified")},ka=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,Ul=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${ka("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${ka("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Ll=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Wl=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),a=e.length===0?i:e.slice();return t.length>0?(t.forEach((s,o)=>{i[s]=a[o],i[o+r]=a[t.length+o]}),i):a},ql=(e,t,r,i)=>{let a=[];if(r.length>0)if(i.length>0){if(e.forEach(s=>a.push(s)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((s,o)=>a[s]=r[o])}else r.forEach(s=>a.push(s));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");a=e.map((s,o)=>Math.round(s*t[o]))}return a},jl=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(s=>t[s]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(s=>t[s]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let a=e.slice();return r.axes.length>0?(r.axes.forEach(s=>t[s]=i),r.axes.forEach(s=>a[s]=Math.round(e[s]*t[s]))):(t.fill(i,0,t.length),a.forEach((s,o)=>a[o]=Math.round(s*t[o]))),a},Vl=(e,t,r,i,a)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Y("uniforms.scales","i",i)};
        var roi_low = ${Y("uniforms.roi","i",a)};
        var roi_hi = ${Y("uniforms.roi",`i + ${t.length}`,a)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Y("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Y("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Gl=(e,t,r,i,a,s,o)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Y("uniforms.scales","i",a)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Y("uniforms.roi","i",s)};
          var roi_hi = ${Y("uniforms.roi",`i + ${r.length}`,s)};
          var input_shape_i = ${Y("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${Y("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${o} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Hl=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Y("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Sa=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Fl=(e,t,r,i,a)=>{let[s,o,u,d]=r.length===2?[-1,0,1,-1]:[0,2,3,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(row, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(col, ${r[u]} - 1))`)};
      ${Sa(e,d,s,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${p} = originalIndices[${o}];
      var col:${p} = originalIndices[${u}];
      ${i?`if (row < 0 || row > (${r[o]} - 1) || col < 0 || col > (${r[u]} - 1)) {
        return ${a};
      }`:""};
      row = max(0, min(row, ${r[o]} - 1));
      col = max(0, min(col, ${r[u]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${s}])`:"0"};
      var x11: ${p} = getInputValue(batch, channel, row1, col1);
      var x12: ${p} = getInputValue(batch, channel, row1, col2);
      var x21: ${p} = getInputValue(batch, channel, row2, col1);
      var x22: ${p} = getInputValue(batch, channel, row2, col2);
      var dx1: ${p} = abs(row - ${p}(row1));
      var dx2: ${p} = abs(${p}(row2) - row);
      var dy1: ${p} = abs(col - ${p}(col1));
      var dy2: ${p} = abs(${p}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Kl=(e,t,r,i,a,s,o,u,d,p)=>{let f=r.length===2,[h,g]=f?[0,1]:[2,3],y=e.type.value,_=w=>{let x=w===h?"row":"col";return`
      fn ${x}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${y} {
        var output_index = ${t.indicesGet("output_indices",w)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${a[w]},
        ${i[w]}, ${r[w]}, ${s[w]}, ${s[w]} + ${r.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${u} && (originalIdx < 0 || originalIdx > (${r[w]} - 1))) {
          return ${d};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${x}: ${y} = originalIdx + ${y}(i);
          if (${x} < 0 || ${x} >= ${r[w]}) {
            ${p?`coefs[i + 1] = 0.0;
                        continue;`:u?`return ${d};`:`${x} = max(0, min(${x}, ${r[w]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",w,`u32(${x})`)};
          data[i + 1] = ${w===h?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${_(h)};
    ${_(g)};
  fn getCubicInterpolationCoefs(s: ${y}) -> array<${y}, 4> {
    var absS = abs(s);
    var coeffs: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${y} = 1.0 - absS;
    var twoMinusAbsS: ${y} = 2.0 - absS;
    var onePlusAbsS: ${y} = 1.0 + absS;
    coeffs[0] = ((${o} * onePlusAbsS - 5 * ${o}) * onePlusAbsS + 8 * ${o}) * onePlusAbsS - 4 * ${o};
    coeffs[1] = ((${o} + 2) * absS - (${o} + 3)) * absS * absS + 1;
    coeffs[2] = ((${o} + 2) * oneMinusAbsS - (${o} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${o} * twoMinusAbsS - 5 * ${o}) * twoMinusAbsS + 8 * ${o}) * twoMinusAbsS - 4 * ${o};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${y}, 4>, coefs: array<${y}, 4>) -> ${y} {
    var coefsSum: ${y} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${y} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Zl=(e,t,r,i,a)=>{let[s,o,u,d,p]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(depth, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(height, ${r[u]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(width, ${r[d]} - 1))`)};
      ${Sa(e,p,s,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${o}];
      var height:${f} = originalIndices[${u}];
      var width:${f} = originalIndices[${d}];
      ${i?`if (depth < 0 || depth > (${r[o]} - 1) || height < 0 || height > (${r[u]} - 1) || width < 0 || (width > ${r[d]} - 1)) {
      return ${a};
        }`:""};

    depth = max(0, min(depth, ${r[o]} - 1));
      height = max(0, min(height, ${r[u]} - 1));
      width = max(0, min(width, ${r[d]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${p}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${s}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Yl=(e,t,r,i,a,s)=>{let o=e.dims,u=Wl(s,t.axes,o.length),d=ql(o,i,a,t.axes),p=i.slice();i.length===0&&(p=o.map(($,k)=>$===0?1:d[k]/$),t.keepAspectRatioPolicy!=="stretch"&&(d=jl(o,p,t)));let f=Z("output",e.dataType,d.length),h=M("input",e.dataType,o.length),g=O.size(d),y=o.length===d.length&&o.every(($,k)=>$===d[k]),_=t.coordinateTransformMode==="tf_crop_and_resize",w=t.extrapolationValue,x=h.type.value,v=$=>`
      ${y?"":`
      ${Ul(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Hl(h,o)};
              ${Ll(t.nearestMode,r,x)};
              ${Gl(h,f,o,d,p.length,u.length,_)};
              `;case"linear":return`
              ${Vl(f,o,d,p.length,u.length)};
              ${(()=>{if(o.length===2||o.length===4)return`${Fl(h,f,o,_,w)}`;if(o.length===3||o.length===5)return`${Zl(h,f,o,_,w)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(o.length===2||o.length===4)return`${Kl(h,f,o,d,p,u,t.cubicCoeffA,_,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${$.registerUniform("output_size","u32").registerUniform("scales","f32",p.length).registerUniform("roi","f32",u.length).declareVariables(h,f)}
      ${$.mainStart()}
        ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${y?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${h.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${h.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${o.length===2||o.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${p.length>0?t.mode==="cubic"?p:p.length:""}|${a.length>0?a:""}|${u.length>0?u:""}|${y}|${t.mode==="nearest"?o.length:o}`,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:[{dims:d,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:p},{type:1,data:u},...J(o,d)]})}},Xl=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Of=(e,t)=>{let r=[],i=[],a=[],s=Xl(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Pl(e.inputs,t,s,r,i,a),e.compute(Yl(e.inputs[0],t,s,r,i,a),{inputs:[0]})},Rf=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,a=e.cubicCoeffA,s=e.excludeOutside!==0,o=e.extrapolationValue,u=e.keepAspectRatioPolicy,d=e.mode,p=e.nearestMode===""?"simple":e.nearestMode;return me({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:a,excludeOutside:s,extrapolationValue:o,keepAspectRatioPolicy:u,mode:d,nearestMode:p})}}),Ql,Jl,Bf,Hg=L(()=>{ie(),se(),ue(),Ql=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let a=t.dims[t.dims.length-1],s=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==a)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==s)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==a)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let o=e[3];if(o.dims.length!==1)throw new Error("Beta must be 1D");if(o.dims[o.dims.length-1]!==a)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let o=e[4];if(o.dims.length!==1)throw new Error("Bias must be 1D");if(o.dims[o.dims.length-1]!==a)throw new Error("Bias must have the same hidden size as input")}},Jl=(e,t,r,i)=>{let a=t.simplified,s=e[0].dims,o=O.size(s),u=s,d=o,p=s.slice(-1)[0],f=i?s.slice(0,-1).concat(1):[],h=!a&&e.length>3,g=e.length>4,y=i&&r>1,_=i&&r>2,w=r>3,x=64,v=Te(p),$=[{type:12,data:d},{type:12,data:v},{type:12,data:p},{type:1,data:t.epsilon}],k=S=>{let z=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],E=[M("x",e[0].dataType,e[0].dims,v),M("skip",e[1].dataType,e[1].dims,v),M("gamma",e[2].dataType,e[2].dims,v)];h&&E.push(M("beta",e[3].dataType,e[3].dims,v)),g&&E.push(M("bias",e[4].dataType,e[4].dims,v)),E.push(Z("output",e[0].dataType,u,v)),y&&E.push(Z("mean_output",1,f)),_&&E.push(Z("inv_std_output",1,f)),w&&E.push(Z("input_skip_bias_sum",e[0].dataType,u,v));let A=Ee(e[0].dataType),P=Ee(1,v);return`

      ${S.registerUniforms(z).declareVariables(...E)}
      var<workgroup> sum_shared : array<${P}, ${x}>;
      var<workgroup> sum_squared_shared : array<${P}, ${x}>;

      ${S.mainStart([x,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${x};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${x};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${x-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${g?"bias[offset1d + i]":A+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${w?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Ht(A,v,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${x};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${xt("sum",v)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${xt("square_sum",v)} / f32(uniforms.hidden_size) ${a?"":"- mean * mean"} + uniforms.epsilon);
        ${y?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${a?"":`- ${A}(mean)`}) *
            ${A}(inv_std_dev) * gamma[offset1d + i]
            ${h?"+ beta[offset1d + i]":""};
        }
      }`},T=[{dims:u,dataType:e[0].dataType}];return r>1&&T.push({dims:f,dataType:1}),r>2&&T.push({dims:f,dataType:1}),r>3&&T.push({dims:s,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${v};${y};${_};${w}`,inputDependencies:e.map((S,z)=>"type")},getShaderSource:k,getRunData:()=>({outputs:T,dispatchGroup:{x:Math.ceil(d/p)},programUniforms:$})}},Bf=(e,t)=>{Ql(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Jl(e.inputs,t,e.outputCount,!1),{outputs:r})}}),ed,ci,td,Ia,id,rd,Mf,Nf,Fg=L(()=>{ie(),se(),Ce(),ue(),ed=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},ci=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},td=(e,t)=>{if(e.length>1){let r=ci(e,1),i=ci(e,2),a=ci(e,3);return a.length===0&&(a=[...Array(e[0].dims.length).keys()]),me({starts:r,ends:i,axes:a})}else return t},Ia=(e,t,r,i,a)=>{let s=e;return e<0&&(s+=r[i[t]]),a[t]<0?Math.max(0,Math.min(s,r[i[t]]-1)):Math.max(0,Math.min(s,r[i[t]]))},id=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${Y("uniforms.input_shape","i",r.length)};
            let steps_i = ${Y("uniforms.steps","i",r.length)};
            let signs_i = ${Y("uniforms.signs","i",r.length)};
            let starts_i = ${Y("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,rd=(e,t)=>{let r=e[0].dims,i=O.size(r),a=t.axes.length>0?O.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],s=ci(e,4);s.forEach(v=>v!==0||(()=>{throw new Error("step cannot be 0")})),s.length===0&&(s=Array(a.length).fill(1));let o=t.starts.map((v,$)=>Ia(v,$,r,a,s)),u=t.ends.map((v,$)=>Ia(v,$,r,a,s));if(a.length!==o.length||a.length!==u.length)throw new Error("start, ends and axes should have the same number of elements");if(a.length!==r.length)for(let v=0;v<r.length;++v)a.includes(v)||(o.splice(v,0,0),u.splice(v,0,r[v]),s.splice(v,0,1));let d=s.map(v=>Math.sign(v));s.forEach((v,$,k)=>{if(v<0){let T=(u[$]-o[$])/v,S=o[$],z=S+T*s[$];o[$]=z,u[$]=S,k[$]=-v}});let p=r.slice(0);a.forEach((v,$)=>{p[v]=Math.ceil((u[v]-o[v])/s[v])});let f={dims:p,dataType:e[0].dataType},h=Z("output",e[0].dataType,p.length),g=M("input",e[0].dataType,e[0].dims.length),y=O.size(p),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:o.length},{name:"signs",type:"i32",length:d.length},{name:"steps",type:"u32",length:s.length}],w=[{type:12,data:y},{type:12,data:o},{type:6,data:d},{type:12,data:s},...J(e[0].dims,p)],x=v=>`
      ${v.registerUniforms(_).declareVariables(g,h)}
        ${id(g,h,r)}
        ${v.mainStart()}
          ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${h.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${h.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${d.length}_${o.length}_${s.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:w})}},Mf=(e,t)=>{ed(e.inputs,t);let r=td(e.inputs,t);e.compute(rd(e.inputs,r),{inputs:[0]})},Nf=e=>{let t=e.starts,r=e.ends,i=e.axes;return me({starts:t,ends:r,axes:i})}}),ad,nd,Df,Pf,Kg=L(()=>{ie(),se(),Ce(),Tt(),ue(),ad=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},nd=(e,t)=>{let r=e.inputs[0],i=r.dims,a=O.size(i),s=i.length,o=O.normalizeAxis(t.axis,s),u=o<i.length-1,d,p=[];u?(p=Array.from({length:s},(E,A)=>A),p[o]=s-1,p[s-1]=o,d=e.compute(Le(r,p),{inputs:[r],outputs:[-1]})[0]):d=r;let f=d.dims,h=f[s-1],g=a/h,y=Te(h),_=h/y,w=64;g===1&&(w=256);let x=(E,A)=>A===4?`max(max(${E}.x, ${E}.y), max(${E}.z, ${E}.w))`:A===2?`max(${E}.x, ${E}.y)`:A===3?`max(max(${E}.x, ${E}.y), ${E}.z)`:E,v=M("x",d.dataType,d.dims,y),$=Z("result",d.dataType,d.dims,y),k=v.type.value,T=Ee(d.dataType)==="f32"?`var threadMax = ${k}(-3.402823e+38f);`:`var threadMax = ${k}(-65504.0h);`,S=E=>`
      var<workgroup> rowMaxShared : ${k};
      var<workgroup> rowSumShared : ${k};
      var<workgroup> threadShared : array<${k}, ${w}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${k} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${k}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${E.registerUniform("packedCols","i32").declareVariables(v,$)}
      ${E.mainStart(w)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${w};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${T}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${k}(${x("threadShared[0]",y)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${k}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${k}(${xt("threadShared[0]",y)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${k}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,z=e.compute({name:"Softmax",shaderCache:{hint:`${y};${w}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:d.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:_}]}),getShaderSource:S},{inputs:[d],outputs:[u?-1:0]})[0];u&&e.compute(Le(z,p),{inputs:[z]})},Df=(e,t)=>{ad(e.inputs),nd(e,t)},Pf=e=>me({axis:e.axis})}),Ea,sd,od,ud,Uf,Zg=L(()=>{ie(),se(),ue(),Ea=e=>Array.from(e.getBigInt64Array(),Number),sd=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Ea(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},od=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},ud=(e,t)=>{let r=e[0].dims,i=t??Ea(e[1]),a=od(r,i),s=O.size(a),o=e[0].dataType,u=M("input",o,r.length),d=Z("output",o,a.length),p=f=>`
      const inputShape = ${u.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(u,d)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${d.offsetToIndices("global_idx")};
      var input_indices: ${u.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${u.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${d.indicesGet("output_indices","i")}  % input_dim_i;

        ${u.indicesSet("input_indices","i","input_dim_value")}
      }
      ${d.setByOffset("global_idx",u.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},...J(e[0].dims,a)]}),getShaderSource:p}},Uf=e=>{sd(e.inputs),e.compute(ud(e.inputs),{inputs:[0]})}}),ld,dd,Lf,Yg=L(()=>{ie(),se(),ue(),ld=(e,t,r,i,a)=>{let s=Z("output_data",a,r.length,4),o=M("a_data",t[1].dataType,t[1].dims.length,4),u=M("b_data",t[2].dataType,t[2].dims.length,4),d=M("c_data",t[0].dataType,t[0].dims.length,4),p,f=(h,g,y)=>`select(${g}, ${h}, ${y})`;if(!i)p=s.setByOffset("global_idx",f(o.getByOffset("global_idx"),u.getByOffset("global_idx"),d.getByOffset("global_idx")));else{let h=(g,y,_="")=>{let w=`a_data[index_a${y}][component_a${y}]`,x=`b_data[index_b${y}][component_b${y}]`,v=`bool(c_data[index_c${y}] & (0xffu << (component_c${y} * 8)))`;return`
            let output_indices${y} = ${s.offsetToIndices(`global_idx * 4u + ${y}u`)};
            let offset_a${y} = ${o.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let offset_b${y} = ${u.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let offset_c${y} = ${d.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let index_a${y} = offset_a${y} / 4u;
            let index_b${y} = offset_b${y} / 4u;
            let index_c${y} = offset_c${y} / 4u;
            let component_a${y} = offset_a${y} % 4u;
            let component_b${y} = offset_b${y} % 4u;
            let component_c${y} = offset_c${y} % 4u;
            ${g}[${y}] = ${_}(${f(w,x,v)});
          `};a===9?p=`
            var data = vec4<u32>(0);
            ${h("data",0,"u32")}
            ${h("data",1,"u32")}
            ${h("data",2,"u32")}
            ${h("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:p=`
            ${h("output_data[global_idx]",0)}
            ${h("output_data[global_idx]",1)}
            ${h("output_data[global_idx]",2)}
            ${h("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(d,o,u,s)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${p}
      }`},dd=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,a=e[1].dataType,s=!(O.areEqual(t,r)&&O.areEqual(r,i)),o=t,u=O.size(t);if(s){let p=Kt.calcShape(Kt.calcShape(t,r,!1),i,!1);if(!p)throw new Error("Can't perform where op on the given tensors");o=p,u=O.size(o)}let d=Math.ceil(u/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:p=>ld(p,e,o,s,a),getRunData:()=>({outputs:[{dims:o,dataType:a}],dispatchGroup:{x:Math.ceil(u/64/4)},programUniforms:[{type:12,data:d},...J(i,t,r,o)]})}},Lf=e=>{e.compute(dd(e.inputs))}}),Wf,Xg=L(()=>{pg(),hn(),cg(),fg(),hg(),mg(),gg(),$g(),xg(),Tg(),Cg(),kg(),Sg(),Ig(),Eg(),zg(),Ag(),Og(),Rg(),Bg(),Mg(),Ng(),Dg(),Pg(),Ug(),sf(),Lg(),Wg(),qg(),jg(),Vg(),fn(),Gg(),pf(),Hg(),Fg(),Kg(),lf(),Zg(),Tt(),mn(),Yg(),Wf=new Map([["Abs",[Rp]],["Acos",[Bp]],["Acosh",[Mp]],["Add",[mc]],["ArgMax",[Ep,qa]],["ArgMin",[Ip,qa]],["Asin",[Np]],["Asinh",[Dp]],["Atan",[Pp]],["Atanh",[Up]],["Attention",[zp]],["AveragePool",[wf,bf]],["BatchNormalization",[Ap]],["BiasAdd",[Op]],["BiasSplitGelu",[hc]],["Cast",[Wp,Lp]],["Ceil",[jp]],["Clip",[qp]],["Concat",[Cc,kc]],["Conv",[Ka,Fa]],["ConvTranspose",[Nc,Mc]],["Cos",[Vp]],["Cosh",[Gp]],["CumSum",[Dc,Pc]],["DepthToSpace",[Uc,Lc]],["DequantizeLinear",[Sf,If]],["Div",[gc]],["Einsum",[Wc,qc]],["Elu",[Hp,_i]],["Equal",[yc]],["Erf",[Fp]],["Exp",[Kp]],["Expand",[jc]],["FastGelu",[Vc]],["Floor",[Zp]],["FusedConv",[Ka,Fa]],["Gather",[Hc,Gc]],["GatherElements",[Qc,Xc]],["GatherBlockQuantized",[Zc,Yc]],["GatherND",[Fc,Kc]],["Gelu",[Yp]],["Gemm",[ef,Jc]],["GlobalAveragePool",[vf,$f]],["GlobalMaxPool",[kf,Cf]],["Greater",[$c]],["GreaterOrEqual",[xc]],["GridSample",[tf,rf]],["GroupQueryAttention",[cf]],["HardSigmoid",[ac,rc]],["InstanceNormalization",[ff]],["LayerNormalization",[hf]],["LeakyRelu",[Xp,_i]],["Less",[vc]],["LessOrEqual",[Tc]],["Log",[cc]],["MatMul",[mf]],["MatMulNBits",[gf,yf]],["MaxPool",[xf,Tf]],["Mul",[_c]],["MultiHeadAttention",[nf,af]],["Neg",[Jp]],["Not",[Qp]],["Pad",[_f]],["Pow",[bc]],["QuickGelu",[fc,_i]],["Range",[Ef]],["Reciprocal",[ec]],["ReduceMin",[xp]],["ReduceMean",[_p]],["ReduceMax",[vp]],["ReduceSum",[Cp]],["ReduceProd",[Tp]],["ReduceL1",[bp]],["ReduceL2",[wp]],["ReduceLogSum",[Sp]],["ReduceLogSumExp",[$p]],["ReduceSumSquare",[kp]],["Relu",[tc]],["Resize",[Of,Rf]],["RotaryEmbedding",[df]],["ScatterND",[Af,zf]],["Sigmoid",[ic]],["Sin",[nc]],["Sinh",[sc]],["Slice",[Mf,Nf]],["SkipLayerNormalization",[Bf]],["Split",[of,uf]],["Sqrt",[oc]],["Softmax",[Df,Pf]],["Sub",[wc]],["Tan",[uc]],["Tanh",[lc]],["ThresholdedRelu",[pc,_i]],["Tile",[Uf]],["Transpose",[sp,op]],["Where",[Lf]]])}),qf,Qg=L(()=>{Ve(),ct(),ue(),qf=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,a){Je(e.programInfo.name);let s=this.backend.device,o=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let u=[];for(let p of t)u.push({binding:u.length,resource:{buffer:p.buffer}});for(let p of r)u.push({binding:u.length,resource:{buffer:p.buffer}});a&&u.push({binding:u.length,resource:a});let d=s.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:u,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let p={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:d,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(p)}o.setPipeline(e.computePipeline),o.setBindGroup(0,d),o.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),je(e.programInfo.name)}dispose(){}build(e,t){Je(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(p=>{r.features.has(p.feature)&&i.push(`enable ${p.extension};`)});let a=np(t,this.backend.device.limits),s=e.getShaderSource(a),o=`${i.join(`
`)}
${a.additionalImplementations}
${s}`,u=r.createShaderModule({code:o,label:e.name});pe("verbose",()=>`[WebGPU] ${e.name} shader code: ${o}`);let d=r.createComputePipeline({compute:{module:u,entryPoint:"main"},layout:"auto",label:e.name});return je(e.name),{programInfo:e,computePipeline:d,uniformVariablesInfo:a.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,a=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=a&&r<=a&&i<=a)return[t,r,i];let s=t*r*i,o=Math.ceil(Math.sqrt(s));if(o>a){if(o=Math.ceil(Math.cbrt(s)),o>a)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[o,o,o]}else return[o,o,1]}}}),jf={};Yt(jf,{WebGpuBackend:()=>Vf});var pd,cd,fd,Vf,Jg=L(()=>{Ve(),ie(),ct(),ep(),lg(),Xg(),Qg(),pd=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let a=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${a}`);break}case"rank":{let s=e[i].dims.length;r.push(`${a};${s}`);break}case"dims":{let s=e[i].dims.join(",");r.push(`${a};${s}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},cd=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${pd(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},fd=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Vf=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},a=s=>t.features.has(s)&&r.push(s)&&!0;a("chromium-experimental-timestamp-query-inside-passes")||a("timestamp-query"),a("shader-f16"),a("subgroups"),this.device=await t.requestDevice(i),this.adapterInfo=new fd(t.info||await t.requestAdapterInfo()),this.gpuDataManager=rp(this),this.programManager=new qf(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,ln(e.logLevel,!!e.debug),this.device.onuncapturederror=s=>{s.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${s.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Je(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],s=a.kernelId,o=this.kernels.get(s),u=o.kernelType,d=o.kernelName,p=a.programName,f=a.inputTensorViews,h=a.outputTensorViews,g=t[i*2],y=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=g);let _=Number(g-this.queryTimeBase),w=Number(y-this.queryTimeBase);if(!Number.isSafeInteger(_)||!Number.isSafeInteger(w))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:f.map(x=>({dims:x.dims,dataType:pt(x.dataType)})),outputsMetadata:h.map(x=>({dims:x.dims,dataType:pt(x.dataType)})),kernelId:s,kernelType:u,kernelName:d,programName:p,startTime:_,endTime:w});else{let x="";f.forEach(($,k)=>{x+=`input[${k}]: [${$.dims}] | ${pt($.dataType)}, `});let v="";h.forEach(($,k)=>{v+=`output[${k}]: [${$.dims}] | ${pt($.dataType)}, `}),console.log(`[profiling] kernel "${s}|${u}|${d}|${p}" ${x}${v}start time: ${_} ns, execution time: ${w-_} ns`)}Ti("GPU",`${p}::${g}::${y}`)}e.unmap(),this.pendingQueries.delete(e)}),je()}run(e,t,r,i,a,s){Je(e.name);let o=[];for(let $=0;$<t.length;++$){let k=t[$].data;if(k===0)continue;let T=this.gpuDataManager.get(k);if(!T)throw new Error(`no GPU data for input: ${k}`);o.push(T)}let{outputs:u,dispatchGroup:d,programUniforms:p}=e.getRunData(t),f=r.length===0?u.map(($,k)=>k):r;if(f.length!==u.length)throw new Error(`Output size ${f.length} must be equal to ${u.length}.`);let h=[],g=[];for(let $=0;$<u.length;++$){if(!Number.isInteger(f[$])||f[$]<-3||f[$]>=s)throw new Error(`Invalid output index: ${f[$]}`);if(f[$]===-3)continue;let k=f[$]===-1,T=f[$]===-2,S=k||T?a(u[$].dataType,u[$].dims):i(f[$],u[$].dataType,u[$].dims);if(h.push(S),S.data===0)continue;let z=this.gpuDataManager.get(S.data);if(!z)throw new Error(`no GPU data for output: ${S.data}`);if(k&&this.temporaryData.push(z),T){let E=this.kernelPersistentData.get(this.currentKernelId);E||(E=[],this.kernelPersistentData.set(this.currentKernelId,E)),E.push(z)}g.push(z)}if(o.length!==t.length||g.length!==h.length){if(g.length===0)return je(e.name),h;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let y;if(p){let $=0,k=[];p.forEach(E=>{let A=typeof E.data=="number"?[E.data]:E.data;if(A.length===0)return;let P=E.type===10?2:4,j,G;E.type===10?(G=A.length>4?16:A.length>2?8:A.length*P,j=A.length>4?16:P*A.length):(G=A.length<=2?A.length*P:16,j=16),$=Math.ceil($/G)*G,k.push($);let Q=E.type===10?8:4;$+=A.length>4?Math.ceil(A.length/Q)*j:A.length*P});let T=16;$=Math.ceil($/T)*T;let S=new ArrayBuffer($);p.forEach((E,A)=>{let P=k[A],j=typeof E.data=="number"?[E.data]:E.data;if(E.type===6)new Int32Array(S,P,j.length).set(j);else if(E.type===12)new Uint32Array(S,P,j.length).set(j);else if(E.type===10)new Uint16Array(S,P,j.length).set(j);else if(E.type===1)new Float32Array(S,P,j.length).set(j);else throw new Error(`Unsupported uniform type: ${pt(E.type)}`)});let z=this.gpuDataManager.create($,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(z.buffer,0,S,0,$),this.gpuDataManager.release(z.id),y={offset:0,size:$,buffer:z.buffer}}let _=this.programManager.normalizeDispatchGroupSize(d),w=_[1]===1&&_[2]===1,x=cd(e,t,w),v=this.programManager.getArtifact(x);if(v||(v=this.programManager.build(e,_),this.programManager.setArtifact(x,v),pe("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),p&&v.uniformVariablesInfo){if(p.length!==v.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${v.uniformVariablesInfo.length}, got ${p.length} in program "${v.programInfo.name}".`);for(let $=0;$<p.length;$++){let k=p[$],T=k.type,S=typeof k.data=="number"?1:k.data.length,[z,E]=v.uniformVariablesInfo[$];if(T!==z||S!==E)throw new Error(`Uniform variable ${$} mismatch: expect type ${z} with size ${E}, got type ${T} with size ${S} in program "${v.programInfo.name}".`)}}if(pe("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let $={kernelId:this.currentKernelId,programName:v.programInfo.name,inputTensorViews:t,outputTensorViews:h};this.pendingKernels.push($),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push($)}return this.programManager.run(v,o,g,_,y),je(e.name),h}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let a=Wf.get(e);if(!a)throw new Error(`kernel not implemented: ${e}`);let s={kernelType:e,kernelName:i,kernelEntry:a[0],attributes:[a[1],r]};this.kernels.set(t,s)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let a=i.kernelType,s=i.kernelName,o=i.kernelEntry,u=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${a}] ${s}" is not allowed to be called recursively`);this.currentKernelId=e,u[0]&&(u[1]=u[0](u[1]),u[0]=void 0),pe("info",()=>`[WebGPU] Start to run kernel "[${a}] ${s}"...`);let d=this.env.debug;this.temporaryData=[];try{return d&&this.device.pushErrorScope("validation"),o(t,u[1]),0}catch(p){return r.push(Promise.resolve(`[WebGPU] Kernel "[${a}] ${s}" failed. ${p}`)),1}finally{d&&r.push(this.device.popErrorScope().then(p=>p?`GPU validation error for kernel "[${a}] ${s}": ${p.message}`:null));for(let p of this.temporaryData)this.gpuDataManager.release(p.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let a=this.sessionExternalDataMapping.get(e);a||(a=new Map,this.sessionExternalDataMapping.set(e,a));let s=a.get(t),o=this.gpuDataManager.registerExternalBuffer(r,i,s);return a.set(t,[o,r]),o}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await Ua(this,e,t);return dn(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){pe("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){pe("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){pe("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let a=this.getComputePassEncoder(),s=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),a.setPipeline(s.computePipeline),a.setBindGroup(0,s.bindGroup),a.dispatchWorkgroups(...s.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Gf={};Yt(Gf,{init:()=>Hf});var Zi,hd,Hf,ey=L(()=>{ie(),ct(),se(),ug(),Zi=class Ff{constructor(t,r,i,a){this.module=t,this.dataType=r,this.data=i,this.dims=a}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new Ff(this.module,this.dataType,this.data,t)}},hd=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let i=e.PTR_SIZE,a=r/e.PTR_SIZE,s=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*a++,s));let o=Number(e.getValue(i*a++,s));this.outputCount=Number(e.getValue(i*a++,s)),this.customDataOffset=Number(e.getValue(i*a++,"*")),this.customDataSize=Number(e.getValue(i*a++,s));let u=[];for(let d=0;d<o;d++){let p=Number(e.getValue(i*a++,s)),f=Number(e.getValue(i*a++,"*")),h=Number(e.getValue(i*a++,s)),g=[];for(let y=0;y<h;y++)g.push(Number(e.getValue(i*a++,s)));u.push(new Zi(e,p,f,g))}this.inputs=u}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(o=>typeof o=="number"?this.inputs[o]:o)??this.inputs,i=t?.outputs??[],a=(o,u,d)=>new Zi(this.module,u,this.output(o,d),d),s=(o,u)=>{let d=Bt(o,u);if(!d)throw new Error(`Unsupported data type: ${o}`);let p=d>0?this.backend.gpuDataManager.create(d).id:0;return new Zi(this.module,o,p,u)};return this.backend.run(e,r,i,a,s,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,a=i===4?"i32":"i64",s=this.module.stackAlloc((1+t.length)*i);this.module.setValue(s,t.length,a);for(let o=0;o<t.length;o++)this.module.setValue(s+i*(o+1),t[o],a);return this.module._JsepOutput(this.opKernelContext,e,s)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},Hf=async(e,t,r,i)=>{let a=t.jsepInit;if(!a)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let s=(Jg(),xi(jf)).WebGpuBackend,o=new s;await o.initialize(r,i),a("webgpu",[o,u=>o.alloc(Number(u)),u=>o.free(u),(u,d,p,f=!1)=>{if(f)pe("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(u)}, dst=${Number(d)}, size=${Number(p)}`),o.memcpy(Number(u),Number(d));else{pe("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(u)}, gpuDataId=${Number(d)}, size=${Number(p)}`);let h=t.HEAPU8.subarray(Number(u>>>0),Number(u>>>0)+Number(p));o.upload(Number(d),h)}},async(u,d,p)=>{pe("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${u}, dataOffset=${d}, size=${p}`),await o.download(Number(u),()=>t.HEAPU8.subarray(Number(d)>>>0,Number(d+p)>>>0))},(u,d,p)=>o.createKernel(u,Number(d),p,t.UTF8ToString(t._JsepGetNodeName(Number(d)))),u=>o.releaseKernel(u),(u,d,p,f)=>{pe("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${p}, kernel=${u}, contextDataOffset=${d}`);let h=new hd(t,o,Number(d));return o.computeKernel(Number(u),h,f)},()=>o.captureBegin(),()=>o.captureEnd(),()=>o.replay()])}else{let s=new ip(r);a("webnn",[s,()=>s.reserveTensorId(),o=>s.releaseTensorId(o),async(o,u,d,p,f)=>s.ensureTensor(o,u,d,p,f),(o,u)=>{s.uploadTensor(o,u)},async(o,u)=>s.downloadTensor(o,u),(o,u)=>s.registerMLContext(o,u),!!r.trace])}}}),md,$n,vn,bt,gd,za,sr,xn,Tn,Aa,Cn,kn,Sn,Kf=L(()=>{Ve(),ng(),sg(),ie(),Ut(),nn(),Yd(),md=(e,t)=>{be()._OrtInit(e,t)!==0&&ye("Can't initialize onnxruntime.")},$n=async e=>{md(e.wasm.numThreads,tr(e.logLevel))},vn=async(e,t)=>{be().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let a=e.webgpu.forceFallbackAdapter;if(a!==void 0&&typeof a!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${a}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:a}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let i=(ey(),xi(Gf)).init;t==="webgpu"&&await i("webgpu",be(),e,r),t==="webnn"&&await i("webnn",be(),e)}},bt=new Map,gd=e=>{let t=be(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,a,a+i)!==0&&ye("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(a,s)),Number(t.getValue(a+i,s))]}finally{t.stackRestore(r)}},za=(e,t)=>{let r=be(),i=r.stackSave(),a=0;try{let s=r.PTR_SIZE,o=r.stackAlloc(2*s);r._OrtGetInputOutputMetadata(e,t,o,o+s)!==0&&ye("Can't get session input/output metadata.");let u=Number(r.getValue(o,"*"));a=Number(r.getValue(o+s,"*"));let d=r.HEAP32[a/4];if(d===0)return[u,0];let p=r.HEAPU32[a/4+1],f=[];for(let h=0;h<p;h++){let g=Number(r.getValue(a+8+h*s,"*"));f.push(g!==0?r.UTF8ToString(g):Number(r.getValue(a+8+(h+p)*s,"*")))}return[u,d,f]}finally{r.stackRestore(i),a!==0&&r._OrtFree(a)}},sr=e=>{let t=be(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},xn=async(e,t)=>{let r,i,a=be();Array.isArray(e)?[r,i]=e:e.buffer===a.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=sr(e);let s=0,o=0,u=0,d=[],p=[],f=[];try{if([o,d]=await Zd(t),t?.externalData&&a.mountExternalData){let T=[];for(let S of t.externalData){let z=typeof S=="string"?S:S.path;T.push(un(typeof S=="string"?S:S.data).then(E=>{a.mountExternalData(z,E)}))}await Promise.all(T)}for(let T of t?.executionProviders??[])if((typeof T=="string"?T:T.name)==="webnn"){if(a.shouldTransferToMLTensor=!1,typeof T!="string"){let S=T,z=S?.context,E=S?.gpuDevice,A=S?.deviceType,P=S?.powerPreference;z?a.currentContext=z:E?a.currentContext=await a.webnnCreateMLContext(E):a.currentContext=await a.webnnCreateMLContext({deviceType:A,powerPreference:P})}else a.currentContext=await a.webnnCreateMLContext();break}s=await a._OrtCreateSession(r,i,o),a.webgpuOnCreateSession?.(s),s===0&&ye("Can't create a session."),a.jsepOnCreateSession?.(),a.currentContext&&(a.webnnRegisterMLContext(s,a.currentContext),a.currentContext=void 0,a.shouldTransferToMLTensor=!0);let[h,g]=gd(s),y=!!t?.enableGraphCapture,_=[],w=[],x=[],v=[],$=[];for(let T=0;T<h;T++){let[S,z,E]=za(s,T);S===0&&ye("Can't get an input name."),p.push(S);let A=a.UTF8ToString(S);_.push(A),x.push(z===0?{name:A,isTensor:!1}:{name:A,isTensor:!0,type:pt(z),shape:E})}for(let T=0;T<g;T++){let[S,z,E]=za(s,T+h);S===0&&ye("Can't get an output name."),f.push(S);let A=a.UTF8ToString(S);w.push(A),v.push(z===0?{name:A,isTensor:!1}:{name:A,isTensor:!0,type:pt(z),shape:E});{if(y&&t?.preferredOutputLocation===void 0){$.push("gpu-buffer");continue}let P=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[A]??"cpu",j=a.webnnIsGraphOutput;if(P==="cpu"&&j&&j(s,A)){$.push("ml-tensor-cpu-output");continue}if(P!=="cpu"&&P!=="cpu-pinned"&&P!=="gpu-buffer"&&P!=="ml-tensor")throw new Error(`Not supported preferred output location: ${P}.`);if(y&&P!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${P}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);$.push(P)}}let k=null;return $.some(T=>T==="gpu-buffer"||T==="ml-tensor"||T==="ml-tensor-cpu-output")&&(u=a._OrtCreateBinding(s),u===0&&ye("Can't create IO binding."),k={handle:u,outputPreferredLocations:$,outputPreferredLocationsEncoded:$.map(T=>T==="ml-tensor-cpu-output"?"ml-tensor":T).map(T=>Da(T))}),bt.set(s,[s,p,f,k,y,!1]),[s,_,w,x,v]}catch(h){throw p.forEach(g=>a._OrtFree(g)),f.forEach(g=>a._OrtFree(g)),u!==0&&a._OrtReleaseBinding(u)!==0&&ye("Can't release IO binding."),s!==0&&a._OrtReleaseSession(s)!==0&&ye("Can't release session."),h}finally{a._free(r),o!==0&&a._OrtReleaseSessionOptions(o)!==0&&ye("Can't release session options."),d.forEach(h=>a._free(h)),a.unmountExternalData?.()}},Tn=e=>{let t=be(),r=bt.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,a,s,o,u]=r;o&&(u&&t._OrtClearBoundOutputs(o.handle)!==0&&ye("Can't clear bound outputs."),t._OrtReleaseBinding(o.handle)!==0&&ye("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),a.forEach(d=>t._OrtFree(d)),s.forEach(d=>t._OrtFree(d)),t._OrtReleaseSession(i)!==0&&ye("Can't release session."),bt.delete(e)},Aa=async(e,t,r,i,a,s,o=!1)=>{if(!e){t.push(0);return}let u=be(),d=u.PTR_SIZE,p=e[0],f=e[1],h=e[3],g=h,y,_;if(p==="string"&&(h==="gpu-buffer"||h==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(o&&h!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(h==="gpu-buffer"){let v=e[2].gpuBuffer;_=Bt(Rt(p),f);{let $=u.jsepRegisterBuffer;if(!$)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');y=$(i,s,v,_)}}else if(h==="ml-tensor"){let v=e[2].mlTensor;_=Bt(Rt(p),f);let $=u.webnnRegisterMLTensor;if(!$)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');y=$(i,v,Rt(p),f)}else{let v=e[2];if(Array.isArray(v)){_=d*v.length,y=u._malloc(_),r.push(y);for(let $=0;$<v.length;$++){if(typeof v[$]!="string")throw new TypeError(`tensor data at index ${$} is not a string`);u.setValue(y+$*d,Xe(v[$],r),"*")}}else{let $=u.webnnIsGraphInput,k=u.webnnIsGraphOutput;if(p!=="string"&&$&&k){let T=u.UTF8ToString(a);if($(i,T)||k(i,T)){let S=Rt(p);_=Bt(S,f),g="ml-tensor";let z=u.webnnCreateTemporaryTensor,E=u.webnnUploadTensor;if(!z||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let A=await z(i,S,f);E(A,new Uint8Array(v.buffer,v.byteOffset,v.byteLength)),y=A}else _=v.byteLength,y=u._malloc(_),r.push(y),u.HEAPU8.set(new Uint8Array(v.buffer,v.byteOffset,_),y)}else _=v.byteLength,y=u._malloc(_),r.push(y),u.HEAPU8.set(new Uint8Array(v.buffer,v.byteOffset,_),y)}}let w=u.stackSave(),x=u.stackAlloc(4*f.length);try{f.forEach(($,k)=>u.setValue(x+k*d,$,d===4?"i32":"i64"));let v=u._OrtCreateTensor(Rt(p),y,_,x,f.length,Da(g));v===0&&ye(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push(v)}finally{u.stackRestore(w)}},Cn=async(e,t,r,i,a,s)=>{let o=be(),u=o.PTR_SIZE,d=bt.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],f=d[1],h=d[2],g=d[3],y=d[4],_=d[5],w=t.length,x=i.length,v=0,$=[],k=[],T=[],S=[],z=o.stackSave(),E=o.stackAlloc(w*u),A=o.stackAlloc(w*u),P=o.stackAlloc(x*u),j=o.stackAlloc(x*u);try{[v,$]=Kd(s),$t("wasm prepareInputOutputTensor");for(let V=0;V<w;V++)await Aa(r[V],k,S,e,f[t[V]],t[V],y);for(let V=0;V<x;V++)await Aa(a[V],T,S,e,h[i[V]],w+i[V],y);vt("wasm prepareInputOutputTensor");for(let V=0;V<w;V++)o.setValue(E+V*u,k[V],"*"),o.setValue(A+V*u,f[t[V]],"*");for(let V=0;V<x;V++)o.setValue(P+V*u,T[V],"*"),o.setValue(j+V*u,h[i[V]],"*");if(g&&!_){let{handle:V,outputPreferredLocations:oe,outputPreferredLocationsEncoded:ee}=g;if(f.length!==w)throw new Error(`input count from feeds (${w}) is expected to be always equal to model's input count (${f.length}).`);$t("wasm bindInputsOutputs");for(let F=0;F<w;F++){let ne=t[F];await o._OrtBindInput(V,f[ne],k[F])!==0&&ye(`Can't bind input[${F}] for session=${e}.`)}for(let F=0;F<x;F++){let ne=i[F];a[F]?.[3]?o._OrtBindOutput(V,h[ne],T[F],0)!==0&&ye(`Can't bind pre-allocated output[${F}] for session=${e}.`):o._OrtBindOutput(V,h[ne],0,ee[ne])!==0&&ye(`Can't bind output[${F}] to ${oe[F]} for session=${e}.`)}vt("wasm bindInputsOutputs"),bt.set(e,[p,f,h,g,y,!0])}o.jsepOnRunStart?.(p),o.webnnOnRunStart?.(p);let G;g?G=await o._OrtRunWithBinding(p,g.handle,x,P,v):G=await o._OrtRun(p,A,E,w,j,x,P,v),G!==0&&ye("failed to call OrtRun().");let Q=[],ae=[];$t("wasm ProcessOutputTensor");for(let V=0;V<x;V++){let oe=Number(o.getValue(P+V*u,"*"));if(oe===T[V]){Q.push(a[V]);continue}let ee=o.stackSave(),F=o.stackAlloc(4*u),ne=!1,H,_e=0;try{o._OrtGetTensorData(oe,F,F+u,F+2*u,F+3*u)!==0&&ye(`Can't access output tensor data on index ${V}.`);let U=u===4?"i32":"i64",q=Number(o.getValue(F,U));_e=o.getValue(F+u,"*");let re=o.getValue(F+u*2,"*"),ce=Number(o.getValue(F+u*3,U)),N=[];for(let $e=0;$e<ce;$e++)N.push(Number(o.getValue(re+$e*u,U)));o._OrtFree(re)!==0&&ye("Can't free memory for tensor dims.");let de=N.reduce(($e,ve)=>$e*ve,1);H=pt(q);let et=g?.outputPreferredLocations[i[V]];if(H==="string"){if(et==="gpu-buffer"||et==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let $e=[];for(let ve=0;ve<de;ve++){let ke=o.getValue(_e+ve*u,"*"),Ii=o.getValue(_e+(ve+1)*u,"*"),Xt=ve===de-1?void 0:Ii-ke;$e.push(o.UTF8ToString(ke,Xt))}Q.push([H,N,$e,"cpu"])}else if(et==="gpu-buffer"&&de>0){let $e=o.jsepGetBuffer;if(!$e)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ve=$e(_e),ke=Bt(q,de);if(ke===void 0||!sn(H))throw new Error(`Unsupported data type: ${H}`);ne=!0,Q.push([H,N,{gpuBuffer:ve,download:o.jsepCreateDownloader(ve,ke,H),dispose:()=>{o._OrtReleaseTensor(oe)!==0&&ye("Can't release tensor.")}},"gpu-buffer"])}else if(et==="ml-tensor"&&de>0){let $e=o.webnnEnsureTensor,ve=o.webnnIsGraphInputOutputTypeSupported;if(!$e||!ve)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Bt(q,de)===void 0||!on(H))throw new Error(`Unsupported data type: ${H}`);if(!ve(e,H,!1))throw new Error(`preferredLocation "ml-tensor" for ${H} output is not supported by current WebNN Context.`);let ke=await $e(e,_e,q,N,!1);ne=!0,Q.push([H,N,{mlTensor:ke,download:o.webnnCreateMLTensorDownloader(_e,H),dispose:()=>{o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(oe)}},"ml-tensor"])}else if(et==="ml-tensor-cpu-output"&&de>0){let $e=o.webnnCreateMLTensorDownloader(_e,H)(),ve=Q.length;ne=!0,ae.push((async()=>{let ke=[ve,await $e];return o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(oe),ke})()),Q.push([H,N,[],"cpu"])}else{let $e=dr(H),ve=new $e(de);new Uint8Array(ve.buffer,ve.byteOffset,ve.byteLength).set(o.HEAPU8.subarray(_e,_e+ve.byteLength)),Q.push([H,N,ve,"cpu"])}}finally{o.stackRestore(ee),H==="string"&&_e&&o._free(_e),ne||o._OrtReleaseTensor(oe)}}g&&!y&&(o._OrtClearBoundOutputs(g.handle)!==0&&ye("Can't clear bound outputs."),bt.set(e,[p,f,h,g,y,!1]));for(let[V,oe]of await Promise.all(ae))Q[V][2]=oe;return vt("wasm ProcessOutputTensor"),Q}finally{o.webnnOnRunEnd?.(p),o.stackRestore(z),k.forEach(G=>o._OrtReleaseTensor(G)),T.forEach(G=>o._OrtReleaseTensor(G)),S.forEach(G=>o._free(G)),v!==0&&o._OrtReleaseRunOptions(v),$.forEach(G=>o._free(G))}},kn=e=>{let t=be(),r=bt.get(e);if(!r)throw new Error("invalid session id");let i=r[0],a=t._OrtEndProfiling(i);a===0&&ye("Can't get an profile file name."),t._OrtFree(a)},Sn=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),wt,qe,qt,fi,hi,Yi,Oa,Xi,zt,At,yd,Zf,Yf,Xf,Qf,Jf,eh,th,ih=L(()=>{Ve(),Kf(),Ut(),rn(),wt=()=>!!we.wasm.proxy&&typeof document<"u",qt=!1,fi=!1,hi=!1,Xi=new Map,zt=(e,t)=>{let r=Xi.get(e);r?r.push(t):Xi.set(e,[t])},At=()=>{if(qt||!fi||hi||!qe)throw new Error("worker not ready")},yd=e=>{switch(e.data.type){case"init-wasm":qt=!1,e.data.err?(hi=!0,Oa[1](e.data.err)):(fi=!0,Oa[0]()),Yi&&(URL.revokeObjectURL(Yi),Yi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Xi.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},Zf=async()=>{if(!fi){if(qt)throw new Error("multiple calls to 'initWasm()' detected.");if(hi)throw new Error("previous call to 'initWasm()' failed.");if(qt=!0,wt())return new Promise((e,t)=>{qe?.terminate(),Hd().then(([r,i])=>{try{qe=i,qe.onerror=s=>t(s),qe.onmessage=yd,Oa=[e,t];let a={type:"init-wasm",in:we};!a.in.wasm.wasmPaths&&(r||Na)&&(a.in.wasm.wasmPaths={wasm:new URL("/ai/nadha/assets/ort-wasm-simd-threaded.jsep-BGTZ4Y7F.wasm",import.meta.url).href}),qe.postMessage(a),Yi=r}catch(a){t(a)}},t)});try{await an(we.wasm),await $n(we),fi=!0}catch(e){throw hi=!0,e}finally{qt=!1}}},Yf=async e=>{if(wt())return At(),new Promise((t,r)=>{zt("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:we}};qe.postMessage(i)});await vn(we,e)},Xf=async e=>wt()?(At(),new Promise((t,r)=>{zt("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};qe.postMessage(i,[e.buffer])})):sr(e),Qf=async(e,t)=>{if(wt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return At(),new Promise((r,i)=>{zt("create",[r,i]);let a={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),qe.postMessage(a,s)})}else return xn(e,t)},Jf=async e=>{if(wt())return At(),new Promise((t,r)=>{zt("release",[t,r]);let i={type:"release",in:e};qe.postMessage(i)});Tn(e)},eh=async(e,t,r,i,a,s)=>{if(wt()){if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(a.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return At(),new Promise((o,u)=>{zt("run",[o,u]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:i,options:s}};qe.postMessage(p,Sn(d))})}else return Cn(e,t,r,i,a,s)},th=async e=>{if(wt())return At(),new Promise((t,r)=>{zt("end-profiling",[t,r]);let i={type:"end-profiling",in:e};qe.postMessage(i)});kn(e)}}),Ra,_d,rh,ty=L(()=>{Ve(),ih(),ie(),tn(),Yd(),Ra=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},_d=e=>{switch(e[3]){case"cpu":return new Qe(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!sn(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:a}=e[2];return Qe.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:a})}case"ml-tensor":{let t=e[0];if(!on(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:a}=e[2];return Qe.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:a})}default:throw new Error(`invalid data location: ${e[3]}`)}},rh=class{async fetchModelAndCopyToWasmMemory(e){return Xf(await un(e))}async loadModel(e,t){Je();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Qf(r,t),je()}async dispose(){return Jf(this.sessionId)}async run(e,t,r){Je();let i=[],a=[];Object.entries(e).forEach(h=>{let g=h[0],y=h[1],_=this.inputNames.indexOf(g);if(_===-1)throw new Error(`invalid input '${g}'`);i.push(y),a.push(_)});let s=[],o=[];Object.entries(t).forEach(h=>{let g=h[0],y=h[1],_=this.outputNames.indexOf(g);if(_===-1)throw new Error(`invalid output '${g}'`);s.push(y),o.push(_)});let u=i.map((h,g)=>Ra(h,()=>`input "${this.inputNames[a[g]]}"`)),d=s.map((h,g)=>h?Ra(h,()=>`output "${this.outputNames[o[g]]}"`):null),p=await eh(this.sessionId,a,u,o,d,r),f={};for(let h=0;h<p.length;h++)f[this.outputNames[o[h]]]=s[h]??_d(p[h]);return je(),f}startProfiling(){}endProfiling(){th(this.sessionId)}}}),ah={};Yt(ah,{OnnxruntimeWebAssemblyBackend:()=>Xa,initializeFlags:()=>Ya,wasmBackend:()=>nh});var Ya,Xa,nh,iy=L(()=>{Ve(),ih(),ty(),Ya=()=>{(typeof we.wasm.initTimeout!="number"||we.wasm.initTimeout<0)&&(we.wasm.initTimeout=0);let e=we.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),we.wasm.simd=!1),typeof we.wasm.proxy!="boolean"&&(we.wasm.proxy=!1),typeof we.wasm.trace!="boolean"&&(we.wasm.trace=!1),typeof we.wasm.numThreads!="number"||!Number.isInteger(we.wasm.numThreads)||we.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)we.wasm.numThreads=1;else{let t=typeof navigator>"u"?qm("node:os").cpus().length:navigator.hardwareConcurrency;we.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Xa=class{async init(e){Ya(),await Zf(),await Yf(e)}async createInferenceSessionHandler(e,t){let r=new rh;return await r.loadModel(e,t),r}},nh=new Xa});Ve();Ve();Ve();var ry="1.23.2",ay=Ld;{let e=(iy(),xi(ah)).wasmBackend;Mt("webgpu",e,5),Mt("webnn",e,5),Mt("cpu",e,10),Mt("wasm",e,10)}Object.defineProperty(we.versions,"web",{value:ry,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ny=Object.freeze(Object.defineProperty({__proto__:null,get InferenceSession(){return lr},get TRACE(){return Ti},get TRACE_EVENT_BEGIN(){return $t},get TRACE_EVENT_END(){return vt},get TRACE_FUNC_BEGIN(){return Je},get TRACE_FUNC_END(){return je},get Tensor(){return Qe},default:ay,get env(){return we},get registerBackend(){return Mt}},Symbol.toStringTag,{value:"Module"})),sy="ninada-onnx-v5.1.2",oy="https://huggingface.co/gnumanth/ninada/resolve/main/onnx_mobile/en_female.onnx?v=5.1.2",uy=["/ai/ninada/ninada.mjs","https://h3manth.com/ai/ninada/ninada.mjs"];let ki=null,$i=!1,mi=null;async function ly(e,t){let r=null;if(typeof caches<"u")try{r=await caches.open(sy);const h=await r.match(e);if(h&&h.ok){const g=await h.arrayBuffer();return t?.(100,"Ninada 24k (cached)"),new Uint8Array(g)}}catch{}const i=await fetch(e,{mode:"cors"});if(!i.ok)throw new Error(`Ninada voice download failed (HTTP ${i.status})`);const a=Number(i.headers.get("content-length"))||22735530;if(!i.body){const h=await i.arrayBuffer();if(r)try{await r.put(e,new Response(h.slice(0),{headers:{"Content-Type":"application/octet-stream"}}))}catch{}return t?.(100,"Ninada 24k ready"),new Uint8Array(h)}const s=i.body.getReader(),o=[];let u=0,d=-1;for(;;){const{done:h,value:g}=await s.read();if(h)break;o.push(g),u+=g.byteLength;const y=Math.min(99,Math.round(u/a*100));y!==d&&(d=y,t?.(y,`Ninada 24k (${y}%)`))}const p=new Uint8Array(u);let f=0;for(const h of o)p.set(h,f),f+=h.byteLength;if(r)try{await r.put(e,new Response(p.buffer.slice(0),{headers:{"Content-Type":"application/octet-stream"}}))}catch{}return t?.(100,"Ninada 24k ready"),p}async function dy(){let e=null;for(const t of uy)try{return await import(t)}catch(r){e=r}throw e||new Error("Could not load ninada.mjs")}async function py(e){return $i&&ki?!0:mi||(mi=(async()=>{try{e?.(5,"Ninada 24k (21.7 MB)...");const[t,r]=await Promise.all([dy(),ly(oy,e)]),i=await lr.create(r,{executionProviders:["wasm"],graphOptimizationLevel:"all"});return ki=await t.ninada("en",{ort:ny,session:i,voice:"female"}),$i=!0,e?.(100,"Ninada 24k ready"),!0}catch(t){return console.warn("[Nadha TTS] Ninada unavailable, using browser SpeechSynthesis:",t),$i=!1,!1}finally{mi=null}})(),mi)}async function cy(e){if(!$i||!ki||!e?.trim())return null;const{wav:t}=await ki.synthesize(e.trim(),{lang:"en",voice:"female"}),r=new Blob([t],{type:"audio/wav"});return{url:URL.createObjectURL(r)}}function fy(){return $i&&!!ki}const Qa="/ai/_shared/tinyasr/",hy="https://raw.githubusercontent.com/dkaraush/tinyasr/HEAD/web/",my="https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/",sh="tinyasr-models-v1",gy={en:{file:"en-ru-uk.tzf",name:"English / Russian / Ukrainian",mb:33.4}};function yy(e){if(!Array.isArray(e)||e.length===0)return"";let t="";for(let r=0;r<e.length;r++){const i=e[r];if(!i||!i.text)continue;if(i.text===`
`||i.text===`

`){t+=i.text;continue}const a=t.length>0&&!t.endsWith(`
`)&&!i.join;t+=(a?" ":"")+i.text}return t.trim()}async function bd(e){const t=new Uint8Array(e,0,Math.min(2,e.byteLength));return t[0]!==31||t[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function or(e,{label:t=e,cacheName:r=sh,onProgress:i}={}){let a=null;if(typeof caches<"u")try{a=await caches.open(r);const y=await a.match(e);if(y&&y.ok)return i?.({file:t,loaded:1,total:1,progress:100,cached:!0}),await y.arrayBuffer()}catch{}const s=await fetch(e,{mode:"cors"});if(!s.ok)throw new Error(`Failed to fetch ${t} (HTTP ${s.status})`);const o=Number(s.headers.get("content-length"))||0;if(!s.body||!o){const y=await s.arrayBuffer();if(i?.({file:t,loaded:y.byteLength,total:y.byteLength,progress:100,cached:!1}),a)try{await a.put(e,new Response(y.slice(0),{headers:{"Content-Type":"application/octet-stream"}}))}catch{}return y}const u=s.body.getReader(),d=[];let p=0,f=-1;for(;;){const{done:y,value:_}=await u.read();if(y)break;d.push(_),p+=_.byteLength;const w=Math.min(99,Math.round(p/o*100));w!==f&&(f=w,i?.({file:t,loaded:p,total:o,progress:w,cached:!1}))}const h=new Uint8Array(p);let g=0;for(const y of d)h.set(y,g),g+=y.byteLength;if(i?.({file:t,loaded:p,total:o,progress:100,cached:!1}),a)try{await a.put(e,new Response(h.buffer.slice(0),{headers:{"Content-Type":"application/octet-stream"}}))}catch{}return h.buffer}async function _y(e,t,r){const i=e===Qa?[Qa,hy]:[e];let a=null;for(const s of i){try{const o=await or(`${s}${t}-relaxed.wasm`,{label:`${t}-relaxed.wasm`,cacheName:r});if(WebAssembly.validate(o))return o}catch(o){a=o}try{return await or(`${s}${t}.wasm`,{label:`${t}.wasm`,cacheName:r})}catch(o){a=o}}throw a||new Error(`Could not load ${t}.wasm`)}const by=`
let x = null, MEM = null, vad = null, S = 0, M = 0;
const models = {};
const BEAM = 1;
const mem = () => new Uint8Array(MEM.buffer);
function str(p) { if (!p) return null; const m = mem(); let e = p; while (m[e]) e++; return new TextDecoder().decode(m.slice(p, e)); }
function put(b) { const p = x.tinyasr_alloc(b.length); mem().set(b, p); return [p, b.length]; }
function cstr(s) { return put(new TextEncoder().encode(s + "\\0")); }
function free([p, n]) { x.tinyasr_dealloc(p, n); }
function withPcm(a, f) {
  const p = x.tinyasr_alloc(a.length * 4);
  new Float32Array(MEM.buffer, p, a.length).set(a);
  try { return f(p); } finally { x.tinyasr_dealloc(p, a.length * 4); }
}
function stopSession() {
  if (!S) return;
  postMessage({ type: "events", ev: JSON.parse(str(x.tinyasr_session_finish(S))) });
  x.tinyasr_session_free(S);
  S = 0;
}
onmessage = async (ev) => {
  const m = ev.data;
  try {
    if (m.type === "init") {
      vad = new Uint8Array(m.vad);
      const inst = new WebAssembly.Instance(new WebAssembly.Module(m.wasm), { env: { now: () => performance.now() / 1000 } });
      x = inst.exports;
      MEM = x.memory;
      postMessage({ type: "ready" });
    } else if (m.type === "model") {
      if (!models[m.file]) {
        const a = put(new Uint8Array(m.buf)), v = put(vad), err = x.tinyasr_alloc(256);
        mem()[err] = 0;
        const ptr = x.tinyasr_load(a[0], a[1], v[0], v[1], err, 256);
        free(a); free(v);
        const e = str(err); x.tinyasr_dealloc(err, 256);
        if (!ptr) throw new Error(e || "Failed to load " + m.file);
        models[m.file] = ptr;
      }
      postMessage({ type: "loaded", file: m.file });
    } else if (m.type === "start") {
      stopSession();
      M = models[m.file];
      const l = cstr(m.lang || "en"), err = x.tinyasr_alloc(512);
      mem()[err] = 0;
      S = x.tinyasr_session_new(M, l[0], x.tinyasr_clock(), BEAM, 0, err, 512);
      const e = str(err);
      free(l); x.tinyasr_dealloc(err, 512);
      if (!S) throw new Error(e || "Failed to start session");
      postMessage({ type: "started" });
    } else if (m.type === "audio") {
      if (S) {
        const res = withPcm(m.x, (p) => x.tinyasr_session_push(S, p, m.x.length));
        postMessage({ type: "events", ev: JSON.parse(str(res)) });
      }
    } else if (m.type === "stop") {
      stopSession();
      postMessage({ type: "stopped" });
    }
  } catch (err) {
    postMessage({ type: "error", text: String(err?.message || err) });
  }
};
`,wy=`
class TinyAsrMicProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.r = sampleRate / 16000;
    this.t = 0;
    this.p = 0;
    this.q = 0;
    this.o = [];
  }
  process(inputs) {
    const c = inputs[0]?.[0];
    if (!c) return true;
    const r = this.r, n = c.length, x = new Float32Array(n);
    for (let j = 0; j < n; j++) {
      const a = j > 0 ? c[j - 1] : this.p;
      const b = c[j];
      const d = j + 1 < n ? c[j + 1] : c[j];
      x[j] = r >= 2 ? (a + b + d) / 3 : b;
    }
    let t = this.t;
    while (t < n - 1) {
      const k = Math.floor(t), f = t - k, a = k < 0 ? this.q : x[k];
      this.o.push(a + (x[k + 1] - a) * f);
      t += r;
    }
    this.t = t - n;
    this.p = c[n - 1];
    this.q = x[n - 1];
    if (this.o.length >= 640) {
      const out = Float32Array.from(this.o);
      this.o = [];
      this.port.postMessage(out, [out.buffer]);
    }
    return true;
  }
}
registerProcessor("tinyasr-mic", TinyAsrMicProcessor);
`;function $y({wasmBase:e=Qa,modelBase:t=my,cacheName:r=sh}={}){let i=null,a=null;const s=new Set,o=new Map;let u=null,d=null,p=null;async function f(_){if(!i){if(a)return a;a=(async()=>{const[w,x]=await Promise.all([_y(e,"tinyasr",r),or(`${t}silero_vad.onnx.gz`,{label:"Silero VAD (1.9 MB)",cacheName:r,onProgress:_})]),v=await bd(x),$=URL.createObjectURL(new Blob([by],{type:"text/javascript"})),k=new Worker($);URL.revokeObjectURL($),await new Promise((T,S)=>{k.onmessage=z=>{const E=z.data;if(E.type==="ready")T();else if(E.type==="loaded")s.add(E.file),o.get(E.file)?.resolve(),o.delete(E.file);else if(E.type==="events"&&u)for(const A of E.ev||[])A.type==="commit"?u.onCommit?.(A.words||[]):A.type==="replace"?u.onReplace?.(A.words||[]):A.type==="partial"&&u.onPartial?.(A.open||[],A.tail||[]);else if(E.type==="stopped")d?.(),d=null;else if(E.type==="error"){const A=new Error(E.text);for(const P of o.values())P.reject(A);o.clear(),u?.onError?.(A),d?.(),d=null,S(A)}},k.onerror=z=>S(new Error(z.message||"TinyASR worker error")),k.postMessage({type:"init",wasm:w,vad:v},[w,v])}),i=k})();try{await a}catch(w){throw a=null,w}}}async function h(_="en",w){await f(w);const x=gy.en;if(s.has(x.file))return{file:x.file,langCode:_||"en",info:x};const v=await or(`${t}${x.file}.gz`,{label:`TinyASR ${x.name} (${x.mb} MB)`,cacheName:r,onProgress:w}),$=await bd(v);return await new Promise((k,T)=>{o.set(x.file,{resolve:k,reject:T}),i.postMessage({type:"model",file:x.file,buf:$},[$])}),{file:x.file,langCode:_||"en",info:x}}async function g({lang:_="en",onCommit:w,onReplace:x,onPartial:v,onError:$,onDownloadProgress:k}={}){const T=await h(_,k),S=await navigator.mediaDevices.getUserMedia({audio:!0}),z=new AudioContext,E=URL.createObjectURL(new Blob([wy],{type:"text/javascript"}));await z.audioWorklet.addModule(E),URL.revokeObjectURL(E),u={onCommit:w,onReplace:x,onPartial:v,onError:$},i.postMessage({type:"start",file:T.file,lang:T.langCode});const A=z.createMediaStreamSource(S),P=new AudioWorkletNode(z,"tinyasr-mic");return P.port.onmessage=j=>{if(i&&p){const G=j.data;i.postMessage({type:"audio",x:G},[G.buffer])}},A.connect(P),z.state==="suspended"&&await z.resume(),p={stream:S,ctx:z,node:P},T}async function y(){if(p){const _=p;p=null;try{_.node.disconnect()}catch{}try{_.stream.getTracks().forEach(w=>w.stop())}catch{}try{await _.ctx.close()}catch{}}i&&await new Promise(_=>{d=_,i.postMessage({type:"stop"}),setTimeout(()=>{d===_&&(d=null,_())},3e3)}),u=null}return{init:f,ensureLanguage:h,startMic:g,stopMic:y}}const ur=$y();let Ba=!1,Ma=!1,Si=!1,Me=null,nt=!1,Ft=null,jt=[],Vt=[],Gt=[];function wd(){return yy([...jt,...Vt,...Gt])}async function vy(e){if(Ma)return!0;if(Ba)return!1;Ba=!0,console.log("[TinyASR] Loading WASM engine + INT4 Zipformer model...");try{return await ur.init(t=>{e&&e(Math.min(30,Math.round((t.progress||0)*.3)),t.file||"silero_vad.onnx")}),await ur.ensureLanguage("en",t=>{e&&e(30+Math.round((t.progress||0)*.7),t.file||"en-ru-uk.tzf")}),e&&e(100,"done"),Ma=!0,Si=!1,console.log("[TinyASR] Ready (100% offline WASM)"),!0}catch(t){if(console.warn("[TinyASR] Failed to initialize, falling back to Web Speech API:",t),"webkitSpeechRecognition"in window||"SpeechRecognition"in window)return Si=!0,Ma=!0,e&&e(100,"fallback"),!0;throw t}finally{Ba=!1}}function $d({onInterim:e,onFinal:t,onError:r}){if(!("webkitSpeechRecognition"in window)&&!("SpeechRecognition"in window)){r&&r(new Error("Speech recognition not supported"));return}const i=window.SpeechRecognition||window.webkitSpeechRecognition;Me=new i,Me.continuous=!0,Me.interimResults=!0,Me.lang="en-US";let a="";Me.onresult=s=>{let o="",u="";for(let d=s.resultIndex;d<s.results.length;d++){const p=s.results[d][0].transcript;s.results[d].isFinal?u+=p:o+=p}o&&o!==a&&(a=o,e&&e(o)),u.trim()&&(a="",t&&t(u.trim()))},Me.onerror=s=>{s.error==="no-speech"||s.error==="aborted"?nt&&setTimeout(()=>{if(nt&&Me)try{Me.start()}catch{}},100):r&&r(new Error(s.error))},Me.onend=()=>{nt&&Me&&setTimeout(()=>{try{Me.start()}catch{}},100)},nt=!0,Me.start()}function xy({onInterim:e,onFinal:t,onError:r}){if(nt)return;if(Si){$d({onInterim:e,onFinal:t,onError:r});return}nt=!0,jt=[],Vt=[],Gt=[],clearTimeout(Ft),Ft=null;const i=()=>{clearTimeout(Ft),Ft=setTimeout(()=>{if(!nt)return;const s=wd();s&&(jt=[],Vt=[],Gt=[],t&&t(s))},1150)},a=()=>{const s=wd();s&&(e&&e(s),i())};ur.startMic({lang:"en",onCommit:s=>{jt=jt.concat(s),Vt=[],Gt=[],a()},onReplace:s=>{jt=s,Vt=[],Gt=[],a()},onPartial:(s,o)=>{Vt=s,Gt=o,a()},onError:s=>{r&&r(s)}}).catch(s=>{if(console.warn("[TinyASR] Mic start failed:",s),nt=!1,s&&(s.name==="NotAllowedError"||s.name==="PermissionDeniedError")){r&&r(s);return}"webkitSpeechRecognition"in window||"SpeechRecognition"in window?(Si=!0,$d({onInterim:e,onFinal:t,onError:r})):r&&r(s)})}function pr(){if(nt=!1,clearTimeout(Ft),Ft=null,Me){try{Me.stop()}catch{}Me=null}Si||ur.stopMic().catch(()=>{})}function In(){return nt}const oh=Pm(),X={sttReady:!1,llmReady:!1,ttsReady:!1,isListening:!1,isProcessing:!1,isSpeaking:!1,llmLabel:"Loading...",sttLabel:"Loading...",ttsLabel:"Browser voice",loadProgress:{llm:0,stt:0,tts:0}},ge={status:document.getElementById("status"),statusText:document.getElementById("status-text"),userText:document.getElementById("user-text"),aiText:document.getElementById("ai-text"),voiceBtn:document.getElementById("voice-btn"),waveform:document.getElementById("waveform"),hint:document.getElementById("hint"),llmSelect:document.getElementById("llm-select"),stackInfo:document.getElementById("stack-info"),progressWrap:document.getElementById("inline-loading"),progressBar:document.getElementById("progress"),progressText:document.getElementById("progress-text")};function Ne(e,t){ge.status.className=`status ${e}`,ge.statusText.textContent=t,ge.voiceBtn.className=`voice-btn ${e}`,ge.waveform&&ge.waveform.classList.toggle("active",e==="listening"||e==="speaking")}function Ye(){ge.stackInfo&&(ge.stackInfo.textContent=`${X.llmLabel} · ${X.sttLabel} · ${X.ttsLabel}`);const e=Math.round((X.loadProgress.llm+X.loadProgress.stt+X.loadProgress.tts)/3);ge.progressBar&&(ge.progressBar.style.width=`${Math.min(100,e)}%`);const t=X.llmReady&&X.sttReady&&X.loadProgress.tts>=100;ge.progressWrap&&ge.progressWrap.classList.toggle("done",t),ge.progressText&&!t&&(ge.progressText.textContent=`${Math.min(100,e)}%`),ge.voiceBtn&&(ge.voiceBtn.disabled=!(X.llmReady&&X.sttReady))}let at=null;function uh(){if(at){try{at.pause()}catch{}at=null}typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel(),X.isSpeaking=!1}async function Ty(e){if(e?.trim()){In()&&(pr(),X.isListening=!1),X.isSpeaking=!0,Ne("speaking","Speaking...");try{if(fy()){const t=await cy(e);if(t){await new Promise(r=>{at=new Audio(t.url),at.onended=()=>{URL.revokeObjectURL(t.url),at=null,r()},at.onerror=()=>{URL.revokeObjectURL(t.url),at=null,r()},at.play().catch(()=>{URL.revokeObjectURL(t.url),at=null,r()})}),X.isSpeaking=!1;return}}}catch(t){console.warn("[Nadha TTS] Ninada synth error, falling back:",t)}typeof window<"u"&&"speechSynthesis"in window&&await new Promise(t=>{const r=new SpeechSynthesisUtterance(e);r.rate=1.02,r.onend=t,r.onerror=t,window.speechSynthesis.speak(r)}),X.isSpeaking=!1}}async function Cy(e){if(!(!X.llmReady||X.isProcessing)){X.isProcessing=!0,Ne("thinking","Thinking..."),ge.aiText.textContent="";try{const r=(await oh.generate(e,i=>{ge.aiText.textContent=i})||ge.aiText.textContent||"").trim();ge.aiText.textContent=r,r&&await Ty(r)}catch(t){console.error("[Nadha] LLM error:",t),ge.aiText.textContent=t?.message||"Generation failed."}finally{X.isProcessing=!1,X.sttReady&&!X.isSpeaking?lh():Ne("idle","Tap to speak")}}}function lh(){!X.sttReady||X.isProcessing||(X.isListening=!0,Ne("listening","Listening..."),xy({onInterim:e=>{ge.userText.textContent=e,Ne("listening","Listening...")},onFinal:async e=>{const t=(e||"").trim();!t||X.isProcessing||(ge.userText.textContent=t,pr(),X.isListening=!1,await Cy(t))},onError:e=>{console.error("[Nadha] STT error:",e),X.isListening=!1,e?.name==="NotAllowedError"||e?.name==="PermissionDeniedError"?Ne("idle","Mic blocked"):Ne("idle","Tap to speak")}}))}window.toggleVoice=function(){if(X.llmReady&&X.sttReady){if(ge.hint&&ge.hint.classList.add("hidden"),X.isSpeaking){uh(),Ne("idle","Tap to speak");return}In()?(pr(),X.isListening=!1,Ne("idle","Tap to speak")):X.isProcessing||lh()}};async function dh(e){X.llmReady=!1,X.loadProgress.llm=5,X.llmLabel=e==="gemma4-e2b"?"Gemma 4 E2B...":e==="gemma3-270m"?"Gemma 3 270M...":"Detecting LLM...",Ye(),ge.llmSelect&&(ge.llmSelect.disabled=!0),Ne("thinking",`Loading ${e==="gemma4-e2b"?"Gemma 4 E2B":"LLM"}...`);try{const t=await oh.load(e,({progress:r,label:i})=>{X.loadProgress.llm=r,X.llmLabel=i,Ye()});t&&(X.llmReady=!0,X.loadProgress.llm=100,X.llmLabel=t.label,Ye(),X.sttReady&&!X.isListening&&!X.isProcessing&&Ne("idle","Tap to speak"))}catch(t){console.error("[Nadha] LLM load failed:",t),X.loadProgress.llm=100,X.llmLabel="LLM unavailable",Ne("idle",t?.message||"LLM failed to load"),Ye()}finally{ge.llmSelect&&(ge.llmSelect.disabled=!1)}}ge.llmSelect&&ge.llmSelect.addEventListener("change",async()=>{uh(),In()&&(pr(),X.isListening=!1),await dh(ge.llmSelect.value)});async function ky(){const e=ge.llmSelect?.value||"auto";Ne("idle","Loading models..."),Ye();const t=dh(e),r=vy(a=>{X.loadProgress.stt=a,X.sttLabel=a>=100?"TinyASR":`TinyASR (${a}%)`,Ye()}).then(()=>{X.sttReady=!0,X.loadProgress.stt=100,X.sttLabel="TinyASR",Ye()}).catch(a=>{console.error("[Nadha] TinyASR failed:",a),X.loadProgress.stt=100,X.sttLabel="STT error",Ye()}),i=py((a,s)=>{X.loadProgress.tts=a,X.ttsLabel=a>=100?"Ninada 24k":s,Ye()}).then(a=>{X.ttsReady=a,X.loadProgress.tts=100,X.ttsLabel=a?"Ninada 24k":"Browser voice",Ye()}).catch(()=>{X.loadProgress.tts=100,X.ttsLabel="Browser voice",Ye()});await Promise.allSettled([t,r,i]),X.llmReady&&X.sttReady&&!X.isListening&&!X.isProcessing&&Ne("idle","Tap to speak")}ky();
