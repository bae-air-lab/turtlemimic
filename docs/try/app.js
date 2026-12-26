(async()=>{var uv=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",a=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!a&&!r;if(a){let{createRequire:s}=await import("module");var c=s("https://localhost/")}var u=[],d="./this.program",p=(s,o)=>{throw o},y="https://localhost/",m="";function _(s){return t.locateFile?t.locateFile(s,m):m+s}var g,w;if(a){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var S=process.versions.node,x=S.split(".").slice(0,3);if(x=x[0]*1e4+x[1]*100+x[2].split("-")[0]*1,x<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+S+")");var T=c("fs");y.startsWith("file:")&&(m=c("path").dirname(c("url").fileURLToPath(y))+"/"),w=o=>{o=te(o)?new URL(o):o;var h=T.readFileSync(o);return G(Buffer.isBuffer(h)),h},g=async(o,h=!0)=>{o=te(o)?new URL(o):o;var f=T.readFileSync(o,h?void 0:"utf8");return G(h?Buffer.isBuffer(f):typeof f=="string"),f},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),p=(o,h)=>{throw process.exitCode=o,h}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{m=new URL(".",y).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(w=s=>{var o=new XMLHttpRequest;return o.open("GET",s,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),g=async s=>{if(te(s))return new Promise((h,f)=>{var v=new XMLHttpRequest;v.open("GET",s,!0),v.responseType="arraybuffer",v.onload=()=>{if(v.status==200||v.status==0&&v.response){h(v.response);return}f(v.status)},v.onerror=f,v.send(null)});var o=await fetch(s,{credentials:"same-origin"});if(o.ok)return o.arrayBuffer();throw new Error(o.status+" : "+o.url)}}else throw new Error("environment detection error");var D=console.log.bind(console),C=console.error.bind(console),U="IDBFS is no longer included by default; build with -lidbfs.js",F="PROXYFS is no longer included by default; build with -lproxyfs.js",M="WORKERFS is no longer included by default; build with -lworkerfs.js",L="FETCHFS is no longer included by default; build with -lfetchfs.js",V="ICASEFS is no longer included by default; build with -licasefs.js",k="JSFILEFS is no longer included by default; build with -ljsfilefs.js",Z="OPFS is no longer included by default; build with -lopfs.js",ee="NODEFS is no longer included by default; build with -lnodefs.js";G(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var H;typeof WebAssembly!="object"&&C("no native wasm support detected");var j=!1,ie;function G(s,o){s||me("Assertion failed"+(o?": "+o:""))}var te=s=>s.startsWith("file://");function X(){var s=lc();G((s&3)==0),s==0&&(s+=4),je[s>>2]=34821223,je[s+4>>2]=2310721022,je[0]=1668509029}function q(){if(!j){var s=lc();s==0&&(s+=4);var o=je[s>>2],h=je[s+4>>2];(o!=34821223||h!=2310721022)&&me(`Stack overflow! Stack cookie has been overwritten at ${Bt(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Bt(h)} ${Bt(o)}`),je[0]!=1668509029&&me("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class B extends Error{}class xe extends B{}class Pe extends B{constructor(o){super(o),this.excPtr=o;let h=Mu(o);this.name=h[0],this.message=h[1]}}var ot=!0;function se(...s){!ot&&typeof ot<"u"||console.warn(...s)}(()=>{var s=new Int16Array(1),o=new Int8Array(s.buffer);if(s[0]=25459,o[0]!==115||o[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function Me(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,set(){me(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function be(s){return()=>G(!1,`call to '${s}' via reference taken before Wasm module initialization`)}function $e(s){Object.getOwnPropertyDescriptor(t,s)&&me(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`)}function De(s){return s==="FS_createPath"||s==="FS_createDataFile"||s==="FS_createPreloadedFile"||s==="FS_unlink"||s==="addRunDependency"||s==="FS_createLazyFile"||s==="FS_createDevice"||s==="removeRunDependency"}function rt(s,o){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,s)&&Object.defineProperty(globalThis,s,{configurable:!0,get(){o()}})}function kt(s,o){rt(s,()=>{ti(`\`${s}\` is not longer defined by emscripten. ${o}`)})}kt("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),kt("asm","Please use wasmExports instead");function et(s){rt(s,()=>{var o=`\`${s}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,h=s;h.startsWith("_")||(h="$"+s),o+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${h}')`,De(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),ti(o)}),Et(s)}function Et(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,get(){var o=`'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;De(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),me(o)}})}var qe,Ge,mt,Qe,Rt,wt,Qt,Fe,je,un,on,$,yn,Pt=!1;function Ot(){var s=mt.buffer;Qe=new Int8Array(s),wt=new Int16Array(s),Rt=new Uint8Array(s),Qt=new Uint16Array(s),Fe=new Int32Array(s),je=new Uint32Array(s),un=new Float32Array(s),on=new Float64Array(s),$=new BigInt64Array(s),yn=new BigUint64Array(s)}G(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Ie(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Je(t.preRun.shift());Me("preRun"),Ue(dt)}function Jt(){G(!Pt),Pt=!0,q(),!t.noFSInit&&!E.initialized&&E.init(),ht.init(),nr.__wasm_call_ctors(),E.ignorePermissions=!1}function st(){if(q(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)_e(t.postRun.shift());Me("postRun"),Ue(nt)}var tt=0,N=null,R={},K=null;function pe(s){tt++,t.monitorRunDependencies?.(tt),s?(G(!R[s]),R[s]=1,K===null&&typeof setInterval<"u"&&(K=setInterval(()=>{if(j){clearInterval(K),K=null;return}var o=!1;for(var h in R)o||(o=!0,C("still waiting on run dependencies:")),C(`dependency: ${h}`);o&&C("(end of list)")},1e4))):C("warning: run dependency added without ID")}function ue(s){if(tt--,t.monitorRunDependencies?.(tt),s?(G(R[s]),delete R[s]):C("warning: run dependency removed without ID"),tt==0&&(K!==null&&(clearInterval(K),K=null),N)){var o=N;N=null,o()}}function me(s){t.onAbort?.(s),s="Aborted("+s+")",C(s),j=!0;var o=new WebAssembly.RuntimeError(s);throw Ge?.(o),o}function we(s,o){return(...h)=>{G(Pt,`native function \`${s}\` called before runtime initialization`);var f=nr[s];return G(f,`exported native function \`${s}\` not found`),G(h.length<=o,`native function \`${s}\` called with ${h.length} args but expects ${o}`),f(...h)}}var oe;function ce(){return t.locateFile?_("mujoco.wasm"):new URL("mujoco.wasm","https://localhost/").href}function Ce(s){if(s==oe&&H)return new Uint8Array(H);if(w)return w(s);throw"both async and sync fetching of the wasm failed"}async function Ve(s){if(!H)try{var o=await g(s);return new Uint8Array(o)}catch{}return Ce(s)}async function z(s,o){try{var h=await Ve(s),f=await WebAssembly.instantiate(h,o);return f}catch(v){C(`failed to asynchronously prepare wasm: ${v}`),te(oe)&&C(`warning: Loading from a file URI (${oe}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),me(v)}}async function le(s,o,h){if(!s&&typeof WebAssembly.instantiateStreaming=="function"&&!te(o)&&!a)try{var f=fetch(o,{credentials:"same-origin"}),v=await WebAssembly.instantiateStreaming(f,h);return v}catch(b){C(`wasm streaming compile failed: ${b}`),C("falling back to ArrayBuffer instantiation")}return z(o,h)}function ge(){return{env:Fu,wasi_snapshot_preview1:Fu}}async function Ae(){function s(A,I){return nr=A.exports,mt=nr.memory,G(mt,"memory not found in wasm exports"),Ot(),ba=nr.__indirect_function_table,G(ba,"table not found in wasm exports"),mg(nr),ue("wasm-instantiate"),nr}pe("wasm-instantiate");var o=t;function h(A){return G(t===o,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),o=null,s(A.instance)}var f=ge();if(t.instantiateWasm)return new Promise((A,I)=>{try{t.instantiateWasm(f,(O,Y)=>{A(s(O,Y))})}catch(O){C(`Module.instantiateWasm callback failed with error: ${O}`),I(O)}});oe??=ce();var v=await le(H,oe,f),b=h(v);return b}class Ne{name="ExitStatus";constructor(o){this.message=`Program terminated with exit(${o})`,this.status=o}}var Ue=s=>{for(;s.length>0;)s.shift()(t)},nt=[],_e=s=>nt.push(s),dt=[],Je=s=>dt.push(s);function Oe(s,o="i8"){switch(o.endsWith("*")&&(o="*"),o){case"i1":return Qe[s];case"i8":return Qe[s];case"i16":return wt[s>>1];case"i32":return Fe[s>>2];case"i64":return $[s>>3];case"float":return un[s>>2];case"double":return on[s>>3];case"*":return je[s>>2];default:me(`invalid type for getValue: ${o}`)}}var ft=!0,Bt=s=>(G(typeof s=="number"),s>>>=0,"0x"+s.toString(16).padStart(8,"0"));function Un(s,o,h="i8"){switch(h.endsWith("*")&&(h="*"),h){case"i1":Qe[s]=o;break;case"i8":Qe[s]=o;break;case"i16":wt[s>>1]=o;break;case"i32":Fe[s>>2]=o;break;case"i64":$[s>>3]=BigInt(o);break;case"float":un[s>>2]=o;break;case"double":on[s>>3]=o;break;case"*":je[s>>2]=o;break;default:me(`invalid type for setValue: ${h}`)}}var Se=s=>Ru(s),ye=()=>Pu(),ti=s=>{ti.shown||={},ti.shown[s]||(ti.shown[s]=1,a&&(s="warning: "+s),C(s))},os=typeof TextDecoder<"u"?new TextDecoder:void 0,Mi=(s,o=0,h=NaN)=>{for(var f=o+h,v=o;s[v]&&!(v>=f);)++v;if(v-o>16&&s.buffer&&os)return os.decode(s.subarray(o,v));for(var b="";o<v;){var A=s[o++];if(!(A&128)){b+=String.fromCharCode(A);continue}var I=s[o++]&63;if((A&224)==192){b+=String.fromCharCode((A&31)<<6|I);continue}var O=s[o++]&63;if((A&240)==224?A=(A&15)<<12|I<<6|O:((A&248)!=240&&ti("Invalid UTF-8 leading byte "+Bt(A)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),A=(A&7)<<18|I<<12|O<<6|s[o++]&63),A<65536)b+=String.fromCharCode(A);else{var Y=A-65536;b+=String.fromCharCode(55296|Y>>10,56320|Y&1023)}}return b},dn=(s,o)=>(G(typeof s=="number",`UTF8ToString expects a number (got ${typeof s})`),s?Mi(Rt,s,o):""),ls=(s,o,h,f)=>me(`Assertion failed: ${dn(s)}, at: `+[o?dn(o):"unknown filename",h,f?dn(f):"unknown function"]),On=[],Ji=0,xr=s=>{var o=new yr(s);return o.get_caught()||(o.set_caught(!0),Ji--),o.set_rethrown(!1),On.push(o),Pa(s),Du(s)},da=()=>{if(!On.length)return 0;var s=On[On.length-1];return Pa(s.excPtr),s.excPtr},Bn=0,Zi=()=>{Ee(0,0),G(On.length>0);var s=On.pop();cc(s.excPtr),Bn=0};class yr{constructor(o){this.excPtr=o,this.ptr=o-24}set_type(o){je[this.ptr+4>>2]=o}get_type(){return je[this.ptr+4>>2]}set_destructor(o){je[this.ptr+8>>2]=o}get_destructor(){return je[this.ptr+8>>2]}set_caught(o){o=o?1:0,Qe[this.ptr+12]=o}get_caught(){return Qe[this.ptr+12]!=0}set_rethrown(o){o=o?1:0,Qe[this.ptr+13]=o}get_rethrown(){return Qe[this.ptr+13]!=0}init(o,h){this.set_adjusted_ptr(0),this.set_type(o),this.set_destructor(h)}set_adjusted_ptr(o){je[this.ptr+16>>2]=o}get_adjusted_ptr(){return je[this.ptr+16>>2]}}var ji=s=>Tu(s),Sr=s=>{var o=Bn?.excPtr;if(!o)return ji(0),0;var h=new yr(o);h.set_adjusted_ptr(o);var f=h.get_type();if(!f)return ji(0),o;for(var v of s){if(v===0||v===f)break;var b=h.ptr+16;if(Lu(v,f,b))return ji(v),o}return ji(f),o},ql=()=>Sr([]),Yl=s=>Sr([s]),Jl=(s,o)=>Sr([s,o]),cs=()=>{var s=On.pop();s||me("no exception to throw");var o=s.excPtr;throw s.get_rethrown()||(On.push(s),s.set_rethrown(!0),s.set_caught(!1),Ji++),Bn=new Pe(o),Bn},P=s=>{if(s){var o=new yr(s);On.push(o),o.set_rethrown(!0),cs()}},W=(s,o,h)=>{var f=new yr(s);throw f.init(o,h),Bn=new Pe(s),Ji++,Bn},ae=()=>Ji,ne=s=>{throw Bn||(Bn=new Pe(s)),Bn},J={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return o.exec(s).slice(1)},normalizeArray:(s,o)=>{for(var h=0,f=s.length-1;f>=0;f--){var v=s[f];v==="."?s.splice(f,1):v===".."?(s.splice(f,1),h++):h&&(s.splice(f,1),h--)}if(o)for(;h;h--)s.unshift("..");return s},normalize:s=>{var o=J.isAbs(s),h=s.slice(-1)==="/";return s=J.normalizeArray(s.split("/").filter(f=>!!f),!o).join("/"),!s&&!o&&(s="."),s&&h&&(s+="/"),(o?"/":"")+s},dirname:s=>{var o=J.splitPath(s),h=o[0],f=o[1];return!h&&!f?".":(f&&(f=f.slice(0,-1)),h+f)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>J.normalize(s.join("/")),join2:(s,o)=>J.normalize(s+"/"+o)},Le=()=>{if(a){var s=c("crypto");return o=>s.randomFillSync(o)}return o=>crypto.getRandomValues(o)},He=s=>{(He=Le())(s)},Re={resolve:(...s)=>{for(var o="",h=!1,f=s.length-1;f>=-1&&!h;f--){var v=f>=0?s[f]:E.cwd();if(typeof v!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!v)return"";o=v+"/"+o,h=J.isAbs(v)}return o=J.normalizeArray(o.split("/").filter(b=>!!b),!h).join("/"),(h?"/":"")+o||"."},relative:(s,o)=>{s=Re.resolve(s).slice(1),o=Re.resolve(o).slice(1);function h(Y){for(var re=0;re<Y.length&&Y[re]==="";re++);for(var de=Y.length-1;de>=0&&Y[de]==="";de--);return re>de?[]:Y.slice(re,de-re+1)}for(var f=h(s.split("/")),v=h(o.split("/")),b=Math.min(f.length,v.length),A=b,I=0;I<b;I++)if(f[I]!==v[I]){A=I;break}for(var O=[],I=A;I<f.length;I++)O.push("..");return O=O.concat(v.slice(A)),O.join("/")}},Be=[],Ze=s=>{for(var o=0,h=0;h<s.length;++h){var f=s.charCodeAt(h);f<=127?o++:f<=2047?o+=2:f>=55296&&f<=57343?(o+=4,++h):o+=3}return o},at=(s,o,h,f)=>{if(G(typeof s=="string",`stringToUTF8Array expects a string (got ${typeof s})`),!(f>0))return 0;for(var v=h,b=h+f-1,A=0;A<s.length;++A){var I=s.codePointAt(A);if(I<=127){if(h>=b)break;o[h++]=I}else if(I<=2047){if(h+1>=b)break;o[h++]=192|I>>6,o[h++]=128|I&63}else if(I<=65535){if(h+2>=b)break;o[h++]=224|I>>12,o[h++]=128|I>>6&63,o[h++]=128|I&63}else{if(h+3>=b)break;I>1114111&&ti("Invalid Unicode code point "+Bt(I)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),o[h++]=240|I>>18,o[h++]=128|I>>12&63,o[h++]=128|I>>6&63,o[h++]=128|I&63,A++}}return o[h]=0,h-v},_t=(s,o,h)=>{var f=h>0?h:Ze(s)+1,v=new Array(f),b=at(s,v,0,v.length);return o&&(v.length=b),v},Ye=()=>{if(!Be.length){var s=null;if(a){var o=256,h=Buffer.alloc(o),f=0,v=process.stdin.fd;try{f=T.readSync(v,h,0,o)}catch(b){if(b.toString().includes("EOF"))f=0;else throw b}f>0&&(s=h.slice(0,f).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;Be=_t(s,!0)}return Be.shift()},ht={ttys:[],init(){},shutdown(){},register(s,o){ht.ttys[s]={input:[],output:[],ops:o},E.registerDevice(s,ht.stream_ops)},stream_ops:{open(s){var o=ht.ttys[s.node.rdev];if(!o)throw new E.ErrnoError(43);s.tty=o,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,o,h,f,v){if(!s.tty||!s.tty.ops.get_char)throw new E.ErrnoError(60);for(var b=0,A=0;A<f;A++){var I;try{I=s.tty.ops.get_char(s.tty)}catch{throw new E.ErrnoError(29)}if(I===void 0&&b===0)throw new E.ErrnoError(6);if(I==null)break;b++,o[h+A]=I}return b&&(s.node.atime=Date.now()),b},write(s,o,h,f,v){if(!s.tty||!s.tty.ops.put_char)throw new E.ErrnoError(60);try{for(var b=0;b<f;b++)s.tty.ops.put_char(s.tty,o[h+b])}catch{throw new E.ErrnoError(29)}return f&&(s.node.mtime=s.node.ctime=Date.now()),b}},default_tty_ops:{get_char(s){return Ye()},put_char(s,o){o===null||o===10?(D(Mi(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(D(Mi(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,o,h){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,o){o===null||o===10?(C(Mi(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(C(Mi(s.output)),s.output=[])}}},Ht=s=>{me("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},ze={ops_table:null,mount(s){return ze.createNode(null,"/",16895,0)},createNode(s,o,h,f){if(E.isBlkdev(h)||E.isFIFO(h))throw new E.ErrnoError(63);ze.ops_table||={dir:{node:{getattr:ze.node_ops.getattr,setattr:ze.node_ops.setattr,lookup:ze.node_ops.lookup,mknod:ze.node_ops.mknod,rename:ze.node_ops.rename,unlink:ze.node_ops.unlink,rmdir:ze.node_ops.rmdir,readdir:ze.node_ops.readdir,symlink:ze.node_ops.symlink},stream:{llseek:ze.stream_ops.llseek}},file:{node:{getattr:ze.node_ops.getattr,setattr:ze.node_ops.setattr},stream:{llseek:ze.stream_ops.llseek,read:ze.stream_ops.read,write:ze.stream_ops.write,mmap:ze.stream_ops.mmap,msync:ze.stream_ops.msync}},link:{node:{getattr:ze.node_ops.getattr,setattr:ze.node_ops.setattr,readlink:ze.node_ops.readlink},stream:{}},chrdev:{node:{getattr:ze.node_ops.getattr,setattr:ze.node_ops.setattr},stream:E.chrdev_stream_ops}};var v=E.createNode(s,o,h,f);return E.isDir(v.mode)?(v.node_ops=ze.ops_table.dir.node,v.stream_ops=ze.ops_table.dir.stream,v.contents={}):E.isFile(v.mode)?(v.node_ops=ze.ops_table.file.node,v.stream_ops=ze.ops_table.file.stream,v.usedBytes=0,v.contents=null):E.isLink(v.mode)?(v.node_ops=ze.ops_table.link.node,v.stream_ops=ze.ops_table.link.stream):E.isChrdev(v.mode)&&(v.node_ops=ze.ops_table.chrdev.node,v.stream_ops=ze.ops_table.chrdev.stream),v.atime=v.mtime=v.ctime=Date.now(),s&&(s.contents[o]=v,s.atime=s.mtime=s.ctime=v.atime),v},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,o){var h=s.contents?s.contents.length:0;if(!(h>=o)){var f=1024*1024;o=Math.max(o,h*(h<f?2:1.125)>>>0),h!=0&&(o=Math.max(o,256));var v=s.contents;s.contents=new Uint8Array(o),s.usedBytes>0&&s.contents.set(v.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,o){if(s.usedBytes!=o)if(o==0)s.contents=null,s.usedBytes=0;else{var h=s.contents;s.contents=new Uint8Array(o),h&&s.contents.set(h.subarray(0,Math.min(o,s.usedBytes))),s.usedBytes=o}},node_ops:{getattr(s){var o={};return o.dev=E.isChrdev(s.mode)?s.id:1,o.ino=s.id,o.mode=s.mode,o.nlink=1,o.uid=0,o.gid=0,o.rdev=s.rdev,E.isDir(s.mode)?o.size=4096:E.isFile(s.mode)?o.size=s.usedBytes:E.isLink(s.mode)?o.size=s.link.length:o.size=0,o.atime=new Date(s.atime),o.mtime=new Date(s.mtime),o.ctime=new Date(s.ctime),o.blksize=4096,o.blocks=Math.ceil(o.size/o.blksize),o},setattr(s,o){for(let h of["mode","atime","mtime","ctime"])o[h]!=null&&(s[h]=o[h]);o.size!==void 0&&ze.resizeFileStorage(s,o.size)},lookup(s,o){throw new E.ErrnoError(44)},mknod(s,o,h,f){return ze.createNode(s,o,h,f)},rename(s,o,h){var f;try{f=E.lookupNode(o,h)}catch{}if(f){if(E.isDir(s.mode))for(var v in f.contents)throw new E.ErrnoError(55);E.hashRemoveNode(f)}delete s.parent.contents[s.name],o.contents[h]=s,s.name=h,o.ctime=o.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,o){delete s.contents[o],s.ctime=s.mtime=Date.now()},rmdir(s,o){var h=E.lookupNode(s,o);for(var f in h.contents)throw new E.ErrnoError(55);delete s.contents[o],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,o,h){var f=ze.createNode(s,o,41471,0);return f.link=h,f},readlink(s){if(!E.isLink(s.mode))throw new E.ErrnoError(28);return s.link}},stream_ops:{read(s,o,h,f,v){var b=s.node.contents;if(v>=s.node.usedBytes)return 0;var A=Math.min(s.node.usedBytes-v,f);if(G(A>=0),A>8&&b.subarray)o.set(b.subarray(v,v+A),h);else for(var I=0;I<A;I++)o[h+I]=b[v+I];return A},write(s,o,h,f,v,b){if(G(!(o instanceof ArrayBuffer)),o.buffer===Qe.buffer&&(b=!1),!f)return 0;var A=s.node;if(A.mtime=A.ctime=Date.now(),o.subarray&&(!A.contents||A.contents.subarray)){if(b)return G(v===0,"canOwn must imply no weird position inside the file"),A.contents=o.subarray(h,h+f),A.usedBytes=f,f;if(A.usedBytes===0&&v===0)return A.contents=o.slice(h,h+f),A.usedBytes=f,f;if(v+f<=A.usedBytes)return A.contents.set(o.subarray(h,h+f),v),f}if(ze.expandFileStorage(A,v+f),A.contents.subarray&&o.subarray)A.contents.set(o.subarray(h,h+f),v);else for(var I=0;I<f;I++)A.contents[v+I]=o[h+I];return A.usedBytes=Math.max(A.usedBytes,v+f),f},llseek(s,o,h){var f=o;if(h===1?f+=s.position:h===2&&E.isFile(s.node.mode)&&(f+=s.node.usedBytes),f<0)throw new E.ErrnoError(28);return f},mmap(s,o,h,f,v){if(!E.isFile(s.node.mode))throw new E.ErrnoError(43);var b,A,I=s.node.contents;if(!(v&2)&&I&&I.buffer===Qe.buffer)A=!1,b=I.byteOffset;else{if(A=!0,b=Ht(o),!b)throw new E.ErrnoError(48);I&&((h>0||h+o<I.length)&&(I.subarray?I=I.subarray(h,h+o):I=Array.prototype.slice.call(I,h,h+o)),Qe.set(I,b))}return{ptr:b,allocated:A}},msync(s,o,h,f,v){return ze.stream_ops.write(s,o,0,f,h,!1),0}}},Ft=async s=>{var o=await g(s);return G(o,`Loading data file "${s}" failed (no arrayBuffer).`),new Uint8Array(o)},en=(...s)=>E.createDataFile(...s),Xe=s=>{for(var o=s;;){if(!R[s])return s;s=o+Math.random()}},ln=[],Tt=(s,o,h,f)=>{typeof Browser<"u"&&Browser.init();var v=!1;return ln.forEach(b=>{v||b.canHandle(o)&&(b.handle(s,o,h,f),v=!0)}),v},ni=(s,o,h,f,v,b,A,I,O,Y)=>{var re=o?Re.resolve(J.join2(s,o)):s,de=Xe(`cp ${re}`);function fe(he){function ve(it){Y?.(),I||en(s,o,it,f,v,O),b?.(),ue(de)}Tt(he,re,ve,()=>{A?.(),ue(de)})||ve(he)}pe(de),typeof h=="string"?Ft(h).then(fe,A):fe(h)},cn=s=>{var o={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},h=o[s];if(typeof h>"u")throw new Error(`Unknown file open mode: ${s}`);return h},Di=(s,o)=>{var h=0;return s&&(h|=365),o&&(h|=146),h},ii=s=>dn(Eu(s)),ri={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},E={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(s){super(Pt?ii(s):""),this.errno=s;for(var o in ri)if(ri[o]===s){this.code=o;break}}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,o,h,f){s||(s=this),this.parent=s,this.mount=s.mount,this.id=E.nextInode++,this.name=o,this.mode=h,this.rdev=f,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return E.isDir(this.mode)}get isDevice(){return E.isChrdev(this.mode)}},lookupPath(s,o={}){if(!s)throw new E.ErrnoError(44);o.follow_mount??=!0,J.isAbs(s)||(s=E.cwd()+"/"+s);e:for(var h=0;h<40;h++){for(var f=s.split("/").filter(Y=>!!Y),v=E.root,b="/",A=0;A<f.length;A++){var I=A===f.length-1;if(I&&o.parent)break;if(f[A]!=="."){if(f[A]===".."){if(b=J.dirname(b),E.isRoot(v)){s=b+"/"+f.slice(A+1).join("/");continue e}else v=v.parent;continue}b=J.join2(b,f[A]);try{v=E.lookupNode(v,f[A])}catch(Y){if(Y?.errno===44&&I&&o.noent_okay)return{path:b};throw Y}if(E.isMountpoint(v)&&(!I||o.follow_mount)&&(v=v.mounted.root),E.isLink(v.mode)&&(!I||o.follow)){if(!v.node_ops.readlink)throw new E.ErrnoError(52);var O=v.node_ops.readlink(v);J.isAbs(O)||(O=J.dirname(b)+"/"+O),s=O+"/"+f.slice(A+1).join("/");continue e}}}return{path:b,node:v}}throw new E.ErrnoError(32)},getPath(s){for(var o;;){if(E.isRoot(s)){var h=s.mount.mountpoint;return o?h[h.length-1]!=="/"?`${h}/${o}`:h+o:h}o=o?`${s.name}/${o}`:s.name,s=s.parent}},hashName(s,o){for(var h=0,f=0;f<o.length;f++)h=(h<<5)-h+o.charCodeAt(f)|0;return(s+h>>>0)%E.nameTable.length},hashAddNode(s){var o=E.hashName(s.parent.id,s.name);s.name_next=E.nameTable[o],E.nameTable[o]=s},hashRemoveNode(s){var o=E.hashName(s.parent.id,s.name);if(E.nameTable[o]===s)E.nameTable[o]=s.name_next;else for(var h=E.nameTable[o];h;){if(h.name_next===s){h.name_next=s.name_next;break}h=h.name_next}},lookupNode(s,o){var h=E.mayLookup(s);if(h)throw new E.ErrnoError(h);for(var f=E.hashName(s.id,o),v=E.nameTable[f];v;v=v.name_next){var b=v.name;if(v.parent.id===s.id&&b===o)return v}return E.lookup(s,o)},createNode(s,o,h,f){G(typeof s=="object");var v=new E.FSNode(s,o,h,f);return E.hashAddNode(v),v},destroyNode(s){E.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var o=["r","w","rw"][s&3];return s&512&&(o+="w"),o},nodePermissions(s,o){return E.ignorePermissions?0:o.includes("r")&&!(s.mode&292)||o.includes("w")&&!(s.mode&146)||o.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!E.isDir(s.mode))return 54;var o=E.nodePermissions(s,"x");return o||(s.node_ops.lookup?0:2)},mayCreate(s,o){if(!E.isDir(s.mode))return 54;try{var h=E.lookupNode(s,o);return 20}catch{}return E.nodePermissions(s,"wx")},mayDelete(s,o,h){var f;try{f=E.lookupNode(s,o)}catch(b){return b.errno}var v=E.nodePermissions(s,"wx");if(v)return v;if(h){if(!E.isDir(f.mode))return 54;if(E.isRoot(f)||E.getPath(f)===E.cwd())return 10}else if(E.isDir(f.mode))return 31;return 0},mayOpen(s,o){return s?E.isLink(s.mode)?32:E.isDir(s.mode)&&(E.flagsToPermissionString(o)!=="r"||o&576)?31:E.nodePermissions(s,E.flagsToPermissionString(o)):44},checkOpExists(s,o){if(!s)throw new E.ErrnoError(o);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=E.MAX_OPEN_FDS;s++)if(!E.streams[s])return s;throw new E.ErrnoError(33)},getStreamChecked(s){var o=E.getStream(s);if(!o)throw new E.ErrnoError(8);return o},getStream:s=>E.streams[s],createStream(s,o=-1){return G(o>=-1),s=Object.assign(new E.FSStream,s),o==-1&&(o=E.nextfd()),s.fd=o,E.streams[o]=s,s},closeStream(s){E.streams[s]=null},dupStream(s,o=-1){var h=E.createStream(s,o);return h.stream_ops?.dup?.(h),h},doSetAttr(s,o,h){var f=s?.stream_ops.setattr,v=f?s:o;f??=o.node_ops.setattr,E.checkOpExists(f,63),f(v,h)},chrdev_stream_ops:{open(s){var o=E.getDevice(s.node.rdev);s.stream_ops=o.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new E.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,o)=>s<<8|o,registerDevice(s,o){E.devices[s]={stream_ops:o}},getDevice:s=>E.devices[s],getMounts(s){for(var o=[],h=[s];h.length;){var f=h.pop();o.push(f),h.push(...f.mounts)}return o},syncfs(s,o){typeof s=="function"&&(o=s,s=!1),E.syncFSRequests++,E.syncFSRequests>1&&C(`warning: ${E.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var h=E.getMounts(E.root.mount),f=0;function v(A){return G(E.syncFSRequests>0),E.syncFSRequests--,o(A)}function b(A){if(A)return b.errored?void 0:(b.errored=!0,v(A));++f>=h.length&&v(null)}h.forEach(A=>{if(!A.type.syncfs)return b(null);A.type.syncfs(A,s,b)})},mount(s,o,h){if(typeof s=="string")throw s;var f=h==="/",v=!h,b;if(f&&E.root)throw new E.ErrnoError(10);if(!f&&!v){var A=E.lookupPath(h,{follow_mount:!1});if(h=A.path,b=A.node,E.isMountpoint(b))throw new E.ErrnoError(10);if(!E.isDir(b.mode))throw new E.ErrnoError(54)}var I={type:s,opts:o,mountpoint:h,mounts:[]},O=s.mount(I);return O.mount=I,I.root=O,f?E.root=O:b&&(b.mounted=I,b.mount&&b.mount.mounts.push(I)),O},unmount(s){var o=E.lookupPath(s,{follow_mount:!1});if(!E.isMountpoint(o.node))throw new E.ErrnoError(28);var h=o.node,f=h.mounted,v=E.getMounts(f);Object.keys(E.nameTable).forEach(A=>{for(var I=E.nameTable[A];I;){var O=I.name_next;v.includes(I.mount)&&E.destroyNode(I),I=O}}),h.mounted=null;var b=h.mount.mounts.indexOf(f);G(b!==-1),h.mount.mounts.splice(b,1)},lookup(s,o){return s.node_ops.lookup(s,o)},mknod(s,o,h){var f=E.lookupPath(s,{parent:!0}),v=f.node,b=J.basename(s);if(!b)throw new E.ErrnoError(28);if(b==="."||b==="..")throw new E.ErrnoError(20);var A=E.mayCreate(v,b);if(A)throw new E.ErrnoError(A);if(!v.node_ops.mknod)throw new E.ErrnoError(63);return v.node_ops.mknod(v,b,o,h)},statfs(s){return E.statfsNode(E.lookupPath(s,{follow:!0}).node)},statfsStream(s){return E.statfsNode(s.node)},statfsNode(s){var o={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:E.nextInode,ffree:E.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(o,s.node_ops.statfs(s.mount.opts.root)),o},create(s,o=438){return o&=4095,o|=32768,E.mknod(s,o,0)},mkdir(s,o=511){return o&=1023,o|=16384,E.mknod(s,o,0)},mkdirTree(s,o){var h=s.split("/"),f="";for(var v of h)if(v){(f||J.isAbs(s))&&(f+="/"),f+=v;try{E.mkdir(f,o)}catch(b){if(b.errno!=20)throw b}}},mkdev(s,o,h){return typeof h>"u"&&(h=o,o=438),o|=8192,E.mknod(s,o,h)},symlink(s,o){if(!Re.resolve(s))throw new E.ErrnoError(44);var h=E.lookupPath(o,{parent:!0}),f=h.node;if(!f)throw new E.ErrnoError(44);var v=J.basename(o),b=E.mayCreate(f,v);if(b)throw new E.ErrnoError(b);if(!f.node_ops.symlink)throw new E.ErrnoError(63);return f.node_ops.symlink(f,v,s)},rename(s,o){var h=J.dirname(s),f=J.dirname(o),v=J.basename(s),b=J.basename(o),A,I,O;if(A=E.lookupPath(s,{parent:!0}),I=A.node,A=E.lookupPath(o,{parent:!0}),O=A.node,!I||!O)throw new E.ErrnoError(44);if(I.mount!==O.mount)throw new E.ErrnoError(75);var Y=E.lookupNode(I,v),re=Re.relative(s,f);if(re.charAt(0)!==".")throw new E.ErrnoError(28);if(re=Re.relative(o,h),re.charAt(0)!==".")throw new E.ErrnoError(55);var de;try{de=E.lookupNode(O,b)}catch{}if(Y!==de){var fe=E.isDir(Y.mode),he=E.mayDelete(I,v,fe);if(he)throw new E.ErrnoError(he);if(he=de?E.mayDelete(O,b,fe):E.mayCreate(O,b),he)throw new E.ErrnoError(he);if(!I.node_ops.rename)throw new E.ErrnoError(63);if(E.isMountpoint(Y)||de&&E.isMountpoint(de))throw new E.ErrnoError(10);if(O!==I&&(he=E.nodePermissions(I,"w"),he))throw new E.ErrnoError(he);E.hashRemoveNode(Y);try{I.node_ops.rename(Y,O,b),Y.parent=O}catch(ve){throw ve}finally{E.hashAddNode(Y)}}},rmdir(s){var o=E.lookupPath(s,{parent:!0}),h=o.node,f=J.basename(s),v=E.lookupNode(h,f),b=E.mayDelete(h,f,!0);if(b)throw new E.ErrnoError(b);if(!h.node_ops.rmdir)throw new E.ErrnoError(63);if(E.isMountpoint(v))throw new E.ErrnoError(10);h.node_ops.rmdir(h,f),E.destroyNode(v)},readdir(s){var o=E.lookupPath(s,{follow:!0}),h=o.node,f=E.checkOpExists(h.node_ops.readdir,54);return f(h)},unlink(s){var o=E.lookupPath(s,{parent:!0}),h=o.node;if(!h)throw new E.ErrnoError(44);var f=J.basename(s),v=E.lookupNode(h,f),b=E.mayDelete(h,f,!1);if(b)throw new E.ErrnoError(b);if(!h.node_ops.unlink)throw new E.ErrnoError(63);if(E.isMountpoint(v))throw new E.ErrnoError(10);h.node_ops.unlink(h,f),E.destroyNode(v)},readlink(s){var o=E.lookupPath(s),h=o.node;if(!h)throw new E.ErrnoError(44);if(!h.node_ops.readlink)throw new E.ErrnoError(28);return h.node_ops.readlink(h)},stat(s,o){var h=E.lookupPath(s,{follow:!o}),f=h.node,v=E.checkOpExists(f.node_ops.getattr,63);return v(f)},fstat(s){var o=E.getStreamChecked(s),h=o.node,f=o.stream_ops.getattr,v=f?o:h;return f??=h.node_ops.getattr,E.checkOpExists(f,63),f(v)},lstat(s){return E.stat(s,!0)},doChmod(s,o,h,f){E.doSetAttr(s,o,{mode:h&4095|o.mode&-4096,ctime:Date.now(),dontFollow:f})},chmod(s,o,h){var f;if(typeof s=="string"){var v=E.lookupPath(s,{follow:!h});f=v.node}else f=s;E.doChmod(null,f,o,h)},lchmod(s,o){E.chmod(s,o,!0)},fchmod(s,o){var h=E.getStreamChecked(s);E.doChmod(h,h.node,o,!1)},doChown(s,o,h){E.doSetAttr(s,o,{timestamp:Date.now(),dontFollow:h})},chown(s,o,h,f){var v;if(typeof s=="string"){var b=E.lookupPath(s,{follow:!f});v=b.node}else v=s;E.doChown(null,v,f)},lchown(s,o,h){E.chown(s,o,h,!0)},fchown(s,o,h){var f=E.getStreamChecked(s);E.doChown(f,f.node,!1)},doTruncate(s,o,h){if(E.isDir(o.mode))throw new E.ErrnoError(31);if(!E.isFile(o.mode))throw new E.ErrnoError(28);var f=E.nodePermissions(o,"w");if(f)throw new E.ErrnoError(f);E.doSetAttr(s,o,{size:h,timestamp:Date.now()})},truncate(s,o){if(o<0)throw new E.ErrnoError(28);var h;if(typeof s=="string"){var f=E.lookupPath(s,{follow:!0});h=f.node}else h=s;E.doTruncate(null,h,o)},ftruncate(s,o){var h=E.getStreamChecked(s);if(o<0||(h.flags&2097155)===0)throw new E.ErrnoError(28);E.doTruncate(h,h.node,o)},utime(s,o,h){var f=E.lookupPath(s,{follow:!0}),v=f.node,b=E.checkOpExists(v.node_ops.setattr,63);b(v,{atime:o,mtime:h})},open(s,o,h=438){if(s==="")throw new E.ErrnoError(44);o=typeof o=="string"?cn(o):o,o&64?h=h&4095|32768:h=0;var f,v;if(typeof s=="object")f=s;else{v=s.endsWith("/");var b=E.lookupPath(s,{follow:!(o&131072),noent_okay:!0});f=b.node,s=b.path}var A=!1;if(o&64)if(f){if(o&128)throw new E.ErrnoError(20)}else{if(v)throw new E.ErrnoError(31);f=E.mknod(s,h|511,0),A=!0}if(!f)throw new E.ErrnoError(44);if(E.isChrdev(f.mode)&&(o&=-513),o&65536&&!E.isDir(f.mode))throw new E.ErrnoError(54);if(!A){var I=E.mayOpen(f,o);if(I)throw new E.ErrnoError(I)}o&512&&!A&&E.truncate(f,0),o&=-131713;var O=E.createStream({node:f,path:E.getPath(f),flags:o,seekable:!0,position:0,stream_ops:f.stream_ops,ungotten:[],error:!1});return O.stream_ops.open&&O.stream_ops.open(O),A&&E.chmod(f,h&511),t.logReadFiles&&!(o&1)&&(s in E.readFiles||(E.readFiles[s]=1)),O},close(s){if(E.isClosed(s))throw new E.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(o){throw o}finally{E.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,o,h){if(E.isClosed(s))throw new E.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new E.ErrnoError(70);if(h!=0&&h!=1&&h!=2)throw new E.ErrnoError(28);return s.position=s.stream_ops.llseek(s,o,h),s.ungotten=[],s.position},read(s,o,h,f,v){if(G(h>=0),f<0||v<0)throw new E.ErrnoError(28);if(E.isClosed(s))throw new E.ErrnoError(8);if((s.flags&2097155)===1)throw new E.ErrnoError(8);if(E.isDir(s.node.mode))throw new E.ErrnoError(31);if(!s.stream_ops.read)throw new E.ErrnoError(28);var b=typeof v<"u";if(!b)v=s.position;else if(!s.seekable)throw new E.ErrnoError(70);var A=s.stream_ops.read(s,o,h,f,v);return b||(s.position+=A),A},write(s,o,h,f,v,b){if(G(h>=0),f<0||v<0)throw new E.ErrnoError(28);if(E.isClosed(s))throw new E.ErrnoError(8);if((s.flags&2097155)===0)throw new E.ErrnoError(8);if(E.isDir(s.node.mode))throw new E.ErrnoError(31);if(!s.stream_ops.write)throw new E.ErrnoError(28);s.seekable&&s.flags&1024&&E.llseek(s,0,2);var A=typeof v<"u";if(!A)v=s.position;else if(!s.seekable)throw new E.ErrnoError(70);var I=s.stream_ops.write(s,o,h,f,v,b);return A||(s.position+=I),I},mmap(s,o,h,f,v){if((f&2)!==0&&(v&2)===0&&(s.flags&2097155)!==2)throw new E.ErrnoError(2);if((s.flags&2097155)===1)throw new E.ErrnoError(2);if(!s.stream_ops.mmap)throw new E.ErrnoError(43);if(!o)throw new E.ErrnoError(28);return s.stream_ops.mmap(s,o,h,f,v)},msync(s,o,h,f,v){return G(h>=0),s.stream_ops.msync?s.stream_ops.msync(s,o,h,f,v):0},ioctl(s,o,h){if(!s.stream_ops.ioctl)throw new E.ErrnoError(59);return s.stream_ops.ioctl(s,o,h)},readFile(s,o={}){if(o.flags=o.flags||0,o.encoding=o.encoding||"binary",o.encoding!=="utf8"&&o.encoding!=="binary")throw new Error(`Invalid encoding type "${o.encoding}"`);var h=E.open(s,o.flags),f=E.stat(s),v=f.size,b=new Uint8Array(v);return E.read(h,b,0,v,0),o.encoding==="utf8"&&(b=Mi(b)),E.close(h),b},writeFile(s,o,h={}){h.flags=h.flags||577;var f=E.open(s,h.flags,h.mode);if(typeof o=="string"&&(o=new Uint8Array(_t(o,!0))),ArrayBuffer.isView(o))E.write(f,o,0,o.byteLength,void 0,h.canOwn);else throw new Error("Unsupported data type");E.close(f)},cwd:()=>E.currentPath,chdir(s){var o=E.lookupPath(s,{follow:!0});if(o.node===null)throw new E.ErrnoError(44);if(!E.isDir(o.node.mode))throw new E.ErrnoError(54);var h=E.nodePermissions(o.node,"x");if(h)throw new E.ErrnoError(h);E.currentPath=o.path},createDefaultDirectories(){E.mkdir("/tmp"),E.mkdir("/home"),E.mkdir("/home/web_user")},createDefaultDevices(){E.mkdir("/dev"),E.registerDevice(E.makedev(1,3),{read:()=>0,write:(f,v,b,A,I)=>A,llseek:()=>0}),E.mkdev("/dev/null",E.makedev(1,3)),ht.register(E.makedev(5,0),ht.default_tty_ops),ht.register(E.makedev(6,0),ht.default_tty1_ops),E.mkdev("/dev/tty",E.makedev(5,0)),E.mkdev("/dev/tty1",E.makedev(6,0));var s=new Uint8Array(1024),o=0,h=()=>(o===0&&(He(s),o=s.byteLength),s[--o]);E.createDevice("/dev","random",h),E.createDevice("/dev","urandom",h),E.mkdir("/dev/shm"),E.mkdir("/dev/shm/tmp")},createSpecialDirectories(){E.mkdir("/proc");var s=E.mkdir("/proc/self");E.mkdir("/proc/self/fd"),E.mount({mount(){var o=E.createNode(s,"fd",16895,73);return o.stream_ops={llseek:ze.stream_ops.llseek},o.node_ops={lookup(h,f){var v=+f,b=E.getStreamChecked(v),A={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>b.path},id:v+1};return A.parent=A,A},readdir(){return Array.from(E.streams.entries()).filter(([h,f])=>f).map(([h,f])=>h.toString())}},o}},{},"/proc/self/fd")},createStandardStreams(s,o,h){s?E.createDevice("/dev","stdin",s):E.symlink("/dev/tty","/dev/stdin"),o?E.createDevice("/dev","stdout",null,o):E.symlink("/dev/tty","/dev/stdout"),h?E.createDevice("/dev","stderr",null,h):E.symlink("/dev/tty1","/dev/stderr");var f=E.open("/dev/stdin",0),v=E.open("/dev/stdout",1),b=E.open("/dev/stderr",1);G(f.fd===0,`invalid handle for stdin (${f.fd})`),G(v.fd===1,`invalid handle for stdout (${v.fd})`),G(b.fd===2,`invalid handle for stderr (${b.fd})`)},staticInit(){E.nameTable=new Array(4096),E.mount(ze,{},"/"),E.createDefaultDirectories(),E.createDefaultDevices(),E.createSpecialDirectories(),E.filesystems={MEMFS:ze}},init(s,o,h){G(!E.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),E.initialized=!0,s??=t.stdin,o??=t.stdout,h??=t.stderr,E.createStandardStreams(s,o,h)},quit(){E.initialized=!1,oc(0);for(var s of E.streams)s&&E.close(s)},findObject(s,o){var h=E.analyzePath(s,o);return h.exists?h.object:null},analyzePath(s,o){try{var h=E.lookupPath(s,{follow:!o});s=h.path}catch{}var f={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var h=E.lookupPath(s,{parent:!0});f.parentExists=!0,f.parentPath=h.path,f.parentObject=h.node,f.name=J.basename(s),h=E.lookupPath(s,{follow:!o}),f.exists=!0,f.path=h.path,f.object=h.node,f.name=h.node.name,f.isRoot=h.path==="/"}catch(v){f.error=v.errno}return f},createPath(s,o,h,f){s=typeof s=="string"?s:E.getPath(s);for(var v=o.split("/").reverse();v.length;){var b=v.pop();if(b){var A=J.join2(s,b);try{E.mkdir(A)}catch(I){if(I.errno!=20)throw I}s=A}}return A},createFile(s,o,h,f,v){var b=J.join2(typeof s=="string"?s:E.getPath(s),o),A=Di(f,v);return E.create(b,A)},createDataFile(s,o,h,f,v,b){var A=o;s&&(s=typeof s=="string"?s:E.getPath(s),A=o?J.join2(s,o):s);var I=Di(f,v),O=E.create(A,I);if(h){if(typeof h=="string"){for(var Y=new Array(h.length),re=0,de=h.length;re<de;++re)Y[re]=h.charCodeAt(re);h=Y}E.chmod(O,I|146);var fe=E.open(O,577);E.write(fe,h,0,h.length,0,b),E.close(fe),E.chmod(O,I)}},createDevice(s,o,h,f){var v=J.join2(typeof s=="string"?s:E.getPath(s),o),b=Di(!!h,!!f);E.createDevice.major??=64;var A=E.makedev(E.createDevice.major++,0);return E.registerDevice(A,{open(I){I.seekable=!1},close(I){f?.buffer?.length&&f(10)},read(I,O,Y,re,de){for(var fe=0,he=0;he<re;he++){var ve;try{ve=h()}catch{throw new E.ErrnoError(29)}if(ve===void 0&&fe===0)throw new E.ErrnoError(6);if(ve==null)break;fe++,O[Y+he]=ve}return fe&&(I.node.atime=Date.now()),fe},write(I,O,Y,re,de){for(var fe=0;fe<re;fe++)try{f(O[Y+fe])}catch{throw new E.ErrnoError(29)}return re&&(I.node.mtime=I.node.ctime=Date.now()),fe}}),E.mkdev(v,b,A)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=w(s.url),s.usedBytes=s.contents.length}catch{throw new E.ErrnoError(29)}},createLazyFile(s,o,h,f,v){class b{lengthKnown=!1;chunks=[];get(he){if(!(he>this.length-1||he<0)){var ve=he%this.chunkSize,it=he/this.chunkSize|0;return this.getter(it)[ve]}}setDataGetter(he){this.getter=he}cacheLength(){var he=new XMLHttpRequest;if(he.open("HEAD",h,!1),he.send(null),!(he.status>=200&&he.status<300||he.status===304))throw new Error("Couldn't load "+h+". Status: "+he.status);var ve=Number(he.getResponseHeader("Content-length")),it,Mt=(it=he.getResponseHeader("Accept-Ranges"))&&it==="bytes",vt=(it=he.getResponseHeader("Content-Encoding"))&&it==="gzip",Gt=1024*1024;Mt||(Gt=ve);var At=(rn,Sn)=>{if(rn>Sn)throw new Error("invalid range ("+rn+", "+Sn+") or no bytes requested!");if(Sn>ve-1)throw new Error("only "+ve+" bytes available! programmer error!");var Nt=new XMLHttpRequest;if(Nt.open("GET",h,!1),ve!==Gt&&Nt.setRequestHeader("Range","bytes="+rn+"-"+Sn),Nt.responseType="arraybuffer",Nt.overrideMimeType&&Nt.overrideMimeType("text/plain; charset=x-user-defined"),Nt.send(null),!(Nt.status>=200&&Nt.status<300||Nt.status===304))throw new Error("Couldn't load "+h+". Status: "+Nt.status);return Nt.response!==void 0?new Uint8Array(Nt.response||[]):_t(Nt.responseText||"",!0)},pn=this;pn.setDataGetter(rn=>{var Sn=rn*Gt,Nt=(rn+1)*Gt-1;if(Nt=Math.min(Nt,ve-1),typeof pn.chunks[rn]>"u"&&(pn.chunks[rn]=At(Sn,Nt)),typeof pn.chunks[rn]>"u")throw new Error("doXHR failed!");return pn.chunks[rn]}),(vt||!ve)&&(Gt=ve=1,ve=this.getter(0).length,Gt=ve,D("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=ve,this._chunkSize=Gt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var A=new b,I={isDevice:!1,contents:A}}else var I={isDevice:!1,url:h};var O=E.createFile(s,o,I,f,v);I.contents?O.contents=I.contents:I.url&&(O.contents=null,O.url=I.url),Object.defineProperties(O,{usedBytes:{get:function(){return this.contents.length}}});var Y={},re=Object.keys(O.stream_ops);re.forEach(fe=>{var he=O.stream_ops[fe];Y[fe]=(...ve)=>(E.forceLoadFile(O),he(...ve))});function de(fe,he,ve,it,Mt){var vt=fe.node.contents;if(Mt>=vt.length)return 0;var Gt=Math.min(vt.length-Mt,it);if(G(Gt>=0),vt.slice)for(var At=0;At<Gt;At++)he[ve+At]=vt[Mt+At];else for(var At=0;At<Gt;At++)he[ve+At]=vt.get(Mt+At);return Gt}return Y.read=(fe,he,ve,it,Mt)=>(E.forceLoadFile(O),de(fe,he,ve,it,Mt)),Y.mmap=(fe,he,ve,it,Mt)=>{E.forceLoadFile(O);var vt=Ht(he);if(!vt)throw new E.ErrnoError(48);return de(fe,Qe,vt,he,ve),{ptr:vt,allocated:!0}},O.stream_ops=Y,O},absolutePath(){me("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){me("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){me("FS.createLink has been removed; use FS.symlink instead")},joinPath(){me("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){me("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){me("FS.standardizePath has been removed; use PATH.normalize instead")}},pt={DEFAULT_POLLMASK:5,calculateAt(s,o,h){if(J.isAbs(o))return o;var f;if(s===-100)f=E.cwd();else{var v=pt.getStreamFromFD(s);f=v.path}if(o.length==0){if(!h)throw new E.ErrnoError(44);return f}return f+"/"+o},writeStat(s,o){Fe[s>>2]=o.dev,Fe[s+4>>2]=o.mode,je[s+8>>2]=o.nlink,Fe[s+12>>2]=o.uid,Fe[s+16>>2]=o.gid,Fe[s+20>>2]=o.rdev,$[s+24>>3]=BigInt(o.size),Fe[s+32>>2]=4096,Fe[s+36>>2]=o.blocks;var h=o.atime.getTime(),f=o.mtime.getTime(),v=o.ctime.getTime();return $[s+40>>3]=BigInt(Math.floor(h/1e3)),je[s+48>>2]=h%1e3*1e3*1e3,$[s+56>>3]=BigInt(Math.floor(f/1e3)),je[s+64>>2]=f%1e3*1e3*1e3,$[s+72>>3]=BigInt(Math.floor(v/1e3)),je[s+80>>2]=v%1e3*1e3*1e3,$[s+88>>3]=BigInt(o.ino),0},writeStatFs(s,o){Fe[s+4>>2]=o.bsize,Fe[s+40>>2]=o.bsize,Fe[s+8>>2]=o.blocks,Fe[s+12>>2]=o.bfree,Fe[s+16>>2]=o.bavail,Fe[s+20>>2]=o.files,Fe[s+24>>2]=o.ffree,Fe[s+28>>2]=o.fsid,Fe[s+44>>2]=o.flags,Fe[s+36>>2]=o.namelen},doMsync(s,o,h,f,v){if(!E.isFile(o.node.mode))throw new E.ErrnoError(43);if(f&2)return 0;var b=Rt.slice(s,s+h);E.msync(o,b,v,h,f)},getStreamFromFD(s){var o=E.getStreamChecked(s);return o},varargs:void 0,getStr(s){var o=dn(s);return o}};function Cn(s,o,h){try{var f=pt.getStreamFromFD(s);if(G(!h),f.fd===o)return-28;if(o<0||o>=E.MAX_OPEN_FDS)return-8;var v=E.getStream(o);return v&&E.close(v),E.dupStream(f,o).fd}catch(b){if(typeof E>"u"||b.name!=="ErrnoError")throw b;return-b.errno}}var It=()=>{G(pt.varargs!=null);var s=Fe[+pt.varargs>>2];return pt.varargs+=4,s},zt=It;function kn(s,o,h){pt.varargs=h;try{var f=pt.getStreamFromFD(s);switch(o){case 0:{var v=It();if(v<0)return-28;for(;E.streams[v];)v++;var b;return b=E.dupStream(f,v),b.fd}case 1:case 2:return 0;case 3:return f.flags;case 4:{var v=It();return f.flags|=v,0}case 12:{var v=zt(),A=0;return wt[v+A>>1]=2,0}case 13:case 14:return 0}return-28}catch(I){if(typeof E>"u"||I.name!=="ErrnoError")throw I;return-I.errno}}function fa(s,o){try{return pt.writeStat(o,E.fstat(s))}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function np(s,o,h){pt.varargs=h;try{var f=pt.getStreamFromFD(s);switch(o){case 21509:return f.tty?0:-59;case 21505:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcgets){var v=f.tty.ops.ioctl_tcgets(f),b=zt();Fe[b>>2]=v.c_iflag||0,Fe[b+4>>2]=v.c_oflag||0,Fe[b+8>>2]=v.c_cflag||0,Fe[b+12>>2]=v.c_lflag||0;for(var A=0;A<32;A++)Qe[b+A+17]=v.c_cc[A]||0;return 0}return 0}case 21510:case 21511:case 21512:return f.tty?0:-59;case 21506:case 21507:case 21508:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcsets){for(var b=zt(),I=Fe[b>>2],O=Fe[b+4>>2],Y=Fe[b+8>>2],re=Fe[b+12>>2],de=[],A=0;A<32;A++)de.push(Qe[b+A+17]);return f.tty.ops.ioctl_tcsets(f.tty,o,{c_iflag:I,c_oflag:O,c_cflag:Y,c_lflag:re,c_cc:de})}return 0}case 21519:{if(!f.tty)return-59;var b=zt();return Fe[b>>2]=0,0}case 21520:return f.tty?-28:-59;case 21531:{var b=zt();return E.ioctl(f,o,b)}case 21523:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tiocgwinsz){var fe=f.tty.ops.ioctl_tiocgwinsz(f.tty),b=zt();wt[b>>1]=fe[0],wt[b+2>>1]=fe[1]}return 0}case 21524:return f.tty?0:-59;case 21515:return f.tty?0:-59;default:return-28}}catch(he){if(typeof E>"u"||he.name!=="ErrnoError")throw he;return-he.errno}}function ip(s,o){try{return s=pt.getStr(s),pt.writeStat(o,E.lstat(s))}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function rp(s,o,h,f){try{o=pt.getStr(o);var v=f&256,b=f&4096;return f=f&-6401,G(!f,`unknown flags in __syscall_newfstatat: ${f}`),o=pt.calculateAt(s,o,b),pt.writeStat(h,v?E.lstat(o):E.stat(o))}catch(A){if(typeof E>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function sp(s,o,h,f){pt.varargs=f;try{o=pt.getStr(o),o=pt.calculateAt(s,o);var v=f?It():0;return E.open(o,h,v).fd}catch(b){if(typeof E>"u"||b.name!=="ErrnoError")throw b;return-b.errno}}function ap(s,o){try{return s=pt.getStr(s),pt.writeStat(o,E.stat(s))}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}var op=()=>me("native code called abort()"),tn=s=>{for(var o="";;){var h=Rt[s++];if(!h)return o;o+=String.fromCharCode(h)}},Mr={},Ki={},pa={},hs=class extends Error{constructor(o){super(o),this.name="BindingError"}},St=s=>{throw new hs(s)};function lp(s,o,h={}){var f=o.name;if(s||St(`type "${f}" must have a positive integer typeid pointer`),Ki.hasOwnProperty(s)){if(h.ignoreDuplicateRegistrations)return;St(`Cannot register type '${f}' twice`)}if(Ki[s]=o,delete pa[s],Mr.hasOwnProperty(s)){var v=Mr[s];delete Mr[s],v.forEach(b=>b())}}function zn(s,o,h={}){if(o.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return lp(s,o,h)}var Zh=(s,o,h)=>{switch(o){case 1:return h?f=>Qe[f]:f=>Rt[f];case 2:return h?f=>wt[f>>1]:f=>Qt[f>>1];case 4:return h?f=>Fe[f>>2]:f=>je[f>>2];case 8:return h?f=>$[f>>3]:f=>yn[f>>3];default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},Qi=s=>{if(s===null)return"null";var o=typeof s;return o==="object"||o==="array"||o==="function"?s.toString():""+s},jh=(s,o,h,f)=>{if(o<h||o>f)throw new TypeError(`Passing a number "${Qi(o)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${h}, ${f}]!`)},cp=(s,o,h,f,v)=>{o=tn(o);let b=f===0n,A=I=>I;if(b){let I=h*8;A=O=>BigInt.asUintN(I,O),v=A(v)}zn(s,{name:o,fromWireType:A,toWireType:(I,O)=>{if(typeof O=="number")O=BigInt(O);else if(typeof O!="bigint")throw new TypeError(`Cannot convert "${Qi(O)}" to ${this.name}`);return jh(o,O,f,v),O},argPackAdvance:si,readValueFromPointer:Zh(o,h,!b),destructorFunction:null})},si=8,hp=(s,o,h,f)=>{o=tn(o),zn(s,{name:o,fromWireType:function(v){return!!v},toWireType:function(v,b){return b?h:f},argPackAdvance:si,readValueFromPointer:function(v){return this.fromWireType(Rt[v])},destructorFunction:null})},up=s=>({count:s.count,deleteScheduled:s.deleteScheduled,preservePointerOnDelete:s.preservePointerOnDelete,ptr:s.ptr,ptrType:s.ptrType,smartPtr:s.smartPtr,smartPtrType:s.smartPtrType}),Zl=s=>{function o(h){return h.$$.ptrType.registeredClass.name}St(o(s)+" instance already deleted")},jl=!1,Kh=s=>{},dp=s=>{s.smartPtr?s.smartPtrType.rawDestructor(s.smartPtr):s.ptrType.registeredClass.rawDestructor(s.ptr)},Qh=s=>{s.count.value-=1;var o=s.count.value===0;o&&dp(s)},eu=(s,o,h)=>{if(o===h)return s;if(h.baseClass===void 0)return null;var f=eu(s,o,h.baseClass);return f===null?null:h.downcast(f)},tu={},fp={},pp=(s,o)=>{for(o===void 0&&St("ptr should not be undefined");s.baseClass;)o=s.upcast(o),s=s.baseClass;return o},mp=(s,o)=>(o=pp(s,o),fp[o]),gp=class extends Error{constructor(o){super(o),this.name="InternalError"}},ma=s=>{throw new gp(s)},ga=(s,o)=>{(!o.ptrType||!o.ptr)&&ma("makeClassHandle requires ptr and ptrType");var h=!!o.smartPtrType,f=!!o.smartPtr;return h!==f&&ma("Both smartPtrType and smartPtr must be specified"),o.count={value:1},us(Object.create(s,{$$:{value:o,writable:!0}}))};function nu(s){var o=this.getPointee(s);if(!o)return this.destructor(s),null;var h=mp(this.registeredClass,o);if(h!==void 0){if(h.$$.count.value===0)return h.$$.ptr=o,h.$$.smartPtr=s,h.clone();var f=h.clone();return this.destructor(s),f}function v(){return this.isSmartPointer?ga(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:o,smartPtrType:this,smartPtr:s}):ga(this.registeredClass.instancePrototype,{ptrType:this,ptr:s})}var b=this.registeredClass.getActualType(o),A=tu[b];if(!A)return v.call(this);var I;this.isConst?I=A.constPointerType:I=A.pointerType;var O=eu(o,this.registeredClass,I.registeredClass);return O===null?v.call(this):this.isSmartPointer?ga(I.registeredClass.instancePrototype,{ptrType:I,ptr:O,smartPtrType:this,smartPtr:s}):ga(I.registeredClass.instancePrototype,{ptrType:I,ptr:O})}var us=s=>typeof FinalizationRegistry>"u"?(us=o=>o,s):(jl=new FinalizationRegistry(o=>{console.warn(o.leakWarning),Qh(o.$$)}),us=o=>{var h=o.$$,f=!!h.smartPtr;if(f){var v={$$:h},b=h.ptrType.registeredClass,A=new Error(`Embind found a leaked C++ instance ${b.name} <${Bt(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(A,nu),v.leakWarning=A.stack.replace(/^Error: /,""),jl.register(o,v,o)}return o},Kh=o=>jl.unregister(o),us(s)),_a=[],_p=()=>{for(;_a.length;){var s=_a.pop();s.$$.deleteScheduled=!1,s.delete()}},iu,vp=()=>{let s=va.prototype;Object.assign(s,{isAliasOf(h){if(!(this instanceof va)||!(h instanceof va))return!1;var f=this.$$.ptrType.registeredClass,v=this.$$.ptr;h.$$=h.$$;for(var b=h.$$.ptrType.registeredClass,A=h.$$.ptr;f.baseClass;)v=f.upcast(v),f=f.baseClass;for(;b.baseClass;)A=b.upcast(A),b=b.baseClass;return f===b&&v===A},clone(){if(this.$$.ptr||Zl(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var h=us(Object.create(Object.getPrototypeOf(this),{$$:{value:up(this.$$)}}));return h.$$.count.value+=1,h.$$.deleteScheduled=!1,h},delete(){this.$$.ptr||Zl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&St("Object already scheduled for deletion"),Kh(this),Qh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Zl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&St("Object already scheduled for deletion"),_a.push(this),_a.length===1&&iu&&iu(_p),this.$$.deleteScheduled=!0,this}});let o=Symbol.dispose;o&&(s[o]=s.delete)};function va(){}var xa=(s,o)=>Object.defineProperty(o,"name",{value:s}),Kl=(s,o,h)=>{if(s[o].overloadTable===void 0){var f=s[o];s[o]=function(...v){return s[o].overloadTable.hasOwnProperty(v.length)||St(`Function '${h}' called with an invalid number of arguments (${v.length}) - expects one of (${s[o].overloadTable})!`),s[o].overloadTable[v.length].apply(this,v)},s[o].overloadTable=[],s[o].overloadTable[f.argCount]=f}},Ql=(s,o,h)=>{t.hasOwnProperty(s)?((h===void 0||t[s].overloadTable!==void 0&&t[s].overloadTable[h]!==void 0)&&St(`Cannot register public name '${s}' twice`),Kl(t,s,s),t[s].overloadTable.hasOwnProperty(h)&&St(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`),t[s].overloadTable[h]=o):(t[s]=o,t[s].argCount=h)},xp=48,yp=57,Sp=s=>{G(typeof s=="string"),s=s.replace(/[^a-zA-Z0-9_]/g,"$");var o=s.charCodeAt(0);return o>=xp&&o<=yp?`_${s}`:s};function Mp(s,o,h,f,v,b,A,I){this.name=s,this.constructor=o,this.instancePrototype=h,this.rawDestructor=f,this.baseClass=v,this.getActualType=b,this.upcast=A,this.downcast=I,this.pureVirtualFunctions=[]}var ya=(s,o,h)=>{for(;o!==h;)o.upcast||St(`Expected null or instance of ${h.name}, got an instance of ${o.name}`),s=o.upcast(s),o=o.baseClass;return s};function bp(s,o){if(o===null)return this.isReference&&St(`null is not a valid ${this.name}`),0;o.$$||St(`Cannot pass "${Qi(o)}" as a ${this.name}`),o.$$.ptr||St(`Cannot pass deleted object as a pointer of type ${this.name}`);var h=o.$$.ptrType.registeredClass,f=ya(o.$$.ptr,h,this.registeredClass);return f}function wp(s,o){var h;if(o===null)return this.isReference&&St(`null is not a valid ${this.name}`),this.isSmartPointer?(h=this.rawConstructor(),s!==null&&s.push(this.rawDestructor,h),h):0;(!o||!o.$$)&&St(`Cannot pass "${Qi(o)}" as a ${this.name}`),o.$$.ptr||St(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&o.$$.ptrType.isConst&&St(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);var f=o.$$.ptrType.registeredClass;if(h=ya(o.$$.ptr,f,this.registeredClass),this.isSmartPointer)switch(o.$$.smartPtr===void 0&&St("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:o.$$.smartPtrType===this?h=o.$$.smartPtr:St(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:h=o.$$.smartPtr;break;case 2:if(o.$$.smartPtrType===this)h=o.$$.smartPtr;else{var v=o.clone();h=this.rawShare(h,nn.toHandle(()=>v.delete())),s!==null&&s.push(this.rawDestructor,h)}break;default:St("Unsupporting sharing policy")}return h}function Ep(s,o){if(o===null)return this.isReference&&St(`null is not a valid ${this.name}`),0;o.$$||St(`Cannot pass "${Qi(o)}" as a ${this.name}`),o.$$.ptr||St(`Cannot pass deleted object as a pointer of type ${this.name}`),o.$$.ptrType.isConst&&St(`Cannot convert argument of type ${o.$$.ptrType.name} to parameter type ${this.name}`);var h=o.$$.ptrType.registeredClass,f=ya(o.$$.ptr,h,this.registeredClass);return f}function Sa(s){return this.fromWireType(je[s>>2])}var Tp=()=>{Object.assign(Ma.prototype,{getPointee(s){return this.rawGetPointee&&(s=this.rawGetPointee(s)),s},destructor(s){this.rawDestructor?.(s)},argPackAdvance:si,readValueFromPointer:Sa,fromWireType:nu})};function Ma(s,o,h,f,v,b,A,I,O,Y,re){this.name=s,this.registeredClass=o,this.isReference=h,this.isConst=f,this.isSmartPointer=v,this.pointeeType=b,this.sharingPolicy=A,this.rawGetPointee=I,this.rawConstructor=O,this.rawShare=Y,this.rawDestructor=re,!v&&o.baseClass===void 0?f?(this.toWireType=bp,this.destructorFunction=null):(this.toWireType=Ep,this.destructorFunction=null):this.toWireType=wp}var ru=(s,o,h)=>{t.hasOwnProperty(s)||ma("Replacing nonexistent public symbol"),t[s].overloadTable!==void 0&&h!==void 0?t[s].overloadTable[h]=o:(t[s]=o,t[s].argCount=h)},su=[],ba,Te=s=>{var o=su[s];return o||(su[s]=o=ba.get(s)),G(ba.get(s)==o,"JavaScript-side Wasm function table mirror is out of date!"),o},ai=(s,o,h=!1)=>{G(!h,"Async bindings are only supported with JSPI."),s=tn(s);function f(){var b=Te(o);return b}var v=f();return typeof v!="function"&&St(`unknown function pointer with signature ${s}: ${o}`),v};class Ap extends Error{}var au=s=>{var o=wu(s),h=tn(o);return $n(o),h},er=(s,o)=>{var h=[],f={};function v(b){if(!f[b]&&!Ki[b]){if(pa[b]){pa[b].forEach(v);return}h.push(b),f[b]=!0}}throw o.forEach(v),new Ap(`${s}: `+h.map(au).join([", "]))},Xn=(s,o,h)=>{s.forEach(I=>pa[I]=o);function f(I){var O=h(I);O.length!==s.length&&ma("Mismatched type converter count");for(var Y=0;Y<s.length;++Y)zn(s[Y],O[Y])}var v=new Array(o.length),b=[],A=0;o.forEach((I,O)=>{Ki.hasOwnProperty(I)?v[O]=Ki[I]:(b.push(I),Mr.hasOwnProperty(I)||(Mr[I]=[]),Mr[I].push(()=>{v[O]=Ki[I],++A,A===b.length&&f(v)}))}),b.length===0&&f(v)},Rp=(s,o,h,f,v,b,A,I,O,Y,re,de,fe)=>{re=tn(re),b=ai(v,b),I&&=ai(A,I),Y&&=ai(O,Y),fe=ai(de,fe);var he=Sp(re);Ql(he,function(){er(`Cannot construct ${re} due to unbound types`,[f])}),Xn([s,o,h],f?[f]:[],ve=>{ve=ve[0];var it,Mt;f?(it=ve.registeredClass,Mt=it.instancePrototype):Mt=va.prototype;var vt=xa(re,function(...Nt){if(Object.getPrototypeOf(this)!==Gt)throw new hs(`Use 'new' to construct ${re}`);if(At.constructor_body===void 0)throw new hs(`${re} has no accessible constructor`);var ir=At.constructor_body[Nt.length];if(ir===void 0)throw new hs(`Tried to invoke ctor of ${re} with invalid number of parameters (${Nt.length}) - expected (${Object.keys(At.constructor_body).toString()}) parameters instead!`);return ir.apply(this,Nt)}),Gt=Object.create(Mt,{constructor:{value:vt}});vt.prototype=Gt;var At=new Mp(re,vt,Gt,fe,it,b,I,Y);At.baseClass&&(At.baseClass.__derivedClasses??=[],At.baseClass.__derivedClasses.push(At));var pn=new Ma(re,At,!0,!1,!1),rn=new Ma(re+"*",At,!1,!1,!1),Sn=new Ma(re+" const*",At,!1,!0,!1);return tu[s]={pointerType:rn,constPointerType:Sn},ru(he,vt),[pn,rn,Sn]})},ec=s=>{for(;s.length;){var o=s.pop(),h=s.pop();h(o)}};function ou(s){for(var o=1;o<s.length;++o)if(s[o]!==null&&s[o].destructorFunction===void 0)return!0;return!1}function Cp(s,o,h,f,v){if(s<o||s>h){var b=o==h?o:`${o} to ${h}`;v(`function ${f} called with ${s} arguments, expected ${b}`)}}function Pp(s,o,h,f){var v=ou(s),b=s.length-2,A=[],I=["fn"];o&&I.push("thisWired");for(var O=0;O<b;++O)A.push(`arg${O}`),I.push(`arg${O}Wired`);A=A.join(","),I=I.join(",");var Y=`return function (${A}) {
`;Y+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,v&&(Y+=`var destructors = [];
`);var re=v?"destructors":"null",de=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];o&&(Y+=`var thisWired = classParam['toWireType'](${re}, this);
`);for(var O=0;O<b;++O)Y+=`var arg${O}Wired = argType${O}['toWireType'](${re}, arg${O});
`,de.push(`argType${O}`);Y+=(h||f?"var rv = ":"")+`invoker(${I});
`;var fe=h?"rv":"";if(v)Y+=`runDestructors(destructors);
`;else for(var O=o?1:2;O<s.length;++O){var he=O===1?"thisWired":"arg"+(O-2)+"Wired";s[O].destructorFunction!==null&&(Y+=`${he}_dtor(${he});
`,de.push(`${he}_dtor`))}return h&&(Y+=`var ret = retType['fromWireType'](rv);
return ret;
`),Y+=`}
`,de.push("checkArgCount","minArgs","maxArgs"),Y=`if (arguments.length !== ${de.length}){ throw new Error(humanName + "Expected ${de.length} closure arguments " + arguments.length + " given."); }
${Y}`,[de,Y]}function Ip(s){for(var o=s.length-2,h=s.length-1;h>=2&&s[h].optional;--h)o--;return o}function wa(s,o,h,f,v,b){var A=o.length;A<2&&St("argTypes array size mismatch! Must at least get return value and 'this' types!"),G(!b,"Async bindings are only supported with JSPI.");for(var I=o[1]!==null&&h!==null,O=ou(o),Y=o[0].name!=="void",re=A-2,de=Ip(o),fe=[s,St,f,v,ec,o[0],o[1]],he=0;he<A-2;++he)fe.push(o[he+2]);if(!O)for(var he=I?1:2;he<o.length;++he)o[he].destructorFunction!==null&&fe.push(o[he].destructorFunction);fe.push(Cp,de,re);let[ve,it]=Pp(o,I,Y,b);var Mt=new Function(...ve,it)(...fe);return xa(s,Mt)}var Ea=(s,o)=>{for(var h=[],f=0;f<s;f++)h.push(je[o+f*4>>2]);return h},tc=s=>{s=s.trim();let o=s.indexOf("(");return o===-1?s:(G(s.endsWith(")"),"Parentheses for argument names should match."),s.slice(0,o))},Lp=(s,o,h,f,v,b,A,I,O)=>{var Y=Ea(h,f);o=tn(o),o=tc(o),b=ai(v,b,I),Xn([],[s],re=>{re=re[0];var de=`${re.name}.${o}`;function fe(){er(`Cannot call ${de} due to unbound types`,Y)}o.startsWith("@@")&&(o=Symbol[o.substring(2)]);var he=re.registeredClass.constructor;return he[o]===void 0?(fe.argCount=h-1,he[o]=fe):(Kl(he,o,de),he[o].overloadTable[h-1]=fe),Xn([],Y,ve=>{var it=[ve[0],null].concat(ve.slice(1)),Mt=wa(de,it,null,b,A,I);if(he[o].overloadTable===void 0?(Mt.argCount=h-1,he[o]=Mt):he[o].overloadTable[h-1]=Mt,re.registeredClass.__derivedClasses)for(let vt of re.registeredClass.__derivedClasses)vt.constructor.hasOwnProperty(o)||(vt.constructor[o]=Mt);return[]}),[]})},Dp=(s,o,h,f,v,b)=>{G(o>0);var A=Ea(o,h);v=ai(f,v);var I=[b],O=[];Xn([],[s],Y=>{Y=Y[0];var re=`constructor ${Y.name}`;if(Y.registeredClass.constructor_body===void 0&&(Y.registeredClass.constructor_body=[]),Y.registeredClass.constructor_body[o-1]!==void 0)throw new hs(`Cannot register multiple constructors with identical number of parameters (${o-1}) for class '${Y.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Y.registeredClass.constructor_body[o-1]=()=>{er(`Cannot construct ${Y.name} due to unbound types`,A)},Xn([],A,de=>(de.splice(1,0,null),Y.registeredClass.constructor_body[o-1]=wa(re,de,null,v,b),[])),[]})},Fp=(s,o,h,f,v,b,A,I,O,Y)=>{var re=Ea(h,f);o=tn(o),o=tc(o),b=ai(v,b,O),Xn([],[s],de=>{de=de[0];var fe=`${de.name}.${o}`;o.startsWith("@@")&&(o=Symbol[o.substring(2)]),I&&de.registeredClass.pureVirtualFunctions.push(o);function he(){er(`Cannot call ${fe} due to unbound types`,re)}var ve=de.registeredClass.instancePrototype,it=ve[o];return it===void 0||it.overloadTable===void 0&&it.className!==de.name&&it.argCount===h-2?(he.argCount=h-2,he.className=de.name,ve[o]=he):(Kl(ve,o,fe),ve[o].overloadTable[h-2]=he),Xn([],re,Mt=>{var vt=wa(fe,Mt,de,b,A,O);return ve[o].overloadTable===void 0?(vt.argCount=h-2,ve[o]=vt):ve[o].overloadTable[h-2]=vt,[]}),[]})},lu=(s,o,h)=>(s instanceof Object||St(`${h} with invalid "this": ${s}`),s instanceof o.registeredClass.constructor||St(`${h} incompatible with "this" of type ${s.constructor.name}`),s.$$.ptr||St(`cannot call emscripten binding method ${h} on deleted object`),ya(s.$$.ptr,s.$$.ptrType.registeredClass,o.registeredClass)),Np=(s,o,h,f,v,b,A,I,O,Y)=>{o=tn(o),v=ai(f,v),Xn([],[s],re=>{re=re[0];var de=`${re.name}.${o}`,fe={get(){er(`Cannot access ${de} due to unbound types`,[h,A])},enumerable:!0,configurable:!0};return O?fe.set=()=>er(`Cannot access ${de} due to unbound types`,[h,A]):fe.set=he=>St(de+" is a read-only property"),Object.defineProperty(re.registeredClass.instancePrototype,o,fe),Xn([],O?[h,A]:[h],he=>{var ve=he[0],it={get(){var vt=lu(this,re,de+" getter");return ve.fromWireType(v(b,vt))},enumerable:!0};if(O){O=ai(I,O);var Mt=he[1];it.set=function(vt){var Gt=lu(this,re,de+" setter"),At=[];O(Y,Gt,Mt.toWireType(At,vt)),ec(At)}}return Object.defineProperty(re.registeredClass.instancePrototype,o,it),[]}),[]})},Up=(s,o,h)=>{s=tn(s),Xn([],[o],f=>(f=f[0],t[s]=f.fromWireType(h),[]))},cu=[],oi=[0,1,,1,null,1,!0,1,!1,1],nc=s=>{s>9&&--oi[s+1]===0&&(G(oi[s]!==void 0,"Decref for unallocated handle."),oi[s]=void 0,cu.push(s))},nn={toValue:s=>(s||St(`Cannot use deleted val. handle = ${s}`),G(s===2||oi[s]!==void 0&&s%2===0,`invalid handle: ${s}`),oi[s]),toHandle:s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let o=cu.pop()||oi.length;return oi[o]=s,oi[o+1]=1,o}}}},hu={name:"emscripten::val",fromWireType:s=>{var o=nn.toValue(s);return nc(s),o},toWireType:(s,o)=>nn.toHandle(o),argPackAdvance:si,readValueFromPointer:Sa,destructorFunction:null},uu=s=>zn(s,hu),Op=(s,o,h)=>{switch(o){case 1:return h?function(f){return this.fromWireType(Qe[f])}:function(f){return this.fromWireType(Rt[f])};case 2:return h?function(f){return this.fromWireType(wt[f>>1])}:function(f){return this.fromWireType(Qt[f>>1])};case 4:return h?function(f){return this.fromWireType(Fe[f>>2])}:function(f){return this.fromWireType(je[f>>2])};default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},Bp=(s,o,h,f)=>{o=tn(o);function v(){}v.values={},zn(s,{name:o,constructor:v,fromWireType:function(b){return this.constructor.values[b]},toWireType:(b,A)=>A.value,argPackAdvance:si,readValueFromPointer:Op(o,h,f),destructorFunction:null}),Ql(o,v)},Ta=(s,o)=>{var h=Ki[s];return h===void 0&&St(`${o} has unknown type ${au(s)}`),h},kp=(s,o,h)=>{var f=Ta(s,"enum");o=tn(o);var v=f.constructor,b=Object.create(f.constructor.prototype,{value:{value:h},constructor:{value:xa(`${f.name}_${o}`,function(){})}});v.values[h]=b,v[o]=b},zp=(s,o)=>{switch(o){case 4:return function(h){return this.fromWireType(un[h>>2])};case 8:return function(h){return this.fromWireType(on[h>>3])};default:throw new TypeError(`invalid float width (${o}): ${s}`)}},Gp=(s,o,h)=>{o=tn(o),zn(s,{name:o,fromWireType:f=>f,toWireType:(f,v)=>{if(typeof v!="number"&&typeof v!="boolean")throw new TypeError(`Cannot convert ${Qi(v)} to ${this.name}`);return v},argPackAdvance:si,readValueFromPointer:zp(o,h),destructorFunction:null})},Vp=(s,o,h,f,v,b,A,I)=>{var O=Ea(o,h);s=tn(s),s=tc(s),v=ai(f,v,A),Ql(s,function(){er(`Cannot call ${s} due to unbound types`,O)},o-1),Xn([],O,Y=>{var re=[Y[0],null].concat(Y.slice(1));return ru(s,wa(s,re,null,v,b,A),o-1),[]})},Hp=(s,o,h,f,v)=>{o=tn(o);let b=f===0,A=O=>O;if(b){var I=32-8*h;A=O=>O<<I>>>I,v=A(v)}zn(s,{name:o,fromWireType:A,toWireType:(O,Y)=>{if(typeof Y!="number"&&typeof Y!="boolean")throw new TypeError(`Cannot convert "${Qi(Y)}" to ${o}`);return jh(o,Y,f,v),Y},argPackAdvance:si,readValueFromPointer:Zh(o,h,f!==0),destructorFunction:null})},Wp=(s,o,h)=>{var f=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],v=f[o];function b(A){var I=je[A>>2],O=je[A+4>>2];return new v(Qe.buffer,O,I)}h=tn(h),zn(s,{name:h,fromWireType:b,argPackAdvance:si,readValueFromPointer:b},{ignoreDuplicateRegistrations:!0})},Xp=Object.assign({optional:!0},hu),$p=(s,o)=>{zn(s,Xp)},tr=(s,o,h)=>(G(typeof h=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),at(s,Rt,o,h)),qp=(s,o)=>{o=tn(o);var h=!0;zn(s,{name:o,fromWireType(f){var v=je[f>>2],b=f+4,A;if(h)for(var I=b,O=0;O<=v;++O){var Y=b+O;if(O==v||Rt[Y]==0){var re=Y-I,de=dn(I,re);A===void 0?A=de:(A+="\0",A+=de),I=Y+1}}else{for(var fe=new Array(v),O=0;O<v;++O)fe[O]=String.fromCharCode(Rt[b+O]);A=fe.join("")}return $n(f),A},toWireType(f,v){v instanceof ArrayBuffer&&(v=new Uint8Array(v));var b,A=typeof v=="string";A||ArrayBuffer.isView(v)&&v.BYTES_PER_ELEMENT==1||St("Cannot pass non-string to std::string"),h&&A?b=Ze(v):b=v.length;var I=ac(4+b+1),O=I+4;if(je[I>>2]=b,A)if(h)tr(v,O,b+1);else for(var Y=0;Y<b;++Y){var re=v.charCodeAt(Y);re>255&&($n(I),St("String has UTF-16 code units that do not fit in 8 bits")),Rt[O+Y]=re}else Rt.set(v,O);return f!==null&&f.push($n,I),I},argPackAdvance:si,readValueFromPointer:Sa,destructorFunction(f){$n(f)}})},du=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Yp=(s,o)=>{G(s%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var h=s>>1,f=h+o/2,v=h;!(v>=f)&&Qt[v];)++v;if(v-h>16&&du)return du.decode(Qt.subarray(h,v));for(var b="",A=h;!(A>=f);++A){var I=Qt[A];if(I==0)break;b+=String.fromCharCode(I)}return b},Jp=(s,o,h)=>{if(G(o%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),G(typeof h=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<2)return 0;h-=2;for(var f=o,v=h<s.length*2?h/2:s.length,b=0;b<v;++b){var A=s.charCodeAt(b);wt[o>>1]=A,o+=2}return wt[o>>1]=0,o-f},Zp=s=>s.length*2,jp=(s,o)=>{G(s%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var h="",f=0;!(f>=o/4);f++){var v=Fe[s+f*4>>2];if(!v)break;h+=String.fromCodePoint(v)}return h},Kp=(s,o,h)=>{if(G(o%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),G(typeof h=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<4)return 0;for(var f=o,v=f+h-4,b=0;b<s.length;++b){var A=s.codePointAt(b);if(A>65535&&b++,Fe[o>>2]=A,o+=4,o+4>v)break}return Fe[o>>2]=0,o-f},Qp=s=>{for(var o=0,h=0;h<s.length;++h){var f=s.codePointAt(h);f>65535&&h++,o+=4}return o},em=(s,o,h)=>{h=tn(h);var f,v,b,A;o===2?(f=Yp,v=Jp,A=Zp,b=I=>Qt[I>>1]):o===4&&(f=jp,v=Kp,A=Qp,b=I=>je[I>>2]),zn(s,{name:h,fromWireType:I=>{for(var O=je[I>>2],Y,re=I+4,de=0;de<=O;++de){var fe=I+4+de*o;if(de==O||b(fe)==0){var he=fe-re,ve=f(re,he);Y===void 0?Y=ve:(Y+="\0",Y+=ve),re=fe+o}}return $n(I),Y},toWireType:(I,O)=>{typeof O!="string"&&St(`Cannot pass non-string to C++ string type ${h}`);var Y=A(O),re=ac(4+Y+o);return je[re>>2]=Y/o,v(O,re+4,Y+o),I!==null&&I.push($n,re),re},argPackAdvance:si,readValueFromPointer:Sa,destructorFunction(I){$n(I)}})},tm=(s,o)=>{uu(s)},nm=(s,o)=>{o=tn(o),zn(s,{isVoid:!0,name:o,argPackAdvance:0,fromWireType:()=>{},toWireType:(h,f)=>{}})},im=()=>{throw new xe},fu=(s,o,h)=>{var f=[],v=s.toWireType(f,h);return f.length&&(je[o>>2]=nn.toHandle(f)),v},rm=(s,o,h)=>(s=nn.toValue(s),o=Ta(o,"emval::as"),fu(o,h,s)),Aa=[],sm=(s,o,h,f)=>(s=Aa[s],o=nn.toValue(o),s(null,o,h,f)),am={},ic=s=>{var o=am[s];return o===void 0?tn(s):o},om=(s,o,h,f,v)=>(s=Aa[s],o=nn.toValue(o),h=ic(h),s(o,o[h],f,v)),pu=()=>globalThis,lm=s=>s===0?nn.toHandle(pu()):(s=ic(s),nn.toHandle(pu()[s])),cm=s=>{var o=Aa.length;return Aa.push(s),o},hm=(s,o)=>{for(var h=new Array(s),f=0;f<s;++f)h[f]=Ta(je[o+f*4>>2],`parameter ${f}`);return h},um=(s,o,h)=>{var f=hm(s,o),v=f.shift();s--;var b=`return function (obj, func, destructorsRef, args) {
`,A=0,I=[];h===0&&I.push("obj");for(var O=["retType"],Y=[v],re=0;re<s;++re)I.push(`arg${re}`),O.push(`argType${re}`),Y.push(f[re]),b+=`  var arg${re} = argType${re}.readValueFromPointer(args${A?"+"+A:""});
`,A+=f[re].argPackAdvance;var de=h===1?"new func":"func.call";b+=`  var rv = ${de}(${I.join(", ")});
`,v.isVoid||(O.push("emval_returnValue"),Y.push(fu),b+=`  return emval_returnValue(retType, destructorsRef, rv);
`),b+=`};
`;var fe=new Function(...O,b)(...Y),he=`methodCaller<(${f.map(ve=>ve.name).join(", ")}) => ${v.name}>`;return cm(xa(he,fe))},dm=(s,o)=>(s=nn.toValue(s),o=nn.toValue(o),nn.toHandle(s[o])),fm=s=>{s>9&&(oi[s+1]+=1)},pm=s=>(s=nn.toValue(s),typeof s=="number"),mm=s=>(s=nn.toValue(s),typeof s=="string"),gm=()=>nn.toHandle([]),_m=s=>nn.toHandle(ic(s)),vm=s=>{var o=nn.toValue(s);ec(o),nc(s)},xm=(s,o)=>{s=Ta(s,"_emval_take_value");var h=s.readValueFromPointer(o);return nn.toHandle(h)},ym=s=>{throw s=nn.toValue(s),s},Sm=s=>s%4===0&&(s%100!==0||s%400===0),Mm=[0,31,60,91,121,152,182,213,244,274,305,335],bm=[0,31,59,90,120,151,181,212,243,273,304,334],mu=s=>{var o=Sm(s.getFullYear()),h=o?Mm:bm,f=h[s.getMonth()]+s.getDate()-1;return f},wm=9007199254740992,Em=-9007199254740992,rc=s=>s<Em||s>wm?NaN:Number(s);function Tm(s,o){s=rc(s);var h=new Date(s*1e3);Fe[o>>2]=h.getSeconds(),Fe[o+4>>2]=h.getMinutes(),Fe[o+8>>2]=h.getHours(),Fe[o+12>>2]=h.getDate(),Fe[o+16>>2]=h.getMonth(),Fe[o+20>>2]=h.getFullYear()-1900,Fe[o+24>>2]=h.getDay();var f=mu(h)|0;Fe[o+28>>2]=f,Fe[o+36>>2]=-(h.getTimezoneOffset()*60);var v=new Date(h.getFullYear(),0,1),b=new Date(h.getFullYear(),6,1).getTimezoneOffset(),A=v.getTimezoneOffset(),I=(b!=A&&h.getTimezoneOffset()==Math.min(A,b))|0;Fe[o+32>>2]=I}var Am=function(s){var o=(()=>{var h=new Date(Fe[s+20>>2]+1900,Fe[s+16>>2],Fe[s+12>>2],Fe[s+8>>2],Fe[s+4>>2],Fe[s>>2],0),f=Fe[s+32>>2],v=h.getTimezoneOffset(),b=new Date(h.getFullYear(),0,1),A=new Date(h.getFullYear(),6,1).getTimezoneOffset(),I=b.getTimezoneOffset(),O=Math.min(I,A);if(f<0)Fe[s+32>>2]=+(A!=I&&O==v);else if(f>0!=(O==v)){var Y=Math.max(I,A),re=f>0?O:Y;h.setTime(h.getTime()+(re-v)*6e4)}Fe[s+24>>2]=h.getDay();var de=mu(h)|0;Fe[s+28>>2]=de,Fe[s>>2]=h.getSeconds(),Fe[s+4>>2]=h.getMinutes(),Fe[s+8>>2]=h.getHours(),Fe[s+12>>2]=h.getDate(),Fe[s+16>>2]=h.getMonth(),Fe[s+20>>2]=h.getYear();var fe=h.getTime();return isNaN(fe)?-1:fe/1e3})();return BigInt(o)},Rm=(s,o,h,f)=>{var v=new Date().getFullYear(),b=new Date(v,0,1),A=new Date(v,6,1),I=b.getTimezoneOffset(),O=A.getTimezoneOffset(),Y=Math.max(I,O);je[s>>2]=Y*60,Fe[o>>2]=+(I!=O);var re=he=>{var ve=he>=0?"-":"+",it=Math.abs(he),Mt=String(Math.floor(it/60)).padStart(2,"0"),vt=String(it%60).padStart(2,"0");return`UTC${ve}${Mt}${vt}`},de=re(I),fe=re(O);G(de),G(fe),G(Ze(de)<=16,`timezone name truncated to fit in TZNAME_MAX (${de})`),G(Ze(fe)<=16,`timezone name truncated to fit in TZNAME_MAX (${fe})`),O<I?(tr(de,h,17),tr(fe,f,17)):(tr(de,f,17),tr(fe,h,17))},gu=()=>performance.now(),_u=()=>Date.now(),Cm=1,Pm=s=>s>=0&&s<=3;function Im(s,o,h){if(o=rc(o),!Pm(s))return 28;var f;if(s===0)f=_u();else if(Cm)f=gu();else return 52;var v=Math.round(f*1e3*1e3);return $[h>>3]=BigInt(v),0}var Ra=[],Lm=(s,o)=>{G(Array.isArray(Ra)),G(o%16==0),Ra.length=0;for(var h;h=Rt[s++];){var f=String.fromCharCode(h),v=["d","f","i","p"];v.push("j"),G(v.includes(f),`Invalid character ${h}("${f}") in readEmAsmArgs! Use only [${v}], and do not specify "v" for void return argument.`);var b=h!=105;b&=h!=112,o+=b&&o%8?4:0,Ra.push(h==112?je[o>>2]:h==106?$[o>>3]:h==105?Fe[o>>2]:on[o>>3]),o+=b?8:4}return Ra},Dm=(s,o,h)=>{var f=Lm(o,h);return G(bu.hasOwnProperty(s),`No EM_ASM constant found at address ${s}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),bu[s](...f)},Fm=(s,o,h)=>Dm(s,o,h),vu=()=>2147483648,Nm=()=>vu(),Um=(s,o)=>(G(o,"alignment argument is required"),Math.ceil(s/o)*o),Om=s=>{var o=mt.buffer,h=(s-o.byteLength+65535)/65536|0;try{return mt.grow(h),Ot(),1}catch(f){C(`growMemory: Attempted to grow heap from ${o.byteLength} bytes to ${s} bytes, but got error: ${f}`)}},Bm=s=>{var o=Rt.length;s>>>=0,G(s>o);var h=vu();if(s>h)return C(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${h} bytes!`),!1;for(var f=1;f<=4;f*=2){var v=o*(1+.2/f);v=Math.min(v,s+100663296);var b=Math.min(h,Um(Math.max(s,v),65536)),A=Om(b);if(A)return!0}return C(`Failed to grow the heap from ${o} bytes to ${b} bytes, not enough memory!`),!1},sc={},km=()=>d||"./this.program",ds=()=>{if(!ds.strings){var s=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:s,_:km()};for(var h in sc)sc[h]===void 0?delete o[h]:o[h]=sc[h];var f=[];for(var h in o)f.push(`${h}=${o[h]}`);ds.strings=f}return ds.strings},zm=(s,o)=>{var h=0,f=0;for(var v of ds()){var b=o+h;je[s+f>>2]=b,h+=tr(v,b,1/0)+1,f+=4}return 0},Gm=(s,o)=>{var h=ds();je[s>>2]=h.length;var f=0;for(var v of h)f+=Ze(v)+1;return je[o>>2]=f,0},xu=0,yu=()=>ft||xu>0,Vm=s=>{ie=s,yu()||(t.onExit?.(s),j=!0),p(s,new Ne(s))},Hm=(s,o)=>{if(ie=s,t_(),yu()&&!o){var h=`program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${xu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Ge?.(h),C(h)}Vm(s)},Wm=Hm;function Xm(s){try{var o=pt.getStreamFromFD(s);return E.close(o),0}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return h.errno}}var $m=(s,o,h,f)=>{for(var v=0,b=0;b<h;b++){var A=je[o>>2],I=je[o+4>>2];o+=8;var O=E.read(s,Qe,A,I,f);if(O<0)return-1;if(v+=O,O<I)break;typeof f<"u"&&(f+=O)}return v};function qm(s,o,h,f){try{var v=pt.getStreamFromFD(s),b=$m(v,o,h);return je[f>>2]=b,0}catch(A){if(typeof E>"u"||A.name!=="ErrnoError")throw A;return A.errno}}function Ym(s,o,h,f){o=rc(o);try{if(isNaN(o))return 61;var v=pt.getStreamFromFD(s);return E.llseek(v,o,h),$[f>>3]=BigInt(v.position),v.getdents&&o===0&&h===0&&(v.getdents=null),0}catch(b){if(typeof E>"u"||b.name!=="ErrnoError")throw b;return b.errno}}var Jm=(s,o,h,f)=>{for(var v=0,b=0;b<h;b++){var A=je[o>>2],I=je[o+4>>2];o+=8;var O=E.write(s,Qe,A,I,f);if(O<0)return-1;if(v+=O,O<I)break;typeof f<"u"&&(f+=O)}return v};function Zm(s,o,h,f){try{var v=pt.getStreamFromFD(s),b=Jm(v,o,h);return je[f>>2]=b,0}catch(A){if(typeof E>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var jm=s=>s,Km=s=>{var o=t["_"+s];return G(o,"Cannot call unknown function "+s+", make sure it is exported"),o},Qm=(s,o)=>{G(s.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),Qe.set(s,o)},Ca=s=>Cu(s),eg=s=>{var o=Ze(s)+1,h=Ca(o);return tr(s,h,o),h},Su=(s,o,h,f,v)=>{var b={string:ve=>{var it=0;return ve!=null&&ve!==0&&(it=eg(ve)),it},array:ve=>{var it=Ca(ve.length);return Qm(ve,it),it}};function A(ve){return o==="string"?dn(ve):o==="boolean"?!!ve:ve}var I=Km(s),O=[],Y=0;if(G(o!=="array",'Return type should not be "array".'),f)for(var re=0;re<f.length;re++){var de=b[h[re]];de?(Y===0&&(Y=ye()),O[re]=de(f[re])):O[re]=f[re]}var fe=I(...O);function he(ve){return Y!==0&&Se(Y),A(ve)}return fe=he(fe),fe},tg=(s,o,h,f)=>(...v)=>Su(s,o,h,v,f),ng=(...s)=>E.createPath(...s),ig=(...s)=>E.unlink(...s),rg=(...s)=>E.createLazyFile(...s),sg=(...s)=>E.createDevice(...s),ag=s=>Pa(s),og=s=>cc(s),lg=s=>{var o=ye(),h=Ca(4),f=Ca(4);Iu(s,h,f);var v=je[h>>2],b=je[f>>2],A=dn(v);$n(v);var I;return b&&(I=dn(b),$n(b)),Se(o),[A,I]},Mu=s=>lg(s);E.createPreloadedFile=ni,E.staticInit(),vp(),Tp(),G(oi.length===10),t.noExitRuntime&&(ft=t.noExitRuntime),t.preloadPlugins&&(ln=t.preloadPlugins),t.print&&(D=t.print),t.printErr&&(C=t.printErr),t.wasmBinary&&(H=t.wasmBinary),ug(),t.arguments&&(u=t.arguments),t.thisProgram&&(d=t.thisProgram),G(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),G(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),G(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),G(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),G(typeof t.read>"u","Module.read option was removed"),G(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),G(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),G(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),G(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),G(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),G(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),G(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),G(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=pe,t.removeRunDependency=ue,t.ccall=Su,t.cwrap=tg,t.FS_createPreloadedFile=ni,t.FS_unlink=ig,t.FS_createPath=ng,t.FS_createDevice=sg,t.FS=E,t.FS_createDataFile=en,t.FS_createLazyFile=rg,t.MEMFS=ze;var cg=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];cg.forEach(et);var hg=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];hg.forEach(Et),t.incrementExceptionRefcount=ag,t.decrementExceptionRefcount=og,t.getExceptionMessage=Mu;function ug(){$e("fetchSettings")}var bu={638388:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(s){Object.defineProperty(t,s,{get:function(){return t["get_"+s]()},set:function(o){},enumerable:!0,configurable:!0})})}},wu=be("___getTypeName"),ac=be("_malloc"),dg=be("___cxa_free_exception"),oc=be("_fflush"),$n=be("_free"),lc=be("_emscripten_stack_get_end"),fg=be("_emscripten_stack_get_base"),Eu=be("_strerror"),Ee=be("_setThrew"),Tu=be("__emscripten_tempret_set"),Au=be("_emscripten_stack_init"),pg=be("_emscripten_stack_get_free"),Ru=be("__emscripten_stack_restore"),Cu=be("__emscripten_stack_alloc"),Pu=be("_emscripten_stack_get_current"),cc=be("___cxa_decrement_exception_refcount"),Pa=be("___cxa_increment_exception_refcount"),Iu=be("___get_exception_message"),Lu=be("___cxa_can_catch"),Du=be("___cxa_get_exception_ptr");function mg(s){wu=we("__getTypeName",1),ac=we("malloc",1),dg=we("__cxa_free_exception",1),oc=we("fflush",1),$n=we("free",1),lc=s.emscripten_stack_get_end,fg=s.emscripten_stack_get_base,Eu=we("strerror",1),Ee=we("setThrew",2),Tu=we("_emscripten_tempret_set",1),Au=s.emscripten_stack_init,pg=s.emscripten_stack_get_free,Ru=s._emscripten_stack_restore,Cu=s._emscripten_stack_alloc,Pu=s.emscripten_stack_get_current,cc=we("__cxa_decrement_exception_refcount",1),Pa=we("__cxa_increment_exception_refcount",1),Iu=we("__get_exception_message",3),Lu=we("__cxa_can_catch",3),Du=we("__cxa_get_exception_ptr",1)}var Fu={__assert_fail:ls,__cxa_begin_catch:xr,__cxa_current_primary_exception:da,__cxa_end_catch:Zi,__cxa_find_matching_catch_2:ql,__cxa_find_matching_catch_3:Yl,__cxa_find_matching_catch_4:Jl,__cxa_rethrow:cs,__cxa_rethrow_primary_exception:P,__cxa_throw:W,__cxa_uncaught_exceptions:ae,__resumeException:ne,__syscall_dup3:Cn,__syscall_fcntl64:kn,__syscall_fstat64:fa,__syscall_ioctl:np,__syscall_lstat64:ip,__syscall_newfstatat:rp,__syscall_openat:sp,__syscall_stat64:ap,_abort_js:op,_embind_register_bigint:cp,_embind_register_bool:hp,_embind_register_class:Rp,_embind_register_class_class_function:Lp,_embind_register_class_constructor:Dp,_embind_register_class_function:Fp,_embind_register_class_property:Np,_embind_register_constant:Up,_embind_register_emval:uu,_embind_register_enum:Bp,_embind_register_enum_value:kp,_embind_register_float:Gp,_embind_register_function:Vp,_embind_register_integer:Hp,_embind_register_memory_view:Wp,_embind_register_optional:$p,_embind_register_std_string:qp,_embind_register_std_wstring:em,_embind_register_user_type:tm,_embind_register_void:nm,_emscripten_throw_longjmp:im,_emval_as:rm,_emval_call:sm,_emval_call_method:om,_emval_decref:nc,_emval_get_global:lm,_emval_get_method_caller:um,_emval_get_property:dm,_emval_incref:fm,_emval_is_number:pm,_emval_is_string:mm,_emval_new_array:gm,_emval_new_cstring:_m,_emval_run_destructors:vm,_emval_take_value:xm,_emval_throw:ym,_localtime_js:Tm,_mktime_js:Am,_tzset_js:Rm,clock_time_get:Im,emscripten_asm_const_int:Fm,emscripten_date_now:_u,emscripten_get_heap_max:Nm,emscripten_get_now:gu,emscripten_resize_heap:Bm,environ_get:zm,environ_sizes_get:Gm,exit:Wm,fd_close:Xm,fd_read:qm,fd_seek:Ym,fd_write:Zm,invoke_ddd:z0,invoke_dddi:r0,invoke_dddidi:s0,invoke_ddidi:i0,invoke_di:a0,invoke_dii:Yg,invoke_diii:Cg,invoke_diiii:n0,invoke_diiiidd:e0,invoke_diiiidi:Lg,invoke_diiiii:wg,invoke_diiiiii:Bg,invoke_diiiiiii:o0,invoke_diiiiiiiii:Ug,invoke_diiiiiiiiiiii:Og,invoke_fiii:j0,invoke_i:Eg,invoke_id:N0,invoke_ii:vg,invoke_iid:g0,invoke_iidddd:X0,invoke_iidiii:$g,invoke_iidiiid:Wg,invoke_iif:W0,invoke_iii:gg,invoke_iiid:qg,invoke_iiididdddddd:Xg,invoke_iiidiiiiiiii:Hg,invoke_iiii:Sg,invoke_iiiidddiiiii:c0,invoke_iiiii:Rg,invoke_iiiiid:T0,invoke_iiiiii:S0,invoke_iiiiiii:v0,invoke_iiiiiiii:m0,invoke_iiiiiiiidd:A0,invoke_iiiiiiiii:Qg,invoke_iiiiiiiiii:x0,invoke_iiiiiiiiiidddiiiiiiiii:Vg,invoke_iiiiiiiiiii:Z0,invoke_iiiiiiiiiiii:K0,invoke_iiiiiiiiiiiii:F0,invoke_iiij:y0,invoke_iiji:E0,invoke_j:Y0,invoke_ji:D0,invoke_jiiii:M0,invoke_jij:L0,invoke_v:yg,invoke_vi:xg,invoke_vid:_0,invoke_viddd:b0,invoke_vidddd:w0,invoke_vidi:t0,invoke_vidiii:zg,invoke_vii:bg,invoke_viid:jg,invoke_viiddi:I0,invoke_viiddidi:P0,invoke_viiddii:l0,invoke_viidi:Zg,invoke_viidii:Ig,invoke_viidiii:p0,invoke_viidiiid:d0,invoke_viidiiiii:Gg,invoke_viidiiiiiiii:kg,invoke_viii:_g,invoke_viiid:Fg,invoke_viiidd:C0,invoke_viiidi:Jg,invoke_viiididdddddd:f0,invoke_viiidiiiiiiii:u0,invoke_viiii:Ag,invoke_viiiiddd:R0,invoke_viiiidi:G0,invoke_viiiifi:V0,invoke_viiiii:Mg,invoke_viiiiid:Dg,invoke_viiiiii:Tg,invoke_viiiiiii:Pg,invoke_viiiiiiii:Kg,invoke_viiiiiiiiii:B0,invoke_viiiiiiiiiidddiiiiiiiii:h0,invoke_viiiiiiiiiiid:Ng,invoke_viiiiiiiiiiiii:O0,invoke_viiiiiiiiiiiiiii:Q0,invoke_viiiiiiiiiiiiiiiiii:k0,invoke_viiiij:$0,invoke_viij:q0,invoke_viijii:J0,invoke_vij:H0,invoke_vijjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj:U0,llvm_eh_typeid_for:jm},nr=await Ae();function gg(s,o,h){var f=ye();try{return Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function _g(s,o,h,f){var v=ye();try{Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function vg(s,o){var h=ye();try{return Te(s)(o)}catch(f){if(Se(h),!(f instanceof B))throw f;Ee(1,0)}}function xg(s,o){var h=ye();try{Te(s)(o)}catch(f){if(Se(h),!(f instanceof B))throw f;Ee(1,0)}}function yg(s){var o=ye();try{Te(s)()}catch(h){if(Se(o),!(h instanceof B))throw h;Ee(1,0)}}function Sg(s,o,h,f){var v=ye();try{return Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function Mg(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function bg(s,o,h){var f=ye();try{Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function wg(s,o,h,f,v,b){var A=ye();try{return Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function Eg(s){var o=ye();try{return Te(s)()}catch(h){if(Se(o),!(h instanceof B))throw h;Ee(1,0)}}function Tg(s,o,h,f,v,b,A){var I=ye();try{Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function Ag(s,o,h,f,v){var b=ye();try{Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;Ee(1,0)}}function Rg(s,o,h,f,v){var b=ye();try{return Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;Ee(1,0)}}function Cg(s,o,h,f){var v=ye();try{return Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function Pg(s,o,h,f,v,b,A,I){var O=ye();try{Te(s)(o,h,f,v,b,A,I)}catch(Y){if(Se(O),!(Y instanceof B))throw Y;Ee(1,0)}}function Ig(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function Lg(s,o,h,f,v,b,A){var I=ye();try{return Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function Dg(s,o,h,f,v,b,A){var I=ye();try{Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function Fg(s,o,h,f,v){var b=ye();try{Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;Ee(1,0)}}function Ng(s,o,h,f,v,b,A,I,O,Y,re,de,fe){var he=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe)}catch(ve){if(Se(he),!(ve instanceof B))throw ve;Ee(1,0)}}function Ug(s,o,h,f,v,b,A,I,O,Y){var re=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y)}catch(de){if(Se(re),!(de instanceof B))throw de;Ee(1,0)}}function Og(s,o,h,f,v,b,A,I,O,Y,re,de,fe){var he=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe)}catch(ve){if(Se(he),!(ve instanceof B))throw ve;Ee(1,0)}}function Bg(s,o,h,f,v,b,A){var I=ye();try{return Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function kg(s,o,h,f,v,b,A,I,O,Y,re,de){var fe=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de)}catch(he){if(Se(fe),!(he instanceof B))throw he;Ee(1,0)}}function zg(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function Gg(s,o,h,f,v,b,A,I,O){var Y=ye();try{Te(s)(o,h,f,v,b,A,I,O)}catch(re){if(Se(Y),!(re instanceof B))throw re;Ee(1,0)}}function Vg(s,o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt,At,pn,rn){var Sn=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt,At,pn,rn)}catch(Nt){if(Se(Sn),!(Nt instanceof B))throw Nt;Ee(1,0)}}function Hg(s,o,h,f,v,b,A,I,O,Y,re,de){var fe=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re,de)}catch(he){if(Se(fe),!(he instanceof B))throw he;Ee(1,0)}}function Wg(s,o,h,f,v,b,A){var I=ye();try{return Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function Xg(s,o,h,f,v,b,A,I,O,Y,re,de){var fe=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re,de)}catch(he){if(Se(fe),!(he instanceof B))throw he;Ee(1,0)}}function $g(s,o,h,f,v,b){var A=ye();try{return Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function qg(s,o,h,f){var v=ye();try{return Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function Yg(s,o,h){var f=ye();try{return Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function Jg(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function Zg(s,o,h,f,v){var b=ye();try{Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;Ee(1,0)}}function jg(s,o,h,f){var v=ye();try{Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function Kg(s,o,h,f,v,b,A,I,O){var Y=ye();try{Te(s)(o,h,f,v,b,A,I,O)}catch(re){if(Se(Y),!(re instanceof B))throw re;Ee(1,0)}}function Qg(s,o,h,f,v,b,A,I,O){var Y=ye();try{return Te(s)(o,h,f,v,b,A,I,O)}catch(re){if(Se(Y),!(re instanceof B))throw re;Ee(1,0)}}function e0(s,o,h,f,v,b,A){var I=ye();try{return Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function t0(s,o,h,f){var v=ye();try{Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function n0(s,o,h,f,v){var b=ye();try{return Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;Ee(1,0)}}function i0(s,o,h,f,v){var b=ye();try{return Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;Ee(1,0)}}function r0(s,o,h,f){var v=ye();try{return Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function s0(s,o,h,f,v,b){var A=ye();try{return Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function a0(s,o){var h=ye();try{return Te(s)(o)}catch(f){if(Se(h),!(f instanceof B))throw f;Ee(1,0)}}function o0(s,o,h,f,v,b,A,I){var O=ye();try{return Te(s)(o,h,f,v,b,A,I)}catch(Y){if(Se(O),!(Y instanceof B))throw Y;Ee(1,0)}}function l0(s,o,h,f,v,b,A){var I=ye();try{Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function c0(s,o,h,f,v,b,A,I,O,Y,re,de){var fe=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re,de)}catch(he){if(Se(fe),!(he instanceof B))throw he;Ee(1,0)}}function h0(s,o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt,At,pn,rn,Sn){var Nt=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt,At,pn,rn,Sn)}catch(ir){if(Se(Nt),!(ir instanceof B))throw ir;Ee(1,0)}}function u0(s,o,h,f,v,b,A,I,O,Y,re,de,fe){var he=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe)}catch(ve){if(Se(he),!(ve instanceof B))throw ve;Ee(1,0)}}function d0(s,o,h,f,v,b,A,I){var O=ye();try{Te(s)(o,h,f,v,b,A,I)}catch(Y){if(Se(O),!(Y instanceof B))throw Y;Ee(1,0)}}function f0(s,o,h,f,v,b,A,I,O,Y,re,de,fe){var he=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe)}catch(ve){if(Se(he),!(ve instanceof B))throw ve;Ee(1,0)}}function p0(s,o,h,f,v,b,A){var I=ye();try{Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function m0(s,o,h,f,v,b,A,I){var O=ye();try{return Te(s)(o,h,f,v,b,A,I)}catch(Y){if(Se(O),!(Y instanceof B))throw Y;Ee(1,0)}}function g0(s,o,h){var f=ye();try{return Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function _0(s,o,h){var f=ye();try{Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function v0(s,o,h,f,v,b,A){var I=ye();try{return Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function x0(s,o,h,f,v,b,A,I,O,Y){var re=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y)}catch(de){if(Se(re),!(de instanceof B))throw de;Ee(1,0)}}function y0(s,o,h,f){var v=ye();try{return Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function S0(s,o,h,f,v,b){var A=ye();try{return Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function M0(s,o,h,f,v){var b=ye();try{return Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;return Ee(1,0),0n}}function b0(s,o,h,f,v){var b=ye();try{Te(s)(o,h,f,v)}catch(A){if(Se(b),!(A instanceof B))throw A;Ee(1,0)}}function w0(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function E0(s,o,h,f){var v=ye();try{return Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function T0(s,o,h,f,v,b){var A=ye();try{return Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function A0(s,o,h,f,v,b,A,I,O,Y){var re=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y)}catch(de){if(Se(re),!(de instanceof B))throw de;Ee(1,0)}}function R0(s,o,h,f,v,b,A,I){var O=ye();try{Te(s)(o,h,f,v,b,A,I)}catch(Y){if(Se(O),!(Y instanceof B))throw Y;Ee(1,0)}}function C0(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function P0(s,o,h,f,v,b,A,I){var O=ye();try{Te(s)(o,h,f,v,b,A,I)}catch(Y){if(Se(O),!(Y instanceof B))throw Y;Ee(1,0)}}function I0(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function L0(s,o,h){var f=ye();try{return Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;return Ee(1,0),0n}}function D0(s,o){var h=ye();try{return Te(s)(o)}catch(f){if(Se(h),!(f instanceof B))throw f;return Ee(1,0),0n}}function F0(s,o,h,f,v,b,A,I,O,Y,re,de,fe){var he=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe)}catch(ve){if(Se(he),!(ve instanceof B))throw ve;Ee(1,0)}}function N0(s,o){var h=ye();try{return Te(s)(o)}catch(f){if(Se(h),!(f instanceof B))throw f;Ee(1,0)}}function U0(s,o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt,At,pn,rn,Sn,Nt,ir,i_,r_,s_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,__,v_,x_,y_,S_,M_,b_,w_,E_,T_,A_,R_,C_,P_,I_,L_,D_,F_,N_,U_,O_,B_,k_,z_,G_,V_,H_,W_,X_,$_,q_,Y_,J_,Z_,j_,K_,Q_,ev,tv,nv,iv,rv,sv,av,ov,lv,cv){var hv=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt,At,pn,rn,Sn,Nt,ir,i_,r_,s_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,__,v_,x_,y_,S_,M_,b_,w_,E_,T_,A_,R_,C_,P_,I_,L_,D_,F_,N_,U_,O_,B_,k_,z_,G_,V_,H_,W_,X_,$_,q_,Y_,J_,Z_,j_,K_,Q_,ev,tv,nv,iv,rv,sv,av,ov,lv,cv)}catch(Uu){if(Se(hv),!(Uu instanceof B))throw Uu;Ee(1,0)}}function O0(s,o,h,f,v,b,A,I,O,Y,re,de,fe,he){var ve=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe,he)}catch(it){if(Se(ve),!(it instanceof B))throw it;Ee(1,0)}}function B0(s,o,h,f,v,b,A,I,O,Y,re){var de=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re)}catch(fe){if(Se(de),!(fe instanceof B))throw fe;Ee(1,0)}}function k0(s,o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt){var At=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it,Mt,vt,Gt)}catch(pn){if(Se(At),!(pn instanceof B))throw pn;Ee(1,0)}}function z0(s,o,h){var f=ye();try{return Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function G0(s,o,h,f,v,b,A){var I=ye();try{Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function V0(s,o,h,f,v,b,A){var I=ye();try{Te(s)(o,h,f,v,b,A)}catch(O){if(Se(I),!(O instanceof B))throw O;Ee(1,0)}}function H0(s,o,h){var f=ye();try{Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function W0(s,o,h){var f=ye();try{return Te(s)(o,h)}catch(v){if(Se(f),!(v instanceof B))throw v;Ee(1,0)}}function X0(s,o,h,f,v,b){var A=ye();try{return Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function $0(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function q0(s,o,h,f){var v=ye();try{Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function Y0(s){var o=ye();try{return Te(s)()}catch(h){if(Se(o),!(h instanceof B))throw h;return Ee(1,0),0n}}function J0(s,o,h,f,v,b){var A=ye();try{Te(s)(o,h,f,v,b)}catch(I){if(Se(A),!(I instanceof B))throw I;Ee(1,0)}}function Z0(s,o,h,f,v,b,A,I,O,Y,re){var de=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re)}catch(fe){if(Se(de),!(fe instanceof B))throw fe;Ee(1,0)}}function j0(s,o,h,f){var v=ye();try{return Te(s)(o,h,f)}catch(b){if(Se(v),!(b instanceof B))throw b;Ee(1,0)}}function K0(s,o,h,f,v,b,A,I,O,Y,re,de){var fe=ye();try{return Te(s)(o,h,f,v,b,A,I,O,Y,re,de)}catch(he){if(Se(fe),!(he instanceof B))throw he;Ee(1,0)}}function Q0(s,o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it){var Mt=ye();try{Te(s)(o,h,f,v,b,A,I,O,Y,re,de,fe,he,ve,it)}catch(vt){if(Se(Mt),!(vt instanceof B))throw vt;Ee(1,0)}}var Nu;function e_(){Au(),X()}function hc(){if(tt>0){N=hc;return}if(e_(),Ie(),tt>0){N=hc;return}function s(){G(!Nu),Nu=!0,t.calledRun=!0,!j&&(Jt(),qe?.(t),t.onRuntimeInitialized?.(),Me("onRuntimeInitialized"),G(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),st())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),s()},1)):s(),q()}function t_(){var s=D,o=C,h=!1;D=C=f=>{h=!0};try{oc(0),["stdout","stderr"].forEach(f=>{var v=E.analyzePath("/dev/"+f);if(v){var b=v.object,A=b.rdev,I=ht.ttys[A];I?.output?.length&&(h=!0)}})}catch{}D=s,C=o,h&&ti("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function n_(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();Me("preInit")}n_(),hc(),Pt?e=t:e=new Promise((s,o)=>{qe=s,Ge=o});for(let s of Object.keys(t))s in i||Object.defineProperty(i,s,{configurable:!0,get(){me(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Ou=uv;var Ia=i=>{let[e,t,n,r]=i,a=Math.hypot(e,t,n,r);return e/=a,t/=a,n/=a,r/=a,[1-2*(n*n+r*r),2*(t*n-e*r),2*(t*r+e*n),2*(t*n+e*r),1-2*(t*t+r*r),2*(n*r-e*t),2*(t*r-e*n),2*(n*r+e*t),1-2*(t*t+n*n)]},uc=(i,e)=>{let t=new Array(9);for(let n=0;n<3;n++)for(let r=0;r<3;r++)t[3*n+r]=i[3*n]*e[r]+i[3*n+1]*e[3+r]+i[3*n+2]*e[6+r];return t},Bu=i=>[i[0],i[3],i[6],i[1],i[4],i[7],i[2],i[5],i[8]],ku=i=>[i[0],i[1],i[3],i[4],i[6],i[7]],dv=i=>{let e=[i[7]-i[5],i[2]-i[6],i[3]-i[1]].map(r=>.5*r),t=Math.hypot(...e),n=Math.atan2(t,.5*(i[0]+i[4]+i[8]-1));return t<1e-9?e:e.map(r=>r*n/t)};var La=class{constructor(e,t,n){this.I=e;let r=[...e.nets.enc,...e.nets.dec],a=g=>Math.ceil(g/16)*16,l=r.reduce((g,[w,S])=>g+w*S,0),c=r.reduce((g,[w,S])=>g+4*w*a(S)+8*w+64,0)+65536;this.memory=new WebAssembly.Memory({initial:Math.ceil(c/65536)+1}),this.f=new Float32Array(this.memory.buffer),this.layer=new WebAssembly.Instance(new WebAssembly.Module(n),{env:{memory:this.memory}}).exports.layer;let u=64,d=0,p=new Float32Array(t.slice(2*l).buffer),y=l,m=0,_=g=>{let w=u;return u+=Math.ceil(g*4/64)*64,w};this.x=_(4096),this.y=_(4096),this.L=r.map(([g,w])=>{let S=a(w),x=_(g*S),T=_(g);for(let D=0;D<g;D++){let C=p[m+D],U=x/4+D*S,F=d+D*w;for(let M=0;M<w;M++)this.f[U+M]=C*(t[F+M]+256*t[y+F+M]-e.middle)}return this.f.set(p.subarray(m+g,m+2*g),T/4),m+=2*g,d+=g*w,{r:g,c:w,p:S,w:x,b:T}}),this.split=e.nets.enc.length,this.reset()}reset(){this.H=null,this.a=new Float32Array(23)}run(e,t){return e.forEach((n,r)=>{if(this.f.fill(0,this.x/4,this.x/4+n.p),this.f.set(t,this.x/4),this.layer(n.w,n.b,this.x,this.y,n.r,n.p),t=this.f.slice(this.y/4,this.y/4+n.r),r<e.length-1)for(let a=0;a<n.r;a++)t[a]<0&&(t[a]=Math.expm1(t[a]))}),t}goal(e){let t=e.map(u=>Ia(u.slice(3,7))),n=Math.sqrt(t[1][0]**2+t[1][3]**2+1e-9),r=t[1][0]/n,a=t[1][3]/n,l=[r,a,0,-a,r,0,0,0,1],c=[];for(let u=2;u<2+this.I.goal_frames;u++){let d=[0,1,2].map(_=>e[u][_]-e[1][_]),p=[0,1,2].map(_=>(e[u+1][_]-e[u-1][_])/(2*.02)),y=dv(uc(t[u+1],Bu(t[u-1]))).map(_=>_/(2*.02)),m=_=>[0,1,2].map(g=>t[u][g]*_[0]+t[u][3+g]*_[1]+t[u][6+g]*_[2]);c.push(r*d[0]+a*d[1],-a*d[0]+r*d[1],d[2],...ku(uc(l,t[u])),...m(p),...m(y),...e[u].slice(7));for(let _=7;_<30;_++)c.push(.1*(e[u+1][_]-e[u-1][_])/(2*.02))}return Float32Array.from(c)}step(e,t,n,r,a){let l=this.I,c=Ia(r),u=new Float32Array(81);for(let m=0;m<23;m++)u[m]=e[m]-l.default[m],u[23+m]=t[m],u[52+m]=this.a[m];u.set(n,46),u.set([-c[6],-c[7],-c[8]],49),u.set(ku(uc(Bu(c),Ia(a[1].slice(3,7)))),75),this.H=this.H?[...this.H.slice(1),u]:new Array(l.hist).fill(u);let d=this.goal(a),p=this.run(this.L.slice(0,this.split),d.map((m,_)=>(m-l.goal_mean[_])/l.goal_std[_])).map(Math.tanh),y=new Float32Array(p.length+81*l.hist);if(y.set(p),this.H.forEach((m,_)=>{for(let g=0;g<81;g++)y[p.length+81*_+g]=(m[g]-l.obs_mean[g])/l.obs_std[g]}),this.a=this.run(this.L.slice(this.split),y),l.skip_at>=0)for(let m=0;m<23;m++)this.a[m]+=(d[l.skip_at+m]-l.skip_q0[m])/l.skip_alpha[m];return Array.from(this.a,(m,_)=>l.default[_]+l.scale[_]*m)}};var br=[.5,.22,.6],zu=[.8,.5,1.2],Gu=.64,Vu=.3,fv=.72,dc=.2,fc=.5,pv=.1,mv=.022,gv=-.045,_v=.11,vv=.03,xv=.08,yv=.12,Sv=-.05,fs=[.15,.3,0,.75,0],Mv=[1,-1,-1,1,-1],Da=[.6,1,1.5,2.5,5,10],Hu=6,{sin:Zt,cos:jt,abs:Yt,min:Mn,max:Ut,sqrt:gs,atan2:pc,acos:bv,sign:wv,hypot:ps,floor:Wu,PI:Xu}=Math,Lt=(i,e,t)=>i<e?e:i>t?t:i,Fa=i=>i*i*i*(10-15*i+6*i*i),Fi=(i,e)=>{let t=new Array(9);for(let n=0;n<3;n++)for(let r=0;r<3;r++)t[3*n+r]=i[3*n]*e[r]+i[3*n+1]*e[3+r]+i[3*n+2]*e[6+r];return t},ms=(i,e)=>[i[0]*e[0]+i[1]*e[1]+i[2]*e[2],i[3]*e[0]+i[4]*e[1]+i[5]*e[2],i[6]*e[0]+i[7]*e[1]+i[8]*e[2]],Ev=(i,e)=>[i[0]*e[0]+i[3]*e[1]+i[6]*e[2],i[1]*e[0]+i[4]*e[1]+i[7]*e[2],i[2]*e[0]+i[5]*e[1]+i[8]*e[2]],Tv=i=>[i[0],i[3],i[6],i[1],i[4],i[7],i[2],i[5],i[8]],rr=(i,e)=>{let t=jt(e),n=Zt(e);return i===0?[1,0,0,0,t,-n,0,n,t]:i===1?[t,0,n,0,1,0,-n,0,t]:[t,-n,0,n,t,0,0,0,1]};function mc(i,e,t,n){for(let r=0;r<t;r++){let a=i[r*t+r];for(let c=0;c<r;c++)a-=i[r*t+c]**2;let l=i[r*t+r]=gs(a);for(let c=r+1;c<t;c++){let u=i[c*t+r];for(let d=0;d<r;d++)u-=i[c*t+d]*i[r*t+d];i[c*t+r]=u/l}}for(let r=0;r<t;r++)for(let a=0;a<n;a++){let l=e[r*n+a];for(let c=0;c<r;c++)l-=i[r*t+c]*e[c*n+a];e[r*n+a]=l/i[r*t+r]}for(let r=t-1;r>=0;r--)for(let a=0;a<n;a++){let l=e[r*n+a];for(let c=r+1;c<t;c++)l-=i[c*t+r]*e[c*n+a];e[r*n+a]=l/i[r*t+r]}return e}var gc=class{constructor(e,t=110,n=3e-4,r=3){let a=e/9.81/4e-4,l=gs(9.81/e),c=2*t+1,u=new Float64Array(c*(t+3)),d=new Float64Array(t*t),p=new Float64Array(t*(t+3)),y=(g,w,S)=>{u[g*(t+3)+w]=S};for(let g=0;g<t;g++)y(g,g+1,-a),y(g,g+2,1+2*a),y(g,g+3,-a),[-1,3,-3,1].forEach((w,S)=>y(t+g,g+S,n/.02**3*w));y(2*t,t+1,-r/(.02*l)),y(2*t,t+2,r*(1+1/(.02*l)));let m=(g,w)=>u[g*(t+3)+w],_=g=>{let w=new Set;for(let S=0;S<=3;S++)g-3+S>=0&&g-3+S<t&&w.add(g-3+S).add(t+g-3+S);return g>=t+1&&w.add(2*t),[...w]};for(let g=0;g<t;g++)for(let w of _(g+3)){let S=m(w,g+3);if(S){for(let x=Ut(0,g-3);x<=Mn(t-1,g+3);x++)d[g*t+x]+=S*m(w,x+3);w<t&&(p[g*(t+3)+w]+=S),w===2*t&&(p[g*(t+3)+t-1]+=S*r);for(let x=0;x<3;x++)p[g*(t+3)+t+x]-=S*m(w,x)}}mc(d,p,t,t+3),this.n=t,this.h=e,this.M=p}};function $u(i,e,t,n,r,a=5){let l=Lt(a**2*(t-i)-2*a*e,-3*n,3*n);return e=Lt(e+r*l,-n,n),[i+r*e,e]}var _c=(i,e,t)=>{if(i<=e[0])return t[0];for(let n=1;n<e.length;n++)if(i<=e[n])return t[n-1]+(t[n]-t[n-1])*(i-e[n-1])/(e[n]-e[n-1]);return t[t.length-1]},qu=i=>_c(i,[.4,.5,.6],[.45,.25,0]),Na=class{constructor(e,t=!0){this.K=e,this.LEG=e.reach-.012,this.LINK=e.reach/2,this.REACH=gs(this.LEG**2-(.665+e.hip[0][2]-.035)**2),this.taped=t,this.UP=Array.from({length:46},(n,r)=>this.roll(r*Xu/180,0)[1]),this.lim=[0,1].map(n=>e.lim.slice(6*n,6*n+6).map((r,a)=>a===3?[pv,r[1]]:r)),this.mass=e.bodies.reduce((n,r)=>n+r.mass,0),this.tab=Array.from({length:11},(n,r)=>new gc(.34+.04*r)),this.n=this.tab[0].n,this.reset()}reset(){this.knob=0,this.ramp=Da[0],this.waiting=0,this.home=[[0,.19/2,0],[0,-.19/2,0]],this.swings=[],this.t=this.r=this.v=0,this.stick=[0,0,0],this.err=0,this.end=0,this.tape=[[0,.74,.06]],this.c=[[.035,0],[.035,0],[.035,0]],this.pz=[.74,0],this.off=Array.from({length:11},()=>[.05,0]),this.q=null,this.h=[.74,0],this.l=[.06,0],this.arm=[this.rest(.06,.74),new Array(10).fill(0)];let e=t=>new Array(11).fill(t);for(let t=0;t<12;t++)this.q=this.frames(e(0),e([.035,0]),e(.74),e(.74),e(.06),e(this.arm[0]),1,30);this.last=this.now=this.pose[0].slice(),this.first={q:this.q.map(t=>t.slice()),off:this.off.map(t=>t.slice()),cz:this.cz,pose:this.now}}begin(){this.knob=0,this.ramp=Da[0],this.t=this.r=this.v=0,this.stick=[0,0,0],this.c=[[.035,0],[.035,0],[.035,0]],this.pz=[.74,0],this.h=[.74,0],this.l=[.06,0],this.arm=[this.rest(.06,.74),new Array(10).fill(0)],this.q=this.first.q.map(e=>e.slice()),this.off=this.first.off.map(e=>e.slice()),this.cz=this.first.cz,this.last=this.now=this.first.pose}rest(e,t){let n=[fs[0]+.06-e,fs[1]+.15*Lt((.68-t)/.1,0,1),fs[2],fs[3],fs[4]];return[...n,...n.map((r,a)=>r*Mv[a])]}closed(e){let t=jt(e[1][2]),n=Zt(e[1][2]),r=e[0][0]-e[1][0],a=e[0][1]-e[1][1];return Yt(t*r+n*a)<.015&&Yt(-n*r+t*a-.19)<.015&&Yt(e[0][2]-e[1][2])<.03}target(e,t,n){let r=1-2*e,a=t[1-e],l=r*n[2]>0?2*n[2]*.6:0,c=a[0]-Zt(a[2])*r*.19/2,u=a[1]+jt(a[2])*r*.19/2,d=a[2]+l,p=n[0]*.6,y=r*n[1]>0?2*Yt(n[1])*.6:0,m=.19-this.K.hip[0][1],_=p*p+y*y,g=m*y,w=m*m-this.REACH**2,S=_>1e-9?Mn(1,(-g+gs(g*g-_*w))/_):1,x=S*p,T=r*(.19/2+S*y);return[c+jt(d)*x-Zt(d)*T,u+Zt(d)*x+jt(d)*T,d]}size(e){return Ut(Yt(e[0]/br[0]),Yt(e[1]/br[1]),Yt(e[2]/br[2]))}walking(){let e=this.swings;return e.length>0&&(this.t<e[e.length-1].b||this.size(this.stick)>.05)}plan(e,t,n=this.t){n===this.t&&(this.h[0]<Gu-.02||this.l[0]>Vu+.1)&&(e=[0,0,0]);let r=this.swings.filter(p=>p.a<=n),a=this.swings.find(p=>p.a>n),l=r.length?r[r.length-1].after:this.home,c=null,u=0,d=this.size(e)>.05;if(a)(d||!this.closed(l)||a.a-n<.3)&&(c=a.k,u=a.a);else if(d||!this.closed(l)){let p=r[r.length-1],y=p&&n<p.b,m=e[1]/br[1]+e[2]/br[2];u=y?p.b+.16:n+.6,c=y||p&&Yt(m)<.1?1-p.k:+(m<0)}for(;c!==null&&u<t;){let p=l.map(m=>m.slice());p[c]=this.target(c,l,e);let y={k:c,a:u,b:u+.44,before:l,after:p};r.push(y),l=p,d||!this.closed(l)?(c=1-c,u=y.b+.16):c=null}return r}hip(e,t,n,r,a){let l=this.K.hip[e][1],c=this.K.hip[e][2],u=c*Zt(a);return[t[0]+jt(n)*u-Zt(n)*l,t[1]+Zt(n)*u+jt(n)*l,r+c*jt(a)]}roll(e,t){let n=[e>=0?yv:Sv,t>0?-.028:.028,-.035],r=Fi(rr(1,e),rr(0,t)),a=ms(r,n);return[r,[n[0]-a[0],n[1]-a[1],n[2]-a[2]]]}tilt(e){let t=this.LEG-.003,n=this.UP,r=g=>ps(e[0]-n[g][0],e[1]-n[g][1],e[2]-n[g][2]),a=-1,l=1/0,c=0;for(let g=0;g<46;g++){let w=r(g);if(w<=t){a=g;break}w<l&&(l=w,c=g)}let u=a>0?a-1+(r(a-1)-t)/Ut(r(a-1)-r(a),1e-9):a===0?0:c;u=Mn(u,45*Lt(e[0]/xv,0,1));let d=Mn(Wu(u),44),p=u-d,y=Mn(ps(...[0,1,2].map(g=>e[g]-(1-p)*n[d][g]-p*n[d+1][g])),2*this.LINK-.001),m=pc(e[0],e[2])+bv(y/(2*this.LINK)),_=pc(e[1],e[2]);return[Ut(u*Xu/180,Lt(m-.8,0,.6)),-wv(_)*Lt(Yt(_)-.22,0,.35)]}feet(e,t,n,r,a){let l=e.length,c=Mn(...e),u=Ut(...e),d=t.findIndex(x=>x.b+.6>c);d<0&&(d=t.length);let p=d<t.length?t[d].before:t.length?t[t.length-1].after:this.home,y=[],m=[],_=[];for(let x=0;x<l;x++)y.push([p[0],p[1]]),m.push([0,0]),_.push([0,0]);for(let x=d;x<t.length;x++){let T=t[x],D=(x?Mn(T.a-t[x-1].b,.6):.6)/2;if(T.a-D>u)break;let C=(x+1<t.length?Mn(t[x+1].a-T.b,.6):.6)/2;for(let U=0;U<l;U++){let F=Lt((e[U]-T.a)/.44,0,1);if(e[U]>=T.a){let M=Fa(Lt((F-.08)/.84,0,1)),L=T.before[T.k],V=T.after[T.k];y[U]=y[U].slice(),y[U][T.k]=[L[0]+(V[0]-L[0])*M,L[1]+(V[1]-L[1])*M,L[2]+(V[2]-L[2])*M]}m[U][T.k]+=16*.05*(F*(1-F))**2,_[U][T.k]+=Fa(Lt((e[U]-T.a+D)/D,0,1))*(1-Fa(Lt((e[U]-T.b)/C,0,1)))}}let g=[],w=[],S=[];for(let x=0;x<l;x++){let T=(y[x][0][2]+y[x][1][2])/2,D=[],C=[];S.push(T);for(let U of[0,1]){let F=y[x][U],M=rr(2,F[2]),L=[F[0],F[1],.035+m[x][U]],V=this.hip(U,n[x],T,r[x],a[x]),[k,Z]=this.tilt(Ev(M,[V[0]-L[0],V[1]-L[1],V[2]-L[2]])),[ee,H]=this.roll(k*_[x][U],Z*_[x][U]),j=ms(M,H);D.push([L[0]+j[0],L[1]+j[1],L[2]+j[2]]),C.push(Fi(M,ee))}g.push(D),w.push(C)}return[g,S,w]}pressure(e,t){let n=Mn(...e),r=Ut(...e),a=m=>[0,1].map(_=>(m[0][_]+m[1][_])/2+.035*((_?Zt:jt)(m[0][2])+(_?Zt:jt)(m[1][2]))/2),l=t.findIndex(m=>m.b>n);if(l<0&&(l=t.length),l=Ut(l-1,0),!t.length){let m=a(this.home);return e.map(()=>m)}let c=[t[l].a-9,t[l].a-.6],u=[a(t[l].before),a(t[l].before)],d=null;for(let m=l;m<t.length;m++){let _=t[m],g=_.before[1-_.k],w=jt(g[2]),S=Zt(g[2]),x=[_.before,_.after].map(T=>{let D=.035+Lt(.4*(w*(T[_.k][0]-g[0])+S*(T[_.k][1]-g[1])),-.03,.03);return[g[0]+w*D,g[1]+S*D]});if(m>l&&_.a-t[m-1].b>2*.6){let T=a(_.before);c.push(t[m-1].b+.6,_.a-.6),u.push(T,T)}if(c.push(_.a,_.b),u.push(...x),d=_,_.a>r)break}let p=a(d.after);c.push(d.b+.6,d.b+99),u.push(p,p);let y=0;return e.map(m=>{for(y=0;y<c.length&&c[y]<=m;)y++;y=Lt(y,1,c.length-1);let _=Fa(Lt((m-c[y-1])/Ut(c[y]-c[y-1],1e-6),0,1));return[u[y-1][0]*(1-_)+u[y][0]*_,u[y-1][1]*(1-_)+u[y][1]*_]})}move(e,t,n,r,a,l,c){n+=.02*(Hu**2*(r-t)-2*Hu*n);let u=1/a;return n=Lt(n,-u,u),t+=.02*n,e+=.02*t,e<l?[l,0,0]:[e>c?c:e,t,n]}fk(e,t,n){let r=[],a=[],l=[0,0,0];return this.K.bodies.forEach((c,u)=>{if(c.parent<0)r.push(e),a.push(t);else{let p=a[c.parent],y=r[c.parent],m=ms(p,c.pos);r.push([y[0]+m[0],y[1]+m[1],y[2]+m[2]]),a.push(Fi(Fi(p,c.rest),rr(c.axis,c.sign*n[u-1])))}let d=ms(a[u],c.com);for(let p=0;p<3;p++)l[p]+=c.mass*(r[u][p]+d[p])}),[r,a,l.map(c=>c/this.mass)]}leg(e,t,n,r,a,l){let c=this.K.legs[e],u=[],d=[],p=t,y=n;for(let _=0;_<6;_++){let g=this.K.bodies[c[_]],w=ms(y,g.pos);p=[p[0]+w[0],p[1]+w[1],p[2]+w[2]],y=Fi(y,g.rest),u.push([y[g.axis],y[3+g.axis],y[6+g.axis]]),d.push(p),y=Fi(y,rr(g.axis,r[_]))}let m=new Float64Array(36);for(let _=0;_<6;_++){let g=u[_],w=[p[0]-d[_][0],p[1]-d[_][1],p[2]-d[_][2]];m[_]=g[1]*w[2]-g[2]*w[1],m[6+_]=g[2]*w[0]-g[0]*w[2],m[12+_]=g[0]*w[1]-g[1]*w[0],m[18+_]=g[0],m[24+_]=g[1],m[30+_]=g[2]}return[[a[0]-p[0],a[1]-p[1],a[2]-p[2]],Fi(l,Tv(y)),m]}normal(e,t,n){let r=new Float64Array(36),a=new Float64Array(6);for(let l=0;l<6;l++){for(let c=0;c<6;c++){let u=l===c?n:0;for(let d=0;d<6;d++)u+=e[6*d+l]*e[6*d+c];r[6*l+c]=u}for(let c=0;c<6;c++)a[l]+=e[6*c+l]*t[c]}return[r,a]}legs(e,t,n,r,a,l){let c=e.length,u=this.lim;n=n.map(m=>m.map((_,g)=>_.map((w,S)=>Lt(w,...u[g][S]))));let d=n,p=Array.from({length:c},()=>[0,0]),y=Array.from({length:c},()=>[0,0]);for(let m=0;m<=l;m++){let _=0,g=[];for(let w=0;w<c;w++)for(let S of[0,1]){let[x,T,D]=this.leg(S,e[w],t[w],d[w][S],r[w][S],a[w][S]),C=[.5*(T[7]-T[5]),.5*(T[2]-T[6]),.5*(T[3]-T[1])];p[w][S]=Ut(...x.map(Yt)),y[w][S]=Ut(...C.map(Yt)),_=Ut(_,p[w][S],.15*y[w][S]),g.push([w,S,[...x,...C],D])}if(_<1e-5||m===l)break;d=d.map(w=>w.slice());for(let[w,S,x,T]of g){let[D,C]=this.normal(T,x,1e-9);mc(D,C,6,1),d[w][S]=d[w][S].map((U,F)=>Lt(U+Lt(C[F],-.3,.3),...u[S][F]))}}for(let m=0;m<c;m++)for(let _ of[0,1])(p[m][_]>.004||y[m][_]>.2)&&([d[m][_],p[m][_]]=this.slowLeg(_,e[m],t[m],n[m][_],r[m][_],a[m][_],12+l));return[d,Ut(...p.map(m=>Ut(...m)))]}box(e,t){let n=this.K,r=this.lim[e],a=r.map(u=>u[0]),l=r.map(u=>u[1]),c=_c(Lt(t[0],a[0],l[0]),n.hip_pitch,n.hip_in);return e===0?a[1]=Ut(a[1],c):l[1]=Mn(l[1],-c),[a,l,t.map((u,d)=>Lt(u,a[d],l[d]))]}slowLeg(e,t,n,r,a,l,c){let u=x=>{let[T,D,C]=this.leg(e,t,n,x,a,l),U=[D[7]-D[5],D[2]-D[6],D[3]-D[1]].map(V=>.5*V),F=ps(...U),M=pc(F,.5*(D[0]+D[4]+D[8]-1)),L=F<1e-9?1:M/F;for(let V=18;V<36;V++)C[V]*=.15;return[[...T,...U.map(V=>.15*L*V)],C]},[d,p,y]=this.box(e,r),m=.001,[_,g]=u(y),w=_.reduce((x,T)=>x+T*T,0),S=0;for(let x=0;x<c&&w>1e-9&&S<4;x++){let T=this.normal(g,_,0)[1],D=y.map((ie,G)=>ie<=d[G]+1e-9&&T[G]<0||ie>=p[G]-1e-9&&T[G]>0),C=g.map((ie,G)=>D[G%6]?0:ie),[U,F]=this.normal(C,_,m);mc(U,F,6,1);let[M,L,V]=this.box(e,y.map((ie,G)=>ie+Lt(D[G]?0:F[G],-.4,.4))),[k,Z]=u(V),ee=k.reduce((ie,G)=>ie+G*G,0),H=ee<w,j=(w-ee)/Ut(w,1e-12);H&&(y=V,_=k,g=Z,d=M,p=L,w=ee),m=H?Ut(m/4,1e-7):Mn(m*6,10),S=H&&j>.01?0:S+1}return[y,ps(_[0],_[1],_[2])]}frames(e,t,n,r,a,l,c,u=8){let d=e.length,p=t.map((T,D)=>[T[0]-this.off[D][0],T[1]-this.off[D][1]]),[y,m,_]=this.feet(e,this.swings,p,r,a),g=m.map((T,D)=>Fi(rr(2,T),rr(1,a[D]))),w=p.map((T,D)=>[T[0],T[1],n[D]]),S=!this.q,x=S?Array.from({length:d},()=>{let T=new Array(23).fill(0);return T[0]=T[6]=-.4,T[3]=T[9]=.8,T[4]=T[10]=-.4,T}):this.q.map(T=>T.slice());for(let T=0;T<d;T++){let D=c*(jt(m[T])*(y[T][0][0]-y[T][1][0])+Zt(m[T])*(y[T][0][1]-y[T][1][1]));x[T][12]=.3*D;for(let C=0;C<10;C++)x[T][13+C]=l[T][C];x[T][13]+=.9*D,x[T][18]-=.9*D,x[T][16]-=.4*D,x[T][21]+=.4*D}for(let T=0;T<2;T++){let[D,C]=this.legs(w,g,x.map(M=>[M.slice(0,6),M.slice(6,12)]),y,_,u);D.forEach((M,L)=>{for(let V=0;V<6;V++)x[L][V]=M[0][V],x[L][6+V]=M[1][V]}),this.err=S?0:Ut(this.err,C);let U=0,F=w.map((M,L)=>{let V=this.fk(M,g[L],x[L])[2],k=[V[0]-t[L][0],V[1]-t[L][1]];return this.off[L]=[this.off[L][0]+k[0],this.off[L][1]+k[1]],L||(this.cz=V[2]),U=Ut(U,Yt(k[0]),Yt(k[1])),k});if(U<3e-4)break;F.forEach((M,L)=>{w[L]=[w[L][0]-M[0],w[L][1]-M[1],w[L][2]]})}return this.pose=w.map((T,D)=>{let C=m[D]/2,U=a[D]/2;return[...T,jt(C)*jt(U),-Zt(C)*Zt(U),jt(C)*Zt(U),Zt(C)*jt(U),...x[D]]}),x}solve(e,t,n,r,a){let l=this.n,c=[],u=[],d=[this.t,this.r,this.v],p;for(let D=0;D<l;D++)d=this.move(...d,e,t,r,a),c.push(d[0]),u.push(Yt(d[1])),D||(p=d);let y=this.pressure([this.t,...c.slice(0,-1)],n),m=[],_=Lt((this.cz-this.tab[0].h)/.04,0,this.tab.length-1.001),g=Wu(_),w=_-g,S=this.tab[g].M,x=this.tab[g+1].M,T=l+3;for(let D=0;D<l;D++){let C=0,U=0;for(let F=0;F<l;F++){let M=(1-w)*S[D*T+F]+w*x[D*T+F];C+=M*y[F][0],U+=M*y[F][1]}for(let F=0;F<3;F++){let M=(1-w)*S[D*T+l+F]+w*x[D*T+l+F];C+=M*this.c[F][0],U+=M*this.c[F][1]}m.push([C,U])}return[c,u,p,y,m]}safe(e,t,n){let r=[this.c[1],this.c[2],...n],a=this.cz/9.81/.02**2,l=t.length,c=e.findIndex(d=>d.b>=Mn(this.t,t[l-1]));c<0&&(c=e.length);let u=Ut(c-1,0);for(let d=0;d<l;d++){let p=d?t[d-1]:this.t,y=[0,1].map(g=>r[d+1][g]-a*(r[d+2][g]-2*r[d+1][g]+r[d][g])),m=u;for(;m<e.length&&e[m].b<p;)m++;let _=e[m];if(_&&p>=_.a){let g=_.before[1-_.k],w=y[0]-g[0],S=y[1]-g[1],x=jt(g[2])*w+Zt(g[2])*S,T=-Zt(g[2])*w+jt(g[2])*S;if(Yt(T)>mv||x<gv||x>_v)return!1}else{let g=m>0?e[m-1].after:e.length?e[0].before:this.home,w=[g[0][0]+.035*jt(g[0][2]),g[0][1]+.035*Zt(g[0][2])],S=[g[1][0]+.035*jt(g[1][2])-w[0],g[1][1]+.035*Zt(g[1][2])-w[1]],x=[y[0]-w[0],y[1]-w[1]],T=Lt((x[0]*S[0]+x[1]*S[1])/(S[0]**2+S[1]**2),0,1);if(ps(x[0]-T*S[0],x[1]-T*S[1])>vv)return!1}}return!0}aim(e,t,n){return t=Lt(t,0,n?Vu:1),[Lt(e,n?Gu:.4,_c(t,[.06,.16],[.76,fv])),t]}recall(e){let t=this.tape,n=0,r=t.length-1;if(e>=t[r][0])return t[r];for(;r-n>1;){let l=n+r>>1;t[l][0]<=e?n=l:r=l}let a=Lt((e-t[n][0])/Ut(t[r][0]-t[n][0],1e-9),0,1);return[e,t[n][1]+a*(t[r][1]-t[n][1]),t[n][2]+a*(t[r][2]-t[n][2])]}cut(){for(this.end=this.t;this.tape.length>1&&this.tape[this.tape.length-1][0]>=this.t;)this.tape.pop();this.tape.push([this.t,this.h[0],this.l[0]])}step(e){let[t,n,r=.74,a=.06]=e,l=this.taped,c=this.stick,u=l&&this.t<this.end-1e-9,d=c.map((qe,Ge)=>qe+Lt(Lt(u?0:n[Ge],-1,1)*br[Ge]-qe,-zu[Ge]*.02,zu[Ge]*.02)),p=t!==this.knob,y=u?this.end:this.t,m=Ut(y,this.t)+this.n*.02+.6,_=p?Da:Yt(t-this.r)>.05?Da.filter(qe=>qe<this.ramp):[],g=[];for(let qe of d.some((Ge,mt)=>Ge!==c[mt])?[d,c]:[d]){for(let Ge of _)g.push([t,Ge,qe]);g.push([this.knob,this.ramp,qe])}let[w,S]=this.aim(r,a,this.walking()||Ut(...n.map(Yt))>.05),x=l&&!u&&(Yt(w-this.h[0])>.002||Yt(Ut(S,qu(this.h[0]))-this.l[0])>.004||Yt(this.h[1])>.004||Yt(this.l[1])>.008),T,D,C,U,F,M,L,V,k;for(let qe=0;qe<g.length;qe++){[L,V,k]=g[qe],T=L>0||L===0&&this.r>0?this.plan(k,m,y):this.swings;let Ge=T[T.length-1],mt=l?0:Ge?T[0].a-.6:0,Qe=x?1/0:Ut(Ge?Ge.b+.6:0,l?this.end:0);if([D,C,U,F,M]=this.solve(L,V,T,mt,Qe),qe===g.length-1||this.safe(T,D,M))break}this.knob=L,this.ramp=V,this.stick=k,this.swings=T,this.waiting=p&&L!==t?this.waiting+1:0;let[Z,ee]=this.aim(r,a,this.walking()||Ut(...n.map(Yt))>.05),H=36,j=[],ie=[],G=this.h,te=this.l,X,q;for(let qe=0;qe<H;qe++){if(l&&D[qe]<this.end-1e-9){let Ge=this.recall(D[qe]),mt=Ut(.02*C[qe],1e-4);G=[Ge[1],Lt((Ge[1]-G[0])/mt,-dc,dc)],te=[Ge[2],Lt((Ge[2]-te[0])/mt,-fc,fc)]}else u?(G=[G[0],0],te=[te[0],0]):(G=$u(...G,Z,dc,.02*C[qe]),te=$u(...te,Ut(ee,qu(G[0])),fc,.02*C[qe]));j.push(G[0]),ie.push(te[0]),qe||(X=G,q=te)}let B=M.slice(0,H).map((qe,Ge)=>{let mt=this.off[Mn(Ge,10)];return[qe[0]-mt[0],qe[1]-mt[1]]}),[xe,Pe]=this.feet(D.slice(0,H),T,B,j,ie),ot=j.map((qe,Ge)=>{for(let mt of[0,1]){let Qe=this.hip(mt,B[Ge],Pe[Ge],0,ie[Ge]),Rt=xe[Ge][mt];qe=Mn(qe,Rt[2]+gs(Ut(this.LEG**2-(Qe[0]-Rt[0])**2-(Qe[1]-Rt[1])**2,.04))-Qe[2])}return qe}),[se,Me]=this.pz,[be,$e]=this.arm,De,rt,kt=[],et=[];for(let qe=0;qe<11;qe++){Me+=.02*(64*(Mn(...ot.slice(qe,qe+25))-se)-16*Me),se+=.02*Me,kt.push(se);let Ge=this.rest(ie[qe],j[qe]);$e=$e.map((mt,Qe)=>Lt(mt+.02*(100*(Ge[Qe]-be[Qe])-20*mt),-4,4)),be=be.map((mt,Qe)=>mt+.02*$e[Qe]),et.push(be),qe||(De=[se,Me],rt=[be,$e])}this.off=[...this.off.slice(1),this.off[10]],this.q=[...this.q.slice(1),this.q[10]],this.q=this.frames(D.slice(0,11),M.slice(0,11),kt,j.slice(0,11),ie.slice(0,11),et,1);let Et=[this.last,this.now,...this.pose];return this.last=this.now,this.now=this.pose[0].slice(),[this.t,this.r,this.v]=U,this.pz=De,this.h=X,this.l=q,this.arm=rt,this.c=[this.c[1],this.c[2],M[0]],l&&this.t>this.end&&(this.end=this.t,this.tape.push([this.t,this.h[0],this.l[0]])),Et}};var Ba=[1,.5,.25,.125],Pv=10,Iv=.15,Lv=.4,_s=(i,e,t)=>Math.min(t,Math.max(e,i)),Oa=class{constructor(e,t,n,r){this.mj=e,this.m=e.MjModel.from_xml_string(t),this.d=new e.MjData(this.m),this.brain=r,this.walk=new Na(n);let a=r.I;this.kp=a.kp,this.effort=a.effort,this.soles=[[],[]];let l=this.m.geom_type,c=this.m.geom_bodyid,u=n.legs.map(d=>d[5]+1);for(let d=0;d<this.m.ngeom;d++){let p=u.indexOf(c[d]);p>=0&&l[d]===2&&this.soles[p].push(d)}this.bodies=n.bodies.length,this.reset()}views(){let e=this.d;(!this.q||!this.q.length)&&(this.q=e.qpos,this.v=e.qvel,this.f=e.qfrc_applied,this.xpos=e.xpos,this.xquat=e.xquat,this.gpos=e.geom_xpos,this.gsize=this.m.geom_size)}place(e){this.mj.mj_resetData(this.m,this.d),this.q=null,this.views();for(let t=0;t<30;t++)this.q[t]=e[t];this.mj.mj_forward(this.m,this.d),this.brain.reset(),this.sub=0,this.target=e.slice(7),this.fallen=!1,this.one=0,this.still=0}reset(){this.goal=null,this.hold=!1,this.walk.reset(),this.level=0,this.way=1,this.stop=!1,this.mode="drive",this.sticks=[0,0,0],this.up=0,this.bend=0,this.high=.74,this.lean=.06,this.W=this.walk.step(this.command()),this.place(this.W[1])}play(){this.goal=null,this.hold=!1,this.way=1,this.stop=!1,this.mode=this.walk.t<this.walk.end-1e-6?"tape":"drive"}pause(){this.stop||this.hold?(this.goal=null,this.stop=this.hold=!1,this.way<0&&this.walk.t<=0&&this.play()):(this.goal=this.midstep(),this.hold=this.goal!==null,this.stop=!this.hold)}midstep(){let{t:e,r:t,swings:n}=this.walk,r=Math.sign(t),a=e+r*(.42*t*t+.17*Math.abs(t));if(Math.abs(t)<.4)return null;let l=null;for(let c of n){let u=c.a+.3*(c.b-c.a),d=c.b-.3*(c.b-c.a),p=r>0?Math.max(a,u):Math.min(a,d);p>=u&&p<=d&&Math.abs(p-a)<.7&&(l===null||r*(l-p)>0)&&(l=p)}return l}rewind(){this.goal=null,this.hold=!1,this.walk.end>0&&(this.way=-1,this.stop=!1,this.mode="tape")}replay(){this.goal=null,this.hold=!1,!(this.walk.end<=0)&&(this.walk.begin(),this.way=1,this.stop=!1,this.mode="tape",this.W=this.walk.step([this.tempo(),[0,0,0],.74,.06]),this.place(this.W[1]))}seek(e){this.walk.end>0&&(this.goal=_s(e,0,this.walk.end),this.stop=this.hold=!1,this.mode="tape")}push(e=Math.random()*2*Math.PI,t=.5){this.views(),this.v[0]+=t*Math.cos(e),this.v[1]+=t*Math.sin(e)}drive(){this.mode==="tape"&&(this.high=this.walk.h[0],this.lean=this.walk.l[0]),this.goal=null,this.hold=!1,this.mode="drive",this.way=1,this.stop=!1}tempo(){if(this.goal!==null){let e=this.goal-this.walk.t;return _s(Math.sign(e)*Math.max(1,Math.round(Math.abs(e)/(this.hold?.7:.9)*16))/16,-1,1)}return this.stop?0:this.way*Ba[this.level]}command(){let e=this.walk;return this.goal!==null&&Math.abs(this.goal-e.t)<.012&&Math.abs(e.r)<.12&&(this.goal=null,this.hold=!1,this.stop=!0),this.goal===null&&this.mode==="tape"&&this.way>0&&e.t>=e.end-1e-6&&(this.high=e.h[0],this.lean=e.l[0],this.mode="drive"),this.mode==="drive"&&e.t<e.end-1e-6&&e.cut(),this.goal===null&&this.mode==="tape"&&this.way<0&&e.t<=0&&Math.abs(e.r)<.01&&(this.stop=!0),this.mode==="drive"&&!this.stop&&(this.high=_s(this.high+Iv*.02*this.up,.4,.76),this.lean=_s(this.lean+Lv*.02*this.bend,0,1)),[this.tempo(),this.sticks,this.high,this.lean]}step(){this.views();let{q:e,v:t,f:n}=this;this.sub===0&&(this.target=this.brain.step(e.subarray(7,30),t.subarray(6,29),t.subarray(3,6),e.subarray(3,7),this.W));for(let r=0;r<23;r++)n[6+r]=_s(this.kp[r]*(this.target[r]-e[7+r]),-this.effort[r],this.effort[r]);if(this.mj.mj_step(this.m,this.d),++this.sub===Pv){this.views(),this.sub=0;let r=this.q,a=this.W[2],l=p=>1-2*(p[1]**2+p[2]**2);this.fallen=!(Math.abs(r[2]-a[2])<.25&&Math.abs(l(r.subarray(3,7))-l(a.slice(3,7)))<.8);let[c,u]=this.lifts(),d=Math.max(c,u)>.008&&Math.min(c,u)<.004;if(this.still=Math.abs(this.walk.r)<.08?this.still+.02:0,this.one=d&&this.still?this.one+.02:0,this.fallen)return!1;this.W=this.walk.step(this.command())}return!0}limp(){this.views(),this.f.fill(0),this.mj.mj_step(this.m,this.d)}lifts(){return this.views(),this.soles.map(e=>Math.min(...e.map(t=>this.gpos[3*t+2]-this.gsize[3*t])))}};var Cd=0,th=1,Pd=2;var fr=1,Id=2,es=3,Xi=0,Tn=1,_i=2,pr=0,ts=1,nh=2,ih=3,rh=4,Ld=5;var mr=100,Dd=101,Fd=102,Nd=103,Ud=104,Od=200,Bd=201,kd=202,zd=203,sh=204,ah=205,Gd=206,Vd=207,Hd=208,Wd=209,Xd=210,$d=211,qd=212,Yd=213,Jd=214,mo=0,go=1,_o=2,kr=3,vo=4,xo=5,yo=6,So=7,oh=0,Zd=1,jd=2,vi=0,lh=1,ch=2,hh=3,uh=4,dh=5,fh=6,ph=7;var mh=300,Ii=301,$i=302,ta=303,na=304,zr=1e3,hi=1001,Mo=1002,qt=1003,Ko=1004;var gh=1005;var wn=1006,Kd=1007;var gr=1008;var Rn=1009,_h=1010,vh=1011,ns=1012,Qo=1013,Kn=1014,Wn=1015,Qn=1016,el=1017,tl=1018,_r=1020,xh=35902,yh=35899,Sh=1021,Mh=1022,ei=1023,fi=1026,xi=1027,bh=1028,nl=1029,qi=1030,il=1031;var rl=1033,ia=33776,ra=33777,sa=33778,aa=33779,sl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,oa=37490,pl=37491,ml=37808,gl=37809,_l=37810,vl=37811,xl=37812,yl=37813,Sl=37814,Ml=37815,bl=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,la=36285,Fl=36286;var Es=2300,bo=2301,fo=2302,Xc=2303,$c=2400,qc=2401,Yc=2402;var Qd=3200;var Nl=0,ef=1,Li="",_n="srgb",Ts="srgb-linear",As="linear",Dt="srgb";var po=7680;var tf=519,nf=512,rf=513,sf=514,wh=515,af=516,of=517,Eh=518,Th=519,lf=35044;var Ah="300 es",Vn=2e3,Gr=2001;function Dv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Fv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fv.Float16Array=Float16Array);function Nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){let i=Rs("canvas");return i.style.display="block",i}var Zu={},Vr=null;function Rh(...i){let e="THREE."+i.shift();Vr?Vr("log",e,...i):console.log(e,...i)}function hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=hf(i);let e="THREE."+i.shift();if(Vr)Vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=hf(i);let e="THREE."+i.shift();if(Vr)Vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ui(...i){let e=i.join(" ");e in Zu||(Zu[e]=!0,ct(...i))}function uf(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var df={[mo]:mo,[_o]:yo,[vo]:vo,[kr]:xo,[go]:go,[yo]:_o,[So]:So,[xo]:kr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,wo=180/Math.PI;function is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Uv(i,e){return(i%e+e)%e}function xc(i,e,t){return(1-t)*i+t*e}function Ul(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ov(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bv(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*r+e.x,this.y=a*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,l,c){let u=n[r+0],d=n[r+1],p=n[r+2],y=n[r+3],m=a[l+0],_=a[l+1],g=a[l+2],w=a[l+3];if(y!==w||u!==m||d!==_||p!==g){let S=u*m+d*_+p*g+y*w;S<0&&(m=-m,_=-_,g=-g,w=-w,S=-S);let x=1-c;if(S<.9995){let T=Math.acos(S),D=Math.sin(T);x=Math.sin(x*T)/D,c=Math.sin(c*T)/D,u=u*x+m*c,d=d*x+_*c,p=p*x+g*c,y=y*x+w*c}else{u=u*x+m*c,d=d*x+_*c,p=p*x+g*c,y=y*x+w*c;let T=1/Math.sqrt(u*u+d*d+p*p+y*y);u*=T,d*=T,p*=T,y*=T}}e[t]=u,e[t+1]=d,e[t+2]=p,e[t+3]=y}static multiplyQuaternionsFlat(e,t,n,r,a,l){let c=n[r],u=n[r+1],d=n[r+2],p=n[r+3],y=a[l],m=a[l+1],_=a[l+2],g=a[l+3];return e[t]=c*g+p*y+u*_-d*m,e[t+1]=u*g+p*m+d*y-c*_,e[t+2]=d*g+p*_+c*m-u*y,e[t+3]=p*g-c*y-u*m-d*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,l=e._order,c=Math.cos,u=Math.sin,d=c(n/2),p=c(r/2),y=c(a/2),m=u(n/2),_=u(r/2),g=u(a/2);switch(l){case"XYZ":this._x=m*p*y+d*_*g,this._y=d*_*y-m*p*g,this._z=d*p*g+m*_*y,this._w=d*p*y-m*_*g;break;case"YXZ":this._x=m*p*y+d*_*g,this._y=d*_*y-m*p*g,this._z=d*p*g-m*_*y,this._w=d*p*y+m*_*g;break;case"ZXY":this._x=m*p*y-d*_*g,this._y=d*_*y+m*p*g,this._z=d*p*g+m*_*y,this._w=d*p*y-m*_*g;break;case"ZYX":this._x=m*p*y-d*_*g,this._y=d*_*y+m*p*g,this._z=d*p*g-m*_*y,this._w=d*p*y+m*_*g;break;case"YZX":this._x=m*p*y+d*_*g,this._y=d*_*y+m*p*g,this._z=d*p*g-m*_*y,this._w=d*p*y-m*_*g;break;case"XZY":this._x=m*p*y-d*_*g,this._y=d*_*y-m*p*g,this._z=d*p*g+m*_*y,this._w=d*p*y+m*_*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],l=t[1],c=t[5],u=t[9],d=t[2],p=t[6],y=t[10],m=n+c+y;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(p-u)*_,this._y=(a-d)*_,this._z=(l-r)*_}else if(n>c&&n>y){let _=2*Math.sqrt(1+n-c-y);this._w=(p-u)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(a+d)/_}else if(c>y){let _=2*Math.sqrt(1+c-n-y);this._w=(a-d)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+y-n-c);this._w=(l-r)/_,this._x=(a+d)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,c=t._x,u=t._y,d=t._z,p=t._w;return this._x=n*p+l*c+r*d-a*u,this._y=r*p+l*u+a*c-n*d,this._z=a*p+l*d+n*u-r*c,this._w=l*p-n*c-r*u-a*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,a=-a,l=-l,c=-c);let u=1-t;if(c<.9995){let d=Math.acos(c),p=Math.sin(d);u=Math.sin(u*d)/p,t=Math.sin(t*d)/p,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,l=e.y,c=e.z,u=e.w,d=2*(l*r-c*n),p=2*(c*t-a*r),y=2*(a*n-l*t);return this.x=t+u*d+l*y-c*p,this.y=n+u*p+c*d-a*y,this.z=r+u*y+a*p-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,l=t.x,c=t.y,u=t.z;return this.x=r*u-a*c,this.y=a*l-n*u,this.z=n*c-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new Q,ju=new mi,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,a,l,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,u,d)}set(e,t,n,r,a,l,c,u,d){let p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=a,p[5]=u,p[6]=n,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[3],u=n[6],d=n[1],p=n[4],y=n[7],m=n[2],_=n[5],g=n[8],w=r[0],S=r[3],x=r[6],T=r[1],D=r[4],C=r[7],U=r[2],F=r[5],M=r[8];return a[0]=l*w+c*T+u*U,a[3]=l*S+c*D+u*F,a[6]=l*x+c*C+u*M,a[1]=d*w+p*T+y*U,a[4]=d*S+p*D+y*F,a[7]=d*x+p*C+y*M,a[2]=m*w+_*T+g*U,a[5]=m*S+_*D+g*F,a[8]=m*x+_*C+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8];return t*l*p-t*c*d-n*a*p+n*c*u+r*a*d-r*l*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],y=p*l-c*d,m=c*u-p*a,_=d*a-l*u,g=t*y+n*m+r*_;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=y*w,e[1]=(r*d-p*n)*w,e[2]=(c*n-r*l)*w,e[3]=m*w,e[4]=(p*t-r*u)*w,e[5]=(r*a-c*t)*w,e[6]=_*w,e[7]=(n*u-d*t)*w,e[8]=(l*t-n*a)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,l,c){let u=Math.cos(a),d=Math.sin(a);return this.set(n*u,n*d,-n*(u*l+d*c)+l+e,-r*d,r*u,-r*(-d*l+u*c)+c+t,0,0,1),this}scale(e,t){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new ut,Ku=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kv(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===Dt&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Dt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?As:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:e,whitePoint:n,transfer:As,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var bt=kv();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Rs("canvas")),wr.width=e.width,wr.height=e.height;let r=wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Ri(a[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zv=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?a.push(Mc(r[l].image)):a.push(Mc(r[l]))}else a=Mc(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Gv=0,bc=new Q,En=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,r=hi,a=wn,l=gr,c=ei,u=Rn,d=i.DEFAULT_ANISOTROPY,p=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=is(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=mh;En.DEFAULT_ANISOTROPY=1;var Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,u=e.elements,d=u[0],p=u[4],y=u[8],m=u[1],_=u[5],g=u[9],w=u[2],S=u[6],x=u[10];if(Math.abs(p-m)<.01&&Math.abs(y-w)<.01&&Math.abs(g-S)<.01){if(Math.abs(p+m)<.1&&Math.abs(y+w)<.1&&Math.abs(g+S)<.1&&Math.abs(d+_+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(d+1)/2,C=(_+1)/2,U=(x+1)/2,F=(p+m)/4,M=(y+w)/4,L=(g+S)/4;return D>C&&D>U?D<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(D),r=F/n,a=M/n):C>U?C<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(C),n=F/r,a=L/r):U<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(U),n=M/a,r=L/a),this.set(n,r,a,t),this}let T=Math.sqrt((S-g)*(S-g)+(y-w)*(y-w)+(m-p)*(m-p));return Math.abs(T)<.001&&(T=1),this.x=(S-g)/T,this.y=(y-w)/T,this.z=(m-p)/T,this.w=Math.acos((d+_+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new En({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,l=this.textures.length;a<l;a++){let c=this.textures[a],u=c.images?c.images[0]:c.image;u.width=e,u.height=t,u.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends To{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,a,l,c,u,d,p,y,m,_,g,w,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,u,d,p,y,m,_,g,w,S)}set(e,t,n,r,a,l,c,u,d,p,y,m,_,g,w,S){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=a,x[5]=l,x[9]=c,x[13]=u,x[2]=d,x[6]=p,x[10]=y,x[14]=m,x[3]=_,x[7]=g,x[11]=w,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),a=1/Er.setFromMatrixColumn(e,1).length(),l=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r),p=Math.cos(a),y=Math.sin(a);if(e.order==="XYZ"){let m=l*p,_=l*y,g=c*p,w=c*y;t[0]=u*p,t[4]=-u*y,t[8]=d,t[1]=_+g*d,t[5]=m-w*d,t[9]=-c*u,t[2]=w-m*d,t[6]=g+_*d,t[10]=l*u}else if(e.order==="YXZ"){let m=u*p,_=u*y,g=d*p,w=d*y;t[0]=m+w*c,t[4]=g*c-_,t[8]=l*d,t[1]=l*y,t[5]=l*p,t[9]=-c,t[2]=_*c-g,t[6]=w+m*c,t[10]=l*u}else if(e.order==="ZXY"){let m=u*p,_=u*y,g=d*p,w=d*y;t[0]=m-w*c,t[4]=-l*y,t[8]=g+_*c,t[1]=_+g*c,t[5]=l*p,t[9]=w-m*c,t[2]=-l*d,t[6]=c,t[10]=l*u}else if(e.order==="ZYX"){let m=l*p,_=l*y,g=c*p,w=c*y;t[0]=u*p,t[4]=g*d-_,t[8]=m*d+w,t[1]=u*y,t[5]=w*d+m,t[9]=_*d-g,t[2]=-d,t[6]=c*u,t[10]=l*u}else if(e.order==="YZX"){let m=l*u,_=l*d,g=c*u,w=c*d;t[0]=u*p,t[4]=w-m*y,t[8]=g*y+_,t[1]=y,t[5]=l*p,t[9]=-c*p,t[2]=-d*p,t[6]=_*y+g,t[10]=m-w*y}else if(e.order==="XZY"){let m=l*u,_=l*d,g=c*u,w=c*d;t[0]=u*p,t[4]=-y,t[8]=d*p,t[1]=m*y+w,t[5]=l*p,t[9]=_*y-g,t[2]=g*y-_,t[6]=c*p,t[10]=w*y+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Hv)}lookAt(e,t,n){let r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ni.crossVectors(n,Pn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ni.crossVectors(n,Pn)),Ni.normalize(),ka.crossVectors(Pn,Ni),r[0]=Ni.x,r[4]=ka.x,r[8]=Pn.x,r[1]=Ni.y,r[5]=ka.y,r[9]=Pn.y,r[2]=Ni.z,r[6]=ka.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[4],u=n[8],d=n[12],p=n[1],y=n[5],m=n[9],_=n[13],g=n[2],w=n[6],S=n[10],x=n[14],T=n[3],D=n[7],C=n[11],U=n[15],F=r[0],M=r[4],L=r[8],V=r[12],k=r[1],Z=r[5],ee=r[9],H=r[13],j=r[2],ie=r[6],G=r[10],te=r[14],X=r[3],q=r[7],B=r[11],xe=r[15];return a[0]=l*F+c*k+u*j+d*X,a[4]=l*M+c*Z+u*ie+d*q,a[8]=l*L+c*ee+u*G+d*B,a[12]=l*V+c*H+u*te+d*xe,a[1]=p*F+y*k+m*j+_*X,a[5]=p*M+y*Z+m*ie+_*q,a[9]=p*L+y*ee+m*G+_*B,a[13]=p*V+y*H+m*te+_*xe,a[2]=g*F+w*k+S*j+x*X,a[6]=g*M+w*Z+S*ie+x*q,a[10]=g*L+w*ee+S*G+x*B,a[14]=g*V+w*H+S*te+x*xe,a[3]=T*F+D*k+C*j+U*X,a[7]=T*M+D*Z+C*ie+U*q,a[11]=T*L+D*ee+C*G+U*B,a[15]=T*V+D*H+C*te+U*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],l=e[1],c=e[5],u=e[9],d=e[13],p=e[2],y=e[6],m=e[10],_=e[14],g=e[3],w=e[7],S=e[11],x=e[15],T=u*_-d*m,D=c*_-d*y,C=c*m-u*y,U=l*_-d*p,F=l*m-u*p,M=l*y-c*p;return t*(w*T-S*D+x*C)-n*(g*T-S*U+x*F)+r*(g*D-w*U+x*M)-a*(g*C-w*F+S*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],l=e[5],c=e[9],u=e[2],d=e[6],p=e[10];return t*(l*p-c*d)-n*(a*p-c*u)+r*(a*d-l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],y=e[9],m=e[10],_=e[11],g=e[12],w=e[13],S=e[14],x=e[15],T=t*c-n*l,D=t*u-r*l,C=t*d-a*l,U=n*u-r*c,F=n*d-a*c,M=r*d-a*u,L=p*w-y*g,V=p*S-m*g,k=p*x-_*g,Z=y*S-m*w,ee=y*x-_*w,H=m*x-_*S,j=T*H-D*ee+C*Z+U*k-F*V+M*L;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/j;return e[0]=(c*H-u*ee+d*Z)*ie,e[1]=(r*ee-n*H-a*Z)*ie,e[2]=(w*M-S*F+x*U)*ie,e[3]=(m*F-y*M-_*U)*ie,e[4]=(u*k-l*H-d*V)*ie,e[5]=(t*H-r*k+a*V)*ie,e[6]=(S*C-g*M-x*D)*ie,e[7]=(p*M-m*C+_*D)*ie,e[8]=(l*ee-c*k+d*L)*ie,e[9]=(n*k-t*ee-a*L)*ie,e[10]=(g*F-w*C+x*T)*ie,e[11]=(y*C-p*F-_*T)*ie,e[12]=(c*V-l*Z-u*L)*ie,e[13]=(t*Z-n*V+r*L)*ie,e[14]=(w*D-g*U-S*T)*ie,e[15]=(p*U-y*D+m*T)*ie,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,l=e.x,c=e.y,u=e.z,d=a*l,p=a*c;return this.set(d*l+n,d*c-r*u,d*u+r*c,0,d*c+r*u,p*c+n,p*u-r*l,0,d*u-r*c,p*u+r*l,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,l){return this.set(1,n,a,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,l=t._y,c=t._z,u=t._w,d=a+a,p=l+l,y=c+c,m=a*d,_=a*p,g=a*y,w=l*p,S=l*y,x=c*y,T=u*d,D=u*p,C=u*y,U=n.x,F=n.y,M=n.z;return r[0]=(1-(w+x))*U,r[1]=(_+C)*U,r[2]=(g-D)*U,r[3]=0,r[4]=(_-C)*F,r[5]=(1-(m+x))*F,r[6]=(S+T)*F,r[7]=0,r[8]=(g+D)*M,r[9]=(S-T)*M,r[10]=(1-(m+w))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let l=Er.set(r[0],r[1],r[2]).length(),c=Er.set(r[4],r[5],r[6]).length(),u=Er.set(r[8],r[9],r[10]).length();a<0&&(l=-l),qn.copy(this);let d=1/l,p=1/c,y=1/u;return qn.elements[0]*=d,qn.elements[1]*=d,qn.elements[2]*=d,qn.elements[4]*=p,qn.elements[5]*=p,qn.elements[6]*=p,qn.elements[8]*=y,qn.elements[9]*=y,qn.elements[10]*=y,t.setFromRotationMatrix(qn),n.x=l,n.y=c,n.z=u,this}makePerspective(e,t,n,r,a,l,c=Vn,u=!1){let d=this.elements,p=2*a/(t-e),y=2*a/(n-r),m=(t+e)/(t-e),_=(n+r)/(n-r),g,w;if(u)g=a/(l-a),w=l*a/(l-a);else if(c===Vn)g=-(l+a)/(l-a),w=-2*l*a/(l-a);else if(c===Gr)g=-l/(l-a),w=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=y,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=w,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,a,l,c=Vn,u=!1){let d=this.elements,p=2/(t-e),y=2/(n-r),m=-(t+e)/(t-e),_=-(n+r)/(n-r),g,w;if(u)g=1/(l-a),w=l/(l-a);else if(c===Vn)g=-2/(l-a),w=-(l+a)/(l-a);else if(c===Gr)g=-1/(l-a),w=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=y,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=g,d[14]=w,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new Q,qn=new Xt,Vv=new Q(0,0,0),Hv=new Q(1,1,1),Ni=new Q,ka=new Q,Pn=new Q,ed=new Xt,td=new mi,Ci=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],l=r[4],c=r[8],u=r[1],d=r[5],p=r[9],y=r[2],m=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-y,a),this._z=0);break;case"ZXY":this._x=Math.asin(yt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-y,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-yt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-y,a)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return td.setFromEuler(this),this.setFromQuaternion(td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wv=0,nd=new Q,Tr=new mi,bi=new Xt,za=new Q,vs=new Q,Xv=new Q,$v=new mi,id=new Q(1,0,0),rd=new Q(0,1,0),sd=new Q(0,0,1),ad={type:"added"},qv={type:"removed"},Ar={type:"childadded",child:null},wc={type:"childremoved",child:null},Ec=!0,Tc=!0,An=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new Ci,n=new mi,r=new Q(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xt},normalMatrix:{value:new ut}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(id,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return nd.copy(e).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(id,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(vs,za,this.up):bi.lookAt(za,vs,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(bi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qv),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,$v,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let y=u[d];a(e.shapes,y)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(a(e.materials,this.material[u]));r.material=c}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(a(e.animations,u))}}if(t){let c=l(e.geometries),u=l(e.materials),d=l(e.textures),p=l(e.images),y=l(e.shapes),m=l(e.skeletons),_=l(e.animations),g=l(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),y.length>0&&(n.shapes=y),m.length>0&&(n.skeletons=m),_.length>0&&(n.animations=_),g.length>0&&(n.nodes=g)}return n.object=r,n;function l(c){let u=[];for(let d in c){let p=c[d];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=e}};An.DEFAULT_UP=new Q(0,1,0);var di=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yv={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,l=null,c=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=!0;for(let w of e.hand.values()){let S=t.getJointPose(w,n),x=this._getHandJoint(d,w);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}let p=d.joints["index-finger-tip"],y=d.joints["thumb-tip"],m=p.position.distanceTo(y.position),_=.02,g=.005;d.inputState.pinching&&m>_+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&m<=_-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Yv)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bt.workingColorSpace){if(e=Uv(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=Ac(l,a,e+1/3),this.g=Ac(l,a,e),this.b=Ac(l,a,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function n(a){a!==void 0&&parseFloat(a)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return bt.workingToColorSpace(gn.copy(this),e),Math.round(yt(gn.r*255,0,255))*65536+Math.round(yt(gn.g*255,0,255))*256+Math.round(yt(gn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(gn.copy(this),t);let n=gn.r,r=gn.g,a=gn.b,l=Math.max(n,r,a),c=Math.min(n,r,a),u,d,p=(c+l)/2;if(c===l)u=0,d=0;else{let y=l-c;switch(d=p<=.5?y/(l+c):y/(2-l-c),l){case n:u=(r-a)/y+(r<a?6:0);break;case r:u=(a-n)/y+2;break;case a:u=(n-r)/y+4;break}u/=6}return e.h=u,e.s=d,e.l=p,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=_n){bt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,r=gn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(sr),Yn.s===0&&(Yn.h=sr.h),sr.s===0&&(sr.h=Yn.h);let n=xc(Yn.h,sr.h,t),r=xc(Yn.s,sr.s,t),a=xc(Yn.l,sr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new gt;gt.NAMES=ff;var Is=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new Q,wi=new Q,Rc=new Q,Ei=new Q,Rr=new Q,Cr=new Q,od=new Q,Cc=new Q,Pc=new Q,Ic=new Q,Lc=new Vt,Dc=new Vt,Fc=new Vt,Ds=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jn.subVectors(e,t),r.cross(Jn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Jn.subVectors(r,t),wi.subVectors(n,t),Rc.subVectors(e,t);let l=Jn.dot(Jn),c=Jn.dot(wi),u=Jn.dot(Rc),d=wi.dot(wi),p=wi.dot(Rc),y=l*d-c*c;if(y===0)return a.set(0,0,0),null;let m=1/y,_=(d*u-c*p)*m,g=(l*p-c*u)*m;return a.set(1-_-g,g,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,a,l,c,u){return this.getBarycoord(e,t,n,r,Ei)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Ei.x),u.addScaledVector(l,Ei.y),u.addScaledVector(c,Ei.z),u)}static getInterpolatedAttribute(e,t,n,r,a,l){return Lc.setScalar(0),Dc.setScalar(0),Fc.setScalar(0),Lc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(Lc,a.x),l.addScaledVector(Dc,a.y),l.addScaledVector(Fc,a.z),l}static isFrontFacing(e,t,n,r){return Jn.subVectors(n,t),wi.subVectors(e,t),Jn.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,l,c;Rr.subVectors(r,n),Cr.subVectors(a,n),Cc.subVectors(e,n);let u=Rr.dot(Cc),d=Cr.dot(Cc);if(u<=0&&d<=0)return t.copy(n);Pc.subVectors(e,r);let p=Rr.dot(Pc),y=Cr.dot(Pc);if(p>=0&&y<=p)return t.copy(r);let m=u*y-p*d;if(m<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),t.copy(n).addScaledVector(Rr,l);Ic.subVectors(e,a);let _=Rr.dot(Ic),g=Cr.dot(Ic);if(g>=0&&_<=g)return t.copy(a);let w=_*d-u*g;if(w<=0&&d>=0&&g<=0)return c=d/(d-g),t.copy(n).addScaledVector(Cr,c);let S=p*g-_*y;if(S<=0&&y-p>=0&&_-g>=0)return od.subVectors(a,r),c=(y-p)/(y-p+(_-g)),t.copy(r).addScaledVector(od,c);let x=1/(S+w+m);return l=w*x,c=m*x,t.copy(n).addScaledVector(Rr,l).addScaledVector(Cr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ki=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,c=a.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,Zn):Zn.fromBufferAttribute(a,l),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let r=e.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),Va.subVectors(this.max,xs),Pr.subVectors(e.a,xs),Ir.subVectors(e.b,xs),Lr.subVectors(e.c,xs),!Nc(Jv,Pr,Ir,Lr,Va)))return!1;Ui.subVectors(Ir,Pr),Oi.subVectors(Lr,Ir),ar.subVectors(Pr,Lr);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-ar.z,ar.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,ar.z,0,-ar.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-ar.y,ar.x,0];return Nc(t,Pr,Ir,Lr,Va)?(Ha.crossVectors(Ui,Oi),t=[Ha.x,Ha.y,Ha.z],Nc(t,Pr,Ir,Lr,Va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Zn=new Q,Ga=new ki,Pr=new Q,Ir=new Q,Lr=new Q,Ui=new Q,Oi=new Q,ar=new Q,xs=new Q,Va=new Q,Ha=new Q,or=new Q,Jv=[1,0,0,0,1,0,0,0,1];function Nc(i,e,t,n,r){for(let a=0,l=i.length-3;a<=l;a+=3){or.fromArray(i,a);let c=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),u=e.dot(or),d=t.dot(or),p=n.dot(or);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>c)return!1}return!0}var Kt=new Q,Wa=new We,Zv=0,Ln=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ov(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bv(e,this.array)}};var Fs=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var hn=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},jv=new ki,ys=new Q,Uc=new Q,Xr=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,l=e.length;a<l;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ys,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Uc)),this.expandByPoint(ys.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kv=0,Gn=new Xt,Oc=new An,Dr=new Q,In=new ki,Ss=new ki,li=new Q,Xa=new Q,$a=new Q,Hn=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dv(e)?Ns:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ut().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new hn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];In.setFromBufferAttribute(a),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,In.min),$a.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){let c=t[a];Ss.setFromBufferAttribute(c),this.morphTargetsRelative?(Xa.addVectors(In.min,Ss.min),$a.addVectors(In.max,Ss.max),In.expandByPoint(Xa),In.expandByPoint($a)):(In.expandByPoint(Ss.min),In.expandByPoint(Ss.max))}In.getCenter(n);let r=0;for(let a=0,l=e.count;a<l;a++)li.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(li));if(t)for(let a=0,l=t.length;a<l;a++){let c=t[a],u=this.morphTargetsRelative;for(let d=0,p=c.count;d<p;d++)li.fromBufferAttribute(c,d),u&&(Dr.fromBufferAttribute(e,d),li.add(Dr)),r=Math.max(r,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let c=[],u=[],d=new Uint8Array(n.count);for(let V=0;V<n.count;V++)c[V]=new Q,u[V]=new Q;let p=new Q,y=new Q,m=new Q,_=new We,g=new We,w=new We,S=new Q,x=new Q;function T(V,k,Z){d[V]=d[k]=d[Z]=1,p.fromBufferAttribute(n,V),y.fromBufferAttribute(n,k),m.fromBufferAttribute(n,Z),_.fromBufferAttribute(a,V),g.fromBufferAttribute(a,k),w.fromBufferAttribute(a,Z),y.sub(p),m.sub(p),g.sub(_),w.sub(_);let ee=1/(g.x*w.y-w.x*g.y);isFinite(ee)&&(S.copy(y).multiplyScalar(w.y).addScaledVector(m,-g.y).multiplyScalar(ee),x.copy(m).multiplyScalar(g.x).addScaledVector(y,-w.x).multiplyScalar(ee),c[V].add(S),c[k].add(S),c[Z].add(S),u[V].add(x),u[k].add(x),u[Z].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let V=0,k=D.length;V<k;++V){let Z=D[V],ee=Z.start,H=Z.count;for(let j=ee,ie=Math.min(e.count,ee+H);j<ie;j+=3)T(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let C=new Q,U=new Q,F=new Q,M=new Q;function L(V){F.fromBufferAttribute(r,V),M.copy(F);let k=c[V];C.copy(k),C.sub(F.multiplyScalar(F.dot(k))).normalize(),C.lengthSq()===0&&(Math.abs(M.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(M,C).normalize()),U.crossVectors(M,k);let ee=U.dot(u[V])<0?-1:1;l.setXYZW(V,C.x,C.y,C.z,ee)}for(let V=0,k=n.count;V<k;++V)d[V]&&L(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,_=n.count;m<_;m++)n.setXYZ(m,0,0,0);let r=new Q,a=new Q,l=new Q,c=new Q,u=new Q,d=new Q,p=new Q,y=new Q;if(e)for(let m=0,_=e.count;m<_;m+=3){let g=e.getX(m+0),w=e.getX(m+1),S=e.getX(m+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,w),l.fromBufferAttribute(t,S),p.subVectors(l,a),y.subVectors(r,a),p.cross(y),c.fromBufferAttribute(n,g),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),c.add(p),u.add(p),d.add(p),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(w,u.x,u.y,u.z),n.setXYZ(S,d.x,d.y,d.z)}else for(let m=0,_=t.count;m<_;m+=3)r.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),l.fromBufferAttribute(t,m+2),p.subVectors(l,a),y.subVectors(r,a),p.cross(y),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(c,u){let d=c.array,p=c.itemSize,y=c.normalized,m=new d.constructor(u.length*p),_=0,g=0;for(let w=0,S=u.length;w<S;w++){c.isInterleavedBufferAttribute?_=u[w]*c.data.stride+c.offset:_=u[w]*p;for(let x=0;x<p;x++)m[g++]=d[_++]}return new Ln(m,p,y)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=e(u,n);t.setAttribute(c,d)}let a=this.morphAttributes;for(let c in a){let u=[],d=a[c];for(let p=0,y=d.length;p<y;p++){let m=d[p],_=e(m,n);u.push(_)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let d=l[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let r={},a=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let y=0,m=d.length;y<m;y++){let _=d[y];p.push(_.toJSON(e.data))}p.length>0&&(r[u]=p,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let d in r){let p=r[d];this.setAttribute(d,p.clone(t))}let a=e.morphAttributes;for(let d in a){let p=[],y=a[d];for(let m=0,_=y.length;m<_;m++)p.push(y[m].clone(t));this.morphAttributes[d]=p}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let d=0,p=l.length;d<p;d++){let y=l[d];this.addGroup(y.start,y.count,y.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bc=new Q,Qv=new Q,ex=new ut,jn=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bc.subVectors(n,t).cross(Qv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Bc),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ex.getNormalMatrix(e),r=this.coplanarPoint(Bc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tx=0,zi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=is(),this.name="",this.type="Material",this.blending=ts,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=ah,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}if(t){let a=r(e.textures),l=r(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ai=new Q,kc=new Q,qa=new Q,Ya=new Q,Ro=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){kc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(kc);let a=e.distanceTo(t)*.5,l=-this.direction.dot(qa),c=Ya.dot(this.direction),u=-Ya.dot(qa),d=Ya.lengthSq(),p=Math.abs(1-l*l),y,m,_,g;if(p>0)if(y=l*u-c,m=l*c-u,g=a*p,y>=0)if(m>=-g)if(m<=g){let w=1/p;y*=w,m*=w,_=y*(y+l*m+2*c)+m*(l*y+m+2*u)+d}else m=a,y=Math.max(0,-(l*m+c)),_=-y*y+m*(m+2*u)+d;else m=-a,y=Math.max(0,-(l*m+c)),_=-y*y+m*(m+2*u)+d;else m<=-g?(y=Math.max(0,-(-l*a+c)),m=y>0?-a:Math.min(Math.max(-a,-u),a),_=-y*y+m*(m+2*u)+d):m<=g?(y=0,m=Math.min(Math.max(-a,-u),a),_=m*(m+2*u)+d):(y=Math.max(0,-(l*a+c)),m=y>0?a:Math.min(Math.max(-a,-u),a),_=-y*y+m*(m+2*u)+d);else m=l>0?-a:a,y=Math.max(0,-(l*m+c)),_=-y*y+m*(m+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,y),r&&r.copy(kc).addScaledVector(qa,m),_}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),r=Ai.dot(Ai)-n*n,a=e.radius*e.radius;if(r>a)return null;let l=Math.sqrt(a-r),c=n-l,u=n+l;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,l,c,u,d=1/this.direction.x,p=1/this.direction.y,y=1/this.direction.z,m=this.origin;return d>=0?(n=(e.min.x-m.x)*d,r=(e.max.x-m.x)*d):(n=(e.max.x-m.x)*d,r=(e.min.x-m.x)*d),p>=0?(a=(e.min.y-m.y)*p,l=(e.max.y-m.y)*p):(a=(e.max.y-m.y)*p,l=(e.min.y-m.y)*p),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),y>=0?(c=(e.min.z-m.z)*y,u=(e.max.z-m.z)*y):(c=(e.max.z-m.z)*y,u=(e.min.z-m.z)*y),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,r,a){let l=this.origin,c=this.direction,u=c.x,d=c.y,p=c.z,y=e.x-l.x,m=e.y-l.y,_=e.z-l.z,g=t.x-l.x,w=t.y-l.y,S=t.z-l.z,x=n.x-l.x,T=n.y-l.y,D=n.z-l.z,C=Math.abs(u),U=Math.abs(d),F=Math.abs(p),M,L,V,k,Z,ee,H,j,ie,G,te,X;if(C>=U&&C>=F?(V=u,ee=y,ie=g,X=x,u>=0?(M=d,L=p,k=m,Z=_,H=w,j=S,G=T,te=D):(M=p,L=d,k=_,Z=m,H=S,j=w,G=D,te=T)):U>=F?(V=d,ee=m,ie=w,X=T,d>=0?(M=p,L=u,k=_,Z=y,H=S,j=g,G=D,te=x):(M=u,L=p,k=y,Z=_,H=g,j=S,G=x,te=D)):(V=p,ee=_,ie=S,X=D,p>=0?(M=u,L=d,k=y,Z=m,H=g,j=w,G=x,te=T):(M=d,L=u,k=m,Z=y,H=w,j=g,G=T,te=x)),V===0)return null;let q=M/V,B=L/V,xe=1/V,Pe=k-q*ee,ot=Z-B*ee,se=H-q*ie,Me=j-B*ie,be=G-q*X,$e=te-B*X,De=be*Me-$e*se,rt=Pe*$e-ot*be,kt=se*ot-Me*Pe;if(r){if(De<0||rt<0||kt<0)return null}else if((De<0||rt<0||kt<0)&&(De>0||rt>0||kt>0))return null;let et=De+rt+kt;if(et===0)return null;let Et=xe*(De*ee+rt*ie+kt*X);return(et>0?Et<0:Et>0)?null:this.at(Et/et,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hr=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new Xt,lr=new Ro,Ja=new Xr,cd=new Q,Za=new Q,ja=new Q,Ka=new Q,hd=new Q,ud=new Q,dd=new Q,Qa=new We,eo=new We,to=new We,zc=new Vt,no=new Vt,fd=new Q,io=new Q,vn=class extends An{constructor(e=new Hn,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,a=r.attributes[e],l=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(a,t);let u=this.morphTargetInfluences;if(l&&u){no.setScalar(0);for(let d=0,p=l.length;d<p;d++){let y=u[d];y!==0&&(zc.fromBufferAttribute(l[d],t),c?no.addScaledVector(zc,y):no.addScaledVector(zc.sub(n),y))}n.add(no)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(a),lr.copy(e.ray).recast(e.near),!(Ja.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Ja,cd)===null||lr.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(a).invert(),lr.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let r,a=this.geometry,l=this.material,c=a.index,u=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,y=a.attributes.normal,m=a.groups,_=a.drawRange;if(c!==null)if(Array.isArray(l))for(let g=0,w=m.length;g<w;g++){let S=m[g],x=l[S.materialIndex],T=Math.max(S.start,_.start),D=Math.min(c.count,Math.min(S.start+S.count,_.start+_.count));for(let C=T,U=D;C<U;C+=3){let F=c.getX(C),M=c.getX(C+1),L=c.getX(C+2);r=ro(this,x,e,n,d,p,y,F,M,L),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=S.materialIndex,t.push(r))}}else{let g=Math.max(0,_.start),w=Math.min(c.count,_.start+_.count);for(let S=g,x=w;S<x;S+=3){let T=c.getX(S),D=c.getX(S+1),C=c.getX(S+2);r=ro(this,l,e,n,d,p,y,T,D,C),r&&(r.faceIndex=Math.floor(S/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let g=0,w=m.length;g<w;g++){let S=m[g],x=l[S.materialIndex],T=Math.max(S.start,_.start),D=Math.min(u.count,Math.min(S.start+S.count,_.start+_.count));for(let C=T,U=D;C<U;C+=3){let F=C,M=C+1,L=C+2;r=ro(this,x,e,n,d,p,y,F,M,L),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=S.materialIndex,t.push(r))}}else{let g=Math.max(0,_.start),w=Math.min(u.count,_.start+_.count);for(let S=g,x=w;S<x;S+=3){let T=S,D=S+1,C=S+2;r=ro(this,l,e,n,d,p,y,T,D,C),r&&(r.faceIndex=Math.floor(S/3),t.push(r))}}}};function nx(i,e,t,n,r,a,l,c){let u;if(e.side===Tn?u=n.intersectTriangle(l,a,r,!0,c):u=n.intersectTriangle(r,a,l,e.side===Xi,c),u===null)return null;io.copy(c),io.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(io);return d<t.near||d>t.far?null:{distance:d,point:io.clone(),object:i}}function ro(i,e,t,n,r,a,l,c,u,d){i.getVertexAttribute("position",c,Za),i.getVertexAttribute("position",u,ja),i.getVertexAttribute("position",d,Ka);let p=nx(i,e,t,n,Za,ja,Ka,fd);if(p){let y=new Q;Ds.getBarycoord(fd,Za,ja,Ka,y),r&&(i.getVertexAttribute("uv",c,Qa),i.getVertexAttribute("uv",u,eo),i.getVertexAttribute("uv",d,to),p.uv=new We().addScaledVector(Qa,y.x).addScaledVector(eo,y.y).addScaledVector(to,y.z)),a&&(i.getVertexAttribute("uv1",c,Qa),i.getVertexAttribute("uv1",u,eo),i.getVertexAttribute("uv1",d,to),p.uv1=new We().addScaledVector(Qa,y.x).addScaledVector(eo,y.y).addScaledVector(to,y.z)),l&&(i.getVertexAttribute("normal",c,hd),i.getVertexAttribute("normal",u,ud),i.getVertexAttribute("normal",d,dd),p.normal=new Q().addScaledVector(hd,y.x).addScaledVector(ud,y.y).addScaledVector(dd,y.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:c,b:u,c:d,normal:new Q,materialIndex:0};Ds.getNormal(Za,ja,Ka,m.normal),p.face=m,p.barycoord=y}return p}var Co=class extends En{constructor(e=null,t=1,n=1,r,a,l,c,u,d=qt,p=qt,y,m){super(null,l,c,u,d,p,r,a,y,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=new Xr,ix=new We(.5,.5),so=new Q,Gi=class{constructor(e=new jn,t=new jn,n=new jn,r=new jn,a=new jn,l=new jn){this.planes=[e,t,n,r,a,l]}set(e,t,n,r,a,l){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(a),c[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let r=this.planes,a=e.elements,l=a[0],c=a[1],u=a[2],d=a[3],p=a[4],y=a[5],m=a[6],_=a[7],g=a[8],w=a[9],S=a[10],x=a[11],T=a[12],D=a[13],C=a[14],U=a[15];if(r[0].setComponents(d-l,_-p,x-g,U-T).normalize(),r[1].setComponents(d+l,_+p,x+g,U+T).normalize(),r[2].setComponents(d+c,_+y,x+w,U+D).normalize(),r[3].setComponents(d-c,_-y,x-w,U-D).normalize(),n)r[4].setComponents(u,m,S,C).normalize(),r[5].setComponents(d-u,_-m,x-S,U-C).normalize();else if(r[4].setComponents(d-u,_-m,x-S,U-C).normalize(),t===Vn)r[5].setComponents(d+u,_+m,x+S,U+C).normalize();else if(t===Gr)r[5].setComponents(u,m,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=ix.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(so.x=r.normal.x>0?e.max.x:e.min.x,so.y=r.normal.y>0?e.max.y:e.min.y,so.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new Xt,Po=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];pd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Gi),n[r].setFromProjectionMatrix(pd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Gi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Us=class extends En{constructor(e=[],t=Ii,n,r,a,l,c,u,d,p){super(e,t,n,r,a,l,c,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends En{constructor(e,t,n,r,a,l,c,u,d){super(e,t,n,r,a,l,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends En{constructor(e,t,n=Kn,r,a,l,c=qt,u=qt,d,p=fi,y=1){if(p!==fi&&p!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:y};super(m,r,a,l,c,u,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bs=class extends Pi{constructor(e,t=Kn,n=Ii,r,a,l=qt,c=qt,u,d=fi){let p={width:e,height:e,depth:1},y=[p,p,p,p,p,p];super(e,e,t,n,r,a,l,c,u,d),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ks=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$r=class i extends Hn{constructor(e=1,t=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};let c=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);let u=[],d=[],p=[],y=[],m=0,_=0;g("z","y","x",-1,-1,n,t,e,l,a,0),g("z","y","x",1,-1,n,t,-e,l,a,1),g("x","z","y",1,1,e,n,t,r,l,2),g("x","z","y",1,-1,e,n,-t,r,l,3),g("x","y","z",1,-1,e,t,n,r,a,4),g("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(u),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(p,3)),this.setAttribute("uv",new hn(y,2));function g(w,S,x,T,D,C,U,F,M,L,V){let k=C/M,Z=U/L,ee=C/2,H=U/2,j=F/2,ie=M+1,G=L+1,te=0,X=0,q=new Q;for(let B=0;B<G;B++){let xe=B*Z-H;for(let Pe=0;Pe<ie;Pe++){let ot=Pe*k-ee;q[w]=ot*T,q[S]=xe*D,q[x]=j,d.push(q.x,q.y,q.z),q[w]=0,q[S]=0,q[x]=F>0?1:-1,p.push(q.x,q.y,q.z),y.push(Pe/M),y.push(1-B/L),te+=1}}for(let B=0;B<L;B++)for(let xe=0;xe<M;xe++){let Pe=m+xe+ie*B,ot=m+xe+ie*(B+1),se=m+(xe+1)+ie*(B+1),Me=m+(xe+1)+ie*B;u.push(Pe,ot,Me),u.push(ot,se,Me),X+=6}c.addGroup(_,X,V),_+=X,m+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qr=class i extends Hn{constructor(e=1,t=1,n=1,r=32,a=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:u};let d=this;r=Math.floor(r),a=Math.floor(a);let p=[],y=[],m=[],_=[],g=0,w=[],S=n/2,x=0;T(),l===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(p),this.setAttribute("position",new hn(y,3)),this.setAttribute("normal",new hn(m,3)),this.setAttribute("uv",new hn(_,2));function T(){let C=new Q,U=new Q,F=0,M=(t-e)/n;for(let L=0;L<=a;L++){let V=[],k=L/a,Z=k*(t-e)+e;for(let ee=0;ee<=r;ee++){let H=ee/r,j=H*u+c,ie=Math.sin(j),G=Math.cos(j);U.x=Z*ie,U.y=-k*n+S,U.z=Z*G,y.push(U.x,U.y,U.z),C.set(ie,M,G).normalize(),m.push(C.x,C.y,C.z),_.push(H,1-k),V.push(g++)}w.push(V)}for(let L=0;L<r;L++)for(let V=0;V<a;V++){let k=w[V][L],Z=w[V+1][L],ee=w[V+1][L+1],H=w[V][L+1];(e>0||V!==0)&&(p.push(k,Z,H),F+=3),(t>0||V!==a-1)&&(p.push(Z,ee,H),F+=3)}d.addGroup(x,F,0),x+=F}function D(C){let U=g,F=new We,M=new Q,L=0,V=C===!0?e:t,k=C===!0?1:-1;for(let ee=1;ee<=r;ee++)y.push(0,S*k,0),m.push(0,k,0),_.push(.5,.5),g++;let Z=g;for(let ee=0;ee<=r;ee++){let j=ee/r*u+c,ie=Math.cos(j),G=Math.sin(j);M.x=V*G,M.y=S*k,M.z=V*ie,y.push(M.x,M.y,M.z),m.push(0,k,0),F.x=ie*.5+.5,F.y=G*.5*k+.5,_.push(F.x,F.y),g++}for(let ee=0;ee<r;ee++){let H=U+ee,j=Z+ee;C===!0?p.push(j,j+1,H):p.push(j+1,j,H),L+=3}d.addGroup(x,L,C===!0?1:2),x+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zs=class i extends qr{constructor(e=1,t=1,n=32,r=1,a=!1,l=0,c=Math.PI*2){super(0,e,t,n,r,a,l,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,l;t?l=t:l=e*n[a-1];let c=0,u=a-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=n[r]-l,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===l)return r/(a-1);let p=n[r],m=n[r+1]-p,_=(l-p)/m;return(r+_)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let l=this.getPoint(r),c=this.getPoint(a),u=t||(l.isVector2?new We:new Q);return u.copy(c).sub(l).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,r=[],a=[],l=[],c=new Q,u=new Xt;for(let _=0;_<=e;_++){let g=_/e;r[_]=this.getTangentAt(g,new Q)}a[0]=new Q,l[0]=new Q;let d=Number.MAX_VALUE,p=Math.abs(r[0].x),y=Math.abs(r[0].y),m=Math.abs(r[0].z);p<=d&&(d=p,n.set(1,0,0)),y<=d&&(d=y,n.set(0,1,0)),m<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],c),l[0].crossVectors(r[0],a[0]);for(let _=1;_<=e;_++){if(a[_]=a[_-1].clone(),l[_]=l[_-1].clone(),c.crossVectors(r[_-1],r[_]),c.length()>Number.EPSILON){c.normalize();let g=Math.acos(yt(r[_-1].dot(r[_]),-1,1));a[_].applyMatrix4(u.makeRotationAxis(c,g))}l[_].crossVectors(r[_],a[_])}if(t===!0){let _=Math.acos(yt(a[0].dot(a[e]),-1,1));_/=e,r[0].dot(c.crossVectors(a[0],a[e]))>0&&(_=-_);for(let g=1;g<=e;g++)a[g].applyMatrix4(u.makeRotationAxis(r[g],_*g)),l[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends Fn{constructor(e=0,t=0,n=1,r=1,a=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new We){let n=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);let c=this.aStartAngle+e*a,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let p=Math.cos(this.aRotation),y=Math.sin(this.aRotation),m=u-this.aX,_=d-this.aY;u=m*p-_*y+this.aX,d=m*y+_*p+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Io=class extends Yr{constructor(e,t,n,r,a,l){super(e,t,n,n,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let i=0,e=0,t=0,n=0;function r(a,l,c,u){i=a,e=c,t=-3*a+3*l-2*c-u,n=2*a-2*l+c+u}return{initCatmullRom:function(a,l,c,u,d){r(l,c,d*(c-a),d*(u-l))},initNonuniformCatmullRom:function(a,l,c,u,d,p,y){let m=(l-a)/d-(c-a)/(d+p)+(c-l)/p,_=(c-l)/p-(u-l)/(p+y)+(u-c)/y;m*=p,_*=p,r(l,c,m,_)},calc:function(a){let l=a*a,c=l*a;return i+e*a+t*l+n*c}}}var md=new Q,gd=new Q,Gc=new Ph,Vc=new Ph,Hc=new Ph,Lo=class extends Fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){let n=t,r=this.points,a=r.length,l=(a-(this.closed?0:1))*e,c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let d,p;this.closed||c>0?d=r[(c-1)%a]:(gd.subVectors(r[0],r[1]).add(r[0]),d=gd);let y=r[c%a],m=r[(c+1)%a];if(this.closed||c+2<a?p=r[(c+2)%a]:(md.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=md),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,g=Math.pow(d.distanceToSquared(y),_),w=Math.pow(y.distanceToSquared(m),_),S=Math.pow(m.distanceToSquared(p),_);w<1e-4&&(w=1),g<1e-4&&(g=w),S<1e-4&&(S=w),Gc.initNonuniformCatmullRom(d.x,y.x,m.x,p.x,g,w,S),Vc.initNonuniformCatmullRom(d.y,y.y,m.y,p.y,g,w,S),Hc.initNonuniformCatmullRom(d.z,y.z,m.z,p.z,g,w,S)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(d.x,y.x,m.x,p.x,this.tension),Vc.initCatmullRom(d.y,y.y,m.y,p.y,this.tension),Hc.initCatmullRom(d.z,y.z,m.z,p.z,this.tension));return n.set(Gc.calc(u),Vc.calc(u),Hc.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _d(i,e,t,n,r){let a=(n-e)*.5,l=(r-t)*.5,c=i*i,u=i*c;return(2*t-2*n+a+l)*u+(-3*t+3*n-2*a-l)*c+a*i+t}function rx(i,e){let t=1-i;return t*t*e}function sx(i,e){return 2*(1-i)*i*e}function ax(i,e){return i*i*e}function bs(i,e,t,n){return rx(i,e)+sx(i,t)+ax(i,n)}function ox(i,e){let t=1-i;return t*t*t*e}function lx(i,e){let t=1-i;return 3*t*t*i*e}function cx(i,e){return 3*(1-i)*i*i*e}function hx(i,e){return i*i*i*e}function ws(i,e,t,n,r){return ox(i,e)+lx(i,t)+cx(i,n)+hx(i,r)}var Gs=class extends Fn{constructor(e=new We,t=new We,n=new We,r=new We){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new We){let n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(ws(e,r.x,a.x,l.x,c.x),ws(e,r.y,a.y,l.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends Fn{constructor(e=new Q,t=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Q){let n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(ws(e,r.x,a.x,l.x,c.x),ws(e,r.y,a.y,l.y,c.y),ws(e,r.z,a.z,l.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vs=class extends Fn{constructor(e=new We,t=new We){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new We){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new We){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Fn{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends Fn{constructor(e=new We,t=new We,n=new We){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new We){let n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(bs(e,r.x,a.x,l.x),bs(e,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Fn{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(bs(e,r.x,a.x,l.x),bs(e,r.y,a.y,l.y),bs(e,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new We){let n=t,r=this.points,a=(r.length-1)*e,l=Math.floor(a),c=a-l,u=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],y=r[l>r.length-3?r.length-1:l+2];return n.set(_d(c,u.x,d.x,p.x,y.x),_d(c,u.y,d.y,p.y,y.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new We().fromArray(r))}return this}},vd=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Lo,CubicBezierCurve:Gs,CubicBezierCurve3:Do,EllipseCurve:Yr,LineCurve:Vs,LineCurve3:Fo,QuadraticBezierCurve:Hs,QuadraticBezierCurve3:No,SplineCurve:Ws}),Uo=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let l=r[a]-n,c=this.curves[a],u=c.getLength(),d=u===0?0:1-l/u;return c.getPointAt(d,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let l=a[r],c=l.isEllipseCurve?e*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?e*l.points.length:e,u=l.getPoints(c);for(let d=0;d<u.length;d++){let p=u[d];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new vd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Xs=class extends Uo{constructor(e){super(),this.type="Path",this.currentPoint=new We,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vs(this.currentPoint.clone(),new We(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Hs(this.currentPoint.clone(),new We(e,t),new We(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,l){let c=new Gs(this.currentPoint.clone(),new We(e,t),new We(n,r),new We(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+c,t+u,n,r,a,l),this}absarc(e,t,n,r,a,l){return this.absellipse(e,t,n,n,r,a,l),this}ellipse(e,t,n,r,a,l,c,u){let d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+d,t+p,n,r,a,l,c,u),this}absellipse(e,t,n,r,a,l,c,u){let d=new Yr(e,t,n,r,a,l,c,u);if(this.curves.length>0){let y=d.getPoint(0);y.equals(this.currentPoint)||this.lineTo(y.x,y.y)}this.curves.push(d);let p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jr=class extends Xs{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Xs().fromJSON(r))}return this}};function ux(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=pf(i,0,r,t,!0),l=[];if(!a||a.next===a.prev)return l;let c,u,d;if(n&&(a=gx(i,e,a,t)),i.length>80*t){c=i[0],u=i[1];let p=c,y=u;for(let m=t;m<r;m+=t){let _=i[m],g=i[m+1];_<c&&(c=_),g<u&&(u=g),_>p&&(p=_),g>y&&(y=g)}d=Math.max(p-c,y-u),d=d!==0?32767/d:0}return $s(a,l,t,c,u,d,0),l}function pf(i,e,t,n,r){let a;if(r===Ax(i,e,t,n)>0)for(let l=e;l<t;l+=n)a=xd(l/n|0,i[l],i[l+1],a);else for(let l=t-n;l>=e;l-=n)a=xd(l/n|0,i[l],i[l+1],a);return a&&Zr(a,a.next)&&(Ys(a),a=a.next),a}function ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||$t(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(i,e,t,n,r,a,l){if(!i)return;!l&&a&&Sx(i,n,r,a);let c=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(a?fx(i,n,r,a):dx(i)){e.push(u.i,i.i,d.i),Ys(i),i=d.next,c=d.next;continue}if(i=d,i===c){l?l===1?(i=px(ur(i),e),$s(i,e,t,n,r,a,2)):l===2&&mx(i,e,t,n,r,a):$s(ur(i),e,t,n,r,a,1);break}}}function dx(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let r=e.x,a=t.x,l=n.x,c=e.y,u=t.y,d=n.y,p=Math.min(r,a,l),y=Math.min(c,u,d),m=Math.max(r,a,l),_=Math.max(c,u,d),g=n.next;for(;g!==e;){if(g.x>=p&&g.x<=m&&g.y>=y&&g.y<=_&&Ms(r,c,a,u,l,d,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fx(i,e,t,n){let r=i.prev,a=i,l=i.next;if($t(r,a,l)>=0)return!1;let c=r.x,u=a.x,d=l.x,p=r.y,y=a.y,m=l.y,_=Math.min(c,u,d),g=Math.min(p,y,m),w=Math.max(c,u,d),S=Math.max(p,y,m),x=Jc(_,g,e,t,n),T=Jc(w,S,e,t,n),D=i.prevZ,C=i.nextZ;for(;D&&D.z>=x&&C&&C.z<=T;){if(D.x>=_&&D.x<=w&&D.y>=g&&D.y<=S&&D!==r&&D!==l&&Ms(c,p,u,y,d,m,D.x,D.y)&&$t(D.prev,D,D.next)>=0||(D=D.prevZ,C.x>=_&&C.x<=w&&C.y>=g&&C.y<=S&&C!==r&&C!==l&&Ms(c,p,u,y,d,m,C.x,C.y)&&$t(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;D&&D.z>=x;){if(D.x>=_&&D.x<=w&&D.y>=g&&D.y<=S&&D!==r&&D!==l&&Ms(c,p,u,y,d,m,D.x,D.y)&&$t(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;C&&C.z<=T;){if(C.x>=_&&C.x<=w&&C.y>=g&&C.y<=S&&C!==r&&C!==l&&Ms(c,p,u,y,d,m,C.x,C.y)&&$t(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function px(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Zr(n,r)&&gf(n,t,t.next,r)&&qs(n,r)&&qs(r,n)&&(e.push(n.i,t.i,r.i),Ys(t),Ys(t.next),t=i=r),t=t.next}while(t!==i);return ur(t)}function mx(i,e,t,n,r,a){let l=i;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&wx(l,c)){let u=_f(l,c);l=ur(l,l.next),u=ur(u,u.next),$s(l,e,t,n,r,a,0),$s(u,e,t,n,r,a,0);return}c=c.next}l=l.next}while(l!==i)}function gx(i,e,t,n){let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a]*n,u=a<l-1?e[a+1]*n:i.length,d=pf(i,c,u,n,!1);d===d.next&&(d.steiner=!0),r.push(bx(d))}r.sort(_x);for(let a=0;a<r.length;a++)t=vx(r[a],t);return t}function _x(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function vx(i,e){let t=xx(i,e);if(!t)return e;let n=_f(t,i);return ur(n,n.next),ur(t,t.next)}function xx(i,e){let t=e,n=i.x,r=i.y,a=-1/0,l;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let y=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=n&&y>a&&(a=y,l=t.x<t.next.x?t:t.next,y===n))return l}t=t.next}while(t!==e);if(!l)return null;let c=l,u=l.x,d=l.y,p=1/0;t=l;do{if(n>=t.x&&t.x>=u&&n!==t.x&&mf(r<d?n:a,r,u,d,r<d?a:n,r,t.x,t.y)){let y=Math.abs(r-t.y)/(n-t.x);qs(t,i)&&(y<p||y===p&&(t.x>l.x||t.x===l.x&&yx(l,t)))&&(l=t,p=y)}t=t.next}while(t!==c);return l}function yx(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Sx(i,e,t,n){let r=i;do r.z===0&&(r.z=Jc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Mx(r)}function Mx(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let l=n,c=0;for(let d=0;d<t&&(c++,l=l.nextZ,!!l);d++);let u=t;for(;c>0||u>0&&l;)c!==0&&(u===0||!l||n.z<=l.z)?(r=n,n=n.nextZ,c--):(r=l,l=l.nextZ,u--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=l}a.nextZ=null,t*=2}while(e>1);return i}function Jc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mf(i,e,t,n,r,a,l,c){return(r-l)*(e-c)>=(i-l)*(a-c)&&(i-l)*(n-c)>=(t-l)*(e-c)&&(t-l)*(a-c)>=(r-l)*(n-c)}function Ms(i,e,t,n,r,a,l,c){return!(i===l&&e===c)&&mf(i,e,t,n,r,a,l,c)}function wx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ex(i,e)&&(qs(i,e)&&qs(e,i)&&Tx(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Zr(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function gf(i,e,t,n){let r=oo($t(i,e,t)),a=oo($t(i,e,n)),l=oo($t(t,n,i)),c=oo($t(t,n,e));return!!(r!==a&&l!==c||r===0&&ao(i,t,e)||a===0&&ao(i,n,e)||l===0&&ao(t,i,n)||c===0&&ao(t,e,n))}function ao(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oo(i){return i>0?1:i<0?-1:0}function Ex(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Tx(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _f(i,e){let t=Zc(i.i,i.x,i.y),n=Zc(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function xd(i,e,t,n){let r=Zc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ax(i,e,t,n){let r=0;for(let a=e,l=t-n;a<t;a+=n)r+=(i[l]-i[a])*(i[a+1]+i[l+1]),l=a;return r}var jc=class{static triangulate(e,t,n=2){return ux(e,t,n)}},Br=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];yd(e),Sd(n,e);let l=e.length;t.forEach(yd);for(let u=0;u<t.length;u++)r.push(l),l+=t[u].length,Sd(n,t[u]);let c=jc.triangulate(n,r);for(let u=0;u<c.length;u+=3)a.push(c.slice(u,u+3));return a}};function yd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dr=class i extends Hn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,l=t/2,c=Math.floor(n),u=Math.floor(r),d=c+1,p=u+1,y=e/c,m=t/u,_=[],g=[],w=[],S=[];for(let x=0;x<p;x++){let T=x*m-l;for(let D=0;D<d;D++){let C=D*y-a;g.push(C,-T,0),w.push(0,0,1),S.push(D/c),S.push(1-x/u)}}for(let x=0;x<u;x++)for(let T=0;T<c;T++){let D=T+d*x,C=T+d*(x+1),U=T+1+d*(x+1),F=T+1+d*x;_.push(D,C,F),_.push(C,U,F)}this.setIndex(_),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(w,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Js=class i extends Hn{constructor(e=new Jr([new We(0,.5),new We(-.5,-.5),new We(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],l=[],c=0,u=0;if(Array.isArray(e)===!1)d(e);else for(let p=0;p<e.length;p++)d(e[p]),this.addGroup(c,u,p),c+=u,u=0;this.setIndex(n),this.setAttribute("position",new hn(r,3)),this.setAttribute("normal",new hn(a,3)),this.setAttribute("uv",new hn(l,2));function d(p){let y=r.length/3,m=p.extractPoints(t),_=m.shape,g=m.holes;Br.isClockWise(_)===!1&&(_=_.reverse());for(let S=0,x=g.length;S<x;S++){let T=g[S];Br.isClockWise(T)===!0&&(g[S]=T.reverse())}let w=Br.triangulateShape(_,g);for(let S=0,x=g.length;S<x;S++){let T=g[S];_=_.concat(T)}for(let S=0,x=_.length;S<x;S++){let T=_[S];r.push(T.x,T.y,0),a.push(0,0,1),l.push(T.x,T.y)}for(let S=0,x=w.length;S<x;S++){let T=w[S],D=T[0]+y,C=T[1]+y,U=T[2]+y;n.push(D,C,U),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Rx(t,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}return new i(n,e.curveSegments)}};function Rx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Md(r))r.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Md(r[0])){let a=[];for(let l=0,c=r.length;l<c;l++)a[l]=r[l].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let r in n)e[r]=n[r]}return e}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var vf={clone:vr,merge:xn},Px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Px,this.fragmentShader=Ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Cx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(r.value);break;case"v2":this.uniforms[n].value=new We().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oo=class extends gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jr=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bo=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];e:{t:{let l;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=r,r=t[++n],e<r)break t}l=t.length;break n}if(!(e>=a)){let c=t[1];e<c&&(n=2,a=c);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=a,a=t[--n-1],e>=a)break t}l=n,n=0;break n}break e}for(;n<l;){let c=n+l>>>1;e<t[c]?l=c:n=c+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let l=0;l!==r;++l)t[l]=n[a+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends Vi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,l=e+1,c=r[a],u=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case qc:a=e,c=2*t-n;break;case Yc:a=r.length-2,c=t+r[a]-r[a+1];break;default:a=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case qc:l=e,u=2*n-t;break;case Yc:l=1,u=n+r[1]-r[0];break;default:l=e-1,u=t}let d=(n-t)*.5,p=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(u-n),this._offsetPrev=a*p,this._offsetNext=l*p}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this._offsetPrev,y=this._offsetNext,m=this._weightPrev,_=this._weightNext,g=(n-t)/(r-t),w=g*g,S=w*g,x=-m*S+2*m*w-m*g,T=(1+m)*S+(-1.5-2*m)*w+(-.5+m)*g+1,D=(-1-_)*S+(1.5+_)*w+.5*g,C=_*S-_*w;for(let U=0;U!==c;++U)a[U]=x*l[p+U]+T*l[d+U]+D*l[u+U]+C*l[y+U];return a}},Go=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=(n-t)/(r-t),y=1-p;for(let m=0;m!==c;++m)a[m]=l[d+m]*y+l[u+m]*p;return a}},Vo=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Vi{interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this.inTangents,y=this.outTangents;if(!p||!y){let g=(n-t)/(r-t),w=1-g;for(let S=0;S!==c;++S)a[S]=l[d+S]*w+l[u+S]*g;return a}let m=c*2,_=e-1;for(let g=0;g!==c;++g){let w=l[d+g],S=l[u+g],x=_*m+g*2,T=y[x],D=y[x+1],C=e*m+g*2,U=p[C],F=p[C+1],M=Dx(n,t,T,U,r);a[g]=xf(M,w,D,F,S)}return a}};function xf(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function Lx(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function Dx(i,e,t,n,r){let a=(i-e)/(r-e);for(let l=0;l<8;l++){let c=xf(a,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let u=Lx(a,e,t,n,r);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-c/u))}return a}var Nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),lo(e.settings)&&(n.settings={inTangents:Fr(e.settings.inTangents,Array),outTangents:Fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lo(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lo(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,l=r-1;for(;a!==r&&n[a]<e;)++a;for(;l!==-1&&n[l]>t;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let c=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let c=0;c!==a;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){lt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(l!==null&&l>u){lt("KeyframeTrack: Out of order keys.",this,c,u,l),e=!1;break}l=u}if(r!==void 0&&Nv(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){lt("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fo,a=e.length-1,l=1;for(let c=1;c<a;++c){let u=!1,d=e[c],p=e[c+1];if(d!==p&&(c!==1||d!==e[0]))if(r)u=!0;else{let y=c*n,m=y-n,_=y+n;for(let g=0;g!==n;++g){let w=t[y+g];if(w!==t[m+g]||w!==t[_+g]){u=!0;break}}}if(u){if(c!==l){e[l]=e[c];let y=c*n,m=l*n;for(let _=0;_!==n;++_)t[m+_]=t[y+_]}++l}}if(a>0){e[l]=e[a];for(let c=a*n,u=l*n,d=0;d!==n;++d)t[u+d]=t[c+d];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,lo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=bo;var Hi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Es;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName="color";var Xo=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName="number";var $o=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t),d=e*c;for(let p=d+c;d!==p;d+=4)mi.slerpFlat(a,0,l,d-c,l,d,u);return a}},Zs=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Es;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(e,t,n){let r=this,a=!1,l=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,a===!1&&r.onStart!==void 0&&r.onStart(p,l,c),a=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,c),l===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,y){return d.push(p,y),this},this.removeHandler=function(p){let y=d.indexOf(p);return y!==-1&&d.splice(y,2),this},this.getHandler=function(p){for(let y=0,m=d.length;y<m;y+=2){let _=d[y],g=d[y+1];if(_.global&&(_.lastIndex=0),_.test(p))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new Yo,Jo=class{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ks=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wc=new Xt,Ed=new Q,Td=new Q,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,l=r?r.z/a.x:1,c=r?r.w/a.y:1,u=r?r.x/a.x:0,d=r?r.y/a.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},co=new Q,ho=new mi,ci=new Q,Qs=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,ho,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(co,ho,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,ci.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Bi=new Q,Ad=new We,Rd=new We,bn=class extends Qs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Ad,Rd),t.subVectors(Rd,Ad)}setViewOffset(e,t,n,r,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;a+=l.offsetX*r/u,t-=l.offsetY*n/d,r*=l.width/u,n*=l.height/d}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ea=class extends Qs{constructor(e=-1,t=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,l=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,c-=p*this.view.offsetY,u=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends Zo{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Nr=-90,Ur=1,Qr=class extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(Nr,Ur,e,t);r.layers=this.layers,this.add(r);let a=new bn(Nr,Ur,e,t);a.layers=this.layers,this.add(a);let l=new bn(Nr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new bn(Nr,Ur,e,t);c.layers=this.layers,this.add(c);let u=new bn(Nr,Ur,e,t);u.layers=this.layers,this.add(u);let d=new bn(Nr,Ur,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,l,c,u]=t;for(let d of t)this.remove(d);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,l,c,u,d,p]=this.children,y=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(y,m,_),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jo=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",Fx=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Nx="[^"+Lh.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Ox=/(WCOD+)?/.source.replace("WCOD",Nx),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),zx=new RegExp("^"+Ux+Ox+Bx+kx+"$"),Gx=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],Qc=class{constructor(e,t,n){let r=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=zx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Gx.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(n)||uo.includes(t.objectIndex)||uo.includes(r)||uo.includes(a)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===d){d=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let l=e[r];if(l===void 0){let d=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(l[a]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Qc;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kw=new Float32Array(1);var eh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};function Fh(i,e,t,n){let r=Vx(n);switch(t){case Sh:return i*e;case bh:return i*e/r.components*r.byteLength;case nl:return i*e/r.components*r.byteLength;case qi:return i*e*2/r.components*r.byteLength;case il:return i*e*2/r.components*r.byteLength;case Mh:return i*e*3/r.components*r.byteLength;case ei:return i*e*4/r.components*r.byteLength;case rl:return i*e*4/r.components*r.byteLength;case ia:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case hl:case dl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case oa:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vx(i){switch(i){case Rn:case _h:return{byteLength:1,components:1};case ns:case vh:case Qn:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case Kn:case Qo:case Wn:return{byteLength:4,components:1};case xh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let i=null,e=!1,t=null,n=null;function r(a,l){n=i.requestAnimationFrame(r),t(a,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Wx(i){let e=new WeakMap;function t(u,d){let p=u.array,y=u.usage,m=p.byteLength,_=i.createBuffer();i.bindBuffer(d,_),i.bufferData(d,p,y),u.onUploadCallback();let g;if(p instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)g=i.HALF_FLOAT;else if(p instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)g=i.SHORT;else if(p instanceof Uint32Array)g=i.UNSIGNED_INT;else if(p instanceof Int32Array)g=i.INT;else if(p instanceof Int8Array)g=i.BYTE;else if(p instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:g,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:m}}function n(u,d,p){let y=d.array,m=d.updateRanges;if(i.bindBuffer(p,u),m.length===0)i.bufferSubData(p,0,y);else{m.sort(r);let _=0;for(let g=1;g<m.length;g++){let w=m[_],S=m[g];S.start<=w.start+w.count+1?w.count=Math.max(w.count,S.start+S.count-w.start):(++_,m[_]=S)}m.length=_+1;for(let g=0,w=m.length;g<w;g++){let S=m[g];i.bufferSubData(p,S.start*y.BYTES_PER_ELEMENT,y,S.start,S.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let y=e.get(u);(!y||y.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=e.get(u);if(p===void 0)e.set(u,t(u,d));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,d),p.version=u.version}}return{get:a,remove:l,update:c}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ry=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,py=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,my=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,My=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,by=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ny=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Uy=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,By=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$y=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,oS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_S=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,yS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ES=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,AS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,RS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,CS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,PS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,LS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,FS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,US=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,BS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,HS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,KS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,QS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_M=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:Xx,alphahash_pars_fragment:$x,alphamap_fragment:qx,alphamap_pars_fragment:Yx,alphatest_fragment:Jx,alphatest_pars_fragment:Zx,aomap_fragment:jx,aomap_pars_fragment:Kx,batching_pars_vertex:Qx,batching_vertex:ey,begin_vertex:ty,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:ry,bumpmap_pars_fragment:sy,clipping_planes_fragment:ay,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:hy,color_pars_fragment:uy,color_pars_vertex:dy,color_vertex:fy,common:py,defaultnormal_vertex:my,displacementmap_pars_vertex:gy,displacementmap_vertex:_y,emissivemap_fragment:vy,emissivemap_pars_fragment:xy,colorspace_fragment:yy,colorspace_pars_fragment:Sy,envmap_fragment:My,envmap_common_pars_fragment:by,envmap_pars_fragment:wy,envmap_pars_vertex:Ey,envmap_physical_pars_fragment:Uy,envmap_vertex:Ty,fog_vertex:Ay,fog_pars_vertex:Ry,fog_fragment:Cy,fog_pars_fragment:Py,gradientmap_pars_fragment:Iy,lightmap_pars_fragment:Ly,lights_lambert_fragment:Dy,lights_lambert_pars_fragment:Fy,lights_pars_begin:Ny,lights_toon_fragment:Oy,lights_toon_pars_fragment:By,lights_phong_fragment:ky,lights_phong_pars_fragment:zy,lights_physical_fragment:Gy,lights_physical_pars_fragment:Vy,lights_fragment_begin:Hy,lights_fragment_maps:Wy,lights_fragment_end:Xy,lightprobes_pars_fragment:$y,logdepthbuf_fragment:qy,logdepthbuf_pars_fragment:Yy,logdepthbuf_pars_vertex:Jy,logdepthbuf_vertex:Zy,map_fragment:jy,map_pars_fragment:Ky,map_particle_fragment:Qy,map_particle_pars_fragment:eS,metalnessmap_fragment:tS,metalnessmap_pars_fragment:nS,morphinstance_vertex:iS,morphcolor_vertex:rS,morphnormal_vertex:sS,morphtarget_pars_vertex:aS,morphtarget_vertex:oS,normal_fragment_begin:lS,normal_fragment_maps:cS,normal_pars_fragment:hS,normal_pars_vertex:uS,normal_vertex:dS,normalmap_pars_fragment:fS,clearcoat_normal_fragment_begin:pS,clearcoat_normal_fragment_maps:mS,clearcoat_pars_fragment:gS,iridescence_pars_fragment:_S,opaque_fragment:vS,packing:xS,premultiplied_alpha_fragment:yS,project_vertex:SS,dithering_fragment:MS,dithering_pars_fragment:bS,roughnessmap_fragment:wS,roughnessmap_pars_fragment:ES,shadowmap_pars_fragment:TS,shadowmap_pars_vertex:AS,shadowmap_vertex:RS,shadowmask_pars_fragment:CS,skinbase_vertex:PS,skinning_pars_vertex:IS,skinning_vertex:LS,skinnormal_vertex:DS,specularmap_fragment:FS,specularmap_pars_fragment:NS,tonemapping_fragment:US,tonemapping_pars_fragment:OS,transmission_fragment:BS,transmission_pars_fragment:kS,uv_pars_fragment:zS,uv_pars_vertex:GS,uv_vertex:VS,worldpos_vertex:HS,background_vert:WS,background_frag:XS,backgroundCube_vert:$S,backgroundCube_frag:qS,cube_vert:YS,cube_frag:JS,depth_vert:ZS,depth_frag:jS,distance_vert:KS,distance_frag:QS,equirect_vert:eM,equirect_frag:tM,linedashed_vert:nM,linedashed_frag:iM,meshbasic_vert:rM,meshbasic_frag:sM,meshlambert_vert:aM,meshlambert_frag:oM,meshmatcap_vert:lM,meshmatcap_frag:cM,meshnormal_vert:hM,meshnormal_frag:uM,meshphong_vert:dM,meshphong_frag:fM,meshphysical_vert:pM,meshphysical_frag:mM,meshtoon_vert:gM,meshtoon_frag:_M,points_vert:vM,points_frag:xM,shadow_vert:yM,shadow_frag:SM,sprite_vert:MM,sprite_frag:bM},ua=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new $r(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:pr});a.uniforms.tEquirect.value=t;let l=new vn(r,a),c=t.minFilter;return t.minFilter===gr&&(t.minFilter=wn),new Qr(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(a)}},kl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new vn(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ii||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,e,t){return new ua(i,{minFilter:gr,generateMipmaps:e,type:Qn,colorSpace:Ts,depthBuffer:t})}function ss(i,e,t){return new gi({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Tn,blending:pr,depthTest:!1,depthWrite:!1})}function Sf(i){return ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mf(i){return ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wM=256,bf=256,EM=512,Oh=class{constructor(e){this._cubeMapGenerator=new kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Ul(6/a),16),wM),c=Math.min(2*l,bf),u=2/c,d=2/l,p=Math.max(Math.sqrt(Math.max(a*a-d*d/3-u*u/6,0)),.25*d);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=zl(l,!1,!1),n.texture.minFilter=wn);let y=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=TM());let m=this._blurMaterial.uniforms;return m.envMap.value=y.texture,m.falloff.value=-.5/(p*p),m.level.value=Math.log2(y.width/c),m.sourceSize.value=c,m.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ii||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Ul(r),bf),EM);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function TM(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Si={basic:{uniforms:xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:xn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:xn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new gt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:xn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:xn([ke.points,ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:xn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:xn([ke.common,ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:xn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:xn([ke.sprite,ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:xn([ke.common,ke.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:xn([ke.lights,ke.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Si.physical={uniforms:xn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Ol={r:0,b:0,g:0},AM=new Xt,Hf=new ut;Hf.set(-1,0,0,0,1,0,0,0,1);function RM(i,e,t,n,r,a){let l=new gt(0),c=r===!0?0:1,u,d,p=null,y=0,m=null,_=new WeakMap,g=null;function w(U){let F=U.isScene===!0?U.background:null;if(F&&F.isTexture){let M=F.mapping;(M===Ii||M===$i||M===ta||M===na)&&U.backgroundBlurriness>0&&F.isPMREMTexture===!1?F=S(U):F=e.get(F)}return F}function S(U){let F=U.background,M=_.get(U);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},_.set(U,M));let L=U.backgroundBlurriness;if(M.texture!==F||M.version!==F.pmremVersion||M.blurriness!==L){let V=F.image;if(!(V&&(F.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;g===null&&(g=new Oh(i)),M.renderTarget=g.fromTexture(F,L,M.renderTarget),M.texture!==F&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),F.addEventListener("dispose",M.onTextureDispose),M.texture=F),M.version=F.pmremVersion,M.blurriness=L}return M.renderTarget.texture}function x(U){let F=!1,M=w(U);M===null?D(l,c):M&&M.isColor&&(D(M,1),F=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||F)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(U,F){let M=w(F);M&&M.isCubeTexture?(d===void 0&&(d=new vn(new $r(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:vr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,V,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(AM.makeRotationFromEuler(F.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Hf),d.material.toneMapped=bt.getTransfer(M.colorSpace)!==Dt,(p!==M||y!==M.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,p=M,y=M.version,m=i.toneMapping),d.layers.enableAll(),U.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new vn(new dr(2,2),new gi({name:"BackgroundMaterial",uniforms:vr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,u.material.toneMapped=bt.getTransfer(M.colorSpace)!==Dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||y!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,p=M,y=M.version,m=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null))}function D(U,F){U.getRGB(Ol,Ih(i)),t.buffers.color.setClear(Ol.r,Ol.g,Ol.b,F,a)}function C(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return l},setClearColor:function(U,F=1){l.set(U),c=F,D(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,D(l,c)},render:x,addToRenderList:T,dispose:C}}function CM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),a=r,l=!1;function c(Z,ee,H,j,ie){let G=!1,te=y(Z,j,H,ee);a!==te&&(a=te,d(a.object)),G=_(Z,j,H,ie),G&&g(Z,j,H,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(G||l)&&(l=!1,C(Z,ee,H,j),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function u(){return i.createVertexArray()}function d(Z){return i.bindVertexArray(Z)}function p(Z){return i.deleteVertexArray(Z)}function y(Z,ee,H,j){let ie=j.wireframe===!0,G=n[ee.id];G===void 0&&(G={},n[ee.id]=G);let te=Z.isInstancedMesh===!0?Z.id:0,X=G[te];X===void 0&&(X={},G[te]=X);let q=X[H.id];q===void 0&&(q={},X[H.id]=q);let B=q[ie];return B===void 0&&(B=m(u()),q[ie]=B),B}function m(Z){let ee=[],H=[],j=[];for(let ie=0;ie<t;ie++)ee[ie]=0,H[ie]=0,j[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:H,attributeDivisors:j,object:Z,attributes:{},index:null}}function _(Z,ee,H,j){let ie=a.attributes,G=ee.attributes,te=0,X=H.getAttributes();for(let q in X)if(X[q].location>=0){let xe=ie[q],Pe=G[q];if(Pe===void 0&&(q==="instanceMatrix"&&Z.instanceMatrix&&(Pe=Z.instanceMatrix),q==="instanceColor"&&Z.instanceColor&&(Pe=Z.instanceColor)),xe===void 0||xe.attribute!==Pe||Pe&&xe.data!==Pe.data)return!0;te++}return a.attributesNum!==te||a.index!==j}function g(Z,ee,H,j){let ie={},G=ee.attributes,te=0,X=H.getAttributes();for(let q in X)if(X[q].location>=0){let xe=G[q];xe===void 0&&(q==="instanceMatrix"&&Z.instanceMatrix&&(xe=Z.instanceMatrix),q==="instanceColor"&&Z.instanceColor&&(xe=Z.instanceColor));let Pe={};Pe.attribute=xe,xe&&xe.data&&(Pe.data=xe.data),ie[q]=Pe,te++}a.attributes=ie,a.attributesNum=te,a.index=j}function w(){let Z=a.newAttributes;for(let ee=0,H=Z.length;ee<H;ee++)Z[ee]=0}function S(Z){x(Z,0)}function x(Z,ee){let H=a.newAttributes,j=a.enabledAttributes,ie=a.attributeDivisors;H[Z]=1,j[Z]===0&&(i.enableVertexAttribArray(Z),j[Z]=1),ie[Z]!==ee&&(i.vertexAttribDivisor(Z,ee),ie[Z]=ee)}function T(){let Z=a.newAttributes,ee=a.enabledAttributes;for(let H=0,j=ee.length;H<j;H++)ee[H]!==Z[H]&&(i.disableVertexAttribArray(H),ee[H]=0)}function D(Z,ee,H,j,ie,G,te){te===!0?i.vertexAttribIPointer(Z,ee,H,ie,G):i.vertexAttribPointer(Z,ee,H,j,ie,G)}function C(Z,ee,H,j){w();let ie=j.attributes,G=H.getAttributes(),te=ee.defaultAttributeValues;for(let X in G){let q=G[X];if(q.location>=0){let B=ie[X];if(B===void 0&&(X==="instanceMatrix"&&Z.instanceMatrix&&(B=Z.instanceMatrix),X==="instanceColor"&&Z.instanceColor&&(B=Z.instanceColor)),B!==void 0){let xe=B.normalized,Pe=B.itemSize,ot=e.get(B);if(ot===void 0)continue;let se=ot.buffer,Me=ot.type,be=ot.bytesPerElement,$e=Me===i.INT||Me===i.UNSIGNED_INT||B.gpuType===Qo;if(B.isInterleavedBufferAttribute){let De=B.data,rt=De.isInterleavedBuffer===!0?De.stride:De.itemSize,kt=B.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let et=0;et<q.locationSize;et++)x(q.location+et,De.meshPerAttribute);Z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let et=0;et<q.locationSize;et++)S(q.location+et);i.bindBuffer(i.ARRAY_BUFFER,se);for(let et=0;et<q.locationSize;et++)D(q.location+et,Pe/q.locationSize,Me,xe,rt*be,(kt+Pe/q.locationSize*et)*be,$e)}else{if(B.isInstancedBufferAttribute){for(let De=0;De<q.locationSize;De++)x(q.location+De,B.meshPerAttribute);Z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let De=0;De<q.locationSize;De++)S(q.location+De);i.bindBuffer(i.ARRAY_BUFFER,se);for(let De=0;De<q.locationSize;De++)D(q.location+De,Pe/q.locationSize,Me,xe,Pe*be,Pe/q.locationSize*De*be,$e)}}else if(te!==void 0){let xe=te[X];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(q.location,xe);break;case 3:i.vertexAttrib3fv(q.location,xe);break;case 4:i.vertexAttrib4fv(q.location,xe);break;default:i.vertexAttrib1fv(q.location,xe)}}}}T()}function U(){V();for(let Z in n){let ee=n[Z];for(let H in ee){let j=ee[H];for(let ie in j){let G=j[ie];for(let te in G)p(G[te].object),delete G[te];delete j[ie]}}delete n[Z]}}function F(Z){if(n[Z.id]===void 0)return;let ee=n[Z.id];for(let H in ee){let j=ee[H];for(let ie in j){let G=j[ie];for(let te in G)p(G[te].object),delete G[te];delete j[ie]}}delete n[Z.id]}function M(Z){for(let ee in n){let H=n[ee];for(let j in H){let ie=H[j];if(ie[Z.id]===void 0)continue;let G=ie[Z.id];for(let te in G)p(G[te].object),delete G[te];delete ie[Z.id]}}}function L(Z){for(let ee in n){let H=n[ee],j=Z.isInstancedMesh===!0?Z.id:0,ie=H[j];if(ie!==void 0){for(let G in ie){let te=ie[G];for(let X in te)p(te[X].object),delete te[X];delete ie[G]}delete H[j],Object.keys(H).length===0&&delete n[ee]}}}function V(){k(),l=!0,a!==r&&(a=r,d(a.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:V,resetDefaultState:k,dispose:U,releaseStatesOfGeometry:F,releaseStatesOfObject:L,releaseStatesOfProgram:M,initAttributes:w,enableAttribute:S,disableUnusedAttributes:T}}function PM(i,e,t){let n;function r(u){n=u}function a(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawArraysInstanced(n,u,d,p),t.update(d,n,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_];t.update(m,n,1)}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function IM(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(M){return!(M!==ei&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(M){let L=M===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Rn&&M!==Wn&&!L&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",p=u(d);p!==d&&(ct("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),F=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:y,maxTextures:_,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:T,maxVaryings:D,maxFragmentUniforms:C,maxSamples:U,samples:F}}function LM(i){let e=this,t=null,n=0,r=!1,a=!1,l=new jn,c=new ut,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(y,m){let _=y.length!==0||m||n!==0||r;return r=m,n=y.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(y,m){t=p(y,m,0)},this.setState=function(y,m,_){let g=y.clippingPlanes,w=y.clipIntersection,S=y.clipShadows,x=i.get(y);if(!r||g===null||g.length===0||a&&!S)a?p(null):d();else{let T=a?0:n,D=T*4,C=x.clippingState||null;u.value=C,C=p(g,m,D,_);for(let U=0;U!==D;++U)C[U]=t[U];x.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=T}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(y,m,_,g){let w=y!==null?y.length:0,S=null;if(w!==0){if(S=u.value,g!==!0||S===null){let x=_+w*4,T=m.matrixWorldInverse;c.getNormalMatrix(T),(S===null||S.length<x)&&(S=new Float32Array(x));for(let D=0,C=_;D!==w;++D,C+=4)l.copy(y[D]).applyMatrix4(T,c),l.normal.toArray(S,C),S[C+3]=l.constant}u.value=S,u.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}var wf=256,DM=3,FM=20,Wf=256,Xf=16,NM=3,UM=new Q,OM=new gt,Gl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:l=256,position:c=UM}=a,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let y=u.autoClear,m=u.autoClearColor,_=u.autoClearDepth,g=u.autoClearStencil,w=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,w===null&&(e.background=u.getClearColor(OM));let S=new Qr(n,r,p);return S.position.copy(c),S.update(u,e),u.autoClear=y,u.autoClearColor=m,u.autoClearDepth=_,u.autoClearStencil=g,e.background=w,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wf,Ul(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===$i?this._setSize(e.image.length===0?wf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zl(e,!1,!1),n=Math.log2(e)-DM;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=BM(),this._integrationMaterial=kM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Xf);for(let l=0;l<=n;l++){let c=i.lodToRoughness(l,n);if(l>n-NM)a.roughness.value=c,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{let u=c>0?Math.log2(t)+.5*Math.log2(6/(Wf*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zM());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}};function BM(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kM(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zM(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function GM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(m,_=!1){return m==null?null:_?l(m):a(m)}function a(m){if(m&&m.isTexture){let _=m.mapping;if(_===ta||_===na)if(e.has(m)){let g=e.get(m).texture;return c(g,m.mapping)}else{let g=m.image;if(g&&g.height>0){let w=new ua(g.height);return w.fromEquirectangularTexture(i,m),e.set(m,w),m.addEventListener("dispose",d),c(w.texture,m.mapping)}else return null}}return m}function l(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,g=_===ta||_===na,w=_===Ii||_===$i;if(g||w){let S=t.get(m),x=S!==void 0?S.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new Gl(i)),S=g?n.fromEquirectangular(m,S):n.fromCubemap(m,S),S.texture.pmremVersion=m.pmremVersion,t.set(m,S),S.texture;if(S!==void 0)return S.texture;{let T=m.image;return g&&T&&T.height>0||w&&T&&u(T)?(n===null&&(n=new Gl(i)),S=g?n.fromEquirectangular(m):n.fromCubemap(m),S.texture.pmremVersion=m.pmremVersion,t.set(m,S),m.addEventListener("dispose",p),S.texture):null}}}return m}function c(m,_){return _===ta?m.mapping=Ii:_===na&&(m.mapping=$i),m}function u(m){let _=0,g=6;for(let w=0;w<g;w++)m[w]!==void 0&&_++;return _===g}function d(m){let _=m.target;_.removeEventListener("dispose",d);let g=e.get(_);g!==void 0&&(e.delete(_),g.dispose())}function p(m){let _=m.target;_.removeEventListener("dispose",p);let g=t.get(_);g!==void 0&&(t.delete(_),g.dispose())}function y(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:y}}function VM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ui("WebGLRenderer: "+n+" extension not supported."),r}}}function HM(i,e,t,n){let r={},a=new WeakMap,l=new FinalizationRegistry(g=>delete r[g]);function c(g){u(g.target)}function u(g){g.index!==null&&e.remove(g.index);for(let S in g.attributes)e.remove(g.attributes[S]);g.removeEventListener("dispose",c),delete r[g.id],l.unregister(g);let w=a.get(g);w&&(e.remove(w),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function d(g,w){return r[w.id]!==void 0||(w.addEventListener("dispose",c),r[w.id]=new WeakRef(w),l.register(w,w.id,w),t.memory.geometries++),w}function p(g){let w=g.attributes;for(let S in w)e.update(w[S],i.ARRAY_BUFFER)}function y(g){let w=g.index,S=g.attributes.position,x=0;if(S===void 0)return;let T=w!==null?w.count:S.count-1,D=S.count>=65535?Ns:Fs,C=new D(Math.ceil(T/3)*6,1),U=C.array;if(w!==null){let M=w.array;x=w.version;for(let L=0,V=0;L<T;L+=3){let k=M[L+0],Z=M[L+1],ee=M[L+2];U[V++]=k,U[V++]=Z,U[V++]=Z,U[V++]=ee,U[V++]=ee,U[V++]=k}}else{x=S.version;for(let M=0,L=0;M<T;M+=3){let V=M+0,k=M+1,Z=M+2;U[L++]=V,U[L++]=k,U[L++]=k,U[L++]=Z,U[L++]=Z,U[L++]=V}}C.version=x;let F=a.get(g);F&&e.remove(F),a.set(g,C)}function m(g){let w=a.get(g);if(w){let S=g.index;S!==null&&w.version<S.version&&y(g)}else y(g);return a.get(g)}function _(){for(let g in r){let w=r[g].deref();w!==void 0&&u(w)}}return{get:d,update:p,getWireframeAttribute:m,dispose:_}}function WM(i,e,t){let n;function r(y){n=y}let a,l;function c(y){a=y.type,l=y.bytesPerElement}function u(y,m){i.drawElements(n,m,a,y*l),t.update(m,n,1)}function d(y,m,_){_!==0&&(i.drawElementsInstanced(n,m,a,y*l,_),t.update(m,n,_))}function p(y,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,y,0,_);let w=0;for(let S=0;S<_;S++)w+=m[S];t.update(w,n,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function XM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,c){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=c*(a/3);break;case i.LINES:t.lines+=c*(a/2);break;case i.LINE_STRIP:t.lines+=c*(a-1);break;case i.LINE_LOOP:t.lines+=c*a;break;case i.POINTS:t.points+=c*a;break;default:lt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $M(i,e,t){let n=new WeakMap,r=new Vt;function a(l,c,u){let d=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,y=p!==void 0?p.length:0,m=n.get(c);if(m===void 0||m.count!==y){let V=function(){M.dispose(),n.delete(c),c.removeEventListener("dispose",V)};m!==void 0&&m.texture.dispose();let _=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,S=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],T=c.morphAttributes.color||[],D=0;_===!0&&(D=1),g===!0&&(D=2),w===!0&&(D=3);let C=c.attributes.position.count*D,U=1;C>e.maxTextureSize&&(U=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let F=new Float32Array(C*U*4*y),M=new Cs(F,C,U,y);M.type=Wn,M.needsUpdate=!0;let L=D*4;for(let k=0;k<y;k++){let Z=S[k],ee=x[k],H=T[k],j=C*U*4*k;for(let ie=0;ie<Z.count;ie++){let G=ie*L;_===!0&&(r.fromBufferAttribute(Z,ie),F[j+G+0]=r.x,F[j+G+1]=r.y,F[j+G+2]=r.z,F[j+G+3]=0),g===!0&&(r.fromBufferAttribute(ee,ie),F[j+G+4]=r.x,F[j+G+5]=r.y,F[j+G+6]=r.z,F[j+G+7]=0),w===!0&&(r.fromBufferAttribute(H,ie),F[j+G+8]=r.x,F[j+G+9]=r.y,F[j+G+10]=r.z,F[j+G+11]=H.itemSize===4?r.w:1)}}m={count:y,texture:M,size:new We(C,U)},n.set(c,m),c.addEventListener("dispose",V)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let _=0;for(let w=0;w<d.length;w++)_+=d[w];let g=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",g),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:a}}function qM(i,e,t,n,r){let a=new WeakMap;function l(d){let p=r.render.frame,y=d.geometry,m=e.get(d,y);if(a.get(m)!==p&&(e.update(m),a.set(m,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),a.get(d)!==p&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,p))),d.isSkinnedMesh){let _=d.skeleton;a.get(_)!==p&&(_.update(),a.set(_,p))}return m}function c(){a=new WeakMap}function u(d){let p=d.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}var YM={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function JM(i,e,t,n,r,a){let l=new Dn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,p=new Hn;p.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new hn([0,2,0,0,2,0],2));let y=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new vn(p,y),_=new ea(-1,1,1,-1,0,1),g=null,w=null,S=!1,x,T=null,D=[],C=!1,U=performance.now();this.setSize=function(F,M){l.setSize(F,M),c!==null&&c.setSize(F,M),u!==null&&u.setSize(F,M);for(let L=0;L<D.length;L++){let V=D[L];V.setSize&&V.setSize(F,M)}},this.setEffects=function(F){D=F,C=D.length>0&&D[0].isRenderPass===!0;let M=l.width,L=l.height;D.length>0&&c===null&&(c=new Dn(M,L,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),u=new Dn(M,L,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let V=r===!0&&D.some(k=>k.needsDepthTexture===!0);V!==(l.depthTexture!==null)&&(V===!0&&d===null&&(d=new Pi(M,L),a===!0&&(d.format=xi,d.type=_r)),l.dispose(),l.depthTexture=V?d:null,l.resolveDepthBuffer=V,l.storeMultisampledDepthBuffer=V);for(let k=0;k<D.length;k++){let Z=D[k];Z.setSize&&Z.setSize(M,L),V&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(d)}},this.begin=function(F,M){if(S||F.toneMapping===vi&&D.length===0)return!1;if(T=M,M!==null){let L=M.width,V=M.height;(l.width!==L||l.height!==V)&&this.setSize(L,V)}return C===!1&&F.setRenderTarget(l),x=F.toneMapping,F.toneMapping=vi,!0},this.hasRenderPass=function(){return C},this.end=function(F){F.toneMapping=x,S=!0;let M=performance.now(),L=(M-U)/1e3;U=M;let V=l,k=c;for(let Z=0;Z<D.length;Z++){let ee=D[Z];ee.enabled!==!1&&(ee.render(F,k,V,L),ee.needsSwap!==!1&&(V=k,k=k===c?u:c))}if(g!==F.outputColorSpace||w!==F.toneMapping){g=F.outputColorSpace,w=F.toneMapping,y.defines={},bt.getTransfer(g)===Dt&&(y.defines.SRGB_TRANSFER="");let Z=YM[w];Z&&(y.defines[Z]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=V.texture,F.setRenderTarget(T),F.render(m,_),T=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),p.dispose(),y.dispose()}}var $f=new En,qf=new Pi(1,1),Yf=new Bs(1),Jf=new Cs,Zf=new Ao,jf=new Us,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Ef[r];if(a===void 0&&(a=new Float32Array(r),Ef[r]=a),e!==0){n.toArray(a,0);for(let l=1,c=0;l!==e;++l)c+=t,i[l].toArray(a,c)}return a}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ZM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function QM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function eb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),an(t,n)}}function tb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),an(t,n)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),an(t,n)}}function ib(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function ob(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Wl(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function ub(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(qf):a=$f,t.setTexture2D(e||a,r)}function db(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Zf,r)}function fb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(Yf):a=jf,t.setTextureCube(e||a,r)}function pb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jf,r)}function mb(i){switch(i){case 5126:return ZM;case 35664:return jM;case 35665:return KM;case 35666:return QM;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return rb;case 35668:case 35672:return sb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(i,e){i.uniform1fv(this.addr,e)}function _b(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function vb(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function xb(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function yb(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sb(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mb(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bb(i,e){i.uniform1iv(this.addr,e)}function wb(i,e){i.uniform2iv(this.addr,e)}function Eb(i,e){i.uniform3iv(this.addr,e)}function Tb(i,e){i.uniform4iv(this.addr,e)}function Ab(i,e){i.uniform1uiv(this.addr,e)}function Rb(i,e){i.uniform2uiv(this.addr,e)}function Cb(i,e){i.uniform3uiv(this.addr,e)}function Pb(i,e){i.uniform4uiv(this.addr,e)}function Ib(i,e,t){let n=this.cache,r=e.length,a=Hl(t,r);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));let l;this.type===i.SAMPLER_2D_SHADOW?l=Wl(qf):l=$f;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||l,a[c])}function Lb(i,e,t){let n=this.cache,r=e.length,a=Hl(t,r);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||Zf,a[l])}function Db(i,e,t){let n=this.cache,r=e.length,a=Hl(t,r);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=Wl(Yf):l=jf;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||l,a[c])}function Fb(i,e,t){let n=this.cache,r=e.length,a=Hl(t,r);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||Jf,a[l])}function Nb(i){switch(i){case 5126:return gb;case 35664:return _b;case 35665:return vb;case 35666:return xb;case 35674:return yb;case 35675:return Sb;case 35676:return Mb;case 5124:case 35670:return bb;case 35667:case 35671:return wb;case 35668:case 35672:return Eb;case 35669:case 35673:return Tb;case 5125:return Ab;case 36294:return Rb;case 36295:return Cb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Fb}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mb(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nb(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,l=r.length;a!==l;++a){let c=r[a];c.setValue(e,t[c.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Pf(i,e){i.seq.push(e),i.map[e.id]=e}function Ub(i,e,t){let n=i.name,r=n.length;for(Nh.lastIndex=0;;){let a=Nh.exec(n),l=Nh.lastIndex,c=a[1],u=a[2]==="]",d=a[3];if(u&&(c=c|0),d===void 0||d==="["&&l+2===r){Pf(t,d===void 0?new Bh(c,i,e):new kh(c,i,e));break}else{let y=t.map[c];y===void 0&&(y=new zh(c),Pf(t,y)),t=y}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let c=e.getActiveUniform(t,l),u=e.getUniformLocation(t,c.name);Ub(c,u,this)}let r=[],a=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):a.push(l);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,l=t.length;a!==l;++a){let c=t[a],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let l=e[r];l.id in t&&n.push(l)}return n}};function If(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ob=37297,Bb=0;function kb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=r;l<a;l++){let c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}var Lf=new ut;function zb(i){bt._getMatrix(Lf,bt.workingColorSpace,i);let e=`mat3( ${Lf.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case As:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Df(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+kb(i.getShaderSource(e),c)}else return a}function Gb(i,e){let t=zb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vb={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[fh]:"AgX",[ph]:"Neutral",[dh]:"Custom"};function Hb(i,e){let t=Vb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new Q;function Wb(){bt.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function $b(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),l=a.name,c=1;a.type===i.FLOAT_MAT2&&(c=2),a.type===i.FLOAT_MAT3&&(c=3),a.type===i.FLOAT_MAT4&&(c=4),t[l]={type:a.type,location:i.getAttribLocation(e,l),locationSize:c}}return t}function ha(i){return i!==""}function Ff(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(Yb,Jb)}function Jb(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gh(t)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(Zb,jb)}function jb(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Of(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Kb={[fr]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function Qb(i){return Kb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ew={[$i]:"ENVMAP_MODE_REFRACTION"};function tw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ew[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nw={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function iw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nw[i.combine]||"ENVMAP_BLENDING_NONE"}function rw(i,e,t,n){let r=i.getContext(),a=t.defines,l=t.vertexShader,c=t.fragmentShader,u=Qb(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=tw(t),y=iw(t),m=Xb(t),_=$b(a),g=r.createProgram(),w,S,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),w.length>0&&(w+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),S.length>0&&(S+=`
`)):(w=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),S=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?xt.tonemapping_pars_fragment:"",t.toneMapping!==vi?Hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Gb("linearToOutputTexel",t.outputColorSpace),Wb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),l=Gh(l),l=Ff(l,t),l=Nf(l,t),c=Gh(c),c=Ff(c,t),c=Nf(c,t),l=Uf(l),c=Uf(c),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,S=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let T=x+w+l,D=x+S+c,C=If(r,r.VERTEX_SHADER,T),U=If(r,r.FRAGMENT_SHADER,D);r.attachShader(g,C),r.attachShader(g,U),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function F(k){if(i.debug.checkShaderErrors){let Z=r.getProgramInfoLog(g)||"",ee=r.getShaderInfoLog(C)||"",H=r.getShaderInfoLog(U)||"",j=Z.trim(),ie=ee.trim(),G=H.trim(),te=!0,X=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,C,U);else{let q=Df(r,C,"vertex"),B=Df(r,U,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+j+`
`+q+`
`+B)}else j!==""?ct("WebGLProgram: Program Info Log:",j):(ie===""||G==="")&&(X=!1);X&&(k.diagnostics={runnable:te,programLog:j,vertexShader:{log:ie,prefix:w},fragmentShader:{log:G,prefix:S}})}r.deleteShader(C),r.deleteShader(U),M=new rs(r,g),L=qb(r,g)}let M;this.getUniforms=function(){return M===void 0&&F(this),M};let L;this.getAttributes=function(){return L===void 0&&F(this),L};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(g,Ob)),V},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=U,this}var sw=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=sw++,this.code=e,this.usedTimes=0}};function aw(i){return i===qi||i===oa||i===la}function ow(i,e,t,n,r,a){let l=new Ps,c=new Vh,u=new Set,d=[],p=new Map,y=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return u.add(M),M===0?"uv":`uv${M}`}function g(M,L,V,k,Z,ee){let H=k.fog,j=Z.geometry,ie=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,te=e.get(M.envMap||ie,G),X=m[M.type],q=n.precision;M.precision!==null&&(q=n.getMaxPrecision(M.precision),q!==M.precision&&ct("WebGLProgram.getParameters:",M.precision,"not supported, using",q,"instead."));let B=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xe=B!==void 0?B.length:0,Pe=0;j.morphAttributes.position!==void 0&&(Pe=1),j.morphAttributes.normal!==void 0&&(Pe=2),j.morphAttributes.color!==void 0&&(Pe=3);let ot,se,Me,be;if(X){let Oe=Si[X];ot=Oe.vertexShader,se=Oe.fragmentShader}else{ot=M.vertexShader,se=M.fragmentShader;let Oe=c.getVertexShaderStage(M),ft=c.getFragmentShaderStage(M);c.update(M,Oe,ft),Me=Oe.id,be=ft.id}let $e=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),rt=Z.isInstancedMesh===!0,kt=Z.isBatchedMesh===!0,et=!!M.map,Et=!!M.matcap,qe=!!te,Ge=qe&&te.isPMREMTexture===!0,mt=!!M.aoMap,Qe=!!M.lightMap,Rt=!!M.bumpMap&&M.wireframe===!1,wt=!!M.normalMap,Qt=!!M.displacementMap,Fe=!!M.emissiveMap,je=!!M.metalnessMap,un=!!M.roughnessMap,on=M.anisotropy>0,$=M.clearcoat>0,yn=M.diffuseRoughness>0,Pt=M.dispersion>0,Ot=M.retroreflectivity>0,Ie=M.iridescence>0,Jt=M.sheen>0,st=M.transmission>0,tt=on&&!!M.anisotropyMap,N=$&&!!M.clearcoatMap,R=$&&!!M.clearcoatNormalMap,K=$&&!!M.clearcoatRoughnessMap,pe=yn&&!!M.diffuseRoughnessMap,ue=Ie&&!!M.iridescenceMap,me=Ie&&!!M.iridescenceThicknessMap,we=Jt&&!!M.sheenColorMap,oe=Jt&&!!M.sheenRoughnessMap,ce=!!M.specularMap,Ce=!!M.specularColorMap,Ve=!!M.specularIntensityMap,z=st&&!!M.transmissionMap,le=st&&!!M.thicknessMap,ge=!!M.gradientMap,Ae=!!M.alphaMap,Ne=M.alphaTest>0,Ue=!!M.alphaHash,nt=!!M.extensions,_e=vi;M.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(_e=i.toneMapping);let dt=Ge?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,Je={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:ot,fragmentShader:se,defines:M.defines,customVertexShaderID:Me,customFragmentShaderID:be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:q,batching:kt,batchingColor:kt&&Z._colorsTexture!==null,instancing:rt,instancingColor:rt&&Z.instanceColor!==null,instancingMorph:rt&&Z.morphTexture!==null,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:Et,envMap:qe,envMapMode:qe&&te.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?dt.length-1:null,envMapSize:Ge?dt[0].width:null,aoMap:mt,lightMap:Qe,bumpMap:Rt,normalMap:wt,displacementMap:Qt,emissiveMap:Fe,normalMapObjectSpace:wt&&M.normalMapType===ef,normalMapTangentSpace:wt&&M.normalMapType===Nl,packedNormalMap:wt&&M.normalMapType===Nl&&aw(M.normalMap.format),metalnessMap:je,roughnessMap:un,anisotropy:on,anisotropyMap:tt,clearcoat:$,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:yn,diffuseRoughnessMap:pe,dispersion:Pt,retroreflection:Ot,iridescence:Ie,iridescenceMap:ue,iridescenceThicknessMap:me,sheen:Jt,sheenColorMap:we,sheenRoughnessMap:oe,specularMap:ce,specularColorMap:Ce,specularIntensityMap:Ve,transmission:st,transmissionMap:z,thicknessMap:le,gradientMap:ge,opaque:M.transparent===!1&&M.blending===ts&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ne,alphaHash:Ue,combine:M.combine,mapUv:et&&_(M.map.channel),aoMapUv:mt&&_(M.aoMap.channel),lightMapUv:Qe&&_(M.lightMap.channel),bumpMapUv:Rt&&_(M.bumpMap.channel),normalMapUv:wt&&_(M.normalMap.channel),displacementMapUv:Qt&&_(M.displacementMap.channel),emissiveMapUv:Fe&&_(M.emissiveMap.channel),metalnessMapUv:je&&_(M.metalnessMap.channel),roughnessMapUv:un&&_(M.roughnessMap.channel),anisotropyMapUv:tt&&_(M.anisotropyMap.channel),clearcoatMapUv:N&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&_(M.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&_(M.sheenRoughnessMap.channel),specularMapUv:ce&&_(M.specularMap.channel),specularColorMapUv:Ce&&_(M.specularColorMap.channel),specularIntensityMapUv:Ve&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:le&&_(M.thicknessMap.channel),alphaMapUv:Ae&&_(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(wt||on),vertexNormals:!!j.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!j.attributes.uv&&(et||Ae),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||j.attributes.normal===void 0&&wt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:De,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Pe,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:ee.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&bt.getTransfer(M.map.colorSpace)===Dt,decodeVideoTextureEmissive:Fe&&M.emissiveMap.isVideoTexture===!0&&bt.getTransfer(M.emissiveMap.colorSpace)===Dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_i,flipSided:M.side===Tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:nt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&M.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Je.vertexUv1s=u.has(1),Je.vertexUv2s=u.has(2),Je.vertexUv3s=u.has(3),u.clear(),Je}function w(M){let L=[];if(M.shaderID?L.push(M.shaderID):(L.push(M.customVertexShaderID),L.push(M.customFragmentShaderID)),M.defines!==void 0)for(let V in M.defines)L.push(V),L.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(S(L,M),x(L,M)),L.push(M.customProgramCacheKey),L.join()}function S(M,L){M.push(L.precision),M.push(L.outputColorSpace),M.push(L.envMapMode),M.push(L.envMapPMREM),M.push(L.envMapMaxLod),M.push(L.envMapSize),M.push(L.mapUv),M.push(L.alphaMapUv),M.push(L.lightMapUv),M.push(L.aoMapUv),M.push(L.bumpMapUv),M.push(L.normalMapUv),M.push(L.displacementMapUv),M.push(L.emissiveMapUv),M.push(L.metalnessMapUv),M.push(L.roughnessMapUv),M.push(L.anisotropyMapUv),M.push(L.clearcoatMapUv),M.push(L.clearcoatNormalMapUv),M.push(L.clearcoatRoughnessMapUv),M.push(L.diffuseRoughnessMapUv),M.push(L.iridescenceMapUv),M.push(L.iridescenceThicknessMapUv),M.push(L.sheenColorMapUv),M.push(L.sheenRoughnessMapUv),M.push(L.specularMapUv),M.push(L.specularColorMapUv),M.push(L.specularIntensityMapUv),M.push(L.transmissionMapUv),M.push(L.thicknessMapUv),M.push(L.combine),M.push(L.fogExp2),M.push(L.sizeAttenuation),M.push(L.morphTargetsCount),M.push(L.numSunLights),M.push(L.numDirLights),M.push(L.numPointLights),M.push(L.numSpotLights),M.push(L.numSpotLightMaps),M.push(L.numHemiLights),M.push(L.numRectAreaLights),M.push(L.numSunLightShadows),M.push(L.numDirLightShadows),M.push(L.numPointLightShadows),M.push(L.numSpotLightShadows),M.push(L.numSpotLightShadowsWithMaps),M.push(L.numLightProbeGrids),M.push(L.shadowMapType),M.push(L.toneMapping),M.push(L.numClippingPlanes),M.push(L.numClipIntersection),M.push(L.depthPacking)}function x(M,L){l.disableAll(),L.instancing&&l.enable(0),L.instancingColor&&l.enable(1),L.instancingMorph&&l.enable(2),L.matcap&&l.enable(3),L.envMap&&l.enable(4),L.normalMapObjectSpace&&l.enable(5),L.normalMapTangentSpace&&l.enable(6),L.clearcoat&&l.enable(7),L.iridescence&&l.enable(8),L.alphaTest&&l.enable(9),L.vertexColors&&l.enable(10),L.vertexAlphas&&l.enable(11),L.vertexUv1s&&l.enable(12),L.vertexUv2s&&l.enable(13),L.vertexUv3s&&l.enable(14),L.vertexTangents&&l.enable(15),L.anisotropy&&l.enable(16),L.alphaHash&&l.enable(17),L.batching&&l.enable(18),L.dispersion&&l.enable(19),L.retroreflection&&l.enable(24),L.diffuseRoughness&&l.enable(25),L.batchingColor&&l.enable(20),L.gradientMap&&l.enable(21),L.packedNormalMap&&l.enable(22),L.vertexNormals&&l.enable(23),M.push(l.mask),l.disableAll(),L.fog&&l.enable(0),L.useFog&&l.enable(1),L.flatShading&&l.enable(2),L.logarithmicDepthBuffer&&l.enable(3),L.reversedDepthBuffer&&l.enable(4),L.skinning&&l.enable(5),L.morphTargets&&l.enable(6),L.morphNormals&&l.enable(7),L.morphColors&&l.enable(8),L.premultipliedAlpha&&l.enable(9),L.shadowMapEnabled&&l.enable(10),L.doubleSided&&l.enable(11),L.flipSided&&l.enable(12),L.useDepthPacking&&l.enable(13),L.dithering&&l.enable(14),L.transmission&&l.enable(15),L.sheen&&l.enable(16),L.opaque&&l.enable(17),L.pointsUvs&&l.enable(18),L.decodeVideoTexture&&l.enable(19),L.decodeVideoTextureEmissive&&l.enable(20),L.alphaToCoverage&&l.enable(21),L.numLightProbeGrids>0&&l.enable(22),L.hasPositionAttribute&&l.enable(23),M.push(l.mask)}function T(M){let L=m[M.type],V;if(L){let k=Si[L];V=vf.clone(k.uniforms)}else V=M.uniforms;return V}function D(M,L){let V=p.get(L);return V!==void 0?++V.usedTimes:(V=new rw(i,L,M,r),d.push(V),p.set(L,V)),V}function C(M){if(--M.usedTimes===0){let L=d.indexOf(M);d[L]=d[d.length-1],d.pop(),p.delete(M.cacheKey),M.destroy()}}function U(M){c.remove(M)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:T,acquireProgram:D,releaseProgram:C,releaseShaderCache:U,programs:d,dispose:F}}function lw(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let c=i.get(l);return c===void 0&&(c={},i.set(l,c)),c}function n(l){i.delete(l)}function r(l,c,u){i.get(l)[c]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function cw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kf(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function l(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function c(m,_,g,w,S,x){let T=i[e];return T===void 0?(T={id:m.id,object:m,geometry:_,material:g,materialVariant:l(m),groupOrder:w,renderOrder:m.renderOrder,z:S,group:x},i[e]=T):(T.id=m.id,T.object=m,T.geometry=_,T.material=g,T.materialVariant=l(m),T.groupOrder=w,T.renderOrder=m.renderOrder,T.z=S,T.group=x),e++,T}function u(m,_,g,w,S,x,T){T.reversedDepth===!0&&(S=-S);let D=c(m,_,g,w,S,x);g.transmission>0?n.push(D):g.transparent===!0?r.push(D):t.push(D)}function d(m,_,g,w,S,x){let T=c(m,_,g,w,S,x);g.transmission>0?n.unshift(T):g.transparent===!0?r.unshift(T):t.unshift(T)}function p(m,_){t.length>1&&t.sort(m||cw),n.length>1&&n.sort(_||Bf),r.length>1&&r.sort(_||Bf)}function y(){for(let m=e,_=i.length;m<_;m++){let g=i[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:u,unshift:d,finish:y,sort:p}}function hw(){let i=new WeakMap;function e(n,r){let a=i.get(n),l;return a===void 0?(l=new kf,i.set(n,[l])):r>=a.length?(l=new kf,a.push(l)):l=a[r],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function uw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new gt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function dw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fw=0;function pw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mw(i){let e=new uw,t=dw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Q,a=new Xt,l=new Xt;function c(d){let p=0,y=0,m=0,_=0,g=0,w=0,S=0,x=0,T=0,D=0,C=0,U=0,F=0,M=0,L=0,V=0;d.sort(pw);for(let Z=0,ee=d.length;Z<ee;Z++){let H=d[Z],j=H.color,ie=H.intensity,G=H.distance,te=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===qi?te=H.shadow.map.texture:te=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)p+=j.r*ie,y+=j.g*ie,m+=j.b*ie;else if(H.isSunLight){let X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let q=H.shadow,B=t.get(H);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=te;let xe=q.getViewportCount();for(let Pe=0;Pe<xe;Pe++)n.sunShadowMatrix[w+Pe]=q.getMatrix(Pe),n.sunShadowCascade[w+Pe]=q._cascadeData[Pe];w+=xe,g++}n.sun[_]=X,_++}else if(H.isDirectionalLight){let X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let q=H.shadow,B=t.get(H);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[S]=B,n.directionalShadowMap[S]=te,n.directionalShadowMatrix[S]=H.shadow.matrix,U++}n.directional[S]=X,S++}else if(H.isSpotLight){let X=e.get(H);X.position.setFromMatrixPosition(H.matrixWorld),X.color.copy(j).multiplyScalar(ie),X.distance=G,X.coneCos=Math.cos(H.angle),X.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),X.decay=H.decay,n.spot[T]=X;let q=H.shadow;if(H.map&&(n.spotLightMap[L]=H.map,L++,q.updateMatrices(H),H.castShadow&&V++),n.spotLightMatrix[T]=q.matrix,H.castShadow){let B=t.get(H);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[T]=B,n.spotShadowMap[T]=te,M++}T++}else if(H.isRectAreaLight){let X=e.get(H);X.color.copy(j).multiplyScalar(ie),X.halfWidth.set(H.width*.5,0,0),X.halfHeight.set(0,H.height*.5,0),n.rectArea[D]=X,D++}else if(H.isPointLight){let X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),X.distance=H.distance,X.decay=H.decay,H.castShadow){let q=H.shadow,B=t.get(H);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=te,n.pointShadowMatrix[x]=H.shadow.matrix,F++}n.point[x]=X,x++}else if(H.isHemisphereLight){let X=e.get(H);X.skyColor.copy(H.color).multiplyScalar(ie),X.groundColor.copy(H.groundColor).multiplyScalar(ie),n.hemi[C]=X,C++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=y,n.ambient[2]=m;let k=n.hash;(k.sunLength!==_||k.directionalLength!==S||k.pointLength!==x||k.spotLength!==T||k.rectAreaLength!==D||k.hemiLength!==C||k.numSunShadows!==g||k.numDirectionalShadows!==U||k.numPointShadows!==F||k.numSpotShadows!==M||k.numSpotMaps!==L)&&(n.sun.length=_,n.directional.length=S,n.spot.length=T,n.rectArea.length=D,n.point.length=x,n.hemi.length=C,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=F,n.pointShadowMap.length=F,n.pointShadowMatrix.length=F,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+L-V,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=V,k.sunLength=_,k.directionalLength=S,k.pointLength=x,k.spotLength=T,k.rectAreaLength=D,k.hemiLength=C,k.numSunShadows=g,k.numDirectionalShadows=U,k.numPointShadows=F,k.numSpotShadows=M,k.numSpotMaps=L,n.version=fw++)}function u(d,p){let y=0,m=0,_=0,g=0,w=0,S=0,x=p.matrixWorldInverse;for(let T=0,D=d.length;T<D;T++){let C=d[T];if(C.isSunLight){let U=n.sun[y];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(x),y++}else if(C.isDirectionalLight){let U=n.directional[m];U.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(x),m++}else if(C.isSpotLight){let U=n.spot[g];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),U.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(x),g++}else if(C.isRectAreaLight){let U=n.rectArea[w];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),l.identity(),a.copy(C.matrixWorld),a.premultiply(x),l.extractRotation(a),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(l),U.halfHeight.applyMatrix4(l),w++}else if(C.isPointLight){let U=n.point[_];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),_++}else if(C.isHemisphereLight){let U=n.hemi[S];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(x),S++}}}return{setup:c,setupView:u,state:n}}function zf(i){let e=new mw(i),t=[],n=[],r=[];function a(y){p.camera=y,t.length=0,n.length=0,r.length=0}function l(y){y.isLightProbeGrid?r.push(y):t.push(y)}function c(y){n.push(y)}function u(){e.setup(t),r.sort((y,m)=>y.priority-m.priority||y.id-m.id)}function d(y){e.setupView(t,y)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:c}}function gw(i){let e=new WeakMap;function t(r,a=0){let l=e.get(r),c;return l===void 0?(c=new zf(i),e.set(r,[c])):a>=l.length?(c=new zf(i),l.push(c)):c=l[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var _w=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xw=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],yw=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Gf=new Xt,ca=new Q,Uh=new Q;function Sw(i,e,t){let n=new Gi,r=new We,a=new We,l=new Vt,c=new Bo,u=new ko,d={},p=t.maxTextureSize,y={[Xi]:Tn,[Tn]:Xi,[_i]:_i},m=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:_w,fragmentShader:vw}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let g=new Hn;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new vn(g,m),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let x=this.type;this.render=function(F,M,L){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;this.type===Id&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let V=i.getRenderTarget(),k=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(pr),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let H=x!==this.type;H&&M.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ie=>ie.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ie=F.length;j<ie;j++){let G=F[j],te=G.shadow;if(te===void 0){ct("WebGLShadowMap:",G,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);let X=te.getFrameExtents();r.multiply(X),a.copy(te.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/X.x),r.x=a.x*X.x,te.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/X.y),r.y=a.y*X.y,te.mapSize.y=a.y));let q=i.state.buffers.depth.getReversed();if(te.camera._reversedDepth=q,te.map===null||H===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===es){if(G.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new Dn(r.x,r.y,{format:qi,type:Qn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),te.map.texture.name=G.name+".shadowMap",te.map.depthTexture=new Pi(r.x,r.y,Wn),te.map.depthTexture.name=G.name+".shadowMapDepth",te.map.depthTexture.format=fi,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=qt,te.map.depthTexture.magFilter=qt}else G.isPointLight?(te.map=new ua(r.x),te.map.depthTexture=new Bs(r.x,Kn)):(te.map=new Dn(r.x,r.y),te.map.depthTexture=new Pi(r.x,r.y,Kn)),te.map.depthTexture.name=G.name+".shadowMap",te.map.depthTexture.format=fi,this.type===fr?(te.map.depthTexture.compareFunction=q?Eh:wh,te.map.depthTexture.minFilter=wn,te.map.depthTexture.magFilter=wn):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=qt,te.map.depthTexture.magFilter=qt);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==r.x||te.map.height!==r.y)&&te.map.setSize(r.x,r.y);let B=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();G.isPointLight!==!0&&te.updateMatrices(G,L);let xe=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:L.layers;for(let Pe=0;Pe<B;Pe++){let ot=te.getCamera(Pe);if(G.isPointLight){let se=te.camera,Me=te.matrix,be=G.distance||se.far;be!==se.far&&(se.far=be,se.updateProjectionMatrix()),ca.setFromMatrixPosition(G.matrixWorld),se.position.copy(ca),Uh.copy(se.position),Uh.add(xw[Pe]),se.up.copy(yw[Pe]),se.lookAt(Uh),se.updateMatrixWorld(),Me.makeTranslation(-ca.x,-ca.y,-ca.z),Gf.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),te._frustum.setFromProjectionMatrix(Gf,se.coordinateSystem,se.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)i.setRenderTarget(te.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(te.map),i.clear());let se=te.getViewport(Pe);l.set(a.x*se.x,a.y*se.y,a.x*se.z,a.y*se.w),ee.viewport(l)}n=te.getFrustum(Pe),C(M,L,ot,G,xe,this.type)}te.isPointLightShadow!==!0&&this.type===es&&T(te,L),te.needsUpdate=!1}x=this.type,S.needsUpdate=!1,i.setRenderTarget(V,k,Z)};function T(F,M){let L=e.update(w);m.defines.VSM_SAMPLES!==F.blurSamples&&(m.defines.VSM_SAMPLES=F.blurSamples,_.defines.VSM_SAMPLES=F.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),F.mapPass===null?F.mapPass=new Dn(r.x,r.y,{format:qi,type:Qn}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),m.uniforms.shadow_pass.value=F.map.depthTexture,m.uniforms.resolution.value.set(F.map.width,F.map.height),m.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(M,null,L,m,w,null),_.uniforms.shadow_pass.value=F.mapPass.texture,_.uniforms.resolution.value.set(F.map.width,F.map.height),_.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(M,null,L,_,w,null)}function D(F,M,L,V){let k=null,Z=L.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(Z!==void 0)k=Z;else if(k=L.isPointLight===!0?u:c,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let ee=k.uuid,H=M.uuid,j=d[ee];j===void 0&&(j={},d[ee]=j);let ie=j[H];ie===void 0&&(ie=k.clone(),j[H]=ie,M.addEventListener("dispose",U)),k=ie}if(k.visible=M.visible,k.wireframe=M.wireframe,V===es?k.side=M.shadowSide!==null?M.shadowSide:M.side:k.side=M.shadowSide!==null?M.shadowSide:y[M.side],k.alphaMap=M.alphaMap,k.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,k.map=M.map,k.clipShadows=M.clipShadows,k.clippingPlanes=M.clippingPlanes,k.clipIntersection=M.clipIntersection,k.displacementMap=M.displacementMap,k.displacementScale=M.displacementScale,k.displacementBias=M.displacementBias,k.wireframeLinewidth=M.wireframeLinewidth,k.linewidth=M.linewidth,L.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let ee=i.properties.get(k);ee.light=L}return k}function C(F,M,L,V,k,Z){if(F.visible===!1)return;if(F.layers.test(k)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&Z===es)&&(!F.frustumCulled||F.intersectsFrustum(n))){F.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,F.matrixWorld);let j=e.update(F),ie=F.material;if(Array.isArray(ie)){let G=j.groups;for(let te=0,X=G.length;te<X;te++){let q=G[te],B=ie[q.materialIndex];if(B&&B.visible){let xe=D(F,B,V,Z);F.onBeforeShadow(i,F,M,L,j,xe,q),i.renderBufferDirect(L,null,j,xe,F,q),F.onAfterShadow(i,F,M,L,j,xe,q)}}}else if(ie.visible){let G=D(F,ie,V,Z);F.onBeforeShadow(i,F,M,L,j,G,null),i.renderBufferDirect(L,null,j,G,F,null),F.onAfterShadow(i,F,M,L,j,G,null)}}let H=F.children;for(let j=0,ie=H.length;j<ie;j++)C(H[j],M,L,V,k,Z)}function U(F){F.target.removeEventListener("dispose",U);for(let L in d){let V=d[L],k=F.target.uuid;k in V&&(V[k].dispose(),delete V[k])}}}function Mw(i,e){function t(){let z=!1,le=new Vt,ge=null,Ae=new Vt(0,0,0,0);return{setMask:function(Ne){ge!==Ne&&!z&&(i.colorMask(Ne,Ne,Ne,Ne),ge=Ne)},setLocked:function(Ne){z=Ne},setClear:function(Ne,Ue,nt,_e,dt){dt===!0&&(Ne*=_e,Ue*=_e,nt*=_e),le.set(Ne,Ue,nt,_e),Ae.equals(le)===!1&&(i.clearColor(Ne,Ue,nt,_e),Ae.copy(le))},reset:function(){z=!1,ge=null,Ae.set(-1,0,0,0)}}}function n(){let z=!1,le=!1,ge=null,Ae=null,Ne=null;return{setReversed:function(Ue){if(le!==Ue){let nt=e.get("EXT_clip_control");Ue?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),le=Ue;let _e=Ne;Ne=null,this.setClear(_e)}},getReversed:function(){return le},setTest:function(Ue){Ue?De(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(Ue){ge!==Ue&&!z&&(i.depthMask(Ue),ge=Ue)},setFunc:function(Ue){if(le&&(Ue=df[Ue]),Ae!==Ue){switch(Ue){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Ue}},setLocked:function(Ue){z=Ue},setClear:function(Ue){Ne!==Ue&&(Ne=Ue,le&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){z=!1,ge=null,Ae=null,Ne=null,le=!1}}}function r(){let z=!1,le=null,ge=null,Ae=null,Ne=null,Ue=null,nt=null,_e=null,dt=null;return{setTest:function(Je){z||(Je?De(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Je){le!==Je&&!z&&(i.stencilMask(Je),le=Je)},setFunc:function(Je,Oe,ft){(ge!==Je||Ae!==Oe||Ne!==ft)&&(i.stencilFunc(Je,Oe,ft),ge=Je,Ae=Oe,Ne=ft)},setOp:function(Je,Oe,ft){(Ue!==Je||nt!==Oe||_e!==ft)&&(i.stencilOp(Je,Oe,ft),Ue=Je,nt=Oe,_e=ft)},setLocked:function(Je){z=Je},setClear:function(Je){dt!==Je&&(i.clearStencil(Je),dt=Je)},reset:function(){z=!1,le=null,ge=null,Ae=null,Ne=null,Ue=null,nt=null,_e=null,dt=null}}}let a=new t,l=new n,c=new r,u={},d=new WeakMap,p={},y={},m={},_=new WeakMap,g=[],w=null,S=!1,x=null,T=null,D=null,C=null,U=null,F=null,M=null,L=new gt(0,0,0),V=0,k=!1,Z=null,ee=null,H=null,j=null,ie=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,X=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),te=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),te=X>=2);let B=null,xe={},Pe=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),se=new Vt().fromArray(Pe),Me=new Vt().fromArray(ot);function be(z,le,ge,Ae){let Ne=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(z,Ue),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<ge;nt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(le+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Ue}let $e={};$e[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),$e[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$e[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),De(i.DEPTH_TEST),l.setFunc(kr),wt(!1),Qt(th),De(i.CULL_FACE),Qe(pr);function De(z){p[z]!==!0&&(i.enable(z),p[z]=!0)}function rt(z){p[z]!==!1&&(i.disable(z),p[z]=!1)}function kt(z,le){return z===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===le&&m[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),m[i.DRAW_FRAMEBUFFER]=le,m[i.READ_FRAMEBUFFER]=le,!0):m[z]===le?!1:(i.bindFramebuffer(z,le),m[z]=le,!0)}function et(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),m[z]||null}function Et(z,le){let ge=g,Ae=!1;if(z){ge=_.get(le),ge===void 0&&(ge=[],_.set(le,ge));let Ne=z.textures;if(ge.length!==Ne.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,nt=Ne.length;Ue<nt;Ue++)ge[Ue]=i.COLOR_ATTACHMENT0+Ue;ge.length=Ne.length,Ae=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ge)}function qe(z){return w!==z?(i.useProgram(z),w=z,!0):!1}let Ge={[mr]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Fd]:i.FUNC_REVERSE_SUBTRACT};Ge[Nd]=i.MIN,Ge[Ud]=i.MAX;let mt={[Od]:i.ZERO,[Bd]:i.ONE,[kd]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(z,le,ge,Ae,Ne,Ue,nt,_e,dt,Je){if(z===pr){S===!0&&(rt(i.BLEND),S=!1);return}if(S===!1&&(De(i.BLEND),S=!0),z!==Ld){if(z!==x||Je!==k){if((T!==mr||U!==mr)&&(i.blendEquation(i.FUNC_ADD),T=mr,U=mr),Je)switch(z){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",z);break}else switch(z){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",z);break}D=null,C=null,F=null,M=null,L.set(0,0,0),V=0,x=z,k=Je}return}Ne=Ne||le,Ue=Ue||ge,nt=nt||Ae,(le!==T||Ne!==U)&&(i.blendEquationSeparate(Ge[le],Ge[Ne]),T=le,U=Ne),(ge!==D||Ae!==C||Ue!==F||nt!==M)&&(i.blendFuncSeparate(mt[ge],mt[Ae],mt[Ue],mt[nt]),D=ge,C=Ae,F=Ue,M=nt),(_e.equals(L)===!1||dt!==V)&&(i.blendColor(_e.r,_e.g,_e.b,dt),L.copy(_e),V=dt),x=z,k=!1}function Rt(z,le){z.side===_i?rt(i.CULL_FACE):De(i.CULL_FACE);let ge=z.side===Tn;le&&(ge=!ge),wt(ge),z.blending===ts&&z.transparent===!1?Qe(pr):Qe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),a.setMask(z.colorWrite);let Ae=z.stencilWrite;c.setTest(Ae),Ae&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),je(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(z){Z!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),Z=z)}function Qt(z){z!==Cd?(De(i.CULL_FACE),z!==ee&&(z===th?i.cullFace(i.BACK):z===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),ee=z}function Fe(z){z!==H&&(te&&i.lineWidth(z),H=z)}function je(z,le,ge){z?(De(i.POLYGON_OFFSET_FILL),(j!==le||ie!==ge)&&(j=le,ie=ge,l.getReversed()&&(le=-le,ge=-ge),i.polygonOffset(le,ge))):rt(i.POLYGON_OFFSET_FILL)}function un(z){z?De(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function on(z){z===void 0&&(z=i.TEXTURE0+G-1),B!==z&&(i.activeTexture(z),B=z)}function $(z,le,ge){ge===void 0&&(B===null?ge=i.TEXTURE0+G-1:ge=B);let Ae=xe[ge];Ae===void 0&&(Ae={type:void 0,texture:void 0},xe[ge]=Ae),(Ae.type!==z||Ae.texture!==le)&&(B!==ge&&(i.activeTexture(ge),B=ge),i.bindTexture(z,le||$e[z]),Ae.type=z,Ae.texture=le)}function yn(){let z=xe[B];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function Ot(){try{i.compressedTexImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function R(){try{i.texStorage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function K(){try{i.texImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function pe(){try{i.texImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function ue(z){return y[z]!==void 0?y[z]:i.getParameter(z)}function me(z,le){y[z]!==le&&(i.pixelStorei(z,le),y[z]=le)}function we(z){se.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),se.copy(z))}function oe(z){Me.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Me.copy(z))}function ce(z,le){let ge=d.get(le);ge===void 0&&(ge=new WeakMap,d.set(le,ge));let Ae=ge.get(z);Ae===void 0&&(Ae=i.getUniformBlockIndex(le,z.name),i.uniformBlockBinding(le,Ae,Ae),ge.set(z,Ae))}function Ce(z,le,ge){let Ne=d.get(le).get(z);u[Ne]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,ge),u[Ne]=ge)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},y={},B=null,xe={},m={},u={},_=new WeakMap,g=[],w=null,S=!1,x=null,T=null,D=null,C=null,U=null,F=null,M=null,L=new gt(0,0,0),V=0,k=!1,Z=null,ee=null,H=null,j=null,ie=null,se.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:De,disable:rt,bindFramebuffer:kt,getBoundFramebuffer:et,drawBuffers:Et,useProgram:qe,setBlending:Qe,setMaterial:Rt,setFlipSided:wt,setCullFace:Qt,setLineWidth:Fe,setPolygonOffset:je,setScissorTest:un,activeTexture:on,bindTexture:$,unbindTexture:yn,compressedTexImage2D:Pt,compressedTexImage3D:Ot,texImage2D:K,texImage3D:pe,pixelStorei:me,getParameter:ue,updateUBOMapping:ce,uniformBlockBinding:Ce,texStorage2D:N,texStorage3D:R,texSubImage2D:Ie,texSubImage3D:Jt,compressedTexSubImage2D:st,compressedTexSubImage3D:tt,scissor:we,viewport:oe,reset:Ve}}function bw(i,e,t,n,r,a,l){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new We,p=new WeakMap,y=new Set,m,_=new WeakMap,g=new Set,w=new FinalizationRegistry(N=>g.delete(N)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,R){return S?new OffscreenCanvas(N,R):Rs("canvas")}function T(N,R,K){let pe=1,ue=tt(N);if((ue.width>K||ue.height>K)&&(pe=K/Math.max(ue.width,ue.height)),pe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let me=Math.floor(pe*ue.width),we=Math.floor(pe*ue.height);m===void 0&&(m=x(me,we));let oe=R?x(me,we):m;return oe.width=me,oe.height=we,oe.getContext("2d").drawImage(N,0,0,me,we),ct("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+me+"x"+we+")."),oe}else return"data"in N&&ct("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function D(N){return N.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function C(N){i.generateMipmap(N)}function U(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(N,R,K,pe,ue,me=!1){if(N!==null){if(i[N]!==void 0)return i[N];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let we;pe&&(we=e.get("EXT_texture_norm16"),we||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=R;if(R===i.RED&&(K===i.FLOAT&&(oe=i.R32F),K===i.HALF_FLOAT&&(oe=i.R16F),K===i.UNSIGNED_BYTE&&(oe=i.R8),K===i.UNSIGNED_SHORT&&we&&(oe=we.R16_EXT),K===i.SHORT&&we&&(oe=we.R16_SNORM_EXT)),R===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.R8UI),K===i.UNSIGNED_SHORT&&(oe=i.R16UI),K===i.UNSIGNED_INT&&(oe=i.R32UI),K===i.BYTE&&(oe=i.R8I),K===i.SHORT&&(oe=i.R16I),K===i.INT&&(oe=i.R32I)),R===i.RG&&(K===i.FLOAT&&(oe=i.RG32F),K===i.HALF_FLOAT&&(oe=i.RG16F),K===i.UNSIGNED_BYTE&&(oe=i.RG8),K===i.UNSIGNED_SHORT&&we&&(oe=we.RG16_EXT),K===i.SHORT&&we&&(oe=we.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RG8UI),K===i.UNSIGNED_SHORT&&(oe=i.RG16UI),K===i.UNSIGNED_INT&&(oe=i.RG32UI),K===i.BYTE&&(oe=i.RG8I),K===i.SHORT&&(oe=i.RG16I),K===i.INT&&(oe=i.RG32I)),R===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),K===i.UNSIGNED_INT&&(oe=i.RGB32UI),K===i.BYTE&&(oe=i.RGB8I),K===i.SHORT&&(oe=i.RGB16I),K===i.INT&&(oe=i.RGB32I)),R===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),K===i.UNSIGNED_INT&&(oe=i.RGBA32UI),K===i.BYTE&&(oe=i.RGBA8I),K===i.SHORT&&(oe=i.RGBA16I),K===i.INT&&(oe=i.RGBA32I)),R===i.RGB&&(K===i.UNSIGNED_SHORT&&we&&(oe=we.RGB16_EXT),K===i.SHORT&&we&&(oe=we.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),R===i.RGBA){let ce=me?As:bt.getTransfer(ue);K===i.FLOAT&&(oe=i.RGBA32F),K===i.HALF_FLOAT&&(oe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(oe=ce===Dt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&we&&(oe=we.RGBA16_EXT),K===i.SHORT&&we&&(oe=we.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(N,R){let K;return N?R===null||R===Kn||R===_r?K=i.DEPTH24_STENCIL8:R===Wn?K=i.DEPTH32F_STENCIL8:R===ns&&(K=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Kn||R===_r?K=i.DEPTH_COMPONENT24:R===Wn?K=i.DEPTH_COMPONENT32F:R===ns&&(K=i.DEPTH_COMPONENT16),K}function L(N,R){return D(N)===!0||N.isFramebufferTexture&&N.minFilter!==qt&&N.minFilter!==wn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function V(N){let R=new WeakRef(N);n.get(N).__ref=R,g.add(R),w.register(N,R,R)}function k(N){let R=n.get(N).__ref;R!==void 0&&(g.delete(R),w.unregister(R))}function Z(N){H(N.target)}function ee(N){j(N.target)}function H(N){N.removeEventListener("dispose",Z),k(N),G(N),N.isVideoTexture&&p.delete(N),N.isHTMLTexture&&y.delete(N)}function j(N){N.removeEventListener("dispose",ee),k(N),X(N)}function ie(){for(let N of g){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?j(R):H(R))}g.clear(),y.clear()}function G(N){let R=n.get(N);if(R.__webglInit===void 0)return;let K=N.source,pe=_.get(K);if(pe){let ue=pe[R.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&te(N),Object.keys(pe).length===0&&_.delete(K)}n.remove(N)}function te(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let K=N.source,pe=_.get(K);delete pe[R.__cacheKey],l.memory.textures--}function X(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&H(K),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(R.__webglFramebuffer[ue]))for(let me=0;me<R.__webglFramebuffer[ue].length;me++)i.deleteFramebuffer(R.__webglFramebuffer[ue][me]);else i.deleteFramebuffer(R.__webglFramebuffer[ue]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ue])}else{if(Array.isArray(R.__webglFramebuffer))for(let ue=0;ue<R.__webglFramebuffer.length;ue++)i.deleteFramebuffer(R.__webglFramebuffer[ue]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ue=0;ue<R.__webglColorRenderbuffer.length;ue++)R.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ue]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let pe=N.textures;for(let ue=0,me=pe.length;ue<me;ue++){let we=n.get(pe[ue]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),l.memory.textures--),n.remove(pe[ue])}n.remove(N)}let q=0;function B(){q=0}function xe(){return q}function Pe(N){q=N}function ot(){let N=q;return N>=r.maxTextures&&ct("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,N}function se(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function Me(N,R){let K=n.get(N);if(N.isVideoTexture&&Jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let pe=N.image;if(pe===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(K,N,R);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+R)}function be(N,R){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Qe(K,N,R);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+R)}function $e(N,R){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Qe(K,N,R);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+R)}function De(N,R){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Rt(K,N,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+R)}let rt={[zr]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},kt={[qt]:i.NEAREST,[Ko]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Kd]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},et={[nf]:i.NEVER,[Th]:i.ALWAYS,[rf]:i.LESS,[wh]:i.LEQUAL,[sf]:i.EQUAL,[Eh]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function Et(N,R){let K=R.magFilter,pe=R.minFilter;if(R.type===Wn&&R.format!==fi&&R.format!==xi&&e.has("OES_texture_float_linear")===!1&&((K!==qt||pe!==qt&&pe!==Ko)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=qt,pe=pe!==qt&&pe!==wn&&R.mipmaps.length>0?Ko:qt),i.texParameteri(N,i.TEXTURE_WRAP_S,rt[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,rt[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,rt[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,kt[K]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,kt[pe]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===qt||R.minFilter!==gh&&R.minFilter!==gr||R.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function qe(N,R){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",Z),V(R));let pe=R.source,ue=_.get(pe);ue===void 0&&(ue={},_.set(pe,ue));let me=se(R);if(me!==N.__cacheKey){ue[me]===void 0&&(ue[me]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,K=!0),ue[me].usedTimes++;let we=ue[N.__cacheKey];we!==void 0&&(ue[N.__cacheKey].usedTimes--,we.usedTimes===0&&te(R)),N.__cacheKey=me,N.__webglTexture=ue[me].texture}return K}function Ge(N,R,K){return Math.floor(Math.floor(N/K)/R)}function mt(N,R,K,pe){let me=N.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,K,pe,R.data);else{me.sort((Ve,z)=>Ve.start-z.start);let we=0;for(let Ve=1;Ve<me.length;Ve++){let z=me[we],le=me[Ve],ge=z.start+z.count,Ae=Ge(le.start,R.width,4),Ne=Ge(z.start,R.width,4);le.start<=ge+1&&Ae===Ne&&Ge(le.start+le.count-1,R.width,4)===Ae?z.count=Math.max(z.count,le.start+le.count-z.start):(++we,me[we]=le)}me.length=we+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ve=0,z=me.length;Ve<z;Ve++){let le=me[Ve],ge=Math.floor(le.start/4),Ae=Math.ceil(le.count/4),Ne=ge%R.width,Ue=Math.floor(ge/R.width),nt=Ae,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,Ne,Ue,nt,_e,K,pe,R.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function Qe(N,R,K){let pe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pe=i.TEXTURE_3D);let ue=qe(N,R),me=R.source;t.bindTexture(pe,N.__webglTexture,i.TEXTURE0+K);let we=n.get(me);if(me.version!==we.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let _e=bt.getPrimaries(bt.workingColorSpace),dt=R.colorSpace===Li?null:bt.getPrimaries(R.colorSpace),Je=R.colorSpace===Li||_e===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ce=T(R.image,!1,r.maxTextureSize);ce=st(R,ce);let Ce=a.convert(R.format,R.colorSpace),Ve=a.convert(R.type),z=F(R.internalFormat,Ce,Ve,R.normalized,R.colorSpace,R.isVideoTexture);Et(pe,R);let le,ge=R.mipmaps,Ae=R.isVideoTexture!==!0,Ne=we.__version===void 0||ue===!0,Ue=me.dataReady,nt=L(R,ce);if(R.isDepthTexture)z=M(R.format===xi,R.type),Ne&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,z,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,z,ce.width,ce.height,0,Ce,Ve,null));else if(R.isDataTexture)if(ge.length>0){Ae&&Ne&&t.texStorage2D(i.TEXTURE_2D,nt,z,ge[0].width,ge[0].height);for(let _e=0,dt=ge.length;_e<dt;_e++)le=ge[_e],Ae?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,le.width,le.height,Ce,Ve,le.data):t.texImage2D(i.TEXTURE_2D,_e,z,le.width,le.height,0,Ce,Ve,le.data);R.generateMipmaps=!1}else Ae?(Ne&&t.texStorage2D(i.TEXTURE_2D,nt,z,ce.width,ce.height),Ue&&mt(R,ce,Ce,Ve)):t.texImage2D(i.TEXTURE_2D,0,z,ce.width,ce.height,0,Ce,Ve,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ae&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,z,ge[0].width,ge[0].height,ce.depth);for(let _e=0,dt=ge.length;_e<dt;_e++)if(le=ge[_e],R.format!==ei)if(Ce!==null)if(Ae){if(Ue)if(R.layerUpdates.size>0){let Je=Fh(le.width,le.height,R.format,R.type);for(let Oe of R.layerUpdates){let ft=le.data.subarray(Oe*Je/le.data.BYTES_PER_ELEMENT,(Oe+1)*Je/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Oe,le.width,le.height,1,Ce,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,le.width,le.height,ce.depth,Ce,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,z,le.width,le.height,ce.depth,0,le.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,le.width,le.height,ce.depth,Ce,Ve,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,z,le.width,le.height,ce.depth,0,Ce,Ve,le.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ae&&Ne&&t.texStorage2D(i.TEXTURE_2D,nt,z,ge[0].width,ge[0].height);for(let _e=0,dt=ge.length;_e<dt;_e++)le=ge[_e],R.format!==ei?Ce!==null?Ae?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,le.width,le.height,Ce,le.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,z,le.width,le.height,0,le.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,le.width,le.height,Ce,Ve,le.data):t.texImage2D(i.TEXTURE_2D,_e,z,le.width,le.height,0,Ce,Ve,le.data)}else if(R.isDataArrayTexture)if(Ae){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,z,ce.width,ce.height,ce.depth),Ue)if(R.layerUpdates.size>0){let _e=Fh(ce.width,ce.height,R.format,R.type);for(let dt of R.layerUpdates){let Je=ce.data.subarray(dt*_e/ce.data.BYTES_PER_ELEMENT,(dt+1)*_e/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,ce.width,ce.height,1,Ce,Ve,Je)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ce,Ve,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ce.width,ce.height,ce.depth,0,Ce,Ve,ce.data);else if(R.isData3DTexture)Ae?(Ne&&t.texStorage3D(i.TEXTURE_3D,nt,z,ce.width,ce.height,ce.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ce,Ve,ce.data)):t.texImage3D(i.TEXTURE_3D,0,z,ce.width,ce.height,ce.depth,0,Ce,Ve,ce.data);else if(R.isFramebufferTexture){if(Ne)if(Ae)t.texStorage2D(i.TEXTURE_2D,nt,z,ce.width,ce.height);else{let _e=ce.width,dt=ce.height;for(let Je=0;Je<nt;Je++)t.texImage2D(i.TEXTURE_2D,Je,z,_e,dt,0,Ce,Ve,null),_e>>=1,dt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==_e){_e.appendChild(ce),y.add(R),_e.onpaint=ft=>{let Bt=ft.changedElements;for(let Un of y)Bt.includes(Un.image)&&(Un.needsUpdate=!0)},_e.requestPaint();return}let dt;try{dt=_e.getElementImageDefaultSize(ce)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;_e.requestPaint();return}let Je=Math.ceil(dt.width),Oe=Math.ceil(dt.height);if(Je===0||Oe===0)return;(Ne||N.__width!==Je||N.__height!==Oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Je,Oe,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Je,N.__height=Oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ce,{width:Je,height:Oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Ae&&Ne){let _e=tt(ge[0]);t.texStorage2D(i.TEXTURE_2D,nt,z,_e.width,_e.height)}for(let _e=0,dt=ge.length;_e<dt;_e++)le=ge[_e],Ae?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ce,Ve,le):t.texImage2D(i.TEXTURE_2D,_e,z,Ce,Ve,le);R.generateMipmaps=!1}else if(Ae){if(Ne){let _e=tt(ce);t.texStorage2D(i.TEXTURE_2D,nt,z,_e.width,_e.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ve,ce)}else t.texImage2D(i.TEXTURE_2D,0,z,Ce,Ve,ce);D(R)&&R.mipmapsAutoUpdate===!0&&C(pe),we.__version=me.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Rt(N,R,K){if(R.image.length!==6)return;let pe=qe(N,R),ue=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let me=n.get(ue);if(ue.version!==me.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let we=bt.getPrimaries(bt.workingColorSpace),oe=R.colorSpace===Li?null:bt.getPrimaries(R.colorSpace),ce=R.colorSpace===Li||we===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,Ve=R.image[0]&&R.image[0].isDataTexture,z=[];for(let Oe=0;Oe<6;Oe++)!Ce&&!Ve?z[Oe]=T(R.image[Oe],!0,r.maxCubemapSize):z[Oe]=Ve?R.image[Oe].image:R.image[Oe],z[Oe]=st(R,z[Oe]);let le=z[0],ge=a.convert(R.format,R.colorSpace),Ae=a.convert(R.type),Ne=F(R.internalFormat,ge,Ae,R.normalized,R.colorSpace),Ue=R.isVideoTexture!==!0,nt=me.__version===void 0||pe===!0,_e=ue.dataReady,dt=L(R,le);Et(i.TEXTURE_CUBE_MAP,R);let Je;if(R.isDepthTexture){if(Ne=M(R.format===xi,R.type),nt)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,le.width,le.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,le.width,le.height,0,ge,Ae,null)}else if(Ce){Ue&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Ne,le.width,le.height);for(let Oe=0;Oe<6;Oe++){Je=z[Oe].mipmaps;for(let ft=0;ft<Je.length;ft++){let Bt=Je[ft];R.format!==ei?ge!==null?Ue?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,0,0,Bt.width,Bt.height,ge,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,Ne,Bt.width,Bt.height,0,Bt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,0,0,Bt.width,Bt.height,ge,Ae,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,Ne,Bt.width,Bt.height,0,ge,Ae,Bt.data)}}}else{if(Je=R.mipmaps,Ue&&nt){Je.length>0&&dt++;let Oe=tt(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Ne,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(Ve){Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,z[Oe].width,z[Oe].height,ge,Ae,z[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,z[Oe].width,z[Oe].height,0,ge,Ae,z[Oe].data);for(let ft=0;ft<Je.length;ft++){let Un=Je[ft].image[Oe].image;Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,0,0,Un.width,Un.height,ge,Ae,Un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,Ne,Un.width,Un.height,0,ge,Ae,Un.data)}}else{Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ge,Ae,z[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,ge,Ae,z[Oe]);for(let ft=0;ft<Je.length;ft++){let Bt=Je[ft];Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,0,0,ge,Ae,Bt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,Ne,ge,Ae,Bt.image[Oe])}}}D(R)&&R.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),me.__version=ue.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function wt(N,R,K,pe,ue,me){let we=a.convert(K.format,K.colorSpace),oe=a.convert(K.type),ce=F(K.internalFormat,we,oe,K.normalized,K.colorSpace),Ce=n.get(R),Ve=n.get(K);if(Ve.__renderTarget=R,!Ce.__hasExternalTextures){let z=Math.max(1,R.width>>me),le=Math.max(1,R.height>>me);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,me,ce,z,le,R.depth,0,we,oe,null):t.texImage2D(ue,me,ce,z,le,0,we,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ie(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ue,Ve.__webglTexture,0,Ot(R)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ue,Ve.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(N,R,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let pe=R.depthTexture,ue=pe&&pe.isDepthTexture?pe.type:null,me=M(R.stencilBuffer,ue),we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(R),me,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(R),me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,N)}else{let pe=R.textures;for(let ue=0;ue<pe.length;ue++){let me=pe[ue],we=a.convert(me.format,me.colorSpace),oe=a.convert(me.type),ce=F(me.internalFormat,we,oe,me.normalized,me.colorSpace);Ie(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(R),ce,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(R),ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ce,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(N,R,K){let pe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(R.depthTexture);ue.__renderTarget=R;let me=pe?R.depthTexture.image[0]:R.depthTexture.image;(!ue.__webglTexture||me.width!==R.width||me.height!==R.height)&&(me.width=R.width,me.height=R.height,R.depthTexture.needsUpdate=!0),pe?De(R.depthTexture,0):Me(R.depthTexture,0);let we=ue.__webglTexture,oe=Ot(R),ce=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ce=R.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===fi)Ie(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ce,we,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ce,we,0);else if(R.depthTexture.format===xi)Ie(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ce,we,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ce,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(N){let R=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let pe=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pe){let ue=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pe.removeEventListener("dispose",ue)};pe.addEventListener("dispose",ue),R.__depthDisposeCallback=ue}R.__boundDepthTexture=pe}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let pe=0;pe<6;pe++)Fe(R.__webglFramebuffer[pe],N,pe);else N.texture.mipmaps.length>0?Fe(R.__webglFramebuffer[0],N,0):Fe(R.__webglFramebuffer,N,0);else if(K){R.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[pe]),R.__webglDepthbuffer[pe]===void 0)R.__webglDepthbuffer[pe]=i.createRenderbuffer(),Qt(R.__webglDepthbuffer[pe],N,!1);else{let ue=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,me)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Qt(R.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function un(N,R,K){let pe=n.get(N);R!==void 0&&wt(pe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&je(N)}function on(N){let R=N.texture,K=n.get(N),pe=n.get(R);N.addEventListener("dispose",ee),V(N);let ue=N.textures,me=N.isWebGLCubeRenderTarget===!0,we=ue.length>1;if(we||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=R.version,l.memory.textures++),me){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let ce=0;ce<R.mipmaps.length;ce++)K.__webglFramebuffer[oe][ce]=i.createFramebuffer()}else K.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<R.mipmaps.length;oe++)K.__webglFramebuffer[oe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(we)for(let oe=0,ce=ue.length;oe<ce;oe++){let Ce=n.get(ue[oe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),l.memory.textures++)}if(N.samples>0&&Ie(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<ue.length;oe++){let ce=ue[oe];K.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let Ce=a.convert(ce.format,ce.colorSpace),Ve=a.convert(ce.type),z=F(ce.internalFormat,Ce,Ve,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),le=Ot(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Et(i.TEXTURE_CUBE_MAP,R);for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)wt(K.__webglFramebuffer[oe][ce],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else wt(K.__webglFramebuffer[oe],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);D(R)?C(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(we){for(let oe=0,ce=ue.length;oe<ce;oe++){let Ce=ue[oe],Ve=n.get(Ce),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Ve.__webglTexture),Et(z,Ce),wt(K.__webglFramebuffer,N,Ce,i.COLOR_ATTACHMENT0+oe,z,0),D(Ce)&&C(z)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,pe.__webglTexture),Et(oe,R),R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)wt(K.__webglFramebuffer[ce],N,R,i.COLOR_ATTACHMENT0,oe,ce);else wt(K.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,oe,0);D(R)?C(oe):R.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&je(N)}function $(N){let R=N.textures;for(let K=0,pe=R.length;K<pe;K++){let ue=R[K];if(D(ue)&&ue.mipmapsAutoUpdate===!0){let me=U(N),we=n.get(ue).__webglTexture;t.bindTexture(me,we),C(me),t.unbindTexture()}}}let yn=[];function Pt(N){if(N.samples>0){if(Ie(N)===!1){let R=N.textures,K=N.width,pe=N.height,ue=i.COLOR_BUFFER_BIT,me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(N),oe=R.length>1;if(oe)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let Ve=n.get(R[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,K,pe,0,0,K,pe,ue,i.NEAREST),u===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+Ce),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&yn.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let Ve=n.get(R[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ot(N){return Math.min(r.maxSamples,N.samples)}function Ie(N){let R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Jt(N){let R=l.render.frame;p.get(N)!==R&&(p.set(N,R),N.update())}function st(N,R){let K=N.colorSpace,pe=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Ts&&K!==Li&&(bt.getTransfer(K)===Dt?(pe!==ei||ue!==Rn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",K)),R}function tt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=ot,this.resetTextureUnits=B,this.getTextureUnits=xe,this.setTextureUnits=Pe,this.setTexture2D=Me,this.setTexture2DArray=be,this.setTexture3D=$e,this.setTextureCube=De,this.rebindTextures=un,this.setupRenderTarget=on,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Ie,this.dispose=ie}function ww(i,e){function t(n,r=Li){let a,l=bt.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===vh)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===ei)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===il)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===ia||n===ra||n===sa||n===aa)if(l===Dt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===al||n===ol||n===ll)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===sl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===oa||n===pl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===cl||n===hl)return l===Dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ul)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return a.COMPRESSED_R11_EAC;if(n===fl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return a.COMPRESSED_RG11_EAC;if(n===pl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===_l||n===vl||n===xl||n===yl||n===Sl||n===Ml||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ml)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return l===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Cl)return l===Dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===la||n===Fl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ll)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gi({vertexShader:Ew,fragmentShader:Tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vn(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends pi{constructor(e,t){super();let n=this,r=null,a=1,l=null,c="local-floor",u=1,d=null,p=null,y=null,m=null,_=null,g=null,w=typeof XRWebGLBinding<"u",S=new Wh,x={},T=t.getContextAttributes(),D=null,C=null,U=[],F=[],M=new We,L=null,V=null,k=new bn;k.viewport=new Vt;let Z=new bn;Z.viewport=new Vt;let ee=[k,Z],H=new jo,j=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let Me=U[se];return Me===void 0&&(Me=new Wr,U[se]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(se){let Me=U[se];return Me===void 0&&(Me=new Wr,U[se]=Me),Me.getGripSpace()},this.getHand=function(se){let Me=U[se];return Me===void 0&&(Me=new Wr,U[se]=Me),Me.getHandSpace()};function G(se){let Me=F.indexOf(se.inputSource);if(Me===-1)return;let be=U[Me];be!==void 0&&(be.update(se.inputSource,se.frame,d||l),be.dispatchEvent({type:se.type,data:se.inputSource}))}function te(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",te),r.removeEventListener("inputsourceschange",X);for(let se=0;se<U.length;se++){let Me=F[se];Me!==null&&(F[se]=null,U[se].disconnect(Me))}j=null,ie=null,S.reset();for(let se in x)delete x[se];if(e.setRenderTarget(D),_=null,m=null,y=null,r=null,C=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(M.width,M.height,!1),V!==null){let se=V.camera;se.fov=V.fov,se.zoom=V.zoom,se.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){a=se,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){c=se,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(se){d=se},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return y===null&&w&&(y=new XRWebGLBinding(r,t)),y},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(D=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",te),r.addEventListener("inputsourceschange",X),T.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(M),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,$e=null,De=null;T.depth&&(De=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=T.stencil?xi:fi,$e=T.stencil?_r:Kn);let rt={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};y=this.getBinding(),m=y.createProjectionLayer(rt),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new Dn(m.textureWidth,m.textureHeight,{format:ei,type:Rn,depthTexture:new Pi(m.textureWidth,m.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let be={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new Dn(_.framebufferWidth,_.framebufferHeight,{format:ei,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(c),ot.setContext(r),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function X(se){for(let Me=0;Me<se.removed.length;Me++){let be=se.removed[Me],$e=F.indexOf(be);$e>=0&&(F[$e]=null,U[$e].disconnect(be))}for(let Me=0;Me<se.added.length;Me++){let be=se.added[Me],$e=F.indexOf(be);if($e===-1){for(let rt=0;rt<U.length;rt++)if(rt>=F.length){F.push(be),$e=rt;break}else if(F[rt]===null){F[rt]=be,$e=rt;break}if($e===-1)break}let De=U[$e];De&&De.connect(be)}}function q(se,Me){Me===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(Me.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let Me=se.near,be=se.far;S.texture!==null&&(S.depthNear>0&&(Me=S.depthNear),S.depthFar>0&&(be=S.depthFar)),H.near=Z.near=k.near=Me,H.far=Z.far=k.far=be,(j!==H.near||ie!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),j=H.near,ie=H.far),H.layers.mask=se.layers.mask|6,k.layers.mask=H.layers.mask&-5,Z.layers.mask=H.layers.mask&-3;let $e=se.parent,De=H.cameras;q(H,$e);for(let rt=0;rt<De.length;rt++)q(De[rt],$e);H.projectionMatrix.copy(k.projectionMatrix),H.projectionMatrixInverse.copy(k.projectionMatrixInverse),V===null&&se.isPerspectiveCamera&&(V={camera:se,fov:se.fov,zoom:se.zoom}),B(se,H,$e)};function B(se,Me,be){be===null?se.matrix.copy(Me.matrixWorld):(se.matrix.copy(be.matrixWorld),se.matrix.invert(),se.matrix.multiply(Me.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(Me.projectionMatrix),se.projectionMatrixInverse.copy(Me.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=wo*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(se){u=se,m!==null&&(m.fixedFoveation=se),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=se)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(H)},this.getCameraTexture=function(se){return x[se]};let xe=null;function Pe(se,Me){if(p=Me.getViewerPose(d||l),g=Me,p!==null){let be=p.views;_!==null&&(e.setRenderTargetFramebuffer(C,_.framebuffer),e.setRenderTarget(C));let $e=!1;be.length!==H.cameras.length&&(H.cameras.length=0,$e=!0);for(let et=0;et<be.length;et++){let Et=be[et],qe=null;if(_!==null)qe=_.getViewport(Et);else{let mt=y.getViewSubImage(m,Et);qe=mt.viewport,et===0&&(e.setRenderTargetTextures(C,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(C))}let Ge=ee[et];Ge===void 0&&(Ge=new bn,Ge.layers.enable(et),Ge.viewport=new Vt,ee[et]=Ge),Ge.matrix.fromArray(Et.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Et.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(qe.x,qe.y,qe.width,qe.height),et===0&&(H.matrix.copy(Ge.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),$e===!0&&H.cameras.push(Ge)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){y=n.getBinding();let et=y.getDepthInformation(be[0]);et&&et.isValid&&et.texture&&S.init(et,r.renderState)}if(De&&De.includes("camera-access")&&w){e.state.unbindTexture(),y=n.getBinding();for(let et=0;et<be.length;et++){let Et=be[et].camera;if(Et){let qe=x[Et];qe||(qe=new ks,x[Et]=qe);let Ge=y.getCameraImage(Et);qe.sourceTexture=Ge}}}}for(let be=0;be<U.length;be++){let $e=F[be],De=U[be];$e!==null&&De!==void 0&&De.update($e,Me,d||l)}xe&&xe(se,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}let ot=new Vf;ot.setAnimationLoop(Pe),this.setAnimationLoop=function(se){xe=se},this.dispose=function(){}}},Aw=new Xt,Kf=new ut;Kf.set(-1,0,0,0,1,0,0,0,1);function Rw(i,e){function t(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function n(S,x){x.color.getRGB(S.fogColor.value,Ih(i)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function r(S,x,T,D,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?a(S,x):x.isMeshLambertMaterial?(a(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(a(S,x),y(S,x)):x.isMeshPhongMaterial?(a(S,x),p(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(a(S,x),m(S,x),x.isMeshPhysicalMaterial&&_(S,x,C)):x.isMeshMatcapMaterial?(a(S,x),g(S,x)):x.isMeshDepthMaterial?a(S,x):x.isMeshDistanceMaterial?(a(S,x),w(S,x)):x.isMeshNormalMaterial?a(S,x):x.isLineBasicMaterial?(l(S,x),x.isLineDashedMaterial&&c(S,x)):x.isPointsMaterial?u(S,x,T,D):x.isSpriteMaterial?d(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,t(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Tn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,t(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Tn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,t(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,t(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);let T=e.get(x),D=T.envMap,C=T.envMapRotation;D&&(S.envMap.value=D,S.envMapRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(C)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(Kf),S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,S.aoMapTransform))}function l(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform))}function c(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function u(S,x,T,D){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*T,S.scale.value=D*.5,x.map&&(S.map.value=x.map,t(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function p(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function y(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function m(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function _(S,x,T){S.ior.value=x.ior,x.diffuseRoughness>0&&(S.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Tn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.retroreflectivity>0&&(S.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=T.texture,S.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,S.specularIntensityMapTransform))}function g(S,x){x.matcap&&(S.matcap.value=x.matcap)}function w(S,x){let T=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(T.matrixWorld),S.nearDistance.value=T.shadow.camera.near,S.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Cw(i,e,t,n){let r={},a={};function l(T,D){let C=D.program;n.uniformBlockBinding(T,C,r[T.id])}function c(T,D){let C=r[T.id];C===void 0&&(g(T),C=u(T),r[T.id]=C,T.addEventListener("dispose",S));let U=D.program;n.updateUBOMapping(T,U);let F=e.render.frame;a[T.id]!==F&&(d(T),a[T.id]=F)}function u(T){let D=i.createBuffer(),C=T.__size,U=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,C,U),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function d(T){let D=r[T.id],C=T.uniforms,U=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let F=0,M=C.length;F<M;F++){let L=C[F];if(Array.isArray(L))for(let V=0,k=L.length;V<k;V++)p(L[V],F,V,U);else p(L,F,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,D,C,U){if(m(T,D,C,U)===!0){let F=T.__offset,M=T.value;if(Array.isArray(M)){let L=0;for(let V=0;V<M.length;V++){let k=M[V],Z=w(k,!0);y(k,T.__data,L),L+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else y(M,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}function y(T,D,C){typeof T=="number"||typeof T=="boolean"?D[C]=T:T.isMatrix3?(D[C]=T.elements[0],D[C+1]=T.elements[1],D[C+2]=T.elements[2],D[C+3]=0,D[C+4]=T.elements[3],D[C+5]=T.elements[4],D[C+6]=T.elements[5],D[C+7]=0,D[C+8]=T.elements[6],D[C+9]=T.elements[7],D[C+10]=T.elements[8],D[C+11]=0):ArrayBuffer.isView(T)?D.set(T.subarray(0,D.length-C),C):T.toArray(D,C)}function m(T,D,C,U){let F=T.value,M=D+"_"+C;if(Array.isArray(F)){U[M]===void 0&&(U[M]=[]);let L=U[M],V=!1;for(let k=0;k<F.length;k++)_(F[k],L,k)===!0&&(V=!0);return V}return _(F,U,M)}function _(T,D,C){if(D[C]===void 0)return typeof T=="number"||typeof T=="boolean"?D[C]=T:ArrayBuffer.isView(T)?D[C]=T.slice():D[C]=T.clone(),!0;{let U=D[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return D[C]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(U.equals(T)===!1)return U.copy(T),!0}}return!1}function g(T){let D=T.uniforms,C=0,U=16;for(let M=0,L=D.length;M<L;M++){let V=Array.isArray(D[M])?D[M]:[D[M]];for(let k=0,Z=V.length;k<Z;k++){let ee=V[k],H=Array.isArray(ee.value)?ee.value:[ee.value],j=Array.isArray(D[M])||Array.isArray(ee.value),ie=C;for(let te=0,X=H.length;te<X;te++){let q=H[te],B=w(q,j),xe=C%U,Pe=xe%B.boundary,ot=xe+Pe;C+=Pe,ot!==0&&U-ot<B.storage&&(C+=U-ot),te===0&&(ie=C),C+=B.storage}let G=ee.type==="int"?Int32Array:ee.type==="uint"?Uint32Array:Float32Array;ee.__data=new G((C-ie)/Float32Array.BYTES_PER_ELEMENT),ee.__offset=ie}}let F=C%U;return F>0&&(C+=U-F),T.__size=C,T.__cache={},this}function w(T,D){let C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=16,C.storage=48):T.isMatrix4?(C.boundary=16,C.storage=64):T.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(C.boundary=16,C.storage=T.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",T),D===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function S(T){let D=T.target;D.removeEventListener("dispose",S),i.deleteBuffer(r[D.id]),delete r[D.id],delete a[D.id]}function x(){for(let T in r)i.deleteBuffer(r[T]);r={},a={}}return{bind:l,update:c,dispose:x}}var Pw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function Iw(){return yi===null&&(yi=new Co(Pw,16,16,qi,Qn),yi.name="DFG_LUT",yi.minFilter=wn,yi.magFilter=wn,yi.wrapS=hi,yi.wrapT=hi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Vl=class{constructor(e={}){let{canvas:t=cf(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:m=!1,outputBufferType:_=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=l;let w=_,S=new Set([rl,il,nl]),x=new Set([Rn,Kn,ns,_r,el,tl]),T=new Uint32Array(4),D=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,F=null,M=[],L=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,Z=!1,ee=null,H=null,j=null,ie=null;this._outputColorSpace=_n;let G=0,te=0,X=null,q=-1,B=null,xe=new Vt,Pe=new Vt,ot=null,se=new gt(0),Me=0,be=t.width,$e=t.height,De=1,rt=null,kt=null,et=new Vt(0,0,be,$e),Et=new Vt(0,0,be,$e),qe=!1,Ge=new Gi,mt=new Po,Qe=!1,Rt=!1,wt=new Xt,Qt=new Q,Fe=new Vt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function on(){return X===null?De:1}let $=n;function yn(P,W){return t.getContext(P,W)}let Pt,Ot,Ie,Jt,st,tt,N,R,K,pe,ue,me,we,oe,ce,Ce,Ve,z,le,ge,Ae,Ne,Ue;try{let P={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),$===null){let W="webgl2";if($=yn(W,P),$===null)throw yn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(P){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),lt("WebGLRenderer: "+P.message),P}function nt(){Pt=new VM($),Pt.init(),Ae=new ww($,Pt),Ot=new IM($,Pt,e,Ae),Ie=new Mw($,Pt),Ot.reversedDepthBuffer&&m&&Ie.buffers.depth.setReversed(!0),H=$.createFramebuffer(),j=$.createFramebuffer(),ie=$.createFramebuffer(),Jt=new XM($),st=new lw,tt=new bw($,Pt,Ie,st,Ot,Ae,Jt),N=new GM(k),R=new Wx($),Ne=new CM($,R),K=new HM($,R,Jt,Ne),pe=new qM($,K,R,Ne,Jt),z=new $M($,Ot,tt),ce=new LM(st),ue=new ow(k,N,Pt,Ot,Ne,ce),me=new Rw(k,st),we=new hw,oe=new gw(Pt),Ve=new RM(k,N,Ie,pe,g,u),Ce=new Sw(k,pe,Ot),Ue=new Cw($,Jt,Ot,Ie),le=new PM($,Pt,Jt),ge=new WM($,Pt,Jt),Jt.programs=ue.programs,k.capabilities=Ot,k.extensions=Pt,k.properties=st,k.renderLists=we,k.shadowMap=Ce,k.state=Ie,k.info=Jt}w!==Rn&&(V=new JM(w,t.width,t.height,c,r,a));let _e=new Xh(k,$);this.xr=_e,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let P=Pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(P){P===void 0||P===De||(De=P,this.setSize(be,$e,!1))},this.getSize=function(P){return P.set(be,$e)},this.setSize=function(P,W,ae=!0){if(_e.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}be=P,$e=W,t.width=Math.floor(P*De),t.height=Math.floor(W*De),ae===!0&&(t.style.width=P+"px",t.style.height=W+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(be*De,$e*De).floor()},this.setDrawingBufferSize=function(P,W,ae){be=P,$e=W,De=ae,t.width=Math.floor(P*ae),t.height=Math.floor(W*ae),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(w===Rn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(xe)},this.getViewport=function(P){return P.copy(et)},this.setViewport=function(P,W,ae,ne){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,W,ae,ne),Ie.viewport(xe.copy(et).multiplyScalar(on()).round())},this.getScissor=function(P){return P.copy(Et)},this.setScissor=function(P,W,ae,ne){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,W,ae,ne),Ie.scissor(Pe.copy(Et).multiplyScalar(on()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(P){Ie.setScissorTest(qe=P)},this.setOpaqueSort=function(P){rt=P},this.setTransparentSort=function(P){kt=P},this.getClearColor=function(P){return P.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,ae=!0){let ne=0;if(P){let J=!1;if(X!==null){let Le=X.texture.format;J=S.has(Le)}if(J){let Le=X.texture.type,He=x.has(Le),Re=Ve.getClearColor(),Be=Ve.getClearAlpha(),Ze=Re.r,at=Re.g,_t=Re.b;He?(T[0]=Ze,T[1]=at,T[2]=_t,T[3]=Be,$.clearBufferuiv($.COLOR,0,T)):(D[0]=Ze,D[1]=at,D[2]=_t,D[3]=Be,$.clearBufferiv($.COLOR,0,D))}else ne|=$.COLOR_BUFFER_BIT}W&&(ne|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&$.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),ee=P},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),V!==null&&V.dispose(),Ve.dispose(),we.dispose(),oe.dispose(),tt.dispose(),st.dispose(),N.dispose(),pe.dispose(),K.dispose(),Ne.dispose(),Ue.dispose(),ue.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",os),_e.removeEventListener("sessionend",Mi),dn.stop()};function dt(P){P.preventDefault(),Rh("WebGLRenderer: Context Lost."),Z=!0}function Je(){Rh("WebGLRenderer: Context Restored."),Z=!1;let P=Jt.autoReset,W=Ce.enabled,ae=Ce.autoUpdate,ne=Ce.needsUpdate,J=Ce.type;nt(),Jt.autoReset=P,Ce.enabled=W,Ce.autoUpdate=ae,Ce.needsUpdate=ne,Ce.type=J}function Oe(P){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ft(P){let W=P.target;W.removeEventListener("dispose",ft),Bt(W)}function Bt(P){Un(P),st.remove(P)}function Un(P){let W=st.get(P).programs;W!==void 0&&(W.forEach(function(ae){ue.releaseProgram(ae)}),(P.isShaderMaterial||P.isNodeMaterial)&&ue.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,ae,ne,J,Le){W===null&&(W=je);let He=J.isMesh&&J.matrixWorld.determinantAffine()<0,Re=ql(P,W,ae,ne,J);Ie.setMaterial(ne,He);let Be=ae.index,Ze=1;if(ne.wireframe===!0){if(Be=K.getWireframeAttribute(ae),Be===void 0)return;Ze=2}let at=ae.drawRange,_t=ae.attributes.position,Ye=at.start*Ze,ht=(at.start+at.count)*Ze;Le!==null&&(Ye=Math.max(Ye,Le.start*Ze),ht=Math.min(ht,(Le.start+Le.count)*Ze)),Be!==null?(Ye=Math.max(Ye,0),ht=Math.min(ht,Be.count)):_t!=null&&(Ye=Math.max(Ye,0),ht=Math.min(ht,_t.count));let Ht=ht-Ye;if(Ht<0||Ht===1/0)return;Ne.setup(J,ne,Re,ae,Be);let ze,Ft=le;if(Be!==null&&(ze=R.get(Be),Ft=ge,Ft.setIndex(ze)),J.isMesh)ne.wireframe===!0?(Ie.setLineWidth(ne.wireframeLinewidth*on()),Ft.setMode($.LINES)):Ft.setMode($.TRIANGLES);else if(J.isLine){let en=ne.linewidth;en===void 0&&(en=1),Ie.setLineWidth(en*on()),J.isLineSegments?Ft.setMode($.LINES):J.isLineLoop?Ft.setMode($.LINE_LOOP):Ft.setMode($.LINE_STRIP)}else J.isPoints?Ft.setMode($.POINTS):J.isSprite&&Ft.setMode($.TRIANGLES);if(J.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let en=J._multiDrawStarts,Xe=J._multiDrawCounts,ln=J._multiDrawCount,Tt=Be?R.get(Be).bytesPerElement:1,ni=st.get(ne).currentProgram.getUniforms();for(let cn=0;cn<ln;cn++)ni.setValue($,"_gl_DrawID",cn),Ft.render(en[cn]/Tt,Xe[cn])}else if(J.isInstancedMesh)Ft.renderInstances(Ye,Ht,J.count);else if(ae.isInstancedBufferGeometry){let en=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Xe=Math.min(ae.instanceCount,en);Ft.renderInstances(Ye,Ht,Xe)}else Ft.render(Ye,Ht)};function Se(P,W,ae,ne){ee!==null&&P.isNodeMaterial&&ee.setObject(ne,P),Qe===!0&&ce.setState(P,ae,!1),P.transparent===!0&&P.side===_i&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,Zi(P,W,ne),P.side=Xi,P.needsUpdate=!0,Zi(P,W,ne),P.side=_i):Zi(P,W,ne)}this.compile=function(P,W,ae=null){ae===null&&(ae=P),ee!==null&&ee.renderStart(P,W,ae),F=oe.get(ae),F.init(W),L.push(F),ae.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(F.pushLight(J),J.castShadow&&F.pushShadow(J))}),P!==ae&&P.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(F.pushLight(J),J.castShadow&&F.pushShadow(J))}),F.setupLights(),ee!==null&&ee.updateLights(F.state.lightsArray),Rt=this.localClippingEnabled,Qe=ce.init(this.clippingPlanes,Rt),Qe===!0&&ce.setGlobalState(this.clippingPlanes,W),ee!==null&&Ce.render(F.state.shadowsArray,ae,W);let ne=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Le=J.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let Re=Le[He];Se(Re,ae,W,J),ne.add(Re)}else Se(Le,ae,W,J),ne.add(Le)}),F=L.pop(),ee!==null&&ee.renderEnd(),ne},this.compileAsync=function(P,W,ae=null){let ne=this.compile(P,W,ae);return new Promise(J=>{function Le(){if(ne.forEach(function(He){let Be=st.get(He).currentProgram;(Be===void 0||Be.isReady())&&ne.delete(He)}),ne.size===0){J(P);return}setTimeout(Le,10)}Pt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let ye=null;function ti(P){ye&&ye(P)}function os(){dn.stop()}function Mi(){dn.start()}let dn=new Vf;dn.setAnimationLoop(ti),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(P){ye=P,_e.setAnimationLoop(P),P===null?dn.stop():dn.start()},_e.addEventListener("sessionstart",os),_e.addEventListener("sessionend",Mi),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;ee!==null&&ee.renderStart(P,W);let ae=_e.enabled===!0&&_e.isPresenting===!0,ne=V!==null&&(X===null||ae)&&V.begin(k,X);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(W),W=_e.getCamera()),P.isScene===!0&&P.onBeforeRender(k,P,W,X),F=oe.get(P,L.length),F.init(W),F.state.textureUnits=tt.getTextureUnits(),L.push(F),wt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?mt.setFromArrayCamera(W):Ge.setFromProjectionMatrix(wt,Vn,W.reversedDepth),Rt=this.localClippingEnabled,Qe=ce.init(this.clippingPlanes,Rt),U=we.get(P,M.length),U.init(),M.push(U),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let He=k.xr.getDepthSensingMesh();He!==null&&ls(He,W,-1/0,k.sortObjects)}ls(P,W,0,k.sortObjects),U.finish(),ee!==null&&ee.updateLights(F.state.lightsArray),k.sortObjects===!0&&U.sort(rt,kt),un=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,un&&Ve.addToRenderList(U,P),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&ce.beginShadows();let J=F.state.shadowsArray;if(Ce.render(J,P,W),Qe===!0&&ce.endShadows(),(ne&&V.hasRenderPass())===!1){let He=U.opaque,Re=U.transmissive;if(F.setupLights(),W.isArrayCamera){let Be=W.cameras;if(Re.length>0)for(let Ze=0,at=Be.length;Ze<at;Ze++){let _t=Be[Ze];Ji(He,Re,P,_t)}un&&Ve.render(P);for(let Ze=0,at=Be.length;Ze<at;Ze++){let _t=Be[Ze];On(U,P,_t,_t.viewport)}}else Re.length>0&&Ji(He,Re,P,W),un&&Ve.render(P),On(U,P,W)}X!==null&&te===0&&(tt.updateMultisampleRenderTarget(X),tt.updateRenderTargetMipmap(X)),ne&&V.end(k),P.isScene===!0&&P.onAfterRender(k,P,W),Ne.resetDefaultState(),q=-1,B=null,L.pop(),L.length>0?(F=L[L.length-1],tt.setTextureUnits(F.state.textureUnits),Qe===!0&&ce.setGlobalState(k.clippingPlanes,F.state.camera)):F=null,M.pop(),M.length>0?U=M[M.length-1]:U=null,ee!==null&&ee.renderEnd()};function ls(P,W,ae,ne){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)F.pushLight(P),P.castShadow&&F.pushShadow(P);else if(P.isSprite){let He=W.isArrayCamera?mt:Ge;if(!P.frustumCulled||P.intersectsFrustum(He)){ne&&Fe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(wt);let Re=pe.update(P),Be=P.material;Be.visible&&U.push(P,Re,Be,ae,Fe.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let He=W.isArrayCamera?mt:Ge;if(!P.frustumCulled||P.intersectsFrustum(He)){let Re=pe.update(P),Be=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Fe.copy(P.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Fe.copy(Re.boundingSphere.center)),Fe.applyMatrix4(P.matrixWorld).applyMatrix4(wt)),Array.isArray(Be)){let Ze=Re.groups;for(let at=0,_t=Ze.length;at<_t;at++){let Ye=Ze[at],ht=Be[Ye.materialIndex];ht&&ht.visible&&U.push(P,Re,ht,ae,Fe.z,Ye,W)}}else Be.visible&&U.push(P,Re,Be,ae,Fe.z,null,W)}}}let Le=P.children;for(let He=0,Re=Le.length;He<Re;He++)ls(Le[He],W,ae,ne)}function On(P,W,ae,ne){let{opaque:J,transmissive:Le,transparent:He}=P;F.setupLightsView(ae),Qe===!0&&ce.setGlobalState(k.clippingPlanes,ae),ne&&Ie.viewport(xe.copy(ne)),J.length>0&&xr(J,W,ae),Le.length>0&&xr(Le,W,ae),He.length>0&&xr(He,W,ae),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Ji(P,W,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[ne.id]===void 0){let Ye=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[ne.id]=new Dn(1,1,{generateMipmaps:!0,type:Ye?Qn:Rn,minFilter:gr,samples:Math.max(4,Ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Le=F.state.transmissionRenderTarget[ne.id],He=ne.viewport||xe;Le.setSize(He.z*k.transmissionResolutionScale,He.w*k.transmissionResolutionScale);let Re=k.getRenderTarget(),Be=k.getActiveCubeFace(),Ze=k.getActiveMipmapLevel();k.setRenderTarget(Le),k.getClearColor(se),Me=k.getClearAlpha(),Me<1&&k.setClearColor(16777215,.5),k.clear(),un&&Ve.render(ae);let at=k.toneMapping;k.toneMapping=vi;let _t=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),F.setupLightsView(ne),Qe===!0&&ce.setGlobalState(k.clippingPlanes,ne),xr(P,ae,ne),tt.updateMultisampleRenderTarget(Le),tt.updateRenderTargetMipmap(Le),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ht=0,Ht=W.length;ht<Ht;ht++){let ze=W[ht],{object:Ft,geometry:en,material:Xe,group:ln}=ze;if(Xe.side===_i&&Ft.layers.test(ne.layers)){let Tt=Xe.side;Xe.side=Tn,Xe.needsUpdate=!0,da(Ft,ae,ne,en,Xe,ln),Xe.side=Tt,Xe.needsUpdate=!0,Ye=!0}}Ye===!0&&(tt.updateMultisampleRenderTarget(Le),tt.updateRenderTargetMipmap(Le))}k.setRenderTarget(Re,Be,Ze),k.setClearColor(se,Me),_t!==void 0&&(ne.viewport=_t),k.toneMapping=at}function xr(P,W,ae){let ne=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Le=P.length;J<Le;J++){let He=P[J],{object:Re,geometry:Be,group:Ze}=He,at=He.material;at.allowOverride===!0&&ne!==null&&(at=ne),Re.layers.test(ae.layers)&&da(Re,W,ae,Be,at,Ze)}}function da(P,W,ae,ne,J,Le){ee!==null&&J.isNodeMaterial&&ee.setObject(P,J),P.onBeforeRender(k,W,ae,ne,J,Le),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(k,W,ae,ne,P,Le),J.transparent===!0&&J.side===_i&&J.forceSinglePass===!1?(J.side=Tn,J.needsUpdate=!0,k.renderBufferDirect(ae,W,ne,J,P,Le),J.side=Xi,J.needsUpdate=!0,k.renderBufferDirect(ae,W,ne,J,P,Le),J.side=_i):k.renderBufferDirect(ae,W,ne,J,P,Le),P.onAfterRender(k,W,ae,ne,J,Le)}function Bn(P){let W=0;for(let ae of P)ae.texture!==null&&W++;return W}function Zi(P,W,ae){W.isScene!==!0&&(W=je);let ne=st.get(P),J=F.state.lights,Le=F.state.shadowsArray,He=J.state.version,Re=ue.getParameters(P,J.state,Le,W,ae,F.state.lightProbeGridArray),Be=ue.getProgramCacheKey(Re),Ze=ne.programs;ne.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,ne.fog=W.fog;let at=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ne.envMap=N.get(P.envMap||ne.environment,at),ne.envMapRotation=ne.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Ze===void 0&&(P.addEventListener("dispose",ft),Ze=new Map,ne.programs=Ze,ne.programVariants=new Map);let _t=Ze.get(Be);if(_t!==void 0){if(ne.currentProgram===_t&&ne.lightsStateVersion===He)return Sr(P,Re),_t}else Re.uniforms=ue.getUniforms(P),ee!==null&&P.isNodeMaterial&&ee.build(P,ae,Re),P.onBeforeCompile(Re,k),_t=ue.acquireProgram(Re,Be),Ze.set(Be,_t),ne.uniforms=Re.uniforms;let Ye=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=ce.uniform),Sr(P,Re),ne.needsLights=Jl(P),ne.lightsStateVersion=He,ne.needsLights&&(Ye.ambientLightColor.value=J.state.ambient,Ye.sunLights.value=J.state.sun,Ye.sunLightShadows.value=J.state.sunShadow,Ye.directionalLights.value=J.state.directional,Ye.directionalLightShadows.value=J.state.directionalShadow,Ye.spotLights.value=J.state.spot,Ye.spotLightShadows.value=J.state.spotShadow,Ye.rectAreaLights.value=J.state.rectArea,Ye.ltc_1.value=J.state.rectAreaLTC1,Ye.ltc_2.value=J.state.rectAreaLTC2,Ye.pointLights.value=J.state.point,Ye.pointLightShadows.value=J.state.pointShadow,Ye.hemisphereLights.value=J.state.hemi,Ye.sunShadowMatrix.value=J.state.sunShadowMatrix,Ye.sunShadowCascade.value=J.state.sunShadowCascade,Ye.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ye.spotLightMatrix.value=J.state.spotLightMatrix,Ye.spotLightMap.value=J.state.spotLightMap,Ye.pointShadowMatrix.value=J.state.pointShadowMatrix),ne.numLightProbeGrids=Bn(F.state.lightProbeGridArray),ne.currentProgram=_t,ne.uniformsList=null,_t}function yr(P,W,ae,ne,J){let Le=st.get(P),He=Le.currentProgram.id+","+ne+","+J,Re=Le.programVariants.get(He);return Re===void 0?(Re=Zi(P,W,ae),Le.programVariants.set(He,Re)):(Le.currentProgram=Re,Le.uniformsList=null,Le.outputColorSpace=ne,Le.toneMapping=J),Re}function ji(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=rs.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Sr(P,W){let ae=st.get(P);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function ql(P,W,ae,ne,J){W.isScene!==!0&&(W=je),tt.resetTextureUnits();let Le=W.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?W.environment:null,Re=X===null?k.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:bt.workingColorSpace,Be=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ze=N.get(ne.envMap||He,Be),at=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,_t=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!ae.morphAttributes.position,ht=!!ae.morphAttributes.normal,Ht=!!ae.morphAttributes.color,ze=vi;ne.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ze=k.toneMapping);let Ft=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,en=Ft!==void 0?Ft.length:0,Xe=st.get(ne),ln=F.state.lights;if(Qe===!0&&(Rt===!0||P!==B)){let It=P===B&&ne.id===q;ce.setState(ne,P,It)}let Tt=!1,ni=!1;ne.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==ln.state.version||J.isBatchedMesh&&Xe.batching===!1||!J.isBatchedMesh&&Xe.batching===!0||J.isBatchedMesh&&Xe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Xe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Xe.instancing===!1||!J.isInstancedMesh&&Xe.instancing===!0||J.isSkinnedMesh&&Xe.skinning===!1||!J.isSkinnedMesh&&Xe.skinning===!0||J.isInstancedMesh&&Xe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Xe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Xe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Xe.instancingMorph===!1&&J.morphTexture!==null||Xe.envMap!==Ze||ne.fog===!0&&Xe.fog!==Le||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ce.numPlanes||Xe.numIntersection!==ce.numIntersection)||Xe.vertexAlphas!==at||Xe.vertexTangents!==_t||Xe.morphTargets!==Ye||Xe.morphNormals!==ht||Xe.morphColors!==Ht||Xe.morphTargetsCount!==en||Xe.numLightProbeGrids!==Bn(F.state.lightProbeGridArray)?Tt=!0:(Xe.outputColorSpace!==Re||Xe.toneMapping!==ze)&&(ni=!0):(Tt=!0,Xe.__version=ne.version);let cn=Xe.currentProgram;(Tt===!0||ni===!0)&&(cn=ni===!0?yr(ne,W,J,Re,ze):Zi(ne,W,J),ee&&ne.isNodeMaterial&&ee.onUpdateProgram(ne,cn,Xe));let Di=!1,ii=!1,ri=!1,E=cn.getUniforms(),pt=Xe.uniforms;if(Ie.useProgram(cn.program)&&(Di=!0,ii=!0,ri=!0),ne.id!==q&&(q=ne.id,ii=!0),Di||B!==P){Ie.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),E.setValue($,"projectionMatrix",P.projectionMatrix),E.setValue($,"viewMatrix",P.matrixWorldInverse);let zt=E.map.cameraPosition;zt!==void 0&&zt.setValue($,Qt.setFromMatrixPosition(P.matrixWorld)),Ot.logarithmicDepthBuffer&&E.setValue($,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&E.setValue($,"isOrthographic",P.isOrthographicCamera===!0),B!==P&&(B=P,ii=!0,ri=!0)}if(Xe.needsLights&&(ln.state.sunShadowMap.length>0&&E.setValue($,"sunShadowMap",ln.state.sunShadowMap,tt),ln.state.directionalShadowMap.length>0&&E.setValue($,"directionalShadowMap",ln.state.directionalShadowMap,tt),ln.state.spotShadowMap.length>0&&E.setValue($,"spotShadowMap",ln.state.spotShadowMap,tt),ln.state.pointShadowMap.length>0&&E.setValue($,"pointShadowMap",ln.state.pointShadowMap,tt)),J.isSkinnedMesh){E.setOptional($,J,"bindMatrix"),E.setOptional($,J,"bindMatrixInverse");let It=J.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),E.setValue($,"boneTexture",It.boneTexture,tt))}J.isBatchedMesh&&(E.setOptional($,J,"batchingTexture"),E.setValue($,"batchingTexture",J._matricesTexture,tt),E.setOptional($,J,"batchingIdTexture"),E.setValue($,"batchingIdTexture",J._indirectTexture,tt),E.setOptional($,J,"batchingColorTexture"),J._colorsTexture!==null&&E.setValue($,"batchingColorTexture",J._colorsTexture,tt));let Cn=ae.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&z.update(J,ae,cn),(ii||Xe.receiveShadow!==J.receiveShadow)&&(Xe.receiveShadow=J.receiveShadow,E.setValue($,"receiveShadow",J.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&W.environment!==null&&(pt.envMapIntensity.value=W.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=Iw()),ii){if(E.setValue($,"toneMappingExposure",k.toneMappingExposure),Xe.needsLights&&Yl(pt,ri),Le&&ne.fog===!0&&me.refreshFogUniforms(pt,Le),me.refreshMaterialUniforms(pt,ne,De,$e,F.state.transmissionRenderTarget[P.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let It=C,zt=0;for(let kn of F.state.lightProbeGridArray)kn.texture!==null&&(It.textures[zt]=kn.texture,It.min[zt]=kn.boundingBox.min,It.max[zt]=kn.boundingBox.max,It.resolution[zt]=kn.resolution,It.intensity[zt]=kn.intensity,zt++);for(let kn in It)It[kn].length=zt;pt.probesSH.value=It.textures,pt.probesMin.value=It.min,pt.probesMax.value=It.max,pt.probesResolution.value=It.resolution,pt.probesIntensity.value=It.intensity}rs.upload($,ji(Xe),pt,tt)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(rs.upload($,ji(Xe),pt,tt),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&E.setValue($,"center",J.center),E.setValue($,"modelViewMatrix",J.modelViewMatrix),E.setValue($,"normalMatrix",J.normalMatrix),E.setValue($,"modelMatrix",J.matrixWorld),ne.uniformsGroups!==void 0){let It=ne.uniformsGroups;for(let zt=0,kn=It.length;zt<kn;zt++){let fa=It[zt];Ue.update(fa,cn),Ue.bind(fa,cn)}}return cn}function Yl(P,W){P.ambientLightColor.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Jl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(P,W,ae){let ne=st.get(P);ne.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),st.get(P.texture).__webglTexture=W,st.get(P.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let ae=st.get(P);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,ae=0){X=P,G=W,te=ae;let ne=null,J=!1,Le=!1;if(P){let Re=st.get(P);if(Re.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer($.FRAMEBUFFER,Re.__webglFramebuffer),xe.copy(P.viewport),Pe.copy(P.scissor),ot=P.scissorTest,Ie.viewport(xe),Ie.scissor(Pe),Ie.setScissorTest(ot),q=-1;return}else if(Re.__webglFramebuffer===void 0)tt.setupRenderTarget(P);else if(Re.__hasExternalTextures)tt.rebindTextures(P,st.get(P.texture).__webglTexture,st.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let at=P.depthTexture;if(Re.__boundDepthTexture!==at){if(at!==null&&st.has(at)&&(P.width!==at.image.width||P.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(P)}}let Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Le=!0);let Ze=st.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ze[W])?ne=Ze[W][ae]:ne=Ze[W],J=!0):P.samples>0&&tt.useMultisampledRTT(P)===!1?ne=st.get(P).__webglMultisampledFramebuffer:Array.isArray(Ze)?ne=Ze[ae]:ne=Ze,xe.copy(P.viewport),Pe.copy(P.scissor),ot=P.scissorTest}else xe.copy(et).multiplyScalar(De).round(),Pe.copy(Et).multiplyScalar(De).round(),ot=qe;if(ae!==0&&(ne=H),Ie.bindFramebuffer($.FRAMEBUFFER,ne)&&Ie.drawBuffers(P,ne),Ie.viewport(xe),Ie.scissor(Pe),Ie.setScissorTest(ot),J){let Re=st.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,ae)}else if(Le){let Re=W;for(let Be=0;Be<P.textures.length;Be++){let Ze=st.get(P.textures[Be]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Be,Ze.__webglTexture,ae,Re)}}else if(P!==null&&ae!==0){let Re=st.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Re.__webglTexture,ae)}q=-1};function cs(P){let W=st.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Ot.textureFormatReadable(P.format),W.__typeReadable=Ot.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,ae,ne,J,Le,He,Re=0){if(!(P&&P.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ze=Ie.getBoundFramebuffer($.READ_FRAMEBUFFER);Ie.bindFramebuffer($.READ_FRAMEBUFFER,Be);try{let at=P.textures[Re],_t=at.format,Ye=at.type;P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Re);let ht=cs(at);if(ht.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-ne&&ae>=0&&ae<=P.height-J&&$.readPixels(W,ae,ne,J,Ae.convert(_t),Ae.convert(Ye),Le)}finally{Ie.bindFramebuffer($.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,W,ae,ne,J,Le,He,Re=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be)if(W>=0&&W<=P.width-ne&&ae>=0&&ae<=P.height-J){let Ze=Ie.getBoundFramebuffer($.READ_FRAMEBUFFER);Ie.bindFramebuffer($.READ_FRAMEBUFFER,Be);let at=P.textures[Re],_t=at.format,Ye=at.type;P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Re);let ht=cs(at);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ht),$.bufferData($.PIXEL_PACK_BUFFER,Le.byteLength,$.STREAM_READ),$.readPixels(W,ae,ne,J,Ae.convert(_t),Ae.convert(Ye),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer($.READ_FRAMEBUFFER,Ze);let ze=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await uf($,ze,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ht),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Le),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ht),$.deleteSync(ze),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,ae=0){let ne=Math.pow(2,-ae),J=Math.floor(P.image.width*ne),Le=Math.floor(P.image.height*ne),He=W!==null?W.x:0,Re=W!==null?W.y:0;tt.setTexture2D(P,0),Ie.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,ae,0,0,He,Re,J,Le),Ie.unbindTexture()},this.copyTextureToTexture=function(P,W,ae=null,ne=null,J=0,Le=0){let He,Re,Be,Ze,at,_t,Ye,ht,Ht,ze=P.isCompressedTexture?P.mipmaps[Le]:P.image;if(ae!==null)He=ae.max.x-ae.min.x,Re=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,Ze=ae.min.x,at=ae.min.y,_t=ae.isBox3?ae.min.z:0;else{let E=Math.pow(2,-J);He=Math.floor(P.width*E),Re=Math.floor(P.height*E),P.isDataArrayTexture?Be=ze.depth:P.isData3DTexture?Be=Math.floor(ze.depth*E):Be=1,Ze=0,at=0,_t=0}ne!==null?(Ye=ne.x,ht=ne.y,Ht=ne.z):(Ye=0,ht=0,Ht=0);let Ft=Ae.convert(W.format),en=Ae.convert(W.type),Xe;W.isData3DTexture?(tt.setTexture3D(W,0),Xe=$.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(tt.setTexture2DArray(W,0),Xe=$.TEXTURE_2D_ARRAY):(tt.setTexture2D(W,0),Xe=$.TEXTURE_2D),Ie.activeTexture($.TEXTURE0),Ie.pixelStorei($.UNPACK_FLIP_Y_WEBGL,W.flipY),Ie.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ie.pixelStorei($.UNPACK_ALIGNMENT,W.unpackAlignment);let ln=Ie.getParameter($.UNPACK_ROW_LENGTH),Tt=Ie.getParameter($.UNPACK_IMAGE_HEIGHT),ni=Ie.getParameter($.UNPACK_SKIP_PIXELS),cn=Ie.getParameter($.UNPACK_SKIP_ROWS),Di=Ie.getParameter($.UNPACK_SKIP_IMAGES);Ie.pixelStorei($.UNPACK_ROW_LENGTH,ze.width),Ie.pixelStorei($.UNPACK_IMAGE_HEIGHT,ze.height),Ie.pixelStorei($.UNPACK_SKIP_PIXELS,Ze),Ie.pixelStorei($.UNPACK_SKIP_ROWS,at),Ie.pixelStorei($.UNPACK_SKIP_IMAGES,_t);let ii=P.isDataArrayTexture||P.isData3DTexture,ri=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let E=st.get(P),pt=st.get(W),Cn=st.get(E.__renderTarget),It=st.get(pt.__renderTarget);Ie.bindFramebuffer($.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ie.bindFramebuffer($.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let zt=0;zt<Be;zt++)ii&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,st.get(P).__webglTexture,J,_t+zt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,st.get(W).__webglTexture,Le,Ht+zt)),$.blitFramebuffer(Ze,at,Ze+He,at+Re,Ye,ht,Ye+He,ht+Re,$.DEPTH_BUFFER_BIT,$.NEAREST);Ie.bindFramebuffer($.READ_FRAMEBUFFER,null),Ie.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||st.has(P)){let E=st.get(P),pt=st.get(W);Ie.bindFramebuffer($.READ_FRAMEBUFFER,j),Ie.bindFramebuffer($.DRAW_FRAMEBUFFER,ie);for(let Cn=0;Cn<Be;Cn++)ii?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,E.__webglTexture,J,_t+Cn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,E.__webglTexture,J),ri?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,pt.__webglTexture,Le,Ht+Cn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,pt.__webglTexture,Le),J!==0?$.blitFramebuffer(Ze,at,Ze+He,at+Re,Ye,ht,Ye+He,ht+Re,$.COLOR_BUFFER_BIT,$.NEAREST):ri?$.copyTexSubImage3D(Xe,Le,Ye,ht,Ht+Cn,Ze,at,He,Re):$.copyTexSubImage2D(Xe,Le,Ye,ht,Ze,at,He,Re);Ie.bindFramebuffer($.READ_FRAMEBUFFER,null),Ie.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ri?P.isDataTexture||P.isData3DTexture?$.texSubImage3D(Xe,Le,Ye,ht,Ht,He,Re,Be,Ft,en,ze.data):W.isCompressedArrayTexture?$.compressedTexSubImage3D(Xe,Le,Ye,ht,Ht,ze.width,ze.height,Be,Ft,ze.data):$.texSubImage3D(Xe,Le,Ye,ht,Ht,He,Re,Be,Ft,en,ze):P.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Le,Ye,ht,He,Re,Ft,en,ze.data):P.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Le,Ye,ht,ze.width,ze.height,Ft,ze.data):$.texSubImage2D($.TEXTURE_2D,Le,Ye,ht,He,Re,Ft,en,ze);Ie.pixelStorei($.UNPACK_ROW_LENGTH,ln),Ie.pixelStorei($.UNPACK_IMAGE_HEIGHT,Tt),Ie.pixelStorei($.UNPACK_SKIP_PIXELS,ni),Ie.pixelStorei($.UNPACK_SKIP_ROWS,cn),Ie.pixelStorei($.UNPACK_SKIP_IMAGES,Di),Le===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&$.generateMipmap(Xe),Ie.unbindTexture()},this.initRenderTarget=function(P){st.get(P).__webglFramebuffer===void 0&&tt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?tt.setTextureCube(P,0):P.isData3DTexture?tt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?tt.setTexture2DArray(P,0):tt.setTexture2D(P,0),Ie.unbindTexture()},this.resetState=function(){G=0,te=0,X=null,Ie.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function Lw(i,e,t,n=38){let r=new Uint16Array(e.buffer,e.byteOffset+t,3*i.nv),a=new Uint16Array(e.buffer,e.byteOffset+t+6*i.nv,3*i.nf),l=new Float32Array(3*i.nv),c=new Float32Array(3*i.nf),u=Array.from({length:i.nv},()=>[]),d=new Float32Array(9*i.nf),p=new Float32Array(9*i.nf),y=Math.cos(n*Math.PI/180);for(let g=0;g<l.length;g++)l[g]=i.lo[g%3]+i.step*r[g];let m=new Float32Array(i.nf);for(let g=0;g<i.nf;g++){let[w,S,x]=[a[3*g],a[3*g+1],a[3*g+2]].map(C=>3*C),T=[0,1,2].map(C=>l[S+C]-l[w+C]),D=[0,1,2].map(C=>l[x+C]-l[w+C]);c[3*g]=T[1]*D[2]-T[2]*D[1],c[3*g+1]=T[2]*D[0]-T[0]*D[2],c[3*g+2]=T[0]*D[1]-T[1]*D[0],m[g]=Math.hypot(c[3*g],c[3*g+1],c[3*g+2])||1e-12;for(let C=0;C<3;C++)u[a[3*g+C]].push(g)}for(let g=0;g<i.nf;g++)for(let w=0;w<3;w++){let S=a[3*g+w],x=0,T=0,D=0;for(let F of u[S])(c[3*F]*c[3*g]+c[3*F+1]*c[3*g+1]+c[3*F+2]*c[3*g+2])/(m[F]*m[g])>y&&(x+=c[3*F],T+=c[3*F+1],D+=c[3*F+2]);let C=Math.hypot(x,T,D)||1,U=9*g+3*w;d.set([l[3*S],l[3*S+1],l[3*S+2]],U),p.set([x/C,T/C,D/C],U)}let _=new Hn;return _.setAttribute("position",new Ln(d,3)),_.setAttribute("normal",new Ln(p,3)),_}var Dw=()=>{let i=new Jr;return i.moveTo(-.05,-.025),i.quadraticCurveTo(-.066,0,-.05,.025),i.lineTo(.1,.032),i.quadraticCurveTo(.15,0,.1,-.032),i.closePath(),new Js(i,8)},Xl=class{constructor(e,t,n,r){let a=this.R=new Vl({canvas:e,antialias:!0,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=fr,a.setPixelRatio(Math.min(devicePixelRatio||1,2));let l=this.S=new Ls;l.background=new gt("#ffffff"),l.fog=new Is("#ffffff",4.2,13),this.C=new bn(38,1,.05,40),this.C.up.set(0,0,1);let c=document.createElement("canvas");c.width=c.height=256;let u=c.getContext("2d");u.fillStyle="#eef1f4",u.fillRect(0,0,256,256),u.strokeStyle="#bcc7d3",u.lineWidth=3,u.strokeRect(0,0,256,256);let d=new Os(c);d.wrapS=d.wrapT=zr,d.repeat.set(90,90),d.colorSpace=_n,d.anisotropy=a.capabilities.getMaxAnisotropy(),this.floor=new vn(new dr(30,30),new jr({map:d,roughness:1,metalness:0})),this.floor.receiveShadow=!0,l.add(this.floor),l.add(new Ks("#ffffff","#b9c5d2",1.45)),this.sun=new Kr("#ffffff",2.5),this.sun.castShadow=!0;let p=this.sun.shadow;p.mapSize.set(2048,2048),Object.assign(p.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.5,far:7}),p.radius=5,p.bias=-4e-4,p.normalBias=.012,this.fill=new Kr("#ffffff",.75),l.add(this.sun,this.sun.target,this.fill,this.fill.target),this.bodies=Array.from({length:r},()=>{let x=new di;return l.add(x),x});let y={},m=0;for(let x of t){let T=y[x.color]??=new jr({color:new gt().setRGB(...x.color.map(C=>C>.5?Math.min(1,C*1.22):C),_n),roughness:x.color[0]>.5?.5:.62,metalness:.08}),D=new vn(Lw(x,n,m),T);m+=6*(x.nv+x.nf),D.castShadow=D.receiveShadow=!0,this.bodies[x.body].add(D)}this.prints=Array.from({length:36},()=>{let x=new vn(Dw(),new hr({color:"#1f6fd1",transparent:!0,opacity:0,depthWrite:!1}));return x.position.z=.002,x.visible=!1,x.born=-99,l.add(x),x}),this.next=0,this.air=[0,0];let _=new hr({color:"#d63c32",transparent:!0}),g=this.arrow=new di,w=new vn(new qr(.014,.014,.3,12),_),S=new vn(new zs(.045,.1,20),_);w.rotation.z=S.rotation.z=-Math.PI/2,w.position.x=-.25,S.position.x=-.05,g.add(w,S),g.visible=!1,l.add(g),this.pushed=-99,this.at=null,this.az=-Math.PI/2+.42,this.el=.17,this.far=1,this.low=0,this.top=20,this.size()}size(){let e=this.R.domElement,t=e.clientWidth||1,n=e.clientHeight||1;this.R.setSize(t,n,!1),this.C.aspect=t/n,this.C.setViewOffset(t,n,0,(this.low-this.top)/2,t,n),this.C.updateProjectionMatrix();let r=Math.max(.35,(n-this.low-this.top)/n),a=1.46/r,l=.95/Math.min(1.2,t/n);this.dist=Math.max(a,l)/2/Math.tan(this.C.fov*Math.PI/360)}lighter(){let e=this.R,t=e.getPixelRatio(),n=[1.5,1,.8].find(a=>a<t-.01),r=this.sun.shadow;return r.mapSize.x>1024&&(r.mapSize.set(1024,1024),r.map&&(r.map.dispose(),r.map=null),t<=1)?!0:n?(e.setPixelRatio(n),this.size(),!0):!1}push(e,t){this.arrow.rotation.z=e,this.pushed=t}clear(){this.at=null,this.prints.forEach(e=>{e.visible=!1}),this.air=[0,0]}draw(e,t,n){e.views();let{xpos:r,xquat:a}=e;for(let g=0;g<this.bodies.length;g++){let w=g+1,S=this.bodies[g];S.position.set(r[3*w],r[3*w+1],r[3*w+2]),S.quaternion.set(a[4*w+1],a[4*w+2],a[4*w+3],a[4*w])}let l=r[3],c=r[4];this.at||(this.at=[l,c]);let u=1-Math.exp(-3.5*n);this.at[0]+=u*(l-this.at[0]),this.at[1]+=u*(c-this.at[1]);let[d,p]=this.at,y=this.dist*this.far,m=.66;this.C.position.set(d+y*Math.cos(this.el)*Math.cos(this.az),p+y*Math.cos(this.el)*Math.sin(this.az),Math.max(.06,m+y*Math.sin(this.el))),this.C.lookAt(d,p,m),this.floor.position.set(Math.round(d*3)/3,Math.round(p*3)/3,0),this.sun.position.set(l-.7,c-.9,4.2),this.sun.target.position.set(l,c,.5),this.fill.position.copy(this.C.position),this.fill.target.position.set(d,p,.7),e.lifts().forEach((g,w)=>{if(g>.012)this.air[w]=1;else if(g<.002&&this.air[w]){this.air[w]=0;let S=this.bodies[e.walk.K.legs[w][5]],x=this.prints[this.next++%this.prints.length],T=S.quaternion;x.position.set(S.position.x,S.position.y,.002+1e-5*(this.next%50)),x.rotation.z=Math.atan2(2*(T.w*T.z+T.x*T.y),1-2*(T.y*T.y+T.z*T.z)),x.born=t,x.visible=!0}});for(let g of this.prints)if(g.visible){let w=t-g.born;g.material.opacity=.3*Math.max(0,1-w/30),w>30&&(g.visible=!1)}let _=t-this.pushed;if(this.arrow.visible=_<.8,_<.8){let g=this.bodies[0].position,w=Math.cos(this.arrow.rotation.z),S=Math.sin(this.arrow.rotation.z),x=.22-.1*Math.exp(-6*_);this.arrow.position.set(g.x-x*w,g.y-x*S,g.z+.12),this.arrow.children[0].material.opacity=Math.min(1,2*(.8-_))}this.R.render(this.S,this.C)}};var Ct=i=>document.getElementById(i),Fw=matchMedia("(hover: none)").matches,Yi=()=>performance.now()/1e3,Qf=13,qh=[];window.tmData=(i,e)=>{qh[i]=e};var Nw=i=>new Promise((e,t)=>{let n=document.createElement("script");n.src=`parts/${String(i).padStart(2,"0")}.js?v=939051b2`,n.onload=()=>{n.remove(),e()},n.onerror=()=>t(Error("A file could not be loaded.")),document.head.append(n)}),Uw=i=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t},$l=i=>{Ct("bar").firstChild.style.width=`${100*i}%`},$h=()=>new Promise(i=>setTimeout(i,30));async function Ow(){let i=0,e=0,t=async()=>{for(;i<Qf;)await Nw(i++),$l(.85*++e/Qf)};await Promise.all([t(),t(),t(),t()]),Ct("state").textContent="Starting the physics",await $h();let n=new Uint8Array(await new Response(new Blob(qh.map(Uw)).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=new DataView(n.buffer).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),l={};qh.length=0;let c=4+r;for(let[_,g]of a.files)l[_]=n.slice(c,c+g),c+=g;let u=_=>JSON.parse(new TextDecoder().decode(l[_]));$l(.9),await $h();let d=await Ou({wasmBinary:l["mujoco.wasm"]});$l(.96),await $h();let p=new La(u("policy.json"),l["policy.bin"],l["net.wasm"]),y=u("kin.json"),m=new Oa(d,new TextDecoder().decode(l["robot.xml"]),y,p);return $l(1),{sim:m,stage:new Xl(Ct("view"),u("mesh.json"),l["mesh.bin"],y.bodies.length),head:a}}var Yh=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${i}"/></svg>`,Jh={w:"M12 19V5M6 11l6-6 6 6",s:"M12 5v14M6 13l6 6 6-6",a:"M19 12H5M11 6l-6 6 6 6",d:"M5 12h14M13 6l6 6-6 6",q:"M20 18a8 8 0 0 0-8-10H5M10 3L5 8l5 5",e:"M4 18a8 8 0 0 1 8-10h7M14 3l5 5-5 5",r:"M12 16V4M7 9l5-5 5 5M5 20h14",f:"M12 4v12M7 11l5 5 5-5M5 20h14",t:"M18.500 4.500a2 2 0 1 0 .01 0M15 9.500l-5 4.500M10 14v7M10 14l4 2.500v4.500M15 9.500l-1 5",g:"M12 2.500a2 2 0 1 0 .01 0M12 7v7M12 14l-2.500 7M12 14l2.500 7M8.500 13l3.500-5 3.500 5",replay:"M5 5h2.6v14H5zM19 5v14L8.600 12z",rewind:"M12 5v14L2 12zM22 5v14L12 12z",pause:"M6 4h4.200v16H6zM13.800 4H18v16h-4.200z",play:"M7 4v16l13-8z",push:"M3 10h10V5l8 7-8 7v-5H3z",reset:"M12 5a7 7 0 1 1-6.700 5H2.900A9.300 9.300 0 1 0 12 2.700V0L6.500 3.900 12 7.800z"},Bw=[["q","Turn left","Turn"],["w","Walk forward",""],["e","Turn right","Turn"],["a","Step to the left",""],["s","Walk backward",""],["d","Step to the right",""]],kw=[["r","Body up","Up"],["t","Lean forward","Lean"],["f","Squat","Squat"],["g","Stand upright again","Upright"]],ep=[["replay","Replay","0","Everything again from the beginning, at the chosen tempo"],["rewind","Rewind","\u2190","Backwards through its own steps"],["pause","Pause","Space","Hold still, also in the middle of a step"],["play","Play","\u2192","Go on"],["push","Push","Enter","A push of 0.5 m/s from a random side"],["reset","Start over","\u232B","New start; the recording is deleted"]];Ct("walk").innerHTML=Bw.map(([i,e])=>`<button class="key" data-hold="${i}" title="${e}" aria-label="${e}">${Yh(Jh[i])}<b>${i.toUpperCase()}</b></button>`).join("");Ct("body").innerHTML=kw.map(([i,e,t])=>`<button class="key" data-hold="${i}" title="${e}" aria-label="${e}">${Yh(Jh[i])}<span>${t} <b>${i.toUpperCase()}</b></span></button>`).join("");var tp=([i,e,t,n])=>`<button class="act${i==="push"||i==="reset"?" mini":""}" data-tap="${i}" title="${n}" aria-label="${e}">${Yh(Jh[i])}<span>${e}</span><i>${t}</i></button>`;Ct("acts").innerHTML=ep.slice(0,4).map(tp).join("");Ct("more").innerHTML=`<div class="seg" role="group" aria-label="Tempo"><span>Tempo</span>${["1","\xBD","\xBC","\u215B"].map((i,e)=>`<button data-level="${e}" title="${e?`${1/Ba[e]} times slower`:"Normal speed"} (key ${e+1})">${i}\xD7</button>`).join("")}</div>`+ep.slice(4).map(tp).join("");var{sim:Ke,stage:fn,head:zw}=await Ow().catch(i=>(Ct("bar").hidden=!0,Ct("state").textContent=`This did not work: ${i.message} It needs a recent browser (Chrome, Edge, Firefox, or Safari 17).`,{}));if(Ke){let u=function(){Ke.reset(),fn.clear(),n=0,d(),i.size&&Ke.drive()},d=function(){let X=(B,xe)=>i.has(B)-i.has(xe),q=t?.5:1;Ke.sticks=[q*(i.has("w")-.7*i.has("s")),q*X("a","d"),q*X("q","e")],Ke.up=X("r","f"),Ke.bend=X("t","g"),document.querySelectorAll("[data-hold]").forEach(B=>B.classList.toggle("on",i.has(B.dataset.hold)))},F=function(){let X=Math.min(devicePixelRatio||1,2),q=S.clientWidth,B=S.clientHeight;(S.width!==Math.round(q*X)||S.height!==Math.round(B*X))&&(S.width=Math.round(q*X),S.height=Math.round(B*X)),x.setTransform(X,0,0,X,0,0),x.clearRect(0,0,q,B);let xe=Ke.walk,Pe=Me=>C+(q-C-10)*Me/D(),ot=(B-16)/2;x.fillStyle="#f1f4f8",x.beginPath(),x.roundRect(C,0,q-C-10,B-13,6),x.fill(),x.fillStyle="#dbe8f8",x.beginPath(),x.roundRect(C,0,Math.max(2,Pe(xe.end)-C),B-13,6),x.fill(),x.fillStyle="#5a6672",x.font="11px system-ui, sans-serif",x.textBaseline="middle",x.fillText("left",3,ot/2+2),x.fillText("right",3,1.5*ot+2);for(let Me of xe.swings)if(Me.a<xe.end){let be=Pe(Me.a),$e=Pe(Math.min(Me.b,xe.end));x.fillStyle=Me.a<=xe.t?"#1f6fd1":"#8db7ea",x.fillRect(be,3+Me.k*ot,Math.max(1,$e-be),ot-3)}if(xe.tape.length>1){x.strokeStyle="#16202b",x.globalAlpha=.55,x.lineWidth=1.2,x.beginPath();let Me=xe.tape.length,be=Math.max(1,Math.floor(Me/400));for(let $e=0;$e<Me;$e+=be){let[De,rt]=xe.tape[$e];x.lineTo(Pe(De),3+(B-19)*(1-(rt-.4)/.37))}x.stroke(),x.globalAlpha=1}let se=Pe(xe.t);x.fillStyle="#16202b",x.fillRect(se-1,0,2,B-12),x.beginPath(),x.arc(se,B-9,5.5,0,7),x.fill(),x.fillStyle="#5a6672",x.textAlign=se>q-90?"right":"left",x.fillText(`${xe.t.toFixed(1)} s`,se+(se>q-90?-11:11),B-6),x.textAlign="left"},V=function(X){let q=Ke.tempo(),B=Ba[Ke.level],xe=q<0;Ct("word").textContent=n?"It fell":Ke.hold?"Pause":Ke.goal!==null?xe?"Going back":"Going on":q?xe?"Rewind"+(B<1?`, ${1/B}\xD7 slower`:""):(Ke.mode==="tape"?"Replay":B<1?"Slow motion":"Play")+(B<1?`, ${1/B}\xD7 slower`:""):Ke.walk.t<=0&&Ke.walk.end>0?"At the beginning":"Pause";let Pe=n?"Starting again":Ke.one>.3?`on one foot for <b>${Ke.one.toFixed(1)} s</b>`:Ke.mode==="tape"?"Walk to take over from here":"&nbsp;";Ct("note").innerHTML!==Pe&&(Ct("note").innerHTML=Pe);let ot=n?"":Ke.hold?"pause":Ke.goal!==null?xe?"rewind":"play":Ke.stop?"pause":Ke.way<0?"rewind":"play";if(document.querySelectorAll("[data-tap]").forEach(se=>{se.classList.toggle("on",se.dataset.tap===ot),(se.dataset.tap==="replay"||se.dataset.tap==="rewind")&&(se.disabled=Ke.walk.end<=0)}),document.querySelectorAll("[data-level]").forEach(se=>se.classList.toggle("on",+se.dataset.level===Ke.level)),c.steps=Math.max(c.steps,Ke.walk.swings.filter(se=>se.b<Ke.walk.t).length),Ke.walk.r<-.05&&Ke.goal===null&&(c.back=(c.back||0)+X),Ke.mode==="tape"&&Ke.level>=1&&Ke.walk.r>.05&&(c.slow=(c.slow||0)+X),r<L.length&&(r<L.length&&L[r][1]()&&(r++,a=Yi()),r>=L.length&&(Ct("tip").hidden=!0,Z()),r<L.length)){let se=`<small>${r+1} of ${L.length}</small>${L[r][0]()}`;l!==se&&(l=se,Ct("tip").innerHTML=se)}},ee=function(){k&&parent.postMessage("turtlemimic:close","*")},i=new Set,e={replay(){Ke.walk.end>0&&(Ke.replay(),fn.clear())},rewind:()=>Ke.rewind(),pause:()=>Ke.pause(),play:()=>Ke.play(),push(){let X=2*Math.PI*Math.random();Ke.push(X),fn.push(X,Yi())},reset:u},t=!1,n=0,r=0,a=0,l="",c={steps:0},p=(X,q)=>{(q?!i.has(X):i.has(X))&&(q?i.add(X):i.delete(X),n?document.querySelectorAll("[data-hold]").forEach(B=>B.classList.toggle("on",i.has(B.dataset.hold))):(d(),q&&Ke.drive()))},y=X=>{(!n||X==="reset")&&e[X]()};document.querySelectorAll("[data-hold]").forEach(X=>{X.addEventListener("pointerdown",q=>{q.preventDefault(),X.setPointerCapture(q.pointerId),p(X.dataset.hold,!0)});for(let q of["pointerup","pointercancel","lostpointercapture"])X.addEventListener(q,()=>p(X.dataset.hold,!1));X.addEventListener("contextmenu",q=>q.preventDefault())}),document.querySelectorAll("[data-tap]").forEach(X=>X.addEventListener("click",()=>{y(X.dataset.tap),Ct("view").focus()})),document.querySelectorAll("[data-level]").forEach(X=>X.addEventListener("click",()=>{Ke.level=+X.dataset.level,Ct("view").focus()}));let m={Space:"pause",ArrowLeft:"rewind",ArrowRight:"play",Enter:"push",NumpadEnter:"push",Backspace:"reset",Digit0:"replay",Numpad0:"replay",Home:"replay"};addEventListener("keydown",X=>{if(X.ctrlKey||X.metaKey||X.altKey)return;let q=/^Key([QWEASDRFTG])$/.exec(X.code),B=/^(?:Digit|Numpad)([1-4])$/.exec(X.code);if(t=X.shiftKey,X.key==="Shift"&&d(),q)p(q[1].toLowerCase(),!0);else if(X.repeat&&!["ArrowUp","ArrowDown"].includes(X.code)){m[X.code]&&X.preventDefault();return}else if(m[X.code])y(m[X.code]);else if(B)Ke.level=B[1]-1;else if(X.code==="ArrowUp")Ke.level=Math.max(0,Ke.level-1);else if(X.code==="ArrowDown")Ke.level=Math.min(3,Ke.level+1);else if(X.code==="Escape"&&!document.fullscreenElement)ee();else return;X.preventDefault()}),addEventListener("keyup",X=>{let q=/^Key([QWEASDRFTG])$/.exec(X.code);t=X.shiftKey,q?p(q[1].toLowerCase(),!1):X.key==="Shift"&&d()}),addEventListener("blur",()=>{i.clear(),t=!1,d()});let _=Ct("view"),g=new Map,w=0;_.addEventListener("pointerdown",X=>{_.setPointerCapture(X.pointerId),g.set(X.pointerId,[X.clientX,X.clientY]),w=0}),_.addEventListener("pointermove",X=>{let q=g.get(X.pointerId);if(q)if(g.set(X.pointerId,[X.clientX,X.clientY]),g.size===1)fn.az-=.006*(X.clientX-q[0]),fn.el=Math.min(1.45,Math.max(-.05,fn.el+.005*(X.clientY-q[1])));else{let[B,xe]=[...g.values()],Pe=Math.hypot(B[0]-xe[0],B[1]-xe[1]);w&&(fn.far=Math.min(3,Math.max(.45,fn.far*w/Pe))),w=Pe}});for(let X of["pointerup","pointercancel"])_.addEventListener(X,q=>{g.delete(q.pointerId),w=0});_.addEventListener("wheel",X=>{X.preventDefault(),fn.far=Math.min(3,Math.max(.45,fn.far*Math.exp(.001*X.deltaY)))},{passive:!1});let S=Ct("tape"),x=S.getContext("2d"),T=!1,D=()=>Math.max(8,Ke.walk.end),C=34,U=X=>{let q=S.getBoundingClientRect();return(X.clientX-q.left-C)/(q.width-C-10)*D()};S.addEventListener("pointerdown",X=>{n||Ke.walk.end<=0||(S.setPointerCapture(X.pointerId),T=!0,Ke.seek(U(X)),c.drag=!0)}),S.addEventListener("pointermove",X=>{T&&Ke.seek(U(X))});for(let X of["pointerup","pointercancel"])S.addEventListener(X,()=>{T=!1});let M=(X,q)=>Fw?`<b>${q}</b>`:`<kbd>${X}</kbd>`,L=[[()=>`Hold ${M("W","\u2191")} to walk`,()=>c.steps>=3],[()=>Ke.stop&&Ke.still>.4&&Ke.one<.1?`Both feet are down. Press ${M("\u2192","Play")}, walk, and try again`:`Press ${M("Space","Pause")} to stop it in the middle of a step`,()=>Ke.one>1.5],[()=>`Press ${M("\u2190","Rewind")}: it goes back through its own steps`,()=>c.back>1.2],[()=>`Choose <b>\xBC\xD7</b> and press ${M("0","Replay")}: the same walk again, four times slower`,()=>c.slow>2],[()=>"Drag the timeline: the robot follows, forwards and backwards",()=>c.drag&&Ke.goal===null&&!T],[()=>`Now walk, squat, lean and ${M("Enter","push")} it as you like`,()=>Yi()-a>7]],k=window.parent!==window,Z=()=>{fn.low=Ct("ui").offsetHeight+6,fn.top=Ct("tip").hidden?innerWidth>1020?30:64:innerWidth>1020?88:134,document.body.style.setProperty("--low",fn.low+"px"),fn.size()};Ct("close").hidden=!k,Ct("close").onclick=ee,document.documentElement.requestFullscreen||(Ct("full").hidden=!0),Ct("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),_.focus()},addEventListener("fullscreenchange",()=>{Ct("full").textContent=document.fullscreenElement?"Leave full screen":"Full screen"}),zw.draft&&(Ct("draft").innerHTML="<em>Draft: an earlier policy</em>"),Ct("ui").hidden=Ct("tip").hidden=!1,Ct("load").style.opacity=0,setTimeout(()=>Ct("load").remove(),500),Z(),addEventListener("resize",Z),new ResizeObserver(Z).observe(Ct("ui")),_.focus(),a=Yi();let H=Yi(),j=0,ie=0,G=0,te=window.tm={sim:Ke,stage:fn,real:0,simulated:0,frames:0,busy:0};(function X(){requestAnimationFrame(X);let q=Yi(),B=Math.min(.25,q-H);if(H=q,document.hidden)return;j=Math.min(j+B,.25);let xe=0;for(;j>=.002;)if(j-=.002,xe++,n?Ke.limp():Ke.step()||(n=q,Ke.sticks=[0,0,0]),Yi()-q>.05){j=0;break}fn.draw(Ke,q,B),V(B),F(),n&&q-n>1.8&&u();let Pe=Yi()-q;te.real+=B,te.simulated+=.002*xe,te.frames++,te.busy+=Pe,ie+=B,++G===45&&(ie/G>.026&&te.real>3&&fn.lighter(),ie=G=0)})()}
})();