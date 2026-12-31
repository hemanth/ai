import{Wllama as Im}from"https://cdn.jsdelivr.net/npm/@wllama/wllama@2.2.1/esm/index.js";import Em from"https://cdn.jsdelivr.net/npm/@wllama/wllama@2.2.1/esm/wasm-from-cdn.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function r(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(a){if(a.ep)return;a.ep=!0;const n=r(a);fetch(a.href,n)}})();/*!
 * ONNX Runtime Web v1.23.2
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Za=Object.defineProperty,Am=Object.getOwnPropertyDescriptor,zm=Object.getOwnPropertyNames,Om=Object.prototype.hasOwnProperty,Rm=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),L=(e,t)=>()=>(e&&(t=e(e=0)),t),Xt=(e,t)=>{for(var r in t)Za(e,r,{get:t[r],enumerable:!0})},Mm=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of zm(t))!Om.call(e,a)&&a!==r&&Za(e,a,{get:()=>t[a],enumerable:!(i=Am(t,a))||i.enumerable});return e},$i=e=>Mm(Za({},"__esModule",{value:!0}),e),ni,yt,Gt,Ds,bd,$d=L(()=>{ni=new Map,yt=[],Gt=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=ni.get(e);if(i===void 0)ni.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let a=yt.indexOf(e);a!==-1&&yt.splice(a,1);for(let n=0;n<yt.length;n++)if(ni.get(yt[n]).priority<=r){yt.splice(n,0,e);return}yt.push(e)}return}throw new TypeError("not a valid backend")},Ds=async e=>{let t=ni.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},bd=async e=>{let t=e.executionProviders||[],r=t.map(d=>typeof d=="string"?d:d.name),i=r.length===0?yt:r,a,n=[],o=new Set;for(let d of i){let p=await Ds(d);typeof p=="string"?n.push({name:d,err:p}):(a||(a=p),a===p&&o.add(d))}if(!a)throw new Error(`no available backend found. ERR: ${n.map(d=>`[${d.name}] ${d.err}`).join(", ")}`);for(let{name:d,err:p}of n)r.includes(d)&&console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${p}`);let u=t.filter(d=>o.has(typeof d=="string"?d:d.name));return[a,new Proxy(e,{get:(d,p)=>p==="executionProviders"?u:Reflect.get(d,p)})]}}),Bm=L(()=>{$d()}),vd,Nm=L(()=>{vd="1.23.2"}),Or,Ae,xd=L(()=>{Nm(),Or="warning",Ae={wasm:{},webgl:{},webgpu:{},versions:{common:vd},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Or=e}},get logLevel(){return Or}},Object.defineProperty(Ae,"logLevel",{enumerable:!0})}),$e,Dm=L(()=>{xd(),$e=Ae}),Td,Sd,Pm=L(()=>{Td=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let a,n;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],n=e.dims[3]):(a=e.dims[3],n=e.dims[2]);let o=t?.format!==void 0?t.format:"RGB",u=t?.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],0],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let f=n*a,h=0,g=f,y=f*2,_=-1;o==="RGBA"?(h=0,g=f,y=f*2,_=f*3):o==="RGB"?(h=0,g=f,y=f*2):o==="RBG"&&(h=0,y=f,g=f*2);for(let b=0;b<n;b++)for(let x=0;x<a;x++){let v=(e.data[h++]-p[0])*d[0],$=(e.data[g++]-p[1])*d[1],k=(e.data[y++]-p[2])*d[2],T=_===-1?255:(e.data[_++]-p[3])*d[3];i.fillStyle="rgba("+v+","+$+","+k+","+T+")",i.fillRect(x,b,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Sd=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let a,n,o;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],n=e.dims[1],o=e.dims[3]):(a=e.dims[3],n=e.dims[2],o=e.dims[1]);let u=t!==void 0&&t.format!==void 0?t.format:"RGB",d=t?.norm,p,f;d===void 0||d.mean===void 0?p=[255,255,255,255]:typeof d.mean=="number"?p=[d.mean,d.mean,d.mean,d.mean]:(p=[d.mean[0],d.mean[1],d.mean[2],255],d.mean[3]!==void 0&&(p[3]=d.mean[3])),d===void 0||d.bias===void 0?f=[0,0,0,0]:typeof d.bias=="number"?f=[d.bias,d.bias,d.bias,d.bias]:(f=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(f[3]=d.bias[3]));let h=n*a;if(t!==void 0&&(t.format!==void 0&&o===4&&t.format!=="RGBA"||o===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,y=0,_=1,b=2,x=3,v=0,$=h,k=h*2,T=-1;u==="RGBA"?(v=0,$=h,k=h*2,T=h*3):u==="RGB"?(v=0,$=h,k=h*2):u==="RBG"&&(v=0,k=h,$=h*2),i=r.createImageData(a,n);for(let C=0;C<n*a;y+=g,_+=g,b+=g,x+=g,C++)i.data[y]=(e.data[v++]-f[0])*p[0],i.data[_]=(e.data[$++]-f[1])*p[1],i.data[b]=(e.data[k++]-f[2])*p[2],i.data[x]=T===-1?255:(e.data[T++]-f[3])*p[3]}else throw new Error("Can not access image data");return i}}),Mi,kd,Cd,Id,Ed,Ad,Um=L(()=>{Ya(),Mi=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,a=t.norm??{mean:255,bias:0},n,o;typeof a.mean=="number"?n=[a.mean,a.mean,a.mean,a.mean]:n=[a.mean[0],a.mean[1],a.mean[2],a.mean[3]??255],typeof a.bias=="number"?o=[a.bias,a.bias,a.bias,a.bias]:o=[a.bias[0],a.bias[1],a.bias[2],a.bias[3]??0];let u=t.format!==void 0?t.format:"RGBA",d=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",p=r*i,f=d==="RGBA"?new Float32Array(p*4):new Float32Array(p*3),h=4,g=0,y=1,_=2,b=3,x=0,v=p,$=p*2,k=-1;u==="RGB"&&(h=3,g=0,y=1,_=2,b=-1),d==="RGBA"?k=p*3:d==="RBG"?(x=0,$=p,v=p*2):d==="BGR"&&($=0,v=p,x=p*2);for(let T=0;T<p;T++,g+=h,_+=h,y+=h,b+=h)f[x++]=(e[g]+o[0])/n[0],f[v++]=(e[y]+o[1])/n[1],f[$++]=(e[_]+o[2])/n[2],k!==-1&&b!==-1&&(f[k++]=(e[b]+o[3])/n[3]);return d==="RGBA"?new Le("float32",f,[1,4,r,i]):new Le("float32",f,[1,3,r,i])},kd=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,a=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,n=typeof e=="string",o,u=t??{},d=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},p=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=d();f.width=e.width,f.height=e.height;let h=p(f);if(h!=null){let g=e.height,y=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,y=t.resizedWidth),t!==void 0){if(u=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");u.tensorFormat="RGBA",u.height=g,u.width=y}else u.tensorFormat="RGBA",u.height=g,u.width=y;h.drawImage(e,0,0),o=h.getImageData(0,0,y,g).data}else throw new Error("Can not access image data")}else if(i){let f,h;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,h=t.resizedWidth):(f=e.height,h=e.width),t!==void 0&&(u=t),u.format="RGBA",u.height=f,u.width=h,t!==void 0){let g=d();g.width=h,g.height=f;let y=p(g);if(y!=null)y.putImageData(e,0,0),o=y.getImageData(0,0,h,f).data;else throw new Error("Can not access image data")}else o=e.data}else if(a){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=d();f.width=e.width,f.height=e.height;let h=p(f);if(h!=null){let g=e.height,y=e.width;return h.drawImage(e,0,0,y,g),o=h.getImageData(0,0,y,g).data,u.height=g,u.width=y,Mi(o,u)}else throw new Error("Can not access image data")}else{if(n)return new Promise((f,h)=>{let g=d(),y=p(g);if(!e||!y)return h();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{g.width=_.width,g.height=_.height,y.drawImage(_,0,0,g.width,g.height);let b=y.getImageData(0,0,g.width,g.height);u.height=g.height,u.width=g.width,f(Mi(b.data,u))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(o!==void 0)return Mi(o,u);throw new Error("Input data provided is not supported - aborted tensor creation")},Cd=(e,t)=>{let{width:r,height:i,download:a,dispose:n}=t,o=[1,i,r,4];return new Le({location:"texture",type:"float32",texture:e,dims:o,download:a,dispose:n})},Id=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:n}=t;return new Le({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:a,dispose:n})},Ed=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:n}=t;return new Le({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:a,dispose:n})},Ad=(e,t,r)=>new Le({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),zt,gi,Rr,zd,Lm=L(()=>{zt=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),gi=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Rr=!1,zd=()=>{if(!Rr){Rr=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(zt.set("int64",BigInt64Array),gi.set(BigInt64Array,"int64")),t&&(zt.set("uint64",BigUint64Array),gi.set(BigUint64Array,"uint64")),i?(zt.set("float16",r),gi.set(r,"float16")):zt.set("float16",Uint16Array)}}}),Od,Rd,Wm=L(()=>{Ya(),Od=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},Rd=(e,t)=>{switch(e.location){case"cpu":return new Le(e.type,e.data,t);case"cpu-pinned":return new Le({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Le({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Le({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Le({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Le,Ya=L(()=>{Pm(),Um(),Lm(),Wm(),Le=class{constructor(e,t,r){zd();let i,a;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,a=e.dims,e.location){case"cpu-pinned":{let o=zt.get(i);if(!o)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof o))throw new TypeError(`buffer should be of type ${o.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let o,u;if(typeof e=="string")if(i=e,u=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");o=t}else{let d=zt.get(e);if(d===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&d===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);e==="uint64"||e==="int64"?o=d.from(t,BigInt):o=d.from(t)}else if(t instanceof d)o=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")o=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&d!==Uint16Array)o=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${d}`)}else if(u=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let d=typeof e[0];if(d==="string")i="string",o=e;else if(d==="boolean")i="bool",o=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${d}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",o=Uint8Array.from(e);else{let d=gi.get(e.constructor);if(d===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=d,o=e}if(u===void 0)u=[o.length];else if(!Array.isArray(u))throw new TypeError("A tensor's dims must be a number array");a=u,this.cpuData=o,this.dataLocation="cpu"}let n=Od(a);if(this.cpuData&&n!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(n/2)===this.cpuData.length))throw new Error(`Tensor's size(${n}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=a,this.size=n}static async fromImage(e,t){return kd(e,t)}static fromTexture(e,t){return Cd(e,t)}static fromGpuBuffer(e,t){return Id(e,t)}static fromMLTensor(e,t){return Ed(e,t)}static fromPinnedBuffer(e,t,r){return Ad(e,t,r)}toDataURL(e){return Td(this,e)}toImageData(e){return Sd(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Rd(this,e)}}}),Ie,Md=L(()=>{Ya(),Ie=Le}),Yi,Mr,at,Xe,Mt,Bt,Bd=L(()=>{xd(),Yi=(e,t)=>{(typeof Ae.trace>"u"?!Ae.wasm.trace:!Ae.trace)||console.timeStamp(`${e}::ORT::${t}`)},Mr=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let a=0;a<r.length;a++){if(i&&!r[a].includes("TRACE_FUNC")){let n=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(n+=`::${t}`),Yi("CPU",n);return}r[a].includes("TRACE_FUNC")&&(i=!0)}},at=e=>{(typeof Ae.trace>"u"?!Ae.wasm.trace:!Ae.trace)||Mr("BEGIN",e)},Xe=e=>{(typeof Ae.trace>"u"?!Ae.wasm.trace:!Ae.trace)||Mr("END",e)},Mt=e=>{(typeof Ae.trace>"u"?!Ae.wasm.trace:!Ae.trace)||console.time(`ORT::${e}`)},Bt=e=>{(typeof Ae.trace>"u"?!Ae.wasm.trace:!Ae.trace)||console.timeEnd(`ORT::${e}`)}}),Nd,qm=L(()=>{$d(),Md(),Bd(),Nd=class Dd{constructor(t){this.handler=t}async run(t,r,i){at(),Mt("InferenceSession.run");let a={},n={};if(typeof t!="object"||t===null||t instanceof Ie||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let o=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Ie)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");o=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);a[p]=null}if(typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,f=Object.getOwnPropertyNames(r);for(let h of this.outputNames)if(f.indexOf(h)!==-1){let g=r[h];(g===null||g instanceof Ie)&&(p=!0,o=!1,a[h]=g)}if(p){if(typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else n=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(o)for(let p of this.outputNames)a[p]=null;let u=await this.handler.run(t,a,n),d={};for(let p in u)if(Object.hasOwnProperty.call(u,p)){let f=u[p];f instanceof Ie?d[p]=f:d[p]=new Ie(f.type,f.data,f.dims)}return Bt("InferenceSession.run"),Xe(),d}async release(){return this.handler.dispose()}static async create(t,r,i,a){at(),Mt("InferenceSession.create");let n,o={};if(typeof t=="string"){if(n=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(n=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,h=0,g=t.byteLength;if(typeof r=="object"&&r!==null)o=r;else if(typeof r=="number"){if(h=r,!Number.isSafeInteger(h))throw new RangeError("'byteOffset' must be an integer.");if(h<0||h>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-h,typeof i=="number"){if(g=i,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||h+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-h}].`);if(typeof a=="object"&&a!==null)o=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");n=new Uint8Array(f,h,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[u,d]=await bd(o),p=await u.createInferenceSessionHandler(n,d);return Bt("InferenceSession.create"),Xe(),new Dd(p)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Xa,Fm=L(()=>{qm(),Xa=Nd}),jm=L(()=>{}),Vm=L(()=>{}),Gm=L(()=>{}),Hm=L(()=>{}),Km={};Xt(Km,{InferenceSession:()=>Xa,TRACE:()=>Yi,TRACE_EVENT_BEGIN:()=>Mt,TRACE_EVENT_END:()=>Bt,TRACE_FUNC_BEGIN:()=>at,TRACE_FUNC_END:()=>Xe,Tensor:()=>Ie,env:()=>$e,registerBackend:()=>Gt});var je=L(()=>{Bm(),Dm(),Fm(),Md(),jm(),Vm(),Bd(),Gm(),Hm()}),Qa=L(()=>{}),Pd={};Xt(Pd,{default:()=>Ud});var Br,Nr,Ud,Zm=L(()=>{Vf(),Ut(),Ja(),Br="ort-wasm-proxy-worker",Nr=globalThis.self?.name===Br,Nr&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":en(r.wasm).then(()=>{_n(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:a}=r;wn(a,i).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})});break}case"copy-from":{let{buffer:i}=r,a=rr(i);postMessage({type:t,out:a});break}case"create":{let{model:i,options:a}=r;bn(i,a).then(n=>{postMessage({type:t,out:n})},n=>{postMessage({type:t,err:n})});break}case"release":$n(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:a,inputs:n,outputIndices:o,options:u}=r;vn(i,a,n,o,new Array(o.length).fill(null),u).then(d=>{d.some(p=>p[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:d},Tn([...n,...d]))},d=>{postMessage({type:t,err:d})});break}case"end-profiling":xn(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),Ud=Nr?null:e=>new Worker(e??Ue,{type:"module",name:Br})}),Ld={};Xt(Ld,{default:()=>Wd});var Dr,Wd,Ps,Ym=L(()=>{Dr=async function(e={}){var t,r,i=e,a=new Promise((s,l)=>{t=s,r=l}),n=typeof window=="object",o=typeof WorkerGlobalScope<"u",u=o&&self.name?.startsWith("em-pthread");i.mountExternalData=(s,l)=>{s.startsWith("./")&&(s=s.substring(2)),(i.Fb||(i.Fb=new Map)).set(s,l)},i.unmountExternalData=()=>{delete i.Fb};var d=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,qc:!0}).buffer.constructor;let p=s=>async(...l)=>{try{if(i.Gb)throw Error("Session already started");let c=i.Gb={ec:l[0],errors:[]},m=await s(...l);if(i.Gb!==c)throw Error("Session mismatch");i.Kb?.flush();let w=c.errors;if(0<w.length){let S=await Promise.all(w);if(S=S.filter(I=>I),0<S.length)throw Error(S.join(`
`))}return m}finally{i.Gb=null}};i.jsepInit=(s,l)=>{if(s==="webgpu"){[i.Kb,i.Vb,i.Zb,i.Lb,i.Yb,i.Ab,i.$b,i.bc,i.Wb,i.Xb,i.ac]=l;let c=i.Kb;i.jsepRegisterBuffer=(m,w,S,I)=>c.registerBuffer(m,w,S,I),i.jsepGetBuffer=m=>c.getBuffer(m),i.jsepCreateDownloader=(m,w,S)=>c.createDownloader(m,w,S),i.jsepOnCreateSession=m=>{c.onCreateSession(m)},i.jsepOnReleaseSession=m=>{c.onReleaseSession(m)},i.jsepOnRunStart=m=>c.onRunStart(m),i.cc=(m,w)=>{c.upload(m,w)}}else if(s==="webnn"){let c=l[0];[i.oc,i.Ob,i.webnnEnsureTensor,i.Pb,i.webnnDownloadTensor,i.nc,i.webnnEnableTraceEvent]=l.slice(1),i.webnnReleaseTensorId=i.Ob,i.webnnUploadTensor=i.Pb,i.webnnRegisterMLContext=i.nc,i.webnnOnRunStart=m=>c.onRunStart(m),i.webnnOnRunEnd=c.onRunEnd.bind(c),i.webnnOnReleaseSession=m=>{c.onReleaseSession(m)},i.webnnCreateMLTensorDownloader=(m,w)=>c.createMLTensorDownloader(m,w),i.webnnRegisterMLTensor=(m,w,S,I)=>c.registerMLTensor(m,w,S,I),i.webnnCreateMLContext=m=>c.createMLContext(m),i.webnnRegisterMLConstant=(m,w,S,I,R,P)=>c.registerMLConstant(m,w,S,I,R,i.Fb,P),i.webnnRegisterGraphInput=c.registerGraphInput.bind(c),i.webnnIsGraphInput=c.isGraphInput.bind(c),i.webnnRegisterGraphOutput=c.registerGraphOutput.bind(c),i.webnnIsGraphOutput=c.isGraphOutput.bind(c),i.webnnCreateTemporaryTensor=c.createTemporaryTensor.bind(c),i.webnnIsGraphInputOutputTypeSupported=c.isGraphInputOutputTypeSupported.bind(c)}};let f=()=>{let s=(l,c,m)=>(...w)=>{let S=Je,I=c?.();w=l(...w);let R=c?.();return I!==R&&(l=R,m(I),c=m=null),Je!=S?new Promise((P,W)=>{$r={resolve:P,reject:W}}):w};(()=>{for(let l of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])i[l]=s(i[l],()=>i[l],c=>i[l]=c)})(),p!==void 0&&(i._OrtRun=p(i._OrtRun),i._OrtRunWithBinding=p(i._OrtRunWithBinding)),f=void 0};i.asyncInit=()=>{f?.()};var h,g,y=(s,l)=>{throw l},_=import.meta.url,b="";if(n||o){try{b=new URL(".",_).href}catch{}o&&(g=s=>{var l=new XMLHttpRequest;return l.open("GET",s,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),h=async s=>{if(ge(s))return new Promise((c,m)=>{var w=new XMLHttpRequest;w.open("GET",s,!0),w.responseType="arraybuffer",w.onload=()=>{w.status==200||w.status==0&&w.response?c(w.response):m(w.status)},w.onerror=m,w.send(null)});var l=await fetch(s,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw Error(l.status+" : "+l.url)}}var x,v,$,k,T,C,A,E,z,D,F,V,X,re,j,se=console.log.bind(console),K=console.error.bind(console),H=se,ne=K,G=!1,ge=s=>s.startsWith("file://");function U(){return v.buffer!=T.buffer&&ve(),T}function q(){return v.buffer!=T.buffer&&ve(),C}function ee(){return v.buffer!=T.buffer&&ve(),A}function pe(){return v.buffer!=T.buffer&&ve(),E}function N(){return v.buffer!=T.buffer&&ve(),z}function de(){return v.buffer!=T.buffer&&ve(),D}function De(){return v.buffer!=T.buffer&&ve(),F}function _e(){return v.buffer!=T.buffer&&ve(),re}if(u){let s=function(l){try{var c=l.data,m=c.Db;if(m==="load"){let w=[];self.onmessage=S=>w.push(S),self.startWorker=()=>{postMessage({Db:"loaded"});for(let S of w)s(S);self.onmessage=s};for(let S of c.Sb)i[S]&&!i[S].proxy||(i[S]=(...I)=>{postMessage({Db:"callHandler",Rb:S,args:I})},S=="print"&&(H=i[S]),S=="printErr"&&(ne=i[S]));v=c.kc,ve(),j(c.lc)}else if(m==="run"){uh(c.Bb),Cr(c.Bb,0,0,1,0,0),Rn(),wr(c.Bb),we||(Ss(),we=!0);try{lh(c.hc,c.Jb)}catch(w){if(w!="unwind")throw w}}else c.target!=="setimmediate"&&(m==="checkMailbox"?we&&Ti():m&&(ne(`worker: received unknown command ${m}`),ne(c)))}catch(w){throw ks(),w}};var we=!1;self.onunhandledrejection=l=>{throw l.reason||l},self.onmessage=s}function ve(){var s=v.buffer;i.HEAP8=T=new Int8Array(s),A=new Int16Array(s),i.HEAPU8=C=new Uint8Array(s),E=new Uint16Array(s),i.HEAP32=z=new Int32Array(s),i.HEAPU32=D=new Uint32Array(s),F=new Float32Array(s),re=new Float64Array(s),V=new BigInt64Array(s),X=new BigUint64Array(s)}function xt(){u?startWorker(i):M.Da()}var Qt,Jt=0,ei=null;function kn(){if(--Jt==0&&ei){var s=ei;ei=null,s()}}function ct(s){throw ne(s="Aborted("+s+")"),G=!0,s=new WebAssembly.RuntimeError(s+". Build with -sASSERTIONS for more info."),r(s),s}function Cn(){return{a:{L:km,Aa:Sm,b:ph,$:Dn,A:Ln,pa:Wn,X:qn,Z:Fn,qa:jn,na:Vn,ga:Gn,ma:Hn,J:Kn,Y:Zn,V:Yn,oa:Xn,W:Qn,va:ch,E:fh,Q:hh,O:gh,D:_h,v:wh,s:bh,P:$h,z:Ih,R:Eh,ja:Ah,T:zh,aa:Oh,M:Rh,F:Mh,ia:wr,sa:Bh,r:Nh,Ca:Dh,w:Lh,o:Wh,m:Fh,c:mr,Ba:jh,n:Vh,j:Kh,u:Zh,p:Yh,f:Xh,t:Qh,l:Jh,e:em,k:tm,h:im,g:rm,d:am,da:nm,ea:sm,fa:om,ba:ps,ca:cs,N:fs,xa:lm,ua:pm,i:cm,C:fm,G:hm,ta:dm,x:mm,ra:gm,U:ym,q:um,y:_m,K:wm,S:bm,za:$m,ya:vm,ka:ys,la:_s,_:pr,B:ws,I:bs,ha:$s,H:vs,a:v,wa:dr}}}class ur{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var In=s=>{s.terminate(),s.onmessage=()=>{}},lr=[],En=s=>{ht.length==0&&(Bn(),Mn(ht[0]));var l=ht.pop();if(!l)return 6;ti.push(l),Tt[s.Bb]=l,l.Bb=s.Bb;var c={Db:"run",hc:s.fc,Jb:s.Jb,Bb:s.Bb};return l.postMessage(c,s.Nb),0},ft=0,xe=(s,l,...c)=>{for(var m=2*c.length,w=Ar(),S=Er(8*m),I=S>>>3,R=0;R<c.length;R++){var P=c[R];typeof P=="bigint"?(V[I+2*R]=1n,V[I+2*R+1]=P):(V[I+2*R]=0n,_e()[I+2*R+1>>>0]=P)}return s=Cs(s,0,m,S,l),Ri(w),s};function dr(s){if(u)return xe(0,1,s);if(k=s,!(0<ft)){for(var l of ti)In(l);for(l of ht)In(l);ht=[],ti=[],Tt={},G=!0}y(0,new ur(s))}function An(s){if(u)return xe(1,0,s);pr(s)}var pr=s=>{if(k=s,u)throw An(s),"unwind";dr(s)},ht=[],ti=[],zn=[],Tt={},On=s=>{var l=s.Bb;delete Tt[l],ht.push(s),ti.splice(ti.indexOf(s),1),s.Bb=0,Is(l)};function Rn(){zn.forEach(s=>s())}var Mn=s=>new Promise(l=>{s.onmessage=w=>{var S=(w=w.data).Db;if(w.Hb&&w.Hb!=kr()){var I=Tt[w.Hb];I?I.postMessage(w,w.Nb):ne(`Internal error! Worker sent a message "${S}" to target pthread ${w.Hb}, but that thread no longer exists!`)}else S==="checkMailbox"?Ti():S==="spawnThread"?En(w):S==="cleanupThread"?On(Tt[w.ic]):S==="loaded"?(s.loaded=!0,l(s)):w.target==="setimmediate"?s.postMessage(w):S==="callHandler"?i[w.Rb](...w.args):S&&ne(`worker sent an unknown command ${S}`)},s.onerror=w=>{throw ne(`worker sent an error! ${w.filename}:${w.lineno}: ${w.message}`),w};var c,m=[];for(c of[])i.propertyIsEnumerable(c)&&m.push(c);s.postMessage({Db:"load",Sb:m,kc:v,lc:$})});function Bn(){var s=new Worker((()=>{let l=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new l("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ht.push(s)}var uh=s=>{ve();var l=de()[s+52>>>2>>>0];s=de()[s+56>>>2>>>0],zs(l,l-s),Ri(l)},lh=(s,l)=>{ft=0,s=Os(s,l),0<ft?k=s:Ir(s)};class dh{constructor(l){this.Ib=l-24}}function ph(s,l,c){var m=new dh(s>>>=0);throw l>>>=0,c>>>=0,de()[m.Ib+16>>>2>>>0]=0,de()[m.Ib+4>>>2>>>0]=l,de()[m.Ib+8>>>2>>>0]=c,s}function Nn(s,l,c,m){return u?xe(2,1,s,l,c,m):Dn(s,l,c,m)}function Dn(s,l,c,m){if(s>>>=0,c>>>=0,m>>>=0,d===void 0)return 6;var w=[];return u&&w.length===0?Nn(s,l>>>=0,c,m):(s={fc:c,Bb:s,Jb:m,Nb:w},u?(s.Db="spawnThread",postMessage(s,w),0):En(s))}var Pn=typeof TextDecoder<"u"?new TextDecoder:void 0,Un=(s,l=0,c=NaN)=>{var m=(l>>>=0)+c;for(c=l;s[c]&&!(c>=m);)++c;if(16<c-l&&s.buffer&&Pn)return Pn.decode(s.buffer instanceof ArrayBuffer?s.subarray(l,c):s.slice(l,c));for(m="";l<c;){var w=s[l++];if(128&w){var S=63&s[l++];if((224&w)==192)m+=String.fromCharCode((31&w)<<6|S);else{var I=63&s[l++];65536>(w=(240&w)==224?(15&w)<<12|S<<6|I:(7&w)<<18|S<<12|I<<6|63&s[l++])?m+=String.fromCharCode(w):(w-=65536,m+=String.fromCharCode(55296|w>>10,56320|1023&w))}}else m+=String.fromCharCode(w)}return m},ke=(s,l)=>(s>>>=0)?Un(q(),s,l):"";function Ln(s,l,c){return u?xe(3,1,s,l,c):0}function Wn(s,l){if(u)return xe(4,1,s,l)}function qn(s,l){if(u)return xe(5,1,s,l)}function Fn(s,l,c){if(u)return xe(6,1,s,l,c)}function jn(s,l,c){return u?xe(7,1,s,l,c):0}function Vn(s,l){if(u)return xe(8,1,s,l)}function Gn(s,l,c){if(u)return xe(9,1,s,l,c)}function Hn(s,l,c,m){if(u)return xe(10,1,s,l,c,m)}function Kn(s,l,c,m){if(u)return xe(11,1,s,l,c,m)}function Zn(s,l,c,m){if(u)return xe(12,1,s,l,c,m)}function Yn(s){if(u)return xe(13,1,s)}function Xn(s,l){if(u)return xe(14,1,s,l)}function Qn(s,l,c){if(u)return xe(15,1,s,l,c)}var Jn,ch=()=>ct(""),Qe=s=>{for(var l="";q()[s>>>0];)l+=Jn[q()[s++>>>0]];return l},cr={},fr={},Wt=i.BindingError=class extends Error{constructor(s){super(s),this.name="BindingError"}};function nt(s,l,c={}){return function(m,w,S={}){var I=w.name;if(!m)throw new Wt(`type "${I}" must have a positive integer typeid pointer`);if(fr.hasOwnProperty(m)){if(S.Tb)return;throw new Wt(`Cannot register type '${I}' twice`)}fr[m]=w,cr.hasOwnProperty(m)&&(w=cr[m],delete cr[m],w.forEach(R=>R()))}(s,l,c)}var es=(s,l,c)=>{switch(l){case 1:return c?m=>U()[m>>>0]:m=>q()[m>>>0];case 2:return c?m=>ee()[m>>>1>>>0]:m=>pe()[m>>>1>>>0];case 4:return c?m=>N()[m>>>2>>>0]:m=>de()[m>>>2>>>0];case 8:return c?m=>V[m>>>3]:m=>X[m>>>3];default:throw new TypeError(`invalid integer width (${l}): ${s}`)}};function fh(s,l,c){c>>>=0,nt(s>>>=0,{name:l=Qe(l>>>0),fromWireType:m=>m,toWireType:function(m,w){if(typeof w!="bigint"&&typeof w!="number")throw w=w===null?"null":(m=typeof w)=="object"||m==="array"||m==="function"?w.toString():""+w,new TypeError(`Cannot convert "${w}" to ${this.name}`);return typeof w=="number"&&(w=BigInt(w)),w},Cb:mt,readValueFromPointer:es(l,c,l.indexOf("u")==-1),Eb:null})}var mt=8;function hh(s,l,c,m){nt(s>>>=0,{name:l=Qe(l>>>0),fromWireType:function(w){return!!w},toWireType:function(w,S){return S?c:m},Cb:mt,readValueFromPointer:function(w){return this.fromWireType(q()[w>>>0])},Eb:null})}var hr=[],st=[];function mr(s){9<(s>>>=0)&&--st[s+1]==0&&(st[s]=void 0,hr.push(s))}var Me=s=>{if(!s)throw new Wt(`Cannot use deleted val. handle = ${s}`);return st[s]},qe=s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let l=hr.pop()||st.length;return st[l]=s,st[l+1]=1,l}};function gr(s){return this.fromWireType(de()[s>>>2>>>0])}var mh={name:"emscripten::val",fromWireType:s=>{var l=Me(s);return mr(s),l},toWireType:(s,l)=>qe(l),Cb:mt,readValueFromPointer:gr,Eb:null};function gh(s){return nt(s>>>0,mh)}var yh=(s,l)=>{switch(l){case 4:return function(c){return this.fromWireType(De()[c>>>2>>>0])};case 8:return function(c){return this.fromWireType(_e()[c>>>3>>>0])};default:throw new TypeError(`invalid float width (${l}): ${s}`)}};function _h(s,l,c){c>>>=0,nt(s>>>=0,{name:l=Qe(l>>>0),fromWireType:m=>m,toWireType:(m,w)=>w,Cb:mt,readValueFromPointer:yh(l,c),Eb:null})}function wh(s,l,c,m,w){if(s>>>=0,c>>>=0,l=Qe(l>>>0),w===-1&&(w=4294967295),w=R=>R,m===0){var S=32-8*c;w=R=>R<<S>>>S}var I=l.includes("unsigned")?function(R,P){return P>>>0}:function(R,P){return P};nt(s,{name:l,fromWireType:w,toWireType:I,Cb:mt,readValueFromPointer:es(l,c,m!==0),Eb:null})}function bh(s,l,c){function m(S){var I=de()[S>>>2>>>0];return S=de()[S+4>>>2>>>0],new w(U().buffer,S,I)}var w=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][l];nt(s>>>=0,{name:c=Qe(c>>>0),fromWireType:m,Cb:mt,readValueFromPointer:m},{Tb:!0})}var St=(s,l,c)=>{var m=q();if(l>>>=0,0<c){var w=l;c=l+c-1;for(var S=0;S<s.length;++S){var I=s.charCodeAt(S);if(55296<=I&&57343>=I&&(I=65536+((1023&I)<<10)|1023&s.charCodeAt(++S)),127>=I){if(l>=c)break;m[l++>>>0]=I}else{if(2047>=I){if(l+1>=c)break;m[l++>>>0]=192|I>>6}else{if(65535>=I){if(l+2>=c)break;m[l++>>>0]=224|I>>12}else{if(l+3>=c)break;m[l++>>>0]=240|I>>18,m[l++>>>0]=128|I>>12&63}m[l++>>>0]=128|I>>6&63}m[l++>>>0]=128|63&I}}m[l>>>0]=0,s=l-w}else s=0;return s},yr=s=>{for(var l=0,c=0;c<s.length;++c){var m=s.charCodeAt(c);127>=m?l++:2047>=m?l+=2:55296<=m&&57343>=m?(l+=4,++c):l+=3}return l};function $h(s,l){nt(s>>>=0,{name:l=Qe(l>>>0),fromWireType:function(c){for(var m,w=de()[c>>>2>>>0],S=c+4,I=S,R=0;R<=w;++R){var P=S+R;R!=w&&q()[P>>>0]!=0||(I=ke(I,P-I),m===void 0?m=I:(m+="\0",m+=I),I=P+1)}return ot(c),m},toWireType:function(c,m){m instanceof ArrayBuffer&&(m=new Uint8Array(m));var w=typeof m=="string";if(!(w||ArrayBuffer.isView(m)&&m.BYTES_PER_ELEMENT==1))throw new Wt("Cannot pass non-string to std::string");var S=w?yr(m):m.length,I=Oi(4+S+1),R=I+4;return de()[I>>>2>>>0]=S,w?St(m,R,S+1):q().set(m,R>>>0),c!==null&&c.push(ot,I),I},Cb:mt,readValueFromPointer:gr,Eb(c){ot(c)}})}var ts=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,vh=(s,l)=>{for(var c=s>>1,m=c+l/2;!(c>=m)&&pe()[c>>>0];)++c;if(32<(c<<=1)-s&&ts)return ts.decode(q().slice(s,c));for(c="",m=0;!(m>=l/2);++m){var w=ee()[s+2*m>>>1>>>0];if(w==0)break;c+=String.fromCharCode(w)}return c},xh=(s,l,c)=>{if(c??=2147483647,2>c)return 0;var m=l;c=(c-=2)<2*s.length?c/2:s.length;for(var w=0;w<c;++w){var S=s.charCodeAt(w);ee()[l>>>1>>>0]=S,l+=2}return ee()[l>>>1>>>0]=0,l-m},Th=s=>2*s.length,Sh=(s,l)=>{for(var c=0,m="";!(c>=l/4);){var w=N()[s+4*c>>>2>>>0];if(w==0)break;++c,65536<=w?(w-=65536,m+=String.fromCharCode(55296|w>>10,56320|1023&w)):m+=String.fromCharCode(w)}return m},kh=(s,l,c)=>{if(l>>>=0,c??=2147483647,4>c)return 0;var m=l;c=m+c-4;for(var w=0;w<s.length;++w){var S=s.charCodeAt(w);if(55296<=S&&57343>=S&&(S=65536+((1023&S)<<10)|1023&s.charCodeAt(++w)),N()[l>>>2>>>0]=S,(l+=4)+4>c)break}return N()[l>>>2>>>0]=0,l-m},Ch=s=>{for(var l=0,c=0;c<s.length;++c){var m=s.charCodeAt(c);55296<=m&&57343>=m&&++c,l+=4}return l};function Ih(s,l,c){if(s>>>=0,l>>>=0,c=Qe(c>>>=0),l===2)var m=vh,w=xh,S=Th,I=R=>pe()[R>>>1>>>0];else l===4&&(m=Sh,w=kh,S=Ch,I=R=>de()[R>>>2>>>0]);nt(s,{name:c,fromWireType:R=>{for(var P,W=de()[R>>>2>>>0],Z=R+4,te=0;te<=W;++te){var le=R+4+te*l;te!=W&&I(le)!=0||(Z=m(Z,le-Z),P===void 0?P=Z:(P+="\0",P+=Z),Z=le+l)}return ot(R),P},toWireType:(R,P)=>{if(typeof P!="string")throw new Wt(`Cannot pass non-string to C++ string type ${c}`);var W=S(P),Z=Oi(4+W+l);return de()[Z>>>2>>>0]=W/l,w(P,Z+4,W+l),R!==null&&R.push(ot,Z),Z},Cb:mt,readValueFromPointer:gr,Eb(R){ot(R)}})}function Eh(s,l){nt(s>>>=0,{Ub:!0,name:l=Qe(l>>>0),Cb:0,fromWireType:()=>{},toWireType:()=>{}})}function Ah(s){Cr(s>>>0,!o,1,!n,131072,!1),Rn()}var _r=s=>{if(!G)try{if(s(),!(0<ft))try{u?Ir(k):pr(k)}catch(l){l instanceof ur||l=="unwind"||y(0,l)}}catch(l){l instanceof ur||l=="unwind"||y(0,l)}};function wr(s){s>>>=0,typeof Atomics.jc=="function"&&(Atomics.jc(N(),s>>>2,s).value.then(Ti),s+=128,Atomics.store(N(),s>>>2,1))}var Ti=()=>{var s=kr();s&&(wr(s),_r(As))};function zh(s,l){(s>>>=0)==l>>>0?setTimeout(Ti):u?postMessage({Hb:s,Db:"checkMailbox"}):(s=Tt[s])&&s.postMessage({Db:"checkMailbox"})}var br=[];function Oh(s,l,c,m,w){for(l>>>=0,m/=2,br.length=m,c=w>>>0>>>3,w=0;w<m;w++)br[w]=V[c+2*w]?V[c+2*w+1]:_e()[c+2*w+1>>>0];return(l?Sr[l]:Tm[s])(...br)}var Rh=()=>{ft=0};function Mh(s){s>>>=0,u?postMessage({Db:"cleanupThread",ic:s}):On(Tt[s])}function Bh(s){}var Si=(s,l)=>{var c=fr[s];if(c===void 0)throw s=Ts(s),c=Qe(s),ot(s),new Wt(`${l} has unknown type ${c}`);return c},is=(s,l,c)=>{var m=[];return s=s.toWireType(m,c),m.length&&(de()[l>>>2>>>0]=qe(m)),s};function Nh(s,l,c){return l>>>=0,c>>>=0,s=Me(s>>>0),l=Si(l,"emval::as"),is(l,c,s)}function Dh(s,l){return l>>>=0,s=Me(s>>>0),(l=Si(l,"emval::as")).toWireType(null,s)}var ki=s=>{try{s()}catch(l){ct(l)}},gt=0,Je=null,rs=0,Ci=[],as={},ns={},Ph=0,$r=null,Uh=[];function ss(s){return function(l){if(!G){if(gt===0){var c=!1,m=!1;l((w=0)=>{if(!G&&(rs=w,c=!0,m)){gt=2,ki(()=>Bs(Je)),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.resume(),w=!1;try{var S=function(){var P=N()[Je+8>>>2>>>0];return P=M[ns[P]],--ft,P()}()}catch(P){S=P,w=!0}var I=!1;if(!Je){var R=$r;R&&($r=null,(w?R.reject:R.resolve)(S),I=!0)}if(w&&!I)throw S}}),m=!0,c||(gt=1,Je=function(){var w=Oi(65548),S=w+12;de()[w>>>2>>>0]=S,de()[w+4>>>2>>>0]=S+65536,S=Ci[0];var I=as[S];return I===void 0&&(I=Ph++,as[S]=I,ns[I]=S),S=I,N()[w+8>>>2>>>0]=S,w}(),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.pause(),ki(()=>Rs(Je)))}else gt===2?(gt=0,ki(Ns),ot(Je),Je=null,Uh.forEach(_r)):ct(`invalid state: ${gt}`);return rs}}(l=>{s().then(l)})}function Lh(s){return s>>>=0,ss(async()=>{var l=await Me(s);return qe(l)})}var Ii=[];function Wh(s,l,c,m){return c>>>=0,m>>>=0,(s=Ii[s>>>0])(null,l=Me(l>>>0),c,m)}var qh={},Ei=s=>{var l=qh[s];return l===void 0?Qe(s):l};function Fh(s,l,c,m,w){return c>>>=0,m>>>=0,w>>>=0,(s=Ii[s>>>0])(l=Me(l>>>0),l[c=Ei(c)],m,w)}function jh(s,l){return l>>>=0,(s=Me(s>>>0))==Me(l)}var os=()=>typeof globalThis=="object"?globalThis:Function("return this")();function Vh(s){return(s>>>=0)==0?qe(os()):(s=Ei(s),qe(os()[s]))}var Gh=s=>{var l=Ii.length;return Ii.push(s),l},Hh=(s,l)=>{for(var c=Array(s),m=0;m<s;++m)c[m]=Si(de()[l+4*m>>>2>>>0],`parameter ${m}`);return c};function Kh(s,l,c){var m=(l=Hh(s,l>>>0)).shift();s--;var w=`return function (obj, func, destructorsRef, args) {
`,S=0,I=[];c===0&&I.push("obj");for(var R=["retType"],P=[m],W=0;W<s;++W)I.push(`arg${W}`),R.push(`argType${W}`),P.push(l[W]),w+=`  var arg${W} = argType${W}.readValueFromPointer(args${S?"+"+S:""});
`,S+=l[W].Cb;return w+=`  var rv = ${c===1?"new func":"func.call"}(${I.join(", ")});
`,m.Ub||(R.push("emval_returnValue"),P.push(is),w+=`  return emval_returnValue(retType, destructorsRef, rv);
`),s=new Function(...R,w+`};
`)(...P),c=`methodCaller<(${l.map(Z=>Z.name).join(", ")}) => ${m.name}>`,Gh(Object.defineProperty(s,"name",{value:c}))}function Zh(s){return s=Ei(s>>>0),qe(i[s])}function Yh(s,l){return l>>>=0,s=Me(s>>>0),l=Me(l),qe(s[l])}function Xh(s){9<(s>>>=0)&&(st[s+1]+=1)}function Qh(){return qe([])}function Jh(s){s=Me(s>>>0);for(var l=Array(s.length),c=0;c<s.length;c++)l[c]=s[c];return qe(l)}function em(s){return qe(Ei(s>>>0))}function tm(){return qe({})}function im(s){for(var l=Me(s>>>=0);l.length;){var c=l.pop();l.pop()(c)}mr(s)}function rm(s,l,c){l>>>=0,c>>>=0,s=Me(s>>>0),l=Me(l),c=Me(c),s[l]=c}function am(s,l){return l>>>=0,s=(s=Si(s>>>0,"_emval_take_value")).readValueFromPointer(l),qe(s)}function nm(s,l){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s),l>>>=0,s=new Date(1e3*s),N()[l>>>2>>>0]=s.getUTCSeconds(),N()[l+4>>>2>>>0]=s.getUTCMinutes(),N()[l+8>>>2>>>0]=s.getUTCHours(),N()[l+12>>>2>>>0]=s.getUTCDate(),N()[l+16>>>2>>>0]=s.getUTCMonth(),N()[l+20>>>2>>>0]=s.getUTCFullYear()-1900,N()[l+24>>>2>>>0]=s.getUTCDay(),s=(s.getTime()-Date.UTC(s.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,N()[l+28>>>2>>>0]=s}var us=s=>s%4==0&&(s%100!=0||s%400==0),ls=[0,31,60,91,121,152,182,213,244,274,305,335],ds=[0,31,59,90,120,151,181,212,243,273,304,334];function sm(s,l){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s),l>>>=0,s=new Date(1e3*s),N()[l>>>2>>>0]=s.getSeconds(),N()[l+4>>>2>>>0]=s.getMinutes(),N()[l+8>>>2>>>0]=s.getHours(),N()[l+12>>>2>>>0]=s.getDate(),N()[l+16>>>2>>>0]=s.getMonth(),N()[l+20>>>2>>>0]=s.getFullYear()-1900,N()[l+24>>>2>>>0]=s.getDay();var c=(us(s.getFullYear())?ls:ds)[s.getMonth()]+s.getDate()-1|0;N()[l+28>>>2>>>0]=c,N()[l+36>>>2>>>0]=-60*s.getTimezoneOffset(),c=new Date(s.getFullYear(),6,1).getTimezoneOffset();var m=new Date(s.getFullYear(),0,1).getTimezoneOffset();s=0|(c!=m&&s.getTimezoneOffset()==Math.min(m,c)),N()[l+32>>>2>>>0]=s}function om(s){s>>>=0;var l=new Date(N()[s+20>>>2>>>0]+1900,N()[s+16>>>2>>>0],N()[s+12>>>2>>>0],N()[s+8>>>2>>>0],N()[s+4>>>2>>>0],N()[s>>>2>>>0],0),c=N()[s+32>>>2>>>0],m=l.getTimezoneOffset(),w=new Date(l.getFullYear(),6,1).getTimezoneOffset(),S=new Date(l.getFullYear(),0,1).getTimezoneOffset(),I=Math.min(S,w);return 0>c?N()[s+32>>>2>>>0]=+(w!=S&&I==m):0<c!=(I==m)&&(w=Math.max(S,w),l.setTime(l.getTime()+6e4*((0<c?I:w)-m))),N()[s+24>>>2>>>0]=l.getDay(),c=(us(l.getFullYear())?ls:ds)[l.getMonth()]+l.getDate()-1|0,N()[s+28>>>2>>>0]=c,N()[s>>>2>>>0]=l.getSeconds(),N()[s+4>>>2>>>0]=l.getMinutes(),N()[s+8>>>2>>>0]=l.getHours(),N()[s+12>>>2>>>0]=l.getDate(),N()[s+16>>>2>>>0]=l.getMonth(),N()[s+20>>>2>>>0]=l.getYear(),s=l.getTime(),BigInt(isNaN(s)?-1:s/1e3)}function ps(s,l,c,m,w,S,I){return u?xe(16,1,s,l,c,m,w,S,I):-52}function cs(s,l,c,m,w,S){if(u)return xe(17,1,s,l,c,m,w,S)}var ii={},um=()=>performance.timeOrigin+performance.now();function fs(s,l){if(u)return xe(18,1,s,l);if(ii[s]&&(clearTimeout(ii[s].id),delete ii[s]),!l)return 0;var c=setTimeout(()=>{delete ii[s],_r(()=>Es(s,performance.timeOrigin+performance.now()))},l);return ii[s]={id:c,rc:l},0}function lm(s,l,c,m){s>>>=0,l>>>=0,c>>>=0,m>>>=0;var w=new Date().getFullYear(),S=new Date(w,0,1).getTimezoneOffset();w=new Date(w,6,1).getTimezoneOffset();var I=Math.max(S,w);de()[s>>>2>>>0]=60*I,N()[l>>>2>>>0]=+(S!=w),s=(l=R=>{var P=Math.abs(R);return`UTC${0<=R?"-":"+"}${String(Math.floor(P/60)).padStart(2,"0")}${String(P%60).padStart(2,"0")}`})(S),l=l(w),w<S?(St(s,c,17),St(l,m,17)):(St(s,m,17),St(l,c,17))}var dm=()=>Date.now();function pm(s,l,c){return 0<=s&&3>=s?(s===0?s=Date.now():s=performance.timeOrigin+performance.now(),V[c>>>0>>>3]=BigInt(Math.round(1e6*s)),0):28}var vr=[],hs=(s,l)=>{vr.length=0;for(var c;c=q()[s++>>>0];){var m=c!=105;l+=(m&=c!=112)&&l%8?4:0,vr.push(c==112?de()[l>>>2>>>0]:c==106?V[l>>>3]:c==105?N()[l>>>2>>>0]:_e()[l>>>3>>>0]),l+=m?8:4}return vr};function cm(s,l,c){return s>>>=0,l=hs(l>>>0,c>>>0),Sr[s](...l)}function fm(s,l,c){return s>>>=0,l=hs(l>>>0,c>>>0),Sr[s](...l)}var hm=()=>{};function mm(s,l){return ne(ke(s>>>0,l>>>0))}var gm=()=>{throw ft+=1,"unwind"};function ym(){return 4294901760}var _m=()=>navigator.hardwareConcurrency;function wm(){return ct("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function bm(s){s>>>=0;var l=q().length;if(s<=l||4294901760<s)return!1;for(var c=1;4>=c;c*=2){var m=l*(1+.2/c);m=Math.min(m,s+100663296);e:{m=(Math.min(4294901760,65536*Math.ceil(Math.max(s,m)/65536))-v.buffer.byteLength+65535)/65536|0;try{v.grow(m),ve();var w=1;break e}catch{}w=void 0}if(w)return!0}return!1}var Ai=()=>(ct("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),ri={},ms=s=>{s.forEach(l=>{Ai()})};function $m(){var s=Error().stack.toString().split(`
`);return s[0]=="Error"&&s.shift(),ms(s),ri.Mb=Ai(),ri.dc=s,ri.Mb}function vm(s,l,c){if(s>>>=0,l>>>=0,ri.Mb==s)var m=ri.dc;else(m=Error().stack.toString().split(`
`))[0]=="Error"&&m.shift(),ms(m);for(var w=3;m[w]&&Ai()!=s;)++w;for(s=0;s<c&&m[s+w];++s)N()[l+4*s>>>2>>>0]=Ai();return s}var xr,Tr={},gs=()=>{if(!xr){var s,l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(s in Tr)Tr[s]===void 0?delete l[s]:l[s]=Tr[s];var c=[];for(s in l)c.push(`${s}=${l[s]}`);xr=c}return xr};function ys(s,l){if(u)return xe(19,1,s,l);s>>>=0,l>>>=0;var c,m=0,w=0;for(c of gs()){var S=l+m;de()[s+w>>>2>>>0]=S,m+=St(c,S,1/0)+1,w+=4}return 0}function _s(s,l){if(u)return xe(20,1,s,l);s>>>=0,l>>>=0;var c=gs();for(var m of(de()[s>>>2>>>0]=c.length,s=0,c))s+=yr(m)+1;return de()[l>>>2>>>0]=s,0}function ws(s){return u?xe(21,1,s):52}function bs(s,l,c,m){return u?xe(22,1,s,l,c,m):52}function $s(s,l,c,m){return u?xe(23,1,s,l,c,m):70}var xm=[null,[],[]];function vs(s,l,c,m){if(u)return xe(24,1,s,l,c,m);l>>>=0,c>>>=0,m>>>=0;for(var w=0,S=0;S<c;S++){var I=de()[l>>>2>>>0],R=de()[l+4>>>2>>>0];l+=8;for(var P=0;P<R;P++){var W=s,Z=q()[I+P>>>0],te=xm[W];Z===0||Z===10?((W===1?H:ne)(Un(te)),te.length=0):te.push(Z)}w+=R}return de()[m>>>2>>>0]=w,0}u||function(){for(var s=i.numThreads-1;s--;)Bn();lr.push(()=>{Jt++,function(l){u?l():Promise.all(ht.map(Mn)).then(l)}(()=>kn())})}();for(var xs=Array(256),zi=0;256>zi;++zi)xs[zi]=String.fromCharCode(zi);Jn=xs,st.push(0,1,void 0,1,null,1,!0,1,!1,1),i.count_emval_handles=()=>st.length/2-5-hr.length,u||(v=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ve()),i.wasmBinary&&(x=i.wasmBinary),i.stackSave=()=>Ar(),i.stackRestore=s=>Ri(s),i.stackAlloc=s=>Er(s),i.setValue=function(s,l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":U()[s>>>0]=l;break;case"i16":ee()[s>>>1>>>0]=l;break;case"i32":N()[s>>>2>>>0]=l;break;case"i64":V[s>>>3]=BigInt(l);break;case"float":De()[s>>>2>>>0]=l;break;case"double":_e()[s>>>3>>>0]=l;break;case"*":de()[s>>>2>>>0]=l;break;default:ct(`invalid type for setValue: ${c}`)}},i.getValue=function(s,l="i8"){switch(l.endsWith("*")&&(l="*"),l){case"i1":case"i8":return U()[s>>>0];case"i16":return ee()[s>>>1>>>0];case"i32":return N()[s>>>2>>>0];case"i64":return V[s>>>3];case"float":return De()[s>>>2>>>0];case"double":return _e()[s>>>3>>>0];case"*":return de()[s>>>2>>>0];default:ct(`invalid type for getValue: ${l}`)}},i.UTF8ToString=ke,i.stringToUTF8=St,i.lengthBytesUTF8=yr;var Tm=[dr,An,Nn,Ln,Wn,qn,Fn,jn,Vn,Gn,Hn,Kn,Zn,Yn,Xn,Qn,ps,cs,fs,ys,_s,ws,bs,$s,vs],Sr={893836:(s,l,c,m,w)=>{if(i===void 0||!i.Fb)return 1;if((s=ke(Number(s>>>0))).startsWith("./")&&(s=s.substring(2)),!(s=i.Fb.get(s)))return 2;if(l=Number(l>>>0),c=Number(c>>>0),m=Number(m>>>0),l+c>s.byteLength)return 3;try{let S=s.subarray(l,l+c);switch(w){case 0:q().set(S,m>>>0);break;case 1:i.mc?i.mc(m,S):i.cc(m,S);break;default:return 4}return 0}catch{return 4}},894660:(s,l,c)=>{i.Pb(s,q().subarray(l>>>0,l+c>>>0))},894724:()=>i.oc(),894766:s=>{i.Ob(s)},894803:()=>{i.Wb()},894834:()=>{i.Xb()},894863:()=>{i.ac()},894888:s=>i.Vb(s),894921:s=>i.Zb(s),894953:(s,l,c)=>{i.Lb(Number(s),Number(l),Number(c),!0)},895016:(s,l,c)=>{i.Lb(Number(s),Number(l),Number(c))},895073:()=>typeof wasmOffsetConverter<"u",895130:s=>{i.Ab("Abs",s,void 0)},895181:s=>{i.Ab("Neg",s,void 0)},895232:s=>{i.Ab("Floor",s,void 0)},895285:s=>{i.Ab("Ceil",s,void 0)},895337:s=>{i.Ab("Reciprocal",s,void 0)},895395:s=>{i.Ab("Sqrt",s,void 0)},895447:s=>{i.Ab("Exp",s,void 0)},895498:s=>{i.Ab("Erf",s,void 0)},895549:s=>{i.Ab("Sigmoid",s,void 0)},895604:(s,l,c)=>{i.Ab("HardSigmoid",s,{alpha:l,beta:c})},895683:s=>{i.Ab("Log",s,void 0)},895734:s=>{i.Ab("Sin",s,void 0)},895785:s=>{i.Ab("Cos",s,void 0)},895836:s=>{i.Ab("Tan",s,void 0)},895887:s=>{i.Ab("Asin",s,void 0)},895939:s=>{i.Ab("Acos",s,void 0)},895991:s=>{i.Ab("Atan",s,void 0)},896043:s=>{i.Ab("Sinh",s,void 0)},896095:s=>{i.Ab("Cosh",s,void 0)},896147:s=>{i.Ab("Asinh",s,void 0)},896200:s=>{i.Ab("Acosh",s,void 0)},896253:s=>{i.Ab("Atanh",s,void 0)},896306:s=>{i.Ab("Tanh",s,void 0)},896358:s=>{i.Ab("Not",s,void 0)},896409:(s,l,c)=>{i.Ab("Clip",s,{min:l,max:c})},896478:s=>{i.Ab("Clip",s,void 0)},896530:(s,l)=>{i.Ab("Elu",s,{alpha:l})},896588:s=>{i.Ab("Gelu",s,void 0)},896640:s=>{i.Ab("Relu",s,void 0)},896692:(s,l)=>{i.Ab("LeakyRelu",s,{alpha:l})},896756:(s,l)=>{i.Ab("ThresholdedRelu",s,{alpha:l})},896826:(s,l)=>{i.Ab("Cast",s,{to:l})},896884:s=>{i.Ab("Add",s,void 0)},896935:s=>{i.Ab("Sub",s,void 0)},896986:s=>{i.Ab("Mul",s,void 0)},897037:s=>{i.Ab("Div",s,void 0)},897088:s=>{i.Ab("Pow",s,void 0)},897139:s=>{i.Ab("Equal",s,void 0)},897192:s=>{i.Ab("Greater",s,void 0)},897247:s=>{i.Ab("GreaterOrEqual",s,void 0)},897309:s=>{i.Ab("Less",s,void 0)},897361:s=>{i.Ab("LessOrEqual",s,void 0)},897420:(s,l,c,m,w)=>{i.Ab("ReduceMean",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},897595:(s,l,c,m,w)=>{i.Ab("ReduceMax",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},897769:(s,l,c,m,w)=>{i.Ab("ReduceMin",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},897943:(s,l,c,m,w)=>{i.Ab("ReduceProd",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},898118:(s,l,c,m,w)=>{i.Ab("ReduceSum",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},898292:(s,l,c,m,w)=>{i.Ab("ReduceL1",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},898465:(s,l,c,m,w)=>{i.Ab("ReduceL2",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},898638:(s,l,c,m,w)=>{i.Ab("ReduceLogSum",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},898815:(s,l,c,m,w)=>{i.Ab("ReduceSumSquare",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},898995:(s,l,c,m,w)=>{i.Ab("ReduceLogSumExp",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},899175:s=>{i.Ab("Where",s,void 0)},899228:(s,l,c)=>{i.Ab("Transpose",s,{perm:l?Array.from(N().subarray(Number(l)>>>0,Number(c)>>>0)):[]})},899352:(s,l,c,m)=>{i.Ab("DepthToSpace",s,{blocksize:l,mode:ke(c),format:m?"NHWC":"NCHW"})},899485:(s,l,c,m)=>{i.Ab("DepthToSpace",s,{blocksize:l,mode:ke(c),format:m?"NHWC":"NCHW"})},899618:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce)=>{i.Ab("ConvTranspose",s,{format:P?"NHWC":"NCHW",autoPad:l,dilations:[c],group:m,kernelShape:[w],pads:[S,I],strides:[R],wIsConst:()=>!!U()[W>>>0],outputPadding:Z?Array.from(N().subarray(Number(Z)>>>0,Number(te)>>>0)):[],outputShape:le?Array.from(N().subarray(Number(le)>>>0,Number(he)>>>0)):[],activation:ke(Ce)})},900051:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he)=>{i.Ab("ConvTranspose",s,{format:R?"NHWC":"NCHW",autoPad:l,dilations:Array.from(N().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:m,kernelShape:Array.from(N().subarray(Number(w)>>>0,2+(Number(w)>>>0)>>>0)),pads:Array.from(N().subarray(Number(S)>>>0,4+(Number(S)>>>0)>>>0)),strides:Array.from(N().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!U()[P>>>0],outputPadding:W?Array.from(N().subarray(Number(W)>>>0,Number(Z)>>>0)):[],outputShape:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[],activation:ke(he)})},900712:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce)=>{i.Ab("ConvTranspose",s,{format:P?"NHWC":"NCHW",autoPad:l,dilations:[c],group:m,kernelShape:[w],pads:[S,I],strides:[R],wIsConst:()=>!!U()[W>>>0],outputPadding:Z?Array.from(N().subarray(Number(Z)>>>0,Number(te)>>>0)):[],outputShape:le?Array.from(N().subarray(Number(le)>>>0,Number(he)>>>0)):[],activation:ke(Ce)})},901145:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he)=>{i.Ab("ConvTranspose",s,{format:R?"NHWC":"NCHW",autoPad:l,dilations:Array.from(N().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:m,kernelShape:Array.from(N().subarray(Number(w)>>>0,2+(Number(w)>>>0)>>>0)),pads:Array.from(N().subarray(Number(S)>>>0,4+(Number(S)>>>0)>>>0)),strides:Array.from(N().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!U()[P>>>0],outputPadding:W?Array.from(N().subarray(Number(W)>>>0,Number(Z)>>>0)):[],outputShape:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[],activation:ke(he)})},901806:(s,l)=>{i.Ab("GlobalAveragePool",s,{format:l?"NHWC":"NCHW"})},901897:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he)=>{i.Ab("AveragePool",s,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:w,dilations:S?Array.from(N().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(P)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(Z)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},902376:(s,l)=>{i.Ab("GlobalAveragePool",s,{format:l?"NHWC":"NCHW"})},902467:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he)=>{i.Ab("AveragePool",s,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:w,dilations:S?Array.from(N().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(P)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(Z)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},902946:(s,l)=>{i.Ab("GlobalMaxPool",s,{format:l?"NHWC":"NCHW"})},903033:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he)=>{i.Ab("MaxPool",s,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:w,dilations:S?Array.from(N().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(P)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(Z)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},903508:(s,l)=>{i.Ab("GlobalMaxPool",s,{format:l?"NHWC":"NCHW"})},903595:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he)=>{i.Ab("MaxPool",s,{format:he?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:m,storage_order:w,dilations:S?Array.from(N().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:R?Array.from(N().subarray(Number(R)>>>0,Number(P)>>>0)):[],pads:W?Array.from(N().subarray(Number(W)>>>0,Number(Z)>>>0)):[],strides:te?Array.from(N().subarray(Number(te)>>>0,Number(le)>>>0)):[]})},904070:(s,l,c,m,w)=>{i.Ab("Gemm",s,{alpha:l,beta:c,transA:m,transB:w})},904174:s=>{i.Ab("MatMul",s,void 0)},904228:(s,l,c,m)=>{i.Ab("ArgMax",s,{keepDims:!!l,selectLastIndex:!!c,axis:m})},904336:(s,l,c,m)=>{i.Ab("ArgMin",s,{keepDims:!!l,selectLastIndex:!!c,axis:m})},904444:(s,l)=>{i.Ab("Softmax",s,{axis:l})},904507:(s,l)=>{i.Ab("Concat",s,{axis:l})},904567:(s,l,c,m,w)=>{i.Ab("Split",s,{axis:l,numOutputs:c,splitSizes:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},904723:s=>{i.Ab("Expand",s,void 0)},904777:(s,l)=>{i.Ab("Gather",s,{axis:Number(l)})},904848:(s,l)=>{i.Ab("GatherElements",s,{axis:Number(l)})},904927:(s,l)=>{i.Ab("GatherND",s,{batch_dims:Number(l)})},905006:(s,l,c,m,w,S,I,R,P,W,Z)=>{i.Ab("Resize",s,{antialias:l,axes:c?Array.from(N().subarray(Number(c)>>>0,Number(m)>>>0)):[],coordinateTransformMode:ke(w),cubicCoeffA:S,excludeOutside:I,extrapolationValue:R,keepAspectRatioPolicy:ke(P),mode:ke(W),nearestMode:ke(Z)})},905368:(s,l,c,m,w,S,I)=>{i.Ab("Slice",s,{starts:l?Array.from(N().subarray(Number(l)>>>0,Number(c)>>>0)):[],ends:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[],axes:S?Array.from(N().subarray(Number(S)>>>0,Number(I)>>>0)):[]})},905632:s=>{i.Ab("Tile",s,void 0)},905684:(s,l,c)=>{i.Ab("InstanceNormalization",s,{epsilon:l,format:c?"NHWC":"NCHW"})},905798:(s,l,c)=>{i.Ab("InstanceNormalization",s,{epsilon:l,format:c?"NHWC":"NCHW"})},905912:s=>{i.Ab("Range",s,void 0)},905965:(s,l)=>{i.Ab("Einsum",s,{equation:ke(l)})},906046:(s,l,c,m,w)=>{i.Ab("Pad",s,{mode:l,value:c,pads:m?Array.from(N().subarray(Number(m)>>>0,Number(w)>>>0)):[]})},906189:(s,l,c,m,w,S)=>{i.Ab("BatchNormalization",s,{epsilon:l,momentum:c,spatial:!!w,trainingMode:!!m,format:S?"NHWC":"NCHW"})},906358:(s,l,c,m,w,S)=>{i.Ab("BatchNormalization",s,{epsilon:l,momentum:c,spatial:!!w,trainingMode:!!m,format:S?"NHWC":"NCHW"})},906527:(s,l,c)=>{i.Ab("CumSum",s,{exclusive:Number(l),reverse:Number(c)})},906624:(s,l,c)=>{i.Ab("DequantizeLinear",s,{axis:l,blockSize:c})},906714:(s,l,c,m,w)=>{i.Ab("GridSample",s,{align_corners:l,mode:ke(c),padding_mode:ke(m),format:w?"NHWC":"NCHW"})},906884:(s,l,c,m,w)=>{i.Ab("GridSample",s,{align_corners:l,mode:ke(c),padding_mode:ke(m),format:w?"NHWC":"NCHW"})},907054:(s,l)=>{i.Ab("ScatterND",s,{reduction:ke(l)})},907139:(s,l,c,m,w,S,I,R,P)=>{i.Ab("Attention",s,{numHeads:l,isUnidirectional:c,maskFilterValue:m,scale:w,doRotary:S,qkvHiddenSizes:I?Array.from(N().subarray(Number(R)>>>0,Number(R)+I>>>0)):[],pastPresentShareBuffer:!!P})},907411:s=>{i.Ab("BiasAdd",s,void 0)},907466:s=>{i.Ab("BiasSplitGelu",s,void 0)},907527:s=>{i.Ab("FastGelu",s,void 0)},907583:(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe)=>{i.Ab("Conv",s,{format:te?"NHWC":"NCHW",auto_pad:l,dilations:c?Array.from(N().subarray(Number(c)>>>0,Number(m)>>>0)):[],group:w,kernel_shape:S?Array.from(N().subarray(Number(S)>>>0,Number(I)>>>0)):[],pads:R?Array.from(N().subarray(Number(R)>>>0,Number(P)>>>0)):[],strides:W?Array.from(N().subarray(Number(W)>>>0,Number(Z)>>>0)):[],w_is_const:()=>!!U()[Number(le)>>>0],activation:ke(he),activation_params:Ce?Array.from(De().subarray(Number(Ce)>>>0,Number(Pe)>>>0)):[]})},908167:s=>{i.Ab("Gelu",s,void 0)},908219:(s,l,c,m,w,S,I,R,P)=>{i.Ab("GroupQueryAttention",s,{numHeads:l,kvNumHeads:c,scale:m,softcap:w,doRotary:S,rotaryInterleaved:I,smoothSoftmax:R,localWindowSize:P})},908436:(s,l,c,m)=>{i.Ab("LayerNormalization",s,{axis:l,epsilon:c,simplified:!!m})},908547:(s,l,c,m)=>{i.Ab("LayerNormalization",s,{axis:l,epsilon:c,simplified:!!m})},908658:(s,l,c,m,w,S)=>{i.Ab("MatMulNBits",s,{k:l,n:c,accuracyLevel:m,bits:w,blockSize:S})},908785:(s,l,c,m,w,S)=>{i.Ab("MultiHeadAttention",s,{numHeads:l,isUnidirectional:c,maskFilterValue:m,scale:w,doRotary:S})},908944:(s,l)=>{i.Ab("QuickGelu",s,{alpha:l})},909008:(s,l,c,m,w)=>{i.Ab("RotaryEmbedding",s,{interleaved:!!l,numHeads:c,rotaryEmbeddingDim:m,scale:w})},909147:(s,l,c)=>{i.Ab("SkipLayerNormalization",s,{epsilon:l,simplified:!!c})},909249:(s,l,c)=>{i.Ab("SkipLayerNormalization",s,{epsilon:l,simplified:!!c})},909351:(s,l,c,m)=>{i.Ab("GatherBlockQuantized",s,{gatherAxis:l,quantizeAxis:c,blockSize:m})},909472:s=>{i.$b(s)},909506:(s,l)=>i.bc(Number(s),Number(l),i.Gb.ec,i.Gb.errors)};function Sm(s,l,c){return ss(async()=>{await i.Yb(Number(s),Number(l),Number(c))})}function km(){return typeof wasmOffsetConverter<"u"}var M=await async function(){function s(m,w){return M=m.exports,M=function(){var S=M,I={};for(let[R,P]of Object.entries(S))I[R]=typeof P=="function"?(...W)=>{Ci.push(R);try{return P(...W)}finally{G||(Ci.pop(),Je&&gt===1&&Ci.length===0&&(gt=0,ft+=1,ki(Ms),typeof Fibers<"u"&&Fibers.sc()))}}:P;return I}(),M=function(){var S=M,I=P=>W=>P(W)>>>0,R=P=>()=>P()>>>0;return(S=Object.assign({},S)).Ea=I(S.Ea),S.gb=R(S.gb),S.ib=I(S.ib),S.tb=I(S.tb),S.ub=R(S.ub),S.__cxa_get_exception_ptr=I(S.__cxa_get_exception_ptr),S}(),zn.push(M.jb),$=w,kn(),M}Jt++;var l=Cn();if(i.instantiateWasm)return new Promise(m=>{i.instantiateWasm(l,(w,S)=>{m(s(w,S))})});if(u)return new Promise(m=>{j=w=>{var S=new WebAssembly.Instance(w,Cn());m(s(S,w))}});Qt??=i.locateFile?i.locateFile?i.locateFile("ort-wasm-simd-threaded.jsep.wasm",b):b+"ort-wasm-simd-threaded.jsep.wasm":new URL("/ai/nadha/assets/ort-wasm-simd-threaded.jsep-BGTZ4Y7F.wasm",import.meta.url).href;try{var c=await async function(m){var w=Qt;if(!x&&typeof WebAssembly.instantiateStreaming=="function"&&!ge(w))try{var S=fetch(w,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(S,m)}catch(I){ne(`wasm streaming compile failed: ${I}`),ne("falling back to ArrayBuffer instantiation")}return async function(I,R){try{var P=await async function(W){if(!x)try{var Z=await h(W);return new Uint8Array(Z)}catch{}if(W==Qt&&x)W=new Uint8Array(x);else{if(!g)throw"both async and sync fetching of the wasm failed";W=g(W)}return W}(I);return await WebAssembly.instantiate(P,R)}catch(W){ne(`failed to asynchronously prepare wasm: ${W}`),ct(W)}}(w,m)}(l);return s(c.instance,c.module)}catch(m){return r(m),Promise.reject(m)}}(),Ts=s=>(Ts=M.Ea)(s),Ss=()=>(Ss=M.Fa)();i._OrtInit=(s,l)=>(i._OrtInit=M.Ga)(s,l),i._OrtGetLastError=(s,l)=>(i._OrtGetLastError=M.Ha)(s,l),i._OrtCreateSessionOptions=(s,l,c,m,w,S,I,R,P,W)=>(i._OrtCreateSessionOptions=M.Ia)(s,l,c,m,w,S,I,R,P,W),i._OrtAppendExecutionProvider=(s,l,c,m,w)=>(i._OrtAppendExecutionProvider=M.Ja)(s,l,c,m,w),i._OrtAddFreeDimensionOverride=(s,l,c)=>(i._OrtAddFreeDimensionOverride=M.Ka)(s,l,c),i._OrtAddSessionConfigEntry=(s,l,c)=>(i._OrtAddSessionConfigEntry=M.La)(s,l,c),i._OrtReleaseSessionOptions=s=>(i._OrtReleaseSessionOptions=M.Ma)(s),i._OrtCreateSession=(s,l,c)=>(i._OrtCreateSession=M.Na)(s,l,c),i._OrtReleaseSession=s=>(i._OrtReleaseSession=M.Oa)(s),i._OrtGetInputOutputCount=(s,l,c)=>(i._OrtGetInputOutputCount=M.Pa)(s,l,c),i._OrtGetInputOutputMetadata=(s,l,c,m)=>(i._OrtGetInputOutputMetadata=M.Qa)(s,l,c,m),i._OrtFree=s=>(i._OrtFree=M.Ra)(s),i._OrtCreateTensor=(s,l,c,m,w,S)=>(i._OrtCreateTensor=M.Sa)(s,l,c,m,w,S),i._OrtGetTensorData=(s,l,c,m,w)=>(i._OrtGetTensorData=M.Ta)(s,l,c,m,w),i._OrtReleaseTensor=s=>(i._OrtReleaseTensor=M.Ua)(s),i._OrtCreateRunOptions=(s,l,c,m)=>(i._OrtCreateRunOptions=M.Va)(s,l,c,m),i._OrtAddRunConfigEntry=(s,l,c)=>(i._OrtAddRunConfigEntry=M.Wa)(s,l,c),i._OrtReleaseRunOptions=s=>(i._OrtReleaseRunOptions=M.Xa)(s),i._OrtCreateBinding=s=>(i._OrtCreateBinding=M.Ya)(s),i._OrtBindInput=(s,l,c)=>(i._OrtBindInput=M.Za)(s,l,c),i._OrtBindOutput=(s,l,c,m)=>(i._OrtBindOutput=M._a)(s,l,c,m),i._OrtClearBoundOutputs=s=>(i._OrtClearBoundOutputs=M.$a)(s),i._OrtReleaseBinding=s=>(i._OrtReleaseBinding=M.ab)(s),i._OrtRunWithBinding=(s,l,c,m,w)=>(i._OrtRunWithBinding=M.bb)(s,l,c,m,w),i._OrtRun=(s,l,c,m,w,S,I,R)=>(i._OrtRun=M.cb)(s,l,c,m,w,S,I,R),i._OrtEndProfiling=s=>(i._OrtEndProfiling=M.db)(s),i._JsepOutput=(s,l,c)=>(i._JsepOutput=M.eb)(s,l,c),i._JsepGetNodeName=s=>(i._JsepGetNodeName=M.fb)(s);var kr=()=>(kr=M.gb)(),ot=i._free=s=>(ot=i._free=M.hb)(s),Oi=i._malloc=s=>(Oi=i._malloc=M.ib)(s),Cr=(s,l,c,m,w,S)=>(Cr=M.kb)(s,l,c,m,w,S),ks=()=>(ks=M.lb)(),Cs=(s,l,c,m,w)=>(Cs=M.mb)(s,l,c,m,w),Is=s=>(Is=M.nb)(s),Ir=s=>(Ir=M.ob)(s),Es=(s,l)=>(Es=M.pb)(s,l),As=()=>(As=M.qb)(),zs=(s,l)=>(zs=M.rb)(s,l),Ri=s=>(Ri=M.sb)(s),Er=s=>(Er=M.tb)(s),Ar=()=>(Ar=M.ub)(),Os=i.dynCall_ii=(s,l)=>(Os=i.dynCall_ii=M.vb)(s,l);i.dynCall_vii=(s,l,c)=>(i.dynCall_vii=M.dynCall_vii)(s,l,c),i.dynCall_iiiii=(s,l,c,m,w)=>(i.dynCall_iiiii=M.dynCall_iiiii)(s,l,c,m,w),i.dynCall_iii=(s,l,c)=>(i.dynCall_iii=M.dynCall_iii)(s,l,c),i.dynCall_iiiiii=(s,l,c,m,w,S)=>(i.dynCall_iiiiii=M.dynCall_iiiiii)(s,l,c,m,w,S),i.dynCall_iiiiiiii=(s,l,c,m,w,S,I,R)=>(i.dynCall_iiiiiiii=M.dynCall_iiiiiiii)(s,l,c,m,w,S,I,R),i.dynCall_iiiiiii=(s,l,c,m,w,S,I)=>(i.dynCall_iiiiiii=M.dynCall_iiiiiii)(s,l,c,m,w,S,I),i.dynCall_vi=(s,l)=>(i.dynCall_vi=M.dynCall_vi)(s,l),i.dynCall_iiii=(s,l,c,m)=>(i.dynCall_iiii=M.dynCall_iiii)(s,l,c,m),i.dynCall_i=s=>(i.dynCall_i=M.dynCall_i)(s),i.dynCall_viiiiiiii=(s,l,c,m,w,S,I,R,P)=>(i.dynCall_viiiiiiii=M.dynCall_viiiiiiii)(s,l,c,m,w,S,I,R,P),i.dynCall_viii=(s,l,c,m)=>(i.dynCall_viii=M.dynCall_viii)(s,l,c,m),i.dynCall_viijj=(s,l,c,m,w)=>(i.dynCall_viijj=M.dynCall_viijj)(s,l,c,m,w),i.dynCall_viiiiii=(s,l,c,m,w,S,I)=>(i.dynCall_viiiiii=M.dynCall_viiiiii)(s,l,c,m,w,S,I),i.dynCall_viiii=(s,l,c,m,w)=>(i.dynCall_viiii=M.dynCall_viiii)(s,l,c,m,w),i.dynCall_viiiii=(s,l,c,m,w,S)=>(i.dynCall_viiiii=M.dynCall_viiiii)(s,l,c,m,w,S),i.dynCall_vfiii=(s,l,c,m,w)=>(i.dynCall_vfiii=M.dynCall_vfiii)(s,l,c,m,w),i.dynCall_viiiiff=(s,l,c,m,w,S,I)=>(i.dynCall_viiiiff=M.dynCall_viiiiff)(s,l,c,m,w,S,I),i.dynCall_viiiiiff=(s,l,c,m,w,S,I,R)=>(i.dynCall_viiiiiff=M.dynCall_viiiiiff)(s,l,c,m,w,S,I,R),i.dynCall_ffff=(s,l,c,m)=>(i.dynCall_ffff=M.dynCall_ffff)(s,l,c,m),i.dynCall_viiff=(s,l,c,m,w)=>(i.dynCall_viiff=M.dynCall_viiff)(s,l,c,m,w),i.dynCall_fffffff=(s,l,c,m,w,S,I)=>(i.dynCall_fffffff=M.dynCall_fffffff)(s,l,c,m,w,S,I),i.dynCall_jjjjjjj=(s,l,c,m,w,S,I)=>(i.dynCall_jjjjjjj=M.dynCall_jjjjjjj)(s,l,c,m,w,S,I),i.dynCall_jjjjjj=(s,l,c,m,w,S)=>(i.dynCall_jjjjjj=M.dynCall_jjjjjj)(s,l,c,m,w,S),i.dynCall_iijjii=(s,l,c,m,w,S)=>(i.dynCall_iijjii=M.dynCall_iijjii)(s,l,c,m,w,S),i.dynCall_viiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he)=>(i.dynCall_viiiiiiiiiiiii=M.dynCall_viiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he),i.dynCall_viiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z)=>(i.dynCall_viiiiiiiiii=M.dynCall_viiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z),i.dynCall_viiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te)=>(i.dynCall_viiiiiiiiiii=M.dynCall_viiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te),i.dynCall_viiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le)=>(i.dynCall_viiiiiiiiiiii=M.dynCall_viiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le),i.dynCall_viiiiiiiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt,ai)=>(i.dynCall_viiiiiiiiiiiiiiiiii=M.dynCall_viiiiiiiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt,ai),i.dynCall_viiiiiiiii=(s,l,c,m,w,S,I,R,P,W)=>(i.dynCall_viiiiiiiii=M.dynCall_viiiiiiiii)(s,l,c,m,w,S,I,R,P,W),i.dynCall_viiiiiiiiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt,ai,zr)=>(i.dynCall_viiiiiiiiiiiiiiiiiii=M.dynCall_viiiiiiiiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt,ai,zr),i.dynCall_viiiiiii=(s,l,c,m,w,S,I,R)=>(i.dynCall_viiiiiii=M.dynCall_viiiiiii)(s,l,c,m,w,S,I,R),i.dynCall_viiiiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe)=>(i.dynCall_viiiiiiiiiiiiiii=M.dynCall_viiiiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe),i.dynCall_jiji=(s,l,c,m)=>(i.dynCall_jiji=M.dynCall_jiji)(s,l,c,m),i.dynCall_v=s=>(i.dynCall_v=M.dynCall_v)(s),i.dynCall_iidiiii=(s,l,c,m,w,S,I)=>(i.dynCall_iidiiii=M.dynCall_iidiiii)(s,l,c,m,w,S,I),i.dynCall_iiiiiiiii=(s,l,c,m,w,S,I,R,P)=>(i.dynCall_iiiiiiiii=M.dynCall_iiiiiiiii)(s,l,c,m,w,S,I,R,P),i.dynCall_iiij=(s,l,c,m)=>(i.dynCall_iiij=M.dynCall_iiij)(s,l,c,m),i.dynCall_iiiiiiiiii=(s,l,c,m,w,S,I,R,P,W)=>(i.dynCall_iiiiiiiiii=M.dynCall_iiiiiiiiii)(s,l,c,m,w,S,I,R,P,W),i.dynCall_iiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le)=>(i.dynCall_iiiiiiiiiiiii=M.dynCall_iiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le),i.dynCall_iiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z)=>(i.dynCall_iiiiiiiiiii=M.dynCall_iiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z),i.dynCall_ji=(s,l)=>(i.dynCall_ji=M.dynCall_ji)(s,l),i.dynCall_iijii=(s,l,c,m,w)=>(i.dynCall_iijii=M.dynCall_iijii)(s,l,c,m,w),i.dynCall_vij=(s,l,c)=>(i.dynCall_vij=M.dynCall_vij)(s,l,c),i.dynCall_viiijii=(s,l,c,m,w,S,I)=>(i.dynCall_viiijii=M.dynCall_viiijii)(s,l,c,m,w,S,I),i.dynCall_viijiiiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt)=>(i.dynCall_viijiiiiiiiiiiiiii=M.dynCall_viijiiiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt),i.dynCall_viiiji=(s,l,c,m,w,S)=>(i.dynCall_viiiji=M.dynCall_viiiji)(s,l,c,m,w,S),i.dynCall_fiii=(s,l,c,m)=>(i.dynCall_fiii=M.dynCall_fiii)(s,l,c,m),i.dynCall_viijii=(s,l,c,m,w,S)=>(i.dynCall_viijii=M.dynCall_viijii)(s,l,c,m,w,S),i.dynCall_viij=(s,l,c,m)=>(i.dynCall_viij=M.dynCall_viij)(s,l,c,m),i.dynCall_jiij=(s,l,c,m)=>(i.dynCall_jiij=M.dynCall_jiij)(s,l,c,m),i.dynCall_fi=(s,l)=>(i.dynCall_fi=M.dynCall_fi)(s,l),i.dynCall_fii=(s,l,c)=>(i.dynCall_fii=M.dynCall_fii)(s,l,c),i.dynCall_jii=(s,l,c)=>(i.dynCall_jii=M.dynCall_jii)(s,l,c),i.dynCall_dii=(s,l,c)=>(i.dynCall_dii=M.dynCall_dii)(s,l,c),i.dynCall_fiiii=(s,l,c,m,w)=>(i.dynCall_fiiii=M.dynCall_fiiii)(s,l,c,m,w),i.dynCall_fif=(s,l,c)=>(i.dynCall_fif=M.dynCall_fif)(s,l,c),i.dynCall_jfi=(s,l,c)=>(i.dynCall_jfi=M.dynCall_jfi)(s,l,c),i.dynCall_viiiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce)=>(i.dynCall_viiiiiiiiiiiiii=M.dynCall_viiiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce),i.dynCall_viiiiiiiiiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt,ai,zr,Cm)=>(i.dynCall_viiiiiiiiiiiiiiiiiiii=M.dynCall_viiiiiiiiiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut,kt,ai,zr,Cm),i.dynCall_viiiiiiiiiiiiiiii=(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut)=>(i.dynCall_viiiiiiiiiiiiiiii=M.dynCall_viiiiiiiiiiiiiiii)(s,l,c,m,w,S,I,R,P,W,Z,te,le,he,Ce,Pe,ut),i.dynCall_iif=(s,l,c)=>(i.dynCall_iif=M.dynCall_iif)(s,l,c),i.dynCall_jiiii=(s,l,c,m,w)=>(i.dynCall_jiiii=M.dynCall_jiiii)(s,l,c,m,w),i.dynCall_jiii=(s,l,c,m)=>(i.dynCall_jiii=M.dynCall_jiii)(s,l,c,m),i.dynCall_viif=(s,l,c,m)=>(i.dynCall_viif=M.dynCall_viif)(s,l,c,m),i.dynCall_viiij=(s,l,c,m,w)=>(i.dynCall_viiij=M.dynCall_viiij)(s,l,c,m,w),i.dynCall_viiiijii=(s,l,c,m,w,S,I,R)=>(i.dynCall_viiiijii=M.dynCall_viiiijii)(s,l,c,m,w,S,I,R),i.dynCall_iiiiij=(s,l,c,m,w,S)=>(i.dynCall_iiiiij=M.dynCall_iiiiij)(s,l,c,m,w,S),i.dynCall_iiiiid=(s,l,c,m,w,S)=>(i.dynCall_iiiiid=M.dynCall_iiiiid)(s,l,c,m,w,S),i.dynCall_iiiiijj=(s,l,c,m,w,S,I)=>(i.dynCall_iiiiijj=M.dynCall_iiiiijj)(s,l,c,m,w,S,I),i.dynCall_iiiiiijj=(s,l,c,m,w,S,I,R)=>(i.dynCall_iiiiiijj=M.dynCall_iiiiiijj)(s,l,c,m,w,S,I,R);var Rs=s=>(Rs=M.wb)(s),Ms=()=>(Ms=M.xb)(),Bs=s=>(Bs=M.yb)(s),Ns=()=>(Ns=M.zb)();return function s(){if(0<Jt)ei=s;else if(u)t(i),xt();else{for(;0<lr.length;)lr.shift()(i);0<Jt?ei=s:(i.calledRun=!0,G||(xt(),t(i)))}}(),i.PTR_SIZE=4,a},Wd=Dr,Ps=globalThis.self?.name?.startsWith("em-pthread"),Ps&&Dr()}),Pr,za,Us,Ue,qd,Bi,Ls,Ws,Ur,qs,Lr,Fd,Wr,jd,Ja=L(()=>{Qa(),Pr=typeof location>"u"?void 0:location.origin,za=import.meta.url>"file:"&&import.meta.url<"file;",Us=()=>{{if(za){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Pr).href}return import.meta.url}},Ue=Us(),qd=()=>{if(Ue&&!Ue.startsWith("blob:"))return Ue.substring(0,Ue.lastIndexOf("/")+1)},Bi=(e,t)=>{try{let r=t??Ue;return(r?new URL(e,r):new URL(e)).origin===Pr}catch{return!1}},Ls=(e,t)=>{let r=t??Ue;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Ws=(e,t)=>`${t??"./"}${e}`,Ur=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},qs=async e=>(await import(e)).default,Lr=(Zm(),$i(Pd)).default,Fd=async()=>{if(!Ue)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Bi(Ue))return[void 0,Lr()];let e=await Ur(Ue);return[e,Lr(e)]},Wr=(Ym(),$i(Ld)).default,jd=async(e,t,r,i)=>{let a=Wr&&!(e||t);if(a)if(Ue)a=Bi(Ue);else if(i&&!r)a=!0;else throw new Error("cannot determine the script source URL.");if(a)return[void 0,Wr];{let n="ort-wasm-simd-threaded.jsep.mjs",o=e??Ls(n,t),u=r&&o&&!Bi(o,t),d=u?await Ur(o):o??Ws(n,t);return[u?d:void 0,await qs(d)]}}}),qr,Ni,si,Fr,Fs,js,Vs,en,be,Ut=L(()=>{Ja(),Ni=!1,si=!1,Fr=!1,Fs=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},js=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Vs=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},en=async e=>{if(Ni)return Promise.resolve();if(si)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Fr)throw new Error("previous call to 'initializeWebAssembly()' failed.");si=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Vs())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!js())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Fs();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let a=e.wasmPaths,n=typeof a=="string"?a:void 0,o=a?.mjs,u=o?.href??o,d=a?.wasm,p=d?.href??d,f=e.wasmBinary,[h,g]=await jd(u,n,r>1,!!f||!!p),y=!1,_=[];if(t>0&&_.push(new Promise(b=>{setTimeout(()=>{y=!0,b()},t)})),_.push(new Promise((b,x)=>{let v={numThreads:r};if(f)v.wasmBinary=f;else if(p||n)v.locateFile=$=>p??n+$;else if(u&&u.indexOf("blob:")!==0)v.locateFile=$=>new URL($,u).href;else if(h){let $=qd();$&&(v.locateFile=k=>$+k)}g(v).then($=>{si=!1,Ni=!0,qr=$,b(),h&&URL.revokeObjectURL(h)},$=>{si=!1,Fr=!0,x($)})})),await Promise.race(_),y)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},be=()=>{if(Ni&&qr)return qr;throw new Error("WebAssembly is not initialized yet.")}}),Ye,Xi,ye,tn=L(()=>{Ut(),Ye=(e,t)=>{let r=be(),i=r.lengthBytesUTF8(e)+1,a=r._malloc(i);return r.stringToUTF8(e,a,i),t.push(a),a},Xi=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([a,n])=>{let o=t?t+a:a;if(typeof n=="object")Xi(n,o+".",r,i);else if(typeof n=="string"||typeof n=="number")i(o,n.toString());else if(typeof n=="boolean")i(o,n?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof n}`)})},ye=e=>{let t=be(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetLastError(a,a+i);let n=Number(t.getValue(a,i===4?"i32":"i64")),o=t.getValue(a+i,"*"),u=o?t.UTF8ToString(o):"";throw new Error(`${e} ERROR_CODE: ${n}, ERROR_MESSAGE: ${u}`)}finally{t.stackRestore(r)}}}),Vd,Xm=L(()=>{Ut(),tn(),Vd=e=>{let t=be(),r=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let n=0;return e?.tag!==void 0&&(n=Ye(e.tag,i)),r=t._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,n),r===0&&ye("Can't create run options."),e?.extra!==void 0&&Xi(e.extra,"",new WeakSet,(o,u)=>{let d=Ye(o,i),p=Ye(u,i);t._OrtAddRunConfigEntry(r,d,p)!==0&&ye(`Can't set a run config entry: ${o} - ${u}.`)}),[r,i]}catch(n){throw r!==0&&t._OrtReleaseRunOptions(r),i.forEach(o=>t._free(o)),n}}}),Gs,Hs,Ks,oi,Zs,Gd,Qm=L(()=>{Ut(),tn(),Gs=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Hs=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Ks=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},oi=(e,t,r,i)=>{let a=Ye(t,i),n=Ye(r,i);be()._OrtAddSessionConfigEntry(e,a,n)!==0&&ye(`Can't set a session config entry: ${t} - ${r}.`)},Zs=async(e,t,r)=>{for(let i of t){let a=typeof i=="string"?i:i.name,n=[];switch(a){case"webnn":if(a="WEBNN",typeof i!="string"){let f=i?.deviceType;f&&oi(e,"deviceType",f,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let f=i;if(f?.preferredLayout){if(f.preferredLayout!=="NCHW"&&f.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${f.preferredLayout}`);oi(e,"preferredLayout",f.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let o=Ye(a,r),u=n.length,d=0,p=0;if(u>0){d=be()._malloc(u*be().PTR_SIZE),r.push(d),p=be()._malloc(u*be().PTR_SIZE),r.push(p);for(let f=0;f<u;f++)be().setValue(d+f*be().PTR_SIZE,n[f][0],"*"),be().setValue(p+f*be().PTR_SIZE,n[f][1],"*")}await be()._OrtAppendExecutionProvider(e,o,d,p,u)!==0&&ye(`Can't append execution provider: ${a}.`)}},Gd=async e=>{let t=be(),r=0,i=[],a=e||{};Ks(a);try{let n=Gs(a.graphOptimizationLevel??"all"),o=Hs(a.executionMode??"sequential"),u=typeof a.logId=="string"?Ye(a.logId,i):0,d=a.logSeverityLevel??2;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log severity level is not valid: ${d}`);let p=a.logVerbosityLevel??0;if(!Number.isInteger(p)||p<0||p>4)throw new Error(`log verbosity level is not valid: ${p}`);let f=typeof a.optimizedModelFilePath=="string"?Ye(a.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(n,!!a.enableCpuMemArena,!!a.enableMemPattern,o,!!a.enableProfiling,0,u,d,p,f),r===0&&ye("Can't create session options."),a.executionProviders&&await Zs(r,a.executionProviders,i),a.enableGraphCapture!==void 0){if(typeof a.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);oi(r,"enableGraphCapture",a.enableGraphCapture.toString(),i)}if(a.freeDimensionOverrides)for(let[h,g]of Object.entries(a.freeDimensionOverrides)){if(typeof h!="string")throw new Error(`free dimension override name must be a string: ${h}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let y=Ye(h,i);t._OrtAddFreeDimensionOverride(r,y,g)!==0&&ye(`Can't set a free dimension override: ${h} - ${g}.`)}return a.extra!==void 0&&Xi(a.extra,"",new WeakSet,(h,g)=>{oi(r,h,g,i)}),[r,i]}catch(n){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&ye("Can't release session options."),i.forEach(o=>t._free(o)),n}}}),Ot,dt,Rt,sr,Qi,rn,an,Oa,ie=L(()=>{Ot=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},dt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Rt=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((a,n)=>a*n,1);return r>0?Math.ceil(i*r):void 0},sr=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Qi=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},rn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",an=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Oa=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),nn,Hd=L(()=>{Qa(),nn=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let a=t.body.getReader(),n;try{n=new ArrayBuffer(i)}catch(u){if(u instanceof RangeError){let d=Math.ceil(i/65536);n=new WebAssembly.Memory({initial:d,maximum:d}).buffer}else throw u}let o=0;for(;;){let{done:u,value:d}=await a.read();if(u)break;let p=d.byteLength;new Uint8Array(n,o,p).set(d),o+=p}return new Uint8Array(n,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Ys,Xs,Qs,Js,sn,eo,ce,pt=L(()=>{ie(),Ys=["V","I","W","E","F"],Xs=(e,t)=>{console.log(`[${Ys[e]},${new Date().toISOString()}]${t}`)},sn=(e,t)=>{Qs=e,Js=t},eo=(e,t)=>{let r=Qi(e),i=Qi(Qs);r>=i&&Xs(r,typeof t=="function"?t():t)},ce=(...e)=>{Js&&eo(...e)}}),to,Zt,O,Ji,Kd,Zd,Yd,oe=L(()=>{to=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Zt=class{static calcShape(e,t,r=!1){let i=e.length,a=t.length;if(i===0)return t;if(a===0)return e;let n=Math.max(e.length,t.length),o=new Array(n);if(r){if(i<2||a<2)return;let u=to.calcMatMulShape([e[i-2],e[i-1]],[t[a-2],t[a-1]]);if(u===void 0)return;[o[n-2],o[n-1]]=u}for(let u=r?3:1;u<=n;u++){let d=i-u<0?1:e[i-u],p=a-u<0?1:t[a-u];if(d!==p&&d>1&&p>1)return;let f=Math.max(d,p);if(d&&p)o[n-u]=Math.max(d,p);else{if(f>1)return;o[n-u]=0}}return o}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let a=1;a<=r;a++)if(e[r-a]!==1&&e[r-a]!==t[i-a])return!1;return!0}},O=class Hi{static size(t){return Hi.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let a=new Array(i),n=i-1;for(;n>=0;){if(t[n]%r===0){a[n]=t[n]/r;break}if(r%t[n]!==0)throw new Error("cannot convert shape");a[n]=1,r/=t[n],n--}for(n--;n>=0;n--)a[n]=t[n];return a}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Hi.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Hi.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let a=1;for(let n=r;n<i;n++){if(t[n]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");a*=Number(t[n])}return a}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let a=r-3;a>=0;--a)i[a]=i[a+1]*t[a+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((a,n)=>a+r[n]+r[n+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,a)=>i===r[a])}},Ji=class yi{static adjustPoolAttributes(t,r,i,a,n,o){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let u=0;u<r.length-2;u++)u>=i.length?i.push(r[u+2]):i[u]=r[u+2];for(let u=0;u<i.length;u++)if(u<a.length){if(a[u]<0)throw new Error("strides should be greater than or equal to 1")}else a.push(1);for(let u=0;u<i.length;u++)if(u<n.length){if(n[u]<0)throw new Error("dilations should be greater than or equal to 1")}else n.push(1);for(let u=0;u<i.length*2;u++)if(u<o.length){if(o[u]<0)throw new Error("pad should be greater than or equal to 1")}else o.push(0);for(let u=0;u<i.length;u++){if(i[u]<=0)throw new Error("kernel shapes need to be greater than 0");if(o[u]>=i[u]||o[u+i.length]>=i[u])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,a,n,o,u){if(u){if(n.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(a.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)yi.adjustPadAndReturnShape(t[d+(o?1:2)],r[d],i[d],a[d],n,d,d+t.length-2,u)}}static computePoolOutputShape(t,r,i,a,n,o,u){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return yi.computeShapeHelper(t,r,d,i,a,n,o,u),d}static computeConvOutputShape(t,r,i,a,n,o,u){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let d=[t[0],r[0]];return yi.computeShapeHelper(!1,t,d,i,a,n,o,u),d}static computeShapeHelper(t,r,i,a,n,o,u,d){if(t)for(let p=0;p<r.length-2;p++)i.push(1);else for(let p=0;p<r.length-2;p++)i.push(yi.adjustPadAndReturnShape(r[p+2],a[p],n[p],o[p],u,p,p+r.length-2,d))}static adjustPadAndReturnShape(t,r,i,a,n,o,u,d){let p=i*(a-1)+1;if(d&&d!=="NOTSET")switch(d){case"VALID":return n[o]=0,n[u]=0,Math.floor((t-p)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+a-t;return n[o]=Math.floor(d==="SAME_LOWER"?(f+1)/2:f/2),n[u]=f-n[o],Math.floor((t+f-a)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+n[o]+n[u]-p)/r+1)}},Kd=class{static getShapeOfGemmResult(e,t,r,i,a){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let n,o,u;t?(n=e[1],o=e[0]):(n=e[0],o=e[1]);let d=-1;if(i?(u=r[0],d=1):(u=r[1],d=0),r[d]!==o)throw new Error("dimension mismatch");if(n<=0||u<=0||o<=0)throw new Error("invalid shape specified");if(a&&!Zt.isValidBroadcast(a,[n,u]))throw new Error("gemm: invalid bias shape for broadcast");return[n,u,o]}},Zd=-34028234663852886e22,Yd=34028234663852886e22}),on,Xd=L(()=>{ie(),on=(e,t)=>new(sr(t))(e)}),jr,Ra,Vr,io,Gr,ro,Hr,Kr,Zr,ao,Qd,Jm=L(()=>{ie(),pt(),jr=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Ra=(e,t)=>{if(t==="int32")return e;let r=jr.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let a=e.byteLength/i,n=new(sr(t))(e.buffer,e.byteOffset,a);switch(t){case"int64":case"uint64":{let o=new Int32Array(a);for(let u=0;u<a;u++){let d=n[u];if(d>2147483647n||d<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");o[u]=Number(d)}return new Uint8Array(o.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&n.some(u=>u>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let o=Int32Array.from(n,Number);return new Uint8Array(o.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Vr=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let a=BigInt64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"uint64":{if(i.some(n=>n<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let a=BigUint64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"int8":{if(i.some(n=>n<-128||n>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let a=Int8Array.from(i,Number);return new Uint8Array(a.buffer)}case"uint8":{if(i.some(a=>a<0||a>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(n=>n<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let a=Uint32Array.from(i,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},io=1,Gr=()=>io++,ro=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Hr=(e,t)=>{let r=jr.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,a)=>i*a)*r/8):0},Kr=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:a,shape:n,fallbackDataType:o}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=a,this.tensorShape=n,this.fallbackDataType=o}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Hr(this.dataType,this.tensorShape)}destroy(){ce("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Vr(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,a)=>i===r[a])}setIsDataConverted(e){this.isDataConverted=e}},Zr=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let a=this.tensorManager.getMLContext(e),n;if(!a.opSupportLimits().input.dataTypes.includes(t)){if(n=ro.get(t),!n||!a.opSupportLimits().input.dataTypes.includes(n))throw new Error(`WebNN backend does not support data type: ${t}`);ce("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${n}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(a,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Hr(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,n),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Ra(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ce("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Vr(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},ao=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=Gr();return this.tensorTrackersById.set(e,new Zr(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,a){ce("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${a}}`);let n=this.tensorTrackersById.get(t);if(!n)throw new Error("Tensor not found.");return n.ensureTensor(e,r,i,a)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){ce("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let a=this.getMLContext(e),n=Gr(),o=new Kr({sessionId:e,context:a,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(n,new Zr(this,o)),this.externalTensors.add(o),n}async getCachedTensor(e,t,r,i,a,n,o){let u=this.getMLContext(e);for(let[p,f]of this.freeTensors.entries())if(f.canReuseTensor(u,t,r)){ce("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:""} shape: ${r}`);let h=this.freeTensors.splice(p,1)[0];return h.sessionId=e,h}ce("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:""} shape: ${r}}`);let d=await u.createTensor({dataType:o??t,shape:r,dimensions:r,usage:i,writable:a,readable:n});return new Kr({sessionId:e,context:u,tensor:d,dataType:t,shape:r,fallbackDataType:o})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Qd=(...e)=>new ao(...e)}),ui,no,Jd,eg=L(()=>{ie(),Ut(),Xd(),Jm(),pt(),ui=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),no=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((a,n)=>a===i[n]&&e[a]===t[a])},Jd=class{constructor(e){this.tensorManager=Qd(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,sn(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ce("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ce("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)ce("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>no(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(a=>a.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ce("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,a){let n=ui.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,n,i,a)}async createTemporaryTensor(e,t,r){ce("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=ui.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let a=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,a,i,r,!1);let n=this.temporarySessionTensorIds.get(e);return n?n.push(a):this.temporarySessionTensorIds.set(e,[a]),a}uploadTensor(e,t){if(!be().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ce("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return on(r,t)}}registerMLTensor(e,t,r,i){let a=ui.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);let n=this.tensorManager.registerTensor(e,t,a,i);return ce("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${a}, dimensions: ${i}} -> {tensorId: ${n}}`),n}registerMLConstant(e,t,r,i,a,n,o=!1){if(!n)throw new Error("External mounted files are not available.");let u=e;e.startsWith("./")&&(u=e.substring(2));let d=n.get(u);if(!d)throw new Error(`File with name ${u} not found in preloaded files.`);if(t+r>d.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let p=d.slice(t,t+r).buffer,f;switch(a.dataType){case"float32":f=new Float32Array(p);break;case"float16":f=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(p):new Uint16Array(p);break;case"int32":f=new Int32Array(p);break;case"uint32":f=new Uint32Array(p);break;case"int64":if(o){let h=Ra(new Uint8Array(p),"int64");f=new Int32Array(h.buffer),a.dataType="int32"}else f=new BigInt64Array(p);break;case"uint64":f=new BigUint64Array(p);break;case"int8":f=new Int8Array(p);break;case"int4":case"uint4":case"uint8":f=new Uint8Array(p);break;default:throw new Error(`Unsupported data type: ${a.dataType} in creating WebNN Constant from external data.`)}return ce("verbose",()=>`[WebNN] registerMLConstant {dataType: ${a.dataType}, shape: ${a.shape}}} ${o?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),i.constant(a,f)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=this.mlContextBySessionId.get(e),a=ui.get(Ot(t));return typeof a>"u"?!1:r?!!i?.opSupportLimits().input.dataTypes.includes(a):!!i?.opSupportLimits().output.dataTypes.includes(a)}flush(){}}}),un=L(()=>{}),Yr,Di,Pi,so,oo,Xr,Ma,uo,ep,tg=L(()=>{pt(),un(),Yr=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Di=[],Pi=e=>Math.ceil(Number(e)/16)*16,so=e=>{for(let t=0;t<Di.length;t++){let r=Di[t];if(e<=r)return r}return Math.ceil(e/16)*16},oo=1,Xr=()=>oo++,Ma=async(e,t,r,i)=>{let a=Pi(r),n=e.device.createBuffer({size:a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=e.getCommandEncoder();e.endComputePass(),o.copyBufferToBuffer(t,0,n,0,a),e.flush(),await n.mapAsync(GPUMapMode.READ);let u=n.getMappedRange();if(i){let d=i();return d.set(new Uint8Array(u,0,r)),d}else return new Uint8Array(u.slice(0,r))}finally{n.destroy()}},uo=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Yr)Di.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,a=t.byteLength,n=Pi(a),o=this.storageCache.get(e);if(!o)throw new Error("gpu data for uploading does not exist");if(Number(o.originalSize)!==a)throw new Error(`inconsistent data size. gpu data size=${o.originalSize}, data size=${a}`);let u=this.backend.device.createBuffer({mappedAtCreation:!0,size:n,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),d=u.getMappedRange();new Uint8Array(d).set(new Uint8Array(r,i,a)),u.unmap();let p=this.backend.device.createCommandEncoder();p.copyBufferToBuffer(u,0,o.gpuData.buffer,0,n),this.backend.device.queue.submit([p.finish()]),u.destroy(),ce("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let a=Pi(r.originalSize),n=this.backend.getCommandEncoder();this.backend.endComputePass(),n.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,a)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return ce("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=Xr();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),ce("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ce("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=so(e),i,a=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,n=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(a||n){let u=(a?this.freeBuffers:this.freeUniformBuffers).get(r);u?u.length>0?i=u.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let o={id:Xr(),type:0,buffer:i};return this.storageCache.set(o.id,{gpuData:o,originalSize:Number(e)}),ce("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${o.id}`),o}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ce("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Ma(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Yr.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ce("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},ep=(...e)=>new uo(...e)}),lo,me,Se=L(()=>{lo=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},me=e=>new lo(e)}),Yt,Ui,Ee,Re,J,Te,Ba,Ht,$t,Q,li,B,Y,tp,ln,po,ip,ue=L(()=>{ie(),oe(),Yt=64,Ui=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ee=(e,t=1)=>{let r=Ui(e,t);return typeof r=="string"?r:r[0]},Re=(e,t=1)=>{let r=Ui(e,t);return typeof r=="string"?r:r[1]},J=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:O.computeStrides(r)})}),t},Te=e=>e%4===0?4:e%2===0?2:1,Ba=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Ht=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,$t=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Q=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,li=(e,t,r,i,a)=>{let n=typeof r=="number",o=n?r:r.length,u=[...new Array(o).keys()],d=o<2?"u32":o<=4?`vec${o}<u32>`:`array<u32, ${o}>`,p=Ui(t,a),f=typeof p=="string"?p:p[1],h=typeof p=="string"?p:p[0],g={indices:d,value:f,storage:h,tensor:t},y=U=>typeof U=="string"?U:`${U}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=n?"uniforms.":"",x=`${b}${e}_shape`,v=`${b}${e}_strides`,$="";for(let U=0;U<o-1;U++)$+=`
    let dim${U} = current / ${Q(v,U,o)};
    let rest${U} = current % ${Q(v,U,o)};
    indices[${U}] = dim${U};
    current = rest${U};
    `;$+=`indices[${o-1}] = current;`;let k=o<2?"":`
  fn o2i_${e}(offset: u32) -> ${g.indices} {
    var indices: ${g.indices};
    var current = offset;
    ${$}
    return indices;
  }`,T=U=>(_.offsetToIndices=!0,o<2?U:`o2i_${e}(${U})`),C=[];if(o>=2)for(let U=o-1;U>=0;U--)C.push(`${Q(v,U,o)} * (indices[${U}])`);let A=o<2?"":`
  fn i2o_${e}(indices: ${g.indices}) -> u32 {
    return ${C.join("+")};
  }`,E=U=>(_.indicesToOffset=!0,o<2?U:`i2o_${e}(${U})`),z=(...U)=>o===0?"0u":`${g.indices}(${U.map(y).join(",")})`,D=(U,q)=>o<2?`${U}`:`${Q(U,q,o)}`,F=(U,q,ee)=>o<2?`${U}=${ee};`:`${Q(U,q,o)}=${ee};`,V={},X=(U,q)=>{_.broadcastedIndicesToOffset=!0;let ee=`${q.name}broadcastedIndicesTo${e}Offset`;if(ee in V)return`${ee}(${U})`;let pe=[];for(let N=o-1;N>=0;N--){let de=q.indicesGet("outputIndices",N+q.rank-o);pe.push(`${D(v,N)} * (${de} % ${D(x,N)})`)}return V[ee]=`fn ${ee}(outputIndices: ${q.type.indices}) -> u32 {
             return ${pe.length>0?pe.join("+"):"0u"};
           }`,`${ee}(${U})`},re=(U,q)=>(()=>{if(g.storage===g.value)return`${e}[${U}]=${q};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${U}]=vec2<u32>(u32(${q}), select(0u, 0xFFFFFFFFu, ${q} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${U}]=vec2<u32>(u32(${q}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${U}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${q}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),j=U=>(()=>{if(g.storage===g.value)return`${e}[${U}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${U}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${U}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${U}] & 0xFFu), bool(${e}[${U}] & 0xFF00u), bool(${e}[${U}] & 0xFF0000u), bool(${e}[${U}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),se=o<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${f} {
    return ${j(`i2o_${e}(indices)`)};
  }`,K=o<2?"":(()=>{let U=u.map(ee=>`d${ee}: u32`).join(", "),q=u.map(ee=>`d${ee}`).join(", ");return`
  fn get_${e}(${U}) -> ${f} {
    return get_${e}ByIndices(${z(q)});
  }`})(),H=(...U)=>{if(U.length!==o)throw new Error(`indices length must be ${o}`);let q=U.map(y).join(",");return o===0?j("0u"):o===1?j(q[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}(${q})`)},ne=U=>o<2?j(U):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}ByIndices(${U})`),G=o<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${f}) {
    ${re(`i2o_${e}(indices)`,"value")}
  }`,ge=o<2?"":(()=>{let U=u.map(ee=>`d${ee}: u32`).join(", "),q=u.map(ee=>`d${ee}`).join(", ");return`
  fn set_${e}(${U}, value: ${f}) {
    set_${e}ByIndices(${z(q)}, value);
  }`})();return{impl:()=>{let U=[],q=!1;return _.offsetToIndices&&(U.push(k),q=!0),_.indicesToOffset&&(U.push(A),q=!0),_.broadcastedIndicesToOffset&&(Object.values(V).forEach(ee=>U.push(ee)),q=!0),_.set&&(U.push(ge),q=!0),_.setByIndices&&(U.push(G),q=!0),_.get&&(U.push(K),q=!0),_.getByIndices&&(U.push(se),q=!0),!n&&q&&U.unshift(`const ${x} = ${g.indices}(${r.join(",")});`,`const ${v} = ${g.indices}(${O.computeStrides(r).join(",")});`),U.join(`
`)},type:g,offsetToIndices:T,indicesToOffset:E,broadcastedIndicesToOffset:X,indices:z,indicesGet:D,indicesSet:F,set:(...U)=>{if(U.length!==o+1)throw new Error(`indices length must be ${o}`);let q=U[o];if(typeof q!="string")throw new Error("value must be string");let ee=U.slice(0,o).map(y).join(",");return o===0?re("0u",q):o===1?re(ee[0],q):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}(${ee}, ${q})`)},setByOffset:re,setByIndices:(U,q)=>o<2?re(U,q):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}ByIndices(${U}, ${q});`),get:H,getByOffset:j,getByIndices:ne,usage:i,name:e,strides:v,shape:x,rank:o}},B=(e,t,r,i=1)=>li(e,t,r,"input",i),Y=(e,t,r,i=1)=>li(e,t,r,"output",i),tp=(e,t,r)=>li(e,t,r,"atomicOutput",1),ln=(e,t,r,i=1)=>li(e,t,r,"internal",i),po=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Yt){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let a=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,n=a?`@builtin(global_invocation_id) global_id : vec3<u32>,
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
  fn main(${n}) {
    ${o}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let a=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${a}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},ip=(e,t)=>new po(e,t)}),co,Qr,fo,ho,mo,go,We,rp,ap,vt=L(()=>{ie(),oe(),Se(),ue(),co=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Qr=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),fo=(e,t)=>O.sortBasedOnPerm(e,Qr(e.length,t)),ho=(e,t,r,i)=>{let a=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let n=0;n<t;++n)a+=`a[${e[n]}]=i[${n}];`;return a+="return a;}"},mo=(e,t)=>{let r=[],i=[];for(let a=0;a<e.length;++a)e[a]!==1&&r.push(e[a]),e[t[a]]!==1&&i.push(t[a]);return{newShape:r,newPerm:i}},go=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},We=(e,t)=>{let r=e.dataType,i=e.dims.length,a=Qr(i,t),n=fo(e.dims,a),o=e.dims,u=n,d=i<2||go(a,e.dims),p;if(d)return p=_=>{let b=B("input",r,o,4),x=Y("output",r,u,4);return`
  ${_.registerUniform("output_size","u32").declareVariables(b,x)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=O.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:p};let{newShape:f,newPerm:h}=mo(e.dims,a),g=O.areEqual(h,[2,3,1]),y=O.areEqual(h,[3,1,2]);if(f.length===2||g||y){o=g?[f[0],f[1]*f[2]]:y?[f[0]*f[1],f[2]]:f,u=[o[1],o[0]];let _=16;return p=b=>{let x=B("a",r,o.length),v=Y("output",r,u.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(x,v)}
  var<workgroup> tile : array<array<${v.type.value}, ${_+1}>, ${_}>;
  ${b.mainStart([_,_,1])}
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
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=O.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(u[1]/_),y:Math.ceil(u[0]/_)},programUniforms:[{type:12,data:b},...J(o,u)]}},getShaderSource:p}}return p=_=>{let b=B("a",r,o.length),x=Y("output",r,u.length);return`
  ${_.registerUniform("output_size","u32").declareVariables(b,x)}

  ${ho(a,i,b,x)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let _=O.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...J(o,u)]}},getShaderSource:p}},rp=(e,t)=>{co(e.inputs,t.perm),e.compute(We(e.inputs[0],t.perm))},ap=e=>me({perm:e.perm})}),yo,_o,wo,bo,$o,vo,xo,To,So,ko,Ve,np,sp,op,up,lp,dp,pp,cp,fp,hp,ig=L(()=>{ie(),oe(),ue(),dn(),vt(),yo={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},_o={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},wo={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},bo={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},$o=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},vo=(e,t)=>{let r=[],i=e.length;for(let n=0;n<i;n++)t.indexOf(n)===-1&&r.push(e[n]);let a=t.map(n=>e[n]);return[r,a]},xo=(e,t)=>{let r=e.length+t.length,i=[],a=0;for(let n=0;n<r;n++)t.indexOf(n)===-1?i.push(e[a++]):i.push(1);return i},To=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},So=(e,t)=>{let r=[];if(!To(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},ko=(e,t,r,i,a,n,o)=>{let u=r[0].dims,d=O.size(n),p=O.size(o),f=B("_A",r[0].dataType,u),h=Y("output",a,n),g=64;d===1&&(g=256);let y=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,_=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(f,h)}
        ${y}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${wo[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${yo[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${_o[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${h.setByOffset("outputIndex",`${i==="mean"?`${h.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${h.type.storage}(${bo[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:d},programUniforms:[{type:12,data:p}]})}},Ve=(e,t,r,i)=>{let a=e.inputs.length===1?r:Na(e.inputs,r),n=a.axes;n.length===0&&!a.noopWithEmptyAxes&&(n=e.inputs[0].dims.map((y,_)=>_));let o=O.normalizeAxes(n,e.inputs[0].dims.length),u=o,d=e.inputs[0],p=So(u,e.inputs[0].dims.length);p.length>0&&(d=e.compute(We(e.inputs[0],p),{inputs:[0],outputs:[-1]})[0],u=$o(u.length,d.dims.length));let[f,h]=vo(d.dims,u),g=f;a.keepDims&&(g=xo(f,o)),e.compute(ko(t,a.cacheKey,[d],i,e.inputs[0].dataType,g,h),{inputs:[d]})},np=(e,t)=>{Ve(e,"ReduceMeanShared",t,"mean")},sp=(e,t)=>{Ve(e,"ReduceL1Shared",t,"l1")},op=(e,t)=>{Ve(e,"ReduceL2Shared",t,"l2")},up=(e,t)=>{Ve(e,"ReduceLogSumExpShared",t,"logSumExp")},lp=(e,t)=>{Ve(e,"ReduceMaxShared",t,"max")},dp=(e,t)=>{Ve(e,"ReduceMinShared",t,"min")},pp=(e,t)=>{Ve(e,"ReduceProdShared",t,"prod")},cp=(e,t)=>{Ve(e,"ReduceSumShared",t,"sum")},fp=(e,t)=>{Ve(e,"ReduceSumSquareShared",t,"sumSquare")},hp=(e,t)=>{Ve(e,"ReduceLogSumShared",t,"logSum")}}),Ge,Co,er,Na,He,Io,Eo,Ao,zo,Oo,Ro,Mo,Bo,No,Do,Ke,mp,gp,yp,_p,wp,bp,$p,vp,xp,Tp,dn=L(()=>{ie(),oe(),Se(),ue(),ig(),Ge=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Co=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],er=(e,t,r,i,a,n,o=!1,u=!1)=>{let d=[],p=r[0].dims,f=p.length,h=O.normalizeAxes(a,f),g=!u&&h.length===0;p.forEach((b,x)=>{g||h.indexOf(x)>=0?o&&d.push(1):d.push(b)});let y=d.length,_=O.size(d);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],v=B("_A",r[0].dataType,f),$=Y("output",n,y),k=i(v,$,h),T=k[2];for(let C=0,A=0;C<f;C++)g||h.indexOf(C)>=0?(o&&A++,T=`for(var j${C}: u32 = 0; j${C} < ${p[C]}; j${C}++) {
                  ${k[2].includes("last_index")?`let last_index = j${C};`:""}
                  ${v.indicesSet("input_indices",C,`j${C}`)}
                  ${T}
                }`):(x.push(`${v.indicesSet("input_indices",C,$.indicesGet("output_indices",A))};`),A++);return`

        ${b.registerUniform("output_size","u32").declareVariables(v,$)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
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
        }`},getRunData:()=>({outputs:[{dims:d,dataType:n}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...J(p,d)]})}},Na=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),me({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},He=(e,t,r,i)=>{let a=e.inputs,n=a.length===1?r:Na(a,r);e.compute(er(t,{hint:n.cacheKey,inputDependencies:["rank"]},[a[0]],n.noopWithEmptyAxes&&n.axes.length===0?Co:i,n.axes,a[0].dataType,n.keepDims,n.noopWithEmptyAxes),{inputs:[0]})},Io=(e,t)=>{Ge(e.inputs),He(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Eo=(e,t)=>{Ge(e.inputs),He(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Ao=(e,t)=>{Ge(e.inputs),He(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},zo=(e,t)=>{Ge(e.inputs),He(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Oo=(e,t)=>{Ge(e.inputs),He(e,"ReduceMax",t,(r,i,a)=>{let n=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&n.push(r.indicesSet("input_indices",o,0));return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},Ro=(e,t)=>{Ge(e.inputs),He(e,"ReduceMean",t,(r,i,a)=>{let n=1;for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&(n*=e.inputs[0].dims[o]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${n});`]})},Mo=(e,t)=>{Ge(e.inputs),He(e,"ReduceMin",t,(r,i,a)=>{let n=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&n.push(`input_indices[${o}] = 0;`);return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Bo=(e,t)=>{Ge(e.inputs),He(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},No=(e,t)=>{Ge(e.inputs),He(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Do=(e,t)=>{Ge(e.inputs),He(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Ke=(e,t,r)=>{if(t.length===0)return r;let i=1,a=1;for(let n=0;n<t.length;n++)t.indexOf(n)===-1?i*=e[n]:a*=e[n];return a<32&&i>1024},mp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ro(e,t):np(e,t)},gp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Eo(e,t):sp(e,t)},yp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ao(e,t):op(e,t)},_p=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?zo(e,t):up(e,t)},wp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Oo(e,t):lp(e,t)},bp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Mo(e,t):dp(e,t)},$p=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Bo(e,t):pp(e,t)},vp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?No(e,t):cp(e,t)},xp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Do(e,t):fp(e,t)},Tp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Io(e,t):hp(e,t)}}),Jr,Sp,kp,Da,rg=L(()=>{ie(),Se(),dn(),Jr=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Sp=(e,t)=>{Jr(e.inputs);let r=(i,a,n)=>{let o=[];for(let u=0;u<i.rank;u++)(n.indexOf(u)>=0||n.length===0)&&o.push(`input_indices[${u}] = 0;`);return[`${o.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(er("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},kp=(e,t)=>{Jr(e.inputs);let r=(i,a,n)=>{let o=[];for(let u=0;u<i.rank;u++)(n.indexOf(u)>=0||n.length===0)&&o.push(`input_indices[${u}] = 0;`);return[`${o.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(er("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Da=e=>me(e)}),Po,Li,Uo,Lo,Wo,vi,qo,Cp,pn=L(()=>{ie(),oe(),un(),ue(),Po=(e,t)=>{let r=e[0],i=e[1],a=e[2],n=e[3],o=e[4],u=e[5];if(o&&u)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let d=r.dims[0],p=r.dims[1],f=r.dims[2];if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(a.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let h=a.dims[0]/3,g=h,y=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let k of t.qkvHiddenSizes)if(k%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");h=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],y=t.qkvHiddenSizes[2]}let _=p;if(h!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(a.dims[0]!==h+g+y)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(o){if(g!==y)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(o.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(o.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(o.dims[1]!==d)throw new Error('Input "past" second dimension must be batch_size');if(o.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(o.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=o.dims[3])}let x=_+b,v=-1,$=0;if(n)throw new Error("Mask not supported");if(o)throw new Error("past is not supported");if(u){if(u.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(u.dims[0]!==d||u.dims[1]!==t.numHeads||u.dims[2]!==p||u.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:p,pastSequenceLength:b,kvSequenceLength:_,totalSequenceLength:x,maxSequenceLength:v,inputHiddenSize:f,hiddenSize:h,vHiddenSize:y,headSize:Math.floor(h/t.numHeads),vHeadSize:Math.floor(y/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Li=(e,t,r)=>t&&e?`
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
    `,Uo=(e,t,r,i,a,n,o,u)=>{let d=Te(o?1:n),p=64,f=n/d;f<p&&(p=32);let h=Math.ceil(n/d/p),g=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:f},{type:12,data:h}],y=Ee(e.dataType,d),_=Re(1,d),b=["type"];o&&b.push("type"),u&&b.push("type");let x=v=>{let $=Y("x",e.dataType,e.dims,d),k=[$],T=o?B("seq_lens",o.dataType,o.dims):void 0;T&&k.push(T);let C=u?B("total_sequence_length_input",u.dataType,u.dims):void 0;C&&k.push(C);let A=Re(e.dataType),E=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${p}>;
  var<workgroup> thread_sum: array<f32, ${p}>;
  ${v.registerUniforms(E).declareVariables(...k)}
  ${v.mainStart([p,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Li(T,C,!1)}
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
        x[offset + i] = ${$.type.value}(${A}(1.0) / ${A}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${$.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${o?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${$.type.value}(${A}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${p};${y};${d}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:a,z:t*r},programUniforms:g})}},Lo=(e,t,r,i,a,n,o,u,d)=>{let p=o+n.kvSequenceLength,f=[n.batchSize,n.numHeads,n.sequenceLength,p],h=e>1&&i,g=n.kvNumHeads?n.kvNumHeads:n.numHeads,y=h?[n.batchSize,g,p,n.headSize]:void 0,_=n.nReps?n.nReps:1,b=n.scale===0?1/Math.sqrt(n.headSize):n.scale,x=Te(n.headSize),v=n.headSize/x,$=12,k={x:Math.ceil(p/$),y:Math.ceil(n.sequenceLength/$),z:n.batchSize*n.numHeads},T=[{type:12,data:n.sequenceLength},{type:12,data:v},{type:12,data:p},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:1,data:b},{type:12,data:o},{type:12,data:n.kvSequenceLength},{type:12,data:_}],C=h&&i&&O.size(i.dims)>0,A=["type","type"];C&&A.push("type"),a&&A.push("type"),u&&A.push("type"),d&&A.push("type");let E=[{dims:f,dataType:t.dataType,gpuDataType:0}];h&&E.push({dims:y,dataType:t.dataType,gpuDataType:0});let z=D=>{let F=B("q",t.dataType,t.dims,x),V=B("key",r.dataType,r.dims,x),X=[F,V];if(C){let G=B("past_key",i.dataType,i.dims,x);X.push(G)}a&&X.push(B("attention_bias",a.dataType,a.dims));let re=u?B("seq_lens",u.dataType,u.dims):void 0;re&&X.push(re);let j=d?B("total_sequence_length_input",d.dataType,d.dims):void 0;j&&X.push(j);let se=Y("output",t.dataType,f),K=[se];h&&K.push(Y("present_key",t.dataType,y,x));let H=Re(1,x),ne=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;

  var<workgroup> tileQ: array<${F.type.storage}, ${$*$}>;
  var<workgroup> tileK: array<${F.type.storage}, ${$*$}>;
  ${D.registerUniforms(ne).declareVariables(...X,...K)}
  ${D.mainStart([$,$,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Li(re,j,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${C&&h?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${h?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${H}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${C&&h?`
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
          value += ${H}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${se.type.value} (sum * uniforms.alpha) + ${a?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${a!==void 0};${i!==void 0};${e}`,inputDependencies:A},getRunData:()=>({outputs:E,dispatchGroup:k,programUniforms:T}),getShaderSource:z}},Wo=(e,t,r,i,a,n,o=void 0,u=void 0)=>{let d=n+a.kvSequenceLength,p=a.nReps?a.nReps:1,f=a.vHiddenSize*p,h=e>1&&i,g=a.kvNumHeads?a.kvNumHeads:a.numHeads,y=h?[a.batchSize,g,d,a.headSize]:void 0,_=[a.batchSize,a.sequenceLength,f],b=12,x={x:Math.ceil(a.vHeadSize/b),y:Math.ceil(a.sequenceLength/b),z:a.batchSize*a.numHeads},v=[{type:12,data:a.sequenceLength},{type:12,data:d},{type:12,data:a.vHeadSize},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:12,data:f},{type:12,data:n},{type:12,data:a.kvSequenceLength},{type:12,data:p}],$=h&&i&&O.size(i.dims)>0,k=["type","type"];$&&k.push("type"),o&&k.push("type"),u&&k.push("type");let T=[{dims:_,dataType:t.dataType,gpuDataType:0}];h&&T.push({dims:y,dataType:t.dataType,gpuDataType:0});let C=A=>{let E=B("probs",t.dataType,t.dims),z=B("v",r.dataType,r.dims),D=[E,z];$&&D.push(B("past_value",i.dataType,i.dims));let F=o?B("seq_lens",o.dataType,o.dims):void 0;o&&D.push(F);let V=u?B("total_sequence_length_input",u.dataType,u.dims):void 0;u&&D.push(V);let X=[Y("output",t.dataType,_)];h&&X.push(Y("present_value",t.dataType,y));let re=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${E.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${E.type.value}, ${b*b}>;
  ${A.registerUniforms(re).declareVariables(...D,...X)}
  ${A.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${p===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${p===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Li(F,V,!0)}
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
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:k},getRunData:()=>({outputs:T,dispatchGroup:x,programUniforms:v}),getShaderSource:C}},vi=(e,t,r,i,a,n,o,u,d,p,f=void 0,h=void 0)=>{let g=Math.min(e.outputCount,1+(o?1:0)+(u?1:0)),y=g>1?p.pastSequenceLength:0,_=y+p.kvSequenceLength,b=d&&O.size(d.dims)>0?d:void 0,x=[t,r];g>1&&o&&O.size(o.dims)>0&&x.push(o),b&&x.push(b),f&&x.push(f),h&&x.push(h);let v=e.compute(Lo(g,t,r,o,b,p,y,f,h),{inputs:x,outputs:g>1?[-1,1]:[-1]})[0];e.compute(Uo(v,p.batchSize,p.numHeads,y,p.sequenceLength,_,f,h),{inputs:f&&h?[v,f,h]:[v],outputs:[]});let $=[v,i];g>1&&u&&O.size(u.dims)>0&&$.push(u),f&&$.push(f),h&&$.push(h),e.compute(Wo(g,v,i,u,p,y,f,h),{inputs:$,outputs:g>1?[0,2]:[0]})},qo=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,a=t.inputHiddenSize,n=t.headSize,o=12,u={x:Math.ceil(t.headSize/o),y:Math.ceil(t.sequenceLength/o),z:t.batchSize*t.numHeads},d=[e.inputs[0],e.inputs[1],e.inputs[2]],p=[{type:12,data:i},{type:12,data:a},{type:12,data:n},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=h=>{let g=Y("output_q",d[0].dataType,r),y=Y("output_k",d[0].dataType,r),_=Y("output_v",d[0].dataType,r),b=B("input",d[0].dataType,d[0].dims),x=B("weight",d[1].dataType,d[1].dims),v=B("bias",d[2].dataType,d[2].dims),$=b.type.storage,k=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${o}u;
  var<workgroup> tileInput: array<${$}, ${o*o}>;
  var<workgroup> tileWeightQ: array<${$}, ${o*o}>;
  var<workgroup> tileWeightK: array<${$}, ${o*o}>;
  var<workgroup> tileWeightV: array<${$}, ${o*o}>;
  ${h.registerUniforms(k).declareVariables(b,x,v,g,y,_)}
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
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:u,programUniforms:p}),getShaderSource:f},{inputs:d,outputs:[-1,-1,-1]})},Cp=(e,t)=>{let r=Po(e.inputs,t),[i,a,n]=qo(e,r);return vi(e,i,a,n,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Fo,jo,Vo,Ip,ag=L(()=>{je(),ie(),oe(),Se(),ue(),Fo=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,a,n)=>{let o=a.length;if(o!==i.length)throw new Error(`${n}: num dimensions != ${o}`);a.forEach((u,d)=>{if(u!==i[d])throw new Error(`${n}: dim[${d}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},jo=(e,t)=>{let{epsilon:r,spatial:i,format:a}=t,n=e[0].dims,o=i?Te(n[n.length-1]):1,u=a==="NHWC"&&n.length>1?o:1,d=O.size(n)/o,p=i,f=p?n.length:n,h=B("x",e[0].dataType,e[0].dims,o),g=B("scale",e[1].dataType,e[1].dims,u),y=B("bias",e[2].dataType,e[2].dims,u),_=B("inputMean",e[3].dataType,e[3].dims,u),b=B("inputVar",e[4].dataType,e[4].dims,u),x=Y("y",e[0].dataType,f,o),v=()=>{let k="";if(i)k=`let cOffset = ${n.length===1?"0u":a==="NHWC"?`outputIndices[${n.length-1}] / ${o}`:"outputIndices[1]"};`;else if(a==="NCHW")k=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{k=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${n.length-1}];`;for(let T=1;T<g.rank;T++)k+=`cIndices[${T}] = outputIndices[${T}];`;k+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return k},$=k=>`
  const epsilon = ${r};
  ${k.registerUniform("outputSize","u32").declareVariables(h,g,y,_,b,x)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${o}`)};
    ${v()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${y.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${h.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${o}`,inputDependencies:p?["rank","type","type","type","type"]:void 0},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p?[{type:12,data:d},...J(n)]:[{type:12,data:d}]})}},Vo=e=>me(e),Ip=(e,t)=>{let{inputs:r,outputCount:i}=e,a=Vo({...t,outputCount:i});if($e.webgpu.validateInputContent&&Fo(r,a),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(jo(r,a))}}),Go,Ho,Ep,ng=L(()=>{oe(),ue(),Go=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Ho=e=>{let t=e[0].dims,r=e[0].dims[2],i=O.size(t)/4,a=e[0].dataType,n=B("input",a,t,4),o=B("bias",a,[r],4),u=B("residual",a,t,4),d=Y("output",a,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:p=>`
  const channels = ${r}u / 4;
  ${p.declareVariables(n,o,u,d)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${n.getByOffset("global_idx")}
      + ${o.getByOffset("global_idx % channels")} + ${u.getByOffset("global_idx")};
    ${d.setByOffset("global_idx","value")}
  }`}},Ep=e=>{Go(e.inputs),e.compute(Ho(e.inputs))}}),Ko,fe,Ap,zp,Op,Rp,Mp,Bp,Np,Dp,Pp,Zo,Up,Lp,Wp,qp,_i,Fp,Ki,jp,Vp,Gp,Hp,Kp,Zp,Yp,Xp,Qp,Jp,ec,tc,ic,rc,ac,nc,ea,sc,Pa,Ua,oc,uc,lc,Yo,Xo,dc,cn=L(()=>{ie(),oe(),Se(),ue(),Ko=(e,t,r,i,a,n,o)=>{let u=Math.ceil(t/4),d="";typeof a=="string"?d=`${a}(a)`:d=a("a");let p=B("inputData",r,[u],4),f=Y("outputData",i,[u],4),h=[{name:"vec_size",type:"u32"}];return o&&h.push(...o),`
      ${e.registerUniforms(h).declareVariables(p,f)}

  ${n??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",d)}
  }`},fe=(e,t,r,i,a,n=e.dataType,o,u)=>{let d=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return o&&d.push(...o),{name:t,shaderCache:{hint:a,inputDependencies:["type"]},getShaderSource:p=>Ko(p,O.size(e.dims),e.dataType,n,r,i,u),getRunData:p=>({outputs:[{dims:e.dims,dataType:n}],dispatchGroup:{x:Math.ceil(O.size(p[0].dims)/64/4)},programUniforms:d})}},Ap=e=>{e.compute(fe(e.inputs[0],"Abs","abs"))},zp=e=>{e.compute(fe(e.inputs[0],"Acos","acos"))},Op=e=>{e.compute(fe(e.inputs[0],"Acosh","acosh"))},Rp=e=>{e.compute(fe(e.inputs[0],"Asin","asin"))},Mp=e=>{e.compute(fe(e.inputs[0],"Asinh","asinh"))},Bp=e=>{e.compute(fe(e.inputs[0],"Atan","atan"))},Np=e=>{e.compute(fe(e.inputs[0],"Atanh","atanh"))},Dp=e=>me(e),Pp=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(fe(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Zo=e=>{let t,r,i=e.length>=2&&e[1].data!==0,a=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=a?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=a?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return me({min:t,max:r})},Up=(e,t)=>{let r=t||Zo(e.inputs),i=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Clip",a=>`clamp(${a}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},Lp=e=>{e.compute(fe(e.inputs[0],"Ceil","ceil"))},Wp=e=>{e.compute(fe(e.inputs[0],"Cos","cos"))},qp=e=>{e.compute(fe(e.inputs[0],"Cosh","cosh"))},_i=e=>me(e),Fp=(e,t)=>{let r=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Ki=(e="f32")=>`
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
}`,jp=e=>{let t=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Ki(t)))},Vp=e=>{e.compute(fe(e.inputs[0],"Exp","exp"))},Gp=e=>{e.compute(fe(e.inputs[0],"Floor","floor"))},Hp=e=>{let t=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Ki(t)))},Kp=(e,t)=>{let r=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Zp=e=>{e.compute(fe(e.inputs[0],"Not",t=>`!${t}`))},Yp=e=>{e.compute(fe(e.inputs[0],"Neg",t=>`-${t}`))},Xp=e=>{e.compute(fe(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Qp=e=>{let t=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Jp=e=>{e.compute(fe(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},ec=e=>me(e),tc=(e,t)=>{let r=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},ic=e=>{e.compute(fe(e.inputs[0],"Sin","sin"))},rc=e=>{e.compute(fe(e.inputs[0],"Sinh","sinh"))},ac=e=>{e.compute(fe(e.inputs[0],"Sqrt","sqrt"))},nc=e=>{e.compute(fe(e.inputs[0],"Tan","tan"))},ea=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,sc=e=>{e.compute(fe(e.inputs[0],"Tanh",ea))},Pa=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${ea("v")};
}
`,Ua=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,oc=e=>{let t=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"FastGelu",Ua,Pa(t),void 0,e.inputs[0].dataType))},uc=(e,t)=>{let r=Re(e.inputs[0].dataType);return e.compute(fe(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},lc=e=>{e.compute(fe(e.inputs[0],"Log","log"))},Yo=(e,t)=>`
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
`,Xo=e=>`quick_gelu_impl(${e})`,dc=(e,t)=>{let r=Re(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"QuickGelu",Xo,Yo(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Qo,Jo,pc,sg=L(()=>{oe(),ue(),cn(),Qo=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Jo=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=B("input",e[0].dataType,e[0].dims,4),i=B("bias",e[0].dataType,[e[0].dims[2]],4),a=Y("output",e[0].dataType,t,4),n=O.size(t)/4,o=Ee(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:u=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${u.declareVariables(r,i,a)}

  ${Ki(o)}

  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${a.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},pc=e=>{Qo(e.inputs),e.compute(Jo(e.inputs))}}),eu,tu,Ze,cc,fc,hc,mc,gc,yc,_c,wc,bc,$c,og=L(()=>{ie(),oe(),ue(),eu=(e,t,r,i,a,n,o,u,d,p,f,h)=>{let g,y;typeof u=="string"?g=y=($,k)=>`${u}((${$}),(${k}))`:typeof u=="function"?g=y=u:(g=u.scalar,y=u.vector);let _=Y("outputData",f,i.length,4),b=B("aData",d,t.length,4),x=B("bData",p,r.length,4),v;if(a)if(n){let $=O.size(t)===1,k=O.size(r)===1,T=t.length>0&&t[t.length-1]%4===0,C=r.length>0&&r[r.length-1]%4===0;$||k?v=_.setByOffset("global_idx",y($?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),k?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):v=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",y(o||T?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,o||C?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else v=_.setByOffset("global_idx",y(b.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!n)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let $=(k,T,C="")=>{let A=`aData[indexA${T}][componentA${T}]`,E=`bData[indexB${T}][componentB${T}]`;return`
            let outputIndices${T} = ${_.offsetToIndices(`global_idx * 4u + ${T}u`)};
            let offsetA${T} = ${b.broadcastedIndicesToOffset(`outputIndices${T}`,_)};
            let offsetB${T} = ${x.broadcastedIndicesToOffset(`outputIndices${T}`,_)};
            let indexA${T} = offsetA${T} / 4u;
            let indexB${T} = offsetB${T} / 4u;
            let componentA${T} = offsetA${T} % 4u;
            let componentB${T} = offsetB${T} % 4u;
            ${k}[${T}] = ${C}(${g(A,E)});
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
        ${e.registerUniform("vec_size","u32").declareVariables(b,x,_)}

        ${h??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${v}
      }`},tu=(e,t,r,i,a,n,o=r.dataType)=>{let u=r.dims.map(b=>Number(b)??1),d=i.dims.map(b=>Number(b)??1),p=!O.areEqual(u,d),f=u,h=O.size(u),g=!1,y=!1,_=[p];if(p){let b=Zt.calcShape(u,d,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");f=b.slice(),h=O.size(f);let x=O.size(u)===1,v=O.size(d)===1,$=u.length>0&&u[u.length-1]%4===0,k=d.length>0&&d[d.length-1]%4===0;_.push(x),_.push(v),_.push($),_.push(k);let T=1;for(let C=1;C<f.length;C++){let A=u[u.length-C],E=d[d.length-C];if(A===E)T*=A;else break}T%4===0?(y=!0,g=!0):(x||v||$||k)&&(g=!0)}else g=!0;return _.push(g),{name:e,shaderCache:{hint:t+_.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>eu(b,u,d,f,g,p,y,a,r.dataType,i.dataType,o,n),getRunData:()=>({outputs:[{dims:f,dataType:o}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(f)/4)},...J(u,d,f)]})}},Ze=(e,t,r,i,a,n)=>{e.compute(tu(t,a??"",e.inputs[0],e.inputs[1],r,i,n))},cc=e=>{Ze(e,"Add",(t,r)=>`${t}+${r}`)},fc=e=>{Ze(e,"Div",(t,r)=>`${t}/${r}`)},hc=e=>{Ze(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},mc=e=>{Ze(e,"Mul",(t,r)=>`${t}*${r}`)},gc=e=>{let t=B("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ze(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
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
      `)},yc=e=>{Ze(e,"Sub",(t,r)=>`${t}-${r}`)},_c=e=>{Ze(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},wc=e=>{Ze(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},bc=e=>{Ze(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},$c=e=>{Ze(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),iu,ru,au,nu,vc,xc,ug=L(()=>{ie(),oe(),Se(),ue(),iu=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],a=i.dataType,n=i.dims.length;e.forEach((o,u)=>{if(u!==r){if(o.dataType!==a)throw new Error("input tensors should be one type");if(o.dims.length!==n)throw new Error("input tensors should have the same shape");o.dims.forEach((d,p)=>{if(p!==t&&d!==i.dims[p])throw new Error("non concat dimensions must match")})}})},ru=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,au=(e,t)=>{let r=e.length,i=[];for(let a=0;a<r;++a){let n=t.setByOffset("global_idx",e[a].getByIndices("indices"));r===1?i.push(n):a===0?i.push(`if (inputIndex == ${a}u) { ${n} }`):a===r-1?i.push(`else { ${n} }`):i.push(`else if (inputIndex == ${a}) { ${n} }`)}return i.join(`
`)},nu=(e,t,r,i)=>{let a=O.size(r),n=new Array(e.length),o=new Array(e.length),u=0,d=[],p=[],f=[{type:12,data:a}];for(let b=0;b<e.length;++b)u+=e[b].dims[t],n[b]=u,p.push(e[b].dims.length),o[b]=B(`input${b}`,i,p[b]),d.push("rank"),f.push({type:12,data:n[b]});for(let b=0;b<e.length;++b)f.push(...J(e[b].dims));f.push(...J(r));let h=Y("output",i,r.length),g=h.indicesGet("indices",t),y=Array.from(Array(n.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),_=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)b.registerUniform(`sizeInConcatAxis${x}`,"u32");return b.declareVariables(...o,h)})()}

  ${ru(n.length,y)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${h.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${g});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${n.length}u>(${y});
      ${g} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${au(o,h)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:f}),getShaderSource:_}},vc=(e,t)=>{let r=e.inputs,i=r[0].dims,a=O.normalizeAxis(t.axis,i.length);iu(r,a);let n=i.slice();n[a]=r.reduce((u,d)=>u+(d.dims.length>a?d.dims[a]:0),0);let o=r.filter(u=>O.size(u.dims)>0);e.compute(nu(o,a,n,r[0].dataType),{inputs:o})},xc=e=>me({axis:e.axis})}),Nt,Dt,Pt,fn,Lt=L(()=>{ie(),oe(),Nt=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Dt=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Pt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},fn=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[Zd,Yd];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),ze,Tc,hn=L(()=>{ze=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Tc=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Sc,lg=L(()=>{Sc=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),bi,mn,gn=L(()=>{ie(),oe(),ue(),Lt(),bi=(e,t,r,i,a)=>{let n=i-r;return`
      ${Array.from({length:r}).map((o,u)=>`
      if (${Q(t.shape,u,t.rank)} != 1) {
        ${t.indicesSet(e,u,Q(a,u+n,i))}
      } else {
        ${t.indicesSet(e,u,0)}
      }`).join("")}
`},mn=(e,t,r,i,a=!1,n)=>{let o=e[0].dims,u=e[1].dims,d=o[o.length-2],p=u[u.length-1],f=o[o.length-1],h=Te(p),g=Te(f),y=Te(d),_=O.size(r)/h/y,b=e.length>2,x=i?i.slice(0,-2):r.slice(0,-2),v=[O.size(x),d,p],$=[{type:12,data:_},{type:12,data:d},{type:12,data:p},{type:12,data:f}];Dt(t,$),$.push(...J(x,o,u)),b&&$.push(...J(e[2].dims)),$.push(...J(v));let k=T=>{let C=ln("batch_dims",e[0].dataType,x.length),A=B("a",e[0].dataType,o.length,g),E=B("b",e[1].dataType,u.length,h),z=Y("output",e[0].dataType,v.length,h),D=Ee(z.type.tensor),F=Nt(t,z.type.value,D),V=[A,E],X="";if(b){let se=a?h:1;V.push(B("bias",e[2].dataType,e[2].dims.length,se)),X=`${a?`value += bias[col / ${se}];`:`value += ${z.type.value}(bias[row + i]);`}`}let re=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Pt(t,re);let j=()=>{let se=`var a_data: ${A.type.value};`;for(let K=0;K<g;K++)se+=`
              let b_data${K} = b[(b_offset + (k + ${K}) * uniforms.N + col) / ${h}];`;for(let K=0;K<y;K++){se+=`a_data = a[(a_offset + (row + ${K}) * uniforms.K + k) / ${g}];`;for(let H=0;H<g;H++)se+=`
            values[${K}] = fma(${E.type.value}(a_data${g===1?"":`[${H}]`}), b_data${H}, values[${K}]);
`}return se};return`
  ${T.registerUniforms(re).registerInternalVariables(C).declareVariables(...V,z)}
  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${h})) * ${h};
    var index1 = global_idx / (uniforms.N / ${h});
    let stride1 = uniforms.M / ${y};
    let row = (index1 % stride1) * ${y};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${C.offsetToIndices("batch")};`}

    var a_indices: ${A.type.indices};
    ${bi("a_indices",A,A.rank-2,C.rank,"batch_indices")}
    ${A.indicesSet("a_indices",A.rank-2,0)}
    ${A.indicesSet("a_indices",A.rank-1,0)}
    let a_offset = ${A.indicesToOffset("a_indices")};

    var b_indices: ${E.type.indices};
    ${bi("b_indices",E,E.rank-2,C.rank,"batch_indices")}
    ${E.indicesSet("b_indices",E.rank-2,0)}
    ${E.indicesSet("b_indices",E.rank-1,0)}
    let b_offset = ${E.indicesToOffset("b_indices")};
    var values: array<${z.type.value}, ${y}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${j()}
    }
    for (var i = 0u; i < ${y}u; i++) {
      var value = values[i];
      ${X}
      ${F}
      let cur_indices = ${z.type.indices}(batch, row + i, col);
      let offset = ${z.indicesToOffset("cur_indices")};
      ${z.setByOffset(`offset / ${h}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${h};${g};${y};${a}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:$}),getShaderSource:k}}}),su,ou,La,ta,uu,Wa,lu,tr,yn=L(()=>{ie(),oe(),ue(),Lt(),gn(),hn(),su=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,ou=(e,t)=>e?`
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
        }`,La=(e,t,r="f32",i,a=!1,n=32,o=!1,u=32)=>{let d=t[1]*e[1],p=t[0]*e[0],f=a?d:n,h=a?n:d,g=f/t[0],y=n/t[1];if(!((a&&g===4&&e[1]===4||!a&&(g===3||g===4))&&f%t[0]===0&&n%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${a} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${n} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${r}>, ${f/g}>, ${h}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${p/e[0]}>, ${n}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${g};
const tileInner = ${n};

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

  let num_tiles = ${o?`${Math.ceil(u/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${o?`i32(globalId.z) * ${u}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${y};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${su(a,i)}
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

          ${ou(a,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},ta=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,uu=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Wa=(e,t,r="f32",i,a=!1,n=32,o=!1,u=32,d=!1)=>{let p=e[1]*t[1],f=e[0]*t[0],h=a?p:n,g=a?n:p;if(!(g%t[1]===0&&h%t[0]===0&&n%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${h} must be divisible by workgroupSize[0]${t[0]}, tileInner ${n} must be divisible by workgroupSize[1]${t[1]}`);let y=g/t[1],_=h/t[0],b=n/t[1],x=d?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${p};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${h}; inputCol = inputCol + ${t[0]}) {
          ${ta(a,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${n}; inputRow = inputRow + ${t[1]}) {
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
let tileRowB = i32(localId.y) * ${b};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${ta(a,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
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
      ${uu(a)}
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
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${n}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${o?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${o?`${Math.ceil(u/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${o?`i32(globalId.z) * ${u}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${x}
  }
`},lu=(e,t,r,i,a=!1)=>{let[n,o,u,d]=i,p=Ee(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${ze(e,p)} {
      var value = ${ze(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${o.type.indices};
        ${bi("aIndices",o,o.rank-2,n.rank,"batchIndices")}
        ${o.indicesSet("aIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("aIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${ze(e,p)} {
      var value = ${ze(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${u.type.indices};
        ${bi("bIndices",u,u.rank-2,n.rank,"batchIndices")}
        ${u.indicesSet("bIndices",u.rank-2,"u32(row)")}
        ${u.indicesSet("bIndices",u.rank-1,"u32(colIn)")}
        value = ${u.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${ze(e,p)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${a?"bias[colIn]":`${ze(e,p)}(bias[row])`};`:""}
        ${r}
        ${d.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},tr=(e,t,r,i,a=!1,n)=>{let o=e[0].dims,u=e[1].dims,d=o.slice(0,-2),p=u.slice(0,-2),f=i?i.slice(0,-2):r.slice(0,-2),h=O.size(f),g=o[o.length-2],y=o[o.length-1],_=u[u.length-1],b=y%4===0&&_%4===0,x=g<=8?[4,1,1]:[4,4,1],v=[8,8,1],$=[Math.ceil(_/v[0]/x[0]),Math.ceil(g/v[1]/x[1]),Math.ceil(h/v[2]/x[2])],k=b?4:1,T=[...d,g,y/k],C=T.length,A=[...p,y,_/k],E=A.length,z=[h,g,_/k],D=[{type:6,data:g},{type:6,data:_},{type:6,data:y}];Dt(t,D),D.push(...J(f,T,A));let F=["rank","rank"],V=e.length>2;V&&(D.push(...J(e[2].dims)),F.push("rank")),D.push(...J(z));let X=re=>{let j=f.length,se=ln("batchDims",e[0].dataType,j,1),K=Ee(e[0].dataType),H=B("a",e[0].dataType,C,k),ne=B("b",e[1].dataType,E,k),G=Y("result",e[0].dataType,z.length,k),ge=[H,ne];if(V){let N=a?k:1;ge.push(B("bias",e[2].dataType,e[2].dims.length,N))}let U=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Pt(t,U);let q=Ee(G.type.tensor),ee=Nt(t,G.type.value,q),pe=lu(k,V,ee,[se,H,ne,G],a);return`
  ${re.registerUniforms(U).registerInternalVariables(se).declareVariables(...ge,G)}
  ${pe}
  ${b?La(x,v,K,se):Wa(x,v,K,se)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${a}`,inputDependencies:F},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:$[0],y:$[1],z:$[2]},programUniforms:D}),getShaderSource:X}}}),du,kc,dg=L(()=>{ie(),pt(),ue(),Lt(),hn(),lg(),yn(),du=(e,t,r,i,a=!1,n,o=4,u=4,d=4,p="f32")=>{let f=D=>{switch(D){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${p}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},h=D=>{switch(D){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},g=e?`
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
    `,_=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",v=e?"col":"row",$=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${v} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${v} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${v} % inChannels;
    var resData = ${ze(o,p)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${b}) {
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
    return ${ze(o,p)}(0.0);`:i&&r?`
    let col = colIn * ${o};
    ${$}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${$}
    }
    return ${ze(o,p)}(0.0);`,T=e?i&&r?h(u):`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${h(u)}
    }
    return ${ze(u,p)}(0.0);`:`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${h(u)}
    }
    return ${ze(u,p)}(0.0);`,C=ze(d,p),A=ze(e?o:u,p),E=ze(e?u:o,p),z=Nt(n,C,p);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${A} {
      ${e?k:T}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?T:k}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${C}) {
      let col = colIn * ${d};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${y}
      ${Tc(a)}
      ${z}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},kc=(e,t,r,i,a,n,o,u,d)=>{let p=t.format==="NHWC",f=p?e[0].dims[3]:e[0].dims[1],h=r[0],g=p?r[2]:r[3],y=p?r[1]:r[2],_=p?r[3]:r[1],b=p&&(f%4===0||f%3===0)&&_%4===0,x=p?_:g*y,v=p?g*y:_,$=[8,8,1],k=i<=8?[4,1,1]:[4,4,1],T=[Math.ceil(x/$[0]/k[0]),Math.ceil(v/$[1]/k[1]),Math.ceil(h/$[2]/k[2])];ce("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${T}`);let C=b?p&&f%4!==0?3:4:1,A=$[1]*k[1],E=$[0]*k[0],z=Math.max($[0]*C,$[1]),D=i%A===0,F=a%E===0,V=n%z===0,X=b?[C,4,4]:[1,1,1],re=[{type:6,data:i},{type:6,data:a},{type:6,data:n},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Dt(t,re),re.push(...J(e[0].dims,e[1].dims));let j=["rank","rank"];o&&(re.push(...J(e[2].dims)),j.push("rank")),re.push(...J(r));let se=K=>{let H=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Pt(t,H);let ne=b?4:1,G=Ee(e[0].dataType),ge=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${G}>`:G}) {
        result[flatIndex] = ${b?`vec4<${G}>`:G}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${G}>`:G}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,U=B("x",e[0].dataType,e[0].dims.length,C===3?1:C),q=B("w",e[1].dataType,e[1].dims.length,ne),ee=[U,q],pe=Y("result",e[0].dataType,r.length,ne);if(o){let N=B("bias",e[2].dataType,e[2].dims.length,ne);ee.push(N),ge+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${G}>`:G} {
          return bias[coords.${p?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${Sc("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${K.registerUniforms(H).declareVariables(...ee,pe)}
        ${ge}
        ${du(p,D,F,V,o,t,X[0],X[1],X[2],G)}
        ${b?La(k,$,G,void 0,!p,z):Wa(k,$,G,void 0,!p,z,!1,void 0,u)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${C};${b};${D};${F};${V};${A};${E};${z}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:d?d(r):r,dataType:e[0].dataType}],dispatchGroup:{x:T[0],y:T[1],z:T[2]},programUniforms:re}),getShaderSource:se}}}),pu,ia,di,cu,ra,fu,Cc,Ic,pg=L(()=>{ie(),pt(),oe(),ue(),Lt(),hn(),pu=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},ia=e=>typeof e=="number"?[e,e,e]:e,di=(e,t)=>t<=1?e:e+(e-1)*(t-1),cu=(e,t,r,i=1)=>{let a=di(t,i);return Math.floor((e[0]*(r-1)-r+a)/2)},ra=(e,t,r,i,a)=>{a==null&&(a=cu(e,t[0],i[0]));let n=[0,0,0,r];for(let o=0;o<3;o++)e[o]+2*a>=t[o]&&(n[o]=Math.trunc((e[o]-t[o]+2*a)/i[o]+1));return n},fu=(e,t,r,i,a,n,o,u,d,p)=>{let f,h,g,y;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let _=ra([t,r,i,1],[u,d,p],1,[a,n,o],e);h=_[0],g=_[1],y=_[2]}else if(Array.isArray(e)){if(!e.every((b,x,v)=>b===v[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let _=ra([t,r,i,1],[u,d,p],1,[a,n,o],e[0]);h=_[0],g=_[1],y=_[2]}else if(e==="SAME_UPPER"){h=Math.ceil(t/a),g=Math.ceil(r/n),y=Math.ceil(i/o);let _=(h-1)*a+u-t,b=(g-1)*n+d-r,x=(y-1)*o+p-i,v=Math.floor(_/2),$=_-v,k=Math.floor(b/2),T=b-k,C=Math.floor(x/2),A=x-C;f={top:k,bottom:T,left:C,right:A,front:v,back:$}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:h,outHeight:g,outWidth:y}},Cc=(e,t,r,i,a,n=!1,o="channelsLast")=>{let u,d,p,f,h;if(o==="channelsLast")[u,d,p,f,h]=e;else if(o==="channelsFirst")[u,h,d,p,f]=e;else throw new Error(`Unknown dataFormat ${o}`);let[g,,y,_,b]=t,[x,v,$]=ia(r),[k,T,C]=ia(i),A=di(y,k),E=di(_,T),z=di(b,C),{padInfo:D,outDepth:F,outHeight:V,outWidth:X}=fu(a,d,p,f,x,v,$,A,E,z),re=n?g*h:g,j=[0,0,0,0,0];return o==="channelsFirst"?j=[u,re,F,V,X]:o==="channelsLast"&&(j=[u,F,V,X,re]),{batchSize:u,dataFormat:o,inDepth:d,inHeight:p,inWidth:f,inChannels:h,outDepth:F,outHeight:V,outWidth:X,outChannels:re,padInfo:D,strideDepth:x,strideHeight:v,strideWidth:$,filterDepth:y,filterHeight:_,filterWidth:b,effectiveFilterDepth:A,effectiveFilterHeight:E,effectiveFilterWidth:z,dilationDepth:k,dilationHeight:T,dilationWidth:C,inShape:e,outShape:j,filterShape:t}},Ic=(e,t,r,i,a,n)=>{let o=n==="channelsLast";o?e[0].dims[3]:e[0].dims[1];let u=[64,1,1],d={x:r.map((x,v)=>v)},p=[Math.ceil(pu(d.x.map(x=>r[x]))/u[0]),1,1];ce("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${p}`);let f=1,h=O.size(r),g=[{type:12,data:h},{type:12,data:i},{type:12,data:a},{type:12,data:t.strides},{type:12,data:t.dilations}];Dt(t,g),g.push(...J(e[0].dims,e[1].dims));let y=["rank","rank"],_=e.length===3;_&&(g.push(...J(e[2].dims)),y.push("rank")),g.push(...J(r));let b=x=>{let v=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:a.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Pt(t,v);let $=1,k=Ee(e[0].dataType),T=B("x",e[0].dataType,e[0].dims.length,f),C=B("W",e[1].dataType,e[1].dims.length,$),A=[T,C],E=Y("result",e[0].dataType,r.length,$),z="";if(_){let V=B("bias",e[2].dataType,e[2].dims.length,$);A.push(V),z+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${k} {
          return bias[${o?Q("coords",4,5):Q("coords",1,5)}];
        }`}let D=ze(f,k),F=Nt(t,D,k);return`
            ${z}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
          ${x.registerUniforms(v).declareVariables(...A,E)}
          ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${E.offsetToIndices("global_idx")};
              let batch = ${Q("coords",0,T.rank)};
              let d2 = ${o?Q("coords",T.rank-1,T.rank):Q("coords",1,T.rank)};
              let xFRCCorner = vec3<u32>(${o?Q("coords",1,T.rank):Q("coords",2,T.rank)},
              ${o?Q("coords",2,T.rank):Q("coords",3,T.rank)},
              ${o?Q("coords",3,T.rank):Q("coords",4,T.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${o?Q("uniforms.x_shape",1,T.rank):Q("uniforms.x_shape",2,T.rank)};
              let xShapeZ = ${o?Q("uniforms.x_shape",2,T.rank):Q("uniforms.x_shape",3,T.rank)};
              let xShapeW = ${o?Q("uniforms.x_shape",3,T.rank):Q("uniforms.x_shape",4,T.rank)};
              let xShapeU = ${o?Q("uniforms.x_shape",4,T.rank):Q("uniforms.x_shape",1,T.rank)};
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
              ${F}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${o};${f};${_}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:p[0],y:p[1],z:p[2]},programUniforms:g}),getShaderSource:b}}}),Ec,Ac,cg=L(()=>{ie(),oe(),ue(),Lt(),Ec=(e,t,r,i)=>{let a=e.length>2,n=a?"value += b[output_channel];":"",o=e[0].dims,u=e[1].dims,d=t.format==="NHWC",p=d?r[3]:r[1],f=p/t.group,h=d&&f>=4?Te(p):1,g=O.size(r)/h,y=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];Dt(t,y),y.push(...J(o,[u[0],u[1],u[2],u[3]/h]));let _=a?["rank","rank","rank"]:["rank","rank"];y.push(...J([r[0],r[1],r[2],r[3]/h]));let b=x=>{let v=Y("output",e[0].dataType,r.length,h),$=Ee(v.type.tensor),k=Nt(t,v.type.value,$),T=B("x",e[0].dataType,o.length),C=B("w",e[1].dataType,u.length,h),A=[T,C];a&&A.push(B("b",e[2].dataType,e[2].dims,h));let E=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Pt(t,E);let z=d?`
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
            let wVal = ${C.get("wHeight","wWidth","wInChannel","output_channel")};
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
            let wVal = ${C.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(E).declareVariables(...A,v)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${v.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d?1:2}], outputIndices[${d?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${h} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d?2:1}];

    var value: ${v.type.value} = ${v.type.value}(0);
    ${z}
    ${n}
    ${k}
    ${v.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${h}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:y}),getShaderSource:b}},Ac=(e,t,r,i)=>{let a=e.length>2,n=Te(r[3]),o=Te(r[2]),u=O.size(r)/n/o,d=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/n],p=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/n],f=[r[0],r[1],r[2],r[3]/n],h=[{type:12,data:u},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Dt(t,h),h.push(...J(d,p,f));let g=(o-1)*t.strides[1]+p[1],y=_=>{let b=Y("output",e[0].dataType,f.length,n),x=Ee(b.type.tensor),v=Nt(t,b.type.value,x),$=B("x",e[0].dataType,d.length,n),k=B("w",e[1].dataType,p.length,n),T=[$,k];a&&T.push(B("b",e[2].dataType,e[2].dims,n));let C=a?"value += b[output_channel];":"",A=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Pt(t,A),`
  ${_.registerUniforms(A).declareVariables(...T,b)}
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
    var values: array<${b.type.value}, ${o}>;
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
      ${C}
      ${v}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${n};${o};${g};${p[0]};${p[1]}`,inputDependencies:a?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h}),getShaderSource:y}}}),hu,Wi,mu,qi,qa,aa,gu,yu,Fa,fg=L(()=>{oe(),dg(),pg(),yn(),cg(),Lt(),gn(),vt(),hu=(e,t,r,i,a,n)=>{let o=e[0],u=e.slice(n?1:2,n?3:4),d=u.length,p=t[0],f=t.slice(2).map((g,y)=>g+(g-1)*(r[y]-1)),h=u.map((g,y)=>g+i[y]+i[y+d]).map((g,y)=>Math.floor((g-f[y]+a[y])/a[y]));return h.splice(0,0,o),h.splice(n?3:1,0,p),h},Wi=[2,3,1,0],mu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},qi=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let n=2;n<t[1].dims.length;++n)r[n-2]===0&&(r[n-2]=t[1].dims[n]);let i=e.pads.slice();Ji.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let a=Object.assign({},e);return Object.assign(a,{kernelShape:r,pads:i}),a},qa=e=>{let t=fn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],a=e.dilations,n=e.group,o=e.kernel_shape,u=e.pads,d=e.strides,p=e.w_is_const();return{autoPad:i,format:r,dilations:a,group:n,kernelShape:o,pads:u,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},aa=(e,t,r,i)=>{let a=r.format==="NHWC",n=hu(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,a);if(r.group!==1){let A=[t[0]];if(a){let E=e.kernelCustomData.wT??e.compute(We(t[1],Wi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=E),A.push(E)}else A.push(t[1]);t.length===3&&A.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&a&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Ac(A,r,n,i),{inputs:A}):e.compute(Ec(A,r,n,i),{inputs:A});return}let o=t.length===3,u=t[0].dims[a?1:2],d=t[0].dims[a?2:3],p=t[0].dims[a?3:1],f=t[1].dims[2],h=t[1].dims[3],g=n[a?1:2],y=n[a?2:3],_=n[a?3:1],b=a&&f===u&&h===d&&r.pads[0]===0&&r.pads[1]===0;if(b||f===1&&h===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let A=n[0],E,z,D,F=[];if(a){let re=e.kernelCustomData.wT??e.compute(We(t[1],Wi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=re),b){let j=u*d*p;E=t[0].reshape([1,A,j]),z=re.reshape([1,j,_]),D=[1,A,_]}else E=t[0].reshape([A,u*d,p]),z=re.reshape([1,p,_]),D=[A,g*y,_];F.push(E),F.push(z)}else E=t[0].reshape([A,p,u*d]),z=t[1].reshape([1,_,p]),D=[A,_,g*y],F.push(z),F.push(E);o&&F.push(t[2]);let V=D[2],X=F[0].dims[F[0].dims.length-1];V<8&&X<8?e.compute(mn(F,r,n,D,a,i),{inputs:F}):e.compute(tr(F,r,n,D,a,i),{inputs:F});return}let x=!0,v=e.kernelCustomData.wT??e.compute(We(t[1],Wi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=v);let $=[t[0],v];o&&$.push(t[2]);let k=a?g*y:_,T=a?_:g*y,C=f*h*p;e.compute(kc($,r,n,k,T,C,o,x,i),{inputs:$})},gu=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=[0,t.pads[0],0,t.pads[1]],n=[1].concat(t.strides),o=[1].concat(t.dilations),u=[1].concat(t.kernelShape),d=qi({...t,pads:a,strides:n,dilations:o,kernelShape:u},i);aa(e,i,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},yu=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",a=qi(r,t),n=r.autoPad==="NOTSET"?r.pads:r.autoPad,o=Cc(t[0].dims,t[1].dims,r.strides,r.dilations,n,!1,i);e.compute(Ic(t,a,o.outShape,[o.filterDepth,o.filterHeight,o.filterWidth],[o.padInfo.front,o.padInfo.top,o.padInfo.left],i))},Fa=(e,t)=>{if(mu(e.inputs,t),e.inputs[0].dims.length===3)gu(e,t);else if(e.inputs[0].dims.length===5)yu(e,e.inputs,t);else{let r=qi(t,e.inputs);aa(e,e.inputs,r)}}}),zc,hg=L(()=>{ie(),pt(),oe(),ue(),zc=(e,t,r)=>{let i=e.length>2,a=t.outputShape,n=t.format==="NHWC",o=t.group,u=e[1].dims,d=u[2]/o,p=u[3],f=n?Te(d):1,h=n&&p===1&&d>=4,g=h?Math.floor(d/4)*4:Math.floor(d/f)*f,y=d-g,_=n?Te(p):1,b=n?p===1?f:_:1,x=O.size(a)/_,v=[Math.ceil(x/64),1,1];ce("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${v}`);let $=["rank","rank"],k=[t.strides[0],t.strides[1]],T=[t.kernelShape[n?1:2],t.kernelShape[n?2:3]],C=[t.dilations[0],t.dilations[1]],A=[T[0]+(t.dilations[0]<=1?0:(t.kernelShape[n?1:2]-1)*(t.dilations[0]-1)),T[1]+(t.dilations[1]<=1?0:(t.kernelShape[n?2:3]-1)*(t.dilations[1]-1))],E=[A[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),A[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],z=[{type:12,data:x},{type:12,data:k},{type:12,data:T},{type:12,data:C},{type:12,data:A},{type:6,data:E},{type:12,data:g},{type:12,data:d},{type:12,data:p},...J(e[0].dims,e[1].dims)];i&&(z.push(...J(e[2].dims)),$.push("rank")),z.push(...J(a));let D=F=>{let V=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:k.length},{name:"filter_dims",type:"u32",length:T.length},{name:"dilations",type:"u32",length:T.length},{name:"effective_filter_dims",type:"u32",length:A.length},{name:"pads",type:"i32",length:E.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],X=Ee(e[0].dataType),re=n?1:2,j=n?2:3,se=n?3:1,K=B("W",e[1].dataType,e[1].dims.length,b),H=B("Dy",e[0].dataType,e[0].dims.length,f),ne=[H,K];i&&ne.push(B("bias",e[2].dataType,[a[se]].length,_));let G=Y("result",e[0].dataType,a.length,_),ge=()=>{let ee="";if(h)f===4?ee+=`
        let xValue = ${H.getByOffset("x_offset")};
        let wValue = ${K.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:f===2?ee+=`
          dotProd = dotProd + dot(vec4<${X}>(${H.getByOffset("x_offset")}, ${H.getByOffset("x_offset + 1u")}), vec4<${X}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:f===1&&(ee+=`
          dotProd = dotProd + dot(vec4<${X}>(${H.getByOffset("x_offset")}, ${H.getByOffset("x_offset + 1u")}, ${H.getByOffset("x_offset + 2u")}, ${H.getByOffset("x_offset + 3u")}), vec4<${X}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}, ${K.getByOffset("w_offset + 2u")}, ${K.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(ee+=`
                  let xValue = ${n?H.getByOffset(`${H.indicesToOffset(`${H.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):H.get("batch","inputChannel","idyR","idyC")};
        `,f===1)ee+=`
          let w_offset = ${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${K.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let pe=0;pe<f;pe++)ee+=`
            let wValue${pe} = ${K.getByOffset(`${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${pe}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${pe}] * wValue${pe};`;return ee},U=()=>{if(y===0)return"";if(!h)throw new Error(`packInputAs4 ${h} is not true.`);let ee="";if(f===1){ee+="dotProd = dotProd";for(let pe=0;pe<y;pe++)ee+=`
            + ${H.getByOffset(`x_offset + ${pe}`)} * ${K.getByOffset(`w_offset + ${pe}`)}`;ee+=";"}else if(f===2){if(y!==2)throw new Error(`Invalid inputChannelsRemainder ${y}.`);ee+=`
          let xValue = ${H.getByOffset("x_offset")};
          let wValue = ${K.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return ee},q=`
            let outputIndices = ${G.offsetToIndices(`global_idx * ${_}`)};
            let batch = ${G.indicesGet("outputIndices",0)};
            let d1 = ${G.indicesGet("outputIndices",se)};
            let r = ${G.indicesGet("outputIndices",re)};
            let c = ${G.indicesGet("outputIndices",j)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${G.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${X}(dyRCorner) + ${X}(wR)) / ${X}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${X}(uniforms.Dy_shape[${re}]) || fract(dyR) > 0.0 ||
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
                let dyC = (${X}(dyCCorner) + ${X}(wC)) / ${X}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${X}(uniforms.Dy_shape[${j}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${h?`
                var x_offset = ${H.indicesToOffset(`${H.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f};
                var w_offset = ${K.indicesToOffset(`${K.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${b};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${h?4:f}) {
                  ${ge()}
                  inputChannel = inputChannel + ${h?4:f};
                }
                ${U()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${_}]`:""};
            ${G.setByOffset("global_idx","value")};
          `;return`
    ${F.registerUniforms(V).declareVariables(...ne,G)}
      ${F.mainStart()}
      ${F.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${q}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${b}${_}${h}${y}`,inputDependencies:$},getRunData:()=>({dispatchGroup:{x:v[0],y:v[1],z:v[2]},outputs:[{dims:r?r(a):a,dataType:e[0].dataType}],programUniforms:z}),getShaderSource:D}}}),_u,wu,bu,na,Oc,$u,sa,vu,Rc,mg=L(()=>{hg(),Lt(),vt(),_u=(e,t,r,i,a,n)=>(e-1)*t+r+(i-1)*a+1-n,wu=(e,t,r,i,a)=>{let n=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=n,r[a]=e-n):t==="SAME_LOWER"&&(r[i]=e-n,r[a]=n)},bu=(e,t,r,i,a,n,o,u,d,p)=>{let f=e.length-2,h=p.length===0;d.length<f&&d.push(...Array(f-d.length).fill(0));let g=e[0],y=t[u?3:1]*a;for(let _=0,b=e.length-f-(u?1:0);_<f;++_,++b){let x=e[b],v=h?x*o[_]:p[_],$=_u(x,o[_],n[_],t[b],r[_],v);wu($,i,n,_,_+f),h&&p.push(o[_]*(x-1)+d[_]+(t[b]-1)*r[_]+1-n[_]-n[_+f])}p.splice(0,0,g),p.splice(u?3:1,0,y)},na=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((h,g)=>h*g,1)===0){r.length=0;for(let h=2;h<t[1].dims.length;++h)r.push(t[1].dims[h])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let a=e.pads.slice(),n=e.outputShape.slice(),o=e.outputPadding.slice(),u=t[0].dims,d=e.dilations.slice();if(d.reduce((h,g)=>h+g,0)===0){let h=t[0].dims.length-2;d=new Array(h).fill(1)}let p=e.strides.slice();if(p.reduce((h,g)=>h+g,0)===0){let h=t[0].dims.length-2;p=new Array(h).fill(1)}bu(u,r,d,e.autoPad,e.group,a,p,i,o,n);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:a,outputPadding:o,outputShape:n,dilations:d,strides:p}),f},Oc=e=>{let t=fn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],a=e.dilations,n=e.group,o=e.kernelShape,u=e.pads,d=e.strides,p=e.wIsConst(),f=e.outputPadding,h=e.outputShape;return{autoPad:i,format:r,dilations:a,group:n,kernelShape:o,outputPadding:f,outputShape:h,pads:u,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},$u=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let a=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==a))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.reduce((o,u)=>o+u,0)>0&&t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.reduce((o,u)=>o+u,0)>0&&t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.reduce((o,u)=>o+u,0)>0&&t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.outputPadding.length!==n&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${n}D`);if(t.kernelShape.reduce((o,u)=>o+u,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},sa=(e,t,r,i)=>{let a=e.kernelCustomData.wT??e.compute(We(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=a);let n=[t[0],a];t.length===3&&n.push(t[2]),e.compute(zc(n,r,i),{inputs:n})},vu=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=t.kernelShape;(a.length===0||a[0]===0)&&(a=[e.inputs[1].dims[2]]);let n=t.dilations;(n.length===0||n[0]===0)&&(n=[1]);let o=t.strides;(o.length===0||o[0]===0)&&(o=[1]);let u=t.pads;u.length===0&&(u=[0,0]),u=[0,u[0],0,u[1]],o=[1].concat(o),n=[1].concat(n),a=[1].concat(a);let d=t.outputPadding;d=[0].concat(d);let p=na({...t,pads:u,strides:o,dilations:n,kernelShape:a,outputPadding:d},i);sa(e,i,p,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},Rc=(e,t)=>{if($u(e.inputs,t),e.inputs[0].dims.length===3)vu(e,t);else{let r=na(t,e.inputs);sa(e,e.inputs,r)}}}),xu,Mc,Bc,gg=L(()=>{ie(),oe(),Se(),ue(),xu=(e,t,r,i)=>{let a=O.size(t),n=t.length,o=B("input",e,n),u=Y("output",e,n),d=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),p=O.normalizeAxis(d,n),f=h=>{let g=` i32(${o.indicesGet("inputIndices","uniforms.axis")}) `,y=Q("uniforms.input_shape","uniforms.axis",n),_=i.reverse?g+(i.exclusive?" + 1":""):"0",b=i.reverse?y:g+(i.exclusive?"":" + 1");return`
                ${h.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(o,u)}
                ${h.mainStart()}
                  ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${u.offsetToIndices("global_idx")};
                  var sum = ${u.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${o.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${o.getByIndices("inputIndices")};
                  }
                  ${u.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},{type:12,data:p},...J(t,t)]}),getShaderSource:f}},Mc=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,a=e.inputs[1];e.compute(xu(i,r,a,t),{inputs:[0]})},Bc=e=>{let t=e.exclusive===1,r=e.reverse===1;return me({exclusive:t,reverse:r})}}),Tu,Su,ku,Nc,Dc,yg=L(()=>{ie(),oe(),Se(),ue(),Tu=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Su=(e,t,r,i)=>{let a=[];a.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let n=0;n<t;++n)a.push(r.indicesSet("a",e[n],`i[${n}]`));return a.push("return a;}"),a.join(`
`)},ku=(e,t)=>{let r,i,a,n,o,u,d=t.format==="NHWC",p=t.blocksize,f=t.mode==="DCR";d?([r,i,a,n]=e.dims,o=f?[r,i,a,p,p,n/p**2]:[r,i,a,n/p**2,p,p],u=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,a,n]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],o=f?[r,p,p,n/p**2,i,a]:[r,n/p**2,p,p,i,a],u=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let h=e.reshape(o),g=h.dims.length,y=e.dataType,_=B("a",y,g),b=Y("output",y,g),x=v=>`
  ${v.registerUniform("output_size","u32").declareVariables(_,b)}

  ${Su(u,g,_,b)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:v=>{let $=d?[r,i*p,a*p,n/p**2]:[r,n/p**2,i*p,a*p],k=O.size($),T=h.dims,C=O.sortBasedOnPerm(T,u);return{outputs:[{dims:$,dataType:v[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...J(T,C)]}},getShaderSource:x}},Nc=(e,t)=>{Tu(e.inputs),e.compute(ku(e.inputs[0],t))},Dc=e=>me({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Fi,pi,oa,Cu,Iu,Eu,Au,ua,zu,Pc,Uc,_g=L(()=>{ie(),oe(),Se(),ue(),Fi="[a-zA-Z]|\\.\\.\\.",pi="("+Fi+")+",oa="^"+pi+"$",Cu="("+pi+",)*"+pi,Iu="^"+Cu+"$",Eu=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Au=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Iu)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,n)=>{let o=e[n].dims.slice();if(!a.match(RegExp(oa)))throw new Error("Invalid LHS term");let u=this.processTerm(a,!0,o,n);this.lhs.push(u)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([a,n])=>n.count===1||a==="...").map(([a])=>a).join("");else if(!i.match(RegExp(pi)))throw new Error("Invalid RHS");i.match(RegExp(Fi,"g"))?.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let n=this.symbolToInfo.get(a);if(n===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(n.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let a=r.length,n=!1,o=[],u=0;if(!e.match(RegExp(oa))&&!t&&e!=="")throw new Error("Invalid LHS term");let d=e.match(RegExp(Fi,"g")),p=new Eu(i);return d?.forEach((f,h)=>{if(f==="..."){if(n)throw new Error("Only one ellipsis is allowed per input term");n=!0;let g=a-d.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(o=r.slice(u,u+g),this.hasEllipsis){if(this.ellipsisDims.length!==o.length||this.ellipsisDims.toString()!==o.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=o;else throw new Error("Ellipsis must be specified in the LHS");for(let y=0;y<o.length;y++){let _=String.fromCharCode(48+y);p.addSymbol(_,h+y),this.addSymbol(_,r[u++],i)}}else p.addSymbol(f,h+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[u++],i)}),p}},ua=e=>e+"_max",zu=(e,t,r,i)=>{let a=e.map(p=>p.length).map((p,f)=>B(`input${f}`,t,p)),n=O.size(i),o=Y("output",t,i.length),u=[...r.symbolToInfo.keys()].filter(p=>!r.rhs.symbolToIndices.has(p)),d=p=>{let f=[],h="var prod = 1.0;",g="var sum = 0.0;",y="sum += prod;",_=[],b=[],x=[],v=[],$=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((T,C)=>{if(r.rhs.symbolToIndices.has(C)){let A=r.rhs.symbolToIndices.get(C)?.[0];A!==void 0&&r.lhs.forEach((E,z)=>{if(T.inputIndices.includes(z)){let D=E.symbolToIndices.get(C);if(D===void 0)throw new Error("Invalid symbol error");D.forEach(F=>{f.push(`${a[z].indicesSet(`input${z}Indices`,F,o.indicesGet("outputIndices",A))}`)})}})}else r.lhs.forEach((A,E)=>{if(T.inputIndices.includes(E)){let z=A.symbolToIndices.get(C);if(z===void 0)throw new Error("Invalid symbol error");z.forEach(D=>{_.push(`${a[E].indicesSet(`input${E}Indices`,D,`${C}`)}`)}),v.push(`prod *= ${a[E].getByIndices(`input${E}Indices`)};`)}}),b.push(`for(var ${C}: u32 = 0; ${C} < uniforms.${ua(C)}; ${C}++) {`),x.push("}")});let k=$?[...f,`let sum = ${a.map((T,C)=>T.getByIndices(`input${C}Indices`)).join(" * ")};`]:[...f,g,...b,..._,h,...v,y,...x];return`
            ${p.registerUniforms(u.map(T=>({name:`${ua(T)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...a,o)}

            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${o.offsetToIndices("global_idx")};
            ${a.map((T,C)=>`var input${C}Indices: ${a[C].type.indices};`).join(`
`)}
            ${k.join(`
`)};
            ${o.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let p=u.filter(h=>r.symbolToInfo.has(h)).map(h=>({type:12,data:r.symbolToInfo.get(h)?.dimValue||0}));p.push({type:12,data:n});let f=e.map((h,g)=>[...J(h)]).reduce((h,g)=>h.concat(g),p);return f.push(...J(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:f}},getShaderSource:d}},Pc=(e,t)=>{let r=new Au(e.inputs,t.equation),i=r.outputDims,a=e.inputs.map((n,o)=>n.dims);e.compute(zu(a,e.inputs[0].dataType,r,i))},Uc=e=>{let t=e.equation.replace(/\s+/g,"");return me({equation:t})}}),Ou,la,Ru,Mu,Lc,wg=L(()=>{ie(),oe(),ue(),Ou=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,a=t.length<r.length?0:t.length-r.length;for(;i<r.length&&a<t.length;++i,++a)if(r[i]!==t[a]&&r[i]!==1&&t[a]!==1)throw new Error("Expand requires shape to be broadcastable to input")},la=(e,t)=>{let r=e.length-t.length,i=[];for(let a=0;a<r;++a)i.push(e[a]);for(let a=0;a<t.length;++a)i.push(t[a]===1?e[a+r]:t[a]);return i},Ru=(e,t)=>e.length>t.length?la(e,t):la(t,e),Mu=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=Ru(t,r),a=e[0].dataType,n=a===9||O.size(t)===1,o=a===9||t.length>0&&t[t.length-1]%4===0?4:1,u=n||i.length>0&&i[i.length-1]%4===0?4:1,d=Math.ceil(O.size(i)/u),p=h=>{let g=B("input",a,t.length,o),y=Y("output",a,i.length,u),_;if(a===9){let b=(x,v,$="")=>`
          let outputIndices${v} = ${y.offsetToIndices(`outputOffset + ${v}u`)};
          let offset${v} = ${g.broadcastedIndicesToOffset(`outputIndices${v}`,y)};
          let index${v} = offset${v} / 4u;
          let component${v} = offset${v} % 4u;
          ${x}[${v}] = ${$}(${g.getByOffset(`index${v}`)}[component${v}]);
        `;_=`
        let outputOffset = global_idx * ${u};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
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
    ${_}`},f=[{type:12,data:d},...J(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${o}${u}`,inputDependencies:["rank"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f})}},Lc=e=>{Ou(e.inputs),e.compute(Mu(e.inputs),{inputs:[0]})}}),Bu,Wc,bg=L(()=>{ie(),oe(),ue(),cn(),Bu=e=>{let t=e[0].dataType,r=O.size(e[0].dims),i=O.size(e[1].dims),a=i%4===0,n=o=>{let u=B("x",t,[1],4),d=B("bias",t,[1],4),p=Y("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],h=y=>`
      let bias${y}_offset: u32 = (global_idx * 4 + ${y}) % uniforms.bias_size;
      let bias${y} = ${d.getByOffset(`bias${y}_offset / 4`)}[bias${y}_offset % 4];`,g=a?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${h(0)}${h(1)}${h(2)}${h(3)}
      let bias = ${u.type.value}(bias0, bias1, bias2, bias3);`;return`${o.registerUniforms(f).declareVariables(u,d,p)}

    ${Pa(Re(t))}

    ${o.mainStart(Yt)}
      ${o.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${u.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${p.setByOffset("global_idx",Ua("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${a}`,inputDependencies:["type","type"]},getShaderSource:n,getRunData:o=>({outputs:[{dims:o[0].dims,dataType:o[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/Yt/4)}})}},Wc=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?oc(e):e.compute(Bu(e.inputs))}}),Nu,Du,qc,Fc,$g=L(()=>{ie(),oe(),Se(),ue(),Nu=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Du=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,n=O.normalizeAxis(t.axis,a),o=r.slice(0);o.splice(n,1,...i);let u=r[n],d=e[0].dataType===9?4:1,p=Math.ceil(O.size(o)/d),f=[{type:12,data:p},{type:6,data:u},{type:12,data:n},...J(e[0].dims,e[1].dims,o)],h=g=>{let y=B("data",e[0].dataType,e[0].dims.length,d),_=B("inputIndices",e[1].dataType,e[1].dims.length),b=Y("output",e[0].dataType,o.length,d),x=$=>{let k=i.length,T=`var indicesIndices${$}  = ${_.type.indices}(0);`;for(let C=0;C<k;C++)T+=`${k>1?`indicesIndices${$}[${C}]`:`indicesIndices${$}`} = ${o.length>1?`outputIndices${$}[uniforms.axis + ${C}]`:`outputIndices${$}`};`;T+=`
          var idx${$} = ${_.getByIndices(`indicesIndices${$}`)};
          if (idx${$} < 0) {
            idx${$} = idx${$} + uniforms.axisDimLimit;
          }
          var dataIndices${$} : ${y.type.indices};
        `;for(let C=0,A=0;C<a;C++)C===n?(T+=`${a>1?`dataIndices${$}[${C}]`:`dataIndices${$}`} = u32(idx${$});`,A+=k):(T+=`${a>1?`dataIndices${$}[${C}]`:`dataIndices${$}`} = ${o.length>1?`outputIndices${$}[${A}]`:`outputIndices${$}`};`,A++);return T},v;if(e[0].dataType===9){let $=(k,T,C="")=>`
          let outputIndices${T} = ${b.offsetToIndices(`outputOffset + ${T}u`)};
          ${x(T)};
          let offset${T} = ${y.indicesToOffset(`dataIndices${T}`)};
          let index${T} = offset${T} / 4u;
          let component${T} = offset${T} % 4u;
          ${k}[${T}] = ${C}(${y.getByOffset(`index${T}`)}[component${T}]);
        `;v=`
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${$("value",0,"u32")}
        ${$("value",1,"u32")}
        ${$("value",2,"u32")}
        ${$("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else v=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${y.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(y,_,b)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${v}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:h}},qc=e=>me({axis:e.axis}),Fc=(e,t)=>{let r=e.inputs;Nu(r),e.compute(Du(e.inputs,t))}}),Pu,jc,Vc,vg=L(()=>{ie(),oe(),ue(),Pu=(e,t,r,i,a,n,o,u,d)=>{let p=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:r},{type:12,data:o},{type:12,data:u},{type:12,data:d}],f=[n];p.push(...J(t.dims,f));let h=g=>{let y=B("indices_data",t.dataType,t.dims.length),_=Y("input_slice_offsets_data",12,1,1),b=[y,_],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:a.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${g.registerUniforms(x).declareVariables(...b)}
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
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${a.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:p}),getShaderSource:h},{inputs:[t],outputs:[-1]})[0]},jc=(e,t)=>{let r=e.inputs,i=r[0].dims,a=r[0].dataType,n=r[1].dims,o=n[n.length-1],u=O.sizeToDimension(n,n.length-1),d=O.sizeFromDimension(i,t.batchDims+o),p=O.sizeToDimension(i,t.batchDims),f=O.sizeFromDimension(i,t.batchDims),h=u/p,g=new Array(o),y=d;for(let T=0;T<o;++T)g[o-1-T]=y,y*=i[t.batchDims+o-1-T];let _=Pu(e,r[1],g,t.batchDims,i,u,h,f,o),b=t.batchDims+o;if(b>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=n.slice(0,-1).concat(i.slice(b)),v=O.size(x),$=[{type:12,data:v},{type:12,data:d},...J(r[0].dims,_.dims,x)],k=T=>{let C=B("data",r[0].dataType,r[0].dims.length),A=B("slice_offsets",12,_.dims.length),E=Y("output",r[0].dataType,x.length);return`
          ${T.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(C,A,E)}
            ${T.mainStart()}
            ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:a}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:$}),getShaderSource:k},{inputs:[r[0],_]})},Vc=e=>({batchDims:e.batch_dims,cacheKey:""})}),Uu,Lu,Gc,Hc,xg=L(()=>{ie(),oe(),Se(),ue(),Uu=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,a=e[0],n=e[2],o=e.length===4?e[3]:void 0;if(n.dims.length!==a.dims.length||!a.dims.map((u,d)=>d===r?Math.ceil(u/i)===n.dims[d]:u===n.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(o){if(o.dataType!==a.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(o.dims.length!==n.dims.length||!o.dims.map((u,d)=>u===n.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Lu=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,n=O.normalizeAxis(t.gatherAxis,a),o=O.normalizeAxis(t.quantizeAxis,a),u=r.slice(0);u.splice(n,1,...i);let d=O.size(u),p=e[2].dataType,f=e[0].dataType===22,h=[{type:12,data:d},{type:12,data:o},{type:12,data:n},{type:12,data:t.blockSize},...J(...e.map((y,_)=>y.dims),u)],g=y=>{let _=B("data",e[0].dataType,e[0].dims.length),b=B("inputIndices",e[1].dataType,e[1].dims.length),x=B("scales",e[2].dataType,e[2].dims.length),v=e.length>3?B("zeroPoint",e[3].dataType,e[3].dims.length):void 0,$=Y("output",p,u.length),k=[_,b,x];v&&k.push(v);let T=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${y.registerUniforms(T).declareVariables(...k,$)}
        ${y.mainStart()}
        let output_indices = ${$.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${$.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${$.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${$.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[n]};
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
        let dequantized_data = ${Re(p)}(quantized_data - zero_point) * scale;
        ${$.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((y,_)=>_!==1).map(y=>y.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(y,_)=>"rank")},getRunData:()=>({outputs:[{dims:u,dataType:p}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:h}),getShaderSource:g}},Gc=(e,t)=>{let r=e.inputs;Uu(r,t),e.compute(Lu(e.inputs,t))},Hc=e=>me({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Wu,qu,Kc,Zc,Tg=L(()=>{ie(),oe(),Se(),ue(),Wu=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},qu=(e,t)=>{let r=e[0].dims,i=e[0].dataType,a=r.length,n=e[1].dims,o=e[1].dataType,u=O.normalizeAxis(t.axis,a),d=r[u],p=n.slice(0),f=O.size(p),h=B("input",i,a),g=B("indicesInput",o,n.length),y=Y("output",i,p.length),_=[{type:12,data:f},{type:6,data:d},{type:12,data:u}];return _.push(...J(r,n,p)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:_}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,g,y)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${y.offsetToIndices("global_idx")};

      var idx = ${g.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${h.type.indices}(outputIndices);
      ${h.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${h.getByIndices("inputIndices")};

      ${y.setByOffset("global_idx","value")};
  }`}},Kc=e=>me({axis:e.axis}),Zc=(e,t)=>{let r=e.inputs;Wu(r),e.compute(qu(e.inputs,t))}}),Fu,ju,Yc,Xc,Sg=L(()=>{ie(),oe(),ue(),Fu=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},ju=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[a,n,o]=Kd.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),u=[a,n];if(!u)throw new Error("Can't use gemm on the given tensors");let d=16,p=Math.ceil(n/d),f=Math.ceil(a/d),h=!0,g=O.size(u),y=[{type:12,data:h?p:g},{type:12,data:a},{type:12,data:n},{type:12,data:o},{type:1,data:t.alpha},{type:1,data:t.beta}],_=["type","type"];e.length===3&&(y.push(...J(e[2].dims)),_.push("rank")),y.push(...J(u));let b=v=>{let $="";t.transA&&t.transB?$="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?$="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?$="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&($="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let k=t.alpha===1?"":"value *= uniforms.alpha;",T=B("a",e[0].dataType,e[0].dims),C=B("b",e[1].dataType,e[1].dims),A=T.type.value,E=null,z=[T,C];e.length===3&&(E=B("c",e[2].dataType,e[2].dims.length),z.push(E));let D=Y("output",e[0].dataType,u.length);z.push(D);let F=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${v.registerUniforms(F).declareVariables(...z)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${A}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${$}
    }

    ${k}
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",D)}; value += ${A}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=v=>{let $=B("a",e[0].dataType,e[0].dims),k=B("b",e[1].dataType,e[1].dims),T=null,C=[$,k];e.length===3&&(T=B("c",e[2].dataType,e[2].dims.length),C.push(T));let A=Y("output",e[0].dataType,u.length);C.push(A);let E=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],z="",D="";t.transA&&t.transB?(D=`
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
      `,z="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(D=`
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
      `,z="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(D=`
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
      `,z="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(D=`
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
      `,z="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let F=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${v.registerUniforms(E).declareVariables(...C)}
  var<workgroup> tile_a: array<array<${$.type.storage}, ${d}>, ${d}>;
  var<workgroup> tile_b: array<array<${k.type.storage}, ${d}>, ${d}>;
  ${v.mainStart([d,d,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${d};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${d};
    let num_tiles = (uniforms.K - 1) / ${d} + 1;
    var k_start = 0u;
    var value = ${A.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${D}
      k_start = k_start + ${d};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${d}; k++) {
        ${z}
      }
      workgroupBarrier();
    }

    ${F}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${T!=null?`let cOffset = ${T.broadcastedIndicesToOffset("vec2(m, n)",A)}; value += ${A.type.value}(uniforms.beta) * ${T.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return h?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:p*f},programUniforms:y}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:y}),getShaderSource:b}},Yc=e=>{let t=e.transA,r=e.transB,i=e.alpha,a=e.beta;return{transA:t,transB:r,alpha:i,beta:a,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Xc=(e,t)=>{Fu(e.inputs),e.compute(ju(e.inputs,t))}}),et,lt,Ct,It,Vu,Gu,Hu,Ku,Zu,Yu,Xu,Qu,Qc,Jc,kg=L(()=>{ie(),oe(),Se(),ue(),[et,lt,Ct,It]=[0,1,2,3],Vu=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Gu=`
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
`,Hu=e=>`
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
`,Ku=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Zu=e=>`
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
`,Yu=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${et}] = batch;
     indices[${lt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Ct}] = u32(r);
            indices[${It}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Ct}] = u32(clamp(r, 0, H - 1));
          indices[${It}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Ct}] = gs_reflect(r, border[1], border[3]);
          indices[${It}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Xu=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${et}], indices[${lt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${et}], indices[${lt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${et}], indices[${lt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${et}], indices[${lt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${et}], indices[${lt}], border);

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
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${et}], indices[${lt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Qu=(e,t)=>{let r=B("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],a=B("grid",e[1].dataType,i.length,2),n=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(n=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[et,lt,Ct,It]=[0,3,1,2]);let o=Y("output",e[0].dataType,n.length),u=r.type.value,d=O.size(n),p=[{type:12,data:d},...J(e[0].dims,i,n)],f=h=>`
  ${h.registerUniform("output_size","u32").declareVariables(r,a,o)}
  ${Gu}
  ${Hu(u)}
  ${Ku(t)}
  ${Zu(t)}
  ${Yu(r,u,t)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Ct}]);
      let W_in = i32(uniforms.x_shape[${It}]);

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
      var grid_indices = vec3<u32>(indices[${et}], indices[${Ct}], indices[${It}]);
      let nxy = ${a.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Xu(o,u,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:h=>{let g=O.size(n);return{outputs:[{dims:n,dataType:h[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:p}},getShaderSource:f}},Qc=(e,t)=>{Vu(e.inputs),e.compute(Qu(e.inputs,t))},Jc=e=>me({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Be,Ju,ef,da,el,wi,tf,rf=L(()=>{ie(),oe(),Se(),un(),pn(),ue(),vt(),Be=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Ju=(e,t)=>{let r=e[0],i=Be(e,1),a=Be(e,2),n=Be(e,3),o=Be(e,4),u=Be(e,5),d=Be(e,6),p=Be(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],h=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],y=h,_=0,b=0,x=Math.floor(g/t.numHeads);if(d&&p&&O.size(d.dims)&&O.size(p.dims)){if(d.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims[0]!==f||d.dims[1]!==t.numHeads||d.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(p.dims[0]!==f||p.dims[1]!==t.numHeads||p.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[2]!==p.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(p.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=d.dims[2],b=d.dims[2]}else if(d&&O.size(d.dims)||p&&O.size(p.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v;if(i&&O.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');v=2,y=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');v=5,y=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');v=0,y=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}if(n&&O.size(n.dims)>0){if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let $=_+y,k=0;if(o&&O.size(o.dims)>0){k=8;let E=o.dims;throw E.length===1?E[0]===f?k=1:E[0]===3*f+2&&(k=3):E.length===2&&E[0]===f&&E[1]===$&&(k=5),k===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let T=!1,C=g;if(a&&O.size(a.dims)>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(y!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');C=a.dims[2]}else{if(y!==a.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');C=a.dims[1]*a.dims[3],T=!0}}let A=!1;if(o&&O.size(o.dims)>0)throw new Error("Key padding mask is not supported");if(u&&O.size(u.dims)>0){if(u.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(u.dims[0]!==f||u.dims[1]!==t.numHeads||u.dims[2]!==h||u.dims[3]!==$)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:h,pastSequenceLength:_,kvSequenceLength:y,totalSequenceLength:$,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:g,vHiddenSize:C,headSize:x,vHeadSize:Math.floor(C/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:k,scale:t.scale,broadcastResPosBias:A,passPastInKv:T,qkvFormat:v}},ef=e=>me({...e}),da=me({perm:[0,2,1,3]}),el=(e,t,r,i,a,n,o)=>{let u=[i,a,n],d=O.size(u),p=[{type:12,data:d},{type:12,data:o},{type:12,data:n}],f=h=>{let g=Y("qkv_with_bias",t.dataType,u),y=B("qkv",t.dataType,u),_=B("bias",r.dataType,u),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${h.registerUniforms(b).declareVariables(y,_,g)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},wi=(e,t,r,i,a,n,o,u)=>{let d=n;if(o&&O.size(o.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return d=el(e,n,o,t,i,r*a,u),d=d.reshape([t,i,r,a]),r===1||i===1?d:e.compute(We(d,da.perm),{inputs:[d],outputs:[-1]})[0]}else return n.dims.length===3&&(d=n.reshape([t,i,r,a])),r===1||i===1?d:e.compute(We(d,da.perm),{inputs:[d],outputs:[-1]})[0]},tf=(e,t)=>{let r=Ju(e.inputs,t),i=e.inputs[0],a=Be(e.inputs,1),n=Be(e.inputs,2),o=Be(e.inputs,3),u=Be(e.inputs,4),d=Be(e.inputs,5),p=Be(e.inputs,6),f=Be(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(a?.dims.length===5)throw new Error("Packed KV is not implemented");let h=a&&n&&a.dims.length===4&&n.dims.length===4,g=wi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,o,0);if(h)return vi(e,g,a,n,u,void 0,p,f,d,r);if(!a||!n)throw new Error("key and value must be provided");let y=wi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,a,o,r.hiddenSize),_=wi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,n,o,2*r.hiddenSize);vi(e,g,y,_,u,void 0,p,f,d,r)}}),tl,il,rl,al,ja,af,nf,sf=L(()=>{ie(),oe(),Se(),ue(),tl=e=>{if(!e||e.length<1)throw new Error("too few inputs")},il=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),i=r.length),me({numOutputs:i,axis:t.axis,splitSizes:r})},rl=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Q("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,al=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let a=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(a):i===0?r.push(`if (output_number == ${i}u) { ${a} }`):i===t-1?r.push(`else { ${a} }`):r.push(`else if (output_number == ${i}) { ${a} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},ja=(e,t)=>{let r=e[0].dims,i=O.size(r),a=e[0].dataType,n=O.normalizeAxis(t.axis,r.length),o=new Array(t.numOutputs),u=B("input",a,r.length),d=new Array(t.numOutputs),p=[],f=[],h=0,g=[{type:12,data:i}];for(let _=0;_<t.numOutputs;_++){h+=t.splitSizes[_],d[_]=h;let b=r.slice();b[n]=t.splitSizes[_],f.push(b),o[_]=Y(`output${_}`,a,b.length),p.push({dims:f[_],dataType:e[0].dataType})}g.push({type:12,data:d},...J(r,...f));let y=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",d.length).declareVariables(u,...o)}
  ${rl(d.length)}
  ${al(o)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${u.offsetToIndices("global_idx")};
    var index = ${u.indicesGet("indices",n)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Q("uniforms.size_in_split_axis","output_number - 1u",d.length)};
      ${u.indicesSet("indices",n,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:p,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:g})}},af=(e,t)=>{tl(e.inputs);let r=e.inputs.length===1?t:il(e.inputs,t);e.compute(ja(e.inputs,r),{inputs:[0]})},nf=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return me({axis:t,numOutputs:i,splitSizes:r})}}),nl,ir,of,uf=L(()=>{ie(),oe(),Se(),ue(),nl=(e,t)=>{let[r,i,a,n]=e,{numHeads:o,rotaryEmbeddingDim:u}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!O.areEqual(i.dims,[])&&!O.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(!O.areEqual(a.dims,n.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(u>0&&o===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let d=r.dims[0],p=r.dims[r.dims.length-2],f=a.dims[0],h=O.sizeFromDimension(r.dims,1)/p,g=u===0?a.dims[1]*2:h/o;if(u>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(d!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(p!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(g/2!==a.dims[1]&&u/2!==a.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${a.dims[1]}`);if(p>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},ir=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:a,scale:n}=t,o=e[0].dims[0],u=O.sizeFromDimension(e[0].dims,1),d=e[0].dims[e[0].dims.length-2],p=u/d,f=e[2].dims[1],h=a===0?f*2:p/i,g=new Array(o,d,p/h,h-f),y=O.computeStrides(g),_=[{type:1,data:n},{type:12,data:g},{type:12,data:y},...e[0].dims.length===3?new Array({type:12,data:[u,p,h,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[u,h,d*h,1]}):[],...J(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let v=B("input",e[0].dataType,e[0].dims.length),$=B("position_ids",e[1].dataType,e[1].dims.length),k=B("cos_cache",e[2].dataType,e[2].dims.length),T=B("sin_cache",e[3].dataType,e[3].dims.length),C=Y("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:y.length},{name:"input_output_strides",type:"u32",length:y.length}]),`
        ${x.declareVariables(v,$,k,T,C)}

        ${x.mainStart(Yt)}
          let half_rotary_emb_dim = uniforms.${k.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${$.broadcastedIndicesToOffset("bsnh.xy",Y("",$.type.tensor,2))};
            let position_id =
                u32(${$.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${v.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} -
                ${v.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${C.setByOffset("i","re")}
            let im = ${v.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} +
                ${v.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${C.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${C.setByOffset("k",v.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:me({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(g)/Yt)},programUniforms:_})}},of=(e,t)=>{nl(e.inputs,t),e.compute(ir(e.inputs,t))}}),sl,ol,pa,ul,lf,Cg=L(()=>{Se(),ie(),pn(),rf(),sf(),vt(),uf(),ue(),sl=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],a=e[2],n=e[3],o=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let u=!1,d=r.dims[0],p=r.dims[1],f=r.dims.length===3?u?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],h=p,g=0,y=!i||i.dims.length===0,_=Math.floor(y?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);y&&(f=_*t.numHeads);let b=n&&n.dims.length!==0,x=o&&o.dims.length!==0;if(b&&n.dims.length===4&&n.dims[0]===d&&n.dims[1]!==t.kvNumHeads&&n.dims[2]===t.kvNumHeads&&n.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(n.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=n.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');h=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');h=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');h=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}let $=0,k=!1,T=t.kvNumHeads?_*t.kvNumHeads:f;if(a&&a.dims.length>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(h!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=a.dims[2]}else{if(h!==a.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');T=a.dims[1]*a.dims[3],k=!0}}let C=e.length>4?e[5]:void 0;if(C&&C.dims.length!==1&&C.dims[0]!==d)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:d,sequenceLength:p,pastSequenceLength:g,kvSequenceLength:h,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:T,headSize:_,vHeadSize:Math.floor(T/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:k,qkvFormat:v}},ol=me({perm:[0,2,1,3]}),pa=(e,t,r)=>{let i=t,a=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,a,r.headSize]),i=e.compute(We(i,ol.perm),{inputs:[i],outputs:[-1]})[0]),i},ul=(e,t,r,i)=>{let a=7,n=["type","type"],o=[e*t],u=e*t,d=[{type:12,data:u},{type:12,data:t},{type:12,data:e}],p=f=>{let h=B("seq_lens",r.dataType,r.dims),g=B("total_seq_lens",i.dataType,i.dims),y=Y("pos_ids",a,o),_=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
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
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:n},getRunData:()=>({outputs:[{dims:o,dataType:a}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p}},lf=(e,t)=>{let r=sl(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],a=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,n=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,o=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,u=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,d=e.inputs.length>4?e.inputs[5]:void 0,p=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,h=me({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[g,y,_]=!a&&!n?e.compute(ja([i],h),{inputs:[i],outputs:[-1,-1,-1]}):[i,a,n],b,x;if(t.doRotary){let T=e.compute(ul(r.batchSize,r.sequenceLength,d,p),{inputs:[d,p],outputs:[-1]})[0],C=e.inputs[7],A=e.inputs[8],E=me({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),z=[g,T,C,A],D=[-1];b=e.compute(ir(z,E),{inputs:z,outputs:D})[0],z.splice(0,1,y);let F=me({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute(ir(z,F),{inputs:z,outputs:D})[0]}let v=wi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?b:g,void 0,0),$=pa(e,t.doRotary?x:y,r),k=pa(e,_,r);vi(e,v,$,k,void 0,void 0,o,u,void 0,r,d,p)}}),ca,ll,dl,df,Ig=L(()=>{ie(),oe(),vt(),ue(),ca=(e,t,r,i,a,n,o,u)=>{let d=Te(n),p=d===1?"f32":`vec${d}f`,f=d===1?"vec2f":`mat2x${d}f`,h=a*o,g=64;h===1&&(g=256);let y=[a,o,n/d],_=[a,o,2],b=["rank","type","type"],x=[];x.push(...J(y,_));let v=$=>{let k=B("x",t.dataType,3,d),T=B("scale",r.dataType,r.dims),C=B("bias",i.dataType,i.dims),A=Y("output",1,3,2),E=[k,T,C,A];return`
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
      let sum_final = ${$t("workgroup_shared[0][0]",d)} / f32(hight * ${d});
      let squared_sum_final = ${$t("workgroup_shared[0][1]",d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${u}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${d};${u};${g}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:h},programUniforms:x}),getShaderSource:v},{inputs:[t,r,i],outputs:[-1]})[0]},ll=(e,t,r)=>{let i=t[0].dims,a=i,n=2,o=i[0],u=i[1],d=O.sizeFromDimension(i,n),p=Te(d),f=O.size(a)/p,h=ca(e,t[0],t[1],t[2],o,d,u,r.epsilon),g=[o,u,d/p],y=[o,u],_=["type","none"],b=x=>{let v=B("x",t[0].dataType,g.length,p),$=B("scale_shift",1,y.length,2),k=Y("output",t[0].dataType,g.length,p),T=[v,$,k];return`
  ${x.registerUniform("output_size","u32").declareVariables(...T)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${k.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${$.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${v.getByOffset("global_idx")} * ${k.type.value}(scale_shift.x) + ${k.type.value}(scale_shift.y);
      ${k.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${p}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...J(g,y,g)]}),getShaderSource:b},{inputs:[t[0],h]})},dl=(e,t,r)=>{let i=t[0].dims,a=i,n=i[0],o=i[i.length-1],u=O.sizeFromDimension(i,1)/o,d=Te(o),p=O.size(a)/d,f=[{type:12,data:u},{type:12,data:Math.floor(o/d)}],h=["type","type"],g=!1,y=[0,i.length-1];for(let v=0;v<i.length-2;v++)g=g||i[v+1]!==1,y.push(v+1);g=g&&i[i.length-1]!==1;let _=g?e.compute(We(e.inputs[0],y),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(v,$)=>i[y[$]])),b=ca(e,_,t[1],t[2],n,u,o,r.epsilon),x=v=>{let $=Ee(t[0].dataType),k=d===1?"vec2f":`mat${d}x2f`,T=E=>{let z=E===0?"x":"y",D=d===1?"f32":`vec${d}f`;switch(d){case 1:return`${$}(${D}(scale.${z}))`;case 2:return`vec2<${$}>(${D}(scale[0].${z}, scale[1].${z}))`;case 4:return`vec4<${$}>(${D}(scale[0].${z}, scale[1].${z}, scale[2].${z}, scale[3].${z}))`;default:throw new Error(`Not supported compoents ${d}`)}},C=B("input",t[0].dataType,t[0].dims,d),A=Y("output",t[0].dataType,a,d);return`
  @group(0) @binding(0) var<storage, read> input : array<${C.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${k}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${A.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${v.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${T(0)}, ${T(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${d}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:x},{inputs:[t[0],b]})},df=(e,t)=>{t.format==="NHWC"?dl(e,e.inputs,t):ll(e,e.inputs,t)}}),pl,cl,pf,Eg=L(()=>{ie(),oe(),ue(),pl=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},cl=(e,t,r)=>{let i=t.simplified,a=e[0].dims,n=e[1],o=!i&&e[2],u=a,d=O.normalizeAxis(t.axis,a.length),p=O.sizeToDimension(a,d),f=O.sizeFromDimension(a,d),h=O.size(n.dims),g=o?O.size(o.dims):0;if(h!==f||o&&g!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${h} and bias size of ${g}`);let y=[];for(let C=0;C<a.length;++C)C<d?y.push(a[C]):y.push(1);let _=Te(f),b=["type","type"],x=[{type:12,data:p},{type:1,data:f},{type:12,data:Math.floor(f/_)},{type:1,data:t.epsilon}];o&&b.push("type");let v=r>1,$=r>2,k=C=>{let A=Ee(e[0].dataType),E=[B("x",e[0].dataType,e[0].dims,_),B("scale",n.dataType,n.dims,_)];o&&E.push(B("bias",o.dataType,o.dims,_)),E.push(Y("output",e[0].dataType,u,_)),v&&E.push(Y("mean_data_output",1,y)),$&&E.push(Y("inv_std_output",1,y));let z=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${C.registerUniforms(z).declareVariables(...E)}
  ${C.mainStart()}
    ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Ba("f32",_)};
    var mean_square_vector = ${Ba("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Ht(A,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${$t("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${$t("mean_square_vector",_)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Ht(A,_,"x[j + offset]")};
      let f32scale = ${Ht(A,_,"scale[j]")};
      output[j + offset] = ${E[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${o?`+ ${Ht(A,_,"bias[j]")}`:""}
      );
    }

    ${v?"mean_data_output[global_idx] = mean":""};
    ${$?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},T=[{dims:u,dataType:e[0].dataType}];return v&&T.push({dims:y,dataType:1}),$&&T.push({dims:y,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${r};${i}`,inputDependencies:b},getRunData:()=>({outputs:T,dispatchGroup:{x:Math.ceil(p/64)},programUniforms:x}),getShaderSource:k}},pf=(e,t)=>{pl(e.inputs),e.compute(cl(e.inputs,t,e.outputCount))}}),fl,cf,Ag=L(()=>{oe(),gn(),yn(),fl=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},cf=e=>{fl(e.inputs);let t=Zt.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(mn(e.inputs,{activation:""},t));else{let a=t[t.length-2],n=O.size(e.inputs[0].dims.slice(0,-2)),o=O.size(e.inputs[1].dims.slice(0,-2));if(n!==1&&a===1&&o===1){let u=e.inputs[0].reshape([1,n,i]),d=e.inputs[1].reshape([1,i,r]),p=[1,n,r],f=[u,d];e.compute(tr(f,{activation:""},t,p),{inputs:f})}else e.compute(tr(e.inputs,{activation:""},t))}}}),hl,ml,gl,ff,hf,zg=L(()=>{ie(),oe(),Se(),ue(),hl=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let a=Math.floor((t.k+t.blockSize-1)/t.blockSize),n=t.blockSize/8*t.bits,o=e[1];if(!O.areEqual(o.dims,[t.n,a,n]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let u=e[2].dims;if(O.size(u)!==t.n*a)throw new Error("scales input size error.");if(e.length===4){let d=e[3].dims,p=t.n*(t.bits===8?a:Math.floor((a*t.bits+7)/8));if(O.size(d)!==p)throw new Error("zeroPoints input size error.")}},ml=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],n=t.k,o=t.n,u=r.slice(0,i-2),d=O.size(u),p=e[1].dims[2]/4,f=e[0].dataType,h=Te(t.k),g=Te(p),y=Te(o),_=u.concat([a,o]),b=a>1&&o/y%2===0?2:1,x=O.size(_)/y/b,v=64,$=[],k=[d,a,n/h],T=O.convertShape(e[1].dims).slice();T.splice(-1,1,p/g),$.push(...J(k)),$.push(...J(T)),$.push(...J(e[2].dims)),e.length===4&&$.push(...J(O.convertShape(e[3].dims)));let C=[d,a,o/y];$.push(...J(C));let A=E=>{let z=k.length,D=B("a",e[0].dataType,z,h),F=B("b",12,T.length,g),V=B("scales",e[2].dataType,e[2].dims.length),X=[D,F,V],re=e.length===4?B("zero_points",12,e[3].dims.length):void 0;re&&X.push(re);let j=C.length,se=Y("output",e[0].dataType,j,y),K=Ee(e[0].dataType),H=(()=>{switch(h){case 1:return`array<${K}, 8>`;case 2:return`mat4x2<${K}>`;case 4:return`mat2x4<${K}>`;default:throw new Error(`${h}-component is not supported.`)}})(),ne=()=>{let U=`
          // reuse a data
            var input_offset = ${D.indicesToOffset(`${D.type.indices}(batch, row, word_offset)`)};
            var a_data: ${H};
            for (var j: u32 = 0; j < ${8/h}; j++) {
              a_data[j] = ${D.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let q=0;q<y*b;q++)U+=`
            b_value = ${g===1?`b${q}_data`:`b${q}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${H}(${Array.from({length:4},(ee,pe)=>`${K}(b_value_lower[${pe}]), ${K}(b_value_upper[${pe}])`).join(", ")});
            b_dequantized_values = ${h===1?`${H}(${Array.from({length:8},(ee,pe)=>`(b_quantized_values[${pe}] - ${re?`zero_point${q}`:"zero_point"}) * scale${q}`).join(", ")});`:`(b_quantized_values - ${H}(${Array(8).fill(`${re?`zero_point${q}`:"zero_point"}`).join(",")})) * scale${q};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(q/y)}]${y>1?`[${q%y}]`:""} += ${Array.from({length:8/h},(ee,pe)=>`${h===1?`a_data[${pe}] * b_dequantized_values[${pe}]`:`dot(a_data[${pe}], b_dequantized_values[${pe}])`}`).join(" + ")};
          `;return U},G=()=>{let U=`
            var col_index = col * ${y};
            ${re?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${K}(8);`}
            `;for(let q=0;q<y*b;q++)U+=`
            let scale${q} = ${V.getByOffset("col_index * nBlocksPerCol + block")};
            ${re?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${re.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${q} = ${K}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return U},ge=()=>{let U=`col_index = col * ${y};`;for(let q=0;q<y*b;q++)U+=`
            let b${q}_data = ${F.getByIndices(`${F.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return U+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${H};
            var b_dequantized_values: ${H};`,U};return`
        var<workgroup> workgroup_shared: array<${se.type.value}, ${b*v}>;
        ${E.declareVariables(...X,se)}
        ${E.mainStart([v,1,1])}
          let output_indices = ${se.offsetToIndices(`(global_idx / ${v}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${v}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/h};
            ${G()}
            for (var word: u32 = 0; word < ${p}; word += ${g}) {
              ${ge()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${ne()}
                word_offset += ${8/h};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${se.type.value} = ${se.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${v}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${se.setByIndices(`${se.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${h};${g};${y};${b};${v}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x},programUniforms:$}),getShaderSource:A}},gl=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],n=t.k,o=t.n,u=r.slice(0,i-2),d=O.size(u),p=e[1].dims[2]/4,f=e[0].dataType,h=Te(t.k),g=Te(p),y=u.concat([a,o]),_=128,b=o%8===0?8:o%4===0?4:1,x=_/b,v=x*g*8,$=v/h,k=v/t.blockSize,T=O.size(y)/b,C=[],A=[d,a,n/h],E=O.convertShape(e[1].dims).slice();E.splice(-1,1,p/g),C.push(...J(A)),C.push(...J(E)),C.push(...J(e[2].dims)),e.length===4&&C.push(...J(O.convertShape(e[3].dims)));let z=[d,a,o];C.push(...J(z));let D=F=>{let V=A.length,X=B("a",e[0].dataType,V,h),re=B("b",12,E.length,g),j=B("scales",e[2].dataType,e[2].dims.length),se=[X,re,j],K=e.length===4?B("zero_points",12,e[3].dims.length):void 0;K&&se.push(K);let H=z.length,ne=Y("output",e[0].dataType,H),G=Ee(e[0].dataType),ge=()=>{switch(h){case 1:return`
          let a_data0 = vec4<${G}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${G}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${G}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${G}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${h}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${X.type.value}, ${$}>;
        var<workgroup> inter_results: array<array<${ne.type.value}, ${x}>, ${b}>;
        ${F.declareVariables(...se,ne)}
        ${F.mainStart([x,b,1])}
          let output_indices = ${ne.offsetToIndices(`workgroup_index * ${b}`)};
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
                sub_a[a_offset] = ${X.getByIndices(`${X.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${X.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${k} + local_id.x;
            ${K?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${K.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${G}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${G}(8);`}
            let scale = ${j.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${re.getByIndices(`${re.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/h};
            for (var i: u32 = 0; i < ${g}; i++) {
              ${ge()}
              let b_value = ${g===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${G}>(${Array.from({length:4},(U,q)=>`${G}(b_value_lower[${q}]), ${G}(b_value_upper[${q}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${G}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(U,q)=>`${`dot(a_data${q}, b_dequantized_values[${q}])`}`).join(" + ")};
              word_offset += ${8/h};
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${ne.type.value} = ${ne.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${ne.setByIndices(`${ne.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${h};${g};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:f}],dispatchGroup:{x:T},programUniforms:C}),getShaderSource:D}},ff=(e,t)=>{hl(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(gl(e.inputs,t)):e.compute(ml(e.inputs,t))},hf=e=>me(e)}),yl,_l,wl,bl,$l,vl,xl,Tl,mf,Og=L(()=>{ie(),oe(),ue(),yl=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},_l=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
            k = i32(${e.indicesGet("indices",a)}) - ${Q("uniforms.pads",a,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Q("uniforms.x_shape",a,t)})) {
              break;
            }
            offset += k * i32(${Q("uniforms.x_strides",a,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},wl=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${Q("uniforms.pads",a,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Q("uniforms.x_shape",a,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Q("uniforms.x_shape",a,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Q("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},bl=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${Q("uniforms.pads",a,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Q("uniforms.x_shape",a,t)})) {
                  k = i32(${Q("uniforms.x_shape",a,t)}) - 1;
                }
                offset += k * i32(${Q("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},$l=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${Q("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${Q("uniforms.x_shape",a,t)}]);
                }
                if (k >= i32(${Q("uniforms.x_shape",a,t)})) {
                  k -= i32(${Q("uniforms.x_shape",a,t)});
                }
                offset += k * i32(${Q("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},vl=(e,t,r)=>{switch(r.mode){case 0:return _l(e,t,r.pads.length);case 1:return wl(e,t,r.pads.length);case 2:return bl(e,t,r.pads.length);case 3:return $l(e,t,r.pads.length);default:throw new Error("Invalid mode")}},xl=(e,t)=>{let r=O.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,a=O.size(r),n=[{type:12,data:a},{type:6,data:t.pads}],o=e.length>=3&&e[2].data;t.mode===0&&n.push({type:o?e[2].dataType:1,data:t.value}),n.push(...J(e[0].dims,r));let u=["rank"],d=p=>{let f=Y("output",e[0].dataType,r.length),h=B("x",e[0].dataType,i.length),g=h.type.value,y=vl(f,i.length,t),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&_.push({name:"constant_value",type:o?g:"f32"}),`
            ${p.registerUniforms(_).declareVariables(h,f)}
            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${y}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${o}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(r)/64)},programUniforms:n}),getShaderSource:d}},Tl=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,a=e[0].dims.length,n=new Int32Array(2*a).fill(0);if(e.length>=4){let u=e[3].getBigInt64Array();for(let d=0;d<u.length;d++)n[Number(u[d])]=Number(r[d]),n[Number(u[d])+a]=Number(r[d+u.length])}else r.forEach((u,d)=>n[Number(d)]=Number(u));let o=[];return n.forEach(u=>o.push(u)),{mode:t.mode,value:i,pads:o}}else return t},mf=(e,t)=>{yl(e.inputs);let r=Tl(e.inputs,t);e.compute(xl(e.inputs,r),{inputs:[0]})}}),ci,fa,ha,ma,ga,Sl,kl,ya,_a,gf,yf,wa,_f,wf,ba,bf,$f,vf,xf,Rg=L(()=>{je(),ie(),oe(),ue(),ci=e=>{if($e.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},fa=(e,t,r)=>{let i=t.format==="NHWC",a=e.dims.slice();i&&a.splice(1,0,a.pop());let n=Object.hasOwnProperty.call(t,"dilations"),o=t.kernelShape.slice(),u=t.strides.slice(),d=n?t.dilations.slice():[],p=t.pads.slice();Ji.adjustPoolAttributes(r,a,o,u,d,p);let f=Ji.computePoolOutputShape(r,a,u,d,o,p,t.autoPad),h=Object.assign({},t);n?Object.assign(h,{kernelShape:o,strides:u,pads:p,dilations:d,cacheKey:t.cacheKey}):Object.assign(h,{kernelShape:o,strides:u,pads:p,cacheKey:t.cacheKey});let g=f.slice();return g.push(g.splice(1,1)[0]),[h,i?g:f]},ha=(e,t)=>{let r=t.format==="NHWC",i=O.size(e),a=O.size(t.kernelShape),n=[{type:12,data:i},{type:12,data:a}],o=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let u=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],p=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],h=!!(p+f);n.push({type:12,data:u},{type:12,data:d},{type:12,data:p},{type:12,data:f}),o.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let y=t.kernelShape[t.kernelShape.length-2],_=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];g=!!(b+x),n.push({type:12,data:y},{type:12,data:_},{type:12,data:b},{type:12,data:x}),o.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[n,o,!0,h,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let u=O.computeStrides(t.kernelShape);n.push({type:12,data:u},{type:12,data:t.pads},{type:12,data:t.strides}),o.push({name:"kernelStrides",type:"u32",length:u.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let d=t.pads.reduce((p,f)=>p+f);return[n,o,!!d,!1,!1]}},ma=(e,t,r,i,a,n,o,u,d,p,f,h)=>{let g=a.format==="NHWC",y=t.type.value,_=Y("output",t.type.tensor,i);if(a.kernelShape.length<=2){let b="",x="",v="",$=r-(g?2:1);if(f?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${$}] < 0 || xIndices[${$}]
                      >= uniforms.x_shape[${$}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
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
              ${b}
              ${v}
              ${o}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=a.kernelShape.length,x=a.pads.length,v="";return p?v=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${n}
              }`:v=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${n}
            `,`
            ${e.registerUniforms(d).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var offsets: array<u32, ${b}>;

              var value = ${y}(${u});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${Q("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${Q("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${r-b}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${Q("uniforms.strides",`j - ${r-b}u`,b)}
                    + offsets[j - ${r-b}u] - ${Q("uniforms.pads","j - 2u",x)};
                  ${v}
              }
              ${o}

              output[global_idx] = value;
            }`}},ga=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Sl=e=>`${ga(e)};${e.countIncludePad}`,kl=e=>`${ga(e)};${e.storageOrder};${e.dilations}`,ya=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),_a=(e,t,r,i)=>{let[a,n]=fa(t,i,r),o=B("x",t.dataType,t.dims.length),u=o.type.value,d="value += x_val;",p="";a.countIncludePad?p+=`value /= ${u}(uniforms.kernelSize);`:p+=`value /= ${u}(i32(uniforms.kernelSize) - pad);`;let[f,h,g,y,_]=ha(n,a);f.push(...J(t.dims,n));let b=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${g};${y};${_}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(n)/64)},programUniforms:f}),getShaderSource:x=>ma(x,o,t.dims.length,n.length,a,d,p,0,h,g,y,_)}},gf=e=>{let t=e.count_include_pad!==0,r=ya(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Sl(i)}},yf=(e,t)=>{ci(e.inputs),e.compute(_a("AveragePool",e.inputs[0],!1,t))},wa={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},_f=e=>{let t=e.format;return{format:t,...wa,cacheKey:t}},wf=(e,t)=>{ci(e.inputs),e.compute(_a("GlobalAveragePool",e.inputs[0],!0,t))},ba=(e,t,r,i)=>{let[a,n]=fa(t,i,r),o=`
      value = max(x_val, value);
    `,u="",d=B("x",t.dataType,t.dims.length),p=["rank"],[f,h,g,y,_]=ha(n,a);return f.push(...J(t.dims,n)),{name:e,shaderCache:{hint:`${i.cacheKey};${g};${y};${_}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(n)/64)},programUniforms:f}),getShaderSource:b=>ma(b,d,t.dims.length,n.length,a,o,u,t.dataType===10?-65504:-1e5,h,g,y,_)}},bf=(e,t)=>{ci(e.inputs),e.compute(ba("MaxPool",e.inputs[0],!1,t))},$f=e=>{let t=e.storage_order,r=e.dilations,i=ya(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let a={storageOrder:t,dilations:r,...i,cacheKey:""};return{...a,cacheKey:kl(a)}},vf=e=>{let t=e.format;return{format:t,...wa,cacheKey:t}},xf=(e,t)=>{ci(e.inputs),e.compute(ba("GlobalMaxPool",e.inputs[0],!0,t))}}),Cl,Il,Tf,Sf,Mg=L(()=>{ie(),oe(),Se(),ue(),Cl=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((a,n)=>n===t.axis||a===e[0].dims[n]).reduce((a,n)=>a&&n,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Il=(e,t)=>{let r=O.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,a=i===3,n=e[0].dims,o=e[1].dataType,u=O.size(n),d=i===3||i===2,p=d?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,h=e.length>2?e[2]:void 0,g=h?d?[Math.ceil(O.size(h.dims)/4)]:h.dims:void 0,y=f.length===0||f.length===1&&f[0]===1,_=y===!1&&f.length===1,b=Te(u),x=y&&(!d||b===4),v=x?b:1,$=x&&!d?b:1,k=B("input",d?12:i,p.length,$),T=B("scale",o,f.length),C=h?B("zero_point",d?12:i,g.length):void 0,A=Y("output",o,n.length,v),E=[k,T];C&&E.push(C);let z=[p,f];h&&z.push(g);let D=[{type:12,data:u/v},{type:12,data:r},{type:12,data:t.blockSize},...J(...z,n)],F=V=>{let X=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${V.registerUniforms(X).declareVariables(...E,A)}
      ${V.mainStart()}
          ${V.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${A.offsetToIndices("global_idx")};

          // Set input x
          ${d?`
            let input = ${k.getByOffset("global_idx / 4")};
            let x_vec = ${a?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${v===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${k.getByOffset("global_idx")};`};

          // Set scale input
          ${y?`let scale_value= ${T.getByOffset("0")}`:_?`
            let scale_index = ${A.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${T.getByOffset("scale_index")};`:`
            var scale_indices: ${T.type.indices} = output_indices;
            let index = ${T.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${T.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${T.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${C?y?d?`
                let zero_point_input = ${C.getByOffset("0")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${C.getByOffset("0")}`:_?d?`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${C.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${C.getByOffset("zero_point_index")};`:d?`
                let zero_point_offset = ${T.indicesToOffset("scale_indices")};
                let zero_point_input = ${C.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${C.getByIndices("scale_indices")};`:`let zero_point_value = ${d?a?"i32":"u32":k.type.value}(0);`};
      // Compute and write output
      ${A.setByOffset("global_idx",`${A.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:C?["rank","rank","rank"]:["rank","rank"]},getShaderSource:F,getRunData:()=>({outputs:[{dims:n,dataType:o}],dispatchGroup:{x:Math.ceil(u/v/64),y:1,z:1},programUniforms:D})}},Tf=(e,t)=>{Cl(e.inputs,t),e.compute(Il(e.inputs,t))},Sf=e=>me({axis:e.axis,blockSize:e.blockSize})}),El,Al,kf,Bg=L(()=>{je(),ie(),ue(),El=(e,t,r)=>{let i=e===t,a=e<t&&r<0,n=e>t&&r>0;if(i||a||n)throw new Error("Range these inputs' contents are invalid.")},Al=(e,t,r,i)=>{let a=Math.abs(Math.ceil((t-e)/r)),n=[a],o=a,u=[{type:12,data:o},{type:i,data:e},{type:i,data:r},...J(n)],d=p=>{let f=Y("output",i,n.length),h=f.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:h},{name:"delta",type:h}];return`
        ${p.registerUniforms(g).declareVariables(f)}
        ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${h}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:d,getRunData:()=>({outputs:[{dims:n,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u})}},kf=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),$e.webgpu.validateInputContent&&El(t,r,i),e.compute(Al(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),zl,Ol,Cf,If,Ng=L(()=>{ie(),oe(),Se(),ue(),zl=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let a=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,n=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${a}bitcast<${i}>(oldValue) + (${r})${n}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${a}max(bitcast<f32>(oldValue), (${r}))${n}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${a}min(bitcast<${i}>(oldValue), (${r}))${n}`;case"mul":return`${a}(bitcast<${i}>(oldValue) * (${r}))${n}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Ol=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r,n=1,o=Math.ceil(O.sizeToDimension(i,i.length-1)/n),u=i[i.length-1],d=O.sizeFromDimension(r,u),p=[{type:12,data:o},{type:12,data:u},{type:12,data:d},...J(e[1].dims,e[2].dims,a)],f=h=>{let g=B("indices",e[1].dataType,e[1].dims.length),y=B("updates",e[2].dataType,e[2].dims.length,n),_=t.reduction!=="none"&&t.reduction!==""?tp("output",e[0].dataType,a.length):Y("output",e[0].dataType,a.length,n);return`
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
    ${zl(t.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:f}},Cf=e=>me({reduction:e.reduction}),If=(e,t)=>{e.compute(Ol(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Rl,Ml,Bl,$a,Nl,Dl,Pl,Ul,Ll,Wl,ql,Fl,va,jl,Vl,Gl,Hl,Kl,Ef,Af,Dg=L(()=>{ie(),oe(),Se(),ue(),Rl=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Ml=(e,t,r)=>{t.every(a=>a>=0&&a<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((a,n)=>i[a]=e[n]),i},Bl=(e,t,r,i,a,n)=>{let[o,u,d]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],p=e[0].dims.length;if(o>0&&e.length>o&&e[o].dims.length>0)e[o].getFloat32Array().forEach(f=>n.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0){if(e[u].getFloat32Array().forEach(f=>i.push(f)),i.length!==0&&i.length!==p&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Rl(i,t),t.axes.length>0&&Ml(i,t.axes,p).forEach((f,h)=>i[h]=f)}if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0&&(e[d].getBigInt64Array().forEach(f=>a.push(Number(f))),a.length!==0&&a.length!==p&&r>=18&&a.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof a<"u"&&i.length>0&&a.length>p)throw new Error("Resize requires only of scales or sizes to be specified")},$a=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,Nl=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${$a("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${$a("xResized","lengthOriginal - 1","lengthResized - 1",t)}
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
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Dl=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Pl=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),a=e.length===0?i:e.slice();return t.length>0?(t.forEach((n,o)=>{i[n]=a[o],i[o+r]=a[t.length+o]}),i):a},Ul=(e,t,r,i)=>{let a=[];if(r.length>0)if(i.length>0){if(e.forEach(n=>a.push(n)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((n,o)=>a[n]=r[o])}else r.forEach(n=>a.push(n));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");a=e.map((n,o)=>Math.round(n*t[o]))}return a},Ll=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(n=>t[n]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(n=>t[n]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let a=e.slice();return r.axes.length>0?(r.axes.forEach(n=>t[n]=i),r.axes.forEach(n=>a[n]=Math.round(e[n]*t[n]))):(t.fill(i,0,t.length),a.forEach((n,o)=>a[o]=Math.round(n*t[o]))),a},Wl=(e,t,r,i,a)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Q("uniforms.scales","i",i)};
        var roi_low = ${Q("uniforms.roi","i",a)};
        var roi_hi = ${Q("uniforms.roi",`i + ${t.length}`,a)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Q("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,ql=(e,t,r,i,a,n,o)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Q("uniforms.scales","i",a)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Q("uniforms.roi","i",n)};
          var roi_hi = ${Q("uniforms.roi",`i + ${r.length}`,n)};
          var input_shape_i = ${Q("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",i.length)};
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
    }`,Fl=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Q("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,va=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",jl=(e,t,r,i,a)=>{let[n,o,u,d]=r.length===2?[-1,0,1,-1]:[0,2,3,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(row, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(col, ${r[u]} - 1))`)};
      ${va(e,d,n,2)}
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
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${n}])`:"0"};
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
    }`},Vl=(e,t,r,i,a,n,o,u,d,p)=>{let f=r.length===2,[h,g]=f?[0,1]:[2,3],y=e.type.value,_=b=>{let x=b===h?"row":"col";return`
      fn ${x}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${y} {
        var output_index = ${t.indicesGet("output_indices",b)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${a[b]},
        ${i[b]}, ${r[b]}, ${n[b]}, ${n[b]} + ${r.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${u} && (originalIdx < 0 || originalIdx > (${r[b]} - 1))) {
          return ${d};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${x}: ${y} = originalIdx + ${y}(i);
          if (${x} < 0 || ${x} >= ${r[b]}) {
            ${p?`coefs[i + 1] = 0.0;
                        continue;`:u?`return ${d};`:`${x} = max(0, min(${x}, ${r[b]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",b,`u32(${x})`)};
          data[i + 1] = ${b===h?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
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
    `},Gl=(e,t,r,i,a)=>{let[n,o,u,d,p]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(depth, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(height, ${r[u]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(width, ${r[d]} - 1))`)};
      ${va(e,p,n,3)}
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
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${n}])`:"0"};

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
    }`},Hl=(e,t,r,i,a,n)=>{let o=e.dims,u=Pl(n,t.axes,o.length),d=Ul(o,i,a,t.axes),p=i.slice();i.length===0&&(p=o.map(($,k)=>$===0?1:d[k]/$),t.keepAspectRatioPolicy!=="stretch"&&(d=Ll(o,p,t)));let f=Y("output",e.dataType,d.length),h=B("input",e.dataType,o.length),g=O.size(d),y=o.length===d.length&&o.every(($,k)=>$===d[k]),_=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=h.type.value,v=$=>`
      ${y?"":`
      ${Nl(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Fl(h,o)};
              ${Dl(t.nearestMode,r,x)};
              ${ql(h,f,o,d,p.length,u.length,_)};
              `;case"linear":return`
              ${Wl(f,o,d,p.length,u.length)};
              ${(()=>{if(o.length===2||o.length===4)return`${jl(h,f,o,_,b)}`;if(o.length===3||o.length===5)return`${Gl(h,f,o,_,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(o.length===2||o.length===4)return`${Vl(h,f,o,d,p,u,t.cubicCoeffA,_,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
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
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${p.length>0?t.mode==="cubic"?p:p.length:""}|${a.length>0?a:""}|${u.length>0?u:""}|${y}|${t.mode==="nearest"?o.length:o}`,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:[{dims:d,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:p},{type:1,data:u},...J(o,d)]})}},Kl=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Ef=(e,t)=>{let r=[],i=[],a=[],n=Kl(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Bl(e.inputs,t,n,r,i,a),e.compute(Hl(e.inputs[0],t,n,r,i,a),{inputs:[0]})},Af=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,a=e.cubicCoeffA,n=e.excludeOutside!==0,o=e.extrapolationValue,u=e.keepAspectRatioPolicy,d=e.mode,p=e.nearestMode===""?"simple":e.nearestMode;return me({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:a,excludeOutside:n,extrapolationValue:o,keepAspectRatioPolicy:u,mode:d,nearestMode:p})}}),Zl,Yl,zf,Pg=L(()=>{ie(),oe(),ue(),Zl=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let a=t.dims[t.dims.length-1],n=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==a)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==n)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==a)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let o=e[3];if(o.dims.length!==1)throw new Error("Beta must be 1D");if(o.dims[o.dims.length-1]!==a)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let o=e[4];if(o.dims.length!==1)throw new Error("Bias must be 1D");if(o.dims[o.dims.length-1]!==a)throw new Error("Bias must have the same hidden size as input")}},Yl=(e,t,r,i)=>{let a=t.simplified,n=e[0].dims,o=O.size(n),u=n,d=o,p=n.slice(-1)[0],f=i?n.slice(0,-1).concat(1):[],h=!a&&e.length>3,g=e.length>4,y=i&&r>1,_=i&&r>2,b=r>3,x=64,v=Te(p),$=[{type:12,data:d},{type:12,data:v},{type:12,data:p},{type:1,data:t.epsilon}],k=C=>{let A=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],E=[B("x",e[0].dataType,e[0].dims,v),B("skip",e[1].dataType,e[1].dims,v),B("gamma",e[2].dataType,e[2].dims,v)];h&&E.push(B("beta",e[3].dataType,e[3].dims,v)),g&&E.push(B("bias",e[4].dataType,e[4].dims,v)),E.push(Y("output",e[0].dataType,u,v)),y&&E.push(Y("mean_output",1,f)),_&&E.push(Y("inv_std_output",1,f)),b&&E.push(Y("input_skip_bias_sum",e[0].dataType,u,v));let z=Ee(e[0].dataType),D=Ee(1,v);return`

      ${C.registerUniforms(A).declareVariables(...E)}
      var<workgroup> sum_shared : array<${D}, ${x}>;
      var<workgroup> sum_squared_shared : array<${D}, ${x}>;

      ${C.mainStart([x,1,1])}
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
          let bias_value = ${g?"bias[offset1d + i]":z+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Ht(z,v,"value")};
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
        let mean = ${$t("sum",v)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${$t("square_sum",v)} / f32(uniforms.hidden_size) ${a?"":"- mean * mean"} + uniforms.epsilon);
        ${y?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${a?"":`- ${z}(mean)`}) *
            ${z}(inv_std_dev) * gamma[offset1d + i]
            ${h?"+ beta[offset1d + i]":""};
        }
      }`},T=[{dims:u,dataType:e[0].dataType}];return r>1&&T.push({dims:f,dataType:1}),r>2&&T.push({dims:f,dataType:1}),r>3&&T.push({dims:n,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${v};${y};${_};${b}`,inputDependencies:e.map((C,A)=>"type")},getShaderSource:k,getRunData:()=>({outputs:T,dispatchGroup:{x:Math.ceil(d/p)},programUniforms:$})}},zf=(e,t)=>{Zl(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Yl(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Xl,fi,Ql,xa,Jl,ed,Of,Rf,Ug=L(()=>{ie(),oe(),Se(),ue(),Xl=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},fi=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Ql=(e,t)=>{if(e.length>1){let r=fi(e,1),i=fi(e,2),a=fi(e,3);return a.length===0&&(a=[...Array(e[0].dims.length).keys()]),me({starts:r,ends:i,axes:a})}else return t},xa=(e,t,r,i,a)=>{let n=e;return e<0&&(n+=r[i[t]]),a[t]<0?Math.max(0,Math.min(n,r[i[t]]-1)):Math.max(0,Math.min(n,r[i[t]]))},Jl=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${Q("uniforms.input_shape","i",r.length)};
            let steps_i = ${Q("uniforms.steps","i",r.length)};
            let signs_i = ${Q("uniforms.signs","i",r.length)};
            let starts_i = ${Q("uniforms.starts","i",r.length)};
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
      }`,ed=(e,t)=>{let r=e[0].dims,i=O.size(r),a=t.axes.length>0?O.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],n=fi(e,4);n.forEach(v=>v!==0||(()=>{throw new Error("step cannot be 0")})),n.length===0&&(n=Array(a.length).fill(1));let o=t.starts.map((v,$)=>xa(v,$,r,a,n)),u=t.ends.map((v,$)=>xa(v,$,r,a,n));if(a.length!==o.length||a.length!==u.length)throw new Error("start, ends and axes should have the same number of elements");if(a.length!==r.length)for(let v=0;v<r.length;++v)a.includes(v)||(o.splice(v,0,0),u.splice(v,0,r[v]),n.splice(v,0,1));let d=n.map(v=>Math.sign(v));n.forEach((v,$,k)=>{if(v<0){let T=(u[$]-o[$])/v,C=o[$],A=C+T*n[$];o[$]=A,u[$]=C,k[$]=-v}});let p=r.slice(0);a.forEach((v,$)=>{p[v]=Math.ceil((u[v]-o[v])/n[v])});let f={dims:p,dataType:e[0].dataType},h=Y("output",e[0].dataType,p.length),g=B("input",e[0].dataType,e[0].dims.length),y=O.size(p),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:o.length},{name:"signs",type:"i32",length:d.length},{name:"steps",type:"u32",length:n.length}],b=[{type:12,data:y},{type:12,data:o},{type:6,data:d},{type:12,data:n},...J(e[0].dims,p)],x=v=>`
      ${v.registerUniforms(_).declareVariables(g,h)}
        ${Jl(g,h,r)}
        ${v.mainStart()}
          ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${h.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${h.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${d.length}_${o.length}_${n.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:b})}},Of=(e,t)=>{Xl(e.inputs,t);let r=Ql(e.inputs,t);e.compute(ed(e.inputs,r),{inputs:[0]})},Rf=e=>{let t=e.starts,r=e.ends,i=e.axes;return me({starts:t,ends:r,axes:i})}}),td,id,Mf,Bf,Lg=L(()=>{ie(),oe(),Se(),vt(),ue(),td=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},id=(e,t)=>{let r=e.inputs[0],i=r.dims,a=O.size(i),n=i.length,o=O.normalizeAxis(t.axis,n),u=o<i.length-1,d,p=[];u?(p=Array.from({length:n},(E,z)=>z),p[o]=n-1,p[n-1]=o,d=e.compute(We(r,p),{inputs:[r],outputs:[-1]})[0]):d=r;let f=d.dims,h=f[n-1],g=a/h,y=Te(h),_=h/y,b=64;g===1&&(b=256);let x=(E,z)=>z===4?`max(max(${E}.x, ${E}.y), max(${E}.z, ${E}.w))`:z===2?`max(${E}.x, ${E}.y)`:z===3?`max(max(${E}.x, ${E}.y), ${E}.z)`:E,v=B("x",d.dataType,d.dims,y),$=Y("result",d.dataType,d.dims,y),k=v.type.value,T=Ee(d.dataType)==="f32"?`var threadMax = ${k}(-3.402823e+38f);`:`var threadMax = ${k}(-65504.0h);`,C=E=>`
      var<workgroup> rowMaxShared : ${k};
      var<workgroup> rowSumShared : ${k};
      var<workgroup> threadShared : array<${k}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${k} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${k}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${E.registerUniform("packedCols","i32").declareVariables(v,$)}
      ${E.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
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
          rowSumShared = ${k}(${$t("threadShared[0]",y)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${k}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,A=e.compute({name:"Softmax",shaderCache:{hint:`${y};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:d.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:_}]}),getShaderSource:C},{inputs:[d],outputs:[u?-1:0]})[0];u&&e.compute(We(A,p),{inputs:[A]})},Mf=(e,t)=>{td(e.inputs),id(e,t)},Bf=e=>me({axis:e.axis})}),Ta,rd,ad,nd,Nf,Wg=L(()=>{ie(),oe(),ue(),Ta=e=>Array.from(e.getBigInt64Array(),Number),rd=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Ta(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},ad=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},nd=(e,t)=>{let r=e[0].dims,i=t??Ta(e[1]),a=ad(r,i),n=O.size(a),o=e[0].dataType,u=B("input",o,r.length),d=Y("output",o,a.length),p=f=>`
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
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},...J(e[0].dims,a)]}),getShaderSource:p}},Nf=e=>{rd(e.inputs),e.compute(nd(e.inputs),{inputs:[0]})}}),sd,od,Df,qg=L(()=>{ie(),oe(),ue(),sd=(e,t,r,i,a)=>{let n=Y("output_data",a,r.length,4),o=B("a_data",t[1].dataType,t[1].dims.length,4),u=B("b_data",t[2].dataType,t[2].dims.length,4),d=B("c_data",t[0].dataType,t[0].dims.length,4),p,f=(h,g,y)=>`select(${g}, ${h}, ${y})`;if(!i)p=n.setByOffset("global_idx",f(o.getByOffset("global_idx"),u.getByOffset("global_idx"),d.getByOffset("global_idx")));else{let h=(g,y,_="")=>{let b=`a_data[index_a${y}][component_a${y}]`,x=`b_data[index_b${y}][component_b${y}]`,v=`bool(c_data[index_c${y}] & (0xffu << (component_c${y} * 8)))`;return`
            let output_indices${y} = ${n.offsetToIndices(`global_idx * 4u + ${y}u`)};
            let offset_a${y} = ${o.broadcastedIndicesToOffset(`output_indices${y}`,n)};
            let offset_b${y} = ${u.broadcastedIndicesToOffset(`output_indices${y}`,n)};
            let offset_c${y} = ${d.broadcastedIndicesToOffset(`output_indices${y}`,n)};
            let index_a${y} = offset_a${y} / 4u;
            let index_b${y} = offset_b${y} / 4u;
            let index_c${y} = offset_c${y} / 4u;
            let component_a${y} = offset_a${y} % 4u;
            let component_b${y} = offset_b${y} % 4u;
            let component_c${y} = offset_c${y} % 4u;
            ${g}[${y}] = ${_}(${f(b,x,v)});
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
        ${e.registerUniform("vec_size","u32").declareVariables(d,o,u,n)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${p}
      }`},od=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,a=e[1].dataType,n=!(O.areEqual(t,r)&&O.areEqual(r,i)),o=t,u=O.size(t);if(n){let p=Zt.calcShape(Zt.calcShape(t,r,!1),i,!1);if(!p)throw new Error("Can't perform where op on the given tensors");o=p,u=O.size(o)}let d=Math.ceil(u/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:p=>sd(p,e,o,n,a),getRunData:()=>({outputs:[{dims:o,dataType:a}],dispatchGroup:{x:Math.ceil(u/64/4)},programUniforms:[{type:12,data:d},...J(i,t,r,o)]})}},Df=e=>{e.compute(od(e.inputs))}}),Pf,Fg=L(()=>{rg(),pn(),ag(),ng(),sg(),og(),ug(),fg(),mg(),gg(),yg(),_g(),wg(),bg(),$g(),vg(),xg(),Tg(),Sg(),kg(),Cg(),Ig(),Eg(),Ag(),zg(),rf(),Og(),Rg(),Mg(),Bg(),Ng(),dn(),Dg(),uf(),Pg(),Ug(),Lg(),sf(),Wg(),vt(),cn(),qg(),Pf=new Map([["Abs",[Ap]],["Acos",[zp]],["Acosh",[Op]],["Add",[cc]],["ArgMax",[kp,Da]],["ArgMin",[Sp,Da]],["Asin",[Rp]],["Asinh",[Mp]],["Atan",[Bp]],["Atanh",[Np]],["Attention",[Cp]],["AveragePool",[yf,gf]],["BatchNormalization",[Ip]],["BiasAdd",[Ep]],["BiasSplitGelu",[pc]],["Cast",[Pp,Dp]],["Ceil",[Lp]],["Clip",[Up]],["Concat",[vc,xc]],["Conv",[Fa,qa]],["ConvTranspose",[Rc,Oc]],["Cos",[Wp]],["Cosh",[qp]],["CumSum",[Mc,Bc]],["DepthToSpace",[Nc,Dc]],["DequantizeLinear",[Tf,Sf]],["Div",[fc]],["Einsum",[Pc,Uc]],["Elu",[Fp,_i]],["Equal",[hc]],["Erf",[jp]],["Exp",[Vp]],["Expand",[Lc]],["FastGelu",[Wc]],["Floor",[Gp]],["FusedConv",[Fa,qa]],["Gather",[Fc,qc]],["GatherElements",[Zc,Kc]],["GatherBlockQuantized",[Gc,Hc]],["GatherND",[jc,Vc]],["Gelu",[Hp]],["Gemm",[Xc,Yc]],["GlobalAveragePool",[wf,_f]],["GlobalMaxPool",[xf,vf]],["Greater",[_c]],["GreaterOrEqual",[bc]],["GridSample",[Qc,Jc]],["GroupQueryAttention",[lf]],["HardSigmoid",[tc,ec]],["InstanceNormalization",[df]],["LayerNormalization",[pf]],["LeakyRelu",[Kp,_i]],["Less",[wc]],["LessOrEqual",[$c]],["Log",[lc]],["MatMul",[cf]],["MatMulNBits",[ff,hf]],["MaxPool",[bf,$f]],["Mul",[mc]],["MultiHeadAttention",[tf,ef]],["Neg",[Yp]],["Not",[Zp]],["Pad",[mf]],["Pow",[gc]],["QuickGelu",[dc,_i]],["Range",[kf]],["Reciprocal",[Xp]],["ReduceMin",[bp]],["ReduceMean",[mp]],["ReduceMax",[wp]],["ReduceSum",[vp]],["ReduceProd",[$p]],["ReduceL1",[gp]],["ReduceL2",[yp]],["ReduceLogSum",[Tp]],["ReduceLogSumExp",[_p]],["ReduceSumSquare",[xp]],["Relu",[Qp]],["Resize",[Ef,Af]],["RotaryEmbedding",[of]],["ScatterND",[If,Cf]],["Sigmoid",[Jp]],["Sin",[ic]],["Sinh",[rc]],["Slice",[Of,Rf]],["SkipLayerNormalization",[zf]],["Split",[af,nf]],["Sqrt",[ac]],["Softmax",[Mf,Bf]],["Sub",[yc]],["Tan",[nc]],["Tanh",[sc]],["ThresholdedRelu",[uc,_i]],["Tile",[Nf]],["Transpose",[rp,ap]],["Where",[Df]]])}),Uf,jg=L(()=>{je(),pt(),ue(),Uf=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,a){at(e.programInfo.name);let n=this.backend.device,o=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let u=[];for(let p of t)u.push({binding:u.length,resource:{buffer:p.buffer}});for(let p of r)u.push({binding:u.length,resource:{buffer:p.buffer}});a&&u.push({binding:u.length,resource:a});let d=n.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:u,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let p={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:d,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(p)}o.setPipeline(e.computePipeline),o.setBindGroup(0,d),o.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Xe(e.programInfo.name)}dispose(){}build(e,t){at(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(p=>{r.features.has(p.feature)&&i.push(`enable ${p.extension};`)});let a=ip(t,this.backend.device.limits),n=e.getShaderSource(a),o=`${i.join(`
`)}
${a.additionalImplementations}
${n}`,u=r.createShaderModule({code:o,label:e.name});ce("verbose",()=>`[WebGPU] ${e.name} shader code: ${o}`);let d=r.createComputePipeline({compute:{module:u,entryPoint:"main"},layout:"auto",label:e.name});return Xe(e.name),{programInfo:e,computePipeline:d,uniformVariablesInfo:a.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,a=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=a&&r<=a&&i<=a)return[t,r,i];let n=t*r*i,o=Math.ceil(Math.sqrt(n));if(o>a){if(o=Math.ceil(Math.cbrt(n)),o>a)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[o,o,o]}else return[o,o,1]}}}),Lf={};Xt(Lf,{WebGpuBackend:()=>Wf});var ud,ld,dd,Wf,Vg=L(()=>{je(),ie(),pt(),Xd(),tg(),Fg(),jg(),ud=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let a=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${a}`);break}case"rank":{let n=e[i].dims.length;r.push(`${a};${n}`);break}case"dims":{let n=e[i].dims.join(",");r.push(`${a};${n}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},ld=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${ud(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},dd=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Wf=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},a=n=>t.features.has(n)&&r.push(n)&&!0;a("chromium-experimental-timestamp-query-inside-passes")||a("timestamp-query"),a("shader-f16"),a("subgroups"),this.device=await t.requestDevice(i),this.adapterInfo=new dd(t.info||await t.requestAdapterInfo()),this.gpuDataManager=ep(this),this.programManager=new Uf(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,sn(e.logLevel,!!e.debug),this.device.onuncapturederror=n=>{n.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${n.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;at(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],n=a.kernelId,o=this.kernels.get(n),u=o.kernelType,d=o.kernelName,p=a.programName,f=a.inputTensorViews,h=a.outputTensorViews,g=t[i*2],y=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=g);let _=Number(g-this.queryTimeBase),b=Number(y-this.queryTimeBase);if(!Number.isSafeInteger(_)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:f.map(x=>({dims:x.dims,dataType:dt(x.dataType)})),outputsMetadata:h.map(x=>({dims:x.dims,dataType:dt(x.dataType)})),kernelId:n,kernelType:u,kernelName:d,programName:p,startTime:_,endTime:b});else{let x="";f.forEach(($,k)=>{x+=`input[${k}]: [${$.dims}] | ${dt($.dataType)}, `});let v="";h.forEach(($,k)=>{v+=`output[${k}]: [${$.dims}] | ${dt($.dataType)}, `}),console.log(`[profiling] kernel "${n}|${u}|${d}|${p}" ${x}${v}start time: ${_} ns, execution time: ${b-_} ns`)}Yi("GPU",`${p}::${g}::${y}`)}e.unmap(),this.pendingQueries.delete(e)}),Xe()}run(e,t,r,i,a,n){at(e.name);let o=[];for(let $=0;$<t.length;++$){let k=t[$].data;if(k===0)continue;let T=this.gpuDataManager.get(k);if(!T)throw new Error(`no GPU data for input: ${k}`);o.push(T)}let{outputs:u,dispatchGroup:d,programUniforms:p}=e.getRunData(t),f=r.length===0?u.map(($,k)=>k):r;if(f.length!==u.length)throw new Error(`Output size ${f.length} must be equal to ${u.length}.`);let h=[],g=[];for(let $=0;$<u.length;++$){if(!Number.isInteger(f[$])||f[$]<-3||f[$]>=n)throw new Error(`Invalid output index: ${f[$]}`);if(f[$]===-3)continue;let k=f[$]===-1,T=f[$]===-2,C=k||T?a(u[$].dataType,u[$].dims):i(f[$],u[$].dataType,u[$].dims);if(h.push(C),C.data===0)continue;let A=this.gpuDataManager.get(C.data);if(!A)throw new Error(`no GPU data for output: ${C.data}`);if(k&&this.temporaryData.push(A),T){let E=this.kernelPersistentData.get(this.currentKernelId);E||(E=[],this.kernelPersistentData.set(this.currentKernelId,E)),E.push(A)}g.push(A)}if(o.length!==t.length||g.length!==h.length){if(g.length===0)return Xe(e.name),h;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let y;if(p){let $=0,k=[];p.forEach(E=>{let z=typeof E.data=="number"?[E.data]:E.data;if(z.length===0)return;let D=E.type===10?2:4,F,V;E.type===10?(V=z.length>4?16:z.length>2?8:z.length*D,F=z.length>4?16:D*z.length):(V=z.length<=2?z.length*D:16,F=16),$=Math.ceil($/V)*V,k.push($);let X=E.type===10?8:4;$+=z.length>4?Math.ceil(z.length/X)*F:z.length*D});let T=16;$=Math.ceil($/T)*T;let C=new ArrayBuffer($);p.forEach((E,z)=>{let D=k[z],F=typeof E.data=="number"?[E.data]:E.data;if(E.type===6)new Int32Array(C,D,F.length).set(F);else if(E.type===12)new Uint32Array(C,D,F.length).set(F);else if(E.type===10)new Uint16Array(C,D,F.length).set(F);else if(E.type===1)new Float32Array(C,D,F.length).set(F);else throw new Error(`Unsupported uniform type: ${dt(E.type)}`)});let A=this.gpuDataManager.create($,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(A.buffer,0,C,0,$),this.gpuDataManager.release(A.id),y={offset:0,size:$,buffer:A.buffer}}let _=this.programManager.normalizeDispatchGroupSize(d),b=_[1]===1&&_[2]===1,x=ld(e,t,b),v=this.programManager.getArtifact(x);if(v||(v=this.programManager.build(e,_),this.programManager.setArtifact(x,v),ce("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),p&&v.uniformVariablesInfo){if(p.length!==v.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${v.uniformVariablesInfo.length}, got ${p.length} in program "${v.programInfo.name}".`);for(let $=0;$<p.length;$++){let k=p[$],T=k.type,C=typeof k.data=="number"?1:k.data.length,[A,E]=v.uniformVariablesInfo[$];if(T!==A||C!==E)throw new Error(`Uniform variable ${$} mismatch: expect type ${A} with size ${E}, got type ${T} with size ${C} in program "${v.programInfo.name}".`)}}if(ce("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let $={kernelId:this.currentKernelId,programName:v.programInfo.name,inputTensorViews:t,outputTensorViews:h};this.pendingKernels.push($),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push($)}return this.programManager.run(v,o,g,_,y),Xe(e.name),h}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let a=Pf.get(e);if(!a)throw new Error(`kernel not implemented: ${e}`);let n={kernelType:e,kernelName:i,kernelEntry:a[0],attributes:[a[1],r]};this.kernels.set(t,n)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let a=i.kernelType,n=i.kernelName,o=i.kernelEntry,u=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${a}] ${n}" is not allowed to be called recursively`);this.currentKernelId=e,u[0]&&(u[1]=u[0](u[1]),u[0]=void 0),ce("info",()=>`[WebGPU] Start to run kernel "[${a}] ${n}"...`);let d=this.env.debug;this.temporaryData=[];try{return d&&this.device.pushErrorScope("validation"),o(t,u[1]),0}catch(p){return r.push(Promise.resolve(`[WebGPU] Kernel "[${a}] ${n}" failed. ${p}`)),1}finally{d&&r.push(this.device.popErrorScope().then(p=>p?`GPU validation error for kernel "[${a}] ${n}": ${p.message}`:null));for(let p of this.temporaryData)this.gpuDataManager.release(p.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let a=this.sessionExternalDataMapping.get(e);a||(a=new Map,this.sessionExternalDataMapping.set(e,a));let n=a.get(t),o=this.gpuDataManager.registerExternalBuffer(r,i,n);return a.set(t,[o,r]),o}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await Ma(this,e,t);return on(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ce("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ce("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ce("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let a=this.getComputePassEncoder(),n=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),a.setPipeline(n.computePipeline),a.setBindGroup(0,n.bindGroup),a.dispatchWorkgroups(...n.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),qf={};Xt(qf,{init:()=>Ff});var ji,pd,Ff,Gg=L(()=>{ie(),pt(),oe(),eg(),ji=class jf{constructor(t,r,i,a){this.module=t,this.dataType=r,this.data=i,this.dims=a}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new jf(this.module,this.dataType,this.data,t)}},pd=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let i=e.PTR_SIZE,a=r/e.PTR_SIZE,n=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*a++,n));let o=Number(e.getValue(i*a++,n));this.outputCount=Number(e.getValue(i*a++,n)),this.customDataOffset=Number(e.getValue(i*a++,"*")),this.customDataSize=Number(e.getValue(i*a++,n));let u=[];for(let d=0;d<o;d++){let p=Number(e.getValue(i*a++,n)),f=Number(e.getValue(i*a++,"*")),h=Number(e.getValue(i*a++,n)),g=[];for(let y=0;y<h;y++)g.push(Number(e.getValue(i*a++,n)));u.push(new ji(e,p,f,g))}this.inputs=u}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(o=>typeof o=="number"?this.inputs[o]:o)??this.inputs,i=t?.outputs??[],a=(o,u,d)=>new ji(this.module,u,this.output(o,d),d),n=(o,u)=>{let d=Rt(o,u);if(!d)throw new Error(`Unsupported data type: ${o}`);let p=d>0?this.backend.gpuDataManager.create(d).id:0;return new ji(this.module,o,p,u)};return this.backend.run(e,r,i,a,n,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,a=i===4?"i32":"i64",n=this.module.stackAlloc((1+t.length)*i);this.module.setValue(n,t.length,a);for(let o=0;o<t.length;o++)this.module.setValue(n+i*(o+1),t[o],a);return this.module._JsepOutput(this.opKernelContext,e,n)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},Ff=async(e,t,r,i)=>{let a=t.jsepInit;if(!a)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let n=(Vg(),$i(Lf)).WebGpuBackend,o=new n;await o.initialize(r,i),a("webgpu",[o,u=>o.alloc(Number(u)),u=>o.free(u),(u,d,p,f=!1)=>{if(f)ce("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(u)}, dst=${Number(d)}, size=${Number(p)}`),o.memcpy(Number(u),Number(d));else{ce("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(u)}, gpuDataId=${Number(d)}, size=${Number(p)}`);let h=t.HEAPU8.subarray(Number(u>>>0),Number(u>>>0)+Number(p));o.upload(Number(d),h)}},async(u,d,p)=>{ce("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${u}, dataOffset=${d}, size=${p}`),await o.download(Number(u),()=>t.HEAPU8.subarray(Number(d)>>>0,Number(d+p)>>>0))},(u,d,p)=>o.createKernel(u,Number(d),p,t.UTF8ToString(t._JsepGetNodeName(Number(d)))),u=>o.releaseKernel(u),(u,d,p,f)=>{ce("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${p}, kernel=${u}, contextDataOffset=${d}`);let h=new pd(t,o,Number(d));return o.computeKernel(Number(u),h,f)},()=>o.captureBegin(),()=>o.captureEnd(),()=>o.replay()])}else{let n=new Jd(r);a("webnn",[n,()=>n.reserveTensorId(),o=>n.releaseTensorId(o),async(o,u,d,p,f)=>n.ensureTensor(o,u,d,p,f),(o,u)=>{n.uploadTensor(o,u)},async(o,u)=>n.downloadTensor(o,u),(o,u)=>n.registerMLContext(o,u),!!r.trace])}}}),cd,_n,wn,_t,fd,Sa,rr,bn,$n,ka,vn,xn,Tn,Vf=L(()=>{je(),Xm(),Qm(),ie(),Ut(),tn(),Hd(),cd=(e,t)=>{be()._OrtInit(e,t)!==0&&ye("Can't initialize onnxruntime.")},_n=async e=>{cd(e.wasm.numThreads,Qi(e.logLevel))},wn=async(e,t)=>{be().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let a=e.webgpu.forceFallbackAdapter;if(a!==void 0&&typeof a!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${a}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:a}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let i=(Gg(),$i(qf)).init;t==="webgpu"&&await i("webgpu",be(),e,r),t==="webnn"&&await i("webnn",be(),e)}},_t=new Map,fd=e=>{let t=be(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,a,a+i)!==0&&ye("Can't get session input/output count.");let n=i===4?"i32":"i64";return[Number(t.getValue(a,n)),Number(t.getValue(a+i,n))]}finally{t.stackRestore(r)}},Sa=(e,t)=>{let r=be(),i=r.stackSave(),a=0;try{let n=r.PTR_SIZE,o=r.stackAlloc(2*n);r._OrtGetInputOutputMetadata(e,t,o,o+n)!==0&&ye("Can't get session input/output metadata.");let u=Number(r.getValue(o,"*"));a=Number(r.getValue(o+n,"*"));let d=r.HEAP32[a/4];if(d===0)return[u,0];let p=r.HEAPU32[a/4+1],f=[];for(let h=0;h<p;h++){let g=Number(r.getValue(a+8+h*n,"*"));f.push(g!==0?r.UTF8ToString(g):Number(r.getValue(a+8+(h+p)*n,"*")))}return[u,d,f]}finally{r.stackRestore(i),a!==0&&r._OrtFree(a)}},rr=e=>{let t=be(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},bn=async(e,t)=>{let r,i,a=be();Array.isArray(e)?[r,i]=e:e.buffer===a.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=rr(e);let n=0,o=0,u=0,d=[],p=[],f=[];try{if([o,d]=await Gd(t),t?.externalData&&a.mountExternalData){let T=[];for(let C of t.externalData){let A=typeof C=="string"?C:C.path;T.push(nn(typeof C=="string"?C:C.data).then(E=>{a.mountExternalData(A,E)}))}await Promise.all(T)}for(let T of t?.executionProviders??[])if((typeof T=="string"?T:T.name)==="webnn"){if(a.shouldTransferToMLTensor=!1,typeof T!="string"){let C=T,A=C?.context,E=C?.gpuDevice,z=C?.deviceType,D=C?.powerPreference;A?a.currentContext=A:E?a.currentContext=await a.webnnCreateMLContext(E):a.currentContext=await a.webnnCreateMLContext({deviceType:z,powerPreference:D})}else a.currentContext=await a.webnnCreateMLContext();break}n=await a._OrtCreateSession(r,i,o),a.webgpuOnCreateSession?.(n),n===0&&ye("Can't create a session."),a.jsepOnCreateSession?.(),a.currentContext&&(a.webnnRegisterMLContext(n,a.currentContext),a.currentContext=void 0,a.shouldTransferToMLTensor=!0);let[h,g]=fd(n),y=!!t?.enableGraphCapture,_=[],b=[],x=[],v=[],$=[];for(let T=0;T<h;T++){let[C,A,E]=Sa(n,T);C===0&&ye("Can't get an input name."),p.push(C);let z=a.UTF8ToString(C);_.push(z),x.push(A===0?{name:z,isTensor:!1}:{name:z,isTensor:!0,type:dt(A),shape:E})}for(let T=0;T<g;T++){let[C,A,E]=Sa(n,T+h);C===0&&ye("Can't get an output name."),f.push(C);let z=a.UTF8ToString(C);b.push(z),v.push(A===0?{name:z,isTensor:!1}:{name:z,isTensor:!0,type:dt(A),shape:E});{if(y&&t?.preferredOutputLocation===void 0){$.push("gpu-buffer");continue}let D=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[z]??"cpu",F=a.webnnIsGraphOutput;if(D==="cpu"&&F&&F(n,z)){$.push("ml-tensor-cpu-output");continue}if(D!=="cpu"&&D!=="cpu-pinned"&&D!=="gpu-buffer"&&D!=="ml-tensor")throw new Error(`Not supported preferred output location: ${D}.`);if(y&&D!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${D}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);$.push(D)}}let k=null;return $.some(T=>T==="gpu-buffer"||T==="ml-tensor"||T==="ml-tensor-cpu-output")&&(u=a._OrtCreateBinding(n),u===0&&ye("Can't create IO binding."),k={handle:u,outputPreferredLocations:$,outputPreferredLocationsEncoded:$.map(T=>T==="ml-tensor-cpu-output"?"ml-tensor":T).map(T=>Oa(T))}),_t.set(n,[n,p,f,k,y,!1]),[n,_,b,x,v]}catch(h){throw p.forEach(g=>a._OrtFree(g)),f.forEach(g=>a._OrtFree(g)),u!==0&&a._OrtReleaseBinding(u)!==0&&ye("Can't release IO binding."),n!==0&&a._OrtReleaseSession(n)!==0&&ye("Can't release session."),h}finally{a._free(r),o!==0&&a._OrtReleaseSessionOptions(o)!==0&&ye("Can't release session options."),d.forEach(h=>a._free(h)),a.unmountExternalData?.()}},$n=e=>{let t=be(),r=_t.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,a,n,o,u]=r;o&&(u&&t._OrtClearBoundOutputs(o.handle)!==0&&ye("Can't clear bound outputs."),t._OrtReleaseBinding(o.handle)!==0&&ye("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),a.forEach(d=>t._OrtFree(d)),n.forEach(d=>t._OrtFree(d)),t._OrtReleaseSession(i)!==0&&ye("Can't release session."),_t.delete(e)},ka=async(e,t,r,i,a,n,o=!1)=>{if(!e){t.push(0);return}let u=be(),d=u.PTR_SIZE,p=e[0],f=e[1],h=e[3],g=h,y,_;if(p==="string"&&(h==="gpu-buffer"||h==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(o&&h!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${n} when enableGraphCapture is true.`);if(h==="gpu-buffer"){let v=e[2].gpuBuffer;_=Rt(Ot(p),f);{let $=u.jsepRegisterBuffer;if(!$)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');y=$(i,n,v,_)}}else if(h==="ml-tensor"){let v=e[2].mlTensor;_=Rt(Ot(p),f);let $=u.webnnRegisterMLTensor;if(!$)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');y=$(i,v,Ot(p),f)}else{let v=e[2];if(Array.isArray(v)){_=d*v.length,y=u._malloc(_),r.push(y);for(let $=0;$<v.length;$++){if(typeof v[$]!="string")throw new TypeError(`tensor data at index ${$} is not a string`);u.setValue(y+$*d,Ye(v[$],r),"*")}}else{let $=u.webnnIsGraphInput,k=u.webnnIsGraphOutput;if(p!=="string"&&$&&k){let T=u.UTF8ToString(a);if($(i,T)||k(i,T)){let C=Ot(p);_=Rt(C,f),g="ml-tensor";let A=u.webnnCreateTemporaryTensor,E=u.webnnUploadTensor;if(!A||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let z=await A(i,C,f);E(z,new Uint8Array(v.buffer,v.byteOffset,v.byteLength)),y=z}else _=v.byteLength,y=u._malloc(_),r.push(y),u.HEAPU8.set(new Uint8Array(v.buffer,v.byteOffset,_),y)}else _=v.byteLength,y=u._malloc(_),r.push(y),u.HEAPU8.set(new Uint8Array(v.buffer,v.byteOffset,_),y)}}let b=u.stackSave(),x=u.stackAlloc(4*f.length);try{f.forEach(($,k)=>u.setValue(x+k*d,$,d===4?"i32":"i64"));let v=u._OrtCreateTensor(Ot(p),y,_,x,f.length,Oa(g));v===0&&ye(`Can't create tensor for input/output. session=${i}, index=${n}.`),t.push(v)}finally{u.stackRestore(b)}},vn=async(e,t,r,i,a,n)=>{let o=be(),u=o.PTR_SIZE,d=_t.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],f=d[1],h=d[2],g=d[3],y=d[4],_=d[5],b=t.length,x=i.length,v=0,$=[],k=[],T=[],C=[],A=o.stackSave(),E=o.stackAlloc(b*u),z=o.stackAlloc(b*u),D=o.stackAlloc(x*u),F=o.stackAlloc(x*u);try{[v,$]=Vd(n),Mt("wasm prepareInputOutputTensor");for(let j=0;j<b;j++)await ka(r[j],k,C,e,f[t[j]],t[j],y);for(let j=0;j<x;j++)await ka(a[j],T,C,e,h[i[j]],b+i[j],y);Bt("wasm prepareInputOutputTensor");for(let j=0;j<b;j++)o.setValue(E+j*u,k[j],"*"),o.setValue(z+j*u,f[t[j]],"*");for(let j=0;j<x;j++)o.setValue(D+j*u,T[j],"*"),o.setValue(F+j*u,h[i[j]],"*");if(g&&!_){let{handle:j,outputPreferredLocations:se,outputPreferredLocationsEncoded:K}=g;if(f.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${f.length}).`);Mt("wasm bindInputsOutputs");for(let H=0;H<b;H++){let ne=t[H];await o._OrtBindInput(j,f[ne],k[H])!==0&&ye(`Can't bind input[${H}] for session=${e}.`)}for(let H=0;H<x;H++){let ne=i[H];a[H]?.[3]?o._OrtBindOutput(j,h[ne],T[H],0)!==0&&ye(`Can't bind pre-allocated output[${H}] for session=${e}.`):o._OrtBindOutput(j,h[ne],0,K[ne])!==0&&ye(`Can't bind output[${H}] to ${se[H]} for session=${e}.`)}Bt("wasm bindInputsOutputs"),_t.set(e,[p,f,h,g,y,!0])}o.jsepOnRunStart?.(p),o.webnnOnRunStart?.(p);let V;g?V=await o._OrtRunWithBinding(p,g.handle,x,D,v):V=await o._OrtRun(p,z,E,b,F,x,D,v),V!==0&&ye("failed to call OrtRun().");let X=[],re=[];Mt("wasm ProcessOutputTensor");for(let j=0;j<x;j++){let se=Number(o.getValue(D+j*u,"*"));if(se===T[j]){X.push(a[j]);continue}let K=o.stackSave(),H=o.stackAlloc(4*u),ne=!1,G,ge=0;try{o._OrtGetTensorData(se,H,H+u,H+2*u,H+3*u)!==0&&ye(`Can't access output tensor data on index ${j}.`);let U=u===4?"i32":"i64",q=Number(o.getValue(H,U));ge=o.getValue(H+u,"*");let ee=o.getValue(H+u*2,"*"),pe=Number(o.getValue(H+u*3,U)),N=[];for(let _e=0;_e<pe;_e++)N.push(Number(o.getValue(ee+_e*u,U)));o._OrtFree(ee)!==0&&ye("Can't free memory for tensor dims.");let de=N.reduce((_e,we)=>_e*we,1);G=dt(q);let De=g?.outputPreferredLocations[i[j]];if(G==="string"){if(De==="gpu-buffer"||De==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let _e=[];for(let we=0;we<de;we++){let ve=o.getValue(ge+we*u,"*"),xt=o.getValue(ge+(we+1)*u,"*"),Qt=we===de-1?void 0:xt-ve;_e.push(o.UTF8ToString(ve,Qt))}X.push([G,N,_e,"cpu"])}else if(De==="gpu-buffer"&&de>0){let _e=o.jsepGetBuffer;if(!_e)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let we=_e(ge),ve=Rt(q,de);if(ve===void 0||!rn(G))throw new Error(`Unsupported data type: ${G}`);ne=!0,X.push([G,N,{gpuBuffer:we,download:o.jsepCreateDownloader(we,ve,G),dispose:()=>{o._OrtReleaseTensor(se)!==0&&ye("Can't release tensor.")}},"gpu-buffer"])}else if(De==="ml-tensor"&&de>0){let _e=o.webnnEnsureTensor,we=o.webnnIsGraphInputOutputTypeSupported;if(!_e||!we)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Rt(q,de)===void 0||!an(G))throw new Error(`Unsupported data type: ${G}`);if(!we(e,G,!1))throw new Error(`preferredLocation "ml-tensor" for ${G} output is not supported by current WebNN Context.`);let ve=await _e(e,ge,q,N,!1);ne=!0,X.push([G,N,{mlTensor:ve,download:o.webnnCreateMLTensorDownloader(ge,G),dispose:()=>{o.webnnReleaseTensorId(ge),o._OrtReleaseTensor(se)}},"ml-tensor"])}else if(De==="ml-tensor-cpu-output"&&de>0){let _e=o.webnnCreateMLTensorDownloader(ge,G)(),we=X.length;ne=!0,re.push((async()=>{let ve=[we,await _e];return o.webnnReleaseTensorId(ge),o._OrtReleaseTensor(se),ve})()),X.push([G,N,[],"cpu"])}else{let _e=sr(G),we=new _e(de);new Uint8Array(we.buffer,we.byteOffset,we.byteLength).set(o.HEAPU8.subarray(ge,ge+we.byteLength)),X.push([G,N,we,"cpu"])}}finally{o.stackRestore(K),G==="string"&&ge&&o._free(ge),ne||o._OrtReleaseTensor(se)}}g&&!y&&(o._OrtClearBoundOutputs(g.handle)!==0&&ye("Can't clear bound outputs."),_t.set(e,[p,f,h,g,y,!1]));for(let[j,se]of await Promise.all(re))X[j][2]=se;return Bt("wasm ProcessOutputTensor"),X}finally{o.webnnOnRunEnd?.(p),o.stackRestore(A),k.forEach(V=>o._OrtReleaseTensor(V)),T.forEach(V=>o._OrtReleaseTensor(V)),C.forEach(V=>o._free(V)),v!==0&&o._OrtReleaseRunOptions(v),$.forEach(V=>o._free(V))}},xn=e=>{let t=be(),r=_t.get(e);if(!r)throw new Error("invalid session id");let i=r[0],a=t._OrtEndProfiling(i);a===0&&ye("Can't get an profile file name."),t._OrtFree(a)},Tn=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),wt,Fe,qt,hi,mi,Vi,Ca,Gi,Et,At,hd,Gf,Hf,Kf,Zf,Yf,Xf,Qf,Jf=L(()=>{je(),Vf(),Ut(),Ja(),wt=()=>!!$e.wasm.proxy&&typeof document<"u",qt=!1,hi=!1,mi=!1,Gi=new Map,Et=(e,t)=>{let r=Gi.get(e);r?r.push(t):Gi.set(e,[t])},At=()=>{if(qt||!hi||mi||!Fe)throw new Error("worker not ready")},hd=e=>{switch(e.data.type){case"init-wasm":qt=!1,e.data.err?(mi=!0,Ca[1](e.data.err)):(hi=!0,Ca[0]()),Vi&&(URL.revokeObjectURL(Vi),Vi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Gi.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},Gf=async()=>{if(!hi){if(qt)throw new Error("multiple calls to 'initWasm()' detected.");if(mi)throw new Error("previous call to 'initWasm()' failed.");if(qt=!0,wt())return new Promise((e,t)=>{Fe?.terminate(),Fd().then(([r,i])=>{try{Fe=i,Fe.onerror=n=>t(n),Fe.onmessage=hd,Ca=[e,t];let a={type:"init-wasm",in:$e};!a.in.wasm.wasmPaths&&(r||za)&&(a.in.wasm.wasmPaths={wasm:new URL("/ai/nadha/assets/ort-wasm-simd-threaded.jsep-BGTZ4Y7F.wasm",import.meta.url).href}),Fe.postMessage(a),Vi=r}catch(a){t(a)}},t)});try{await en($e.wasm),await _n($e),hi=!0}catch(e){throw mi=!0,e}finally{qt=!1}}},Hf=async e=>{if(wt())return At(),new Promise((t,r)=>{Et("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:$e}};Fe.postMessage(i)});await wn($e,e)},Kf=async e=>wt()?(At(),new Promise((t,r)=>{Et("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};Fe.postMessage(i,[e.buffer])})):rr(e),Zf=async(e,t)=>{if(wt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return At(),new Promise((r,i)=>{Et("create",[r,i]);let a={type:"create",in:{model:e,options:{...t}}},n=[];e instanceof Uint8Array&&n.push(e.buffer),Fe.postMessage(a,n)})}else return bn(e,t)},Yf=async e=>{if(wt())return At(),new Promise((t,r)=>{Et("release",[t,r]);let i={type:"release",in:e};Fe.postMessage(i)});$n(e)},Xf=async(e,t,r,i,a,n)=>{if(wt()){if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(a.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return At(),new Promise((o,u)=>{Et("run",[o,u]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:i,options:n}};Fe.postMessage(p,Tn(d))})}else return vn(e,t,r,i,a,n)},Qf=async e=>{if(wt())return At(),new Promise((t,r)=>{Et("end-profiling",[t,r]);let i={type:"end-profiling",in:e};Fe.postMessage(i)});xn(e)}}),Ia,md,eh,Hg=L(()=>{je(),Jf(),ie(),Qa(),Hd(),Ia=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},md=e=>{switch(e[3]){case"cpu":return new Ie(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!rn(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:a}=e[2];return Ie.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:a})}case"ml-tensor":{let t=e[0];if(!an(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:a}=e[2];return Ie.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:a})}default:throw new Error(`invalid data location: ${e[3]}`)}},eh=class{async fetchModelAndCopyToWasmMemory(e){return Kf(await nn(e))}async loadModel(e,t){at();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Zf(r,t),Xe()}async dispose(){return Yf(this.sessionId)}async run(e,t,r){at();let i=[],a=[];Object.entries(e).forEach(h=>{let g=h[0],y=h[1],_=this.inputNames.indexOf(g);if(_===-1)throw new Error(`invalid input '${g}'`);i.push(y),a.push(_)});let n=[],o=[];Object.entries(t).forEach(h=>{let g=h[0],y=h[1],_=this.outputNames.indexOf(g);if(_===-1)throw new Error(`invalid output '${g}'`);n.push(y),o.push(_)});let u=i.map((h,g)=>Ia(h,()=>`input "${this.inputNames[a[g]]}"`)),d=n.map((h,g)=>h?Ia(h,()=>`output "${this.outputNames[o[g]]}"`):null),p=await Xf(this.sessionId,a,u,o,d,r),f={};for(let h=0;h<p.length;h++)f[this.outputNames[o[h]]]=n[h]??md(p[h]);return Xe(),f}startProfiling(){}endProfiling(){Qf(this.sessionId)}}}),th={};Xt(th,{OnnxruntimeWebAssemblyBackend:()=>Ga,initializeFlags:()=>Va,wasmBackend:()=>ih});var Va,Ga,ih,Kg=L(()=>{je(),Jf(),Hg(),Va=()=>{(typeof $e.wasm.initTimeout!="number"||$e.wasm.initTimeout<0)&&($e.wasm.initTimeout=0);let e=$e.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),$e.wasm.simd=!1),typeof $e.wasm.proxy!="boolean"&&($e.wasm.proxy=!1),typeof $e.wasm.trace!="boolean"&&($e.wasm.trace=!1),typeof $e.wasm.numThreads!="number"||!Number.isInteger($e.wasm.numThreads)||$e.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)$e.wasm.numThreads=1;else{let t=typeof navigator>"u"?Rm("node:os").cpus().length:navigator.hardwareConcurrency;$e.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Ga=class{async init(e){Va(),await Gf(),await Hf(e)}async createInferenceSessionHandler(e,t){let r=new eh;return await r.loadModel(e,t),r}},ih=new Ga});je();je();je();var Zg="1.23.2";{let e=(Kg(),$i(th)).wasmBackend;Gt("webgpu",e,5),Gt("webnn",e,5),Gt("cpu",e,10),Gt("wasm",e,10)}Object.defineProperty($e.versions,"web",{value:Zg,enumerable:!0});/**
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
 */const rh=["en","ko","es","pt","fr"];function Yg(e){return rh.includes(e)}class Xg{constructor(t){this.indexer=t}call(t,r){const i=t.map((d,p)=>this.preprocessText(d,r[p])),a=i.map(d=>d.length),n=Math.max(...a),o=i.map(d=>{const p=new Array(n).fill(0);for(let f=0;f<d.length;f++){const h=d.codePointAt(f);p[f]=h<this.indexer.length?this.indexer[h]:-1}return p}),u=this.getTextMask(a);return{textIds:o,textMask:u}}preprocessText(t,r){t=t.normalize("NFKD");const i=/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]+/gu;t=t.replace(i,"");const a={"–":"-","‑":"-","—":"-",_:" ","“":'"',"”":'"',"‘":"'","’":"'","´":"'","`":"'","[":" ","]":" ","|":" ","/":" ","#":" ","→":" ","←":" "};for(const[o,u]of Object.entries(a))t=t.replaceAll(o,u);t=t.replace(/[♥☆♡©\\]/g,"");const n={"@":" at ","e.g.,":"for example, ","i.e.,":"that is, "};for(const[o,u]of Object.entries(n))t=t.replaceAll(o,u);for(t=t.replace(/ ,/g,","),t=t.replace(/ \./g,"."),t=t.replace(/ !/g,"!"),t=t.replace(/ \?/g,"?"),t=t.replace(/ ;/g,";"),t=t.replace(/ :/g,":"),t=t.replace(/ '/g,"'");t.includes('""');)t=t.replace('""','"');for(;t.includes("''");)t=t.replace("''","'");for(;t.includes("``");)t=t.replace("``","`");if(t=t.replace(/\s+/g," ").trim(),/[.!?;:,'\"')\]}…。」』】〉》›»]$/.test(t)||(t+="."),!Yg(r))throw new Error(`Invalid language: ${r}. Available: ${rh.join(", ")}`);return t=`<${r}>${t}</${r}>`,t}getTextMask(t){const r=Math.max(...t);return this.lengthToMask(t,r)}lengthToMask(t,r=null){const i=r||Math.max(...t);return t.map(a=>{const n=new Array(i).fill(0);for(let o=0;o<Math.min(a,i);o++)n[o]=1;return[n]})}}class Qg{constructor(t,r){this.ttl=t,this.dp=r}}class Jg{constructor(t,r,i,a,n,o){this.cfgs=t,this.textProcessor=r,this.dpOrt=i,this.textEncOrt=a,this.vectorEstOrt=n,this.vocoderOrt=o,this.sampleRate=t.ae.sample_rate}async _infer(t,r,i,a,n=1.05,o=null){const u=t.length,{textIds:d,textMask:p}=this.textProcessor.call(t,r),f=new BigInt64Array(d.flat().map(K=>BigInt(K))),h=[u,d[0].length],g=new Ie("int64",f,h),y=new Float32Array(p.flat(2)),_=[u,1,p[0][0].length],b=new Ie("float32",y,_),x=await this.dpOrt.run({text_ids:g,style_dp:i.dp,text_mask:b}),v=Array.from(x.duration.data);for(let K=0;K<v.length;K++)v[K]/=n;const k=(await this.textEncOrt.run({text_ids:g,style_ttl:i.ttl,text_mask:b})).text_emb;let{xt:T,latentMask:C}=this.sampleNoisyLatent(v,this.sampleRate,this.cfgs.ae.base_chunk_size,this.cfgs.ttl.chunk_compress_factor,this.cfgs.ttl.latent_dim);const A=new Float32Array(C.flat(2)),E=[u,1,C[0][0].length],z=new Ie("float32",A,E),D=new Float32Array(u).fill(a),F=new Ie("float32",D,[u]);for(let K=0;K<a;K++){o&&o(K+1,a);const H=new Float32Array(u).fill(K),ne=new Ie("float32",H,[u]),G=new Float32Array(T.flat(2)),ge=[u,T[0].length,T[0][0].length],U=new Ie("float32",G,ge),q=await this.vectorEstOrt.run({noisy_latent:U,text_emb:k,style_ttl:i.ttl,latent_mask:z,text_mask:b,current_step:ne,total_step:F}),ee=Array.from(q.denoised_latent.data),pe=T[0].length,N=T[0][0].length;T=[];let de=0;for(let De=0;De<u;De++){const _e=[];for(let we=0;we<pe;we++){const ve=[];for(let xt=0;xt<N;xt++)ve.push(ee[de++]);_e.push(ve)}T.push(_e)}}const V=new Float32Array(T.flat(2)),X=[u,T[0].length,T[0][0].length],re=new Ie("float32",V,X),j=await this.vocoderOrt.run({latent:re});return{wav:Array.from(j.wav_tts.data),duration:v}}async call(t,r,i,a,n=1.05,o=.3,u=null){if(i.ttl.dims[0]!==1)throw new Error("Single speaker text to speech only supports single style");const p=ny(t,r==="ko"?120:300),f=new Array(p.length).fill(r);let h=[],g=0;for(let y=0;y<p.length;y++){const{wav:_,duration:b}=await this._infer([p[y]],[f[y]],i,a,n,u);if(h.length===0)h=_,g=b[0];else{const x=Math.floor(o*this.sampleRate),v=new Array(x).fill(0);h=[...h,...v,..._],g+=b[0]+o}}return{wav:h,duration:[g]}}async batch(t,r,i,a,n=1.05,o=null){return await this._infer(t,r,i,a,n,o)}sampleNoisyLatent(t,r,i,a,n){const o=t.length,u=Math.max(...t),d=Math.floor(u*r),p=t.map(x=>Math.floor(x*r)),f=i*a,h=Math.floor((d+f-1)/f),g=n*a,y=[];for(let x=0;x<o;x++){const v=[];for(let $=0;$<g;$++){const k=[];for(let T=0;T<h;T++){const C=Math.max(1e-4,Math.random()),A=Math.random(),E=Math.sqrt(-2*Math.log(C))*Math.cos(2*Math.PI*A);k.push(E)}v.push(k)}y.push(v)}const _=p.map(x=>Math.floor((x+f-1)/f)),b=this.lengthToMask(_,h);for(let x=0;x<o;x++)for(let v=0;v<g;v++)for(let $=0;$<h;$++)y[x][v][$]*=b[x][0][$];return{xt:y,latentMask:b}}lengthToMask(t,r=null){const i=r||Math.max(...t);return t.map(a=>{const n=new Array(i).fill(0);for(let o=0;o<Math.min(a,i);o++)n[o]=1;return[n]})}}async function ey(e,t=!1){const r=e.length,a=await(await fetch(e[0])).json(),n=a.style_ttl.dims,o=a.style_dp.dims,u=n[1],d=n[2],p=o[1],f=o[2],h=r*u*d,g=r*p*f,y=new Float32Array(h),_=new Float32Array(g);for(let k=0;k<r;k++){const C=await(await fetch(e[k])).json(),A=C.style_ttl.data.flat(1/0),E=k*u*d;y.set(A,E);const z=C.style_dp.data.flat(1/0),D=k*p*f;_.set(z,D)}const b=[r,u,d],x=[r,p,f],v=new Ie("float32",y,b),$=new Ie("float32",_,x);return t&&console.log(`Loaded ${r} voice styles`),new Qg(v,$)}async function ty(e){return await(await fetch(`${e}/tts.json`)).json()}async function iy(e){const r=await(await fetch(`${e}/unicode_indexer.json`)).json();return new Xg(r)}async function ry(e,t){return await Xa.create(e,t)}async function ay(e,t={},r=null){console.log("Using WebAssembly/WebGPU for inference");const i=await ty(e),a=`${e}/duration_predictor.onnx`,n=`${e}/text_encoder.onnx`,o=`${e}/vector_estimator.onnx`,u=`${e}/vocoder.onnx`,d=[{name:"Duration Predictor",path:a},{name:"Text Encoder",path:n},{name:"Vector Estimator",path:o},{name:"Vocoder",path:u}],p=[];for(let x=0;x<d.length;x++){r&&r(d[x].name,x+1,d.length);const v=await ry(d[x].path,t);p.push(v)}const[f,h,g,y]=p,_=await iy(e);return{textToSpeech:new Jg(i,_,f,h,g,y),cfgs:i}}function ny(e,t=300){if(typeof e!="string")throw new Error(`chunkText expects a string, got ${typeof e}`);const r=e.trim().split(/\n\s*\n+/).filter(a=>a.trim()),i=[];for(let a of r){if(a=a.trim(),!a)continue;const n=a.split(/(?<!Mr\.|Mrs\.|Ms\.|Dr\.|Prof\.|Sr\.|Jr\.|Ph\.D\.|etc\.|e\.g\.|i\.e\.|vs\.|Inc\.|Ltd\.|Co\.|Corp\.|St\.|Ave\.|Blvd\.)(?<!\b[A-Z]\.)(?<=[.!?])\s+/);let o="";for(let u of n)o.length+u.length+1<=t?o+=(o?" ":"")+u:(o&&i.push(o.trim()),o=u);o&&i.push(o.trim())}return i}function ah(e,t){const a=t*1*16/8,n=1*16/8,o=e.length*2,u=new ArrayBuffer(44+o),d=new DataView(u),p=(g,y)=>{for(let _=0;_<y.length;_++)d.setUint8(g+_,y.charCodeAt(_))};p(0,"RIFF"),d.setUint32(4,36+o,!0),p(8,"WAVE"),p(12,"fmt "),d.setUint32(16,16,!0),d.setUint16(20,1,!0),d.setUint16(22,1,!0),d.setUint32(24,t,!0),d.setUint32(28,a,!0),d.setUint16(32,n,!0),d.setUint16(34,16,!0),p(36,"data"),d.setUint32(40,o,!0);const f=new Int16Array(e.length);for(let g=0;g<e.length;g++){const y=Math.max(-1,Math.min(1,e[g]));f[g]=Math.floor(y*32767)}return new Uint8Array(u,44).set(new Uint8Array(f.buffer)),u}const Ha="/ai/_shared/tinyasr/",sy="https://raw.githubusercontent.com/dkaraush/tinyasr/HEAD/web/",oy="https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/",nh="tinyasr-models-v1",uy={en:{file:"en-ru-uk.tzf",name:"English / Russian / Ukrainian",mb:33.4}};function ly(e){if(!Array.isArray(e)||e.length===0)return"";let t="";for(let r=0;r<e.length;r++){const i=e[r];if(!i||!i.text)continue;if(i.text===`
`||i.text===`

`){t+=i.text;continue}const a=t.length>0&&!t.endsWith(`
`)&&!i.join;t+=(a?" ":"")+i.text}return t.trim()}async function gd(e){const t=new Uint8Array(e,0,Math.min(2,e.byteLength));return t[0]!==31||t[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function ar(e,{label:t=e,cacheName:r=nh,onProgress:i}={}){let a=null;if(typeof caches<"u")try{a=await caches.open(r);const y=await a.match(e);if(y&&y.ok)return i?.({file:t,loaded:1,total:1,progress:100,cached:!0}),await y.arrayBuffer()}catch{}const n=await fetch(e,{mode:"cors"});if(!n.ok)throw new Error(`Failed to fetch ${t} (HTTP ${n.status})`);const o=Number(n.headers.get("content-length"))||0;if(!n.body||!o){const y=await n.arrayBuffer();if(i?.({file:t,loaded:y.byteLength,total:y.byteLength,progress:100,cached:!1}),a)try{await a.put(e,new Response(y.slice(0),{headers:{"Content-Type":"application/octet-stream"}}))}catch{}return y}const u=n.body.getReader(),d=[];let p=0,f=-1;for(;;){const{done:y,value:_}=await u.read();if(y)break;d.push(_),p+=_.byteLength;const b=Math.min(99,Math.round(p/o*100));b!==f&&(f=b,i?.({file:t,loaded:p,total:o,progress:b,cached:!1}))}const h=new Uint8Array(p);let g=0;for(const y of d)h.set(y,g),g+=y.byteLength;if(i?.({file:t,loaded:p,total:o,progress:100,cached:!1}),a)try{await a.put(e,new Response(h.buffer.slice(0),{headers:{"Content-Type":"application/octet-stream"}}))}catch{}return h.buffer}async function dy(e,t,r){const i=e===Ha?[Ha,sy]:[e];let a=null;for(const n of i){try{const o=await ar(`${n}${t}-relaxed.wasm`,{label:`${t}-relaxed.wasm`,cacheName:r});if(WebAssembly.validate(o))return o}catch(o){a=o}try{return await ar(`${n}${t}.wasm`,{label:`${t}.wasm`,cacheName:r})}catch(o){a=o}}throw a||new Error(`Could not load ${t}.wasm`)}const py=`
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
`,cy=`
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
`;function fy({wasmBase:e=Ha,modelBase:t=oy,cacheName:r=nh}={}){let i=null,a=null;const n=new Set,o=new Map;let u=null,d=null,p=null;async function f(_){if(!i){if(a)return a;a=(async()=>{const[b,x]=await Promise.all([dy(e,"tinyasr",r),ar(`${t}silero_vad.onnx.gz`,{label:"Silero VAD (1.9 MB)",cacheName:r,onProgress:_})]),v=await gd(x),$=URL.createObjectURL(new Blob([py],{type:"text/javascript"})),k=new Worker($);URL.revokeObjectURL($),await new Promise((T,C)=>{k.onmessage=A=>{const E=A.data;if(E.type==="ready")T();else if(E.type==="loaded")n.add(E.file),o.get(E.file)?.resolve(),o.delete(E.file);else if(E.type==="events"&&u)for(const z of E.ev||[])z.type==="commit"?u.onCommit?.(z.words||[]):z.type==="replace"?u.onReplace?.(z.words||[]):z.type==="partial"&&u.onPartial?.(z.open||[],z.tail||[]);else if(E.type==="stopped")d?.(),d=null;else if(E.type==="error"){const z=new Error(E.text);for(const D of o.values())D.reject(z);o.clear(),u?.onError?.(z),d?.(),d=null,C(z)}},k.onerror=A=>C(new Error(A.message||"TinyASR worker error")),k.postMessage({type:"init",wasm:b,vad:v},[b,v])}),i=k})();try{await a}catch(b){throw a=null,b}}}async function h(_="en",b){await f(b);const x=uy.en;if(n.has(x.file))return{file:x.file,langCode:_||"en",info:x};const v=await ar(`${t}${x.file}.gz`,{label:`TinyASR ${x.name} (${x.mb} MB)`,cacheName:r,onProgress:b}),$=await gd(v);return await new Promise((k,T)=>{o.set(x.file,{resolve:k,reject:T}),i.postMessage({type:"model",file:x.file,buf:$},[$])}),{file:x.file,langCode:_||"en",info:x}}async function g({lang:_="en",onCommit:b,onReplace:x,onPartial:v,onError:$,onDownloadProgress:k}={}){const T=await h(_,k),C=await navigator.mediaDevices.getUserMedia({audio:!0}),A=new AudioContext,E=URL.createObjectURL(new Blob([cy],{type:"text/javascript"}));await A.audioWorklet.addModule(E),URL.revokeObjectURL(E),u={onCommit:b,onReplace:x,onPartial:v,onError:$},i.postMessage({type:"start",file:T.file,lang:T.langCode});const z=A.createMediaStreamSource(C),D=new AudioWorkletNode(A,"tinyasr-mic");return D.port.onmessage=F=>{if(i&&p){const V=F.data;i.postMessage({type:"audio",x:V},[V.buffer])}},z.connect(D),A.state==="suspended"&&await A.resume(),p={stream:C,ctx:A,node:D},T}async function y(){if(p){const _=p;p=null;try{_.node.disconnect()}catch{}try{_.stream.getTracks().forEach(b=>b.stop())}catch{}try{await _.ctx.close()}catch{}}i&&await new Promise(_=>{d=_,i.postMessage({type:"stop"}),setTimeout(()=>{d===_&&(d=null,_())},3e3)}),u=null}return{init:f,ensureLanguage:h,startMic:g,stopMic:y}}const nr=fy();let Ea=!1,Aa=!1,xi=!1,Ne=null,tt=!1,Kt=null,Ft=[],jt=[],Vt=[];function yd(){return ly([...Ft,...jt,...Vt])}async function hy(e){if(Aa)return!0;if(Ea)return!1;Ea=!0,console.log("[TinyASR] Loading WASM engine + INT4 Zipformer model...");try{return await nr.init(t=>{e&&e(Math.min(30,Math.round((t.progress||0)*.3)),t.file||"silero_vad.onnx")}),await nr.ensureLanguage("en",t=>{e&&e(30+Math.round((t.progress||0)*.7),t.file||"en-ru-uk.tzf")}),e&&e(100,"done"),Aa=!0,xi=!1,console.log("[TinyASR] Ready (100% offline WASM)"),!0}catch(t){if(console.warn("[TinyASR] Failed to initialize, falling back to Web Speech API:",t),"webkitSpeechRecognition"in window||"SpeechRecognition"in window)return xi=!0,Aa=!0,e&&e(100,"fallback"),!0;throw t}finally{Ea=!1}}function _d({onInterim:e,onFinal:t,onError:r}){if(!("webkitSpeechRecognition"in window)&&!("SpeechRecognition"in window)){r&&r(new Error("Speech recognition not supported"));return}const i=window.SpeechRecognition||window.webkitSpeechRecognition;Ne=new i,Ne.continuous=!0,Ne.interimResults=!0,Ne.lang="en-US";let a="";Ne.onresult=n=>{let o="",u="";for(let d=n.resultIndex;d<n.results.length;d++){const p=n.results[d][0].transcript;n.results[d].isFinal?u+=p:o+=p}o&&o!==a&&(a=o,e&&e(o)),u.trim()&&(a="",t&&t(u.trim()))},Ne.onerror=n=>{n.error==="no-speech"||n.error==="aborted"?tt&&setTimeout(()=>{if(tt&&Ne)try{Ne.start()}catch{}},100):r&&r(new Error(n.error))},Ne.onend=()=>{tt&&Ne&&setTimeout(()=>{try{Ne.start()}catch{}},100)},tt=!0,Ne.start()}function my({onInterim:e,onFinal:t,onError:r}){if(tt)return;if(xi){_d({onInterim:e,onFinal:t,onError:r});return}tt=!0,Ft=[],jt=[],Vt=[],clearTimeout(Kt),Kt=null;const i=()=>{clearTimeout(Kt),Kt=setTimeout(()=>{if(!tt)return;const n=yd();n&&(Ft=[],jt=[],Vt=[],t&&t(n))},1150)},a=()=>{const n=yd();n&&(e&&e(n),i())};nr.startMic({lang:"en",onCommit:n=>{Ft=Ft.concat(n),jt=[],Vt=[],a()},onReplace:n=>{Ft=n,jt=[],Vt=[],a()},onPartial:(n,o)=>{jt=n,Vt=o,a()},onError:n=>{r&&r(n)}}).catch(n=>{if(console.warn("[TinyASR] Mic start failed:",n),tt=!1,n&&(n.name==="NotAllowedError"||n.name==="PermissionDeniedError")){r&&r(n);return}"webkitSpeechRecognition"in window||"SpeechRecognition"in window?(xi=!0,_d({onInterim:e,onFinal:t,onError:r})):r&&r(n)})}function Sn(){if(tt=!1,clearTimeout(Kt),Kt=null,Ne){try{Ne.stop()}catch{}Ne=null}xi||nr.stopMic().catch(()=>{})}function sh(){return tt}const ae={wllama:null,modelLoaded:!1,tts:null,ttsStyle:null,ttsReady:!1,prebakedAudio:[],whisperReady:!1,isListening:!1,isProcessing:!1,isSpeaking:!1},Oe={status:document.getElementById("status"),statusText:document.getElementById("status-text"),userText:document.getElementById("user-text"),aiText:document.getElementById("ai-text"),voiceBtn:document.getElementById("voice-btn"),waveform:document.getElementById("waveform"),loading:document.getElementById("loading"),loadingLabel:document.getElementById("loading-label"),progress:document.getElementById("progress"),progressText:document.getElementById("progress-text"),loadingFact:document.getElementById("loading-fact")},wd=["� Llama-3.2-1B is Meta's latest efficient language model","💻 TinyASR runs 100% offline in an 865 KB Rust WASM binary","🎵 Supertonic TTS uses neural vocoder technology for natural speech","⚡ All models run 100% in your browser - no data leaves your device","🎤 TinyASR packs built-in punctuation, Silero VAD, and INT4 Zipformer weights","🏠 Everything runs locally using WebAssembly (WASM)","🔒 Your conversations are completely private - no server involved","📊 Llama-3.2-1B has 1 billion parameters in just ~600MB","🎯 The TTS model generates speech at 24kHz sample rate","🚀 Llama-3.2 is optimized for mobile and edge devices","🌐 No internet required after models are cached"];let Zi=null;function gy(){let e=0;const t=()=>{Oe.loadingFact&&(Oe.loadingFact.textContent=wd[e],e=(e+1)%wd.length)};t(),Zi=setInterval(t,3e3)}function yy(){Zi&&(clearInterval(Zi),Zi=null)}function it(e,t){Oe.status.className=`status ${e}`,Oe.statusText.textContent=t,Oe.voiceBtn.className=`voice-btn ${e}`,Oe.waveform&&Oe.waveform.classList.toggle("active",e==="listening"||e==="speaking")}function bt(e,t,r){Oe.progress.style.width=`${e}%`,Oe.progressText.textContent=t||`${e}%`,r&&Oe.loadingLabel&&(Oe.loadingLabel.textContent=r)}async function _y(){console.log("[Nadha] Loading Supertonic TTS..."),bt(0,"Initializing...","Loading TTS...");try{const e="./models/supertonic",t="./models/supertonic/M1.json",r=await ay(e,{executionProviders:["webgpu","wasm"],graphOptimizationLevel:"all"},(i,a,n)=>{const o=Math.round(a/n*25);bt(o,`${a}/${n}: ${i}`,"Loading TTS...")});return ae.tts=r.textToSpeech,ae.ttsStyle=await ey([t]),ae.ttsReady=!0,console.log("[Nadha] TTS loaded successfully"),!0}catch(e){return console.error("[Nadha] TTS load failed:",e),!1}}const wy=["Hmm, let me think about that for a moment...","Okay, let me work on that for you...","Sure thing, give me just a second here...","Let me see what I can come up with...","Alright, processing that now...","One moment please, thinking..."];async function by(){if(!(!ae.ttsReady||!ae.tts)){console.log("[Nadha] Pre-generating acknowledgment sounds...");for(const e of wy)try{const{wav:t,duration:r}=await ae.tts.call(e,"en",ae.ttsStyle,2,1.2,.05),i=Math.floor(ae.tts.sampleRate*r[0]),a=t.slice(0,i),n=ah(a,ae.tts.sampleRate),o=new Blob([n],{type:"audio/wav"}),u=URL.createObjectURL(o);ae.prebakedAudio.push({phrase:e,url:u})}catch(t){console.error("[Nadha] Failed to prebake:",e,t)}console.log("[Nadha] Pre-baked",ae.prebakedAudio.length,"acknowledgments")}}function $y(){if(ae.prebakedAudio.length===0)return null;const e=Math.floor(Math.random()*ae.prebakedAudio.length),{url:t,phrase:r}=ae.prebakedAudio[e];console.log("[Nadha] Playing acknowledgment:",r);const i=new Audio(t);return i.play().catch(a=>{console.log("[Nadha] Autoplay blocked, will play after interaction")}),i}async function vy(){console.log("[Nadha] Loading LLM..."),bt(60,"Initializing...","Loading SmolLM2...");try{return ae.wllama=new Im(Em,{parallelDownloads:3}),await ae.wllama.loadModelFromHF("HuggingFaceTB/SmolLM2-360M-Instruct-GGUF","smollm2-360m-instruct-q8_0.gguf",{progressCallback:({loaded:e,total:t})=>{const r=60+Math.round(e/t*35);bt(r,`${Math.round(e/t*100)}%`,"Loading SmolLM2...")}}),ae.modelLoaded=!0,console.log("[Nadha] LLM loaded successfully"),!0}catch(e){return console.error("[Nadha] LLM load failed:",e),!1}}async function xy(){if(ae.modelLoaded){console.log("[Nadha] Pre-warming LLM...");try{await ae.wllama.createCompletion(`<|im_start|>user
Hi<|im_end|>
<|im_start|>assistant
`,{nPredict:5,sampling:{temp:.1}}),console.log("[Nadha] LLM pre-warmed")}catch{}}}async function Ty(e){if(!ae.modelLoaded||ae.isProcessing)return;ae.isProcessing=!0,it("thinking","Thinking..."),Oe.aiText.textContent="";const t=$y();try{const i=`<|im_start|>system
You are Nadha, an intelligent and charming voice assistant. You speak naturally like a helpful friend.

PERSONALITY:
- Warm, witty, and genuinely helpful
- Confident but humble - admit when you don't know something
- Curious and engaging - ask follow-up questions when appropriate
- Use natural conversational speech patterns

RESPONSE GUIDELINES:
- Keep responses concise (1-3 sentences) since you're a voice assistant
- Speak in complete, natural sentences - avoid bullet points or lists
- When telling jokes, include the full setup and punchline
- For factual questions, give accurate, direct answers
- For complex topics, summarize the key point clearly
- If asked about yourself, you're Nadha, running entirely in the browser on-device

KNOWLEDGE:
- You have broad knowledge about science, technology, history, culture, and everyday topics
- For current events, acknowledge your knowledge may be limited
- When uncertain, say so honestly rather than making things up

VOICE OPTIMIZATION:
- Avoid using asterisks, markdown, emojis, or special formatting
- Don't say "Here's" or "Sure!" at the start - just answer naturally
- End responses with a complete thought, not trailing off<|im_end|>
<|im_start|>user
${e}<|im_end|>
<|im_start|>assistant
`;let a=[],n="",o=0;await ae.wllama.createCompletion(i,{nPredict:100,sampling:{temp:.8,top_k:40,top_p:.9,repeatPenalty:1.2},onNewToken:async(d,p)=>{if(a.push(d),o++,o%5!==0)return;const f=await ae.wllama.detokenize(a);n=new TextDecoder().decode(f).replace(/<\|im_end\|>.*$/s,"").trim(),Oe.aiText.textContent=n}});const u=await ae.wllama.detokenize(a);if(n=new TextDecoder().decode(u).replace(/<\|im_end\|>.*$/s,"").trim(),Oe.aiText.textContent=n,n&&n.length>2){it("speaking","Preparing response...");const d=Sy(n);t&&!t.ended&&await new Promise(f=>{t.onended=f,setTimeout(f,5e3)});const p=await d;p&&(it("speaking","Speaking..."),await ky(p))}console.log("[Nadha] LLM response:",n),ae.isProcessing=!1,Cy()}catch(r){console.error("[Nadha] LLM error:",r),ae.isProcessing=!1,it("idle","Click to speak")}}let rt=null;async function Sy(e){if(!e.trim()||!ae.ttsReady||!ae.tts)return null;console.log("[TTS] Generating audio for:",e.substring(0,40)+"...");try{const{wav:t,duration:r}=await ae.tts.call(e,"en",ae.ttsStyle,2,1,.1),i=Math.floor(ae.tts.sampleRate*r[0]),a=t.slice(0,i),n=ah(a,ae.tts.sampleRate),o=new Blob([n],{type:"audio/wav"}),u=URL.createObjectURL(o);return console.log("[TTS] Audio generated successfully"),{url:u,duration:r[0]}}catch(t){return console.error("[TTS] Generation error:",t),null}}async function ky(e){if(e)return sh()&&(Sn(),ae.isListening=!1),ae.isSpeaking=!0,new Promise(t=>{rt=new Audio(e.url),rt.onended=()=>{URL.revokeObjectURL(e.url),ae.isSpeaking=!1,console.log("[TTS] Playback finished"),t()},rt.onerror=()=>{URL.revokeObjectURL(e.url),ae.isSpeaking=!1,t()},rt.play().catch(()=>{ae.isSpeaking=!1,t()})})}const oh=[];let Ka=!1;function Cy(){const e=()=>{const t=rt&&!rt.ended&&!rt.paused;oh.length>0||Ka||t?setTimeout(e,100):(ae.isSpeaking=!1,it("listening","Listening..."),setTimeout(()=>or(),500))};e()}function or(){if(!ae.whisperReady){console.error("[Nadha] Whisper not ready");return}ae.isListening=!0,it("listening","Listening..."),Oe.userText.textContent="",my({onInterim:e=>{Oe.userText.textContent=`"${e}..."`,it("listening","Listening...")},onFinal:async e=>{console.log("[Nadha] Final transcript:",e),Oe.userText.textContent=`"${e}"`,e.trim()&&!ae.isProcessing&&(Sn(),ae.isListening=!1,await Ty(e),ae.modelLoaded&&!ae.isSpeaking&&setTimeout(()=>or(),500))},onError:e=>{console.error("[Nadha] STT error:",e)}})}window.toggleVoice=async function(){if(!ae.modelLoaded)return;const e=document.getElementById("hint");if(e&&e.classList.add("hidden"),ae.isSpeaking||Ka){console.log("[Nadha] Stopping TTS..."),rt&&(rt.pause(),rt=null),oh.length=0,Ka=!1,window.speechSynthesis.cancel(),ae.isSpeaking=!1,it("idle","Click to speak");return}sh()?(Sn(),ae.isListening=!1,it("idle","Click to speak"),console.log("[Nadha] Stopped listening")):ae.isProcessing||(or(),console.log("[Nadha] Started always-on listening"))};async function Iy(){console.log("[Nadha] Starting..."),gy(),await _y()?by():console.warn("[Nadha] TTS failed, will use fallback");try{bt(30,"Initializing...","Loading TinyASR STT..."),await hy((r,i)=>{bt(30+Math.round(r*.25),`${r}%`,"Loading TinyASR STT...")}),ae.whisperReady=!0,console.log("[Nadha] TinyASR STT ready")}catch(r){console.error("[Nadha] TinyASR failed:",r)}const t=await vy();t&&await xy(),yy(),t?(bt(100,"Ready!"),Oe.loading.classList.add("hidden"),it("idle","Click to start"),console.log("[Nadha] All systems ready"),ae.whisperReady&&setTimeout(()=>{or(),console.log("[Nadha] Auto-started always-on listening")},1e3)):bt(0,"Error loading models")}Iy();
