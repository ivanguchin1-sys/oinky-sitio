var Yd=Object.defineProperty;var vl=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Zd=(i,t)=>{for(var e in t)Yd(i,e,{get:t[e],enumerable:!0})};function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=ar("canvas");return i.style.display="block",i}function Dc(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function Iu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Iu(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Iu(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ti(...i){let t=i.join(" ");t in ph||(ph[t]=!0,jt(...i))}function Nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function Sl(i,t,e){return(1-e)*i+e*t}function nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function nf(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:be,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}function Rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Ql(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function vf(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ma),i.getVertexAttribute("position",l,ga),i.getVertexAttribute("position",c,xa);let h=vf(i,t,e,n,ma,ga,xa,Ph);if(h){let f=new Z;hr.getBarycoord(Ph,ma,ga,xa,f),s&&(i.getVertexAttribute("uv",o,_a),i.getVertexAttribute("uv",l,ya),i.getVertexAttribute("uv",c,va),h.uv=new _t().addScaledVector(_a,f.x).addScaledVector(ya,f.y).addScaledVector(va,f.z)),r&&(i.getVertexAttribute("uv1",o,_a),i.getVertexAttribute("uv1",l,ya),i.getVertexAttribute("uv1",c,va),h.uv1=new _t().addScaledVector(_a,f.x).addScaledVector(ya,f.y).addScaledVector(va,f.z)),a&&(i.getVertexAttribute("normal",o,Lh),i.getVertexAttribute("normal",l,Ch),i.getVertexAttribute("normal",c,Rh),h.normal=new Z().addScaledVector(Lh,f.x).addScaledVector(Ch,f.y).addScaledVector(Rh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Z,materialIndex:0};hr.getNormal(ma,ga,xa,u.normal),h.face=u,h.barycoord=f}return h}function Fh(i,t,e,n,s,r,a){let o=Kl.distanceSqToPoint(i);if(o<e){let l=new Z;Kl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Fc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Bh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function bf(i,t){let e=1-i;return e*e*t}function wf(i,t){return 2*(1-i)*i*t}function Tf(i,t){return i*i*t}function er(i,t,e,n){return bf(i,t)+wf(i,e)+Tf(i,n)}function Af(i,t){let e=1-i;return e*e*e*t}function Ef(i,t){let e=1-i;return 3*e*e*i*t}function Lf(i,t){return 3*(1-i)*i*i*t}function Cf(i,t){return i*i*i*t}function nr(i,t,e,n,s){return Af(i,t)+Ef(i,e)+Lf(i,n)+Cf(i,s)}function Rf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Uf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let p=i[u],x=i[u+1];p<o&&(o=p),x<l&&(l=x),p>h&&(h=p),x>f&&(f=x)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return wr(r,a,e,o,l,c,0),a}function Fu(i,t,e,n,s){let r;if(s===Xf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=zh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=zh(a/n|0,i[a],i[a+1],r);return r&&Ds(r,r.next)&&(Ar(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||De(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&zf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?If(i,n,s,r):Pf(i)){t.push(l.i,i.i,c.i),Ar(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Nf($i(i),t),wr(i,t,e,n,s,r,2)):a===2&&Df(i,t,e,n,s,r):wr($i(i),t,e,n,s,r,1);break}}}function Pf(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=p&&tr(s,o,r,l,a,c,x.x,x.y)&&De(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function If(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),x=Math.min(h,f,u),_=Math.max(o,l,c),m=Math.max(h,f,u),d=tc(p,x,t,e,n),M=tc(_,m,t,e,n),C=i.prevZ,S=i.nextZ;for(;C&&C.z>=d&&S&&S.z<=M;){if(C.x>=p&&C.x<=_&&C.y>=x&&C.y<=m&&C!==s&&C!==a&&tr(o,h,l,f,c,u,C.x,C.y)&&De(C.prev,C,C.next)>=0||(C=C.prevZ,S.x>=p&&S.x<=_&&S.y>=x&&S.y<=m&&S!==s&&S!==a&&tr(o,h,l,f,c,u,S.x,S.y)&&De(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;C&&C.z>=d;){if(C.x>=p&&C.x<=_&&C.y>=x&&C.y<=m&&C!==s&&C!==a&&tr(o,h,l,f,c,u,C.x,C.y)&&De(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=_&&S.y>=x&&S.y<=m&&S!==s&&S!==a&&tr(o,h,l,f,c,u,S.x,S.y)&&De(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Nf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ds(n,s)&&Qu(n,e,e.next,s)&&Tr(n,s)&&Tr(s,n)&&(t.push(n.i,e.i,s.i),Ar(e),Ar(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function Df(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gf(a,o)){let l=Bu(a,o);a=$i(a,a.next),l=$i(l,l.next),wr(a,t,e,n,s,r,0),wr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Uf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Fu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vf(c))}s.sort(Ff);for(let r=0;r<s.length;r++)e=Of(s[r],e);return e}function Ff(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Of(i,t){let e=Qf(i,t);if(!e)return t;let n=Bu(e,i);return $i(n,n.next),$i(e,e.next)}function Qf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ds(i,e))return e;do{if(Ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ou(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Tr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Bf(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Bf(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function zf(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kf(s)}function kf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ou(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function tr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ou(i,t,e,n,s,r,a,o)}function Gf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hf(i,t)&&(Tr(i,t)&&Tr(t,i)&&Wf(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ds(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ds(i,t){return i.x===t.x&&i.y===t.y}function Qu(i,t,e,n){let s=Ca(De(i,t,e)),r=Ca(De(i,t,n)),a=Ca(De(e,n,i)),o=Ca(De(e,n,t));return!!(s!==r&&a!==o||s===0&&La(i,e,t)||r===0&&La(i,n,t)||a===0&&La(e,i,n)||o===0&&La(e,t,n))}function La(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ca(i){return i>0?1:i<0?-1:0}function Hf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Wf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bu(i,t){let e=ec(i.i,i.x,i.y),n=ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zh(i,t,e,n){let s=ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function kh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Yf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Zf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gh(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function Gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ku(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Hh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Xh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function zc(i,t,e,n){let s=cp(n);switch(e){case Lc:return i*t;case Mo:return i*t/s.components*s.byteLength;case So:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case bo:return i*t*2/s.components*s.byteLength;case Cc:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case Qr:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Lo:return Math.max(i,16)*Math.max(t,8)/4;case To:case Eo:return Math.max(i,8)*Math.max(t,8)/2;case Co:case Ro:case Io:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Vr:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zo:case Jo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ko:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(i){switch(i){case xn:case wc:return{byteLength:1,components:1};case zs:case Tc:case Xn:return{byteLength:2,components:1};case yo:case vo:return{byteLength:2,components:4};case Wn:case _o:case En:return{byteLength:4,components:1};case Ac:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Kh,lc,jh,ji,tu,Qs,Ui,pn,An,ts,Bs,cc,hc,uc,eu,es,nu,iu,su,ru,au,ou,lu,cu,dc,fc,hu,uu,du,fu,pu,mu,gu,xu,_u,Fa,Oa,Qa,ws,Ba,za,ka,Va,pc,yu,vu,Nn,mc,gc,xc,_c,yc,vc,Mc,Sc,yi,Fi,Fr,Or,Ts,Cn,As,Ue,xo,bc,$e,Mu,vi,xn,wc,Tc,zs,_o,Wn,En,Xn,yo,vo,ns,Ac,Ec,Lc,Cc,qn,ei,ai,Mo,So,Oi,bo,wo,Qr,Br,zr,kr,To,Ao,Eo,Lo,Co,Ro,Po,Io,No,Vr,Do,Uo,Fo,Oo,Qo,Bo,zo,ko,Vo,Go,Ho,Wo,Xo,qo,Yo,Zo,Jo,$o,Ko,jo,Gr,tl,ir,Ga,Da,Yl,Zl,Jl,$l,Su,el,bu,Mi,Ze,sr,rr,be,Ua,wu,Tu,Au,Eu,Rc,Lu,Cu,Pc,Ic,Ru,Nc,Rn,Es,$d,ph,Ls,Du,ni,nn,Ml,Ha,_t,Pn,Z,bl,mh,Xt,wl,gh,xh,pe,cs,Wa,sf,Cs,rf,Al,Ke,we,Xa,Mn,or,qa,ye,hs,Qn,af,of,Ai,sa,_n,_h,yh,Gn,lr,lf,vh,us,ci,ra,Ys,cf,hf,Mh,Sh,bh,wh,uf,ds,El,Ll,Cl,un,Ee,df,Rs,Uu,Bn,Hi,Kt,sn,cr,zn,hi,Pl,ui,fs,ps,Th,Il,Nl,Dl,Ul,Fl,Ol,hr,ii,di,kn,aa,ms,gs,xs,Ei,Li,Wi,Zs,oa,la,Xi,ff,ze,ca,pf,gn,ur,dr,xe,mf,Js,Bl,gi,gf,Ln,zl,_s,yn,$s,Kn,ha,ua,He,kl,xf,_f,Vn,yf,si,fi,Vl,da,fa,fr,Ie,Ah,qi,pa,Eh,ma,ga,xa,Lh,Ch,Rh,_a,ya,va,Gl,Ma,Ph,Sa,se,pr,mr,ys,Ih,wa,Nh,Mf,Ks,js,Ps,Yi,Sf,Ta,Ri,Dh,Ya,Za,Uh,Kl,Aa,Ea,gr,xr,Zi,xi,_r,yr,Hn,Ji,Is,Sn,Ns,Ja,Oh,Qh,Hl,Wl,Xl,$a,vr,Ka,Mr,ja,Sr,to,br,jl,eo,ri,In,nc,vn,bn,qf,dn,Pi,Us,Er,Lr,zu,$f,Kf,fn,no,_i,io,so,Ii,ro,ao,oo,lo,wn,Ni,co,ho,uo,Cr,Di,fo,ic,po,Vu,Ki,pi,sc,Rr,Pr,Ir,ql,qh,Yh,mo,Pa,Ia,jn,Nr,Ci,Zh,Jh,hn,Dr,rc,Ur,Ms,Ss,Fs,go,Qc,ep,Bc,np,ip,sp,rp,ap,op,lp,Na,ac,Pe,ux,oc,$h,Os,Tn,kc=vl(()=>{Kh=0,lc=1,jh=2,ji=1,tu=2,Qs=3,Ui=0,pn=1,An=2,ts=0,Bs=1,cc=2,hc=3,uc=4,eu=5,es=100,nu=101,iu=102,su=103,ru=104,au=200,ou=201,lu=202,cu=203,dc=204,fc=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,xu=213,_u=214,Fa=0,Oa=1,Qa=2,ws=3,Ba=4,za=5,ka=6,Va=7,pc=0,yu=1,vu=2,Nn=0,mc=1,gc=2,xc=3,_c=4,yc=5,vc=6,Mc=7,Sc=300,yi=301,Fi=302,Fr=303,Or=304,Ts=1e3,Cn=1001,As=1002,Ue=1003,xo=1004,bc=1005,$e=1006,Mu=1007,vi=1008,xn=1009,wc=1010,Tc=1011,zs=1012,_o=1013,Wn=1014,En=1015,Xn=1016,yo=1017,vo=1018,ns=1020,Ac=35902,Ec=35899,Lc=1021,Cc=1022,qn=1023,ei=1026,ai=1027,Mo=1028,So=1029,Oi=1030,bo=1031,wo=1033,Qr=33776,Br=33777,zr=33778,kr=33779,To=35840,Ao=35841,Eo=35842,Lo=35843,Co=36196,Ro=37492,Po=37496,Io=37488,No=37489,Vr=37490,Do=37491,Uo=37808,Fo=37809,Oo=37810,Qo=37811,Bo=37812,zo=37813,ko=37814,Vo=37815,Go=37816,Ho=37817,Wo=37818,Xo=37819,qo=37820,Yo=37821,Zo=36492,Jo=36494,$o=36495,Ko=36283,jo=36284,Gr=36285,tl=36286,ir=2300,Ga=2301,Da=2302,Yl=2303,Zl=2400,Jl=2401,$l=2402,Su=3200,el=0,bu=1,Mi="",Ze="srgb",sr="srgb-linear",rr="linear",be="srgb",Ua=7680,wu=519,Tu=512,Au=513,Eu=514,Rc=515,Lu=516,Cu=517,Pc=518,Ic=519,Ru=35044,Nc="300 es",Rn=2e3,Es=2001;$d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($d.Float16Array=Float16Array);ph={},Ls=null;Du={[Fa]:Fa,[Qa]:ka,[Ba]:Ba,[ws]:za,[Oa]:Oa,[ka]:Qa,[Va]:Va,[za]:ws},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ml=Math.PI/180,Ha=180/Math.PI;_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==p||h!==x){let m=l*u+c*p+h*x+f*_;m<0&&(u=-u,p=-p,x=-x,_=-_,m=-m);let d=1-o;if(m<.9995){let M=Math.acos(m),C=Math.sin(M);d=Math.sin(d*M)/C,o=Math.sin(o*M)/C,l=l*d+u*o,c=c*d+p*o,h=h*d+x*o,f=f*d+_*o}else{l=l*d+u*o,c=c*d+p*o,h=h*d+x*o,f=f*d+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*p-c*u,t[e+1]=l*x+h*u+c*f-o*p,t[e+2]=c*x+h*p+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"YZX":this._x=u*h*f+c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f-u*p*x;break;case"XZY":this._x=u*h*f-c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f+u*p*x;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new Z,mh=new Pn,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],x=n[8],_=s[0],m=s[3],d=s[6],M=s[1],C=s[4],S=s[7],E=s[2],T=s[5],g=s[8];return r[0]=a*_+o*M+l*E,r[3]=a*m+o*C+l*T,r[6]=a*d+o*S+l*g,r[1]=c*_+h*M+f*E,r[4]=c*m+h*C+f*T,r[7]=c*d+h*S+f*g,r[2]=u*_+p*M+x*E,r[5]=u*m+p*C+x*T,r[8]=u*d+p*S+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,x=e*f+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new Xt,gh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe=nf();Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=ar("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sf=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};rf=0,Al=new Z,Ke=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=$e,a=vi,o=qn,l=xn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ks(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case As:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case As:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Sc;Ke.DEFAULT_ANISOTROPY=1;we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],x=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,S=(p+1)/2,E=(d+1)/2,T=(h+u)/4,g=(f+_)/4,b=(x+m)/4;return C>S&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=T/n,r=g/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qa=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,x,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,x,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=x,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,x=c*h,_=c*f;e[0]=u+_*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,x=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=x*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=x*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ai.crossVectors(n,_n),Ai.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ai.crossVectors(n,_n)),Ai.normalize(),sa.crossVectors(_n,Ai),s[0]=Ai.x,s[4]=sa.x,s[8]=_n.x,s[1]=Ai.y,s[5]=sa.y,s[9]=_n.y,s[2]=Ai.z,s[6]=sa.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],x=n[2],_=n[6],m=n[10],d=n[14],M=n[3],C=n[7],S=n[11],E=n[15],T=s[0],g=s[4],b=s[8],G=s[12],U=s[1],W=s[5],tt=s[9],O=s[13],$=s[2],K=s[6],at=s[10],j=s[14],et=s[3],X=s[7],it=s[11],gt=s[15];return r[0]=a*T+o*U+l*$+c*et,r[4]=a*g+o*W+l*K+c*X,r[8]=a*b+o*tt+l*at+c*it,r[12]=a*G+o*O+l*j+c*gt,r[1]=h*T+f*U+u*$+p*et,r[5]=h*g+f*W+u*K+p*X,r[9]=h*b+f*tt+u*at+p*it,r[13]=h*G+f*O+u*j+p*gt,r[2]=x*T+_*U+m*$+d*et,r[6]=x*g+_*W+m*K+d*X,r[10]=x*b+_*tt+m*at+d*it,r[14]=x*G+_*O+m*j+d*gt,r[3]=M*T+C*U+S*$+E*et,r[7]=M*g+C*W+S*K+E*X,r[11]=M*b+C*tt+S*at+E*it,r[15]=M*G+C*O+S*j+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],x=t[3],_=t[7],m=t[11],d=t[15],M=l*p-c*u,C=o*p-c*f,S=o*u-l*f,E=a*p-c*h,T=a*u-l*h,g=a*f-o*h;return e*(_*M-m*C+d*S)-n*(x*M-m*E+d*T)+s*(x*C-_*E+d*g)-r*(x*S-_*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],x=t[12],_=t[13],m=t[14],d=t[15],M=e*o-n*a,C=e*l-s*a,S=e*c-r*a,E=n*l-s*o,T=n*c-r*o,g=s*c-r*l,b=h*_-f*x,G=h*m-u*x,U=h*d-p*x,W=f*m-u*_,tt=f*d-p*_,O=u*d-p*m,$=M*O-C*tt+S*W+E*U-T*G+g*b;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/$;return t[0]=(o*O-l*tt+c*W)*K,t[1]=(s*tt-n*O-r*W)*K,t[2]=(_*g-m*T+d*E)*K,t[3]=(u*T-f*g-p*E)*K,t[4]=(l*U-a*O-c*G)*K,t[5]=(e*O-s*U+r*G)*K,t[6]=(m*S-x*g-d*C)*K,t[7]=(h*g-u*S+p*C)*K,t[8]=(a*tt-o*U+c*b)*K,t[9]=(n*U-e*tt-r*b)*K,t[10]=(x*T-_*S+d*M)*K,t[11]=(f*S-h*T-p*M)*K,t[12]=(o*G-a*W-l*b)*K,t[13]=(e*W-n*G+s*b)*K,t[14]=(_*C-x*E-m*M)*K,t[15]=(h*E-f*C+u*M)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,x=r*f,_=a*h,m=a*f,d=o*f,M=l*c,C=l*h,S=l*f,E=n.x,T=n.y,g=n.z;return s[0]=(1-(_+d))*E,s[1]=(p+S)*E,s[2]=(x-C)*E,s[3]=0,s[4]=(p-S)*T,s[5]=(1-(u+d))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(x+C)*g,s[9]=(m-M)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,f=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Rn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Rn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Es)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Rn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Rn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Es)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hs=new Z,Qn=new ye,af=new Z(0,0,0),of=new Z(1,1,1),Ai=new Z,sa=new Z,_n=new Z,_h=new ye,yh=new Pn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lf=0,vh=new Z,us=new Pn,ci=new ye,ra=new Z,Ys=new Z,cf=new Z,hf=new Pn,Mh=new Z(1,0,0),Sh=new Z(0,1,0),bh=new Z(0,0,1),wh={type:"added"},uf={type:"removed"},ds={type:"childadded",child:null},El={type:"childremoved",child:null},Ll=!0,Cl=!0,un=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Gn,n=new Pn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Xt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Ll,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ys,ra,this.up):ci.lookAt(ra,Ys,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ci),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),ds.child=t,this.dispatchEvent(ds),ds.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ll}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ll=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=t}};un.DEFAULT_UP=new Z(0,1,0);Ee=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=jd(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return pe.workingToColorSpace(sn.copy(this),t),Math.round(ce(sn.r*255,0,255))*65536+Math.round(ce(sn.g*255,0,255))*256+Math.round(ce(sn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ze){pe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Hi),Bn.s===0&&(Bn.h=Hi.h),Hi.s===0&&(Hi.h=Bn.h);let n=Sl(Bn.h,Hi.h,e),s=Sl(Bn.s,Hi.s,e),r=Sl(Bn.l,Hi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Kt;Kt.NAMES=Uu;cr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new Z,hi=new Z,Pl=new Z,ui=new Z,fs=new Z,ps=new Z,Th=new Z,Il=new Z,Nl=new Z,Dl=new Z,Ul=new we,Fl=new we,Ol=new we,hr=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),hi.subVectors(n,e),Pl.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(hi),l=zn.dot(Pl),c=hi.dot(hi),h=hi.dot(Pl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),hi.subVectors(t,e),zn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),Il.subVectors(t,n);let l=fs.dot(Il),c=ps.dot(Il);if(l<=0&&c<=0)return e.copy(n);Nl.subVectors(t,s);let h=fs.dot(Nl),f=ps.dot(Nl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(fs,a);Dl.subVectors(t,r);let p=fs.dot(Dl),x=ps.dot(Dl);if(x>=0&&p<=x)return e.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ps,o);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return Th.subVectors(r,s),o=(f-h)/(f-h+(p-x)),e.copy(s).addScaledVector(Th,o);let d=1/(m+_+u);return a=_*d,o=u*d,e.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),oa.subVectors(this.max,Zs),ms.subVectors(t.a,Zs),gs.subVectors(t.b,Zs),xs.subVectors(t.c,Zs),!Ql(ff,ms,gs,xs,oa)))return!1;Ei.subVectors(gs,ms),Li.subVectors(xs,gs),Wi.subVectors(ms,xs);let e=[0,-Ei.z,Ei.y,0,-Li.z,Li.y,0,-Wi.z,Wi.y,Ei.z,0,-Ei.x,Li.z,0,-Li.x,Wi.z,0,-Wi.x,-Ei.y,Ei.x,0,-Li.y,Li.x,0,-Wi.y,Wi.x,0];return Ql(e,ms,gs,xs,oa)?(la.crossVectors(Ei,Li),e=[la.x,la.y,la.z],Ql(e,ms,gs,xs,oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],kn=new Z,aa=new ii,ms=new Z,gs=new Z,xs=new Z,Ei=new Z,Li=new Z,Wi=new Z,Zs=new Z,oa=new Z,la=new Z,Xi=new Z,ff=[1,0,0,0,1,0,0,0,1];ze=new Z,ca=new _t,pf=0,gn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}},ur=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},dr=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},xe=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},mf=new ii,Js=new Z,Bl=new Z,gi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Bl)),this.expandByPoint(Js.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gf=0,Ln=new ye,zl=new un,_s=new Z,yn=new ii,$s=new ii,Kn=new Z,ha=new Z,ua=new Z,He=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?dr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,yn.min),ua.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(ha.addVectors(yn.min,$s.min),ua.addVectors(yn.max,$s.max),yn.expandByPoint(ha),yn.expandByPoint(ua)):(yn.expandByPoint($s.min),yn.expandByPoint($s.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kn.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Kn.add(_s)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new Z,l[G]=new Z;let h=new Z,f=new Z,u=new Z,p=new _t,x=new _t,_=new _t,m=new Z,d=new Z;function M(G,U,W){c[G]=c[U]=c[W]=1,h.fromBufferAttribute(n,G),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,W),p.fromBufferAttribute(r,G),x.fromBufferAttribute(r,U),_.fromBufferAttribute(r,W),f.sub(h),u.sub(h),x.sub(p),_.sub(p);let tt=1/(x.x*_.y-_.x*x.y);isFinite(tt)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(tt),d.copy(u).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(tt),o[G].add(m),o[U].add(m),o[W].add(m),l[G].add(d),l[U].add(d),l[W].add(d))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let G=0,U=C.length;G<U;++G){let W=C[G],tt=W.start,O=W.count;for(let $=tt,K=Math.min(t.count,tt+O);$<K;$+=3)M(t.getX($+0),t.getX($+1),t.getX($+2))}let S=new Z,E=new Z,T=new Z,g=new Z;function b(G){T.fromBufferAttribute(s,G),g.copy(T);let U=o[G];S.copy(U),S.sub(T.multiplyScalar(T.dot(U))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,U);let tt=E.dot(l[G])<0?-1:1;a.setXYZW(G,S.x,S.y,S.z,tt)}for(let G=0,U=n.count;G<U;++G)c[G]&&b(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)u[x++]=c[p++]}return new gn(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kl=new Z,xf=new Z,_f=new Xt,Vn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kl.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yf=0,si=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Bs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=fc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fi=new Z,Vl=new Z,da=new Z,fa=new Z,fr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vl.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),h=Math.abs(1-a*a),f,u,p,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vl).addScaledVector(da,u),p}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,_=e.y-a.y,m=e.z-a.z,d=n.x-a.x,M=n.y-a.y,C=n.z-a.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(h),g,b,G,U,W,tt,O,$,K,at,j,et;if(S>=E&&S>=T?(G=l,tt=f,K=x,et=d,l>=0?(g=c,b=h,U=u,W=p,O=_,$=m,at=M,j=C):(g=h,b=c,U=p,W=u,O=m,$=_,at=C,j=M)):E>=T?(G=c,tt=u,K=_,et=M,c>=0?(g=h,b=l,U=p,W=f,O=m,$=x,at=C,j=d):(g=l,b=h,U=f,W=p,O=x,$=m,at=d,j=C)):(G=h,tt=p,K=m,et=C,h>=0?(g=l,b=c,U=f,W=u,O=x,$=_,at=d,j=M):(g=c,b=l,U=u,W=f,O=_,$=x,at=M,j=d)),G===0)return null;let X=g/G,it=b/G,gt=1/G,At=U-X*tt,Ot=W-it*tt,ut=O-X*K,wt=$-it*K,rt=at-X*et,yt=j-it*et,A=rt*wt-yt*ut,D=At*yt-Ot*rt,P=ut*Ot-wt*At;if(s){if(A<0||D<0||P<0)return null}else if((A<0||D<0||P<0)&&(A>0||D>0||P>0))return null;let H=A+D+P;if(H===0)return null;let R=gt*(A*tt+D*K+P*et);return(H>0?R<0:R>0)?null:this.at(R/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ah=new ye,qi=new fr,pa=new gi,Eh=new Z,ma=new Z,ga=new Z,xa=new Z,Lh=new Z,Ch=new Z,Rh=new Z,_a=new _t,ya=new _t,va=new _t,Gl=new we,Ma=new we,Ph=new Z,Sa=new Z,se=class extends un{constructor(t=new He,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ma.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Gl.fromBufferAttribute(a[c],e),o?Ma.addScaledVector(Gl,f):Ma.addScaledVector(Gl.sub(n),f))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(pa.containsPoint(qi.origin)===!1&&(qi.intersectSphere(pa,Eh)===null||qi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,E=C;S<E;S+=3){let T=o.getX(S),g=o.getX(S+1),b=o.getX(S+2);s=ba(this,d,t,n,c,h,f,T,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,d=_;m<d;m+=3){let M=o.getX(m),C=o.getX(m+1),S=o.getX(m+2);s=ba(this,a,t,n,c,h,f,M,C,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,E=C;S<E;S+=3){let T=S,g=S+1,b=S+2;s=ba(this,d,t,n,c,h,f,T,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,d=_;m<d;m+=3){let M=m,C=m+1,S=m+2;s=ba(this,a,t,n,c,h,f,M,C,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};pr=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,h=Ue,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mr=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new ye,Ih=new ye,wa=[],Nh=new ii,Mf=new ye,Ks=new se,js=new gi,Ps=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Nh.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),js.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Ih.multiplyMatrices(n,ys),Ks.matrixWorld=Ih,Ks.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,Mo,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yi=new gi,Sf=new _t(.5,.5),Ta=new Z,Ri=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],x=r[8],_=r[9],m=r[10],d=r[11],M=r[12],C=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,d-x,E-M).normalize(),s[1].setComponents(c+a,p+h,d+x,E+M).normalize(),s[2].setComponents(c+o,p+f,d+_,E+C).normalize(),s[3].setComponents(c-o,p-f,d-_,E-C).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,d-m,E-S).normalize();else if(s[4].setComponents(c-l,p-u,d-m,E-S).normalize(),e===Rn)s[5].setComponents(c+l,p+u,d+m,E+S).normalize();else if(e===Es)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Sf.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new ye,Ya=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(Dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Za=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uh=new ye,Kl=new fr,Aa=new gi,Ea=new Z,gr=class extends un{constructor(t=new He,e=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Uh.copy(s).invert(),Kl.copy(t.ray).applyMatrix4(Uh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=u,_=p;x<_;x++){let m=c.getX(x);Ea.fromBufferAttribute(f,m),Fh(Ea,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=u,_=p;x<_;x++)Ea.fromBufferAttribute(f,x),Fh(Ea,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};xr=class extends Ke{constructor(t=[],e=yi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zi=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xi=class extends Ke{constructor(t,e,n=Wn,s,r,a,o=Ue,l=Ue,c,h=ei,f=1){if(h!==ei&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends xi{constructor(t,e=Wn,n=yi,s,r,a=Ue,o=Ue,l,c=ei){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function x(_,m,d,M,C,S,E,T,g,b,G){let U=S/g,W=E/b,tt=S/2,O=E/2,$=T/2,K=g+1,at=b+1,j=0,et=0,X=new Z;for(let it=0;it<at;it++){let gt=it*W-O;for(let At=0;At<K;At++){let Ot=At*U-tt;X[_]=Ot*M,X[m]=gt*C,X[d]=$,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[d]=T>0?1:-1,h.push(X.x,X.y,X.z),f.push(At/g),f.push(1-it/b),j+=1}}for(let it=0;it<b;it++)for(let gt=0;gt<g;gt++){let At=u+gt+K*it,Ot=u+gt+K*(it+1),ut=u+(gt+1)+K*(it+1),wt=u+(gt+1)+K*it;l.push(At,Ot,wt),l.push(Ot,ut,wt),et+=6}o.addGroup(p,et,G),p+=et,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ji=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Z,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Is=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,_=[],m=n/2,d=0;M(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(p,2));function M(){let S=new Z,E=new Z,T=0,g=(e-t)/n;for(let b=0;b<=r;b++){let G=[],U=b/r,W=U*(e-t)+t;for(let tt=0;tt<=s;tt++){let O=tt/s,$=O*l+o,K=Math.sin($),at=Math.cos($);E.x=W*K,E.y=-U*n+m,E.z=W*at,f.push(E.x,E.y,E.z),S.set(K,g,at).normalize(),u.push(S.x,S.y,S.z),p.push(O,1-U),G.push(x++)}_.push(G)}for(let b=0;b<s;b++)for(let G=0;G<r;G++){let U=_[G][b],W=_[G+1][b],tt=_[G+1][b+1],O=_[G][b+1];(t>0||G!==0)&&(h.push(U,W,O),T+=3),(e>0||G!==r-1)&&(h.push(W,tt,O),T+=3)}c.addGroup(d,T,0),d+=T}function C(S){let E=x,T=new _t,g=new Z,b=0,G=S===!0?t:e,U=S===!0?1:-1;for(let tt=1;tt<=s;tt++)f.push(0,m*U,0),u.push(0,U,0),p.push(.5,.5),x++;let W=x;for(let tt=0;tt<=s;tt++){let $=tt/s*l+o,K=Math.cos($),at=Math.sin($);g.x=G*at,g.y=m*U,g.z=G*K,f.push(g.x,g.y,g.z),u.push(0,U,0),T.x=K*.5+.5,T.y=at*.5*U+.5,p.push(T.x,T.y),x++}for(let tt=0;tt<s;tt++){let O=E+tt,$=W+tt;S===!0?h.push($,$+1,O):h.push($+1,$,O),b+=3}c.addGroup(d,b,S===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new ye;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new Z)}r[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends Ns{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Oh=new Z,Qh=new Z,Hl=new Fc,Wl=new Fc,Xl=new Fc,$a=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qh.subVectors(s[0],s[1]).add(s[0]),c=Qh);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Oh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),Hl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,_,m),Wl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,_,m),Xl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,_,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Wl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Xl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Hl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};vr=class extends Sn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends Sn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y),nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mr=class extends Sn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Sn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends Sn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Sn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y),er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Bh(o,l.x,c.x,h.x,f.x),Bh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:$a,CubicBezierCurve:vr,CubicBezierCurve3:Ka,EllipseCurve:Ns,LineCurve:Mr,LineCurve3:ja,QuadraticBezierCurve:Sr,QuadraticBezierCurve3:to,SplineCurve:br}),eo=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ri=class extends eo{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Mr(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sr(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new vr(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new br(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ns(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},In=class extends ri{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ri().fromJSON(s))}return this}};nc=class{static triangulate(t,e,n=2){return Rf(t,e,n)}},vn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kh(t),Vh(n,t);let a=t.length;e.forEach(kh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vh(n,e[l]);let o=nc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};bn=class i extends He{constructor(t=new In([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:qf,C,S=!1,E,T,g,b;if(d){C=d.getSpacedPoints(h),S=!0,u=!1;let w=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(h,w),T=new Z,g=new Z,b=new Z}u||(m=0,p=0,x=0,_=0);let G=o.extractPoints(c),U=G.shape,W=G.holes;!vn.isClockWise(U)&&(U=U.reverse());for(let w=0,I=W.length;w<I;w++){let N=W[w];vn.isClockWise(N)&&(W[w]=N.reverse())}function O(w){let N=10000000000000001e-36,z=w[0];for(let Y=1;Y<=w.length;Y++){let nt=Y%w.length,J=w[nt],Q=J.x-z.x,V=J.y-z.y,ft=Q*Q+V*V,F=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(z.x),Math.abs(z.y)),Wt=N*F*F;if(ft<=Wt){w.splice(nt,1),Y--;continue}z=J}}O(U),W.forEach(O);let $=W.length,K=U;for(let w=0;w<$;w++){let I=W[w];U=U.concat(I)}function at(w,I,N){return I||ee("ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(I,N)}let j=U.length;function et(w,I,N){let z,Y,nt,J=w.x-I.x,Q=w.y-I.y,V=N.x-w.x,ft=N.y-w.y,F=J*J+Q*Q,Wt=J*ft-Q*V;if(Math.abs(Wt)>Number.EPSILON){let Vt=Math.sqrt(F),ae=Math.sqrt(V*V+ft*ft),St=I.x-Q/Vt,ue=I.y+J/Vt,Ht=N.x-ft/ae,Jt=N.y+V/ae,L=((Ht-St)*ft-(Jt-ue)*V)/(J*ft-Q*V);z=St+J*L-w.x,Y=ue+Q*L-w.y;let y=z*z+Y*Y;if(y<=2)return new _t(z,Y);nt=Math.sqrt(y/2)}else{let Vt=!1;J>Number.EPSILON?V>Number.EPSILON&&(Vt=!0):J<-Number.EPSILON?V<-Number.EPSILON&&(Vt=!0):Math.sign(Q)===Math.sign(ft)&&(Vt=!0),Vt?(z=-Q,Y=J,nt=Math.sqrt(F)):(z=J,Y=Q,nt=Math.sqrt(F/2))}return new _t(z/nt,Y/nt)}let X=[];for(let w=0,I=K.length,N=I-1,z=w+1;w<I;w++,N++,z++)N===I&&(N=0),z===I&&(z=0),X[w]=et(K[w],K[N],K[z]);let it=[],gt,At=X.concat();for(let w=0,I=$;w<I;w++){let N=W[w];gt=[];for(let z=0,Y=N.length,nt=Y-1,J=z+1;z<Y;z++,nt++,J++)nt===Y&&(nt=0),J===Y&&(J=0),gt[z]=et(N[z],N[nt],N[J]);it.push(gt),At=At.concat(gt)}let Ot;if(m===0)Ot=vn.triangulateShape(K,W);else{let w=[],I=[];for(let N=0;N<m;N++){let z=N/m,Y=p*Math.cos(z*Math.PI/2),nt=x*Math.sin(z*Math.PI/2)+_;for(let J=0,Q=K.length;J<Q;J++){let V=at(K[J],X[J],nt);D(V.x,V.y,-Y),z===0&&w.push(V)}for(let J=0,Q=$;J<Q;J++){let V=W[J];gt=it[J];let ft=[];for(let F=0,Wt=V.length;F<Wt;F++){let Vt=at(V[F],gt[F],nt);D(Vt.x,Vt.y,-Y),z===0&&ft.push(Vt)}z===0&&I.push(ft)}}Ot=vn.triangulateShape(w,I)}let ut=Ot.length,wt=x+_;for(let w=0;w<j;w++){let I=u?at(U[w],At[w],wt):U[w];S?(g.copy(E.normals[0]).multiplyScalar(I.x),T.copy(E.binormals[0]).multiplyScalar(I.y),b.copy(C[0]).add(g).add(T),D(b.x,b.y,b.z)):D(I.x,I.y,0)}for(let w=1;w<=h;w++)for(let I=0;I<j;I++){let N=u?at(U[I],At[I],wt):U[I];S?(g.copy(E.normals[w]).multiplyScalar(N.x),T.copy(E.binormals[w]).multiplyScalar(N.y),b.copy(C[w]).add(g).add(T),D(b.x,b.y,b.z)):D(N.x,N.y,f/h*w)}for(let w=m-1;w>=0;w--){let I=w/m,N=p*Math.cos(I*Math.PI/2),z=x*Math.sin(I*Math.PI/2)+_;for(let Y=0,nt=K.length;Y<nt;Y++){let J=at(K[Y],X[Y],z);D(J.x,J.y,f+N)}for(let Y=0,nt=W.length;Y<nt;Y++){let J=W[Y];gt=it[Y];for(let Q=0,V=J.length;Q<V;Q++){let ft=at(J[Q],gt[Q],z);S?D(ft.x,ft.y+C[h-1].y,C[h-1].x+N):D(ft.x,ft.y,f+N)}}}rt(),yt();function rt(){let w=s.length/3;if(u){let I=0,N=j*I;for(let z=0;z<ut;z++){let Y=Ot[z];P(Y[2]+N,Y[1]+N,Y[0]+N)}I=h+m*2,N=j*I;for(let z=0;z<ut;z++){let Y=Ot[z];P(Y[0]+N,Y[1]+N,Y[2]+N)}}else{for(let I=0;I<ut;I++){let N=Ot[I];P(N[2],N[1],N[0])}for(let I=0;I<ut;I++){let N=Ot[I];P(N[0]+j*h,N[1]+j*h,N[2]+j*h)}}n.addGroup(w,s.length/3-w,0)}function yt(){let w=s.length/3,I=0;A(K,I),I+=K.length;for(let N=0,z=W.length;N<z;N++){let Y=W[N];A(Y,I),I+=Y.length}n.addGroup(w,s.length/3-w,1)}function A(w,I){let N=w.length;for(;--N>=0;){let z=N,Y=N-1;Y<0&&(Y=w.length-1);for(let nt=0,J=h+m*2;nt<J;nt++){let Q=j*nt,V=j*(nt+1),ft=I+z+Q,F=I+Y+Q,Wt=I+Y+V,Vt=I+z+V;H(ft,F,Wt,Vt)}}}function D(w,I,N){l.push(w),l.push(I),l.push(N)}function P(w,I,N){R(w),R(I),R(N);let z=s.length/3,Y=M.generateTopUV(n,s,z-3,z-2,z-1);B(Y[0]),B(Y[1]),B(Y[2])}function H(w,I,N,z){R(w),R(I),R(z),R(I),R(N),R(z);let Y=s.length/3,nt=M.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);B(nt[0]),B(nt[1]),B(nt[3]),B(nt[1]),B(nt[2]),B(nt[3])}function R(w){s.push(l[w*3+0]),s.push(l[w*3+1]),s.push(l[w*3+2])}function B(w){r.push(w.x),r.push(w.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,t.options)}},qf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,a),new _t(o,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],x=t[s*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _t(a,1-l),new _t(c,1-f),new _t(u,1-x),new _t(_,1-d)]:[new _t(o,1-l),new _t(h,1-f),new _t(p,1-x),new _t(m,1-d)]}};dn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],x=[],_=[],m=[];for(let d=0;d<h;d++){let M=d*u-a;for(let C=0;C<c;C++){let S=C*f-r;x.push(S,-M,0),_.push(0,0,1),m.push(C/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let C=M+c*d,S=M+c*(d+1),E=M+1+c*(d+1),T=M+1+c*d;p.push(C,S,T),p.push(S,E,T)}this.setIndex(p),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pi=class i extends He{constructor(t=new In([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,x=u.holes;vn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=x.length;m<d;m++){let M=x[m];vn.isClockWise(M)===!0&&(x[m]=M.reverse())}let _=vn.triangulateShape(p,x);for(let m=0,d=x.length;m<d;m++){let M=x[m];p=p.concat(M)}for(let m=0,d=p.length;m<d;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,d=_.length;m<d;m++){let M=_[m],C=M[0]+f,S=M[1]+f,E=M[2]+f;n.push(C,S,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Zf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};Us=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Z,u=new Z,p=[],x=[],_=[],m=[];for(let d=0;d<=n;d++){let M=[],C=d/n,S=a+C*o,E=t*Math.cos(S),T=Math.sqrt(t*t-E*E),g=0;d===0&&a===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let G=b/e,U=s+G*r;f.x=-T*Math.cos(U),f.y=E,f.z=T*Math.sin(U),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(G+g,1-C),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let C=h[d][M+1],S=h[d][M],E=h[d+1][M],T=h[d+1][M+1];(d!==0||a>0)&&p.push(C,S,T),(d!==n-1||l<Math.PI)&&p.push(S,E,T)}this.setIndex(p),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Er=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new Z,p=new Z,x=new Z;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let d=0;d<=s;d++){let M=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(M),p.y=(t+e*Math.cos(m))*Math.sin(M),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),f.push(d/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let d=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,C=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(d,M,S),l.push(M,C,S)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Lr=class extends si{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};zu={clone:is,merge:rn},$f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},no=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},io=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},so=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,o=2*e-n;break;case $l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:a=t,l=2*n-e;break;case $l:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,d=-u*m+2*u*_-u*x,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,C=(-1-p)*m+(1.5+p)*_+.5*x,S=p*m-p*_;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+M*a[c+E]+C*a[l+E]+S*a[f+E];return r}},ao=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},oo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lo=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),_=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let _=a[c+x],m=a[l+x],d=p*u+x*2,M=f[d],C=f[d+1],S=t*u+x*2,E=h[S],T=h[S+1],g=tp(n,e,M,E,s);r[x]=ku(g,_,C,T,m)}return r}};wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ra(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break;case Yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ra(this.settings)&&(Hh(this.settings.inTangents,t),Hh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ra(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ga;Ni=class extends wn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ir;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;co=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};co.prototype.ValueTypeName="color";ho=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ho.prototype.ValueTypeName="number";uo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;Di=class extends wn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ir;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;fo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="vector";ic={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Xh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Xh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};po=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new po,Ki=class{constructor(t){this.manager=t!==void 0?t:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";pi={},sc=class extends Error{constructor(t,e){super(t),this.response=e}},Rr=class extends Ki{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ic.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(pi[t]!==void 0){pi[t].push({onLoad:e,onProgress:n,onError:s});return}pi[t]=[],pi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=pi[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,x=p!==0,_=0,m=new ReadableStream({start(d){M();function M(){f.read().then(({done:C,value:S})=>{if(C)d.close();else{_+=S.byteLength;let E=new ProgressEvent("progress",{lengthComputable:x,loaded:_,total:p});for(let T=0,g=h.length;T<g;T++){let b=h[T];b.onProgress&&b.onProgress(E)}d.enqueue(S),M()}},C=>{d.error(C)})}}});return new Response(m)}else throw new sc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{ic.add(`file:${t}`,c);let h=pi[t];delete pi[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=pi[t];if(h===void 0)throw this.manager.itemError(t),c;delete pi[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Pr=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ir=class extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ql=new ye,qh=new Z,Yh=new Z,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pa=new Z,Ia=new Pn,jn=new Z,Nr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Ia,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pa,Ia,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new Z,Zh=new _t,Jh=new _t,hn=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dr=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rc=class extends mo{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ms=-90,Ss=1,Fs=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new hn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new hn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let l=new hn(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},go=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Qc="\\[\\]\\.:\\/",ep=new RegExp("["+Qc+"]","g"),Bc="[^"+Qc+"]",np="[^"+Qc.replace("\\.","")+"]",ip=/((?:WC+[\/:])*)/.source.replace("WC",Bc),sp=/(WCOD+)?/.source.replace("WCOD",np),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),op=new RegExp("^"+ip+sp+rp+ap+"$"),lp=["material","materials","bones","map"],Na=["__proto__","constructor","prototype"],ac=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(t){let e=op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Na.includes(n)||Na.includes(e.objectIndex)||Na.includes(s)||Na.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=ac;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ux=new Float32Array(1),oc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},$h=new _t,Os=class{constructor(t=new _t(1/0,1/0),e=new _t(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$h.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$h).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Tn=class{constructor(){this.type="ShapePath",this.color=new Kt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ri,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,p=f-1;u<f;p=u++){let x=c[u],_=c[p];x.y>l.y!=_.y>l.y&&l.x<(_.x-x.x)*(l.y-x.y)/(_.y-x.y)+x.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new _t);if(t(h,l))return h;let f=h.y,u=[],p=l.length;for(let x=0;x<p;x++){let _=l[x],m=l[(x+1)%p];if(_.y>f!=m.y>f){let d=_.x+(f-_.y)*(m.x-_.x)/(m.y-_.y);u.push(d)}}return u.length>1&&(u.sort((x,_)=>x-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(jt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=vn.area(c);if(h===0)continue;let f=new Os;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new In;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new ri;h.curves=l.subPath.curves,c.holes.push(h)}return a}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function up(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let _=u[p],m=u[x];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,u[p]=m)}u.length=p+1;for(let x=0,_=u.length;x<_;x++){let m=u[x];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function al(i,t,e){return new Xr(i,{minFilter:vi,generateMipmaps:t,type:Xn,colorSpace:sr,depthBuffer:e})}function Gs(i,t,e){return new fn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:pn,blending:ts,depthTest:!1,depthWrite:!1})}function Gu(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function qm(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Zm(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,x=null;function _(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let g=T.mapping;(g===yi||g===Fi||g===Fr||g===Or)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=t.get(T)}return T}function m(E){let T=E.background,g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));let b=E.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==b){let G=T.image;if(!(G&&(T.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;x===null&&(x=new Hc(i)),g.renderTarget=x.fromTexture(T,b,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function d(E){let T=!1,g=_(E);g===null?C(a,o):g&&g.isColor&&(C(g,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,T){let g=_(T);g&&g.isCubeTexture?(c===void 0&&(c=new se(new Hn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:is(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,G,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=pe.getTransfer(g.colorSpace)!==be,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new se(new dn(2,2),new fn({name:"BackgroundMaterial",uniforms:is(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pe.getTransfer(g.colorSpace)!==be,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function C(E,T){E.getRGB(il,Oc(i)),e.buffers.color.setClear(il.r,il.g,il.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,C(a,o)},render:d,addToRenderList:M,dispose:S}}function Jm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(W,tt,O,$,K){let at=!1,j=f(W,$,O,tt);r!==j&&(r=j,c(r.object)),at=p(W,$,O,K),at&&x(W,$,O,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,S(W,tt,O,$),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function f(W,tt,O,$){let K=$.wireframe===!0,at=n[tt.id];at===void 0&&(at={},n[tt.id]=at);let j=W.isInstancedMesh===!0?W.id:0,et=at[j];et===void 0&&(et={},at[j]=et);let X=et[O.id];X===void 0&&(X={},et[O.id]=X);let it=X[K];return it===void 0&&(it=u(l()),X[K]=it),it}function u(W){let tt=[],O=[],$=[];for(let K=0;K<e;K++)tt[K]=0,O[K]=0,$[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:O,attributeDivisors:$,object:W,attributes:{},index:null}}function p(W,tt,O,$){let K=r.attributes,at=tt.attributes,j=0,et=O.getAttributes();for(let X in et)if(et[X].location>=0){let gt=K[X],At=at[X];if(At===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(At=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(At=W.instanceColor)),gt===void 0||gt.attribute!==At||At&&gt.data!==At.data)return!0;j++}return r.attributesNum!==j||r.index!==$}function x(W,tt,O,$){let K={},at=tt.attributes,j=0,et=O.getAttributes();for(let X in et)if(et[X].location>=0){let gt=at[X];gt===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(gt=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(gt=W.instanceColor));let At={};At.attribute=gt,gt&&gt.data&&(At.data=gt.data),K[X]=At,j++}r.attributes=K,r.attributesNum=j,r.index=$}function _(){let W=r.newAttributes;for(let tt=0,O=W.length;tt<O;tt++)W[tt]=0}function m(W){d(W,0)}function d(W,tt){let O=r.newAttributes,$=r.enabledAttributes,K=r.attributeDivisors;O[W]=1,$[W]===0&&(i.enableVertexAttribArray(W),$[W]=1),K[W]!==tt&&(i.vertexAttribDivisor(W,tt),K[W]=tt)}function M(){let W=r.newAttributes,tt=r.enabledAttributes;for(let O=0,$=tt.length;O<$;O++)tt[O]!==W[O]&&(i.disableVertexAttribArray(O),tt[O]=0)}function C(W,tt,O,$,K,at,j){j===!0?i.vertexAttribIPointer(W,tt,O,K,at):i.vertexAttribPointer(W,tt,O,$,K,at)}function S(W,tt,O,$){_();let K=$.attributes,at=O.getAttributes(),j=tt.defaultAttributeValues;for(let et in at){let X=at[et];if(X.location>=0){let it=K[et];if(it===void 0&&(et==="instanceMatrix"&&W.instanceMatrix&&(it=W.instanceMatrix),et==="instanceColor"&&W.instanceColor&&(it=W.instanceColor)),it!==void 0){let gt=it.normalized,At=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;let ut=Ot.buffer,wt=Ot.type,rt=Ot.bytesPerElement,yt=wt===i.INT||wt===i.UNSIGNED_INT||it.gpuType===_o;if(it.isInterleavedBufferAttribute){let A=it.data,D=A.isInterleavedBuffer===!0?A.stride:A.itemSize,P=it.offset;if(A.isInstancedInterleavedBuffer||A.isInstancedBufferAttribute){for(let H=0;H<X.locationSize;H++)d(X.location+H,A.meshPerAttribute);W.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let H=0;H<X.locationSize;H++)m(X.location+H);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let H=0;H<X.locationSize;H++)C(X.location+H,At/X.locationSize,wt,gt,D*rt,(P+At/X.locationSize*H)*rt,yt)}else{if(it.isInstancedBufferAttribute){for(let A=0;A<X.locationSize;A++)d(X.location+A,it.meshPerAttribute);W.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let A=0;A<X.locationSize;A++)m(X.location+A);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let A=0;A<X.locationSize;A++)C(X.location+A,At/X.locationSize,wt,gt,At*rt,At/X.locationSize*A*rt,yt)}}else if(j!==void 0){let gt=j[et];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(X.location,gt);break;case 3:i.vertexAttrib3fv(X.location,gt);break;case 4:i.vertexAttrib4fv(X.location,gt);break;default:i.vertexAttrib1fv(X.location,gt)}}}}M()}function E(){G();for(let W in n){let tt=n[W];for(let O in tt){let $=tt[O];for(let K in $){let at=$[K];for(let j in at)h(at[j].object),delete at[j];delete $[K]}}delete n[W]}}function T(W){if(n[W.id]===void 0)return;let tt=n[W.id];for(let O in tt){let $=tt[O];for(let K in $){let at=$[K];for(let j in at)h(at[j].object),delete at[j];delete $[K]}}delete n[W.id]}function g(W){for(let tt in n){let O=n[tt];for(let $ in O){let K=O[$];if(K[W.id]===void 0)continue;let at=K[W.id];for(let j in at)h(at[j].object),delete at[j];delete K[W.id]}}}function b(W){for(let tt in n){let O=n[tt],$=W.isInstancedMesh===!0?W.id:0,K=O[$];if(K!==void 0){for(let at in K){let j=K[at];for(let et in j)h(j[et].object),delete j[et];delete K[at]}delete O[$],Object.keys(O).length===0&&delete n[tt]}}}function G(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:U,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function $m(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==qn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==xn&&g!==En&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:S,maxSamples:E,samples:T}}function jm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,C=M*4,S=d.clippingState||null;l.value=S,S=h(x,u,C,p);for(let E=0;E!==C;++E)S[E]=e[E];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,x){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let d=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let C=0,S=p;C!==_;++C,S+=4)a.copy(f[C]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function r1(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function a1(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function o1(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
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
	`)}function l1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Fr||p===Or)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Xr(x.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Fr||p===Or,_=p===yi||p===Fi;if(x||_){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new ol(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return x&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new ol(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Fr?u.mapping=yi:p===Or&&(u.mapping=Fi),u}function l(u){let p=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function c1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function h1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(x){let _=x.index,m=x.attributes.position,d=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,C=m.count>=65535?dr:ur,S=new C(Math.ceil(M/3)*6,1),E=S.array;if(_!==null){let g=_.array;d=_.version;for(let b=0,G=0;b<M;b+=3){let U=g[b+0],W=g[b+1],tt=g[b+2];E[G++]=U,E[G++]=W,E[G++]=W,E[G++]=tt,E[G++]=tt,E[G++]=U}}else{d=m.version;for(let g=0,b=0;g<M;g+=3){let G=g+0,U=g+1,W=g+2;E[b++]=G,E[b++]=U,E[b++]=U,E[b++]=W,E[b++]=W,E[b++]=G}}S.version=d;let T=r.get(x);T&&t.remove(T),r.set(x,S)}function u(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function u1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f1(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let G=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",G)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;p===!0&&(C=1),x===!0&&(C=2),_===!0&&(C=3);let S=o.attributes.position.count*C,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*E*4*f),g=new or(T,S,E,f);g.type=En,g.needsUpdate=!0;let b=C*4;for(let U=0;U<f;U++){let W=m[U],tt=d[U],O=M[U],$=S*E*4*U;for(let K=0;K<W.count;K++){let at=K*b;p===!0&&(s.fromBufferAttribute(W,K),T[$+at+0]=s.x,T[$+at+1]=s.y,T[$+at+2]=s.z,T[$+at+3]=0),x===!0&&(s.fromBufferAttribute(tt,K),T[$+at+4]=s.x,T[$+at+5]=s.y,T[$+at+6]=s.z,T[$+at+7]=0),_===!0&&(s.fromBufferAttribute(O,K),T[$+at+8]=s.x,T[$+at+9]=s.y,T[$+at+10]=s.z,T[$+at+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new _t(S,E)},n.set(o,u),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function g1(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new He;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let f=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,f),p=new Dr(-1,1,1,-1,0,1),x=null,_=null,m=!1,d,M=null,C=[],S=!1,E=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let b=0;b<C.length;b++){let G=C[b];G.setSize&&G.setSize(T,g)}},this.setEffects=function(T){C=T,S=C.length>0&&C[0].isRenderPass===!0;let g=a.width,b=a.height;C.length>0&&o===null&&(o=new Mn(g,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(g,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&C.some(U=>U.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&c===null&&(c=new xi(g,b),r===!0&&(c.format=ai,c.type=ns)),a.dispose(),a.depthTexture=G?c:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let U=0;U<C.length;U++){let W=C[U];W.setSize&&W.setSize(g,b),G&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(T,g){if(m||T.toneMapping===Nn&&C.length===0)return!1;if(M=g,g!==null){let b=g.width,G=g.height;(a.width!==b||a.height!==G)&&this.setSize(b,G)}return S===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=Nn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=d,m=!0;let g=performance.now(),b=(g-E)/1e3;E=g;let G=a,U=o;for(let W=0;W<C.length;W++){let tt=C[W];tt.enabled!==!1&&(tt.render(T,U,G,b),tt.needsSwap!==!1&&(G=U,U=U===o?l:o))}if(x!==T.outputColorSpace||_!==T.toneMapping){x=T.outputColorSpace,_=T.toneMapping,f.defines={},pe.getTransfer(x)===be&&(f.defines.SRGB_TRANSFER="");let W=m1[_];W&&(f.defines[W]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=G.texture,T.setRenderTarget(M),T.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cl(i,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function M1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Xe(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ju.set(n),i.uniformMatrix3fv(this.addr,!1,Ju),Xe(e,n)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Xe(e,n)}}function w1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function hl(i){return i.version===0&&(i.compareFunction=Ic,i.needsUpdate=!0),i}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hl(md):r=pd,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_d,s)}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hl(gd):r=yd,e.setTextureCube(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xd,s)}function F1(i){switch(i){case 5126:return x1;case 35664:return _1;case 35665:return y1;case 35666:return v1;case 35674:return M1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return w1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return E1;case 5125:return L1;case 36294:return C1;case 36295:return R1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}function O1(i,t){i.uniform1fv(this.addr,t)}function Q1(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function B1(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function z1(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function k1(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V1(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G1(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H1(i,t){i.uniform1iv(this.addr,t)}function W1(i,t){i.uniform2iv(this.addr,t)}function X1(i,t){i.uniform3iv(this.addr,t)}function q1(i,t){i.uniform4iv(this.addr,t)}function Y1(i,t){i.uniform1uiv(this.addr,t)}function Z1(i,t){i.uniform2uiv(this.addr,t)}function J1(i,t){i.uniform3uiv(this.addr,t)}function $1(i,t){i.uniform4uiv(this.addr,t)}function K1(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hl(md):a=pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function j1(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_d,r[a])}function tg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hl(gd):a=yd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xd,r[a])}function ng(i){switch(i){case 5126:return O1;case 35664:return Q1;case 35665:return B1;case 35666:return z1;case 35674:return k1;case 35675:return V1;case 35676:return G1;case 5124:case 35670:return H1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return J1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ku(e,c===void 0?new Wc(o,i,t):new Xc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new qc(o),Ku(e,f)),e=f}}}function ju(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function og(i){pe._getMatrix(td,pe.workingColorSpace,i);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ag(i.getShaderSource(t),o)}else return r}function lg(i,t){let e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function hg(i,t){let e=cg[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ug(){pe.getLuminanceCoefficients(sl);let i=sl.x.toFixed(4),t=sl.y.toFixed(4),e=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wr(i){return i!==""}function nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Yc(i){return i.replace(mg,gg)}function gg(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yc(e)}function sd(i){return i.replace(xg,_g)}function _g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vg(i){return yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function wg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bg[i.combine]||"ENVMAP_BLENDING_NONE"}function Tg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sg(e),f=wg(e),u=dg(e),p=fg(r),x=s.createProgram(),_,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(_=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Nn?hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Yc(a),a=nd(a,e),a=id(a,e),o=Yc(o),o=nd(o,e),o=id(o,e),a=sd(a),o=sd(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=d+_+a,C=d+m+o,S=ju(s,s.VERTEX_SHADER,M),E=ju(s,s.FRAGMENT_SHADER,C);s.attachShader(x,S),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(U){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x)||"",tt=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(E)||"",$=W.trim(),K=tt.trim(),at=O.trim(),j=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,E);else{let X=ed(s,S,"vertex"),it=ed(s,E,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+$+`
`+X+`
`+it)}else $!==""?jt("WebGLProgram: Program Info Log:",$):(K===""||at==="")&&(et=!1);et&&(U.diagnostics={runnable:j,programLog:$,vertexShader:{log:K,prefix:_},fragmentShader:{log:at,prefix:m}})}s.deleteShader(S),s.deleteShader(E),g=new Vs(s,x),b=pg(s,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(x,sg)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}function Eg(i){return i===Oi||i===Vr||i===Gr}function Lg(i,t,e,n,s,r){let a=new lr,o=new Zc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,G,U,W,tt){let O=U.fog,$=W.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?U.environment:null,at=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=t.get(g.envMap||K,at),et=u[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let it=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,gt=it!==void 0?it.length:0,At=0;$.morphAttributes.position!==void 0&&(At=1),$.morphAttributes.normal!==void 0&&(At=2),$.morphAttributes.color!==void 0&&(At=3);let Ot,ut,wt,rt;if(et){let Dt=li[et];Ot=Dt.vertexShader,ut=Dt.fragmentShader}else{Ot=g.vertexShader,ut=g.fragmentShader;let Dt=o.getVertexShaderStage(g),re=o.getFragmentShaderStage(g);o.update(g,Dt,re),wt=Dt.id,rt=re.id}let yt=i.getRenderTarget(),A=i.state.buffers.depth.getReversed(),D=W.isInstancedMesh===!0,P=W.isBatchedMesh===!0,H=!!g.map,R=!!g.matcap,B=!!j,w=B&&j.isPMREMTexture===!0,I=!!g.aoMap,N=!!g.lightMap,z=!!g.bumpMap&&g.wireframe===!1,Y=!!g.normalMap,nt=!!g.displacementMap,J=!!g.emissiveMap,Q=!!g.metalnessMap,V=!!g.roughnessMap,ft=g.anisotropy>0,F=g.clearcoat>0,Wt=g.diffuseRoughness>0,Vt=g.dispersion>0,ae=g.retroreflectivity>0,St=g.iridescence>0,ue=g.sheen>0,Ht=g.transmission>0,Jt=ft&&!!g.anisotropyMap,L=F&&!!g.clearcoatMap,y=F&&!!g.clearcoatNormalMap,st=F&&!!g.clearcoatRoughnessMap,Mt=Wt&&!!g.diffuseRoughnessMap,xt=St&&!!g.iridescenceMap,Lt=St&&!!g.iridescenceThicknessMap,Ct=ue&&!!g.sheenColorMap,pt=ue&&!!g.sheenRoughnessMap,mt=!!g.specularMap,Tt=!!g.specularColorMap,Qt=!!g.specularIntensityMap,k=Ht&&!!g.transmissionMap,dt=Ht&&!!g.thicknessMap,vt=!!g.gradientMap,Et=!!g.alphaMap,Rt=g.alphaTest>0,Nt=!!g.alphaHash,$t=!!g.extensions,bt=Nn;g.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(bt=i.toneMapping);let ie=w?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Bt={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:Ot,fragmentShader:ut,defines:g.defines,customVertexShaderID:wt,customFragmentShaderID:rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:P,batchingColor:P&&W._colorsTexture!==null,instancing:D,instancingColor:D&&W.instanceColor!==null,instancingMorph:D&&W.morphTexture!==null,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:H,matcap:R,envMap:B,envMapMode:B&&j.mapping,envMapPMREM:w,envMapMaxLod:w?ie.length-1:null,envMapSize:w?ie[0].width:null,aoMap:I,lightMap:N,bumpMap:z,normalMap:Y,displacementMap:nt,emissiveMap:J,normalMapObjectSpace:Y&&g.normalMapType===bu,normalMapTangentSpace:Y&&g.normalMapType===el,packedNormalMap:Y&&g.normalMapType===el&&Eg(g.normalMap.format),metalnessMap:Q,roughnessMap:V,anisotropy:ft,anisotropyMap:Jt,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:y,clearcoatRoughnessMap:st,diffuseRoughness:Wt,diffuseRoughnessMap:Mt,dispersion:Vt,retroreflection:ae,iridescence:St,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:ue,sheenColorMap:Ct,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:Tt,specularIntensityMap:Qt,transmission:Ht,transmissionMap:k,thicknessMap:dt,gradientMap:vt,opaque:g.transparent===!1&&g.blending===Bs&&g.alphaToCoverage===!1,alphaMap:Et,alphaTest:Rt,alphaHash:Nt,combine:g.combine,mapUv:H&&p(g.map.channel),aoMapUv:I&&p(g.aoMap.channel),lightMapUv:N&&p(g.lightMap.channel),bumpMapUv:z&&p(g.bumpMap.channel),normalMapUv:Y&&p(g.normalMap.channel),displacementMapUv:nt&&p(g.displacementMap.channel),emissiveMapUv:J&&p(g.emissiveMap.channel),metalnessMapUv:Q&&p(g.metalnessMap.channel),roughnessMapUv:V&&p(g.roughnessMap.channel),anisotropyMapUv:Jt&&p(g.anisotropyMap.channel),clearcoatMapUv:L&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(g.sheenRoughnessMap.channel),specularMapUv:mt&&p(g.specularMap.channel),specularColorMapUv:Tt&&p(g.specularColorMap.channel),specularIntensityMapUv:Qt&&p(g.specularIntensityMap.channel),transmissionMapUv:k&&p(g.transmissionMap.channel),thicknessMapUv:dt&&p(g.thicknessMap.channel),alphaMapUv:Et&&p(g.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Y||ft),vertexNormals:!!$.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!$.attributes.uv&&(H||Et),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||$.attributes.normal===void 0&&Y===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:A,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:tt.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:H&&g.map.isVideoTexture===!0&&pe.getTransfer(g.map.colorSpace)===be,decodeVideoTextureEmissive:J&&g.emissiveMap.isVideoTexture===!0&&pe.getTransfer(g.emissiveMap.colorSpace)===be,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===An,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$t&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&g.extensions.multiDraw===!0||P)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let G in g.defines)b.push(G),b.push(g.defines[G]);return g.isRawShaderMaterial===!1&&(m(b,g),d(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function d(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=u[g.type],G;if(b){let U=li[b];G=zu.clone(U.uniforms)}else G=g.uniforms;return G}function C(g,b){let G=h.get(b);return G!==void 0?++G.usedTimes:(G=new Tg(i,b,g,s),c.push(G),h.set(b,G)),G}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:M,acquireProgram:C,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,_,m,d){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:d},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=x,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=d),t++,M}function l(u,p,x,_,m,d,M){M.reversedDepth===!0&&(m=-m);let C=o(u,p,x,_,m,d);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):e.push(C)}function c(u,p,x,_,m,d){let M=o(u,p,x,_,m,d);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||Rg),n.length>1&&n.sort(p||ad),s.length>1&&s.sort(p||ad)}function f(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Kt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fg(i){let t=new Ig,e=Ng(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new ye,a=new ye;function o(c){let h=0,f=0,u=0,p=0,x=0,_=0,m=0,d=0,M=0,C=0,S=0,E=0,T=0,g=0,b=0,G=0;c.sort(Ug);for(let W=0,tt=c.length;W<tt;W++){let O=c[W],$=O.color,K=O.intensity,at=O.distance,j=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Oi?j=O.shadow.map.texture:j=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=$.r*K,f+=$.g*K,u+=$.b*K;else if(O.isSunLight){let et=t.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,it=e.get(O);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=it,n.sunShadowMap[x]=j;let gt=X.getViewportCount();for(let At=0;At<gt;At++)n.sunShadowMatrix[_+At]=X.getMatrix(At),n.sunShadowCascade[_+At]=X._cascadeData[At];_+=gt,x++}n.sun[p]=et,p++}else if(O.isDirectionalLight){let et=t.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,it=e.get(O);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=O.shadow.matrix,E++}n.directional[m]=et,m++}else if(O.isSpotLight){let et=t.get(O);et.position.setFromMatrixPosition(O.matrixWorld),et.color.copy($).multiplyScalar(K),et.distance=at,et.coneCos=Math.cos(O.angle),et.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),et.decay=O.decay,n.spot[M]=et;let X=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,X.updateMatrices(O),O.castShadow&&G++),n.spotLightMatrix[M]=X.matrix,O.castShadow){let it=e.get(O);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.spotShadow[M]=it,n.spotShadowMap[M]=j,g++}M++}else if(O.isRectAreaLight){let et=t.get(O);et.color.copy($).multiplyScalar(K),et.halfWidth.set(O.width*.5,0,0),et.halfHeight.set(0,O.height*.5,0),n.rectArea[C]=et,C++}else if(O.isPointLight){let et=t.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),et.distance=O.distance,et.decay=O.decay,O.castShadow){let X=O.shadow,it=e.get(O);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,n.pointShadow[d]=it,n.pointShadowMap[d]=j,n.pointShadowMatrix[d]=O.shadow.matrix,T++}n.point[d]=et,d++}else if(O.isHemisphereLight){let et=t.get(O);et.skyColor.copy(O.color).multiplyScalar(K),et.groundColor.copy(O.groundColor).multiplyScalar(K),n.hemi[S]=et,S++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==d||U.spotLength!==M||U.rectAreaLength!==C||U.hemiLength!==S||U.numSunShadows!==x||U.numDirectionalShadows!==E||U.numPointShadows!==T||U.numSpotShadows!==g||U.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=C,n.point.length=d,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-G,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=G,U.sunLength=p,U.directionalLength=m,U.pointLength=d,U.spotLength=M,U.rectAreaLength=C,U.hemiLength=S,U.numSunShadows=x,U.numDirectionalShadows=E,U.numPointShadows=T,U.numSpotShadows=g,U.numSpotMaps=b,n.version=Dg++)}function l(c,h){let f=0,u=0,p=0,x=0,_=0,m=0,d=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let S=c[M];if(S.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(d),f++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),u++}else if(S.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),x++}else if(S.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(S.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function ld(i){let t=new Fg(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Og(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ld(i),t.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Vg(i,t,e){let n=new Ri,s=new _t,r=new _t,a=new we,o=new io,l=new so,c={},h=e.maxTextureSize,f={[Ui]:pn,[pn]:Ui,[An]:An},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Qg,fragmentShader:Bg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new He;x.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let d=this.type;this.render=function(T,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===tu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let G=i.getRenderTarget(),U=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(ts),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let O=d!==this.type;O&&g.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(K=>K.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,K=T.length;$<K;$++){let at=T[$],j=at.shadow;if(j===void 0){jt("WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let et=j.getFrameExtents();s.multiply(et),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,j.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=X,j.map===null||O===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Qs){if(at.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Mn(s.x,s.y,{format:Oi,type:Xn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),j.map.texture.name=at.name+".shadowMap",j.map.depthTexture=new xi(s.x,s.y,En),j.map.depthTexture.name=at.name+".shadowMapDepth",j.map.depthTexture.format=ei,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ue,j.map.depthTexture.magFilter=Ue}else at.isPointLight?(j.map=new Xr(s.x),j.map.depthTexture=new _r(s.x,Wn)):(j.map=new Mn(s.x,s.y),j.map.depthTexture=new xi(s.x,s.y,Wn)),j.map.depthTexture.name=at.name+".shadowMap",j.map.depthTexture.format=ei,this.type===ji?(j.map.depthTexture.compareFunction=X?Pc:Rc,j.map.depthTexture.minFilter=$e,j.map.depthTexture.magFilter=$e):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ue,j.map.depthTexture.magFilter=Ue);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let it=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();at.isPointLight!==!0&&j.updateMatrices(at,b);let gt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:b.layers;for(let At=0;At<it;At++){let Ot=j.getCamera(At);if(at.isPointLight){let ut=j.camera,wt=j.matrix,rt=at.distance||ut.far;rt!==ut.far&&(ut.far=rt,ut.updateProjectionMatrix()),Hr.setFromMatrixPosition(at.matrixWorld),ut.position.copy(Hr),Gc.copy(ut.position),Gc.add(zg[At]),ut.up.copy(kg[At]),ut.lookAt(Gc),ut.updateMatrixWorld(),wt.makeTranslation(-Hr.x,-Hr.y,-Hr.z),cd.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),j._frustum.setFromProjectionMatrix(cd,ut.coordinateSystem,ut.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,At),i.clear();else{At===0&&(i.setRenderTarget(j.map),i.clear());let ut=j.getViewport(At);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),tt.viewport(a)}n=j.getFrustum(At),S(g,b,Ot,at,gt,this.type)}j.isPointLightShadow!==!0&&this.type===Qs&&M(j,b),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(G,U,W)};function M(T,g){let b=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mn(s.x,s.y,{format:Oi,type:Xn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,b,p,_,null)}function C(T,g,b,G){let U=null,W=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(W!==void 0)U=W;else if(U=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let tt=U.uuid,O=g.uuid,$=c[tt];$===void 0&&($={},c[tt]=$);let K=$[O];K===void 0&&(K=U.clone(),$[O]=K,g.addEventListener("dispose",E)),U=K}if(U.visible=g.visible,U.wireframe=g.wireframe,G===Qs?U.side=g.shadowSide!==null?g.shadowSide:g.side:U.side=g.shadowSide!==null?g.shadowSide:f[g.side],U.alphaMap=g.alphaMap,U.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,U.map=g.map,U.clipShadows=g.clipShadows,U.clippingPlanes=g.clippingPlanes,U.clipIntersection=g.clipIntersection,U.displacementMap=g.displacementMap,U.displacementScale=g.displacementScale,U.displacementBias=g.displacementBias,U.wireframeLinewidth=g.wireframeLinewidth,U.linewidth=g.linewidth,b.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let tt=i.properties.get(U);tt.light=b}return U}function S(T,g,b,G,U,W){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&W===Qs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let $=t.update(T),K=T.material;if(Array.isArray(K)){let at=$.groups;for(let j=0,et=at.length;j<et;j++){let X=at[j],it=K[X.materialIndex];if(it&&it.visible){let gt=C(T,it,G,W);T.onBeforeShadow(i,T,g,b,$,gt,X),i.renderBufferDirect(b,null,$,gt,T,X),T.onAfterShadow(i,T,g,b,$,gt,X)}}}else if(K.visible){let at=C(T,K,G,W);T.onBeforeShadow(i,T,g,b,$,at,null),i.renderBufferDirect(b,null,$,at,T,null),T.onAfterShadow(i,T,g,b,$,at,null)}}let O=T.children;for(let $=0,K=O.length;$<K;$++)S(O[$],g,b,G,U,W)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let G=c[b],U=T.target.uuid;U in G&&(G[U].dispose(),delete G[U])}}}function Gg(i,t){function e(){let k=!1,dt=new we,vt=null,Et=new we(0,0,0,0);return{setMask:function(Rt){vt!==Rt&&!k&&(i.colorMask(Rt,Rt,Rt,Rt),vt=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,Nt,$t,bt,ie){ie===!0&&(Rt*=bt,Nt*=bt,$t*=bt),dt.set(Rt,Nt,$t,bt),Et.equals(dt)===!1&&(i.clearColor(Rt,Nt,$t,bt),Et.copy(dt))},reset:function(){k=!1,vt=null,Et.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,vt=null,Et=null,Rt=null;return{setReversed:function(Nt){if(dt!==Nt){let $t=t.get("EXT_clip_control");Nt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),dt=Nt;let bt=Rt;Rt=null,this.setClear(bt)}},getReversed:function(){return dt},setTest:function(Nt){Nt?A(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(Nt){vt!==Nt&&!k&&(i.depthMask(Nt),vt=Nt)},setFunc:function(Nt){if(dt&&(Nt=Du[Nt]),Et!==Nt){switch(Nt){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Nt}},setLocked:function(Nt){k=Nt},setClear:function(Nt){Rt!==Nt&&(Rt=Nt,dt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){k=!1,vt=null,Et=null,Rt=null,dt=!1}}}function s(){let k=!1,dt=null,vt=null,Et=null,Rt=null,Nt=null,$t=null,bt=null,ie=null;return{setTest:function(Bt){k||(Bt?A(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(Bt){dt!==Bt&&!k&&(i.stencilMask(Bt),dt=Bt)},setFunc:function(Bt,Dt,re){(vt!==Bt||Et!==Dt||Rt!==re)&&(i.stencilFunc(Bt,Dt,re),vt=Bt,Et=Dt,Rt=re)},setOp:function(Bt,Dt,re){(Nt!==Bt||$t!==Dt||bt!==re)&&(i.stencilOp(Bt,Dt,re),Nt=Bt,$t=Dt,bt=re)},setLocked:function(Bt){k=Bt},setClear:function(Bt){ie!==Bt&&(i.clearStencil(Bt),ie=Bt)},reset:function(){k=!1,dt=null,vt=null,Et=null,Rt=null,Nt=null,$t=null,bt=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,x=[],_=null,m=!1,d=null,M=null,C=null,S=null,E=null,T=null,g=null,b=new Kt(0,0,0),G=0,U=!1,W=null,tt=null,O=null,$=null,K=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,et=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=et>=2);let it=null,gt={},At=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),ut=new we().fromArray(At),wt=new we().fromArray(Ot);function rt(k,dt,vt,Et){let Rt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(k,Nt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<vt;$t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(dt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Nt}let yt={};yt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),A(i.DEPTH_TEST),a.setFunc(ws),Y(!1),nt(lc),A(i.CULL_FACE),N(ts);function A(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function D(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function P(k,dt){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===dt&&u[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),u[i.DRAW_FRAMEBUFFER]=dt,u[i.READ_FRAMEBUFFER]=dt,!0):u[k]===dt?!1:(i.bindFramebuffer(k,dt),u[k]=dt,!0)}function H(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function R(k,dt){let vt=x,Et=!1;if(k){vt=p.get(dt),vt===void 0&&(vt=[],p.set(dt,vt));let Rt=k.textures;if(vt.length!==Rt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,$t=Rt.length;Nt<$t;Nt++)vt[Nt]=i.COLOR_ATTACHMENT0+Nt;vt.length=Rt.length,Et=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(vt)}function B(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let w={[es]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};w[su]=i.MIN,w[ru]=i.MAX;let I={[au]:i.ZERO,[ou]:i.ONE,[lu]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[fc]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function N(k,dt,vt,Et,Rt,Nt,$t,bt,ie,Bt){if(k===ts){m===!0&&(D(i.BLEND),m=!1);return}if(m===!1&&(A(i.BLEND),m=!0),k!==eu){if(k!==d||Bt!==U){if((M!==es||E!==es)&&(i.blendEquation(i.FUNC_ADD),M=es,E=es),Bt)switch(k){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",k);break}else switch(k){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",k);break}C=null,S=null,T=null,g=null,b.set(0,0,0),G=0,d=k,U=Bt}return}Rt=Rt||dt,Nt=Nt||vt,$t=$t||Et,(dt!==M||Rt!==E)&&(i.blendEquationSeparate(w[dt],w[Rt]),M=dt,E=Rt),(vt!==C||Et!==S||Nt!==T||$t!==g)&&(i.blendFuncSeparate(I[vt],I[Et],I[Nt],I[$t]),C=vt,S=Et,T=Nt,g=$t),(bt.equals(b)===!1||ie!==G)&&(i.blendColor(bt.r,bt.g,bt.b,ie),b.copy(bt),G=ie),d=k,U=!1}function z(k,dt){k.side===An?D(i.CULL_FACE):A(i.CULL_FACE);let vt=k.side===pn;dt&&(vt=!vt),Y(vt),k.blending===Bs&&k.transparent===!1?N(ts):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Et=k.stencilWrite;o.setTest(Et),Et&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Q(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(k){W!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),W=k)}function nt(k){k!==Kh?(A(i.CULL_FACE),k!==tt&&(k===lc?i.cullFace(i.BACK):k===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),tt=k}function J(k){k!==O&&(j&&i.lineWidth(k),O=k)}function Q(k,dt,vt){k?(A(i.POLYGON_OFFSET_FILL),($!==dt||K!==vt)&&($=dt,K=vt,a.getReversed()&&(dt=-dt,vt=-vt),i.polygonOffset(dt,vt))):D(i.POLYGON_OFFSET_FILL)}function V(k){k?A(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function ft(k){k===void 0&&(k=i.TEXTURE0+at-1),it!==k&&(i.activeTexture(k),it=k)}function F(k,dt,vt){vt===void 0&&(it===null?vt=i.TEXTURE0+at-1:vt=it);let Et=gt[vt];Et===void 0&&(Et={type:void 0,texture:void 0},gt[vt]=Et),(Et.type!==k||Et.texture!==dt)&&(it!==vt&&(i.activeTexture(vt),it=vt),i.bindTexture(k,dt||yt[k]),Et.type=k,Et.texture=dt)}function Wt(){let k=gt[it];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function St(){try{i.texSubImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function ue(){try{i.texSubImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function L(){try{i.texStorage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function y(){try{i.texStorage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function st(){try{i.texImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function Mt(){try{i.texImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function xt(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function Lt(k,dt){f[k]!==dt&&(i.pixelStorei(k,dt),f[k]=dt)}function Ct(k){ut.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ut.copy(k))}function pt(k){wt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),wt.copy(k))}function mt(k,dt){let vt=c.get(dt);vt===void 0&&(vt=new WeakMap,c.set(dt,vt));let Et=vt.get(k);Et===void 0&&(Et=i.getUniformBlockIndex(dt,k.name),i.uniformBlockBinding(dt,Et,Et),vt.set(k,Et))}function Tt(k,dt,vt){let Rt=c.get(dt).get(k);l[Rt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,vt),l[Rt]=vt)}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,gt={},u={},l={},p=new WeakMap,x=[],_=null,m=!1,d=null,M=null,C=null,S=null,E=null,T=null,g=null,b=new Kt(0,0,0),G=0,U=!1,W=null,tt=null,O=null,$=null,K=null,ut.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:A,disable:D,bindFramebuffer:P,getBoundFramebuffer:H,drawBuffers:R,useProgram:B,setBlending:N,setMaterial:z,setFlipSided:Y,setCullFace:nt,setLineWidth:J,setPolygonOffset:Q,setScissorTest:V,activeTexture:ft,bindTexture:F,unbindTexture:Wt,compressedTexImage2D:Vt,compressedTexImage3D:ae,texImage2D:st,texImage3D:Mt,pixelStorei:Lt,getParameter:xt,updateUBOMapping:mt,uniformBlockBinding:Tt,texStorage2D:L,texStorage3D:y,texSubImage2D:St,texSubImage3D:ue,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Jt,scissor:Ct,viewport:pt,reset:Qt}}function Hg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,f=new Set,u,p=new WeakMap,x=new Set,_=new FinalizationRegistry(L=>x.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,y){return m?new OffscreenCanvas(L,y):ar("canvas")}function M(L,y,st){let Mt=1,xt=Jt(L);if((xt.width>st||xt.height>st)&&(Mt=st/Math.max(xt.width,xt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Lt=Math.floor(Mt*xt.width),Ct=Math.floor(Mt*xt.height);u===void 0&&(u=d(Lt,Ct));let pt=y?d(Lt,Ct):u;return pt.width=Lt,pt.height=Ct,pt.getContext("2d").drawImage(L,0,0,Lt,Ct),jt("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Lt+"x"+Ct+")."),pt}else return"data"in L&&jt("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),L;return L}function C(L){return L.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,y,st,Mt,xt,Lt=!1){if(L!==null){if(i[L]!==void 0)return i[L];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ct;Mt&&(Ct=t.get("EXT_texture_norm16"),Ct||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=y;if(y===i.RED&&(st===i.FLOAT&&(pt=i.R32F),st===i.HALF_FLOAT&&(pt=i.R16F),st===i.UNSIGNED_BYTE&&(pt=i.R8),st===i.UNSIGNED_SHORT&&Ct&&(pt=Ct.R16_EXT),st===i.SHORT&&Ct&&(pt=Ct.R16_SNORM_EXT)),y===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.R8UI),st===i.UNSIGNED_SHORT&&(pt=i.R16UI),st===i.UNSIGNED_INT&&(pt=i.R32UI),st===i.BYTE&&(pt=i.R8I),st===i.SHORT&&(pt=i.R16I),st===i.INT&&(pt=i.R32I)),y===i.RG&&(st===i.FLOAT&&(pt=i.RG32F),st===i.HALF_FLOAT&&(pt=i.RG16F),st===i.UNSIGNED_BYTE&&(pt=i.RG8),st===i.UNSIGNED_SHORT&&Ct&&(pt=Ct.RG16_EXT),st===i.SHORT&&Ct&&(pt=Ct.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RG8UI),st===i.UNSIGNED_SHORT&&(pt=i.RG16UI),st===i.UNSIGNED_INT&&(pt=i.RG32UI),st===i.BYTE&&(pt=i.RG8I),st===i.SHORT&&(pt=i.RG16I),st===i.INT&&(pt=i.RG32I)),y===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),st===i.UNSIGNED_INT&&(pt=i.RGB32UI),st===i.BYTE&&(pt=i.RGB8I),st===i.SHORT&&(pt=i.RGB16I),st===i.INT&&(pt=i.RGB32I)),y===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),st===i.UNSIGNED_INT&&(pt=i.RGBA32UI),st===i.BYTE&&(pt=i.RGBA8I),st===i.SHORT&&(pt=i.RGBA16I),st===i.INT&&(pt=i.RGBA32I)),y===i.RGB&&(st===i.UNSIGNED_SHORT&&Ct&&(pt=Ct.RGB16_EXT),st===i.SHORT&&Ct&&(pt=Ct.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),y===i.RGBA){let mt=Lt?rr:pe.getTransfer(xt);st===i.FLOAT&&(pt=i.RGBA32F),st===i.HALF_FLOAT&&(pt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(pt=mt===be?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Ct&&(pt=Ct.RGBA16_EXT),st===i.SHORT&&Ct&&(pt=Ct.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function g(L,y){let st;return L?y===null||y===Wn||y===ns?st=i.DEPTH24_STENCIL8:y===En?st=i.DEPTH32F_STENCIL8:y===zs&&(st=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wn||y===ns?st=i.DEPTH_COMPONENT24:y===En?st=i.DEPTH_COMPONENT32F:y===zs&&(st=i.DEPTH_COMPONENT16),st}function b(L,y){return C(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ue&&L.minFilter!==$e?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function G(L){let y=new WeakRef(L);n.get(L).__ref=y,x.add(y),_.register(L,y,y)}function U(L){let y=n.get(L).__ref;y!==void 0&&(x.delete(y),_.unregister(y))}function W(L){O(L.target)}function tt(L){$(L.target)}function O(L){L.removeEventListener("dispose",W),U(L),at(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function $(L){L.removeEventListener("dispose",tt),U(L),et(L)}function K(){for(let L of x){let y=L.deref();y!==void 0&&(y.isRenderTarget===!0?$(y):O(y))}x.clear(),f.clear()}function at(L){let y=n.get(L);if(y.__webglInit===void 0)return;let st=L.source,Mt=p.get(st);if(Mt){let xt=Mt[y.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&j(L),Object.keys(Mt).length===0&&p.delete(st)}n.remove(L)}function j(L){let y=n.get(L);i.deleteTexture(y.__webglTexture);let st=L.source,Mt=p.get(st);delete Mt[y.__cacheKey],a.memory.textures--}function et(L){let y=n.get(L);y.__depthDisposeCallback&&y.__depthDisposeCallback();let st=L.depthTexture;if(st&&st.renderTarget===L&&O(st),L.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(y.__webglFramebuffer[xt]))for(let Lt=0;Lt<y.__webglFramebuffer[xt].length;Lt++)i.deleteFramebuffer(y.__webglFramebuffer[xt][Lt]);else i.deleteFramebuffer(y.__webglFramebuffer[xt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[xt])}else{if(Array.isArray(y.__webglFramebuffer))for(let xt=0;xt<y.__webglFramebuffer.length;xt++)i.deleteFramebuffer(y.__webglFramebuffer[xt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let xt=0;xt<y.__webglColorRenderbuffer.length;xt++)y.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[xt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Mt=L.textures;for(let xt=0,Lt=Mt.length;xt<Lt;xt++){let Ct=n.get(Mt[xt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(Mt[xt])}n.remove(L)}let X=0;function it(){X=0}function gt(){return X}function At(L){X=L}function Ot(){let L=X;return L>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function ut(L){let y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.mipmapsAutoUpdate),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function wt(L,y){let st=n.get(L);if(L.isVideoTexture&&ue(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&st.__version!==L.version){let Mt=L.image;if(Mt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{N(st,L,y);return}}else L.isExternalTexture&&(st.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+y)}function rt(L,y){let st=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){N(st,L,y);return}else L.isExternalTexture&&(st.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+y)}function yt(L,y){let st=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){N(st,L,y);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+y)}function A(L,y){let st=n.get(L);if(L.version>0&&st.__version!==L.version){z(st,L,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+y)}let D={[Ts]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[As]:i.MIRRORED_REPEAT},P={[Ue]:i.NEAREST,[xo]:i.NEAREST_MIPMAP_NEAREST,[bc]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Mu]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},H={[Tu]:i.NEVER,[Ic]:i.ALWAYS,[Au]:i.LESS,[Rc]:i.LEQUAL,[Eu]:i.EQUAL,[Pc]:i.GEQUAL,[Lu]:i.GREATER,[Cu]:i.NOTEQUAL};function R(L,y){let st=y.magFilter,Mt=y.minFilter;if(y.type===En&&y.format!==ei&&y.format!==ai&&t.has("OES_texture_float_linear")===!1&&((st!==Ue||Mt!==Ue&&Mt!==xo)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),st=Ue,Mt=Mt!==Ue&&Mt!==$e&&y.mipmaps.length>0?xo:Ue),i.texParameteri(L,i.TEXTURE_WRAP_S,D[y.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,D[y.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,D[y.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,P[st]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,P[Mt]),y.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,H[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ue||y.minFilter!==bc&&y.minFilter!==vi||y.type===En&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function B(L,y){let st=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",W),G(y));let Mt=y.source,xt=p.get(Mt);xt===void 0&&(xt={},p.set(Mt,xt));let Lt=ut(y);if(Lt!==L.__cacheKey){xt[Lt]===void 0&&(xt[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),xt[Lt].usedTimes++;let Ct=xt[L.__cacheKey];Ct!==void 0&&(xt[L.__cacheKey].usedTimes--,Ct.usedTimes===0&&j(y)),L.__cacheKey=Lt,L.__webglTexture=xt[Lt].texture}return st}function w(L,y,st){return Math.floor(Math.floor(L/st)/y)}function I(L,y,st,Mt){let Lt=L.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,st,Mt,y.data);else{Lt.sort((Qt,k)=>Qt.start-k.start);let Ct=0;for(let Qt=1;Qt<Lt.length;Qt++){let k=Lt[Ct],dt=Lt[Qt],vt=k.start+k.count,Et=w(dt.start,y.width,4),Rt=w(k.start,y.width,4);dt.start<=vt+1&&Et===Rt&&w(dt.start+dt.count-1,y.width,4)===Et?k.count=Math.max(k.count,dt.start+dt.count-k.start):(++Ct,Lt[Ct]=dt)}Lt.length=Ct+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Qt=0,k=Lt.length;Qt<k;Qt++){let dt=Lt[Qt],vt=Math.floor(dt.start/4),Et=Math.ceil(dt.count/4),Rt=vt%y.width,Nt=Math.floor(vt/y.width),$t=Et,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Nt,$t,bt,st,Mt,y.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function N(L,y,st){let Mt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Mt=i.TEXTURE_3D);let xt=B(L,y),Lt=y.source;e.bindTexture(Mt,L.__webglTexture,i.TEXTURE0+st);let Ct=n.get(Lt);if(Lt.version!==Ct.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let bt=pe.getPrimaries(pe.workingColorSpace),ie=y.colorSpace===Mi?null:pe.getPrimaries(y.colorSpace),Bt=y.colorSpace===Mi||bt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let mt=M(y.image,!1,s.maxTextureSize);mt=Ht(y,mt);let Tt=r.convert(y.format,y.colorSpace),Qt=r.convert(y.type),k=T(y.internalFormat,Tt,Qt,y.normalized,y.colorSpace,y.isVideoTexture);R(Mt,y);let dt,vt=y.mipmaps,Et=y.isVideoTexture!==!0,Rt=Ct.__version===void 0||xt===!0,Nt=Lt.dataReady,$t=b(y,mt);if(y.isDepthTexture)k=g(y.format===ai,y.type),Rt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,k,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,k,mt.width,mt.height,0,Tt,Qt,null));else if(y.isDataTexture)if(vt.length>0){Et&&Rt&&e.texStorage2D(i.TEXTURE_2D,$t,k,vt[0].width,vt[0].height);for(let bt=0,ie=vt.length;bt<ie;bt++)dt=vt[bt],Et?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,dt.width,dt.height,Tt,Qt,dt.data):e.texImage2D(i.TEXTURE_2D,bt,k,dt.width,dt.height,0,Tt,Qt,dt.data);y.generateMipmaps=!1}else Et?(Rt&&e.texStorage2D(i.TEXTURE_2D,$t,k,mt.width,mt.height),Nt&&I(y,mt,Tt,Qt)):e.texImage2D(i.TEXTURE_2D,0,k,mt.width,mt.height,0,Tt,Qt,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Et&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,k,vt[0].width,vt[0].height,mt.depth);for(let bt=0,ie=vt.length;bt<ie;bt++)if(dt=vt[bt],y.format!==qn)if(Tt!==null)if(Et){if(Nt)if(y.layerUpdates.size>0){let Bt=zc(dt.width,dt.height,y.format,y.type);for(let Dt of y.layerUpdates){let re=dt.data.subarray(Dt*Bt/dt.data.BYTES_PER_ELEMENT,(Dt+1)*Bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Dt,dt.width,dt.height,1,Tt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,dt.width,dt.height,mt.depth,Tt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,k,dt.width,dt.height,mt.depth,0,dt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,dt.width,dt.height,mt.depth,Tt,Qt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,k,dt.width,dt.height,mt.depth,0,Tt,Qt,dt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Et&&Rt&&e.texStorage2D(i.TEXTURE_2D,$t,k,vt[0].width,vt[0].height);for(let bt=0,ie=vt.length;bt<ie;bt++)dt=vt[bt],y.format!==qn?Tt!==null?Et?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,dt.width,dt.height,Tt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,k,dt.width,dt.height,0,dt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,dt.width,dt.height,Tt,Qt,dt.data):e.texImage2D(i.TEXTURE_2D,bt,k,dt.width,dt.height,0,Tt,Qt,dt.data)}else if(y.isDataArrayTexture)if(Et){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,k,mt.width,mt.height,mt.depth),Nt)if(y.layerUpdates.size>0){let bt=zc(mt.width,mt.height,y.format,y.type);for(let ie of y.layerUpdates){let Bt=mt.data.subarray(ie*bt/mt.data.BYTES_PER_ELEMENT,(ie+1)*bt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,mt.width,mt.height,1,Tt,Qt,Bt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Qt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,mt.width,mt.height,mt.depth,0,Tt,Qt,mt.data);else if(y.isData3DTexture)Et?(Rt&&e.texStorage3D(i.TEXTURE_3D,$t,k,mt.width,mt.height,mt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Qt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,k,mt.width,mt.height,mt.depth,0,Tt,Qt,mt.data);else if(y.isFramebufferTexture){if(Rt)if(Et)e.texStorage2D(i.TEXTURE_2D,$t,k,mt.width,mt.height);else{let bt=mt.width,ie=mt.height;for(let Bt=0;Bt<$t;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,k,bt,ie,0,Tt,Qt,null),bt>>=1,ie>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==bt){bt.appendChild(mt),f.add(y),bt.onpaint=re=>{let Ne=re.changedElements;for(let ht of f)Ne.includes(ht.image)&&(ht.needsUpdate=!0)},bt.requestPaint();return}let ie;try{ie=bt.getElementImageDefaultSize(mt)}catch(re){if(re.name!=="InvalidStateError")throw re;bt.requestPaint();return}let Bt=Math.ceil(ie.width),Dt=Math.ceil(ie.height);if(Bt===0||Dt===0)return;(Rt||L.__width!==Bt||L.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Bt,L.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Bt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Et&&Rt){let bt=Jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,$t,k,bt.width,bt.height)}for(let bt=0,ie=vt.length;bt<ie;bt++)dt=vt[bt],Et?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Tt,Qt,dt):e.texImage2D(i.TEXTURE_2D,bt,k,Tt,Qt,dt);y.generateMipmaps=!1}else if(Et){if(Rt){let bt=Jt(mt);e.texStorage2D(i.TEXTURE_2D,$t,k,bt.width,bt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Qt,mt)}else e.texImage2D(i.TEXTURE_2D,0,k,Tt,Qt,mt);C(y)&&y.mipmapsAutoUpdate===!0&&S(Mt),Ct.__version=Lt.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function z(L,y,st){if(y.image.length!==6)return;let Mt=B(L,y),xt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+st);let Lt=n.get(xt);if(xt.version!==Lt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+st);let Ct=pe.getPrimaries(pe.workingColorSpace),pt=y.colorSpace===Mi?null:pe.getPrimaries(y.colorSpace),mt=y.colorSpace===Mi||Ct===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Tt=y.isCompressedTexture||y.image[0].isCompressedTexture,Qt=y.image[0]&&y.image[0].isDataTexture,k=[];for(let Dt=0;Dt<6;Dt++)!Tt&&!Qt?k[Dt]=M(y.image[Dt],!0,s.maxCubemapSize):k[Dt]=Qt?y.image[Dt].image:y.image[Dt],k[Dt]=Ht(y,k[Dt]);let dt=k[0],vt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),Rt=T(y.internalFormat,vt,Et,y.normalized,y.colorSpace),Nt=y.isVideoTexture!==!0,$t=Lt.__version===void 0||Mt===!0,bt=xt.dataReady,ie=b(y,dt);R(i.TEXTURE_CUBE_MAP,y);let Bt;if(y.isDepthTexture){if(Rt=g(y.format===ai,y.type),$t)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,dt.width,dt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Rt,dt.width,dt.height,0,vt,Et,null)}else if(Tt){Nt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Rt,dt.width,dt.height);for(let Dt=0;Dt<6;Dt++){Bt=k[Dt].mipmaps;for(let re=0;re<Bt.length;re++){let Ne=Bt[re];y.format!==qn?vt!==null?Nt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,0,0,Ne.width,Ne.height,vt,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,Rt,Ne.width,Ne.height,0,Ne.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,0,0,Ne.width,Ne.height,vt,Et,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,Rt,Ne.width,Ne.height,0,vt,Et,Ne.data)}}}else{if(Bt=y.mipmaps,Nt&&$t){Bt.length>0&&ie++;let Dt=Jt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Rt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Qt){Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,k[Dt].width,k[Dt].height,vt,Et,k[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Rt,k[Dt].width,k[Dt].height,0,vt,Et,k[Dt].data);for(let re=0;re<Bt.length;re++){let ht=Bt[re].image[Dt].image;Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,0,0,ht.width,ht.height,vt,Et,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,Rt,ht.width,ht.height,0,vt,Et,ht.data)}}else{Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,vt,Et,k[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Rt,vt,Et,k[Dt]);for(let re=0;re<Bt.length;re++){let Ne=Bt[re];Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,0,0,vt,Et,Ne.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,Rt,vt,Et,Ne.image[Dt])}}}C(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Lt.__version=xt.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function Y(L,y,st,Mt,xt,Lt){let Ct=r.convert(st.format,st.colorSpace),pt=r.convert(st.type),mt=T(st.internalFormat,Ct,pt,st.normalized,st.colorSpace),Tt=n.get(y),Qt=n.get(st);if(Qt.__renderTarget=y,!Tt.__hasExternalTextures){let k=Math.max(1,y.width>>Lt),dt=Math.max(1,y.height>>Lt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Lt,mt,k,dt,y.depth,0,Ct,pt,null):e.texImage2D(xt,Lt,mt,k,dt,0,Ct,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,xt,Qt.__webglTexture,0,ae(y)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,xt,Qt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(L,y,st){if(i.bindRenderbuffer(i.RENDERBUFFER,L),y.depthBuffer){let Mt=y.depthTexture,xt=Mt&&Mt.isDepthTexture?Mt.type:null,Lt=g(y.stencilBuffer,xt),Ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(y),Lt,y.width,y.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(y),Lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,L)}else{let Mt=y.textures;for(let xt=0;xt<Mt.length;xt++){let Lt=Mt[xt],Ct=r.convert(Lt.format,Lt.colorSpace),pt=r.convert(Lt.type),mt=T(Lt.internalFormat,Ct,pt,Lt.normalized,Lt.colorSpace);St(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(y),mt,y.width,y.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(y),mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(L,y,st){let Mt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(y.depthTexture);xt.__renderTarget=y;let Lt=Mt?y.depthTexture.image[0]:y.depthTexture.image;(!xt.__webglTexture||Lt.width!==y.width||Lt.height!==y.height)&&(Lt.width=y.width,Lt.height=y.height,y.depthTexture.needsUpdate=!0),Mt?A(y.depthTexture,0):wt(y.depthTexture,0);let Ct=xt.__webglTexture,pt=ae(y),mt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Tt=y.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ei)St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,mt,Ct,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,mt,Ct,0);else if(y.depthTexture.format===ai)St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,mt,Ct,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,mt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(L){let y=n.get(L),st=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){let Mt=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Mt){let xt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Mt.removeEventListener("dispose",xt)};Mt.addEventListener("dispose",xt),y.__depthDisposeCallback=xt}y.__boundDepthTexture=Mt}if(L.depthTexture&&!y.__autoAllocateDepthBuffer)if(st)for(let Mt=0;Mt<6;Mt++)J(y.__webglFramebuffer[Mt],L,Mt);else L.texture.mipmaps.length>0?J(y.__webglFramebuffer[0],L,0):J(y.__webglFramebuffer,L,0);else if(st){y.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Mt]),y.__webglDepthbuffer[Mt]===void 0)y.__webglDepthbuffer[Mt]=i.createRenderbuffer(),nt(y.__webglDepthbuffer[Mt],L,!1);else{let xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=y.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Lt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),nt(y.__webglDepthbuffer,L,!1);else{let xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(L,y,st){let Mt=n.get(L);y!==void 0&&Y(Mt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Q(L)}function ft(L){let y=L.texture,st=n.get(L),Mt=n.get(y);L.addEventListener("dispose",tt),G(L);let xt=L.textures,Lt=L.isWebGLCubeRenderTarget===!0,Ct=xt.length>1;if(Ct||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=y.version,a.memory.textures++),Lt){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let mt=0;mt<y.mipmaps.length;mt++)st.__webglFramebuffer[pt][mt]=i.createFramebuffer()}else st.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)st.__webglFramebuffer[pt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let pt=0,mt=xt.length;pt<mt;pt++){let Tt=n.get(xt[pt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&St(L)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<xt.length;pt++){let mt=xt[pt];st.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let Tt=r.convert(mt.format,mt.colorSpace),Qt=r.convert(mt.type),k=T(mt.internalFormat,Tt,Qt,mt.normalized,mt.colorSpace,L.isXRRenderTarget===!0),dt=ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,k,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(st.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),R(i.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)Y(st.__webglFramebuffer[pt][mt],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else Y(st.__webglFramebuffer[pt],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);C(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let pt=0,mt=xt.length;pt<mt;pt++){let Tt=xt[pt],Qt=n.get(Tt),k=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Qt.__webglTexture),R(k,Tt),Y(st.__webglFramebuffer,L,Tt,i.COLOR_ATTACHMENT0+pt,k,0),C(Tt)&&S(k)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Mt.__webglTexture),R(pt,y),y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)Y(st.__webglFramebuffer[mt],L,y,i.COLOR_ATTACHMENT0,pt,mt);else Y(st.__webglFramebuffer,L,y,i.COLOR_ATTACHMENT0,pt,0);C(y)?S(pt):y.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Q(L)}function F(L){let y=L.textures;for(let st=0,Mt=y.length;st<Mt;st++){let xt=y[st];if(C(xt)&&xt.mipmapsAutoUpdate===!0){let Lt=E(L),Ct=n.get(xt).__webglTexture;e.bindTexture(Lt,Ct),S(Lt),e.unbindTexture()}}}let Wt=[];function Vt(L){if(L.samples>0){if(St(L)===!1){let y=L.textures,st=L.width,Mt=L.height,xt=i.COLOR_BUFFER_BIT,Lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(L),pt=y.length>1;if(pt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let Qt=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,st,Mt,0,0,st,Mt,xt,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+Tt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Wt.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let Qt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ae(L){return Math.min(s.maxSamples,L.samples)}function St(L){let y=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ue(L){let y=a.render.frame;h.get(L)!==y&&(h.set(L,y),L.update())}function Ht(L,y){let st=L.colorSpace,Mt=L.format,xt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||st!==sr&&st!==Mi&&(pe.getTransfer(st)===be?(Mt!==qn||xt!==xn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",st)),y}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=it,this.getTextureUnits=gt,this.setTextureUnits=At,this.setTexture2D=wt,this.setTexture2DArray=rt,this.setTexture3D=yt,this.setTextureCube=A,this.rebindTextures=V,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=St,this.dispose=K}function Wg(i,t){function e(n,s=Mi){let r,a=pe.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===qn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===Mo)return i.RED;if(n===So)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===Qr||n===Br||n===zr||n===kr)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Eo||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Po||n===Io||n===No||n===Vr||n===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Ro)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return r.COMPRESSED_R11_EAC;if(n===No)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Fo||n===Oo||n===Qo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Jo||n===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===jo||n===Gr||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Zg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Oc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,C,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,C):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===pn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===pn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),C=M.envMap,S=M.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,C){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=C*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===pn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jg(i,t,e,n){let s={},r={};function a(M,C){let S=C.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,C){let S=s[M.id];S===void 0&&(x(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let E=C.program;n.updateUBOMapping(M,E);let T=t.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let C=i.createBuffer(),S=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],S=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,g=S.length;T<g;T++){let b=S[T];if(Array.isArray(b))for(let G=0,U=b.length;G<U;G++)h(b[G],T,G,E);else h(b,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,C,S,E){if(u(M,C,S,E)===!0){let T=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let G=0;G<g.length;G++){let U=g[G],W=_(U,!0);f(U,M.__data,b),b+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function f(M,C,S){typeof M=="number"||typeof M=="boolean"?C[S]=M:M.isMatrix3?(C[S]=M.elements[0],C[S+1]=M.elements[1],C[S+2]=M.elements[2],C[S+3]=0,C[S+4]=M.elements[3],C[S+5]=M.elements[4],C[S+6]=M.elements[5],C[S+7]=0,C[S+8]=M.elements[6],C[S+9]=M.elements[7],C[S+10]=M.elements[8],C[S+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-S),S):M.toArray(C,S)}function u(M,C,S,E){let T=M.value,g=C+"_"+S;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let b=E[g],G=!1;for(let U=0;U<T.length;U++)p(T[U],b,U)===!0&&(G=!0);return G}return p(T,E,g)}function p(M,C,S){if(C[S]===void 0)return typeof M=="number"||typeof M=="boolean"?C[S]=M:ArrayBuffer.isView(M)?C[S]=M.slice():C[S]=M.clone(),!0;{let E=C[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return C[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function x(M){let C=M.uniforms,S=0,E=16;for(let g=0,b=C.length;g<b;g++){let G=Array.isArray(C[g])?C[g]:[C[g]];for(let U=0,W=G.length;U<W;U++){let tt=G[U],O=Array.isArray(tt.value)?tt.value:[tt.value],$=Array.isArray(C[g])||Array.isArray(tt.value),K=S;for(let j=0,et=O.length;j<et;j++){let X=O[j],it=_(X,$),gt=S%E,At=gt%it.boundary,Ot=gt+At;S+=At,Ot!==0&&E-Ot<it.storage&&(S+=E-Ot),j===0&&(K=S),S+=it.storage}let at=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new at((S-K)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=K}}let T=S%E;return T>0&&(S+=E-T),M.__size=S,M.__cache={},this}function _(M,C){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let C=M.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:d}}function Kg(){return oi===null&&(oi=new pr($g,16,16,Oi,Xn),oi.name="DFG_LUT",oi.minFilter=$e,oi.magFilter=$e,oi.wrapS=Cn,oi.wrapT=Cn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var dp,fp,pp,mp,gp,xp,_p,yp,vp,Mp,Sp,bp,wp,Tp,Ap,Ep,Lp,Cp,Rp,Pp,Ip,Np,Dp,Up,Fp,Op,Qp,Bp,zp,kp,Vp,Gp,Hp,Wp,Xp,qp,Yp,Zp,Jp,$p,Kp,jp,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,_0,y0,v0,M0,S0,b0,w0,T0,A0,E0,L0,C0,R0,P0,I0,N0,D0,U0,F0,O0,Q0,B0,z0,k0,V0,G0,H0,W0,X0,q0,Y0,Z0,J0,$0,K0,j0,tm,em,nm,im,sm,rm,am,om,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,_m,ym,vm,Mm,Sm,bm,wm,Tm,Am,Em,Lm,Cm,Rm,Pm,Im,Nm,Dm,Um,Fm,Om,Qm,Bm,zm,km,Vm,Gm,Hm,oe,Xr,rl,Wm,Wu,Xm,Hc,Ut,li,il,Ym,ud,Xu,t1,e1,dd,fd,n1,i1,s1,ol,m1,pd,md,gd,xd,_d,yd,qu,Yu,Zu,Ju,$u,Wc,Xc,qc,Vc,Vs,sg,rg,td,cg,sl,mg,xg,yg,Mg,bg,Ag,Zc,Jc,Dg,Qg,Bg,zg,kg,cd,Hr,Gc,Xg,qg,$c,Kc,Yg,vd,$g,oi,ll,Si=vl(()=>{kc();kc();dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vp=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ANISOTROPY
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform float backgroundBlurriness;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Qm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:dp,alphahash_pars_fragment:fp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:xp,aomap_fragment:_p,aomap_pars_fragment:yp,batching_pars_vertex:vp,batching_vertex:Mp,begin_vertex:Sp,beginnormal_vertex:bp,bsdfs:wp,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Rp,color_fragment:Pp,color_pars_fragment:Ip,color_pars_vertex:Np,color_vertex:Dp,common:Up,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Op,displacementmap_vertex:Qp,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:kp,colorspace_pars_fragment:Vp,envmap_fragment:Gp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:i0,envmap_vertex:qp,fog_vertex:Yp,fog_pars_vertex:Zp,fog_fragment:Jp,fog_pars_fragment:$p,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:jp,lights_lambert_fragment:t0,lights_lambert_pars_fragment:e0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:_0,map_pars_fragment:y0,map_particle_fragment:v0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:w0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:E0,morphtarget_vertex:L0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:P0,normal_pars_vertex:I0,normal_vertex:N0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:Q0,opaque_fragment:B0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:K0,skinning_vertex:j0,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:hm,background_vert:um,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:_m,distance_vert:ym,distance_frag:vm,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:wm,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Em,meshlambert_frag:Lm,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Nm,meshphong_frag:Dm,meshphysical_vert:Um,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Qm,points_vert:Bm,points_frag:zm,shadow_vert:km,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Hm},Xr=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:ts});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=$e),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},rl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new se(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Wm=256,Wu=256,Xm=512,Hc=class{constructor(t){this._cubeMapGenerator=new rl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nl(6/r),16),Wm),o=Math.min(2*a,Wu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=al(a,!1,!1),n.texture.minFilter=$e);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qm());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nl(s),Wu),Xm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=al(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ut={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},li={basic:{uniforms:rn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:rn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:rn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:rn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:rn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:rn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:rn([Ut.points,Ut.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:rn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:rn([Ut.common,Ut.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:rn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:rn([Ut.sprite,Ut.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:rn([Ut.common,Ut.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:rn([Ut.lights,Ut.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};li.physical={uniforms:rn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};il={r:0,b:0,g:0},Ym=new ye,ud=new Xt;ud.set(-1,0,0,0,1,0,0,0,1);Xu=256,t1=3,e1=20,dd=256,fd=16,n1=3,i1=new Z,s1=new Kt,ol=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(s1));let m=new Fs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xu,nl(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Fi?this._setSize(t.image.length===0?Xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=al(t,!1,!1),n=Math.log2(t)-t1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=al(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r1(),this._integrationMaterial=a1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(dd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};m1={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[_c]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};pd=new Ke,md=new xi(1,1),gd=new _r(1),xd=new or,_d=new qa,yd=new xr,qu=[],Yu=[],Zu=new Float32Array(16),Ju=new Float32Array(9),$u=new Float32Array(4);Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F1(e.type)}},Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ig(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};sg=37297,rg=0;td=new Xt;cg={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[_c]:"ACESFilmic",[vc]:"AgX",[Mc]:"Neutral",[yc]:"Custom"};sl=new Z;mg=/^[ \t]*#include +<([\w\d./]+)>/gm;xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;yg={[ji]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};Mg={[Fi]:"ENVMAP_MODE_REFRACTION"};bg={[pc]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};Ag=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jc(t),e.set(t,n)),n}},Jc=class{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}};Dg=0;Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`,zg=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],kg=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],cd=new ye,Hr=new Z,Gc=new Z;Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,x=null,_=typeof XRWebGLBinding<"u",m=new $c,d={},M=e.getContextAttributes(),C=null,S=null,E=[],T=[],g=new _t,b=null,G=null,U=new hn;U.viewport=new we;let W=new hn;W.viewport=new we;let tt=[U,W],O=new go,$=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let wt=E[ut];return wt===void 0&&(wt=new Rs,E[ut]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(ut){let wt=E[ut];return wt===void 0&&(wt=new Rs,E[ut]=wt),wt.getGripSpace()},this.getHand=function(ut){let wt=E[ut];return wt===void 0&&(wt=new Rs,E[ut]=wt),wt.getHandSpace()};function at(ut){let wt=T.indexOf(ut.inputSource);if(wt===-1)return;let rt=E[wt];rt!==void 0&&(rt.update(ut.inputSource,ut.frame,c||a),rt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function j(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",et);for(let ut=0;ut<E.length;ut++){let wt=T[ut];wt!==null&&(T[ut]=null,E[ut].disconnect(wt))}$=null,K=null,m.reset();for(let ut in d)delete d[ut];if(t.setRenderTarget(C),p=null,u=null,f=null,s=null,S=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),G!==null){let ut=G.camera;ut.fov=G.fov,ut.zoom=G.zoom,ut.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",j),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,yt=null,A=null;M.depth&&(A=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=M.stencil?ai:ei,yt=M.stencil?ns:Wn);let D={colorFormat:e.RGBA8,depthFormat:A,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(D),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Mn(u.textureWidth,u.textureHeight,{format:qn,type:xn,depthTexture:new xi(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Mn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(ut){for(let wt=0;wt<ut.removed.length;wt++){let rt=ut.removed[wt],yt=T.indexOf(rt);yt>=0&&(T[yt]=null,E[yt].disconnect(rt))}for(let wt=0;wt<ut.added.length;wt++){let rt=ut.added[wt],yt=T.indexOf(rt);if(yt===-1){for(let D=0;D<E.length;D++)if(D>=T.length){T.push(rt),yt=D;break}else if(T[D]===null){T[D]=rt,yt=D;break}if(yt===-1)break}let A=E[yt];A&&A.connect(rt)}}function X(ut,wt){wt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(wt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let wt=ut.near,rt=ut.far;m.texture!==null&&(m.depthNear>0&&(wt=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),O.near=W.near=U.near=wt,O.far=W.far=U.far=rt,($!==O.near||K!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),$=O.near,K=O.far),O.layers.mask=ut.layers.mask|6,U.layers.mask=O.layers.mask&-5,W.layers.mask=O.layers.mask&-3;let yt=ut.parent,A=O.cameras;X(O,yt);for(let D=0;D<A.length;D++)X(A[D],yt);O.projectionMatrix.copy(U.projectionMatrix),O.projectionMatrixInverse.copy(U.projectionMatrixInverse),G===null&&ut.isPerspectiveCamera&&(G={camera:ut,fov:ut.fov,zoom:ut.zoom}),it(ut,O,yt)};function it(ut,wt,rt){rt===null?ut.matrix.copy(wt.matrixWorld):(ut.matrix.copy(rt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(wt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(wt.projectionMatrix),ut.projectionMatrixInverse.copy(wt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Ha*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ut){l=ut,u!==null&&(u.fixedFoveation=ut),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ut)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(ut){return d[ut]};let gt=null;function At(ut,wt){if(h=wt.getViewerPose(c||a),x=wt,h!==null){let rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let yt=!1;rt.length!==O.cameras.length&&(O.cameras.length=0,yt=!0);for(let H=0;H<rt.length;H++){let R=rt[H],B=null;if(p!==null)B=p.getViewport(R);else{let I=f.getViewSubImage(u,R);B=I.viewport,H===0&&(t.setRenderTargetTextures(S,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(S))}let w=tt[H];w===void 0&&(w=new hn,w.layers.enable(H),w.viewport=new we,tt[H]=w),w.matrix.fromArray(R.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(R.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(B.x,B.y,B.width,B.height),H===0&&(O.matrix.copy(w.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),yt===!0&&O.cameras.push(w)}let A=s.enabledFeatures;if(A&&A.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let H=f.getDepthInformation(rt[0]);H&&H.isValid&&H.texture&&m.init(H,s.renderState)}if(A&&A.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let H=0;H<rt.length;H++){let R=rt[H].camera;if(R){let B=d[R];B||(B=new yr,d[R]=B);let w=f.getCameraImage(R);B.sourceTexture=w}}}}for(let rt=0;rt<E.length;rt++){let yt=T[rt],A=E[rt];yt!==null&&A!==void 0&&A.update(yt,wt,c||a)}gt&&gt(ut,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),x=null}let Ot=new hd;Ot.setAnimationLoop(At),this.setAnimationLoop=function(ut){gt=ut},this.dispose=function(){}}},Yg=new ye,vd=new Xt;vd.set(-1,0,0,0,1,0,0,0,1);$g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;ll=class{constructor(t={}){let{canvas:e=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=xn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=p,m=new Set([wo,bo,So]),d=new Set([xn,Wn,zs,ns,yo,vo]),M=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,g=[],b=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,W=!1,tt=null,O=null,$=null,K=null;this._outputColorSpace=Ze;let at=0,j=0,et=null,X=-1,it=null,gt=new we,At=new we,Ot=null,ut=new Kt(0),wt=0,rt=e.width,yt=e.height,A=1,D=null,P=null,H=new we(0,0,rt,yt),R=new we(0,0,rt,yt),B=!1,w=new Ri,I=new Ya,N=!1,z=!1,Y=new ye,nt=new Z,J=new we,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function ft(){return et===null?A:1}let F=n;function Wt(v,q){return e.getContext(v,q)}let Vt,ae,St,ue,Ht,Jt,L,y,st,Mt,xt,Lt,Ct,pt,mt,Tt,Qt,k,dt,vt,Et,Rt,Nt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),F===null){let q="webgl2";if(F=Wt(q,v),F===null)throw Wt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(v){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ee("WebGLRenderer: "+v.message),v}function $t(){Vt=new c1(F),Vt.init(),Et=new Wg(F,Vt),ae=new Km(F,Vt,t,Et),St=new Gg(F,Vt),ae.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),O=F.createFramebuffer(),$=F.createFramebuffer(),K=F.createFramebuffer(),ue=new d1(F),Ht=new Cg,Jt=new Hg(F,Vt,St,Ht,ae,Et,ue),L=new l1(U),y=new up(F),Rt=new Jm(F,y),st=new h1(F,y,ue,Rt),Mt=new p1(F,st,y,Rt,ue),k=new f1(F,ae,Jt),mt=new jm(Ht),xt=new Lg(U,L,Vt,ae,Rt,mt),Lt=new Zg(U,Ht),Ct=new Pg,pt=new Og(Vt),Qt=new Zm(U,L,St,Mt,x,l),Tt=new Vg(U,Mt,ae),Nt=new Jg(F,ue,ae,St),dt=new $m(F,Vt,ue),vt=new u1(F,Vt,ue),ue.programs=xt.programs,U.capabilities=ae,U.extensions=Vt,U.properties=Ht,U.renderLists=Ct,U.shadowMap=Tt,U.state=St,U.info=ue}_!==xn&&(G=new g1(_,e.width,e.height,o,s,r));let bt=new Kc(U,F);this.xr=bt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let v=Vt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Vt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(v){v===void 0||v===A||(A=v,this.setSize(rt,yt,!1))},this.getSize=function(v){return v.set(rt,yt)},this.setSize=function(v,q,ct=!0){if(bt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=v,yt=q,e.width=Math.floor(v*A),e.height=Math.floor(q*A),ct===!0&&(e.style.width=v+"px",e.style.height=q+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,v,q)},this.getDrawingBufferSize=function(v){return v.set(rt*A,yt*A).floor()},this.setDrawingBufferSize=function(v,q,ct){rt=v,yt=q,A=ct,e.width=Math.floor(v*ct),e.height=Math.floor(q*ct),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,v,q)},this.setEffects=function(v){if(_===xn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let q=0;q<v.length;q++)if(v[q].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(H)},this.setViewport=function(v,q,ct,ot){v.isVector4?H.set(v.x,v.y,v.z,v.w):H.set(v,q,ct,ot),St.viewport(gt.copy(H).multiplyScalar(ft()).round())},this.getScissor=function(v){return v.copy(R)},this.setScissor=function(v,q,ct,ot){v.isVector4?R.set(v.x,v.y,v.z,v.w):R.set(v,q,ct,ot),St.scissor(At.copy(R).multiplyScalar(ft()).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(v){St.setScissorTest(B=v)},this.setOpaqueSort=function(v){D=v},this.setTransparentSort=function(v){P=v},this.getClearColor=function(v){return v.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(v=!0,q=!0,ct=!0){let ot=0;if(v){let lt=!1;if(et!==null){let Pt=et.texture.format;lt=m.has(Pt)}if(lt){let Pt=et.texture.type,zt=d.has(Pt),It=Qt.getClearColor(),Ft=Qt.getClearAlpha(),Zt=It.r,ne=It.g,fe=It.b;zt?(M[0]=Zt,M[1]=ne,M[2]=fe,M[3]=Ft,F.clearBufferuiv(F.COLOR,0,M)):(C[0]=Zt,C[1]=ne,C[2]=fe,C[3]=Ft,F.clearBufferiv(F.COLOR,0,C))}else ot|=F.COLOR_BUFFER_BIT}q&&(ot|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(ot|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&F.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),tt=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),G!==null&&G.dispose(),Qt.dispose(),Ct.dispose(),pt.dispose(),Jt.dispose(),Ht.dispose(),L.dispose(),Mt.dispose(),st.dispose(),Rt.dispose(),Nt.dispose(),xt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Fe),bt.removeEventListener("sessionend",Oe),me.stop()};function ie(v){v.preventDefault(),Dc("WebGLRenderer: Context Lost."),W=!0}function Bt(){Dc("WebGLRenderer: Context Restored."),W=!1;let v=ue.autoReset,q=Tt.enabled,ct=Tt.autoUpdate,ot=Tt.needsUpdate,lt=Tt.type;$t(),ue.autoReset=v,Tt.enabled=q,Tt.autoUpdate=ct,Tt.needsUpdate=ot,Tt.type=lt}function Dt(v){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function re(v){let q=v.target;q.removeEventListener("dispose",re),Ne(q)}function Ne(v){ht(v),Ht.remove(v)}function ht(v){let q=Ht.get(v).programs;q!==void 0&&(q.forEach(function(ct){xt.releaseProgram(ct)}),(v.isShaderMaterial||v.isNodeMaterial)&&xt.releaseShaderCache(v))}this.renderBufferDirect=function(v,q,ct,ot,lt,Pt){q===null&&(q=Q);let zt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,It=Wd(v,q,ct,ot,lt);St.setMaterial(ot,zt);let Ft=ct.index,Zt=1;if(ot.wireframe===!0){if(Ft=st.getWireframeAttribute(ct),Ft===void 0)return;Zt=2}let ne=ct.drawRange,fe=ct.attributes.position,Gt=ne.start*Zt,le=(ne.start+ne.count)*Zt;Pt!==null&&(Gt=Math.max(Gt,Pt.start*Zt),le=Math.min(le,(Pt.start+Pt.count)*Zt)),Ft!==null?(Gt=Math.max(Gt,0),le=Math.min(le,Ft.count)):fe!=null&&(Gt=Math.max(Gt,0),le=Math.min(le,fe.count));let Qe=le-Gt;if(Qe<0||Qe===1/0)return;Rt.setup(lt,ot,It,ct,Ft);let Ce,Ae=dt;if(Ft!==null&&(Ce=y.get(Ft),Ae=vt,Ae.setIndex(Ce)),lt.isMesh)ot.wireframe===!0?(St.setLineWidth(ot.wireframeLinewidth*ft()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(lt.isLine){let tn=ot.linewidth;tn===void 0&&(tn=1),St.setLineWidth(tn*ft()),lt.isLineSegments?Ae.setMode(F.LINES):lt.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else lt.isPoints?Ae.setMode(F.POINTS):lt.isSprite&&Ae.setMode(F.TRIANGLES);if(lt.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let tn=lt._multiDrawStarts,kt=lt._multiDrawCounts,cn=lt._multiDrawCount,ve=Ft?y.get(Ft).bytesPerElement:1,Vi=Ht.get(ot).currentProgram.getUniforms();for(let en=0;en<cn;en++)Vi.setValue(F,"_gl_DrawID",en),Ae.render(tn[en]/ve,kt[en])}else if(lt.isInstancedMesh)Ae.renderInstances(Gt,Qe,lt.count);else if(ct.isInstancedBufferGeometry){let tn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,kt=Math.min(ct.instanceCount,tn);Ae.renderInstances(Gt,Qe,kt)}else Ae.render(Gt,Qe)};function qt(v,q,ct,ot){tt!==null&&v.isNodeMaterial&&tt.setObject(ot,v),N===!0&&mt.setState(v,ct,!1),v.transparent===!0&&v.side===An&&v.forceSinglePass===!1?(v.side=pn,v.needsUpdate=!0,Fn(v,q,ot),v.side=Ui,v.needsUpdate=!0,Fn(v,q,ot),v.side=An):Fn(v,q,ot)}this.compile=function(v,q,ct=null){ct===null&&(ct=v),tt!==null&&tt.renderStart(v,q,ct),T=pt.get(ct),T.init(q),b.push(T),ct.traverseVisible(function(lt){lt.isLight&&lt.layers.test(q.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),v!==ct&&v.traverseVisible(function(lt){lt.isLight&&lt.layers.test(q.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),T.setupLights(),tt!==null&&tt.updateLights(T.state.lightsArray),z=this.localClippingEnabled,N=mt.init(this.clippingPlanes,z),N===!0&&mt.setGlobalState(this.clippingPlanes,q),tt!==null&&Tt.render(T.state.shadowsArray,ct,q);let ot=new Set;return v.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Pt=lt.material;if(Pt)if(Array.isArray(Pt))for(let zt=0;zt<Pt.length;zt++){let It=Pt[zt];qt(It,ct,q,lt),ot.add(It)}else qt(Pt,ct,q,lt),ot.add(Pt)}),T=b.pop(),tt!==null&&tt.renderEnd(),ot},this.compileAsync=function(v,q,ct=null){let ot=this.compile(v,q,ct);return new Promise(lt=>{function Pt(){if(ot.forEach(function(zt){let Ft=Ht.get(zt).currentProgram;(Ft===void 0||Ft.isReady())&&ot.delete(zt)}),ot.size===0){lt(v);return}setTimeout(Pt,10)}Vt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Yt=null;function de(v){Yt&&Yt(v)}function Fe(){me.stop()}function Oe(){me.start()}let me=new hd;me.setAnimationLoop(de),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(v){Yt=v,bt.setAnimationLoop(v),v===null?me.stop():me.start()},bt.addEventListener("sessionstart",Fe),bt.addEventListener("sessionend",Oe),this.render=function(v,q){if(q!==void 0&&q.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;tt!==null&&tt.renderStart(v,q);let ct=bt.enabled===!0&&bt.isPresenting===!0,ot=G!==null&&(et===null||ct)&&G.begin(U,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(q),q=bt.getCamera()),v.isScene===!0&&v.onBeforeRender(U,v,q,et),T=pt.get(v,b.length),T.init(q),T.state.textureUnits=Jt.getTextureUnits(),b.push(T),Y.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?I.setFromArrayCamera(q):w.setFromProjectionMatrix(Y,Rn,q.reversedDepth),z=this.localClippingEnabled,N=mt.init(this.clippingPlanes,z),E=Ct.get(v,g.length),E.init(),g.push(E),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let zt=U.xr.getDepthSensingMesh();zt!==null&&Se(zt,q,-1/0,U.sortObjects)}Se(v,q,0,U.sortObjects),E.finish(),tt!==null&&tt.updateLights(T.state.lightsArray),U.sortObjects===!0&&E.sort(D,P),V=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,V&&Qt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),N===!0&&mt.beginShadows();let lt=T.state.shadowsArray;if(Tt.render(lt,v,q),N===!0&&mt.endShadows(),(ot&&G.hasRenderPass())===!1){let zt=E.opaque,It=E.transmissive;if(T.setupLights(),q.isArrayCamera){let Ft=q.cameras;if(It.length>0)for(let Zt=0,ne=Ft.length;Zt<ne;Zt++){let fe=Ft[Zt];Be(zt,It,v,fe)}V&&Qt.render(v);for(let Zt=0,ne=Ft.length;Zt<ne;Zt++){let fe=Ft[Zt];Te(E,v,fe,fe.viewport)}}else It.length>0&&Be(zt,It,v,q),V&&Qt.render(v),Te(E,v,q)}et!==null&&j===0&&(Jt.updateMultisampleRenderTarget(et),Jt.updateRenderTargetMipmap(et)),ot&&G.end(U),v.isScene===!0&&v.onAfterRender(U,v,q),Rt.resetDefaultState(),X=-1,it=null,b.pop(),b.length>0?(T=b[b.length-1],Jt.setTextureUnits(T.state.textureUnits),N===!0&&mt.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,tt!==null&&tt.renderEnd()};function Se(v,q,ct,ot){if(v.visible===!1)return;if(v.layers.test(q.layers)){if(v.isGroup)ct=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(q);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let zt=q.isArrayCamera?I:w;if(!v.frustumCulled||v.intersectsFrustum(zt)){ot&&J.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Y);let It=Mt.update(v),Ft=v.material;Ft.visible&&E.push(v,It,Ft,ct,J.z,null,q)}}else if(v.isMesh||v.isLine||v.isPoints){let zt=q.isArrayCamera?I:w;if(!v.frustumCulled||v.intersectsFrustum(zt)){let It=Mt.update(v),Ft=v.material;if(ot&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),J.copy(v.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),J.copy(It.boundingSphere.center)),J.applyMatrix4(v.matrixWorld).applyMatrix4(Y)),Array.isArray(Ft)){let Zt=It.groups;for(let ne=0,fe=Zt.length;ne<fe;ne++){let Gt=Zt[ne],le=Ft[Gt.materialIndex];le&&le.visible&&E.push(v,It,le,ct,J.z,Gt,q)}}else Ft.visible&&E.push(v,It,Ft,ct,J.z,null,q)}}}let Pt=v.children;for(let zt=0,It=Pt.length;zt<It;zt++)Se(Pt[zt],q,ct,ot)}function Te(v,q,ct,ot){let{opaque:lt,transmissive:Pt,transparent:zt}=v;T.setupLightsView(ct),N===!0&&mt.setGlobalState(U.clippingPlanes,ct),ot&&St.viewport(gt.copy(ot)),lt.length>0&&Je(lt,q,ct),Pt.length>0&&Je(Pt,q,ct),zt.length>0&&Je(zt,q,ct),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Be(v,q,ct,ot){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ot.id]===void 0){let Gt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ot.id]=new Mn(1,1,{generateMipmaps:!0,type:Gt?Xn:xn,minFilter:vi,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Pt=T.state.transmissionRenderTarget[ot.id],zt=ot.viewport||gt;Pt.setSize(zt.z*U.transmissionResolutionScale,zt.w*U.transmissionResolutionScale);let It=U.getRenderTarget(),Ft=U.getActiveCubeFace(),Zt=U.getActiveMipmapLevel();U.setRenderTarget(Pt),U.getClearColor(ut),wt=U.getClearAlpha(),wt<1&&U.setClearColor(16777215,.5),U.clear(),V&&Qt.render(ct);let ne=U.toneMapping;U.toneMapping=Nn;let fe=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),T.setupLightsView(ot),N===!0&&mt.setGlobalState(U.clippingPlanes,ot),Je(v,ct,ot),Jt.updateMultisampleRenderTarget(Pt),Jt.updateRenderTargetMipmap(Pt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let le=0,Qe=q.length;le<Qe;le++){let Ce=q[le],{object:Ae,geometry:tn,material:kt,group:cn}=Ce;if(kt.side===An&&Ae.layers.test(ot.layers)){let ve=kt.side;kt.side=pn,kt.needsUpdate=!0,Ve(Ae,ct,ot,tn,kt,cn),kt.side=ve,kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Jt.updateMultisampleRenderTarget(Pt),Jt.updateRenderTargetMipmap(Pt))}U.setRenderTarget(It,Ft,Zt),U.setClearColor(ut,wt),fe!==void 0&&(ot.viewport=fe),U.toneMapping=ne}function Je(v,q,ct){let ot=q.isScene===!0?q.overrideMaterial:null;for(let lt=0,Pt=v.length;lt<Pt;lt++){let zt=v[lt],{object:It,geometry:Ft,group:Zt}=zt,ne=zt.material;ne.allowOverride===!0&&ot!==null&&(ne=ot),It.layers.test(ct.layers)&&Ve(It,q,ct,Ft,ne,Zt)}}function Ve(v,q,ct,ot,lt,Pt){tt!==null&&lt.isNodeMaterial&&tt.setObject(v,lt),v.onBeforeRender(U,q,ct,ot,lt,Pt),v.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),lt.onBeforeRender(U,q,ct,ot,v,Pt),lt.transparent===!0&&lt.side===An&&lt.forceSinglePass===!1?(lt.side=pn,lt.needsUpdate=!0,U.renderBufferDirect(ct,q,ot,lt,v,Pt),lt.side=Ui,lt.needsUpdate=!0,U.renderBufferDirect(ct,q,ot,lt,v,Pt),lt.side=An):U.renderBufferDirect(ct,q,ot,lt,v,Pt),v.onAfterRender(U,q,ct,ot,lt,Pt)}function _e(v){let q=0;for(let ct of v)ct.texture!==null&&q++;return q}function Fn(v,q,ct){q.isScene!==!0&&(q=Q);let ot=Ht.get(v),lt=T.state.lights,Pt=T.state.shadowsArray,zt=lt.state.version,It=xt.getParameters(v,lt.state,Pt,q,ct,T.state.lightProbeGridArray),Ft=xt.getProgramCacheKey(It),Zt=ot.programs;ot.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?q.environment:null,ot.fog=q.fog;let ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;ot.envMap=L.get(v.envMap||ot.environment,ne),ot.envMapRotation=ot.environment!==null&&v.envMap===null?q.environmentRotation:v.envMapRotation,Zt===void 0&&(v.addEventListener("dispose",re),Zt=new Map,ot.programs=Zt,ot.programVariants=new Map);let fe=Zt.get(Ft);if(fe!==void 0){if(ot.currentProgram===fe&&ot.lightsStateVersion===zt)return uh(v,It),fe}else It.uniforms=xt.getUniforms(v),tt!==null&&v.isNodeMaterial&&tt.build(v,ct,It),v.onBeforeCompile(It,U),fe=xt.acquireProgram(It,Ft),Zt.set(Ft,fe),ot.uniforms=It.uniforms;let Gt=ot.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Gt.clippingPlanes=mt.uniform),uh(v,It),ot.needsLights=qd(v),ot.lightsStateVersion=zt,ot.needsLights&&(Gt.ambientLightColor.value=lt.state.ambient,Gt.sunLights.value=lt.state.sun,Gt.sunLightShadows.value=lt.state.sunShadow,Gt.directionalLights.value=lt.state.directional,Gt.directionalLightShadows.value=lt.state.directionalShadow,Gt.spotLights.value=lt.state.spot,Gt.spotLightShadows.value=lt.state.spotShadow,Gt.rectAreaLights.value=lt.state.rectArea,Gt.ltc_1.value=lt.state.rectAreaLTC1,Gt.ltc_2.value=lt.state.rectAreaLTC2,Gt.pointLights.value=lt.state.point,Gt.pointLightShadows.value=lt.state.pointShadow,Gt.hemisphereLights.value=lt.state.hemi,Gt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Gt.sunShadowCascade.value=lt.state.sunShadowCascade,Gt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Gt.spotLightMatrix.value=lt.state.spotLightMatrix,Gt.spotLightMap.value=lt.state.spotLightMap,Gt.pointShadowMatrix.value=lt.state.pointShadowMatrix),ot.numLightProbeGrids=_e(T.state.lightProbeGridArray),ot.currentProgram=fe,ot.uniformsList=null,fe}function Hd(v,q,ct,ot,lt){let Pt=Ht.get(v),zt=Pt.currentProgram.id+","+ot+","+lt,It=Pt.programVariants.get(zt);return It===void 0?(It=Fn(v,q,ct),Pt.programVariants.set(zt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=ot,Pt.toneMapping=lt),It}function hh(v){if(v.uniformsList===null){let q=v.currentProgram.getUniforms();v.uniformsList=Vs.seqWithValue(q.seq,v.uniforms)}return v.uniformsList}function uh(v,q){let ct=Ht.get(v);ct.outputColorSpace=q.outputColorSpace,ct.batching=q.batching,ct.batchingColor=q.batchingColor,ct.instancing=q.instancing,ct.instancingColor=q.instancingColor,ct.instancingMorph=q.instancingMorph,ct.skinning=q.skinning,ct.morphTargets=q.morphTargets,ct.morphNormals=q.morphNormals,ct.morphColors=q.morphColors,ct.morphTargetsCount=q.morphTargetsCount,ct.numClippingPlanes=q.numClippingPlanes,ct.numIntersection=q.numClipIntersection,ct.vertexAlphas=q.vertexAlphas,ct.vertexTangents=q.vertexTangents,ct.toneMapping=q.toneMapping}function Wd(v,q,ct,ot,lt){q.isScene!==!0&&(q=Q),Jt.resetTextureUnits();let Pt=q.fog,zt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?q.environment:null,It=et===null?U.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:pe.workingColorSpace,Ft=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Zt=L.get(ot.envMap||zt,Ft),ne=ot.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,fe=!!ct.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Gt=!!ct.morphAttributes.position,le=!!ct.morphAttributes.normal,Qe=!!ct.morphAttributes.color,Ce=Nn;ot.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ce=U.toneMapping);let Ae=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,tn=Ae!==void 0?Ae.length:0,kt=Ht.get(ot),cn=T.state.lights;if(N===!0&&(z===!0||v!==it)){let Re=v===it&&ot.id===X;mt.setState(ot,v,Re)}let ve=!1,Vi=!1;ot.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==cn.state.version||lt.isBatchedMesh&&kt.batching===!1||!lt.isBatchedMesh&&kt.batching===!0||lt.isBatchedMesh&&kt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&kt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&kt.instancing===!1||!lt.isInstancedMesh&&kt.instancing===!0||lt.isSkinnedMesh&&kt.skinning===!1||!lt.isSkinnedMesh&&kt.skinning===!0||lt.isInstancedMesh&&kt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&kt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&kt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&kt.instancingMorph===!1&&lt.morphTexture!==null||kt.envMap!==Zt||ot.fog===!0&&kt.fog!==Pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==mt.numPlanes||kt.numIntersection!==mt.numIntersection)||kt.vertexAlphas!==ne||kt.vertexTangents!==fe||kt.morphTargets!==Gt||kt.morphNormals!==le||kt.morphColors!==Qe||kt.morphTargetsCount!==tn||kt.numLightProbeGrids!==_e(T.state.lightProbeGridArray)?ve=!0:(kt.outputColorSpace!==It||kt.toneMapping!==Ce)&&(Vi=!0):(ve=!0,kt.__version=ot.version);let en=kt.currentProgram;(ve===!0||Vi===!0)&&(en=Vi===!0?Hd(ot,q,lt,It,Ce):Fn(ot,q,lt),tt&&ot.isNodeMaterial&&tt.onUpdateProgram(ot,en,kt));let ia=!1,Ti=!1,Gi=!1,ge=en.getUniforms(),Ye=kt.uniforms;if(St.useProgram(en.program)&&(ia=!0,Ti=!0,Gi=!0),ot.id!==X&&(X=ot.id,Ti=!0),ia||it!==v){St.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ge.setValue(F,"projectionMatrix",v.projectionMatrix),ge.setValue(F,"viewMatrix",v.matrixWorldInverse);let Ge=ge.map.cameraPosition;Ge!==void 0&&Ge.setValue(F,nt.setFromMatrixPosition(v.matrixWorld)),ae.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ge.setValue(F,"isOrthographic",v.isOrthographicCamera===!0),it!==v&&(it=v,Ti=!0,Gi=!0)}if(kt.needsLights&&(cn.state.sunShadowMap.length>0&&ge.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Jt),cn.state.directionalShadowMap.length>0&&ge.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Jt),cn.state.spotShadowMap.length>0&&ge.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Jt),cn.state.pointShadowMap.length>0&&ge.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Jt)),lt.isSkinnedMesh){ge.setOptional(F,lt,"bindMatrix"),ge.setOptional(F,lt,"bindMatrixInverse");let Re=lt.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ge.setValue(F,"boneTexture",Re.boneTexture,Jt))}lt.isBatchedMesh&&(ge.setOptional(F,lt,"batchingTexture"),ge.setValue(F,"batchingTexture",lt._matricesTexture,Jt),ge.setOptional(F,lt,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",lt._indirectTexture,Jt),ge.setOptional(F,lt,"batchingColorTexture"),lt._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",lt._colorsTexture,Jt));let On=ct.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&k.update(lt,ct,en),(Ti||kt.receiveShadow!==lt.receiveShadow)&&(kt.receiveShadow=lt.receiveShadow,ge.setValue(F,"receiveShadow",lt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&q.environment!==null&&(Ye.envMapIntensity.value=q.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Kg()),Ti){if(ge.setValue(F,"toneMappingExposure",U.toneMappingExposure),kt.needsLights&&Xd(Ye,Gi),Pt&&ot.fog===!0&&Lt.refreshFogUniforms(Ye,Pt),Lt.refreshMaterialUniforms(Ye,ot,A,yt,T.state.transmissionRenderTarget[v.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Re=S,Ge=0;for(let $n of T.state.lightProbeGridArray)$n.texture!==null&&(Re.textures[Ge]=$n.texture,Re.min[Ge]=$n.boundingBox.min,Re.max[Ge]=$n.boundingBox.max,Re.resolution[Ge]=$n.resolution,Re.intensity[Ge]=$n.intensity,Ge++);for(let $n in Re)Re[$n].length=Ge;Ye.probesSH.value=Re.textures,Ye.probesMin.value=Re.min,Ye.probesMax.value=Re.max,Ye.probesResolution.value=Re.resolution,Ye.probesIntensity.value=Re.intensity}Vs.upload(F,hh(kt),Ye,Jt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Vs.upload(F,hh(kt),Ye,Jt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ge.setValue(F,"center",lt.center),ge.setValue(F,"modelViewMatrix",lt.modelViewMatrix),ge.setValue(F,"normalMatrix",lt.normalMatrix),ge.setValue(F,"modelMatrix",lt.matrixWorld),ot.uniformsGroups!==void 0){let Re=ot.uniformsGroups;for(let Ge=0,$n=Re.length;Ge<$n;Ge++){let fh=Re[Ge];Nt.update(fh,en),Nt.bind(fh,en)}}return en}function Xd(v,q){v.ambientLightColor.needsUpdate=q,v.sunLights.needsUpdate=q,v.sunLightShadows.needsUpdate=q,v.directionalLights.needsUpdate=q,v.directionalLightShadows.needsUpdate=q,v.pointLights.needsUpdate=q,v.pointLightShadows.needsUpdate=q,v.spotLights.needsUpdate=q,v.spotLightShadows.needsUpdate=q,v.rectAreaLights.needsUpdate=q,v.hemisphereLights.needsUpdate=q}function qd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,q,ct){let ot=Ht.get(v);ot.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Ht.get(v.texture).__webglTexture=q,Ht.get(v.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ct,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,q){let ct=Ht.get(v);ct.__webglFramebuffer=q,ct.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(v,q=0,ct=0){et=v,at=q,j=ct;let ot=null,lt=!1,Pt=!1;if(v){let It=Ht.get(v);if(It.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(F.FRAMEBUFFER,It.__webglFramebuffer),gt.copy(v.viewport),At.copy(v.scissor),Ot=v.scissorTest,St.viewport(gt),St.scissor(At),St.setScissorTest(Ot),X=-1;return}else if(It.__webglFramebuffer===void 0)Jt.setupRenderTarget(v);else if(It.__hasExternalTextures)Jt.rebindTextures(v,Ht.get(v.texture).__webglTexture,Ht.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ne=v.depthTexture;if(It.__boundDepthTexture!==ne){if(ne!==null&&Ht.has(ne)&&(v.width!==ne.image.width||v.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(v)}}let Ft=v.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let Zt=Ht.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?ot=Zt[q][ct]:ot=Zt[q],lt=!0):v.samples>0&&Jt.useMultisampledRTT(v)===!1?ot=Ht.get(v).__webglMultisampledFramebuffer:Array.isArray(Zt)?ot=Zt[ct]:ot=Zt,gt.copy(v.viewport),At.copy(v.scissor),Ot=v.scissorTest}else gt.copy(H).multiplyScalar(A).round(),At.copy(R).multiplyScalar(A).round(),Ot=B;if(ct!==0&&(ot=O),St.bindFramebuffer(F.FRAMEBUFFER,ot)&&St.drawBuffers(v,ot),St.viewport(gt),St.scissor(At),St.setScissorTest(Ot),lt){let It=Ht.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,ct)}else if(Pt){let It=q;for(let Ft=0;Ft<v.textures.length;Ft++){let Zt=Ht.get(v.textures[Ft]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ft,Zt.__webglTexture,ct,It)}}else if(v!==null&&ct!==0){let It=Ht.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,It.__webglTexture,ct)}X=-1};function dh(v){let q=Ht.get(v);return(q.__readFormat!==v.format||q.__readType!==v.type)&&(q.__readFormat=v.format,q.__readType=v.type,q.__formatReadable=ae.textureFormatReadable(v.format),q.__typeReadable=ae.textureTypeReadable(v.type)),q}this.readRenderTargetPixels=function(v,q,ct,ot,lt,Pt,zt,It=0){if(!(v&&v.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Ht.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Zt=St.getBoundFramebuffer(F.READ_FRAMEBUFFER);St.bindFramebuffer(F.READ_FRAMEBUFFER,Ft);try{let ne=v.textures[It],fe=ne.format,Gt=ne.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+It);let le=dh(ne);if(le.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=v.width-ot&&ct>=0&&ct<=v.height-lt&&F.readPixels(q,ct,ot,lt,Et.convert(fe),Et.convert(Gt),Pt)}finally{St.bindFramebuffer(F.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(v,q,ct,ot,lt,Pt,zt,It=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Ht.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(q>=0&&q<=v.width-ot&&ct>=0&&ct<=v.height-lt){let Zt=St.getBoundFramebuffer(F.READ_FRAMEBUFFER);St.bindFramebuffer(F.READ_FRAMEBUFFER,Ft);let ne=v.textures[It],fe=ne.format,Gt=ne.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+It);let le=dh(ne);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,Pt.byteLength,F.STREAM_READ),F.readPixels(q,ct,ot,lt,Et.convert(fe),Et.convert(Gt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(F.READ_FRAMEBUFFER,Zt);let Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nu(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Qe),F.deleteSync(Ce),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,q=null,ct=0){let ot=Math.pow(2,-ct),lt=Math.floor(v.image.width*ot),Pt=Math.floor(v.image.height*ot),zt=q!==null?q.x:0,It=q!==null?q.y:0;Jt.setTexture2D(v,0),St.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,ct,0,0,zt,It,lt,Pt),St.unbindTexture()},this.copyTextureToTexture=function(v,q,ct=null,ot=null,lt=0,Pt=0){let zt,It,Ft,Zt,ne,fe,Gt,le,Qe,Ce=v.isCompressedTexture?v.mipmaps[Pt]:v.image;if(ct!==null)zt=ct.max.x-ct.min.x,It=ct.max.y-ct.min.y,Ft=ct.isBox3?ct.max.z-ct.min.z:1,Zt=ct.min.x,ne=ct.min.y,fe=ct.isBox3?ct.min.z:0;else{let ge=Math.pow(2,-lt);zt=Math.floor(v.width*ge),It=Math.floor(v.height*ge),v.isDataArrayTexture?Ft=Ce.depth:v.isData3DTexture?Ft=Math.floor(Ce.depth*ge):Ft=1,Zt=0,ne=0,fe=0}ot!==null?(Gt=ot.x,le=ot.y,Qe=ot.z):(Gt=0,le=0,Qe=0);let Ae=Et.convert(q.format),tn=Et.convert(q.type),kt;q.isData3DTexture?(Jt.setTexture3D(q,0),kt=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Jt.setTexture2DArray(q,0),kt=F.TEXTURE_2D_ARRAY):(Jt.setTexture2D(q,0),kt=F.TEXTURE_2D),St.activeTexture(F.TEXTURE0),St.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),St.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),St.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let cn=St.getParameter(F.UNPACK_ROW_LENGTH),ve=St.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=St.getParameter(F.UNPACK_SKIP_PIXELS),en=St.getParameter(F.UNPACK_SKIP_ROWS),ia=St.getParameter(F.UNPACK_SKIP_IMAGES);St.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),St.pixelStorei(F.UNPACK_SKIP_PIXELS,Zt),St.pixelStorei(F.UNPACK_SKIP_ROWS,ne),St.pixelStorei(F.UNPACK_SKIP_IMAGES,fe);let Ti=v.isDataArrayTexture||v.isData3DTexture,Gi=q.isDataArrayTexture||q.isData3DTexture;if(v.isDepthTexture){let ge=Ht.get(v),Ye=Ht.get(q),On=Ht.get(ge.__renderTarget),Re=Ht.get(Ye.__renderTarget);St.bindFramebuffer(F.READ_FRAMEBUFFER,On.__webglFramebuffer),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ge=0;Ge<Ft;Ge++)Ti&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(v).__webglTexture,lt,fe+Ge),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(q).__webglTexture,Pt,Qe+Ge)),F.blitFramebuffer(Zt,ne,Zt+zt,ne+It,Gt,le,Gt+zt,le+It,F.DEPTH_BUFFER_BIT,F.NEAREST);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(lt!==0||v.isRenderTargetTexture||Ht.has(v)){let ge=Ht.get(v),Ye=Ht.get(q);St.bindFramebuffer(F.READ_FRAMEBUFFER,$),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,K);for(let On=0;On<Ft;On++)Ti?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.__webglTexture,lt,fe+On):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,lt),Gi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ye.__webglTexture,Pt,Qe+On):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ye.__webglTexture,Pt),lt!==0?F.blitFramebuffer(Zt,ne,Zt+zt,ne+It,Gt,le,Gt+zt,le+It,F.COLOR_BUFFER_BIT,F.NEAREST):Gi?F.copyTexSubImage3D(kt,Pt,Gt,le,Qe+On,Zt,ne,zt,It):F.copyTexSubImage2D(kt,Pt,Gt,le,Zt,ne,zt,It);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gi?v.isDataTexture||v.isData3DTexture?F.texSubImage3D(kt,Pt,Gt,le,Qe,zt,It,Ft,Ae,tn,Ce.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(kt,Pt,Gt,le,Qe,Ce.width,Ce.height,Ft,Ae,Ce.data):F.texSubImage3D(kt,Pt,Gt,le,Qe,zt,It,Ft,Ae,tn,Ce):v.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pt,Gt,le,zt,It,Ae,tn,Ce.data):v.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pt,Gt,le,Ce.width,Ce.height,Ae,Ce.data):F.texSubImage2D(F.TEXTURE_2D,Pt,Gt,le,zt,It,Ae,tn,Ce);St.pixelStorei(F.UNPACK_ROW_LENGTH,cn),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),St.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),St.pixelStorei(F.UNPACK_SKIP_ROWS,en),St.pixelStorei(F.UNPACK_SKIP_IMAGES,ia),Pt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&F.generateMipmap(kt),St.unbindTexture()},this.initRenderTarget=function(v){Ht.get(v).__webglFramebuffer===void 0&&Jt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Jt.setTextureCube(v,0):v.isData3DTexture?Jt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Jt.setTexture2DArray(v,0):Jt.setTexture2D(v,0),St.unbindTexture()},this.resetState=function(){at=0,j=0,et=null,St.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}});var Md={};Zd(Md,{COLOR:()=>te,cargarTextura:()=>eh,col:()=>Dn,conAnisotropia:()=>th,lienzo:()=>qr,mate:()=>qe,rectRedondo:()=>Qi,tarjeta:()=>Bi,texturas:()=>mn});async function eh(i){let t=new Image;t.src=`img/${i}.webp`,await t.decode();let e=new Ke(t);return e.colorSpace=Ze,e.anisotropy=jc,e.minFilter=vi,e.needsUpdate=!0,e.ancho=t.naturalWidth,e.alto=t.naturalHeight,mn[i]=e}function qr(i,t,e,n=2){let s=document.createElement("canvas");s.width=i*n,s.height=t*n;let r=s.getContext("2d");r.scale(n,n),e(r,i,t);let a=new Zi(s);return a.colorSpace=Ze,a.anisotropy=jc,a}function Qi(i,t,e){let n=new In,s=-i/2,r=-t/2,a=Math.PI;return e=Math.min(e,i/2,t/2),n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-a/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,a/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,a/2,a),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,a,a*1.5),n}function Bi(i,t,e,{r:n=.25,fondo:s=.14,canto:r="#e9e2d0"}={}){let a=new Ee,o=new se(new bn(Qi(t,e,n),{depth:s,bevelEnabled:!1,curveSegments:8}),qe(r));o.position.z=-s,o.castShadow=!0,a.add(o);let l=new Pi(Qi(t,e,n),10),c=l.attributes.position,h=l.attributes.uv;for(let u=0;u<c.count;u++)h.setXY(u,c.getX(u)/t+.5,c.getY(u)/e+.5);let f=new se(l,new Ie({map:i}));return f.position.z=.012,a.add(f),a.cara=f,a.cuerpo=o,a.w=t,a.h=e,a}var te,mn,jc,th,qe,Dn,ss=vl(()=>{Si();te={crema:"#F9F2BE",rosa:"#FBC4C7",rosaF:"#F29CA2",borde:"#BF6E77",vino:"#984A55",tinta:"#3B2328",claro:"#F4FAF6",menta2:"#BFE8D2",oro:"#FDC80C",oro2:"#FDD74B",oro3:"#C0981F",noche:"#241A2E",noche2:"#3A2947",papel:"#FFFDF5",cielo:"#A9DDF0"},mn={},jc=8,th=i=>{jc=Math.min(8,i)};qe=(i,t={})=>new _i({color:i,roughness:.62,metalness:0,...t});Dn=i=>new Kt(i)});Si();ss();Si();var nh={"0":[["M",300,11],["L",300,11],["Q",170,11,100.5,-84.5],["Q",31,-180,31,-355],["L",31,-355],["Q",31,-473,62,-553.5],["Q",93,-634,153,-675],["Q",213,-716,300,-716],["L",300,-716],["Q",431,-716,500,-624],["Q",569,-532,569,-356],["L",569,-356],["Q",569,-239,538,-157],["Q",507,-75,447,-32],["Q",387,11,300,11],["M",300,-135],["L",300,-135],["Q",348,-135,371.5,-187.5],["Q",395,-240,395,-356],["L",395,-356],["Q",395,-471,371.5,-520.5],["Q",348,-570,300,-570],["L",300,-570],["Q",252,-570,228.5,-520.5],["Q",205,-471,205,-356],["L",205,-356],["Q",205,-240,228.5,-187.5],["Q",252,-135,300,-135]],"1":[["M",510,0],["L",157,0],["Q",120,0,100.5,-19.5],["Q",81,-39,81,-75],["L",81,-75],["Q",81,-111,100.5,-130],["Q",120,-149,157,-149],["L",157,-149],["L",247,-149],["L",247,-558],["L",331,-558],["L",186,-469],["Q",160,-453,137,-456.5],["Q",114,-460,98,-476],["Q",82,-492,77,-515],["Q",72,-538,81,-561],["Q",90,-584,117,-600],["L",117,-600],["L",255,-686],["Q",277,-700,300.5,-707],["Q",324,-714,350,-714],["L",350,-714],["Q",388,-714,409,-694.5],["Q",430,-675,430,-638],["L",430,-638],["L",430,-149],["L",510,-149],["Q",547,-149,566.5,-130],["Q",586,-111,586,-75],["L",586,-75],["Q",586,-39,566.5,-19.5],["Q",547,0,510,0],["L",510,0]],"2":[["M",492,0],["L",144,0],["Q",100,0,80.5,-20.5],["Q",61,-41,61,-81],["L",61,-81],["Q",61,-109,73.5,-131],["Q",86,-153,106,-174],["L",106,-174],["L",281,-357],["Q",320,-399,336.5,-429],["Q",353,-459,353,-489],["L",353,-489],["Q",353,-527,328,-546],["Q",303,-565,256,-565],["L",256,-565],["Q",232,-565,205,-558.5],["Q",178,-552,147,-536],["L",147,-536],["Q",120,-524,98.5,-529],["Q",77,-534,62.5,-551],["Q",48,-568,44.5,-590],["Q",41,-612,51,-633.5],["Q",61,-655,87,-669],["L",87,-669],["Q",133,-694,182.5,-705],["Q",232,-716,282,-716],["L",282,-716],["Q",364,-716,419.5,-692],["Q",475,-668,504,-622.5],["Q",533,-577,533,-510],["L",533,-510],["Q",533,-468,520.5,-428],["Q",508,-388,480.5,-348],["Q",453,-308,407,-263],["L",407,-263],["L",245,-103],["L",245,-149],["L",492,-149],["Q",529,-149,548.5,-130],["Q",568,-111,568,-75],["L",568,-75],["Q",568,-39,548.5,-19.5],["Q",529,0,492,0],["L",492,0]],"3":[["M",279,11],["L",279,11],["Q",228,11,177,1],["Q",126,-9,89,-27],["L",89,-27],["Q",57,-42,44.5,-64],["Q",32,-86,34,-109],["Q",36,-132,50.5,-150],["Q",65,-168,88.5,-174.5],["Q",112,-181,142,-168],["L",142,-168],["Q",179,-152,210,-146],["Q",241,-140,272,-140],["L",272,-140],["Q",308,-140,332,-148],["Q",356,-156,368,-172.5],["Q",380,-189,380,-214],["L",380,-214],["Q",380,-249,355.5,-265.5],["Q",331,-282,284,-282],["L",284,-282],["L",230,-282],["Q",192,-282,172,-301],["Q",152,-320,152,-355],["L",152,-355],["Q",152,-390,172,-409],["Q",192,-428,230,-428],["L",230,-428],["L",266,-428],["Q",295,-428,315.5,-436],["Q",336,-444,347,-459.5],["Q",358,-475,358,-498],["L",358,-498],["Q",358,-531,334.5,-548],["Q",311,-565,265,-565],["L",265,-565],["Q",237,-565,208,-559],["Q",179,-553,146,-538],["L",146,-538],["Q",120,-527,98.5,-533],["Q",77,-539,63.5,-556.5],["Q",50,-574,47,-595.5],["Q",44,-617,54,-638],["Q",64,-659,92,-673],["L",92,-673],["Q",134,-694,183.5,-705],["Q",233,-716,283,-716],["L",283,-716],["Q",362,-716,418,-693],["Q",474,-670,503.5,-626.5],["Q",533,-583,533,-522],["L",533,-522],["Q",533,-482,518,-448],["Q",503,-414,474,-391.5],["Q",445,-369,406,-359],["L",406,-359],["L",406,-373],["Q",476,-362,515.5,-314.5],["Q",555,-267,555,-196],["L",555,-196],["Q",555,-132,522,-85],["Q",489,-38,427,-13.5],["Q",365,11,279,11]],"4":[["M",406,9],["L",406,9],["Q",364,9,340.5,-14],["Q",317,-37,317,-82],["L",317,-82],["L",317,-118],["L",116,-118],["Q",72,-118,47.5,-138],["Q",23,-158,23,-199],["L",23,-199],["Q",23,-223,32,-245.5],["Q",41,-268,64,-300],["L",64,-300],["L",308,-656],["Q",328,-686,353,-700],["Q",378,-714,412,-714],["L",412,-714],["Q",450,-714,472,-691.5],["Q",494,-669,494,-623],["L",494,-623],["L",494,-257],["L",518,-257],["Q",556,-257,575.5,-239],["Q",595,-221,595,-188],["L",595,-188],["Q",595,-154,575.5,-136],["Q",556,-118,518,-118],["L",518,-118],["L",494,-118],["L",494,-82],["Q",494,-38,471.5,-14.5],["Q",449,9,406,9],["M",157,-257],["L",317,-257],["L",317,-493],["L",345,-493],["L",157,-214],["L",157,-257]],"5":[["M",295,11],["L",295,11],["Q",247,11,194,0],["Q",141,-11,96,-34],["L",96,-34],["Q",69,-48,58.5,-70.5],["Q",48,-93,51.5,-116],["Q",55,-139,69.5,-157],["Q",84,-175,106.5,-180.5],["Q",129,-186,156,-172],["L",156,-172],["Q",189,-156,224.5,-148],["Q",260,-140,291,-140],["L",291,-140],["Q",325,-140,349,-150],["Q",373,-160,385.5,-179],["Q",398,-198,398,-224],["L",398,-224],["Q",398,-264,371,-287],["Q",344,-310,299,-310],["L",299,-310],["Q",279,-310,255.5,-304],["Q",232,-298,207,-281],["L",207,-281],["Q",196,-275,177,-267.5],["Q",158,-260,138,-260],["L",138,-260],["Q",102,-260,85,-277],["Q",68,-294,68,-325],["L",68,-325],["L",68,-627],["Q",68,-665,88.5,-685],["Q",109,-705,146,-705],["L",146,-705],["L",460,-705],["Q",497,-705,517,-686],["Q",537,-667,537,-630],["L",537,-630],["Q",537,-594,517,-575],["Q",497,-556,460,-556],["L",460,-556],["L",241,-556],["L",241,-399],["L",199,-399],["Q",223,-427,262,-441.5],["Q",301,-456,347,-456],["L",347,-456],["Q",414,-456,465,-427.5],["Q",516,-399,544.5,-348],["Q",573,-297,573,-229],["L",573,-229],["Q",573,-157,539.5,-102.5],["Q",506,-48,443.5,-18.5],["Q",381,11,295,11]],"6":[["M",328,11],["L",328,11],["Q",235,11,170.5,-31],["Q",106,-73,72,-152.5],["Q",38,-232,38,-346],["L",38,-346],["Q",38,-433,60,-502],["Q",82,-571,124,-618.5],["Q",166,-666,226,-691],["Q",286,-716,362,-716],["L",362,-716],["Q",403,-716,445,-706],["Q",487,-696,525,-676],["L",525,-676],["Q",549,-664,558,-643.5],["Q",567,-623,564.5,-600.5],["Q",562,-578,549,-560.5],["Q",536,-543,514.5,-536],["Q",493,-529,466,-541],["L",466,-541],["Q",436,-555,410,-560],["Q",384,-565,360,-565],["L",360,-565],["Q",310,-565,277,-544.5],["Q",244,-524,227,-482.5],["Q",210,-441,210,-379],["L",210,-379],["L",210,-327],["L",195,-327],["Q",204,-370,228,-400.5],["Q",252,-431,287.5,-447],["Q",323,-463,367,-463],["L",367,-463],["Q",426,-463,472,-433.5],["Q",518,-404,545,-352],["Q",572,-300,572,-234],["L",572,-234],["Q",572,-162,541,-107],["Q",510,-52,455,-20.5],["Q",400,11,328,11],["M",318,-129],["L",318,-129],["Q",344,-129,363.5,-141],["Q",383,-153,393.5,-175],["Q",404,-197,404,-226],["L",404,-226],["Q",404,-256,393.5,-277.5],["Q",383,-299,363.5,-311.5],["Q",344,-324,318,-324],["L",318,-324],["Q",293,-324,273.5,-311.5],["Q",254,-299,243,-277.5],["Q",232,-256,232,-226],["L",232,-226],["Q",232,-197,243,-175],["Q",254,-153,273.5,-141],["Q",293,-129,318,-129]],"7":[["M",177,9],["L",177,9],["Q",143,9,122,-6.5],["Q",101,-22,98,-48],["Q",95,-74,112,-105],["L",112,-105],["L",389,-608],["L",389,-555],["L",108,-555],["Q",71,-555,50.5,-574],["Q",30,-593,30,-630],["L",30,-630],["Q",30,-667,50.5,-686],["Q",71,-705,108,-705],["L",108,-705],["L",484,-705],["Q",521,-705,545.5,-685],["Q",570,-665,570,-628],["L",570,-628],["Q",570,-596,560.5,-572.5],["Q",551,-549,537,-523],["L",537,-523],["L",281,-49],["Q",265,-18,240.5,-4.5],["Q",216,9,177,9]],"8":[["M",300,11],["L",300,11],["Q",215,11,153,-13.5],["Q",91,-38,58,-84],["Q",25,-130,25,-193],["L",25,-193],["Q",25,-244,45.5,-283],["Q",66,-322,102,-346.5],["Q",138,-371,184,-376],["L",184,-376],["L",184,-347],["Q",122,-360,83,-408],["Q",44,-456,44,-523],["L",44,-523],["Q",44,-584,75,-627],["Q",106,-670,164,-693],["Q",222,-716,300,-716],["L",300,-716],["Q",379,-716,436.5,-693],["Q",494,-670,525,-627],["Q",556,-584,556,-523],["L",556,-523],["Q",556,-478,538.5,-440.5],["Q",521,-403,490.5,-379],["Q",460,-355,420,-348],["L",420,-348],["L",420,-376],["Q",488,-366,531.5,-316.5],["Q",575,-267,575,-193],["L",575,-193],["Q",575,-130,542,-84],["Q",509,-38,447.5,-13.5],["Q",386,11,300,11],["M",300,-127],["L",300,-127],["Q",353,-127,381,-147.5],["Q",409,-168,409,-207],["L",409,-207],["Q",409,-247,381,-267],["Q",353,-287,300,-287],["L",300,-287],["Q",247,-287,219,-267],["Q",191,-247,191,-207],["L",191,-207],["Q",191,-168,219,-147.5],["Q",247,-127,300,-127],["M",300,-426],["L",300,-426],["Q",329,-426,349,-435],["Q",369,-444,379.5,-461.5],["Q",390,-479,390,-502],["L",390,-502],["Q",390,-537,366,-557.5],["Q",342,-578,300,-578],["L",300,-578],["Q",258,-578,234.5,-557.5],["Q",211,-537,211,-502],["L",211,-502],["Q",211,-467,234.5,-446.5],["Q",258,-426,300,-426]],"9":[["M",238,11],["L",238,11],["Q",197,11,155,1],["Q",113,-9,75,-29],["L",75,-29],["Q",51,-41,42,-61.5],["Q",33,-82,35.5,-104.5],["Q",38,-127,51,-144.5],["Q",64,-162,85.5,-169],["Q",107,-176,134,-164],["L",134,-164],["Q",164,-150,190,-145],["Q",216,-140,240,-140],["L",240,-140],["Q",290,-140,323.5,-160.5],["Q",357,-181,373.5,-222.5],["Q",390,-264,390,-326],["L",390,-326],["L",390,-378],["L",405,-378],["Q",397,-336,372.5,-305],["Q",348,-274,312.5,-258],["Q",277,-242,233,-242],["L",233,-242],["Q",175,-242,128.5,-271.5],["Q",82,-301,55,-353.5],["Q",28,-406,28,-471],["L",28,-471],["Q",28,-543,59,-598],["Q",90,-653,145.5,-684.5],["Q",201,-716,272,-716],["L",272,-716],["Q",365,-716,429.5,-674],["Q",494,-632,528,-552.5],["Q",562,-473,562,-359],["L",562,-359],["Q",562,-272,540,-203],["Q",518,-134,476,-86.5],["Q",434,-39,374,-14],["Q",314,11,238,11],["M",282,-382],["L",282,-382],["Q",308,-382,327.5,-394.5],["Q",347,-407,357.5,-428.5],["Q",368,-450,368,-479],["L",368,-479],["Q",368,-509,357.5,-531],["Q",347,-553,327.5,-564.5],["Q",308,-576,282,-576],["L",282,-576],["Q",256,-576,237,-564.5],["Q",218,-553,207,-531],["Q",196,-509,196,-479],["L",196,-479],["Q",196,-450,207,-428.5],["Q",218,-407,237,-394.5],["Q",256,-382,282,-382]],A:[["M",97,9],["L",97,9],["Q",66,9,45,-5.5],["Q",24,-20,19,-45.5],["Q",14,-71,28,-103],["L",28,-103],["L",277,-639],["Q",295,-678,321.5,-696],["Q",348,-714,382,-714],["L",382,-714],["Q",416,-714,441.5,-696],["Q",467,-678,486,-639],["L",486,-639],["L",735,-103],["Q",751,-71,746.5,-45],["Q",742,-19,721.5,-5],["Q",701,9,671,9],["L",671,9],["Q",631,9,609.5,-9],["Q",588,-27,571,-67],["L",571,-67],["L",517,-194],["L",587,-143],["L",175,-143],["L",246,-194],["L",192,-67],["Q",174,-27,155,-9],["Q",136,9,97,9],["M",382,-513],["L",380,-513],["L",264,-236],["L",236,-284],["L",527,-284],["L",499,-236],["L",382,-513]],B:[["M",414,0],["L",160,0],["Q",113,0,88.5,-24.5],["Q",64,-49,64,-95],["L",64,-95],["L",64,-610],["Q",64,-656,88.5,-680.5],["Q",113,-705,160,-705],["L",160,-705],["L",404,-705],["Q",480,-705,533.5,-682.5],["Q",587,-660,615,-619],["Q",643,-578,643,-523],["L",643,-523],["Q",643,-461,607.5,-417],["Q",572,-373,511,-357],["L",511,-357],["L",511,-373],["Q",583,-360,622.5,-315],["Q",662,-270,662,-200],["L",662,-200],["Q",662,-107,595.5,-53.5],["Q",529,0,414,0],["L",414,0],["M",240,-290],["L",240,-135],["L",389,-135],["Q",440,-135,463.5,-154.5],["Q",487,-174,487,-213],["L",487,-213],["Q",487,-252,463.5,-271],["Q",440,-290,389,-290],["L",389,-290],["L",240,-290],["M",240,-570],["L",240,-425],["L",371,-425],["Q",421,-425,444.5,-443],["Q",468,-461,468,-498],["L",468,-498],["Q",468,-535,444.5,-552.5],["Q",421,-570,371,-570],["L",371,-570],["L",240,-570]],C:[["M",420,11],["L",420,11],["Q",303,11,219,-34],["Q",135,-79,90.5,-161],["Q",46,-243,46,-353],["L",46,-353],["Q",46,-435,71.5,-502],["Q",97,-569,145.5,-617],["Q",194,-665,263.5,-690.5],["Q",333,-716,420,-716],["L",420,-716],["Q",466,-716,515.5,-705.5],["Q",565,-695,603,-674],["L",603,-674],["Q",631,-659,642,-636],["Q",653,-613,649.5,-589],["Q",646,-565,632,-546],["Q",618,-527,596,-520.5],["Q",574,-514,548,-527],["L",548,-527],["Q",518,-541,488.5,-548.5],["Q",459,-556,427,-556],["L",427,-556],["Q",365,-556,323.5,-532.5],["Q",282,-509,261,-464],["Q",240,-419,240,-353],["L",240,-353],["Q",240,-287,261,-241.5],["Q",282,-196,323.5,-172.5],["Q",365,-149,427,-149],["L",427,-149],["Q",453,-149,483,-155.5],["Q",513,-162,542,-176],["L",542,-176],["Q",572,-189,595.5,-183],["Q",619,-177,633.5,-159],["Q",648,-141,652,-117.5],["Q",656,-94,645.5,-71],["Q",635,-48,609,-34],["L",609,-34],["Q",574,-13,522.5,-1],["Q",471,11,420,11]],D:[["M",356,0],["L",160,0],["Q",113,0,88.5,-24.5],["Q",64,-49,64,-95],["L",64,-95],["L",64,-610],["Q",64,-656,88.5,-680.5],["Q",113,-705,160,-705],["L",160,-705],["L",356,-705],["Q",540,-705,640.5,-613],["Q",741,-521,741,-353],["L",741,-353],["Q",741,-269,715,-203.5],["Q",689,-138,640,-92.5],["Q",591,-47,519.5,-23.5],["Q",448,0,356,0],["L",356,0],["M",248,-556],["L",248,-149],["L",344,-149],["Q",397,-149,435.5,-162],["Q",474,-175,499.5,-200],["Q",525,-225,537.5,-263],["Q",550,-301,550,-353],["L",550,-353],["Q",550,-457,499,-506.5],["Q",448,-556,344,-556],["L",344,-556],["L",248,-556]],E:[["M",499,0],["L",160,0],["Q",113,0,88.5,-24.5],["Q",64,-49,64,-95],["L",64,-95],["L",64,-610],["Q",64,-656,88.5,-680.5],["Q",113,-705,160,-705],["L",160,-705],["L",499,-705],["Q",535,-705,553,-687],["Q",571,-669,571,-635],["L",571,-635],["Q",571,-600,553,-581.5],["Q",535,-563,499,-563],["L",499,-563],["L",240,-563],["L",240,-429],["L",477,-429],["Q",512,-429,530.5,-411],["Q",549,-393,549,-358],["L",549,-358],["Q",549,-323,530.5,-305],["Q",512,-287,477,-287],["L",477,-287],["L",240,-287],["L",240,-142],["L",499,-142],["Q",535,-142,553,-123.5],["Q",571,-105,571,-71],["L",571,-71],["Q",571,-36,553,-18],["Q",535,0,499,0],["L",499,0]],F:[["M",157,9],["L",157,9],["Q",113,9,88.5,-15.5],["Q",64,-40,64,-86],["L",64,-86],["L",64,-610],["Q",64,-656,88.5,-680.5],["Q",113,-705,160,-705],["L",160,-705],["L",493,-705],["Q",529,-705,547,-687],["Q",565,-669,565,-635],["L",565,-635],["Q",565,-600,547,-581.5],["Q",529,-563,493,-563],["L",493,-563],["L",248,-563],["L",248,-421],["L",471,-421],["Q",506,-421,524.5,-403],["Q",543,-385,543,-351],["L",543,-351],["Q",543,-316,524.5,-298],["Q",506,-280,471,-280],["L",471,-280],["L",248,-280],["L",248,-86],["Q",248,9,157,9]],G:[["M",424,11],["L",424,11],["Q",303,11,218.5,-34],["Q",134,-79,90,-160],["Q",46,-241,46,-349],["L",46,-349],["Q",46,-433,72.5,-500.5],["Q",99,-568,149,-616.5],["Q",199,-665,271.5,-690.5],["Q",344,-716,436,-716],["L",436,-716],["Q",486,-716,538,-706.5],["Q",590,-697,640,-671],["L",640,-671],["Q",666,-659,675.5,-637.5],["Q",685,-616,681.5,-592.5],["Q",678,-569,664.5,-549.5],["Q",651,-530,628,-523.5],["Q",605,-517,576,-530],["L",576,-530],["Q",546,-544,511,-551.5],["Q",476,-559,437,-559],["L",437,-559],["Q",370,-559,325.5,-535],["Q",281,-511,259,-464],["Q",237,-417,237,-349],["L",237,-349],["Q",237,-247,287,-195],["Q",337,-143,435,-143],["L",435,-143],["Q",465,-143,500.5,-149],["Q",536,-155,572,-166],["L",572,-166],["L",538,-97],["L",538,-268],["L",468,-268],["Q",434,-268,415.5,-285],["Q",397,-302,397,-333],["L",397,-333],["Q",397,-364,415.5,-380.5],["Q",434,-397,468,-397],["L",468,-397],["L",616,-397],["Q",651,-397,669.5,-378.5],["Q",688,-360,688,-325],["L",688,-325],["L",688,-104],["Q",688,-74,675.5,-53],["Q",663,-32,636,-23],["L",636,-23],["Q",589,-7,534,2],["Q",479,11,424,11]],H:[["M",156,9],["L",156,9],["Q",112,9,88,-15.5],["Q",64,-40,64,-85],["L",64,-85],["L",64,-620],["Q",64,-666,88,-690],["Q",112,-714,156,-714],["L",156,-714],["Q",201,-714,224.5,-690],["Q",248,-666,248,-620],["L",248,-620],["L",248,-433],["L",539,-433],["L",539,-620],["Q",539,-666,562.5,-690],["Q",586,-714,631,-714],["L",631,-714],["Q",675,-714,698.5,-690],["Q",722,-666,722,-620],["L",722,-620],["L",722,-85],["Q",722,-40,698.5,-15.5],["Q",675,9,631,9],["L",631,9],["Q",586,9,562.5,-15.5],["Q",539,-40,539,-85],["L",539,-85],["L",539,-282],["L",248,-282],["L",248,-85],["Q",248,-40,225,-15.5],["Q",202,9,156,9]],I:[["M",156,9],["L",156,9],["Q",112,9,88,-15.5],["Q",64,-40,64,-85],["L",64,-85],["L",64,-620],["Q",64,-666,88,-690],["Q",112,-714,156,-714],["L",156,-714],["Q",201,-714,224.5,-690],["Q",248,-666,248,-620],["L",248,-620],["L",248,-85],["Q",248,-40,225,-15.5],["Q",202,9,156,9]],J:[["M",104,6],["L",68,8],["Q",28,10,6.5,-12.5],["Q",-15,-35,-15,-70],["L",-15,-70],["Q",-15,-97,0,-117],["Q",15,-137,45,-139],["L",45,-139],["L",73,-141],["Q",109,-143,126,-158.5],["Q",143,-174,143,-210],["L",143,-210],["L",143,-621],["Q",143,-667,167,-690.5],["Q",191,-714,235,-714],["L",235,-714],["Q",279,-714,303,-690.5],["Q",327,-667,327,-621],["L",327,-621],["L",327,-213],["Q",327,-144,302,-96.5],["Q",277,-49,227.5,-23.5],["Q",178,2,104,6],["L",104,6]],K:[["M",156,9],["L",156,9],["Q",112,9,88,-15.5],["Q",64,-40,64,-84],["L",64,-84],["L",64,-621],["Q",64,-667,88,-690.5],["Q",112,-714,156,-714],["L",156,-714],["Q",201,-714,224.5,-690.5],["Q",248,-667,248,-621],["L",248,-621],["L",248,-403],["L",250,-403],["L",493,-671],["Q",512,-691,533.5,-702.5],["Q",555,-714,582,-714],["L",582,-714],["Q",624,-714,642.5,-692.5],["Q",661,-671,659.5,-642.5],["Q",658,-614,636,-590],["L",636,-590],["L",394,-333],["L",394,-408],["L",648,-121],["Q",674,-92,674,-61.5],["Q",674,-31,653.5,-11],["Q",633,9,593,9],["L",593,9],["Q",559,9,538.5,-4.5],["Q",518,-18,494,-45],["L",494,-45],["L",250,-318],["L",248,-318],["L",248,-84],["Q",248,-40,225,-15.5],["Q",202,9,156,9]],L:[["M",492,0],["L",157,0],["Q",113,0,88.5,-24.5],["Q",64,-49,64,-93],["L",64,-93],["L",64,-613],["Q",64,-658,88,-682],["Q",112,-706,156,-706],["L",156,-706],["Q",201,-706,224.5,-682],["Q",248,-658,248,-613],["L",248,-613],["L",248,-153],["L",492,-153],["Q",530,-153,550.5,-133.5],["Q",571,-114,571,-77],["L",571,-77],["Q",571,-40,550.5,-20],["Q",530,0,492,0],["L",492,0]],M:[["M",149,9],["L",149,9],["Q",109,9,87.5,-13],["Q",66,-35,66,-75],["L",66,-75],["L",66,-630],["Q",66,-671,89,-692.5],["Q",112,-714,154,-714],["L",154,-714],["Q",189,-714,209.5,-700.5],["Q",230,-687,247,-656],["L",247,-656],["L",462,-270],["L",427,-270],["L",641,-656],["Q",659,-687,679.5,-700.5],["Q",700,-714,735,-714],["L",735,-714],["Q",775,-714,796.5,-692.5],["Q",818,-671,818,-630],["L",818,-630],["L",818,-75],["Q",818,-35,797,-13],["Q",776,9,735,9],["L",735,9],["Q",695,9,673.5,-13],["Q",652,-35,652,-75],["L",652,-75],["L",652,-419],["L",673,-419],["L",512,-139],["Q",498,-117,482.5,-106],["Q",467,-95,441,-95],["L",441,-95],["Q",416,-95,400,-106],["Q",384,-117,371,-139],["L",371,-139],["L",209,-420],["L",232,-420],["L",232,-75],["Q",232,-35,211,-13],["Q",190,9,149,9]],N:[["M",150,9],["L",150,9],["Q",108,9,86,-13],["Q",64,-35,64,-78],["L",64,-78],["L",64,-623],["Q",64,-667,86,-690.5],["Q",108,-714,144,-714],["L",144,-714],["Q",176,-714,194,-702],["Q",212,-690,234,-662],["L",234,-662],["L",551,-266],["L",523,-266],["L",523,-628],["Q",523,-670,544.5,-692],["Q",566,-714,608,-714],["L",608,-714],["Q",650,-714,671.5,-692],["Q",693,-670,693,-628],["L",693,-628],["L",693,-74],["Q",693,-36,673,-13.5],["Q",653,9,619,9],["L",619,9],["Q",585,9,565.5,-3.5],["Q",546,-16,524,-43],["L",524,-43],["L",207,-440],["L",235,-440],["L",235,-78],["Q",235,-35,213.5,-13],["Q",192,9,150,9]],O:[["M",404,11],["L",404,11],["Q",297,11,216,-34.5],["Q",135,-80,90.5,-162],["Q",46,-244,46,-353],["L",46,-353],["Q",46,-435,71.5,-502],["Q",97,-569,144.5,-617],["Q",192,-665,258,-690.5],["Q",324,-716,404,-716],["L",404,-716],["Q",511,-716,591.5,-671],["Q",672,-626,717,-544.5],["Q",762,-463,762,-353],["L",762,-353],["Q",762,-271,736.5,-204],["Q",711,-137,663.5,-88.5],["Q",616,-40,550,-14.5],["Q",484,11,404,11],["M",404,-143],["L",404,-143],["Q",457,-143,494,-168],["Q",531,-193,551,-240],["Q",571,-287,571,-353],["L",571,-353],["Q",571,-452,527,-507],["Q",483,-562,404,-562],["L",404,-562],["Q",352,-562,314.5,-537.5],["Q",277,-513,257,-466.5],["Q",237,-420,237,-353],["L",237,-353],["Q",237,-254,281,-198.5],["Q",325,-143,404,-143]],P:[["M",156,9],["L",156,9],["Q",112,9,88,-15.5],["Q",64,-40,64,-84],["L",64,-84],["L",64,-612],["Q",64,-657,88.5,-681],["Q",113,-705,157,-705],["L",157,-705],["L",403,-705],["Q",523,-705,588.5,-643.5],["Q",654,-582,654,-474],["L",654,-474],["Q",654,-366,588.5,-304.5],["Q",523,-243,403,-243],["L",403,-243],["L",248,-243],["L",248,-84],["Q",248,-40,225,-15.5],["Q",202,9,156,9],["M",248,-564],["L",248,-384],["L",371,-384],["Q",423,-384,451,-406.5],["Q",479,-429,479,-474],["L",479,-474],["Q",479,-520,451,-542],["Q",423,-564,371,-564],["L",371,-564],["L",248,-564]],Q:[["M",669,30],["L",706,89],["Q",724,119,719,143.5],["Q",714,168,694.5,185],["Q",675,202,648.5,207],["Q",622,212,596,202],["Q",570,192,553,164],["L",553,164],["L",479,45],["Q",468,27,450,19],["Q",432,11,403,11],["L",403,11],["L",540,-40],["Q",585,-40,616,-23.5],["Q",647,-7,669,30],["L",669,30],["M",404,11],["L",404,11],["Q",297,11,216,-34.5],["Q",135,-80,90.5,-162],["Q",46,-244,46,-353],["L",46,-353],["Q",46,-435,71.5,-502],["Q",97,-569,144.5,-617],["Q",192,-665,258,-690.5],["Q",324,-716,404,-716],["L",404,-716],["Q",511,-716,591.5,-671],["Q",672,-626,717,-544.5],["Q",762,-463,762,-353],["L",762,-353],["Q",762,-271,736.5,-204],["Q",711,-137,663.5,-88.5],["Q",616,-40,550,-14.5],["Q",484,11,404,11],["M",404,-143],["L",404,-143],["Q",457,-143,494,-168],["Q",531,-193,551,-240],["Q",571,-287,571,-353],["L",571,-353],["Q",571,-452,527,-507],["Q",483,-562,404,-562],["L",404,-562],["Q",352,-562,314.5,-537.5],["Q",277,-513,257,-466.5],["Q",237,-420,237,-353],["L",237,-353],["Q",237,-254,281,-198.5],["Q",325,-143,404,-143]],R:[["M",156,9],["L",156,9],["Q",112,9,88,-15.5],["Q",64,-40,64,-84],["L",64,-84],["L",64,-612],["Q",64,-657,88.5,-681],["Q",113,-705,157,-705],["L",157,-705],["L",403,-705],["Q",523,-705,588.5,-646.5],["Q",654,-588,654,-484],["L",654,-484],["Q",654,-417,624.5,-367.5],["Q",595,-318,539.5,-291.5],["Q",484,-265,403,-265],["L",403,-265],["L",411,-283],["L",459,-283],["Q",502,-283,535,-262.5],["Q",568,-242,590,-200],["L",590,-200],["L",640,-110],["Q",656,-81,655,-53.5],["Q",654,-26,633.5,-8.5],["Q",613,9,574,9],["L",574,9],["Q",535,9,510.5,-7],["Q",486,-23,467,-57],["L",467,-57],["L",376,-224],["Q",364,-246,345.5,-254.5],["Q",327,-263,303,-263],["L",303,-263],["L",248,-263],["L",248,-84],["Q",248,-40,225,-15.5],["Q",202,9,156,9],["M",248,-564],["L",248,-393],["L",370,-393],["Q",423,-393,451,-414],["Q",479,-435,479,-479],["L",479,-479],["Q",479,-521,451,-542.5],["Q",423,-564,370,-564],["L",370,-564],["L",248,-564]],S:[["M",326,11],["L",326,11],["Q",286,11,242.5,5.5],["Q",199,0,160,-11],["Q",121,-22,90,-37],["L",90,-37],["Q",63,-50,52,-71.5],["Q",41,-93,44,-117],["Q",47,-141,61,-159.5],["Q",75,-178,98,-184.5],["Q",121,-191,150,-178],["L",150,-178],["Q",188,-160,236,-150],["Q",284,-140,326,-140],["L",326,-140],["Q",392,-140,418.5,-157.5],["Q",445,-175,445,-201],["L",445,-201],["Q",445,-224,426.5,-238],["Q",408,-252,361,-262],["L",361,-262],["L",244,-287],["Q",148,-307,101,-357],["Q",54,-407,54,-486],["L",54,-486],["Q",54,-538,75.5,-580.5],["Q",97,-623,136.5,-653],["Q",176,-683,230.5,-699.5],["Q",285,-716,352,-716],["L",352,-716],["Q",404,-716,457.5,-704.5],["Q",511,-693,550,-670],["L",550,-670],["Q",573,-658,583,-637],["Q",593,-616,591,-593.5],["Q",589,-571,575.5,-554],["Q",562,-537,539.5,-531.5],["Q",517,-526,486,-539],["L",486,-539],["Q",457,-552,420.5,-558.5],["Q",384,-565,350,-565],["L",350,-565],["Q",313,-565,287,-556.5],["Q",261,-548,247.5,-532],["Q",234,-516,234,-495],["L",234,-495],["Q",234,-474,251.5,-459.5],["Q",269,-445,316,-435],["L",316,-435],["L",432,-410],["Q",529,-389,577,-341],["Q",625,-293,625,-216],["L",625,-216],["Q",625,-164,604,-122],["Q",583,-80,544,-50.5],["Q",505,-21,450,-5],["Q",395,11,326,11]],T:[["M",322,9],["L",322,9],["Q",278,9,254,-15.5],["Q",230,-40,230,-84],["L",230,-84],["L",230,-555],["L",73,-555],["Q",36,-555,16.5,-574.5],["Q",-3,-594,-3,-630],["L",-3,-630],["Q",-3,-667,16.5,-686],["Q",36,-705,73,-705],["L",73,-705],["L",571,-705],["Q",608,-705,627.5,-686],["Q",647,-667,647,-630],["L",647,-630],["Q",647,-594,627.5,-574.5],["Q",608,-555,571,-555],["L",571,-555],["L",414,-555],["L",414,-84],["Q",414,-40,391,-15.5],["Q",368,9,322,9]],U:[["M",376,11],["L",376,11],["Q",299,11,240,-8.5],["Q",181,-28,140.5,-67],["Q",100,-106,79.5,-164.5],["Q",59,-223,59,-300],["L",59,-300],["L",59,-621],["Q",59,-667,83,-690.5],["Q",107,-714,151,-714],["L",151,-714],["Q",196,-714,219.5,-690.5],["Q",243,-667,243,-621],["L",243,-621],["L",243,-298],["Q",243,-221,277,-182],["Q",311,-143,376,-143],["L",376,-143],["Q",440,-143,474,-182],["Q",508,-221,508,-298],["L",508,-298],["L",508,-621],["Q",508,-667,531.5,-690.5],["Q",555,-714,599,-714],["L",599,-714],["Q",643,-714,666,-690.5],["Q",689,-667,689,-621],["L",689,-621],["L",689,-300],["Q",689,-197,653.5,-127.5],["Q",618,-58,548,-23.5],["Q",478,11,376,11]],V:[["M",372,9],["L",372,9],["Q",334,9,310.5,-7],["Q",287,-23,271,-58],["L",271,-58],["L",29,-592],["Q",13,-627,19,-655],["Q",25,-683,47,-698.5],["Q",69,-714,102,-714],["L",102,-714],["Q",143,-714,163.5,-696],["Q",184,-678,199,-643],["L",199,-643],["L",403,-171],["L",347,-171],["L",551,-644],["Q",566,-679,587,-696.5],["Q",608,-714,646,-714],["L",646,-714],["Q",677,-714,698,-698.5],["Q",719,-683,724.5,-655],["Q",730,-627,714,-592],["L",714,-592],["L",471,-58],["Q",456,-23,433,-7],["Q",410,9,372,9]],W:[["M",338,9],["L",338,9],["Q",301,9,278,-8.5],["Q",255,-26,242,-63],["L",242,-63],["L",47,-606],["Q",31,-651,52.5,-682.5],["Q",74,-714,129,-714],["L",129,-714],["Q",166,-714,187,-696.5],["Q",208,-679,220,-642],["L",220,-642],["L",369,-195],["L",322,-195],["L",482,-642],["Q",496,-679,517,-696.5],["Q",538,-714,571,-714],["L",571,-714],["Q",604,-714,624,-696.5],["Q",644,-679,657,-641],["L",657,-641],["L",807,-195],["L",767,-195],["L",920,-642],["Q",932,-679,952.5,-696.5],["Q",973,-714,1010,-714],["L",1010,-714],["Q",1056,-714,1077.5,-682.5],["Q",1099,-651,1082,-606],["L",1082,-606],["L",885,-62],["Q",872,-26,849.5,-8.5],["Q",827,9,790,9],["L",790,9],["Q",752,9,729.5,-8.5],["Q",707,-26,694,-63],["L",694,-63],["L",553,-459],["L",578,-459],["L",434,-62],["Q",420,-26,398,-8.5],["Q",376,9,338,9]],X:[["M",129,9],["L",129,9],["Q",94,9,71,-10],["Q",48,-29,44.5,-58],["Q",41,-87,64,-117],["L",64,-117],["L",276,-397],["L",276,-314],["L",70,-587],["Q",47,-618,50.5,-647],["Q",54,-676,77,-695],["Q",100,-714,135,-714],["L",135,-714],["Q",164,-714,186,-700],["Q",208,-686,230,-655],["L",230,-655],["L",379,-448],["L",319,-448],["L",469,-655],["Q",491,-687,513,-700.5],["Q",535,-714,564,-714],["L",564,-714],["Q",600,-714,623,-695.5],["Q",646,-677,649.5,-648],["Q",653,-619,629,-587],["L",629,-587],["L",422,-314],["L",422,-397],["L",634,-117],["Q",658,-87,654.5,-58],["Q",651,-29,628,-10],["Q",605,9,569,9],["L",569,9],["Q",541,9,519,-4.5],["Q",497,-18,474,-50],["L",474,-50],["L",320,-263],["L",378,-263],["L",225,-50],["Q",202,-18,180,-4.5],["Q",158,9,129,9]],Y:[["M",322,9],["L",322,9],["Q",278,9,254,-15.5],["Q",230,-40,230,-86],["L",230,-86],["L",230,-360],["L",268,-259],["L",38,-590],["Q",21,-614,23.5,-643.5],["Q",26,-673,47.5,-693.5],["Q",69,-714,109,-714],["L",109,-714],["Q",137,-714,160,-700.5],["Q",183,-687,203,-655],["L",203,-655],["L",343,-449],["L",307,-449],["L",447,-656],["Q",468,-688,490,-701],["Q",512,-714,542,-714],["L",542,-714],["Q",580,-714,601,-695],["Q",622,-676,623.5,-647],["Q",625,-618,605,-588],["L",605,-588],["L",377,-259],["L",414,-360],["L",414,-86],["Q",414,9,322,9]],Z:[["M",535,0],["L",129,0],["Q",94,0,71.5,-15],["Q",49,-30,41,-55.5],["Q",33,-81,41,-111.5],["Q",49,-142,74,-173],["L",74,-173],["L",419,-606],["L",419,-554],["L",115,-554],["Q",76,-554,56,-573.5],["Q",36,-593,36,-630],["L",36,-630],["Q",36,-667,56,-686],["Q",76,-705,115,-705],["L",115,-705],["L",505,-705],["Q",540,-705,562.5,-690],["Q",585,-675,593,-650],["Q",601,-625,593,-594],["Q",585,-563,560,-532],["L",560,-532],["L",215,-99],["L",215,-151],["L",535,-151],["Q",573,-151,593.5,-132],["Q",614,-113,614,-76],["L",614,-76],["Q",614,-39,593.5,-19.5],["Q",573,0,535,0],["L",535,0]],\u00C1:[["M",97,9],["L",97,9],["Q",66,9,45,-5.5],["Q",24,-20,19,-45.5],["Q",14,-71,28,-103],["L",28,-103],["L",277,-639],["Q",295,-678,321.5,-696],["Q",348,-714,382,-714],["L",382,-714],["Q",416,-714,441.5,-696],["Q",467,-678,486,-639],["L",486,-639],["L",735,-103],["Q",751,-71,746.5,-45],["Q",742,-19,721.5,-5],["Q",701,9,671,9],["L",671,9],["Q",631,9,609.5,-9],["Q",588,-27,571,-67],["L",571,-67],["L",517,-194],["L",587,-143],["L",175,-143],["L",246,-194],["L",192,-67],["Q",174,-27,155,-9],["Q",136,9,97,9],["M",382,-513],["L",380,-513],["L",264,-236],["L",236,-284],["L",527,-284],["L",499,-236],["L",382,-513],["M",533,-857],["L",450,-773],["Q",433,-756,413.5,-756],["Q",394,-756,378.5,-767.5],["Q",363,-779,358,-796.5],["Q",353,-814,366,-833],["L",366,-833],["L",431,-930],["Q",445,-951,465,-955],["Q",485,-959,504,-951.5],["Q",523,-944,536,-928.5],["Q",549,-913,550,-894],["Q",551,-875,533,-857],["L",533,-857]],\u00C9:[["M",499,0],["L",160,0],["Q",113,0,88.5,-24.5],["Q",64,-49,64,-95],["L",64,-95],["L",64,-610],["Q",64,-656,88.5,-680.5],["Q",113,-705,160,-705],["L",160,-705],["L",499,-705],["Q",535,-705,553,-687],["Q",571,-669,571,-635],["L",571,-635],["Q",571,-600,553,-581.5],["Q",535,-563,499,-563],["L",499,-563],["L",240,-563],["L",240,-429],["L",477,-429],["Q",512,-429,530.5,-411],["Q",549,-393,549,-358],["L",549,-358],["Q",549,-323,530.5,-305],["Q",512,-287,477,-287],["L",477,-287],["L",240,-287],["L",240,-142],["L",499,-142],["Q",535,-142,553,-123.5],["Q",571,-105,571,-71],["L",571,-71],["Q",571,-36,553,-18],["Q",535,0,499,0],["L",499,0],["M",485,-857],["L",402,-773],["Q",385,-756,365.5,-756],["Q",346,-756,330.5,-767.5],["Q",315,-779,310,-796.5],["Q",305,-814,318,-833],["L",318,-833],["L",383,-930],["Q",397,-951,417,-955],["Q",437,-959,456,-951.5],["Q",475,-944,488,-928.5],["Q",501,-913,502,-894],["Q",503,-875,485,-857],["L",485,-857]],\u00CD:[["M",156,9],["L",156,9],["Q",112,9,88,-15.5],["Q",64,-40,64,-85],["L",64,-85],["L",64,-620],["Q",64,-666,88,-690],["Q",112,-714,156,-714],["L",156,-714],["Q",201,-714,224.5,-690],["Q",248,-666,248,-620],["L",248,-620],["L",248,-85],["Q",248,-40,225,-15.5],["Q",202,9,156,9],["M",308,-857],["L",225,-773],["Q",208,-756,188.5,-756],["Q",169,-756,153.5,-767.5],["Q",138,-779,133,-796.5],["Q",128,-814,141,-833],["L",141,-833],["L",206,-930],["Q",220,-951,240,-955],["Q",260,-959,279,-951.5],["Q",298,-944,311,-928.5],["Q",324,-913,325,-894],["Q",326,-875,308,-857],["L",308,-857]],\u00D3:[["M",404,11],["L",404,11],["Q",297,11,216,-34.5],["Q",135,-80,90.5,-162],["Q",46,-244,46,-353],["L",46,-353],["Q",46,-435,71.5,-502],["Q",97,-569,144.5,-617],["Q",192,-665,258,-690.5],["Q",324,-716,404,-716],["L",404,-716],["Q",511,-716,591.5,-671],["Q",672,-626,717,-544.5],["Q",762,-463,762,-353],["L",762,-353],["Q",762,-271,736.5,-204],["Q",711,-137,663.5,-88.5],["Q",616,-40,550,-14.5],["Q",484,11,404,11],["M",404,-143],["L",404,-143],["Q",457,-143,494,-168],["Q",531,-193,551,-240],["Q",571,-287,571,-353],["L",571,-353],["Q",571,-452,527,-507],["Q",483,-562,404,-562],["L",404,-562],["Q",352,-562,314.5,-537.5],["Q",277,-513,257,-466.5],["Q",237,-420,237,-353],["L",237,-353],["Q",237,-254,281,-198.5],["Q",325,-143,404,-143],["M",554,-857],["L",471,-773],["Q",454,-756,434.5,-756],["Q",415,-756,399.5,-767.5],["Q",384,-779,379,-796.5],["Q",374,-814,387,-833],["L",387,-833],["L",452,-930],["Q",466,-951,486,-955],["Q",506,-959,525,-951.5],["Q",544,-944,557,-928.5],["Q",570,-913,571,-894],["Q",572,-875,554,-857],["L",554,-857]],\u00DA:[["M",376,11],["L",376,11],["Q",299,11,240,-8.5],["Q",181,-28,140.5,-67],["Q",100,-106,79.5,-164.5],["Q",59,-223,59,-300],["L",59,-300],["L",59,-621],["Q",59,-667,83,-690.5],["Q",107,-714,151,-714],["L",151,-714],["Q",196,-714,219.5,-690.5],["Q",243,-667,243,-621],["L",243,-621],["L",243,-298],["Q",243,-221,277,-182],["Q",311,-143,376,-143],["L",376,-143],["Q",440,-143,474,-182],["Q",508,-221,508,-298],["L",508,-298],["L",508,-621],["Q",508,-667,531.5,-690.5],["Q",555,-714,599,-714],["L",599,-714],["Q",643,-714,666,-690.5],["Q",689,-667,689,-621],["L",689,-621],["L",689,-300],["Q",689,-197,653.5,-127.5],["Q",618,-58,548,-23.5],["Q",478,11,376,11],["M",528,-857],["L",445,-773],["Q",428,-756,408.5,-756],["Q",389,-756,373.5,-767.5],["Q",358,-779,353,-796.5],["Q",348,-814,361,-833],["L",361,-833],["L",426,-930],["Q",440,-951,460,-955],["Q",480,-959,499,-951.5],["Q",518,-944,531,-928.5],["Q",544,-913,545,-894],["Q",546,-875,528,-857],["L",528,-857]],\u00D1:[["M",150,9],["L",150,9],["Q",108,9,86,-13],["Q",64,-35,64,-78],["L",64,-78],["L",64,-623],["Q",64,-667,86,-690.5],["Q",108,-714,144,-714],["L",144,-714],["Q",176,-714,194,-702],["Q",212,-690,234,-662],["L",234,-662],["L",551,-266],["L",523,-266],["L",523,-628],["Q",523,-670,544.5,-692],["Q",566,-714,608,-714],["L",608,-714],["Q",650,-714,671.5,-692],["Q",693,-670,693,-628],["L",693,-628],["L",693,-74],["Q",693,-36,673,-13.5],["Q",653,9,619,9],["L",619,9],["Q",585,9,565.5,-3.5],["Q",546,-16,524,-43],["L",524,-43],["L",207,-440],["L",235,-440],["L",235,-78],["Q",235,-35,213.5,-13],["Q",192,9,150,9],["M",182,-756],["L",182,-756],["Q",161,-758,149.5,-770],["Q",138,-782,143,-804],["L",143,-804],["Q",156,-865,196,-897.5],["Q",236,-930,289,-930],["L",289,-930],["Q",318,-930,342,-922],["Q",366,-914,388,-903],["Q",410,-892,430,-884],["Q",450,-876,470,-876],["L",470,-876],["Q",490,-876,504,-884],["Q",518,-892,525,-906],["L",525,-906],["Q",535,-922,545.5,-931],["Q",556,-940,574,-938],["L",574,-938],["Q",595,-937,606.5,-924.5],["Q",618,-912,613,-890],["L",613,-890],["Q",600,-829,560.5,-797],["Q",521,-765,467,-765],["L",467,-765],["Q",439,-765,414.5,-773],["Q",390,-781,368,-791.5],["Q",346,-802,326,-810],["Q",306,-818,286,-818],["L",286,-818],["Q",267,-818,252.5,-810],["Q",238,-802,231,-789],["L",231,-789],["Q",221,-773,210.5,-764],["Q",200,-755,182,-756]],a:[["M",223,11],["L",223,11],["Q",166,11,122.5,-10],["Q",79,-31,54.5,-67.5],["Q",30,-104,30,-151],["L",30,-151],["Q",30,-205,58,-236],["Q",86,-267,148,-280.5],["Q",210,-294,313,-294],["L",313,-294],["L",368,-294],["L",368,-210],["L",313,-210],["Q",274,-210,248.5,-204.5],["Q",223,-199,211,-187.5],["Q",199,-176,199,-158],["L",199,-158],["Q",199,-135,215.5,-120],["Q",232,-105,263,-105],["L",263,-105],["Q",288,-105,307.5,-116],["Q",327,-127,339,-146.5],["Q",351,-166,351,-192],["L",351,-192],["L",351,-308],["Q",351,-344,332.5,-359],["Q",314,-374,269,-374],["L",269,-374],["Q",245,-374,215,-368.5],["Q",185,-363,148,-349],["L",148,-349],["Q",121,-339,102,-346],["Q",83,-353,72.5,-370],["Q",62,-387,62.5,-407],["Q",63,-427,75.5,-445],["Q",88,-463,114,-473],["L",114,-473],["Q",162,-491,202.5,-497],["Q",243,-503,277,-503],["L",277,-503],["Q",359,-503,412.5,-479.5],["Q",466,-456,492.5,-407.5],["Q",519,-359,519,-283],["L",519,-283],["L",519,-81],["Q",519,-37,498,-14],["Q",477,9,437,9],["L",437,9],["Q",396,9,374.5,-14],["Q",353,-37,353,-81],["L",353,-81],["L",353,-107],["L",359,-93],["Q",354,-61,336,-38],["Q",318,-15,289,-2],["Q",260,11,223,11]],b:[["M",376,11],["L",376,11],["Q",319,11,274.5,-16.5],["Q",230,-44,216,-89],["L",216,-89],["L",227,-130],["L",227,-81],["Q",227,-37,204.5,-14],["Q",182,9,140,9],["L",140,9],["Q",97,9,74.5,-14],["Q",52,-37,52,-81],["L",52,-81],["L",52,-624],["Q",52,-668,75,-691],["Q",98,-714,140,-714],["L",140,-714],["Q",183,-714,206.5,-691],["Q",230,-668,230,-624],["L",230,-624],["L",230,-410],["L",218,-410],["Q",233,-451,277,-477],["Q",321,-503,376,-503],["L",376,-503],["Q",440,-503,488.5,-472],["Q",537,-441,564,-384],["Q",591,-327,591,-246],["L",591,-246],["Q",591,-167,564,-109],["Q",537,-51,488.5,-20],["Q",440,11,376,11],["M",320,-120],["L",320,-120],["Q",347,-120,367.5,-133.5],["Q",388,-147,400,-174.5],["Q",412,-202,412,-246],["L",412,-246],["Q",412,-313,386,-342.5],["Q",360,-372,320,-372],["L",320,-372],["Q",293,-372,272,-359],["Q",251,-346,239,-318.5],["Q",227,-291,227,-246],["L",227,-246],["Q",227,-180,253,-150],["Q",279,-120,320,-120]],c:[["M",303,11],["L",303,11],["Q",220,11,158.5,-20],["Q",97,-51,63,-109.5],["Q",29,-168,29,-247],["L",29,-247],["Q",29,-307,48,-354.5],["Q",67,-402,103.5,-435],["Q",140,-468,190.5,-485.5],["Q",241,-503,303,-503],["L",303,-503],["Q",332,-503,364,-497.5],["Q",396,-492,430,-477],["L",430,-477],["Q",454,-468,463.5,-449.5],["Q",473,-431,471.5,-410],["Q",470,-389,459.5,-372],["Q",449,-355,430.5,-349],["Q",412,-343,389,-354],["L",389,-354],["Q",373,-362,355.5,-365.5],["Q",338,-369,322,-369],["L",322,-369],["Q",295,-369,274.5,-361],["Q",254,-353,240,-337.5],["Q",226,-322,218.5,-299],["Q",211,-276,211,-247],["L",211,-247],["Q",211,-189,240,-156],["Q",269,-123,322,-123],["L",322,-123],["Q",338,-123,355,-126.5],["Q",372,-130,389,-138],["L",389,-138],["Q",412,-149,430,-142.5],["Q",448,-136,459,-119],["Q",470,-102,471,-81.5],["Q",472,-61,462,-42.5],["Q",452,-24,428,-15],["L",428,-15],["Q",395,0,363.5,5.5],["Q",332,11,303,11]],d:[["M",244,11],["L",244,11],["Q",181,11,132.5,-20],["Q",84,-51,56.5,-109],["Q",29,-167,29,-246],["L",29,-246],["Q",29,-327,56.5,-384],["Q",84,-441,132.5,-472],["Q",181,-503,244,-503],["L",244,-503],["Q",299,-503,343,-477],["Q",387,-451,402,-410],["L",402,-410],["L",391,-410],["L",391,-624],["Q",391,-668,414,-691],["Q",437,-714,480,-714],["L",480,-714],["Q",522,-714,545.5,-691],["Q",569,-668,569,-624],["L",569,-624],["L",569,-81],["Q",569,-37,546.5,-14],["Q",524,9,481,9],["L",481,9],["Q",439,9,416,-14],["Q",393,-37,393,-81],["L",393,-81],["L",393,-138],["L",404,-89],["Q",390,-44,345.5,-16.5],["Q",301,11,244,11],["M",301,-120],["L",301,-120],["Q",328,-120,349,-133.5],["Q",370,-147,381.5,-174.5],["Q",393,-202,393,-246],["L",393,-246],["Q",393,-313,367,-342.5],["Q",341,-372,301,-372],["L",301,-372],["Q",274,-372,253,-359],["Q",232,-346,220,-318.5],["Q",208,-291,208,-246],["L",208,-246],["Q",208,-180,234,-150],["Q",260,-120,301,-120]],e:[["M",320,11],["L",320,11],["Q",230,11,164.5,-20.5],["Q",99,-52,64,-110],["Q",29,-168,29,-247],["L",29,-247],["Q",29,-323,62.5,-380.5],["Q",96,-438,154.5,-470.5],["Q",213,-503,288,-503],["L",288,-503],["Q",343,-503,388,-485.5],["Q",433,-468,465,-434.5],["Q",497,-401,513.5,-354],["Q",530,-307,530,-249],["L",530,-249],["Q",530,-229,519,-219.5],["Q",508,-210,484,-210],["L",484,-210],["L",178,-210],["L",178,-294],["L",400,-294],["L",384,-281],["Q",384,-318,374,-341],["Q",364,-364,344.5,-376],["Q",325,-388,296,-388],["L",296,-388],["Q",265,-388,242.5,-373.5],["Q",220,-359,208,-331],["Q",196,-303,196,-261],["L",196,-261],["L",196,-252],["Q",196,-181,227.5,-150.5],["Q",259,-120,325,-120],["L",325,-120],["Q",347,-120,375.5,-125.5],["Q",404,-131,430,-141],["L",430,-141],["Q",456,-151,475,-144.5],["Q",494,-138,504.5,-122.5],["Q",515,-107,516,-87.5],["Q",517,-68,507,-49.5],["Q",497,-31,474,-21],["L",474,-21],["Q",439,-5,399.5,3],["Q",360,11,320,11]],f:[["M",183,9],["L",183,9],["Q",140,9,117,-14],["Q",94,-37,94,-81],["L",94,-81],["L",94,-361],["L",68,-361],["Q",36,-361,18.5,-378],["Q",1,-395,1,-427],["L",1,-427],["Q",1,-459,18.5,-475.5],["Q",36,-492,68,-492],["L",68,-492],["L",145,-492],["L",94,-445],["L",94,-473],["Q",94,-584,149.5,-639.5],["Q",205,-695,315,-706],["L",315,-706],["L",344,-709],["Q",376,-713,395,-701.5],["Q",414,-690,421,-671.5],["Q",428,-653,424.5,-633],["Q",421,-613,409,-599],["Q",397,-585,377,-583],["L",377,-583],["L",363,-582],["Q",312,-578,292,-560],["Q",272,-542,272,-507],["L",272,-507],["L",272,-474],["L",250,-492],["L",329,-492],["Q",362,-492,379,-475.5],["Q",396,-459,396,-427],["L",396,-427],["Q",396,-395,379,-378],["Q",362,-361,329,-361],["L",329,-361],["L",272,-361],["L",272,-81],["Q",272,9,183,9]],g:[["M",296,191],["L",296,191],["Q",241,191,193,183.5],["Q",145,176,110,162],["L",110,162],["Q",81,152,69,133],["Q",57,114,58,93],["Q",59,72,69.5,55],["Q",80,38,98,30.5],["Q",116,23,138,31],["L",138,31],["Q",182,49,218,54.5],["Q",254,60,279,60],["L",279,60],["Q",340,60,370.5,34.5],["Q",401,9,401,-45],["L",401,-45],["L",401,-108],["L",409,-108],["Q",394,-66,348,-39.5],["Q",302,-13,248,-13],["L",248,-13],["Q",182,-13,133,-43.5],["Q",84,-74,56.5,-129],["Q",29,-184,29,-258],["L",29,-258],["Q",29,-314,45,-359],["Q",61,-404,89.5,-436],["Q",118,-468,158.5,-485.5],["Q",199,-503,248,-503],["L",248,-503],["Q",304,-503,348.5,-477],["Q",393,-451,408,-409],["L",408,-409],["L",398,-368],["L",398,-412],["Q",398,-455,421.5,-478],["Q",445,-501,487,-501],["L",487,-501],["Q",529,-501,551.5,-478],["Q",574,-455,574,-412],["L",574,-412],["L",574,-66],["Q",574,62,502,126.5],["Q",430,191,296,191],["M",303,-144],["L",303,-144],["Q",333,-144,354,-157.5],["Q",375,-171,387,-196.5],["Q",399,-222,399,-258],["L",399,-258],["Q",399,-312,373,-342],["Q",347,-372,303,-372],["L",303,-372],["Q",275,-372,253,-358.5],["Q",231,-345,219.5,-319.5],["Q",208,-294,208,-258],["L",208,-258],["Q",208,-204,234,-174],["Q",260,-144,303,-144]],h:[["M",140,9],["L",140,9],["Q",98,9,75,-14],["Q",52,-37,52,-81],["L",52,-81],["L",52,-624],["Q",52,-668,75,-691],["Q",98,-714,140,-714],["L",140,-714],["Q",183,-714,206.5,-691],["Q",230,-668,230,-624],["L",230,-624],["L",230,-406],["L",214,-406],["Q",238,-453,282.5,-478],["Q",327,-503,384,-503],["L",384,-503],["Q",443,-503,481,-480.5],["Q",519,-458,538,-410.5],["Q",557,-363,557,-291],["L",557,-291],["L",557,-81],["Q",557,-37,534,-14],["Q",511,9,468,9],["L",468,9],["Q",425,9,402,-14],["Q",379,-37,379,-81],["L",379,-81],["L",379,-284],["Q",379,-329,363.5,-348],["Q",348,-367,318,-367],["L",318,-367],["Q",278,-367,254,-341.5],["Q",230,-316,230,-273],["L",230,-273],["L",230,-81],["Q",230,9,140,9]],i:[["M",140,9],["L",140,9],["Q",98,9,75,-16],["Q",52,-41,52,-88],["L",52,-88],["L",52,-404],["Q",52,-451,75,-476],["Q",98,-501,140,-501],["L",140,-501],["Q",183,-501,206.5,-476],["Q",230,-451,230,-404],["L",230,-404],["L",230,-88],["Q",230,-41,207,-16],["Q",184,9,140,9],["M",140,-572],["L",140,-572],["Q",93,-572,67.5,-594],["Q",42,-616,42,-658],["L",42,-658],["Q",42,-699,67.5,-721],["Q",93,-743,140,-743],["L",140,-743],["Q",189,-743,214,-721],["Q",239,-699,239,-658],["L",239,-658],["Q",239,-616,214,-594],["Q",189,-572,140,-572]],j:[["M",23,187],["L",23,187],["Q",-8,188,-26.5,176],["Q",-45,164,-52,146],["Q",-59,128,-55.5,109.5],["Q",-52,91,-39,77.5],["Q",-26,64,-6,62],["L",-6,62],["Q",27,60,42,44.5],["Q",57,29,57,-3],["L",57,-3],["L",57,-412],["Q",57,-455,80,-478],["Q",103,-501,146,-501],["L",146,-501],["Q",189,-501,212,-478],["Q",235,-455,235,-412],["L",235,-412],["L",235,-20],["Q",235,47,212,92.5],["Q",189,138,142.5,161.5],["Q",96,185,23,187],["M",145,-572],["L",145,-572],["Q",97,-572,71.5,-594],["Q",46,-616,46,-658],["L",46,-658],["Q",46,-699,71.5,-721],["Q",97,-743,145,-743],["L",145,-743],["Q",193,-743,218.5,-721],["Q",244,-699,244,-658],["L",244,-658],["Q",244,-616,218.5,-594],["Q",193,-572,145,-572]],k:[["M",140,9],["L",140,9],["Q",98,9,75,-14],["Q",52,-37,52,-81],["L",52,-81],["L",52,-624],["Q",52,-668,75,-691],["Q",98,-714,140,-714],["L",140,-714],["Q",183,-714,206.5,-691],["Q",230,-668,230,-624],["L",230,-624],["L",230,-294],["L",232,-294],["L",354,-442],["Q",379,-472,400.5,-486.5],["Q",422,-501,459,-501],["L",459,-501],["Q",496,-501,516,-483],["Q",536,-465,537,-438],["Q",538,-411,515,-384],["L",515,-384],["L",383,-228],["L",383,-290],["L",531,-104],["Q",553,-76,549,-49.5],["Q",545,-23,523.5,-7],["Q",502,9,469,9],["L",469,9],["Q",429,9,405,-5.5],["Q",381,-20,357,-51],["L",357,-51],["L",232,-205],["L",230,-205],["L",230,-81],["Q",230,9,140,9]],l:[["M",239,11],["L",239,11],["Q",143,11,97.5,-40.5],["Q",52,-92,52,-196],["L",52,-196],["L",52,-624],["Q",52,-668,75,-691],["Q",98,-714,140,-714],["L",140,-714],["Q",183,-714,206.5,-691],["Q",230,-668,230,-624],["L",230,-624],["L",230,-202],["Q",230,-165,244.5,-148],["Q",259,-131,282,-131],["L",282,-131],["Q",289,-131,296.5,-132.5],["Q",304,-134,313,-135],["L",313,-135],["Q",330,-135,338.5,-122],["Q",347,-109,347,-69],["L",347,-69],["Q",347,-34,333,-16.5],["Q",319,1,290,6],["L",290,6],["Q",282,7,267,9],["Q",252,11,239,11]],m:[["M",142,9],["L",142,9],["Q",100,9,77,-14],["Q",54,-37,54,-81],["L",54,-81],["L",54,-412],["Q",54,-455,76.5,-478],["Q",99,-501,141,-501],["L",141,-501],["Q",183,-501,205,-478],["Q",227,-455,227,-412],["L",227,-412],["L",227,-357],["L",216,-406],["Q",237,-450,278.5,-476.5],["Q",320,-503,377,-503],["L",377,-503],["Q",431,-503,469.5,-477],["Q",508,-451,525,-398],["L",525,-398],["L",511,-398],["Q",534,-447,580,-475],["Q",626,-503,682,-503],["L",682,-503],["Q",740,-503,777,-480.5],["Q",814,-458,832.5,-410.5],["Q",851,-363,851,-291],["L",851,-291],["L",851,-81],["Q",851,-37,827.5,-14],["Q",804,9,761,9],["L",761,9],["Q",719,9,696,-14],["Q",673,-37,673,-81],["L",673,-81],["L",673,-286],["Q",673,-329,660,-348],["Q",647,-367,617,-367],["L",617,-367],["Q",580,-367,560.5,-341],["Q",541,-315,541,-267],["L",541,-267],["L",541,-81],["Q",541,-37,518,-14],["Q",495,9,452,9],["L",452,9],["Q",409,9,386,-14],["Q",363,-37,363,-81],["L",363,-81],["L",363,-286],["Q",363,-329,350,-348],["Q",337,-367,307,-367],["L",307,-367],["Q",271,-367,251.5,-341],["Q",232,-315,232,-267],["L",232,-267],["L",232,-81],["Q",232,9,142,9]],n:[["M",140,9],["L",140,9],["Q",98,9,75,-14],["Q",52,-37,52,-81],["L",52,-81],["L",52,-412],["Q",52,-455,74.5,-478],["Q",97,-501,139,-501],["L",139,-501],["Q",181,-501,203,-478],["Q",225,-455,225,-412],["L",225,-412],["L",225,-365],["L",214,-406],["Q",238,-453,282.5,-478],["Q",327,-503,384,-503],["L",384,-503],["Q",443,-503,481,-480.5],["Q",519,-458,538,-410.5],["Q",557,-363,557,-291],["L",557,-291],["L",557,-81],["Q",557,-37,534,-14],["Q",511,9,468,9],["L",468,9],["Q",425,9,402,-14],["Q",379,-37,379,-81],["L",379,-81],["L",379,-284],["Q",379,-329,363.5,-348],["Q",348,-367,318,-367],["L",318,-367],["Q",278,-367,254,-341.5],["Q",230,-316,230,-273],["L",230,-273],["L",230,-81],["Q",230,9,140,9]],o:[["M",301,11],["L",301,11],["Q",219,11,158,-20],["Q",97,-51,63,-109],["Q",29,-167,29,-246],["L",29,-246],["Q",29,-306,48,-353.5],["Q",67,-401,103,-434.5],["Q",139,-468,189,-485.5],["Q",239,-503,301,-503],["L",301,-503],["Q",383,-503,444,-472],["Q",505,-441,538.5,-383.5],["Q",572,-326,572,-246],["L",572,-246],["Q",572,-187,553,-139],["Q",534,-91,498.5,-57.5],["Q",463,-24,412.5,-6.5],["Q",362,11,301,11],["M",301,-120],["L",301,-120],["Q",328,-120,349,-133.5],["Q",370,-147,381.5,-174.5],["Q",393,-202,393,-246],["L",393,-246],["Q",393,-313,367,-342.5],["Q",341,-372,301,-372],["L",301,-372],["Q",274,-372,253,-359],["Q",232,-346,220,-318.5],["Q",208,-291,208,-246],["L",208,-246],["Q",208,-180,234,-150],["Q",260,-120,301,-120]],p:[["M",140,189],["L",140,189],["Q",98,189,75,166],["Q",52,143,52,99],["L",52,99],["L",52,-412],["Q",52,-455,74.5,-478],["Q",97,-501,139,-501],["L",139,-501],["Q",182,-501,204.5,-478],["Q",227,-455,227,-412],["L",227,-412],["L",227,-354],["L",216,-403],["Q",230,-448,274.5,-475.5],["Q",319,-503,376,-503],["L",376,-503],["Q",440,-503,488.5,-472],["Q",537,-441,564,-384],["Q",591,-327,591,-246],["L",591,-246],["Q",591,-167,564,-109],["Q",537,-51,488.5,-20],["Q",440,11,376,11],["L",376,11],["Q",321,11,277,-15],["Q",233,-41,218,-83],["L",218,-83],["L",230,-83],["L",230,99],["Q",230,143,206.5,166],["Q",183,189,140,189],["M",320,-120],["L",320,-120],["Q",347,-120,367.5,-133.5],["Q",388,-147,400,-174.5],["Q",412,-202,412,-246],["L",412,-246],["Q",412,-313,386,-342.5],["Q",360,-372,320,-372],["L",320,-372],["Q",293,-372,272,-359],["Q",251,-346,239,-318.5],["Q",227,-291,227,-246],["L",227,-246],["Q",227,-180,253,-150],["Q",279,-120,320,-120]],q:[["M",480,189],["L",480,189],["Q",437,189,414,166],["Q",391,143,391,99],["L",391,99],["L",391,-83],["L",402,-83],["Q",387,-41,343,-15],["Q",299,11,244,11],["L",244,11],["Q",181,11,132.5,-20],["Q",84,-51,56.5,-109],["Q",29,-167,29,-246],["L",29,-246],["Q",29,-327,56.5,-384],["Q",84,-441,132.5,-472],["Q",181,-503,244,-503],["L",244,-503],["Q",301,-503,345.5,-475.5],["Q",390,-448,404,-403],["L",404,-403],["L",393,-354],["L",393,-412],["Q",393,-455,416,-478],["Q",439,-501,481,-501],["L",481,-501],["Q",524,-501,546.5,-478],["Q",569,-455,569,-412],["L",569,-412],["L",569,99],["Q",569,143,545.5,166],["Q",522,189,480,189],["M",301,-120],["L",301,-120],["Q",328,-120,349,-133.5],["Q",370,-147,381.5,-174.5],["Q",393,-202,393,-246],["L",393,-246],["Q",393,-313,367,-342.5],["Q",341,-372,301,-372],["L",301,-372],["Q",274,-372,253,-359],["Q",232,-346,220,-318.5],["Q",208,-291,208,-246],["L",208,-246],["Q",208,-180,234,-150],["Q",260,-120,301,-120]],r:[["M",143,9],["L",143,9],["Q",99,9,75.5,-14],["Q",52,-37,52,-81],["L",52,-81],["L",52,-412],["Q",52,-455,74.5,-478],["Q",97,-501,139,-501],["L",139,-501],["Q",181,-501,203,-478],["Q",225,-455,225,-412],["L",225,-412],["L",225,-371],["L",215,-371],["Q",225,-431,266.5,-466],["Q",308,-501,370,-503],["L",370,-503],["Q",399,-504,413.5,-488.5],["Q",428,-473,429,-431],["L",429,-431],["Q",429,-395,414,-374],["Q",399,-353,357,-349],["L",357,-349],["L",334,-347],["Q",281,-342,257,-317.5],["Q",233,-293,233,-245],["L",233,-245],["L",233,-81],["Q",233,-37,210,-14],["Q",187,9,143,9]],s:[["M",248,11],["L",248,11],["Q",204,11,158.5,4.5],["Q",113,-2,76,-19],["L",76,-19],["Q",51,-29,40.5,-46],["Q",30,-63,30.5,-82],["Q",31,-101,41.5,-116.5],["Q",52,-132,69.5,-138.5],["Q",87,-145,109,-137],["L",109,-137],["Q",151,-122,184.5,-115.5],["Q",218,-109,249,-109],["L",249,-109],["Q",286,-109,302,-119.5],["Q",318,-130,318,-147],["L",318,-147],["Q",318,-162,307.5,-170],["Q",297,-178,278,-181],["L",278,-181],["L",167,-199],["Q",105,-210,71,-244.5],["Q",37,-279,37,-335],["L",37,-335],["Q",37,-387,66.5,-424.5],["Q",96,-462,147.5,-482.5],["Q",199,-503,266,-503],["L",266,-503],["Q",311,-503,348,-496.5],["Q",385,-490,420,-473],["L",420,-473],["Q",442,-464,451,-447],["Q",460,-430,458,-411.5],["Q",456,-393,445.5,-377.5],["Q",435,-362,417,-356.5],["Q",399,-351,375,-359],["L",375,-359],["Q",342,-372,316.5,-378],["Q",291,-384,269,-384],["L",269,-384],["Q",228,-384,211,-373],["Q",194,-362,194,-345],["L",194,-345],["Q",194,-332,203,-323.5],["Q",212,-315,231,-312],["L",231,-312],["L",342,-293],["Q",406,-283,440.5,-249.5],["Q",475,-216,475,-159],["L",475,-159],["Q",475,-78,413,-33.5],["Q",351,11,248,11]],t:[["M",310,11],["L",310,11],["Q",235,11,186.5,-12],["Q",138,-35,114,-81.5],["Q",90,-128,90,-198],["L",90,-198],["L",90,-361],["L",56,-361],["Q",24,-361,6.5,-378],["Q",-11,-395,-11,-427],["L",-11,-427],["Q",-11,-459,6.5,-475.5],["Q",24,-492,56,-492],["L",56,-492],["L",90,-492],["L",90,-554],["Q",90,-598,113,-621],["Q",136,-644,179,-644],["L",179,-644],["Q",222,-644,245,-621],["Q",268,-598,268,-554],["L",268,-554],["L",268,-492],["L",350,-492],["Q",383,-492,400.5,-475.5],["Q",418,-459,418,-427],["L",418,-427],["Q",418,-395,400.5,-378],["Q",383,-361,350,-361],["L",350,-361],["L",268,-361],["L",268,-204],["Q",268,-167,285.5,-149.5],["Q",303,-132,341,-132],["L",341,-132],["Q",355,-132,368,-135],["Q",381,-138,392,-138],["L",392,-138],["Q",408,-139,418,-128.5],["Q",428,-118,428,-81],["L",428,-81],["Q",428,-51,419,-30.5],["Q",410,-10,387,-1],["L",387,-1],["Q",373,4,349,7.5],["Q",325,11,310,11]],u:[["M",236,11],["L",236,11],["Q",172,11,131,-12.5],["Q",90,-36,69.5,-83],["Q",49,-130,49,-202],["L",49,-202],["L",49,-412],["Q",49,-456,72,-478.5],["Q",95,-501,138,-501],["L",138,-501],["Q",181,-501,204,-478.5],["Q",227,-456,227,-412],["L",227,-412],["L",227,-197],["Q",227,-161,242,-143],["Q",257,-125,289,-125],["L",289,-125],["Q",325,-125,348,-151],["Q",371,-177,371,-220],["L",371,-220],["L",371,-412],["Q",371,-456,394,-478.5],["Q",417,-501,460,-501],["L",460,-501],["Q",503,-501,526,-478.5],["Q",549,-456,549,-412],["L",549,-412],["L",549,-81],["Q",549,9,463,9],["L",463,9],["Q",421,9,398,-14],["Q",375,-37,375,-81],["L",375,-81],["L",375,-139],["L",391,-90],["Q",369,-41,329.5,-15],["Q",290,11,236,11]],v:[["M",270,9],["L",270,9],["Q",235,9,210.5,-8.5],["Q",186,-26,170,-61],["L",170,-61],["L",27,-388],["Q",15,-418,19,-444],["Q",23,-470,44.5,-485.5],["Q",66,-501,104,-501],["L",104,-501],["Q",136,-501,155.5,-486.5],["Q",175,-472,191,-430],["L",191,-430],["L",292,-170],["L",258,-170],["L",364,-431],["Q",380,-472,400,-486.5],["Q",420,-501,455,-501],["L",455,-501],["Q",485,-501,503.5,-485.5],["Q",522,-470,526,-444],["Q",530,-418,516,-388],["L",516,-388],["L",370,-60],["Q",355,-25,330.5,-8],["Q",306,9,270,9]],w:[["M",266,9],["L",266,9],["Q",232,9,207,-7.5],["Q",182,-24,167,-59],["L",167,-59],["L",31,-388],["Q",18,-419,22,-444.5],["Q",26,-470,46.5,-485.5],["Q",67,-501,103,-501],["L",103,-501],["Q",134,-501,154,-486.5],["Q",174,-472,190,-430],["L",190,-430],["L",286,-178],["L",265,-178],["L",366,-449],["Q",376,-476,393.5,-488.5],["Q",411,-501,438,-501],["L",438,-501],["Q",467,-501,484,-488],["Q",501,-475,511,-449],["L",511,-449],["L",612,-178],["L",594,-178],["L",691,-436],["Q",705,-474,727,-487.5],["Q",749,-501,774,-501],["L",774,-501],["Q",808,-501,826,-485],["Q",844,-469,846.5,-443],["Q",849,-417,836,-387],["L",836,-387],["L",701,-60],["Q",687,-25,662,-8],["Q",637,9,603,9],["L",603,9],["Q",568,9,543.5,-8],["Q",519,-25,504,-60],["L",504,-60],["L",394,-335],["L",467,-335],["L",363,-62],["Q",349,-26,325,-8.5],["Q",301,9,266,9]],x:[["M",121,8],["L",121,8],["Q",88,8,68,-10],["Q",48,-28,47.5,-56],["Q",47,-84,70,-113],["L",70,-113],["L",218,-293],["L",218,-214],["L",82,-380],["Q",59,-410,59.5,-437.5],["Q",60,-465,80,-483],["Q",100,-501,133,-501],["L",133,-501],["Q",165,-501,185.5,-490.5],["Q",206,-480,225,-456],["L",225,-456],["L",318,-336],["L",256,-336],["L",349,-456],["Q",368,-480,389,-490.5],["Q",410,-501,441,-501],["L",441,-501],["Q",475,-501,494.5,-483],["Q",514,-465,514.5,-437],["Q",515,-409,491,-380],["L",491,-380],["L",355,-214],["L",355,-293],["L",504,-113],["Q",528,-85,527,-57],["Q",526,-29,506,-10.5],["Q",486,8,452,8],["L",452,8],["Q",421,8,400,-2.5],["Q",379,-13,360,-37],["L",360,-37],["L",256,-170],["L",317,-170],["L",212,-37],["Q",194,-14,173.5,-3],["Q",153,8,121,8]],y:[["M",195,189],["L",195,189],["Q",164,189,145,173],["Q",126,157,121.5,131],["Q",117,105,130,76],["L",130,76],["L",197,-69],["L",197,3],["L",26,-388],["Q",13,-418,17.5,-444],["Q",22,-470,44,-485.5],["Q",66,-501,104,-501],["L",104,-501],["Q",136,-501,155.5,-486.5],["Q",175,-472,191,-430],["L",191,-430],["L",291,-170],["L",257,-170],["L",363,-431],["Q",379,-472,399.5,-486.5],["Q",420,-501,455,-501],["L",455,-501],["Q",485,-501,503,-485.5],["Q",521,-470,525,-444],["Q",529,-418,516,-388],["L",516,-388],["L",289,122],["Q",271,162,249.5,175.5],["Q",228,189,195,189]],z:[["M",407,0],["L",106,0],["Q",79,0,62,-13.5],["Q",45,-27,39,-48],["Q",33,-69,39.5,-93.5],["Q",46,-118,65,-139],["L",65,-139],["L",297,-401],["L",297,-361],["L",99,-361],["Q",67,-361,50,-378],["Q",33,-395,33,-427],["L",33,-427],["Q",33,-459,50,-475.5],["Q",67,-492,99,-492],["L",99,-492],["L",382,-492],["Q",412,-492,431,-478.5],["Q",450,-465,456.5,-444],["Q",463,-423,457,-399],["Q",451,-375,432,-354],["L",432,-354],["L",194,-85],["L",194,-131],["L",407,-131],["Q",474,-131,474,-66],["L",474,-66],["Q",474,-34,457,-17],["Q",440,0,407,0],["L",407,0]],\u00E1:[["M",223,11],["L",223,11],["Q",166,11,122.5,-10],["Q",79,-31,54.5,-67.5],["Q",30,-104,30,-151],["L",30,-151],["Q",30,-205,58,-236],["Q",86,-267,148,-280.5],["Q",210,-294,313,-294],["L",313,-294],["L",368,-294],["L",368,-210],["L",313,-210],["Q",274,-210,248.5,-204.5],["Q",223,-199,211,-187.5],["Q",199,-176,199,-158],["L",199,-158],["Q",199,-135,215.5,-120],["Q",232,-105,263,-105],["L",263,-105],["Q",288,-105,307.5,-116],["Q",327,-127,339,-146.5],["Q",351,-166,351,-192],["L",351,-192],["L",351,-308],["Q",351,-344,332.5,-359],["Q",314,-374,269,-374],["L",269,-374],["Q",245,-374,215,-368.5],["Q",185,-363,148,-349],["L",148,-349],["Q",121,-339,102,-346],["Q",83,-353,72.5,-370],["Q",62,-387,62.5,-407],["Q",63,-427,75.5,-445],["Q",88,-463,114,-473],["L",114,-473],["Q",162,-491,202.5,-497],["Q",243,-503,277,-503],["L",277,-503],["Q",359,-503,412.5,-479.5],["Q",466,-456,492.5,-407.5],["Q",519,-359,519,-283],["L",519,-283],["L",519,-81],["Q",519,-37,498,-14],["Q",477,9,437,9],["L",437,9],["Q",396,9,374.5,-14],["Q",353,-37,353,-81],["L",353,-81],["L",353,-107],["L",359,-93],["Q",354,-61,336,-38],["Q",318,-15,289,-2],["Q",260,11,223,11],["M",441,-685],["L",352,-564],["Q",338,-546,318.5,-543.5],["Q",299,-541,282,-550.5],["Q",265,-560,257.5,-577.5],["Q",250,-595,260,-617],["L",260,-617],["L",326,-750],["Q",338,-774,358,-781],["Q",378,-788,398.5,-782],["Q",419,-776,434.5,-761],["Q",450,-746,453.5,-726],["Q",457,-706,441,-685],["L",441,-685]],\u00E9:[["M",320,11],["L",320,11],["Q",230,11,164.5,-20.5],["Q",99,-52,64,-110],["Q",29,-168,29,-247],["L",29,-247],["Q",29,-323,62.5,-380.5],["Q",96,-438,154.5,-470.5],["Q",213,-503,288,-503],["L",288,-503],["Q",343,-503,388,-485.5],["Q",433,-468,465,-434.5],["Q",497,-401,513.5,-354],["Q",530,-307,530,-249],["L",530,-249],["Q",530,-229,519,-219.5],["Q",508,-210,484,-210],["L",484,-210],["L",178,-210],["L",178,-294],["L",400,-294],["L",384,-281],["Q",384,-318,374,-341],["Q",364,-364,344.5,-376],["Q",325,-388,296,-388],["L",296,-388],["Q",265,-388,242.5,-373.5],["Q",220,-359,208,-331],["Q",196,-303,196,-261],["L",196,-261],["L",196,-252],["Q",196,-181,227.5,-150.5],["Q",259,-120,325,-120],["L",325,-120],["Q",347,-120,375.5,-125.5],["Q",404,-131,430,-141],["L",430,-141],["Q",456,-151,475,-144.5],["Q",494,-138,504.5,-122.5],["Q",515,-107,516,-87.5],["Q",517,-68,507,-49.5],["Q",497,-31,474,-21],["L",474,-21],["Q",439,-5,399.5,3],["Q",360,11,320,11],["M",443,-685],["L",354,-564],["Q",340,-546,320.5,-543.5],["Q",301,-541,284,-550.5],["Q",267,-560,259.5,-577.5],["Q",252,-595,262,-617],["L",262,-617],["L",328,-750],["Q",340,-774,360,-781],["Q",380,-788,400.5,-782],["Q",421,-776,436.5,-761],["Q",452,-746,455.5,-726],["Q",459,-706,443,-685],["L",443,-685]],\u00ED:[["M",140,9],["L",140,9],["Q",98,9,75,-16],["Q",52,-41,52,-88],["L",52,-88],["L",52,-404],["Q",52,-451,75,-476],["Q",98,-501,140,-501],["L",140,-501],["Q",183,-501,206.5,-476],["Q",230,-451,230,-404],["L",230,-404],["L",230,-88],["Q",230,-41,207,-16],["Q",184,9,140,9],["M",293,-685],["L",204,-564],["Q",190,-546,170.5,-543.5],["Q",151,-541,134,-550.5],["Q",117,-560,109.5,-577.5],["Q",102,-595,112,-617],["L",112,-617],["L",178,-750],["Q",190,-774,210,-781],["Q",230,-788,250.5,-782],["Q",271,-776,286.5,-761],["Q",302,-746,305.5,-726],["Q",309,-706,293,-685],["L",293,-685]],\u00F3:[["M",301,11],["L",301,11],["Q",219,11,158,-20],["Q",97,-51,63,-109],["Q",29,-167,29,-246],["L",29,-246],["Q",29,-306,48,-353.5],["Q",67,-401,103,-434.5],["Q",139,-468,189,-485.5],["Q",239,-503,301,-503],["L",301,-503],["Q",383,-503,444,-472],["Q",505,-441,538.5,-383.5],["Q",572,-326,572,-246],["L",572,-246],["Q",572,-187,553,-139],["Q",534,-91,498.5,-57.5],["Q",463,-24,412.5,-6.5],["Q",362,11,301,11],["M",301,-120],["L",301,-120],["Q",328,-120,349,-133.5],["Q",370,-147,381.5,-174.5],["Q",393,-202,393,-246],["L",393,-246],["Q",393,-313,367,-342.5],["Q",341,-372,301,-372],["L",301,-372],["Q",274,-372,253,-359],["Q",232,-346,220,-318.5],["Q",208,-291,208,-246],["L",208,-246],["Q",208,-180,234,-150],["Q",260,-120,301,-120],["M",454,-685],["L",365,-564],["Q",351,-546,331.5,-543.5],["Q",312,-541,295,-550.5],["Q",278,-560,270.5,-577.5],["Q",263,-595,273,-617],["L",273,-617],["L",339,-750],["Q",351,-774,371,-781],["Q",391,-788,411.5,-782],["Q",432,-776,447.5,-761],["Q",463,-746,466.5,-726],["Q",470,-706,454,-685],["L",454,-685]],\u00FA:[["M",236,11],["L",236,11],["Q",172,11,131,-12.5],["Q",90,-36,69.5,-83],["Q",49,-130,49,-202],["L",49,-202],["L",49,-412],["Q",49,-456,72,-478.5],["Q",95,-501,138,-501],["L",138,-501],["Q",181,-501,204,-478.5],["Q",227,-456,227,-412],["L",227,-412],["L",227,-197],["Q",227,-161,242,-143],["Q",257,-125,289,-125],["L",289,-125],["Q",325,-125,348,-151],["Q",371,-177,371,-220],["L",371,-220],["L",371,-412],["Q",371,-456,394,-478.5],["Q",417,-501,460,-501],["L",460,-501],["Q",503,-501,526,-478.5],["Q",549,-456,549,-412],["L",549,-412],["L",549,-81],["Q",549,9,463,9],["L",463,9],["Q",421,9,398,-14],["Q",375,-37,375,-81],["L",375,-81],["L",375,-139],["L",391,-90],["Q",369,-41,329.5,-15],["Q",290,11,236,11],["M",453,-685],["L",364,-564],["Q",350,-546,330.5,-543.5],["Q",311,-541,294,-550.5],["Q",277,-560,269.5,-577.5],["Q",262,-595,272,-617],["L",272,-617],["L",338,-750],["Q",350,-774,370,-781],["Q",390,-788,410.5,-782],["Q",431,-776,446.5,-761],["Q",462,-746,465.5,-726],["Q",469,-706,453,-685],["L",453,-685]],\u00F1:[["M",140,9],["L",140,9],["Q",98,9,75,-14],["Q",52,-37,52,-81],["L",52,-81],["L",52,-412],["Q",52,-455,74.5,-478],["Q",97,-501,139,-501],["L",139,-501],["Q",181,-501,203,-478],["Q",225,-455,225,-412],["L",225,-412],["L",225,-365],["L",214,-406],["Q",238,-453,282.5,-478],["Q",327,-503,384,-503],["L",384,-503],["Q",443,-503,481,-480.5],["Q",519,-458,538,-410.5],["Q",557,-363,557,-291],["L",557,-291],["L",557,-81],["Q",557,-37,534,-14],["Q",511,9,468,9],["L",468,9],["Q",425,9,402,-14],["Q",379,-37,379,-81],["L",379,-81],["L",379,-284],["Q",379,-329,363.5,-348],["Q",348,-367,318,-367],["L",318,-367],["Q",278,-367,254,-341.5],["Q",230,-316,230,-273],["L",230,-273],["L",230,-81],["Q",230,9,140,9],["M",136,-574],["L",136,-574],["Q",116,-576,106,-587.5],["Q",96,-599,100,-623],["L",100,-623],["Q",102,-641,110.5,-662],["Q",119,-683,135,-702.5],["Q",151,-722,174.5,-734.5],["Q",198,-747,230,-747],["L",230,-747],["Q",255,-747,274,-739],["Q",293,-731,309,-720.5],["Q",325,-710,341,-702],["Q",357,-694,376,-694],["L",376,-694],["Q",392,-694,405,-702],["Q",418,-710,424,-724],["L",424,-724],["Q",434,-740,444.5,-748.5],["Q",455,-757,473,-756],["L",473,-756],["Q",495,-755,504.5,-741.5],["Q",514,-728,510,-707],["L",510,-707],["Q",507,-682,492,-653],["Q",477,-624,449.5,-603],["Q",422,-582,380,-582],["L",380,-582],["Q",355,-582,336,-590],["Q",317,-598,300.5,-609],["Q",284,-620,268.5,-628],["Q",253,-636,234,-636],["L",234,-636],["Q",218,-636,205.5,-628],["Q",193,-620,186,-606],["L",186,-606],["Q",179,-595,168.5,-584],["Q",158,-573,136,-574]],\u00FC:[["M",236,11],["L",236,11],["Q",172,11,131,-12.5],["Q",90,-36,69.5,-83],["Q",49,-130,49,-202],["L",49,-202],["L",49,-412],["Q",49,-456,72,-478.5],["Q",95,-501,138,-501],["L",138,-501],["Q",181,-501,204,-478.5],["Q",227,-456,227,-412],["L",227,-412],["L",227,-197],["Q",227,-161,242,-143],["Q",257,-125,289,-125],["L",289,-125],["Q",325,-125,348,-151],["Q",371,-177,371,-220],["L",371,-220],["L",371,-412],["Q",371,-456,394,-478.5],["Q",417,-501,460,-501],["L",460,-501],["Q",503,-501,526,-478.5],["Q",549,-456,549,-412],["L",549,-412],["L",549,-81],["Q",549,9,463,9],["L",463,9],["Q",421,9,398,-14],["Q",375,-37,375,-81],["L",375,-81],["L",375,-139],["L",391,-90],["Q",369,-41,329.5,-15],["Q",290,11,236,11],["M",403,-577],["L",403,-577],["Q",365,-577,344,-598],["Q",323,-619,323,-658],["L",323,-658],["Q",323,-696,344,-716.5],["Q",365,-737,403,-737],["L",403,-737],["Q",442,-737,462.5,-716.5],["Q",483,-696,483,-658],["L",483,-658],["Q",483,-619,462.5,-598],["Q",442,-577,403,-577],["M",197,-577],["L",197,-577],["Q",159,-577,138,-598],["Q",117,-619,117,-658],["L",117,-658],["Q",117,-696,138,-716.5],["Q",159,-737,197,-737],["L",197,-737],["Q",236,-737,256.5,-716.5],["Q",277,-696,277,-658],["L",277,-658],["Q",277,-619,256.5,-598],["Q",236,-577,197,-577]],".":[["M",136,6],["L",136,6],["Q",91,6,64.5,-21],["Q",38,-48,38,-92],["L",38,-92],["Q",38,-135,64.5,-161.5],["Q",91,-188,136,-188],["L",136,-188],["Q",183,-188,208.5,-161.5],["Q",234,-135,234,-92],["L",234,-92],["Q",234,-48,208.5,-21],["Q",183,6,136,6]],",":[["M",161,120],["L",161,120],["Q",145,142,125.5,144.5],["Q",106,147,92,136.5],["Q",78,126,76.5,107.5],["Q",75,89,93,67],["L",93,67],["Q",118,38,126,9],["Q",134,-20,134,-43],["L",134,-43],["L",140,6],["Q",94,6,66,-20.5],["Q",38,-47,38,-92],["L",38,-92],["Q",38,-135,64.5,-161.5],["Q",91,-188,136,-188],["L",136,-188],["Q",183,-188,209,-156.5],["Q",235,-125,235,-69],["L",235,-69],["Q",235,-41,229.5,-12],["Q",224,17,208.5,49.5],["Q",193,82,161,120]],"\xBF":[["M",237,191],["L",237,191],["Q",168,191,116,170.5],["Q",64,150,34.5,112.5],["Q",5,75,5,26],["L",5,26],["Q",5,-16,26,-53],["Q",47,-90,99,-125],["L",99,-125],["Q",129,-145,146,-162.5],["Q",163,-180,171.5,-195],["Q",180,-210,183,-223],["L",183,-223],["Q",188,-239,200.5,-249],["Q",213,-259,239,-259],["L",239,-259],["Q",266,-259,280,-245.5],["Q",294,-232,294,-205],["L",294,-205],["Q",294,-182,288,-159.5],["Q",282,-137,268,-115.5],["Q",254,-94,229,-73],["L",229,-73],["Q",205,-52,195,-37],["Q",185,-22,185,-5],["L",185,-5],["Q",185,17,202,28.5],["Q",219,40,251,40],["L",251,40],["Q",278,40,306.5,34.5],["Q",335,29,368,14],["L",368,14],["Q",396,2,418,8.5],["Q",440,15,453,33],["Q",466,51,468,73.5],["Q",470,96,458,117.5],["Q",446,139,418,152],["L",418,152],["Q",377,171,330.5,181],["Q",284,191,237,191],["M",242,-304],["L",242,-304],["Q",196,-304,170,-331],["Q",144,-358,144,-401],["L",144,-401],["Q",144,-444,170,-471],["Q",196,-498,242,-498],["L",242,-498],["Q",288,-498,314,-471],["Q",340,-444,340,-401],["L",340,-401],["Q",340,-358,314,-331],["Q",288,-304,242,-304]],"?":[["M",240,-233],["L",240,-233],["Q",214,-233,199,-250],["Q",184,-267,184,-295],["L",184,-295],["Q",184,-322,190.5,-345.5],["Q",197,-369,211.5,-392.5],["Q",226,-416,250,-440],["L",250,-440],["Q",266,-457,275.5,-470],["Q",285,-483,289,-494.5],["Q",293,-506,293,-518],["L",293,-518],["Q",293,-541,276,-553],["Q",259,-565,227,-565],["L",227,-565],["Q",195,-565,167,-558],["Q",139,-551,113,-537],["L",113,-537],["Q",83,-521,60,-526.5],["Q",37,-532,24,-550],["Q",11,-568,9.5,-592],["Q",8,-616,22.5,-639],["Q",37,-662,68,-677],["L",68,-677],["Q",109,-697,155,-706.5],["Q",201,-716,241,-716],["L",241,-716],["Q",310,-716,362.5,-694],["Q",415,-672,444,-632.5],["Q",473,-593,473,-540],["L",473,-540],["Q",473,-510,464,-483],["Q",455,-456,435,-430.5],["Q",415,-405,379,-379],["L",379,-379],["Q",348,-356,331,-338.5],["Q",314,-321,306.5,-305],["Q",299,-289,295,-270],["L",295,-270],["Q",291,-254,278,-243.5],["Q",265,-233,240,-233],["M",237,6],["L",237,6],["Q",191,6,164.5,-21],["Q",138,-48,138,-92],["L",138,-92],["Q",138,-135,164.5,-161.5],["Q",191,-188,237,-188],["L",237,-188],["Q",283,-188,309,-161.5],["Q",335,-135,335,-92],["L",335,-92],["Q",335,-48,309,-21],["Q",283,6,237,6]],"\xA1":[["M",136,189],["L",136,189],["Q",85,189,59,156.5],["Q",33,124,40,72],["L",40,72],["L",75,-196],["Q",79,-227,94.5,-243.5],["Q",110,-260,136,-260],["L",136,-260],["Q",163,-260,178,-243.5],["Q",193,-227,197,-196],["L",197,-196],["L",231,72],["Q",239,124,213.5,156.5],["Q",188,189,136,189],["M",136,-304],["L",136,-304],["Q",91,-304,64.5,-331.5],["Q",38,-359,38,-401],["L",38,-401],["Q",38,-445,64.5,-471.5],["Q",91,-498,136,-498],["L",136,-498],["Q",183,-498,208.5,-471.5],["Q",234,-445,234,-401],["L",234,-401],["Q",234,-359,208.5,-331.5],["Q",183,-304,136,-304]],"!":[["M",136,-231],["L",136,-231],["Q",110,-231,94.5,-248],["Q",79,-265,75,-295],["L",75,-295],["L",40,-597],["Q",33,-649,59,-681.5],["Q",85,-714,136,-714],["L",136,-714],["Q",188,-714,213,-681.5],["Q",238,-649,231,-597],["L",231,-597],["L",197,-295],["Q",193,-265,178,-248],["Q",163,-231,136,-231],["M",136,6],["L",136,6],["Q",91,6,64.5,-21],["Q",38,-48,38,-92],["L",38,-92],["Q",38,-135,64.5,-161.5],["Q",91,-188,136,-188],["L",136,-188],["Q",183,-188,208.5,-161.5],["Q",234,-135,234,-92],["L",234,-92],["Q",234,-48,208.5,-21],["Q",183,6,136,6]],$:[["M",309,124],["L",309,124],["Q",280,124,260,104],["Q",240,84,240,54],["L",240,54],["L",240,-20],["L",270,7],["Q",203,4,154,-10],["Q",105,-24,74,-38],["L",74,-38],["Q",48,-50,37.5,-72],["Q",27,-94,29.5,-117],["Q",32,-140,46,-159],["Q",60,-178,82.5,-184.5],["Q",105,-191,135,-178],["L",135,-178],["Q",155,-167,195.5,-155.5],["Q",236,-144,296,-144],["L",296,-144],["Q",338,-144,362.5,-152],["Q",387,-160,397.5,-173.5],["Q",408,-187,408,-203],["L",408,-203],["Q",408,-218,400.5,-228.5],["Q",393,-239,376,-247.5],["Q",359,-256,329,-263],["L",329,-263],["L",216,-287],["Q",123,-308,77.5,-357.5],["Q",32,-407,32,-486],["L",32,-486],["Q",32,-546,61.5,-593.5],["Q",91,-641,144.5,-671],["Q",198,-701,270,-709],["L",270,-709],["L",240,-692],["L",240,-759],["Q",240,-789,260,-809],["Q",280,-829,309,-829],["L",309,-829],["Q",339,-829,359,-809],["Q",379,-789,379,-759],["L",379,-759],["L",379,-692],["L",349,-711],["Q",387,-710,431,-698.5],["Q",475,-687,508,-667],["L",508,-667],["Q",531,-655,540.5,-634],["Q",550,-613,547.5,-591.5],["Q",545,-570,531.5,-553],["Q",518,-536,495.5,-530.5],["Q",473,-525,442,-538],["L",442,-538],["Q",419,-548,390.5,-554.5],["Q",362,-561,318,-561],["L",318,-561],["Q",265,-561,236.5,-542],["Q",208,-523,208,-493],["L",208,-493],["Q",208,-473,224.5,-459.5],["Q",241,-446,285,-436],["L",285,-436],["L",399,-411],["Q",494,-390,539.5,-341.5],["Q",585,-293,585,-216],["L",585,-216],["Q",585,-156,556,-110],["Q",527,-64,475.5,-35],["Q",424,-6,356,3],["L",356,3],["L",379,-21],["L",379,54],["Q",379,84,359.5,104],["Q",340,124,309,124]]};var he=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Le=(i,t,e)=>i+(t-i)*e,an=(i,t,e)=>he((i-t)/(e-t)),bd=i=>1-(1-i)**3,wd=i=>i*i,Yr=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,ul=i=>i*i*(3-2*i),rs=(i,t=3,e=6)=>i<=0?0:Math.exp(-e*i)*Math.sin(t*2*Math.PI*i),Zr=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},ki=(i,t,e)=>Le(t,e,Zr(i)),Me=class{constructor(t=0,e=1.6,n=.8){this.v=this.o=t,this.d=0,this.f=e,this.z=n}ir(t,e,n){return this.o=t,e&&(this.f=e),n&&(this.z=n),this}ya(t){return this.v=this.o=t,this.d=0,this}empujar(t){return this.d+=t,this}paso(t){let e=Math.ceil(t*130),n=t/e,s=this.f*6.2832;for(let r=0;r<e;r++)this.d+=(s*s*(this.o-this.v)-2*this.z*s*this.d)*n,this.v+=this.d*n;return this.v}},Yn=class{constructor(t,e=1.5,n=.78){this.c={};for(let s of["x","y","z","rx","ry","rz","s"])this.c[s]=new Me(t[s]??(s==="s"?1:0),e,n)}ir(t,e,n){for(let s in t)this.c[s].ir(t[s],e,n);return this}ya(t){for(let e in t)this.c[e].ya(t[e]);return this}paso(t){for(let e in this.c)this.c[e].paso(t);return this}v(t){return this.c[t].v}aplicar(t){let e=this.c;return t.position.set(e.x.v,e.y.v,e.z.v),t.rotation.set(e.rx.v,e.ry.v,e.rz.v),t.scale.setScalar(Math.max(e.s.v,.001)),t}},zi=class{constructor(t,e=t*.6){this.k=0,this.dur=t,this.vuelta=e}paso(t,e){return this.k=he(this.k+(e?t/this.dur:-t/this.vuelta)),this.k}},Sd=new Map;function ke(i,t,e,n){let s=Sd.get(i)??!1;t!==s&&(Sd.set(i,t),(t?e:n)?.())}var ih=new Map,Td=.17,tx=1.011;function Jr(i){if(ih.has(i))return ih.get(i);let t=new Tn,e=1/1e3;for(let[s,...r]of nh[i]??nh["?"]){let a=r.map((o,l)=>(l%2?-o:o)*e);s==="M"?t.moveTo(...a):s==="L"?t.lineTo(...a):s==="Q"?t.quadraticCurveTo(...a):s==="C"&&t.bezierCurveTo(...a)}let n=new bn(t.toShapes(!1),{depth:Td,bevelEnabled:!0,bevelThickness:.02,bevelSize:.01,bevelOffset:-.004,bevelSegments:2,curveSegments:7});return n.translate(0,0,-Td),ih.set(i,n),n}var sh=new Map;function ex(i,t){let e=i+t;return sh.has(e)||sh.set(e,[new Ie({color:i}),new _i({color:t,roughness:.75})]),sh.get(e)}var dl=class{constructor(t,e,n){this.el=t,this.cap=e,this.modo=t.dataset.modo,this.desde=+t.dataset.desde,this.hasta=+t.dataset.hasta,this.g=new Ee,this.g.visible=!1,this.t=9,this.on=!1,this.lado=0,this.letras=[];let s=t.textContent.replace(/\s+/g," ").trim(),r=[...t.childNodes],a=document.createElement("span");a.setAttribute("aria-hidden","true");for(let c of r){if(c.nodeName==="BR"){a.append(c);continue}for(let h of c.textContent.split(/(\s+)/)){if(!h.trim()){h&&a.append(" ");continue}let f=document.createElement("span");f.className="p";for(let u of h){let p=document.createElement("span");p.className="l",p.textContent=u,f.append(p),this.letras.push({ch:u,el:p})}a.append(f)}}if(t.replaceChildren(a),t.getAttribute("aria-hidden")!=="true"){let c=document.createElement("span");c.className="solo-lector",c.textContent=t.getAttribute("aria-label")??s,t.removeAttribute("aria-label"),t.append(c)}let o=ex(...n),l=this.modo==="estampa";this.letras.forEach((c,h)=>{c.g=new Ee,c.m=new se(Jr(c.ch),o),c.m.castShadow=!0,c.g.add(c.m),this.g.add(c.g),c.i=h,c.k=new Me(0,l?2.6:1.9,l?.62:.5),c.px=new Me(0,2.2,.32),c.py=new Me(0,2.2,.32),c.pz=new Me(0,2.4,.3)})}medir(t,e){let n=parseFloat(getComputedStyle(this.el).fontSize);this.tam=n*e;let s=document.createRange();for(let r of this.letras){s.selectNodeContents(r.el.firstChild);let a=s.getClientRects()[0]??r.el.getBoundingClientRect(),[o,l]=t(a.left+a.width/2,a.top+tx*n-.352*n);r.x=o,r.y=l,r.an=a.width*e,r.m.position.set(-a.width/n/2,-.352,0)}}prender(t,e){return t===this.on?!1:(this.on=t,this.lado=t?this.lado:e,t&&(this.lado0=e),this.t=0,!0)}paso(t,e,n){this.t+=t;let s=!1,r=this.letras.length,a=this.modo==="estampa"?.012:Math.min(.034,.42/r),o=this.tam;for(let l of this.letras){this.modo==="cifra"?(l.k.o=l.meta??0,l.k.z=l.k.o?.5:.9):(this.t>=l.i*(this.on?a:a*.5)&&(l.k.o=this.on?1:0),l.k.z=this.on?this.modo==="estampa"?.62:.5:1),l.k.paso(t);let c=l.k.v;if(l.g.visible=c>.012)s=!0;else{l.px.ya(0),l.py.ya(0),l.pz.ya(0);continue}let f=1-c,u=!this.on&&this.lado>0,p={x:l.x,y:l.y,z:.05,rx:0,ry:0,rz:0,s:o};if(this.modo==="brota"?(u?(p.y+=f*o*.9,p.z-=f*1.2,p.rx=f*1.3,p.rz=f*ki(l.i+3,-.9,.9)):(p.y-=f*o*1.05,p.z+=f*.9,p.rx=-f*1.5,p.rz=f*.5),p.s=o*he(.25+c*.75,.01,1.4)*he(c*6)):this.modo==="estampa"?u?(p.s=o*he(c,.01,1),p.y+=f*o*.5,p.rz=f*ki(l.i,-1.4,1.4)):(p.z+=Math.max(0,f)*21,p.rx=f*-.7,p.s=o*(c>1?1-(c-1)*.9:1)):this.modo==="persiana"?(p.rx=(u?1:-1)*f*1.75,p.s=o*he(c*5),p.z+=Math.sin(he(c)*Math.PI)*.6):this.modo==="salta"&&(p.s=o),e){let _=l.x-e.x,m=l.y-e.y,d=Math.hypot(_,m*.8),M=Math.max(0,1-d/(o*.95+.5))**2;l.px.o=M*_/(d+.2)*o*.34,l.py.o=M*m/(d+.2)*o*.3,l.pz.o=M}p.x+=l.px.paso(t),p.y+=l.py.paso(t);let x=l.pz.paso(t);if(p.z+=x*.7,p.ry+=l.px.v/o*1.5,p.rx-=l.py.v/o*1.5,p.rz-=l.px.v/o*.4,n){if(n(l,p),p.oculta){l.g.visible=!1;continue}l.g.visible=!0,s=!0}l.g.position.set(p.x,p.y,p.z),l.g.rotation.set(p.rx,p.ry,p.rz),l.g.scale.set(Math.max(p.s,.001),Math.max(p.s,.001),Math.max(p.s,.001)*(p.fondo??1))}return this.g.visible=s,s}};Si();ss();Si();Si();var $r=Ze,fl=class i extends Ki{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new Rr(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(A,D){if(A.nodeType!==1||(D=_(A,D),D.display==="none"))return;A.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let P=E(A),H=!1,R=null;switch(A.nodeName){case"path":A.hasAttribute("d")&&(R=s(A));break;case"rect":R=l(A);break;case"polygon":R=c(A);break;case"polyline":R=h(A);break;case"circle":R=f(A);break;case"ellipse":R=u(A);break;case"line":R=p(A);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":H=!0;break;case"use":let I=(A.getAttributeNS("http://www.w3.org/1999/xlink","href")||A.getAttribute("href")||"").substring(1),N=A.viewportElement.getElementById(I);N?n(N,D):console.warn("SVGLoader: 'use node' references non-existent node id: "+I);break;default:}if(R){Ad.test(D.fill)&&(D.fill=D.color),Ad.test(D.stroke)&&(D.stroke=D.color),D.fill!==void 0&&D.fill!=="none"&&!D.fill.startsWith("url")&&R.color.setStyle(D.fill,$r),b(R,wt),K.push(R);let w=Object.assign({},D);w.strokeWidth=D.strokeWidth*O(wt),R.userData={node:A,style:w,transform:wt.clone(),gradients:j}}let B=A.childNodes;for(let w=0;w<B.length;w++){let I=B[w];H||I.nodeName!=="symbol"&&n(I,D)}P&&(et.pop(),et.length>0?wt.copy(et[et.length-1]):wt.identity())}function s(A){let D=new Tn,P=new _t,H=new _t,R=new _t,B=!1,w=A.getAttribute("d");if(w===""||w==="none")return null;let I=w.match(/[a-df-z][^a-df-z]*/ig);for(let N=0,z=I.length;N<z;N++){let Y=I[N],nt=Y.charAt(0),J=Y.slice(1).trim();B===!0&&(nt!=="M"&&nt!=="m"&&nt!=="Z"&&nt!=="z"&&D.moveTo(R.x,R.y),B=!1);let Q;switch(nt){case"M":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=2)P.x=Q[V+0],P.y=Q[V+1],H.x=P.x,H.y=P.y,V===0?D.moveTo(P.x,P.y):D.lineTo(P.x,P.y),V===0&&R.copy(P);break;case"H":Q=d(J);for(let V=0,ft=Q.length;V<ft;V++)P.x=Q[V],H.x=P.x,H.y=P.y,D.lineTo(P.x,P.y);break;case"V":Q=d(J);for(let V=0,ft=Q.length;V<ft;V++)P.y=Q[V],H.x=P.x,H.y=P.y,D.lineTo(P.x,P.y);break;case"L":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=2)P.x=Q[V+0],P.y=Q[V+1],H.x=P.x,H.y=P.y,D.lineTo(P.x,P.y);break;case"C":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=6)D.bezierCurveTo(Q[V+0],Q[V+1],Q[V+2],Q[V+3],Q[V+4],Q[V+5]),H.x=Q[V+2],H.y=Q[V+3],P.x=Q[V+4],P.y=Q[V+5];break;case"S":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=4)D.bezierCurveTo(m(P.x,H.x),m(P.y,H.y),Q[V+0],Q[V+1],Q[V+2],Q[V+3]),H.x=Q[V+0],H.y=Q[V+1],P.x=Q[V+2],P.y=Q[V+3];break;case"Q":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=4)D.quadraticCurveTo(Q[V+0],Q[V+1],Q[V+2],Q[V+3]),H.x=Q[V+0],H.y=Q[V+1],P.x=Q[V+2],P.y=Q[V+3];break;case"T":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=2){let F=m(P.x,H.x),Wt=m(P.y,H.y);D.quadraticCurveTo(F,Wt,Q[V+0],Q[V+1]),H.x=F,H.y=Wt,P.x=Q[V+0],P.y=Q[V+1]}break;case"A":Q=d(J,[3,4],7);for(let V=0,ft=Q.length;V<ft;V+=7){if(Q[V+5]==P.x&&Q[V+6]==P.y)continue;let F=P.clone();P.x=Q[V+5],P.y=Q[V+6],H.x=P.x,H.y=P.y,a(D,Q[V],Q[V+1],Q[V+2],Q[V+3],Q[V+4],F,P)}break;case"m":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=2)P.x+=Q[V+0],P.y+=Q[V+1],H.x=P.x,H.y=P.y,V===0?D.moveTo(P.x,P.y):D.lineTo(P.x,P.y),V===0&&R.copy(P);break;case"h":Q=d(J);for(let V=0,ft=Q.length;V<ft;V++)P.x+=Q[V],H.x=P.x,H.y=P.y,D.lineTo(P.x,P.y);break;case"v":Q=d(J);for(let V=0,ft=Q.length;V<ft;V++)P.y+=Q[V],H.x=P.x,H.y=P.y,D.lineTo(P.x,P.y);break;case"l":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=2)P.x+=Q[V+0],P.y+=Q[V+1],H.x=P.x,H.y=P.y,D.lineTo(P.x,P.y);break;case"c":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=6)D.bezierCurveTo(P.x+Q[V+0],P.y+Q[V+1],P.x+Q[V+2],P.y+Q[V+3],P.x+Q[V+4],P.y+Q[V+5]),H.x=P.x+Q[V+2],H.y=P.y+Q[V+3],P.x+=Q[V+4],P.y+=Q[V+5];break;case"s":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=4)D.bezierCurveTo(m(P.x,H.x),m(P.y,H.y),P.x+Q[V+0],P.y+Q[V+1],P.x+Q[V+2],P.y+Q[V+3]),H.x=P.x+Q[V+0],H.y=P.y+Q[V+1],P.x+=Q[V+2],P.y+=Q[V+3];break;case"q":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=4)D.quadraticCurveTo(P.x+Q[V+0],P.y+Q[V+1],P.x+Q[V+2],P.y+Q[V+3]),H.x=P.x+Q[V+0],H.y=P.y+Q[V+1],P.x+=Q[V+2],P.y+=Q[V+3];break;case"t":Q=d(J);for(let V=0,ft=Q.length;V<ft;V+=2){let F=m(P.x,H.x),Wt=m(P.y,H.y);D.quadraticCurveTo(F,Wt,P.x+Q[V+0],P.y+Q[V+1]),H.x=F,H.y=Wt,P.x=P.x+Q[V+0],P.y=P.y+Q[V+1]}break;case"a":Q=d(J,[3,4],7);for(let V=0,ft=Q.length;V<ft;V+=7){if(Q[V+5]==0&&Q[V+6]==0)continue;let F=P.clone();P.x+=Q[V+5],P.y+=Q[V+6],H.x=P.x,H.y=P.y,a(D,Q[V],Q[V+1],Q[V+2],Q[V+3],Q[V+4],F,P)}break;case"Z":case"z":D.currentPath.autoClose=!0,D.currentPath.curves.length>0&&(P.copy(R),D.currentPath.currentPoint.copy(P),B=!0);break;default:console.warn(Y)}}return D}function r(A){if(!(!A.sheet||!A.sheet.cssRules||!A.sheet.cssRules.length))for(let D=0;D<A.sheet.cssRules.length;D++){let P=A.sheet.cssRules[D];if(P.type!==1)continue;let H=P.selectorText.split(/,/gm).filter(Boolean).map(B=>B.trim()),R={};for(let B=0;B<P.style.length;B++){let w=P.style[B];R[w]=P.style.getPropertyValue(w)}for(let B=0;B<H.length;B++)at.set(H[B],Object.assign(at.get(H[B])||{},R))}}function a(A,D,P,H,R,B,w,I){if(D==0||P==0){A.lineTo(I.x,I.y);return}H=H*Math.PI/180,D=Math.abs(D),P=Math.abs(P);let N=(w.x-I.x)/2,z=(w.y-I.y)/2,Y=Math.cos(H)*N+Math.sin(H)*z,nt=-Math.sin(H)*N+Math.cos(H)*z,J=D*D,Q=P*P,V=Y*Y,ft=nt*nt,F=V/J+ft/Q;if(F>1){let st=Math.sqrt(F);D=st*D,P=st*P,J=D*D,Q=P*P}let Wt=J*ft+Q*V,Vt=(J*Q-Wt)/Wt,ae=Math.sqrt(Math.max(0,Vt));R===B&&(ae=-ae);let St=ae*D*nt/P,ue=-ae*P*Y/D,Ht=Math.cos(H)*St-Math.sin(H)*ue+(w.x+I.x)/2,Jt=Math.sin(H)*St+Math.cos(H)*ue+(w.y+I.y)/2,L=o(1,0,(Y-St)/D,(nt-ue)/P),y=o((Y-St)/D,(nt-ue)/P,(-Y-St)/D,(-nt-ue)/P)%(Math.PI*2);A.currentPath.absellipse(Ht,Jt,D,P,L,L+y,B===0,H)}function o(A,D,P,H){let R=A*P+D*H,B=Math.sqrt(A*A+D*D)*Math.sqrt(P*P+H*H),w=Math.acos(Math.max(-1,Math.min(1,R/B)));return A*H-D*P<0&&(w=-w),w}function l(A){let D=S(A.getAttribute("x")||0),P=S(A.getAttribute("y")||0),H=S(A.getAttribute("width")),R=S(A.getAttribute("height")),B=Math.min(S(A.getAttribute("rx")||A.getAttribute("ry")||0),H/2),w=Math.min(S(A.getAttribute("ry")||A.getAttribute("rx")||0),R/2);if(H<=0||R<=0)return null;let I=1-.551915024494,N=new Tn;return N.moveTo(D+B,P),N.lineTo(D+H-B,P),(B!==0||w!==0)&&N.bezierCurveTo(D+H-B*I,P,D+H,P+w*I,D+H,P+w),N.lineTo(D+H,P+R-w),(B!==0||w!==0)&&N.bezierCurveTo(D+H,P+R-w*I,D+H-B*I,P+R,D+H-B,P+R),N.lineTo(D+B,P+R),(B!==0||w!==0)&&N.bezierCurveTo(D+B*I,P+R,D,P+R-w*I,D,P+R-w),N.lineTo(D,P+w),(B!==0||w!==0)&&N.bezierCurveTo(D,P+w*I,D+B*I,P,D+B,P),N}function c(A){function D(B,w,I){let N=S(w),z=S(I);R===0?H.moveTo(N,z):H.lineTo(N,z),R++}let P=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,H=new Tn,R=0;return A.getAttribute("points").replace(P,D),H.currentPath.autoClose=!0,H}function h(A){function D(B,w,I){let N=S(w),z=S(I);R===0?H.moveTo(N,z):H.lineTo(N,z),R++}let P=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,H=new Tn,R=0;return A.getAttribute("points").replace(P,D),H.currentPath.autoClose=!1,H}function f(A){let D=S(A.getAttribute("cx")||0),P=S(A.getAttribute("cy")||0),H=S(A.getAttribute("r")||0);if(H===0)return null;let R=new ri;R.absarc(D,P,H,0,Math.PI*2);let B=new Tn;return B.subPaths.push(R),B}function u(A){let D=S(A.getAttribute("cx")||0),P=S(A.getAttribute("cy")||0),H=S(A.getAttribute("rx")||0),R=S(A.getAttribute("ry")||0);if(H===0||R===0)return null;let B=new ri;B.absellipse(D,P,H,R,0,Math.PI*2);let w=new Tn;return w.subPaths.push(B),w}function p(A){let D=S(A.getAttribute("x1")||0),P=S(A.getAttribute("y1")||0),H=S(A.getAttribute("x2")||0),R=S(A.getAttribute("y2")||0),B=new Tn;return B.moveTo(D,P),B.lineTo(H,R),B.currentPath.autoClose=!1,B}function x(A){let D="http://www.w3.org/1999/xlink",P=A.querySelectorAll("linearGradient, radialGradient"),H=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],R=new Map;for(let w of P){let I=w.getAttribute("id");if(!I)continue;let N={type:w.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},z=w.getAttributeNS(D,"href")||w.getAttribute("href")||"";z.startsWith("#")&&(N.href=z.substring(1));for(let nt of H)w.hasAttribute(nt)&&(N.attrs[nt]=w.getAttribute(nt));let Y=w.querySelectorAll("stop");if(Y.length>0){N.stops=[];for(let nt of Y){let J=nt.getAttribute("stop-color");!J&&nt.style&&(J=nt.style["stop-color"]),J||(J="#000");let Q=nt.getAttribute("stop-opacity");(Q===null||Q==="")&&nt.style&&(Q=nt.style["stop-opacity"]),Q=Q===null||Q===""||Q===void 0?1:Math.max(0,Math.min(1,parseFloat(Q)));let V=nt.getAttribute("offset")||"0",ft=Math.max(0,Math.min(1,parseFloat(V)/(V.trim().endsWith("%")?100:1)));N.stops.push({offset:ft,color:J,opacity:Q})}}R.set(I,N)}function B(w,I){let N=R.get(w);if(!N||I.has(w))return N;if(I.add(w),N.href&&R.has(N.href)){let z=B(N.href,I);if(z){N.stops||(N.stops=z.stops);for(let Y in z.attrs)Y in N.attrs||(N.attrs[Y]=z.attrs[Y])}}return N}for(let w of R.keys())B(w,new Set);for(let[w,I]of R){let nt=function(J){return typeof J!="string"?0:J.endsWith("%")?parseFloat(J)/100:S(J)},N=I.attrs,z=N.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",Y={type:I.type,gradientUnits:z,spreadMethod:N.spreadMethod==="reflect"||N.spreadMethod==="repeat"?N.spreadMethod:"pad",gradientTransform:null,stops:(I.stops||[]).slice().sort((J,Q)=>J.offset-Q.offset)};if(N.gradientTransform&&(Y.gradientTransform=new Xt,g(N.gradientTransform,Y.gradientTransform)),I.type==="linearGradient")Y.x1=N.x1!==void 0?nt(N.x1):0,Y.y1=N.y1!==void 0?nt(N.y1):0,Y.x2=N.x2!==void 0?nt(N.x2):z==="objectBoundingBox"?1:0,Y.y2=N.y2!==void 0?nt(N.y2):0;else{let J=z==="objectBoundingBox"?.5:0,Q=z==="objectBoundingBox"?.5:0;Y.cx=N.cx!==void 0?nt(N.cx):J,Y.cy=N.cy!==void 0?nt(N.cy):J,Y.r=N.r!==void 0?nt(N.r):Q,Y.fx=N.fx!==void 0?nt(N.fx):Y.cx,Y.fy=N.fy!==void 0?nt(N.fy):Y.cy}j[w]=Y}}function _(A,D){D=Object.assign({},D);let P={};if(A.hasAttribute("class")){let w=A.getAttribute("class").split(/\s/).filter(Boolean).map(I=>I.trim());for(let I=0;I<w.length;I++)P=Object.assign(P,at.get("."+w[I]))}A.hasAttribute("id")&&(P=Object.assign(P,at.get("#"+A.getAttribute("id"))));function H(w,I,N){N===void 0&&(N=function(Y){return Y}),A.hasAttribute(w)&&(D[I]=N(A.getAttribute(w))),P[w]&&(D[I]=N(P[w])),A.style&&A.style[w]!==""&&(D[I]=N(A.style[w]))}function R(w){return Math.max(0,Math.min(1,S(w)))}function B(w){return Math.max(0,S(w))}return H("color","color"),H("fill","fill"),H("fill-opacity","fillOpacity",R),H("fill-rule","fillRule"),H("opacity","opacity",R),H("stroke","stroke"),H("stroke-opacity","strokeOpacity",R),H("stroke-width","strokeWidth",B),H("stroke-linejoin","strokeLineJoin"),H("stroke-linecap","strokeLineCap"),H("stroke-miterlimit","strokeMiterLimit",B),H("visibility","visibility"),H("display","display"),D}function m(A,D){return A-(D-A)}function d(A,D,P){if(typeof A!="string")throw new TypeError("Invalid input: "+typeof A);let H={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},R=0,B=1,w=2,I=3,N=R,z=!0,Y="",nt="",J=[];function Q(Wt,Vt,ae){let St=new SyntaxError('Unexpected character "'+Wt+'" at index '+Vt+".");throw St.partial=ae,St}function V(){Y!==""&&(nt===""?J.push(Number(Y)):J.push(Number(Y)*Math.pow(10,Number(nt)))),Y="",nt=""}let ft,F=A.length;for(let Wt=0;Wt<F;Wt++){if(ft=A[Wt],Array.isArray(D)&&D.includes(J.length%P)&&H.FLAGS.test(ft)){N=B,Y=ft,V();continue}if(N===R){if(H.WHITESPACE.test(ft))continue;if(H.DIGIT.test(ft)||H.SIGN.test(ft)){N=B,Y=ft;continue}if(H.POINT.test(ft)){N=w,Y=ft;continue}H.COMMA.test(ft)&&(z&&Q(ft,Wt,J),z=!0)}if(N===B){if(H.DIGIT.test(ft)){Y+=ft;continue}if(H.POINT.test(ft)){Y+=ft,N=w;continue}if(H.EXP.test(ft)){N=I;continue}H.SIGN.test(ft)&&Y.length===1&&H.SIGN.test(Y[0])&&Q(ft,Wt,J)}if(N===w){if(H.DIGIT.test(ft)){Y+=ft;continue}if(H.EXP.test(ft)){N=I;continue}H.POINT.test(ft)&&Y[Y.length-1]==="."&&Q(ft,Wt,J)}if(N===I){if(H.DIGIT.test(ft)){nt+=ft;continue}if(H.SIGN.test(ft)){if(nt===""){nt+=ft;continue}nt.length===1&&H.SIGN.test(nt)&&Q(ft,Wt,J)}}H.WHITESPACE.test(ft)?(V(),N=R,z=!1):H.COMMA.test(ft)?(V(),N=R,z=!0):H.SIGN.test(ft)?(V(),N=B,Y=ft):H.POINT.test(ft)?(V(),N=w,Y=ft):Q(ft,Wt,J)}return V(),J}let M=["mm","cm","in","pt","pc","px"],C={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function S(A){let D="px";if(typeof A=="string"||A instanceof String)for(let H=0,R=M.length;H<R;H++){let B=M[H];if(A.endsWith(B)){D=B,A=A.substring(0,A.length-B.length);break}}let P;return D==="px"&&e.defaultUnit!=="px"?P=C.in[e.defaultUnit]/e.defaultDPI:(P=C[D][e.defaultUnit],P<0&&(P=C[D].in*e.defaultDPI)),P*parseFloat(A)}function E(A){if(!(A.hasAttribute("transform")||A.nodeName==="use"&&(A.hasAttribute("x")||A.hasAttribute("y"))))return null;let D=T(A);return et.length>0&&D.premultiply(et[et.length-1]),wt.copy(D),et.push(D),D}function T(A){let D=new Xt;if(A.nodeName==="use"&&(A.hasAttribute("x")||A.hasAttribute("y"))){let P=S(A.getAttribute("x")||0),H=S(A.getAttribute("y")||0);D.makeTranslation(P,H)}return A.hasAttribute("transform")&&g(A.getAttribute("transform"),D),D}function g(A,D){let P=X,H=A.split(")");for(let R=H.length-1;R>=0;R--){let B=H[R].trim();if(B==="")continue;let w=B.indexOf("("),I=B.length;if(w>0&&w<I){let N=B.slice(R>0&&B[0]===","?1:0,w).trim(),z=d(B.slice(w+1));switch(P.identity(),N){case"translate":if(z.length>=1){let Y=z[0],nt=0;z.length>=2&&(nt=z[1]),P.makeTranslation(Y,nt)}break;case"rotate":if(z.length>=1){let Y=0,nt=0,J=0;Y=z[0]*Math.PI/180,z.length>=3&&(nt=z[1],J=z[2]),it.makeTranslation(-nt,-J),gt.makeRotation(Y),At.multiplyMatrices(gt,it),it.makeTranslation(nt,J),P.multiplyMatrices(it,At)}break;case"scale":if(z.length>=1){let Y=z[0],nt=Y;z.length>=2&&(nt=z[1]),P.makeScale(Y,nt)}break;case"skewX":z.length===1&&P.set(1,Math.tan(z[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":z.length===1&&P.set(1,0,0,Math.tan(z[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":z.length===6&&P.set(z[0],z[2],z[4],z[1],z[3],z[5],0,0,1);break}D.premultiply(P)}}return D}function b(A,D){function P(w){ut.set(w.x,w.y,1).applyMatrix3(D),w.set(ut.x,ut.y)}function H(w){let I=w.xRadius,N=w.yRadius,z=Math.cos(w.aRotation),Y=Math.sin(w.aRotation),nt=new Z(I*z,I*Y,0),J=new Z(-N*Y,N*z,0),Q=nt.applyMatrix3(D),V=J.applyMatrix3(D),ft=X.set(Q.x,V.x,0,Q.y,V.y,0,0,0,1),F=it.copy(ft).invert(),ae=gt.copy(F).transpose().multiply(F).elements,St=$(ae[0],ae[1],ae[4]),ue=Math.sqrt(St.rt1),Ht=Math.sqrt(St.rt2);if(w.xRadius=1/ue,w.yRadius=1/Ht,w.aRotation=Math.atan2(St.sn,St.cs),!((w.aEndAngle-w.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let L=it.set(ue,0,0,0,Ht,0,0,0,1),y=gt.set(St.cs,St.sn,0,-St.sn,St.cs,0,0,0,1),st=L.multiply(y).multiply(ft),Mt=xt=>{let{x:Lt,y:Ct}=new Z(Math.cos(xt),Math.sin(xt),0).applyMatrix3(st);return Math.atan2(Ct,Lt)};w.aStartAngle=Mt(w.aStartAngle),w.aEndAngle=Mt(w.aEndAngle),G(D)&&(w.aClockwise=!w.aClockwise)}}function R(w){let I=W(D),N=tt(D);w.xRadius*=I,w.yRadius*=N;let z=I>Number.EPSILON?Math.atan2(D.elements[1],D.elements[0]):Math.atan2(-D.elements[3],D.elements[4]);w.aRotation+=z,G(D)&&(w.aStartAngle*=-1,w.aEndAngle*=-1,w.aClockwise=!w.aClockwise)}let B=A.subPaths;for(let w=0,I=B.length;w<I;w++){let z=B[w].curves;for(let Y=0;Y<z.length;Y++){let nt=z[Y];nt.isLineCurve?(P(nt.v1),P(nt.v2)):nt.isCubicBezierCurve?(P(nt.v0),P(nt.v1),P(nt.v2),P(nt.v3)):nt.isQuadraticBezierCurve?(P(nt.v0),P(nt.v1),P(nt.v2)):nt.isEllipseCurve&&(Ot.set(nt.aX,nt.aY),P(Ot),nt.aX=Ot.x,nt.aY=Ot.y,U(D)?H(nt):R(nt))}}}function G(A){let D=A.elements;return D[0]*D[4]-D[1]*D[3]<0}function U(A){let D=A.elements,P=D[0]*D[3]+D[1]*D[4];if(P===0)return!1;let H=W(A),R=tt(A);return Math.abs(P/(H*R))>Number.EPSILON}function W(A){let D=A.elements;return Math.sqrt(D[0]*D[0]+D[1]*D[1])}function tt(A){let D=A.elements;return Math.sqrt(D[3]*D[3]+D[4]*D[4])}function O(A){let D=A.elements,P=D[0]*D[4]-D[1]*D[3];return Math.sqrt(Math.abs(P))}function $(A,D,P){let H,R,B,w,I,N=A+P,z=A-P,Y=Math.sqrt(z*z+4*D*D);return N>0?(H=.5*(N+Y),I=1/H,R=A*I*P-D*I*D):N<0?R=.5*(N-Y):(H=.5*Y,R=-.5*Y),z>0?B=z+Y:B=z-Y,Math.abs(B)>2*Math.abs(D)?(I=-2*D/B,w=1/Math.sqrt(1+I*I),B=I*w):Math.abs(D)===0?(B=1,w=0):(I=-.5*B/D,B=1/Math.sqrt(1+I*I),w=I*B),z>0&&(I=B,B=-w,w=I),{rt1:H,rt2:R,cs:B,sn:w}}let K=[],at=new Map,j=Object.create(null),et=[],X=new Xt,it=new Xt,gt=new Xt,At=new Xt,Ot=new _t,ut=new Z,wt=new Xt,rt=new DOMParser().parseFromString(t,"image/svg+xml");return x(rt),rt.querySelectorAll("style").forEach(r),n(rt.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:K,gradients:j,xml:rt.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=Ed.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=nx(o,t)}let a=new Ie({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:An,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(Ed.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Ie({color:new Kt().setStyle(e.stroke,$r),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:An,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let l=new He;return l.setAttribute("position",new xe(r,3)),l.setAttribute("normal",new xe(a,3)),l.setAttribute("uv",new xe(o,2)),l}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,l){let c=new _t,h=new _t,f=new _t,u=new _t,p=new _t,x=new _t,_=new _t,m=new _t,d=new _t,M=new _t,C=new _t,S=new _t,E=new _t,T=new _t,g=new _t,b=new _t,G=new _t;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=w(t),(t.length===1||t.length===2&&t[0].distanceTo(t[1])<s)&&(e.strokeLineCap==="round"||e.strokeLineCap==="square")&&(t=[t[0],new _t(t[0].x+s,t[0].y)]);let W=t.length;if(W<2)return 0;let tt=t[0].equals(t[W-1]),O,$=t[0],K,at=e.strokeWidth/2,j=1/(W-1),et=0,X,it,gt,At,Ot=!1,ut=0,wt=l*3,rt=l*2;yt(t[0],t[1],c).multiplyScalar(at),m.copy(t[0]).sub(c),d.copy(t[0]).add(c),M.copy(m),C.copy(d);for(let I=1;I<W;I++){O=t[I],I===W-1?tt?K=t[1]:K=void 0:K=t[I+1];let N=c;if(yt($,O,N),f.copy(N).multiplyScalar(at),S.copy(O).sub(f),E.copy(O).add(f),X=et+j,it=!1,K!==void 0){yt(O,K,h),f.copy(h).multiplyScalar(at),T.copy(O).sub(f),g.copy(O).add(f),gt=!0,f.subVectors(K,$),N.dot(f)<0&&(gt=!1),I===1&&(Ot=gt),f.subVectors(K,O),f.normalize();let z=Math.abs(N.dot(f));if(z>Number.EPSILON){let Y=at/z;f.multiplyScalar(-Y),u.subVectors(O,$),p.copy(u).setLength(Y).add(f),b.copy(p).negate();let nt=p.length(),J=u.length();u.divideScalar(J),x.subVectors(K,O);let Q=x.length();if(x.divideScalar(Q),-u.dot(b)<J&&x.dot(b)<Q&&(it=!0),G.copy(p).add(O),b.add(O),it){let V=gt?d:m,ft=(G.x-V.x)*(b.y-V.y)-(G.y-V.y)*(b.x-V.x);(gt&&ft<0||!gt&&ft>0)&&b.copy(V)}switch(At=!1,it?gt?(g.copy(b),E.copy(b)):(T.copy(b),S.copy(b)):P(),e.strokeLineJoin){case"bevel":H(gt,it,X);break;case"round":R(gt,it),gt?D(O,S,T,X,0):D(O,g,E,X,1);break;default:let V=at*e.strokeMiterLimit/nt;if(V<1)if(e.strokeLineJoin!=="miter-clip"){H(gt,it,X);break}else R(gt,it),gt?(x.subVectors(G,S).multiplyScalar(V).add(S),_.subVectors(G,T).multiplyScalar(V).add(T),A(S,X,0),A(x,X,0),A(O,X,.5),A(O,X,.5),A(x,X,0),A(_,X,0),A(O,X,.5),A(_,X,0),A(T,X,0)):(x.subVectors(G,E).multiplyScalar(V).add(E),_.subVectors(G,g).multiplyScalar(V).add(g),A(E,X,1),A(O,X,.5),A(x,X,1),A(O,X,.5),A(_,X,1),A(x,X,1),A(O,X,.5),A(g,X,1),A(_,X,1));else it?(gt?(A(d,et,1),A(m,et,0),A(G,X,0),A(d,et,1),A(G,X,0),A(b,X,1)):(A(d,et,1),A(m,et,0),A(G,X,1),A(m,et,0),A(b,X,0),A(G,X,1)),gt?T.copy(G):g.copy(G)):gt?(A(S,X,0),A(G,X,0),A(O,X,.5),A(O,X,.5),A(G,X,0),A(T,X,0)):(A(E,X,1),A(O,X,.5),A(G,X,1),A(O,X,.5),A(g,X,1),A(G,X,1)),At=!0;break}}else P()}else P();!tt&&I===W-1&&B(t[0],M,C,gt,!0,et),et=X,$=O,m.copy(T),d.copy(g)}if(!tt)B(O,S,E,gt,!1,X);else if(it&&r){let I=G,N=b;Ot!==gt&&(I=b,N=G),gt?(At||Ot)&&(N.toArray(r,0),N.toArray(r,9),At&&I.toArray(r,3)):(At||!Ot)&&(N.toArray(r,3),N.toArray(r,9),At&&I.toArray(r,0))}if(r){let I=[new _t,new _t,new _t],N=l*3;for(let z=N;z<wt;z+=9)I[0].set(r[z],r[z+1]),I[1].set(r[z+3],r[z+4]),I[2].set(r[z+6],r[z+7]),vn.area(I)<0&&(r[z+3]=I[0].x,r[z+4]=I[0].y)}return ut;function yt(I,N,z){return z.subVectors(N,I),z.set(-z.y,z.x).normalize()}function A(I,N,z){r&&(r[wt]=I.x,r[wt+1]=I.y,r[wt+2]=0,a&&(a[wt]=0,a[wt+1]=0,a[wt+2]=1),wt+=3,o&&(o[rt]=N,o[rt+1]=z,rt+=2)),ut+=3}function D(I,N,z,Y,nt){c.copy(N).sub(I).normalize(),h.copy(z).sub(I).normalize();let J=Math.PI,Q=c.dot(h);Math.abs(Q)<1&&(J=Math.abs(Math.acos(Q))),J/=n,f.copy(N);for(let V=0,ft=n-1;V<ft;V++)u.copy(f).rotateAround(I,J),A(f,Y,nt),A(u,Y,nt),A(I,Y,.5),f.copy(u);A(f,Y,nt),A(z,Y,nt),A(I,Y,.5)}function P(){A(d,et,1),A(m,et,0),A(S,X,0),A(d,et,1),A(S,X,0),A(E,X,1)}function H(I,N,z){N?I?(A(d,et,1),A(m,et,0),A(S,X,0),A(d,et,1),A(S,X,0),A(b,X,1),A(S,z,0),A(T,z,0),A(b,z,.5)):(A(d,et,1),A(m,et,0),A(E,X,1),A(m,et,0),A(b,X,0),A(E,X,1),A(E,z,1),A(b,z,0),A(g,z,1)):I?(A(S,z,0),A(T,z,0),A(O,z,.5)):(A(E,z,1),A(O,z,.5),A(g,z,1))}function R(I,N){N&&(I?(A(d,et,1),A(m,et,0),A(S,X,0),A(d,et,1),A(S,X,0),A(b,X,1),A(S,et,0),A(O,X,.5),A(b,X,1),A(O,X,.5),A(T,et,0),A(b,X,1)):(A(d,et,1),A(m,et,0),A(E,X,1),A(m,et,0),A(b,X,0),A(E,X,1),A(E,et,1),A(b,X,0),A(O,X,.5),A(O,X,.5),A(b,X,0),A(g,et,1)))}function B(I,N,z,Y,nt,J){switch(e.strokeLineCap){case"round":nt?D(I,z,N,J,.5):D(I,N,z,J,.5);break;case"square":if(nt)c.subVectors(N,I),h.set(c.y,-c.x),f.addVectors(c,h).add(I),u.subVectors(h,c).add(I),Y?(f.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(f.toArray(r,3),o[7]===1?u.toArray(r,9):f.toArray(r,9),u.toArray(r,0));else{c.subVectors(z,I),h.set(c.y,-c.x),f.addVectors(c,h).add(I),u.subVectors(h,c).add(I);let Q=r.length;Y?(f.toArray(r,Q-3),u.toArray(r,Q-6),u.toArray(r,Q-12)):(u.toArray(r,Q-6),f.toArray(r,Q-3),u.toArray(r,Q-12))}break;default:break}}function w(I){let N=!1;for(let Y=1,nt=I.length-1;Y<nt;Y++)if(I[Y].distanceTo(I[Y+1])<s){N=!0;break}if(!N)return I;let z=[];z.push(I[0]);for(let Y=1,nt=I.length-1;Y<nt;Y++)I[Y].distanceTo(I[Y+1])>=s&&z.push(I[Y]);return z.push(I[I.length-1]),z}}},Ad=/^\s*currentcolor\s*$/i,Ed=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function nx(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=ix(t,n),r===null))return null;function a(f,u,p){p.set(f,u,1),i.gradientTransform&&p.applyMatrix3(i.gradientTransform),s&&p.set(r.minX+p.x*r.width,r.minY+p.y*r.height,1),n&&p.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=e,o.height=1;let f=o.getContext("2d"),u=f.createLinearGradient(0,0,e,0);Ld(u,i.stops),f.fillStyle=u,f.fillRect(0,0,e,1);let p=new Z,x=new Z;a(i.x1,i.y1,p),a(i.x2,i.y2,x);let _=x.x-p.x,m=x.y-p.y,d=_*_+m*m||1e-20,M=_/d,C=m/d,S=-(M*p.x+C*p.y);l=new Xt().set(M,C,S,0,0,.5,0,0,1)}else{let{cx:f,cy:u,fx:p,fy:x,r:_}=i;if(_<=0)return null;o.width=e,o.height=e;let m=o.getContext("2d"),d=f-_,M=u-_,C=2*_,S=e/C;m.setTransform(S,0,0,S,-d*S,-M*S);let E=m.createRadialGradient(p,x,0,f,u,_);Ld(E,i.stops),m.fillStyle=E,m.fillRect(d,M,C,C);let T=n?n.clone():new Xt;if(s&&T.multiply(new Xt().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&T.multiply(i.gradientTransform),T.determinant()===0)return null;l=new Xt().set(1/C,0,-d/C,0,1/C,-M/C,0,0,1).multiply(T.invert())}let c=new Zi(o);c.colorSpace=$r,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?As:i.spreadMethod==="repeat"?Ts:Cn;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=$e),c}function ix(i,t){let e=t?t.clone().invert():null,n=new _t,s=new Os;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function Ld(i,t){let e=new Kt;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,$r);let r=/rgb\(([^)]+)\)/.exec(e.getStyle($r));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}ss();var Kr={contorno:"M140.75 186.36C139.82 186.31 137.80 186.21 136.25 186.13C132.27 185.95 130.34 185.78 128.19 185.44C127.16 185.28 125.78 185.11 125.13 185.06C124.48 185.01 123.30 184.87 122.51 184.75C118.93 184.18 115.60 183.60 114.67 183.38C114.11 183.24 113.10 183.05 112.42 182.94C111.23 182.75 103.49 180.85 101.19 180.18C100.20 179.89 97.38 178.95 92.75 177.35C91.96 177.08 90.44 176.47 89.38 176.00C88.31 175.53 87.02 174.98 86.50 174.76C83.49 173.52 75.59 168.96 73.09 167.02C72.32 166.42 71.29 165.65 70.81 165.31C67.57 163.00 62.57 157.97 59.58 154.01C56.46 149.87 53.00 144.25 51.76 141.29C51.56 140.82 51.25 140.10 51.06 139.69C50.50 138.45 49.16 134.84 48.31 132.25C47.20 128.90 47.17 128.87 44.60 128.26C36.83 126.41 31.56 122.16 25.11 112.55C24.12 111.06 22.00 108.21 20.80 106.75C16.25 101.18 16.56 100.23 24.10 96.63C33.84 91.98 40.03 90.45 45.68 91.30C47.61 91.59 47.85 91.40 48.80 88.81C52.59 78.49 60.56 69.36 72.00 62.25C76.40 59.52 76.66 59.30 76.81 58.09C76.85 57.73 76.97 57.02 77.06 56.50C77.16 55.98 77.27 55.17 77.32 54.69C77.77 49.87 80.55 43.91 85.26 37.68C88.66 33.19 89.92 33.07 93.91 36.81C97.27 39.96 98.67 41.17 102.69 44.39C105.83 46.91 107.75 49.41 109.20 52.90C110.07 55.00 110.32 55.18 113.01 55.68C115.33 56.11 119.22 57.06 120.50 57.52C125.81 59.41 128.07 60.45 131.12 62.44C136.26 65.80 139.95 69.69 142.08 74.01C143.15 76.18 143.79 76.69 144.82 76.23C145.56 75.89 145.63 75.34 145.18 73.50C141.08 56.72 157.48 42.78 173.26 49.62C180.60 52.81 185.21 59.94 185.48 68.54C185.58 71.61 185.59 71.63 187.31 71.62C188.52 71.62 190.55 71.99 191.88 72.44C194.50 73.33 194.96 72.82 196.43 67.35C198.72 58.82 200.78 56.99 204.84 59.89C206.29 60.92 206.51 60.95 207.82 60.30C211.35 58.56 213.86 60.20 215.13 65.05C216.42 69.97 216.96 74.06 216.76 77.41C216.33 84.49 216.31 84.33 218.19 86.00C223.28 90.52 227.50 95.91 229.82 100.82C230.89 103.10 231.08 103.15 234.03 101.88C237.29 100.48 238.51 100.28 240.49 100.82C242.55 101.37 242.98 101.94 243.12 104.25C243.22 106.01 243.32 106.19 244.61 106.94C251.65 111.00 250.64 115.90 241.60 121.64C238.89 123.36 238.88 123.39 238.87 126.77C238.87 133.35 237.85 138.78 235.37 145.33C234.79 146.87 232.36 151.68 231.64 152.74C229.56 155.78 228.79 156.81 227.34 158.55C221.81 165.20 217.41 168.76 207.06 174.97C202.62 177.63 196.16 180.11 188.75 182.00C188.03 182.18 187.07 182.45 186.62 182.60C185.89 182.84 180.99 183.86 179.62 184.06C179.32 184.10 178.22 184.30 177.19 184.51C176.16 184.71 174.41 184.99 173.31 185.13C172.21 185.27 170.86 185.47 170.31 185.57C168.81 185.84 167.01 185.99 163.69 186.13C162.04 186.19 159.87 186.30 158.88 186.37C156.76 186.52 143.23 186.51 140.75 186.36Z",partes:{ojoI:[69.66666666666666,91.16666666666667,14.555555555555555,17.22222222222222],ojoD:[98.44444444444444,60.833333333333336,13.444444444444445,11.777777777777779],boca:[97.88888888888889,102.94444444444444,22,13.11111111111111]}};var jr=1/100,rx=134,ax=186,Zn=i=>(i-rx)*jr,Jn=i=>(ax-i)*jr,Rd=2.35,Cd={x:Zn(166),y:Jn(79)},ta={x:Zn(164.9),y:Jn(68),r:.2085},ox={orejaI:{p:[50,112],q:[18,100],r:34},orejaD:{p:[96,60],q:[89,34],r:26},pataA:{p:[205,82],q:[207,58],r:26},pataB:{p:[226,116],q:[244,108],r:26}},pl=Object.fromEntries(Object.entries(ox).map(([i,t])=>{let e=Zn(t.p[0]),n=Jn(t.p[1]),s=Zn(t.q[0])-e,r=Jn(t.q[1])-n;return[i,{x:e,y:n,dx:s,dy:r,L:s*s+r*r,r:t.r*jr}]})),ml=class{constructor(){this.g=new Ee,this.mallas=[];let t=l=>78.2-(l-141.5)/46.5*4.6-2.4,e=[];for(let l of new fl().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${Kr.contorno}"/></svg>`).paths[0].subPaths[0].getPoints(4)){let c=l.x>141.5&&l.x<187&&l.y<t(l.x)?new _t(l.x,t(l.x)):l;(!e.length||e.at(-1).distanceTo(c)>1.1)&&e.push(c)}this.prof=.42;let n=new bn(new In(e.map(l=>new _t(Zn(l.x),Jn(l.y)))),{depth:this.prof,bevelEnabled:!0,bevelThickness:.07,bevelSize:.03,bevelOffset:-.034,bevelSegments:2,curveSegments:1});n.translate(0,0,-this.prof-.07),this.matC=qe(te.borde,{roughness:.5});let s=new se(n,this.matC);s.castShadow=!0,this.sumar(s),this.mats=[];let r=(l,[c,h,f,u],p,x,_,m)=>{let d=new dn(f*jr,u*jr,x,_);d.translate(Zn(c+f/2),Jn(h+u/2),p);let M=new Ie({map:mn["chancho-"+l],transparent:!0,depthWrite:!1}),C=new se(d,M);return C.renderOrder=m,this.mats.push(M),this.sumar(C)};this.piel=r("cuerpo",[13,7.5,242,191],.012,38,30,2),this.ojoI=r("ojoI",Kr.partes.ojoI,.016,4,4,3),this.ojoD=r("ojoD",Kr.partes.ojoD,.016,4,4,3),this.boca=r("boca",Kr.partes.boca,.016,6,4,3);let a=9,o=this.piel.base;for(let l=0;l<o.length;l+=3){let c=Math.hypot(o[l]-Cd.x,o[l+1]-Cd.y);c<a&&(a=c,this.iR=l)}this.r={aplasta:new Me(0,2.5,.24),infla:new Me(0,1.9,.26),panza:new Me(0,3.2,.3),orejas:new Me(0,3,.22),patas:new Me(0,3.6,.2),ojo:new Me(1,4,.7),boca:new Me(1,3,.5),onda:new Me(0,1,.9),inclina:new Me(0,1.6,.5),tinte:new Me(0,.9,1)},this.t=0,this.pat=0,this.dormido=0}sumar(t){return t.base=t.geometry.attributes.position.array.slice(),t.frustumCulled=!1,this.mallas.push(t),this.g.add(t),t}susto(t=1){let e=this.r;e.aplasta.empujar(2.4*t),e.orejas.empujar(11*t),e.patas.empujar(12*t)}trago(t=1){this.r.panza.empujar(-1.6*t),this.r.infla.empujar(1.1*t),this.r.orejas.empujar(3*t),this.r.patas.empujar(3*t)}cosquillas(){this.r.onda.empujar(.55),this.r.boca.empujar(3),this.susto(.7)}paso(t){this.t+=t;let e=this.t,n=this.r;for(let U in n)n[U].paso(t);let s=1-this.dormido,r=Math.sin(e*(this.dormido?1.7:3.1))*(this.dormido?.028:.013),a=Math.min(1,Math.abs((e+1)%4.3-.09)/.09),o=1-he(n.aplasta.v+r,-.5,.5),l=1/Math.sqrt(o)*(1+.15*(1-o)),c=rs(e%2.7-.3,4,7)*.35*s+n.orejas.v,h=rs(e%3.7-1.6,4,7)*.4*s-n.orejas.v,f=Math.sin(e*3.1)*.07*s+n.patas.v+Math.sin(e*34)*.32*this.pat,u=-Math.sin(e*3.1)*.06*s-n.patas.v*.8-Math.sin(e*34)*.32*this.pat,p=[[pl.orejaI,c],[pl.orejaD,h],[pl.pataA,f],[pl.pataB,u]].filter(U=>Math.abs(U[1])>.003),x=n.ojo.v*(.35+.65*a),_=Math.max(-.2,n.infla.v),m=n.panza.v,d=n.onda.v,M=n.inclina.v,C=this.prof,S=new Map([[this.ojoI,[Zn(77),Jn(99),x,1,.95]],[this.ojoD,[Zn(104.5),Jn(66),x,1,.95]],[this.boca,[Zn(109),Jn(110),n.boca.v,1+(n.boca.v-1)*.4,.35]]]),E=Zn(150),T=Jn(125),g=Zn(168),b=Jn(76),G=e*24;for(let U of this.mallas){let W=U.base,tt=U.geometry.attributes.position.array,O=S.get(U),$=O&&Math.cos(O[4]),K=O&&Math.sin(O[4]);for(let at=0;at<W.length;at+=3){let j=W[at],et=W[at+1],X=W[at+2];if(O){let it=j-O[0],gt=et-O[1],At=(it*$+gt*K)*O[3],Ot=(-it*K+gt*$)*O[2];j=O[0]+At*$-Ot*K,et=O[1]+At*K+Ot*$}for(let[it,gt]of p){let At=j-it.x,Ot=et-it.y,ut=he(((At*it.dx+Ot*it.dy)/it.L+.05)/.9);if(!ut)continue;let wt=Math.hypot(At-it.dx*.5,Ot-it.dy*.5)/it.r;if(wt>1.35)continue;let rt=ut*he(1.35-wt);rt=rt*rt*(3-2*rt);let yt=Math.cos(gt*rt),A=Math.sin(gt*rt);j=it.x+At*yt-Ot*A,et=it.y+At*A+Ot*yt}if(_>.001||_<-.001){let it=j-E,gt=et-T,At=it*it+gt*gt*1.32,Ot=_*Math.exp(-At*.55);j+=it*Ot,et+=gt*Ot*1.15+_*.12*Math.exp(-it*it),_>0&&(X+=(X>-C/2?1:-1)*_*.18*Math.exp(-At*1.4))}if(m>.001||m<-.001){let it=j-g,gt=et-b;et+=m*Math.exp(-(it*it)*9-gt*gt*5)}d>.002&&(et+=d*.4*Math.sin(j*4.2-G)*he(et/1.2+.2),j+=d*.2*Math.cos(et*4-G)),tt[at]=j*l+M*et,tt[at+1]=et*o,tt[at+2]=X}U.geometry.attributes.position.needsUpdate=!0}if(Math.abs(n.tinte.v-(this.tv??-1))>.004){this.tv=n.tinte.v;let U=new Kt("#ffffff").lerp(new Kt("#b9a6cf"),he(this.tv));for(let W of this.mats)W.color.copy(U);this.matC.color.set(te.borde).multiply(U)}}ranura(t=new Z){let e=this.piel.geometry.attributes.position.array;return this.g.updateMatrixWorld(),this.g.localToWorld(t.set(e[this.iR],e[this.iR+1],.05))}};Si();ss();var Un=Math.PI;function Pd(){let i=new Ee,t=qe(te.oro3,{roughness:.34,metalness:.2}),e=new se(new Is(1,1,.24,64,1),t);e.rotation.x=Un/2,e.castShadow=!0,i.add(e);let n=new Ps(new Hn(.02,.05,.2),qe("#8f6f12"),48),s=new ye;for(let r=0;r<48;r++){let a=r/48*Un*2;s.makeRotationZ(a).setPosition(Math.cos(a),Math.sin(a),0),n.setMatrixAt(r,s)}i.add(n),i.canto=e,i.simbolos=[],i.mats=[t,n.material];for(let r of[0,1]){let a=new Ee;a.rotation.y=r*Un,i.add(a),[[.985,te.oro3,.122],[.809,te.oro2,.126],[.619,te.oro,.13]].forEach(([f,u,p])=>{let x=new se(new Ji(f,56),new Ie({color:u}));x.position.z=p,a.add(x),i.mats.push(x.material)});let o=new Ee,l=["U$","$"][r],c=[.62,1.05][r],h=qe("#8a6500");[...l].forEach((f,u)=>{let p=new se(Jr(f),h);p.scale.setScalar(c),p.position.set(l.length>1?[-.42,.04][u]:-.31,-.36*c,.19),o.add(p)}),a.add(o),i.simbolos.push(o)}return i}var gl=class{constructor(t){this.n=t;let e=qe(te.oro3,{roughness:.4}),n=new Ie({color:te.oro}),s=new Is(1,1,.26,22,1);s.rotateX(Un/2),this.m=new Ps(s,[e,n,n],t),this.m.castShadow=!0,this.m.frustumCulled=!1,this.p=Array.from({length:t},()=>({t:99,dur:0})),this.i=0,this.M=new ye,this.q=new Pn,this.e=new Gn,this.v=new Z,this.s=new Z,this.vivas=1,this.limpiar()}limpiar(){this.M.makeScale(0,0,0);for(let t=0;t<this.n;t++)this.p[t].t=99,this.m.setMatrixAt(t,this.M);this.m.instanceMatrix.needsUpdate=!0}una(t){let e=this.p[this.i=(this.i+1)%this.n];return Object.assign(e,{t:0,dur:2.6,tam:.22,z:.6,vz:0,g:15,ex:ki(Math.random()*99,-9,9),ey:ki(Math.random()*99,-9,9),a:Math.random()*6,meta:null,fin:null},t),e}explotar(t,e,{n=40,fuerza:s=1,tam:r=.24,abre:a=.36}={}){for(let o=0;o<n;o++){let l=Un/2+(Math.random()-.5)*Un*2*a,c=(5+Math.random()*9)*s;this.una({x:t,y:e,vx:Math.cos(l)*c*.9,vy:Math.sin(l)*c,vz:Math.random()*7-1.5,tam:r*(.6+Math.random()*.7)})}}tirar(t,e,n,s){this.una({x:t,y:e,z:3.4,meta:n,dur:.72,fin:s,tam:.3,x0:t,y0:e,ex:11,ey:3})}paso(t){let e=0;for(let n=0;n<this.n;n++){let s=this.p[n];if(s.t>s.dur){s.muerta||(s.muerta=!0,this.M.makeScale(0,0,0),this.m.setMatrixAt(n,this.M),e++);continue}s.muerta=!1,e++,s.t+=t;let r,a,o,l=s.tam*Math.min(1,s.t/.1);if(s.meta){let c=he(s.t/s.dur),h=s.meta();r=s.x0+(h.x-s.x0)*c,a=s.y0+(h.y-s.y0)*c+4*1.5*c*(1-c)*(1+Math.max(0,h.y-s.y0)*.12),o=3.4+(h.z-3.4)*c,l*=1-.3*c*c,c>=1&&(s.t=99,s.fin?.())}else s.vy-=s.g*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,r=s.x,a=s.y,o=s.z;this.q.setFromEuler(this.e.set(s.a+s.ex*s.t,s.a*2+s.ey*s.t,0)),this.M.compose(this.v.set(r,a,o),this.q,this.s.setScalar(l)),this.m.setMatrixAt(n,this.M)}this.m.visible=e>0,e&&(this.m.instanceMatrix.needsUpdate=!0)}},bi={w:4.62,h:9.98,r:.62,ancho:4.98,alto:10.3},xl=class{constructor(){let t=this.g=new Ee,e=.13,{w:n,h:s,r}=bi,a=qe("#2A1A20",{roughness:.3,metalness:.35}),o=new se(new bn(Qi(n+2*e-.12,s+2*e-.12,r+e-.06),{depth:.3,bevelEnabled:!0,bevelThickness:.09,bevelSize:.06,bevelSegments:4,curveSegments:14}),a);o.position.z=-.4,o.castShadow=!0,t.add(o);for(let[p,x]of[[2.1,1.3],[.6,.8]]){let _=new se(new Hn(.06,x,.12),a);_.position.set(n/2+e+.02,p,-.24),t.add(_)}this.u={A:{value:mn.h0},B:{value:mn.h0},k:{value:1},toque:{value:new we},brillo:{value:new _t},tam:{value:new _t(n,s)},r:{value:r}};let l=new fn({uniforms:this.u,transparent:!0,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      varying vec2 v; uniform sampler2D A,B; uniform float k,r; uniform vec4 toque; uniform vec2 tam,brillo;
      vec3 lee(sampler2D s, vec2 p){ return texture2D(s, clamp(p,.001,.999)).rgb; }
      void main(){
        vec2 q=abs((v-.5)*tam)-tam*.5+r; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r, aa=fwidth(d), al=1.-smoothstep(-aa,aa,d); if(al<.004) discard;
        vec3 c=mix(lee(A,v+vec2(.1*k,0.)), lee(B,v-vec2(.1*(1.-k),0.)), smoothstep(.1,.65,k));
        float l=length((v-toque.xy)*tam), R=toque.z; c=mix(c,vec3(.045,.018,.024),(1.-smoothstep(R-.03,R+.03,l))*toque.w*.28); c=mix(c,vec3(1.),(1.-smoothstep(.02,.055,abs(l-R)))*toque.w*.85);
        float b=v.x+v.y*.6-brillo.x; c+=(.08*smoothstep(.24,0.,abs(b))+.035*smoothstep(.07,0.,abs(b+.36)))*mix(.16,1.,dot(c,vec3(.3,.6,.1)));
        gl_FragColor=vec4(c,al);
        #include <colorspace_fragment>
      }`}),c=new se(new dn(n,s),l);c.position.z=.012,t.add(c);let h=new se(new Ji(.095,24),new Ie({color:"#120b0e"}));h.position.set(0,s/2-.27,.02),t.add(h);let f=new se(new Pi(Qi(1.9,1.9,.45),10),new Ie({color:te.crema}));f.position.set(0,1.2,-.505),f.rotation.y=Un,t.add(f);let u=new se(new dn(1.5,1.5*191/242),new Ie({map:mn.logo,transparent:!0}));u.position.set(0,1.2,-.51),u.rotation.y=Un,t.add(u),this.actual="h0",this.tq=9,this.aplasta=new Me(0,3,.3)}ver(t){t!==this.actual&&(this.u.A.value=mn[this.actual],this.u.B.value=mn[t],this.u.k.value=0,this.actual=t)}tocar(t,e){this.tq=0,this.u.toque.value.set(t/1080,1-e/2400,0,0),this.aplasta.empujar(.5)}paso(t){let e=this.u;e.k.value=Math.min(1,e.k.value+t/.36),this.tq+=t;let n=this.tq,s=e.toque.value;s.z=.2+.55*(1-(1-he(n/.5))**3),s.w=he(n/.05)*(1-he((n-.12)/.4)),this.aplasta.paso(t)}punto(t,e,n=.03,s=new Z){return this.g.localToWorld(s.set((t/1080-.5)*bi.w,(.5-e/2400)*bi.h,n))}};function rh(i,t,e,n){let s=new _i({map:i,roughness:.95,side:2}),r={uT:{value:Math.random()*9},uA:{value:.07}};s.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=`uniform float uT,uA;
`+l.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position; transformed.z += uA*(sin(position.x*1.5+position.y*.8+uT*2.)+ .22*position.y*position.y);")};let a=new se(new dn(t,e,10,10),s);a.castShadow=!0;let o=new Ee;return o.add(a),o.u=r,o.w=t,o.h=e,o.cuerpo=a,o}function Id(){let i=new Ee,t={12:"martes",13:"mi\xE9rcoles",14:"jueves",15:"viernes"},e=r=>qr(500,520,(a,o,l)=>{a.fillStyle=te.papel,a.fillRect(0,0,o,l),a.fillStyle=te.vino,a.fillRect(0,0,o,118),a.fillStyle="#fff",a.textAlign="center",a.font="900 62px Nunito",a.fillText("ENERO",o/2,82),a.fillStyle=te.tinta,a.font="900 330px Nunito",a.fillText(r,o/2,425),a.font="800 40px Nunito",a.fillStyle=te.vino,a.fillText(t[r],o/2,492)},1.6);i.hojas=[12,13,14,15].map((r,a)=>{let o=rh(e(r),5,5.2);return o.u.uA.value=.012,o.z0=.3-a*.075,o.position.z=o.z0,i.add(o),o});let n=new se(new bn(Qi(5.3,5.5,.45),{depth:.55,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),qe(te.vino));n.position.z=-.75,n.castShadow=!0,i.add(n);let s=qe(te.tinta,{roughness:.35});for(let r of[-1.4,1.4]){let a=new se(new Er(.3,.08,10,28),s);a.position.set(r,2.68,.1),a.rotation.y=Un/2,a.castShadow=!0,i.add(a)}return i}var Nd=(i,t,e)=>Bi(qr(880,250,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r),n.fillStyle=te.crema,n.beginPath(),n.roundRect(30,45,120,120,30),n.fill(),n.drawImage(mn.logo.image,38,62,104,82),n.fillStyle="#6e5257",n.font="700 27px Nunito",n.fillText("Oinky Mini \xB7 ahora",180,62),n.fillStyle=te.tinta,n.font="900 46px Nunito",n.fillText(i,180,116),n.font="700 33px Nunito",n.fillStyle="#5c3d43",n.fillText(t,180,166),n.fillText(e,180,210)},1.6),8.8,2.5,{r:.6,fondo:.26,canto:"#ecdcd9"}),Dd=()=>{let i=te.borde,t=(e,n,s)=>Bi(qr(760,230,(r,a,o)=>{r.fillStyle="#fff",r.fillRect(0,0,a,o),r.strokeStyle=te.tinta,r.lineWidth=9,r.beginPath(),r.roundRect(8,8,a-16,o-16,44),r.stroke(),r.fillStyle="#6e5257",r.font="800 40px Nunito",r.fillText(e,48,82),r.fillStyle=te.tinta,r.font="900 72px Nunito",r.fillText(n,48,170),r.fillStyle=r.strokeStyle=i,s(r)},1.5),7.2,2.18,{r:.5,fondo:.4,canto:te.tinta});return[t("Tu mail","nombre@\u2026",e=>{e.font="900 120px Nunito",e.fillText("@",600,150)}),t("Tu contrase\xF1a","\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",e=>{e.beginPath(),e.roundRect(618,104,88,72,14),e.fill(),e.lineWidth=14,e.beginPath(),e.arc(662,102,28,Un,0),e.stroke()}),t("Conexi\xF3n","Internet",e=>{e.lineWidth=15,e.lineCap="round";for(let n of[32,64,96])e.beginPath(),e.arc(630,172,n,Un*1.25,Un*1.75),e.stroke();e.beginPath(),e.arc(630,172,12,0,7),e.fill()})]};function Ud(){let i=new Ee,t=new In;t.moveTo(-3.05,0),t.lineTo(-2.9,-.22),t.lineTo(2.9,-.22),t.lineTo(3.05,0),t.lineTo(.25,2.05),t.quadraticCurveTo(0,2.2,-.25,2.05),t.closePath();let e=new se(new bn(t,{depth:1.5,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:3}),qe(te.borde));e.position.z=-.95,e.castShadow=!0,i.add(e),i.vent=new Ie({color:"#4a2f3a"});let n=new se(new Ji(.42,36),i.vent);n.position.set(0,.85,.67),i.add(n);let s=new Ie({color:te.vino});for(let[l,c]of[[.07,.84],[.84,.07]]){let h=new se(new dn(l,c),s);h.position.set(0,.85,.675),i.add(h)}let r=i.chim=new Ee,a=new se(new Hn(.62,1.5,.62),qe(te.vino)),o=new se(new Hn(.82,.24,.82),qe(te.rosaF));return a.castShadow=!0,o.position.y=.8,r.add(a,o),r.position.set(1.55,1.35,-.3),i.add(r),i}function Fd(){let i=new Ee,t=qe("#4c3a63",{roughness:.9}),e=qe("#382a4c",{roughness:.9}),n=new se(new Us(20,72,36),t),s=new se(new Us(16,60,30),e);return n.scale.z=.12,n.position.y=-20,s.scale.z=.06,s.position.set(-9,-15.2,-1.2),n.receiveShadow=!0,i.add(n,s),i}function Od(){let i=new Ee,t=new Ie({color:"#C5B481"});for(let[e,n,s,r]of[[164.59,12.69,33.44,2.12],[155.68,26,41.5,2.5],[173.16,27.19,41.19,2.38]]){let a=new se(new Pi(Qi(r/100,(s-n+r)/100,1),6),t);a.position.set((e-134)/100,(186-(n+s)/2)/100,0),i.add(a)}return i}Si();ss();var _l=class{constructor(t,e){this.olas=e.map(l=>({...l,c:Dn(l.color),k:new zi(l.dur??.95,.8)}));let n=e.length;this.u={base:{value:Dn(t)},c:{value:this.olas.map(l=>l.c)},o:{value:this.olas.map(()=>new Z)},t:{value:0},tam:{value:new _t(1,1)},luna:{value:new Z},noche:{value:0},linterna:{value:new _t}},this.m=new se(new dn(2,2),new fn({depthTest:!1,depthWrite:!1,uniforms:this.u,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`
      #define N ${n}
      varying vec2 v; uniform vec3 base, c[N], o[N], luna; uniform vec2 tam, linterna; uniform float t, noche;
      float az(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 p=(v-.5)*tam; vec3 q=base; float px=tam.y*.0014;
        for(int i=0;i<N;i++){ float r=o[i].z; if(r<=0.) continue; vec2 d=p-o[i].xy; float l=length(d), a=atan(d.y,d.x), abre=smoothstep(0.,3.,r);
          float ond=(sin(a*5.+t*2.1+float(i))*.22+sin(a*9.-t*1.6)*.12+sin(a*2.+t)*.2)*abre;
          float b=l+ond; q=mix(q,mix(q,c[i],.45)+.05,1.-smoothstep(r-px,r+px,b-.75*abre)); q=mix(q,c[i],1.-smoothstep(r-px,r+px,b)); }
        q+=vec3(.56,.42,.52)*luna.z*(.3*exp(-length(p-luna.xy)*.7)+.05*exp(-length(p-luna.xy)*.22));
        q+=vec3(.38,.28,.52)*noche*.26*exp(-pow(length(p-linterna)*.42,2.));
        q*=1.-.07*smoothstep(.35,1.05,length((v-.5)*vec2(1.5,1.3)));
        gl_FragColor=vec4(q+(az(gl_FragCoord.xy)-.5)/255.,1.);
        #include <colorspace_fragment>
      }`})),this.m.renderOrder=-10,this.m.frustumCulled=!1,this.sombra=new se(new dn(90,60),new Lr({color:"#5a2b33",opacity:.24})),this.sombra.position.z=-2.6,this.sombra.receiveShadow=!0,this.sombra.renderOrder=-5;let s=170,r=new Float32Array(s*3),a=new Float32Array(s);for(let l=0;l<s;l++)r[l*3]=Zr(l+9)-.5,r[l*3+1]=Zr(l+300)-.38,r[l*3+2]=-2.2,a[l]=Zr(l+700);let o=new He;o.setAttribute("position",new gn(r,3)),o.setAttribute("az",new gn(a,1)),this.ue={t:this.u.t,tam:this.u.tam,a:this.u.noche,dpr:{value:1},mira:{value:new _t}},this.estrellas=new gr(o,new fn({transparent:!0,depthWrite:!1,uniforms:this.ue,vertexShader:"attribute float az; uniform vec2 tam,mira; uniform float t,a,dpr; varying float b,o; void main(){ o=az; b=a*(.45+.55*sin(t*(1.2+az*3.)+az*40.)); vec3 p=vec3(position.xy*tam*1.35-mira*(.15+az*.5),position.z); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); gl_PointSize=(2.+az*az*7.)*dpr*a; }",fragmentShader:"varying float b,o; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=pow(q.x,.6)+pow(q.y,.6); float k=o>.72?1.-smoothstep(.45,.62,d):1.-smoothstep(.3,.5,length(q)); if(k<.02) discard; gl_FragColor=vec4(mix(vec3(1.),vec3(1.,.82,.36),step(.85,o)),k*b); }"})),this.estrellas.frustumCulled=!1}paso(t,e,n,s){this.u.t.value=s,this.u.tam.value.set(e,n);let r=Math.hypot(e,n)+2;this.olas.forEach((a,o)=>{let l=a.k.paso(t,a.on());if(l<=0||l<.02&&!a.fijo){let c=a.de();a.x=c.x,a.y=c.y}this.u.o.value[o].set(a.x??0,a.y??0,l<=0?0:l>=1?99:Yr(l)*r)}),this.estrellas.visible=this.u.noche.value>.01}};var on,Ws,as=!1;function Qd(){if(as=!as,as&&!on){on=new AudioContext,Ws=on.createDynamicsCompressor();let i=on.createGain();i.gain.value=.5,i.connect(Ws),Ws.connect(on.destination),Ws=i}return as&&(on.resume(),ln(0),setTimeout(()=>ln(2),90),setTimeout(()=>ln(4),180)),as}var wi=(i,t,e,n,s,r=0,a)=>{if(!as)return;let o=on.currentTime+r,l=on.createOscillator(),c=on.createGain();l.type=i,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(e,o+n*(a??1)),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(s,o+.006),c.gain.exponentialRampToValueAtTime(8e-4,o+n),l.connect(c).connect(Ws),l.start(o),l.stop(o+n+.02)},ea=(i,t,e,n)=>{if(!as)return;let s=on.currentTime,r=on.sampleRate*i|0,a=on.createBuffer(1,r,on.sampleRate),o=a.getChannelData(0);for(let f=0;f<r;f++)o[f]=Math.random()*2-1;let l=on.createBufferSource(),c=on.createBiquadFilter(),h=on.createGain();l.buffer=a,c.type="bandpass",c.Q.value=.9,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(n,s+i),h.gain.setValueAtTime(t,s),h.gain.exponentialRampToValueAtTime(8e-4,s+i),l.connect(c).connect(h).connect(Ws),l.start(s)},ah=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5,1568,1760],ln=i=>{let t=ah[(i%10+10)%10];wi("triangle",t,t,.5,.22),wi("sine",t*2.76,t*2.76,.22,.09)},oh=i=>{wi("sine",190+i*14,480+i*18,.11,.2)},os=()=>{wi("sine",170,42,.32,.6),ea(.12,.25,900,200)},na=()=>{wi("sine",260,36,.6,.8),ea(.45,.5,2600,240);for(let i=0;i<7;i++)wi("triangle",ah[i*3%10],ah[i*3%10],.4,.09,.05+i*.05)},lh=()=>{wi("sawtooth",150,320,.09,.12),wi("sawtooth",210,110,.16,.14,.1),ea(.2,.07,500,900)},Bd=()=>wi("square",900,620,.04,.06),ch=()=>ea(.5,.14,300,1800),yl=()=>ea(.22,.2,1800,4200);var je=Math.PI,lx=[["coope",3.8,3.5,1,"#FDE68A",[.06,.385,.12,.44],[.13,.6,.12,.27]],["ma",6.2,2.04,0,"#a9d8c0",[.135,.555,-.07,.42],[.7,.575,-.05,.3]],["enero",3.3,3.7,1,"",[.935,.42,-.14,.52],[.89,.7,-.12,.28]],["planilla",6.4,3.3,0,"#8fcfb0",[.84,.62,.07,.5],[.27,.815,.06,.25]],["audio",6,1.5,0,"#e3cfd1",[.79,.115,.05,.42],[.66,.083,.05,.2]],["marzo",3.8,3.5,1,"#FBC4C7",[.05,.15,-.12,.42],[.655,.485,-.12,.19]],["ticket",3.3,4.3,1,"",[.965,.7,.16,.4],[.09,.735,.16,.24]],["creo",4.2,2.04,0,"#a9d8c0",[.705,.605,-.08,.38],[.79,.835,-.08,.26]],["clave",3.8,3.5,1,"#BFE8D2",[.245,.665,.1,.36],[.385,.5,.1,.19]],["primo",3.8,3.5,1,"#FDD74B",[.735,.735,.15,.36],[.905,.475,.18,.2]],["pesos",3.8,3.5,1,"#FBC4C7",[.955,.16,.1,.4],[.115,.48,.1,.2]]];function kd(i){let t=i.escena,e=R=>(R.visible=!1,t.add(R),R),n=new ml;t.add(n.g);let s=new xl;t.add(s.g);let r=e(Pd()),a=new gl(96);t.add(a.m);let o=lx.map(([R,B,w,I,N,z,Y],nt)=>{let J=mn["pap-"+R];return{g:e(I?rh(J,B,w):Bi(J,B,w,{r:R==="audio"?.7:R==="planilla"?.12:.38,fondo:.1,canto:N})),w:B,h:w,hor:z,ver:Y,i:nt,n:R,pose:new Yn({y:9,z:14,s:.5},1.15,.55),tragado:!1}}),l=[0,1,2].map(R=>({g:e(Bi(mn["fila"+R],9.9,1.64,{r:.42,fondo:.55,canto:"#e7b9bd"})),pose:new Yn({s:.1},1.25,.6),i:R,est:-1,py:[1390,1561,1732][R]})),c={g:e(Bi(mn.total,9.92,3.46,{r:.6,fondo:.4,canto:"#e9a9af"})),pose:new Yn({s:.1},1.5,.52),est:-1},h={g:e(Id()),pose:new Yn({y:13},1.35,.5),arranca:[0,1,2].map(()=>new zi(1.05,.7))},f=[["Vence en 3 d\xEDas","Plazo fijo en Cooperativa,","el 15 de enero de 2027."],["Vence hoy","Plazo fijo en Cooperativa. Cuando","lo cobres o lo renueves, anotalo."]].map(R=>({g:e(Nd(...R)),pose:new Yn({x:20},1.5,.6)})),u=Dd().map((R,B)=>({g:e(R),k:new zi(1.15,.8),d:[1,-1,1][B]})),p=e(Ud()),x=e(Fd()),_=e(Od()),m=[0,1,2].map(R=>{let B=new Ee,w=new se(Jr("z"),new Ie({color:"#ffffff",transparent:!0}));return w.position.set(-.24,-.25,0),B.add(w),B.mat=w.material,e(B)}),d={ch:new Yn({y:-9,z:.8,s:2},1.5,.62),cel:new Yn({s:.03},1.05,.66),mon:new Yn({x:12,y:3,s:.6},1.1,.8),piso:new Me(-9,.9,.7),techo:new Me(1,1.45,.5),cam:{x:new Me(0,1,1),y:new Me(0,1,1),ty:new Me(0,4.5,.18),rz:new Me(0,3.6,.2)},noche:new Me(0,.8,1),tira:new zi(1.15,1.15),intro:new Me(0,1.7,.42)},M=(R=1)=>{d.cam.ty.empujar(-3.2*R),d.cam.rz.empujar((Math.random()<.5?-1:1)*.16*R)},C=new Z,S=new Z,E={t:0,intro:0},T=new Z,g={pesos:!1,forzado:null,monedas:0,dia:0,listo:!1,arrastre:null},b=(R,B=0)=>()=>i.i>i.idx[R]||i.i===i.idx[R]&&i.p>=B,G=(R,B,w=0,I=0)=>{let N=i.ancla(R,B);return{x:N.x+w,y:N.y+I}},U={color:te.cielo,on:b("cuando"),de:()=>({x:d.mon.v("x"),y:d.mon.v("y")})},W=new _l(te.crema,[{color:te.rosaF,on:b("oinky"),de:()=>({x:T.x,y:T.y}),dur:.85},{color:te.crema,on:b("cuanto"),de:()=>{let R=s.punto(540,2270,0,S);return{x:R.x,y:R.y}}},{color:te.menta2,on:b("donde"),de:()=>G("donde","fila1")},U,{color:te.oro2,on:b("cuando",.5),de:()=>G("cuando","cal"),dur:.8},{color:te.rosaF,on:b("moneda"),de:()=>G("moneda","cel")},{color:te.menta2,on:()=>i.i>i.idx.moneda||i.i===i.idx.moneda&&d.tira.k>.3,de:()=>G("moneda","cel"),dur:.8},{color:te.oro,on:b("pide"),de:()=>G("moneda","mon")},{color:te.claro,on:b("dudas"),de:()=>G("pide","chancho")},{color:te.noche,on:b("noche"),de:()=>G("noche","mon"),dur:1.1},{color:te.crema,on:b("final"),de:()=>G("noche","mon"),dur:1.1}]);t.add(W.m,W.sombra,W.estrellas);let tt=Dn(te.cielo),O=Dn("#2f2645"),$=(R,B={})=>{let w=i.ancla(R,"chancho");return{x:w.x,y:w.abajo,s:w.w/Rd,z:.8,rx:0,ry:0,rz:0,...B}},K=(R,B={})=>{let w=i.ancla(R,"cel");return{x:w.x,y:w.y,s:Math.min(w.w/bi.ancho,w.h/bi.alto),z:0,rx:0,ry:0,rz:0,...B}},at=(R,B={})=>{let w=i.ancla(R,"mon");return{x:w.x,y:w.y,s:w.w/2,z:.6,rx:0,ry:0,rz:0,...B}},j=(R,B,w,I,N,z)=>{if(R.est!==B&&(B===0&&R.est===-1&&!R.g.visible&&R.pose.ya(w()),B===0&&R.est===1&&!R.g.visible&&R.pose.ya(N()),Math.abs(R.est-B)===2&&(R.g.visible=!1),R.est=B,B===0&&(R.g.visible=!0)),!!R.g.visible&&(R.pose.ir(B===0?I():B<0?w():N(),B===0?1.25:1.7,B===0?.6:.95).paso(z).aplicar(R.g),B!==0)){let Y=B<0?w():N();Math.hypot(R.pose.v("x")-Y.x,R.pose.v("y")-Y.y)<.12&&Math.abs(R.pose.v("s")-Y.s)<.05&&(R.g.visible=!1)}},et=(R,B,w,I)=>()=>{s.g.updateMatrixWorld();let N=s.punto(R,B,.05,C),z=s.g.rotation;return{x:N.x,y:N.y,z:N.z,s:s.g.scale.x*bi.w*(w/1080)/I,rx:z.x,ry:z.y,rz:z.z}},X=(R,B,w)=>{let I=B*B,N=I*2.8*w,z=1-I,Y=R.x-T.x,nt=R.y-T.y;R.x=T.x+(Y*Math.cos(N)-nt*Math.sin(N))*z,R.y=T.y+(Y*Math.sin(N)+nt*Math.cos(N))*z+Math.sin(B*je)*.9,R.z=Le(R.z,.9,I)+Math.sin(B*je)*2.2,R.rz+=N*1.5,R.rx+=I*2,R.s*=Le(1,.05,B**2.6)},it={ch:n,cel:s,mon:r,P:d,fondo:W,estado:g,tiempo:E,conf:a,temblar:M},gt=()=>{let R=i.p;switch(i.id){case"inicio":return"h0";case"oinky":return R>.9?"a0":"h0";case"cuanto":return R>.58?"h1":R>.46?"a5":R>.34?"a4k":R>.28?"a3":R>.22?"a2":R>.16?"a1":"a0";case"donde":return"h1";case"cuando":return R>.84?"h3":R>.76?"c0":"v0";case"moneda":return d.tira.k>.5?"p1":"h3";default:return"n0"}},At=[["oinky",.88,540,2270],["cuanto",.15,680,1722],["cuanto",.21,396,1880],["cuanto",.27,396,2192],["cuanto",.33,396,2192],["cuanto",.44,200,1248],["cuanto",.56,980,136],["cuando",.745,300,1228],["cuando",.825,980,136]],Ot=[new Ie({color:te.tinta}),qe(te.vino)],ut=Dn(te.tinta),wt=Dn("#ffffff"),rt=Dn("#5a2b33"),yt=Dn("#0d0716");it.vestir=R=>{it.pals=R;let B=(J,Q=0)=>R.filter(V=>V.cap===J)[Q],w=B("inicio"),I=R.find(J=>J.modo==="cifra"),[N,z,Y]=R.filter(J=>J.cap==="pide"&&J.modo==="estampa");w.letras.forEach(J=>{J.k.ya(1),J.orden=.16+.5*ki(J.i+40,0,1)}),o.forEach((J,Q)=>{J.orden=Q*5%o.length/o.length*.42}),w.cond=()=>i.id==="inicio",w.extra=(J,Q)=>{let V=E.intro-.12-J.i*.035,ft=he(d.intro.v,0,1.3);Q.fondo=Math.max(.02,ft),Q.z-=(1-he(ft))*.05,Q.y+=Math.abs(rs(V,1.5,4.2))*w.tam*.55,Q.rz+=rs(V,2,5)*(J.i%2?.16:-.16),Q.rx+=rs(V,2.2,5)*.5;let F=an(g.succion,J.orden,J.orden+.34);F>0&&X(Q,F,1),(F>=1||i.id!=="inicio")&&(Q.oculta=!0),A(J,F,J.i)},I.letras.forEach((J,Q)=>{J.p0=[.16,.34,.22,.28,.34][Q],J.tecla=[[680,1722],[396,2192],[396,1880],[396,2192],[396,2192]][Q]}),I.cond=()=>!1,I.extra=(J,Q)=>{let V=J.k.v,ft=1-V,F=J.meta?s.punto(...J.tecla,.1,C):i.id==="cuanto"&&i.p>.5?s.punto(300+J.i*70,615,.1,C):s.punto(...J.tecla,.1,C),Wt=Math.sin(he(V)*je);Q.x=Le(F.x,J.x+J.px.v,V),Q.y=Le(F.y,J.y+J.py.v,V)+Wt*.9,Q.z=Le(F.z,.5,V)+Wt*3,Q.s=I.tam*he(Le(.05,1,V),.02,1.3),Q.ry+=ft*3.2,Q.rz+=ft*-.8,ke("cifra"+J.i,V>.93&&J.meta===1,()=>{os(),M(.35)})},it.cifra=I,[N,z,Y].forEach((J,Q)=>{J.cond=()=>i.id==="pide"&&u[Q].k.k>.45&&i.p<J.hasta}),B("moneda",0).cond=()=>i.id==="moneda"&&i.p>.04&&i.p<.95&&d.tira.k<.36,B("moneda",1).cond=()=>i.id==="moneda"&&i.p<.95&&d.tira.k>=.36;let nt=B("cuando",0);nt.letras.forEach(J=>{J.m.material=Ot}),nt.el.closest(".cuadro").dataset.cambia=""};let A=(R,B,w)=>{let I=B>=.98;I&&!R.tragado&&i.id==="inicio"&&(n.trago(.55),oh(w%12)),R.tragado=I};it.cuadro=R=>{let{id:B,p:w,i:I,W:N,H:z,vert:Y,raton:nt}=i,J=E.t+=R,Q=d.cam;g.listo&&(E.intro+=R),d.intro.o=g.listo?1:0,d.intro.paso(R);let V=g.succion=i.i>0?1:an(w,.1,.9),ft=n.r,F={...$(B),y:-z,z:.8},Wt={x:d.cel.c.x.o,y:-z*1.35,z:-1,rx:-.9,ry:0,rz:.25},Vt={x:N/2+2,y:z*.3,z:.5,s:d.mon.c.s.o},ae=[1.5,.62],St=[1.05,.66],ue=[1.05,.8],Ht=0,Jt=1,L=1,y=0,st=0,Mt=0,xt=-z*1.4,Lt=I>i.idx.noche?0:1.5,Ct=0,pt=null,mt=!1;n.pat=0;let Tt=Math.sin(J*1.4)*.06,Qt=nt.x/N*.5;if(B==="inicio"){let ht=an(V,.86,1),qt=ul(an(V,0,.9));F=$("inicio",{rz:0}),F.y+=qt*z*(Y?.13:.1)+Tt*.6,F.s*=1+qt*.06,F.x+=Math.sin(J*88)*.06*ht,F.rz=Math.sin(J*71)*.025*ht+Math.sin(J*.9)*.02,ht>0&&(ae=[9,.8]),Ht=.6*ul(an(V,.2,1)),Jt=Le(1,.4,ht),L=1-.4*an(V,.02,.1),ft.onda.o=.12*an(V,.1,.4),ft.aplasta.o=wd(ht)*.16;let Yt={x:T.x,y:T.y-.3,z:.2,s:.03,ry:-4*je,rx:-1.5,rz:1};d.cel.v("s")>.06?(Wt=Yt,St=[1.7,1]):(d.cel.ya(Yt),Wt={}),g.listo||d.ch.ya(F),Vt={x:N/2+2,y:z*.2,s:.6}}else ft.onda.o=0,ft.aplasta.o=0;ke("estalla",I>=1,()=>{B!=="oinky"||!g.listo||(n.susto(2.2),M(1.7),a.explotar(T.x,T.y,{n:56,fuerza:1.12,tam:Y?.19:.27}),d.cel.c.y.empujar(16),na())}),T=n.ranura(T);for(let ht of o){let qt=Y?ht.ver:ht.hor,Yt=g.listo&&E.intro>.55+ht.i*.09,de=an(V,ht.orden,ht.orden+.34),Fe=B==="inicio";ke("pap"+ht.i,Yt&&Fe,()=>{i.p<.05&&yl()});let Oe=(qt[0]-.5)*N,me=(.5-qt[1])*i.Hv+i.dy;if(!Yt){ht.pose.ya({x:Oe*1.7,y:me+6,z:15,s:qt[3],rx:1.3,ry:-1.4,rz:qt[2]+2}),ht.g.visible=!1;continue}let Se=g.arrastre===ht,Te=Oe-nt.x,Be=me-nt.y,Je=Math.hypot(Te,Be),Ve=nt.activo&&!Se?Math.max(0,1-Je/2.1)**2:0;if(Se?ht.pose.ir({x:nt.x,y:nt.y,z:2.6,rz:he(-nt.vx*.035,-.8,.8),rx:he(nt.vy*.03,-.7,.7),ry:he(nt.vx*.03,-.7,.7),s:qt[3]*1.12},4,.7):ht.pose.ir({x:Oe+Math.sin(J*.7+ht.i*2)*.07+Te/(Je+.3)*Ve*.8,y:me+Math.cos(J*.8+ht.i)*.09+Be/(Je+.3)*Ve*.8,z:.7+ht.i%4*.3+Ve,rz:qt[2]+Math.sin(J*.9+ht.i*3)*.04,rx:Math.sin(J*.6+ht.i)*.12-Be*Ve*.3,ry:Math.cos(J*.5+ht.i)*.14+Te*Ve*.3,s:qt[3]},1.15,.55),ht.pose.paso(R),ht.g.u){ht.g.u.uT.value=J+ht.i*3;let _e=Math.hypot(ht.pose.c.x.d,ht.pose.c.y.d);ht.g.u.uA.value=.06+Math.min(.22,_e*.02)+de*.25}if(Fe&&de<1){let _e={x:ht.pose.v("x"),y:ht.pose.v("y"),z:ht.pose.v("z"),rx:ht.pose.v("rx"),ry:ht.pose.v("ry"),rz:ht.pose.v("rz"),s:ht.pose.v("s")};de>0&&X(_e,de,1),ht.g.position.set(_e.x,_e.y,_e.z),ht.g.rotation.set(_e.rx,_e.ry,_e.rz),ht.g.scale.setScalar(Math.max(.01,_e.s)),ht.g.visible=!0}else ht.g.visible=!1;A(ht,de,ht.i)}if(B==="oinky"&&(Wt=K("oinky",{ry:Le(-.5,.32,w)+Qt,rx:-.05-nt.y/z*.25,rz:.05-w*.06,z:.4}),Wt.y+=Tt,St=[.95,.58],F=$("oinky",{z:1.7}),Vt=at("oinky",{ry:J*1.5+i.y*.6,rx:.2}),Vt.y+=Tt*3),B==="cuanto"){let ht=an(w,.58,.72);Wt=K("cuanto",{ry:Le(-.3,.12,an(w,0,.6))+Qt*.7,rx:-.08,rz:.02}),Wt.z=.2-ht*.6,F=$("cuanto",{z:1.4}),Vt=at("cuanto",{ry:J*1.2+i.y}),Vt.y+=Tt*2,ke("guardo",w>.6,()=>{n.susto(1),ln(4),ln(7);let qt=i.ancla("cuanto","total");i.andando&&a.explotar(qt.x,qt.y,{n:20,fuerza:.7,tam:.18})})}it.cifra?.letras.forEach(ht=>{ht.meta=B==="cuanto"&&w>ht.p0&&w<.585+ht.i*.008?1:0}),j(c,B==="cuanto"&&w>.66&&w<.94?0:i.i>i.idx.cuanto||B==="cuanto"&&w>=.94?1:-1,et(540,577,992,9.92),()=>{let ht=i.ancla("cuanto","total");return{x:ht.x,y:ht.y+Tt*1.5,z:1.6,s:ht.w/9.92,rx:-.06-nt.y/z*.5,ry:-.14+nt.x/N*.7,rz:-.045}},()=>({x:c.pose.c.x.o,y:z*.95,z:2,s:c.pose.c.s.o,rx:.9,ry:.4,rz:.3}),R);let k=l.map(ht=>i.ancla("donde","fila"+ht.i));if(B==="donde"){Wt={x:i.ancla("cuanto","cel").x,y:w<.1?i.ancla("cuanto","cel").y:-z*1.4,z:-1.2,rx:w<.1?-.08:-1.1,ry:-.2,rz:w<.1?0:.35,s:d.cel.c.s.o},F=$("donde",{z:Y?1.4:.75});let ht=Y?.33:.46,qt=k.map(Ve=>({x:Ve.x+Ve.w*.03,y:Ve.y+Ve.w*.083+ht})),Yt={x:T.x,y:T.y+ht*.8},de=[{x:k[0].x-k[0].w*.25,y:z/2+1.2},qt[0],qt[1],qt[2],Yt,{x:N/2+1.6,y:z*.3}],Fe=de.length-1,Oe=an(w,.17,.93)*Fe,me=Math.min(Fe-1,Math.floor(Oe)),Se=Oe-me,Te=de[me],Be=de[me+1],Je=me===0?0:me===Fe-1?2.6:1.5;Vt={x:Le(Te.x,Be.x,Se),y:me===0?Le(Te.y,Be.y,Se*Se):Le(Te.y,Be.y,Se)+Je*4*Se*(1-Se),z:1.15,s:ht,rz:-Oe*3.4,ry:Math.sin(Oe*2.1)*.7,rx:0},ue=[5.5,1],de.slice(1,-1).forEach((Ve,_e)=>ke("rebote"+_e,Oe>_e+1,()=>{i.andando&&(ln([7,5,3,1][_e]),_e<de.length-3?D(l[_e],1):(n.trago(1.4),n.susto(.8)),M(.14))},()=>{_e<de.length-3&&i.andando&&(D(l[_e],.6),ln([7,5,3,1][_e]))}))}l.forEach((ht,qt)=>{let Yt=k[qt],de=B==="noche",Fe=de||B==="donde"&&w>.05+qt*.018&&w<.95-(2-qt)*.012?0:i.i>i.idx.donde||B==="donde"&&w>=.9?1:-1;if(de)return P(ht,qt);ht.enNoche&&(ht.enNoche=!1,ht.g.visible=!1,ht.est=Fe),j(ht,Fe,et(540,ht.py,990,9.9),()=>({x:Yt.x,y:Yt.y,z:.5,s:Yt.w/9.9,rx:.16,ry:-.05+nt.x/N*.25,rz:[-.03,.025,-.02][qt]}),()=>({x:Yt.x,y:-z*.9,z:1,s:Yt.w/9.9,rx:.4,ry:0,rz:qt%2?.8:-.8}),R)});let dt=B==="cuando",vt=an(w,.05,.5)*6*je+.32*je,Et=dt?vt>5.5*je?3:vt>3.5*je?2:vt>1.5*je?1:0:i.i>i.idx.cuando?3:0,Rt=g.oscuro=Le(g.oscuro??0,dt&&w<.505?ul(he(-Math.sin(vt)*1.7+.25)):0,1-Math.exp(-R*9));H(Rt),dt&&(w<.62?(Vt={x:Math.cos(vt)*N*(Y?.44:.43),y:-z*.12+Math.sin(vt)*z*(Y?.21:.52),z:-1.7,s:Y?.62:1.15,ry:Math.sin(J)*.4,rx:0,rz:0},ue=[3.5,1]):Vt={x:d.mon.c.x.o,y:z*.9,z:-1,s:.8},F=$("cuando"),w>.62&&(Wt=K("cuando",{ry:Le(.35,-.22,an(w,.62,.95))+Qt*.7,rx:-.05,z:.3})),ke("hoy",w>.505,()=>{i.andando&&(n.susto(1.8),d.ch.c.y.empujar(9),M(.8),os())}),ke("listo",w>.845,()=>{if(!i.andando)return;let ht=i.ancla("cuando","cel");a.explotar(ht.x,ht.y-1,{n:48,fuerza:1.1,tam:Y?.2:.26}),n.susto(1.8),d.ch.c.y.empujar(8),na()}),ke("dia",Et%2===1,()=>i.andando&&yl(),()=>i.andando&&yl()));{let ht=i.ancla("cuando","cal"),qt=Math.min(ht.w/5.5,ht.h/5.9),Yt=dt&&w>.015&&w<.625,de=i.i<i.idx.cuando||dt&&w<=.015;h.pose.ir(Yt?{x:ht.x,y:ht.y,z:.2,s:qt,rz:-.035+Math.sin(J*1.1)*.012,ry:-.18+nt.x/N*.5+Math.sin(J*.8)*.05,rx:-.03-nt.y/z*.3}:{x:ht.x,y:de?z*1.15:z*1.2,s:qt,rz:de?.3:-.5,ry:de?.6:-1.4},Yt?1.35:1,Yt?.5:.9).paso(R).aplicar(h.g),h.g.visible=h.pose.v("y")<z*.98,h.arranca.forEach((me,Se)=>{let Te=me.k,Be=me.paso(R,Et>Se),Je=h.g.hojas[Se],Ve=Se%2?-1:1,_e=Be*1.05;Te===0&&Be>0&&h.pose.c.rz.empujar(Ve*1.4),Je.visible=Be<1;let Fn=bd(he(Be/.4));Je.position.set(Ve*(2.5*_e*_e*6),2.6*(1-Math.cos(Fn*.7))-1.2*_e-6*_e*_e+Fn*1.1,Je.z0+Fn*1.6+5*_e),Je.rotation.set(-Fn*.9-_e*1.5,Ve*_e*2.6,Ve*_e*2.4),Je.u.uT.value=J*3,Je.u.uA.value=.012+Fn*.16});let Fe=i.ancla("cuando","aviso"),Oe=Fe.w/8.8;f.forEach((me,Se)=>{let Te=dt&&(Se?w>.515&&w<.625:w>.09&&w<.27),Be=i.i>i.idx.cuando||dt&&w>(Se?.6:.2);me.pose.ir(Te?{x:Fe.x,y:Fe.y+Tt,z:2,s:Oe,rz:.02,ry:nt.x/N*.4-.05,rx:0}:{x:Be?N*.5+Fe.w:Fe.x,y:Be?Fe.y+1:-z*.5-2,z:2,s:Oe,rz:Be?-.5:.35,rx:Be?0:.9},Te?1.6:1.3,Te?.55:.95).paso(R).aplicar(me.g),me.g.visible=me.pose.v("y")>-z*.5-1.5&&me.pose.v("x")<N*.5+Fe.w*.7,ke("aviso"+Se,Te,()=>{i.andando&&(ln(6),setTimeout(()=>ln(8),110))})})}if(B==="moneda"){ke("mitad",w>.46,()=>{g.forzado=null},()=>{g.forzado=null});let ht=g.pesos=g.forzado??w>.46;Wt=K("moneda",{ry:.24+Qt,rx:-.04,rz:-.03}),Wt.y+=Tt*.6,F=$("moneda",{z:1.7});let qt=at("moneda"),Yt=Yr(d.tira.k);Vt={...qt,y:qt.y+Tt*2,z:1,ry:Yt*5*je+Math.sin(J*1.3)*.35-.2},Vt.y+=Math.sin(d.tira.k*je)*z*.3,ue=[3,.8],mt=!0,ke("tira",ht,()=>{i.andando&&(n.susto(1.7),ch())},()=>{i.andando&&(n.susto(1.7),ch())}),pt=d.tira,n.pat=d.tira.k>.1&&d.tira.k<.85?1:0}{let ht=d.tira.k;d.tira.paso(R,B==="moneda"?g.pesos:i.i>i.idx.moneda);let qt=d.tira.k;(qt===0||qt===1)&&qt!==ht&&B==="moneda"&&(n.susto(1.4),n.trago(1),M(.5),s.aplasta.empujar(1.4),os())}B==="pide"&&(F=$("pide"),F.y+=Tt*.6,w>.82&&(F.rz=Math.sin(J*5)*.05));{let ht=i.ancla("pide","campo"),qt=ht.w/7.2;u.forEach((Yt,de)=>{let Fe=[.24,.44,.63][de],Oe=Yt.k.paso(R,B==="pide"&&w>Fe||i.i>i.idx.pide),me=Yt.d,Se=he(Oe/.45),Te=he((Oe-.45)/.55);if(Yt.g.visible=Oe>0&&Oe<1&&B==="pide",B!=="pide"){i.i!==i.idx.pide&&(Yt.k.k=i.i>i.idx.pide?1:0);return}Yt.g.position.set(Le(-me*(N/2+ht.w),ht.x-me*.2,Se*.35+Se*Se*.65)+me*Te*N*.42,Le(ht.y+z*.24,ht.y,Se*Se)+z*(.85*Te-.5*Te*Te),1.7+19*Te*Te),Yt.g.rotation.set(5*Te,me*(Le(.8,.1,Se)+3*Te),me*(Le(.7,.1,Se)-6*Te)),Yt.g.scale.setScalar(qt),ke("salta"+de,Oe>.3,()=>{d.ch.c.y.empujar(z*.95),d.ch.c.rz.empujar(-me*3)}),ke("pega"+de,Oe>.45,()=>{n.susto(2),M(1.1),os(),lh(),a.explotar(ht.x,ht.y-.4,{n:9,fuerza:.6,tam:.13})})}),ke("casi",B==="pide"&&w>.82,()=>{n.cosquillas(),i.andando&&(ln(3),ln(7))})}if(B==="dudas"&&(F=$("dudas",{rz:.03+Math.sin(J*.8)*.015}),Vt=at("dudas",{ry:J*.9}),Vt.y+=Tt*3),B==="noche"){let ht=i.ancla("noche","piso");Mt=1,st=1,y=1,xt=ht.arriba,Wt=K("noche",{ry:Math.sin(J*.6)*.05+Qt*.5,z:-.1}),Wt.y-=(d.techo.v<.4,0),F=$("noche",{z:1.5}),Vt=at("noche",{ry:Math.sin(J*.7)*.35,z:-1}),Vt.y+=Tt,Ct=1,Lt=w>.34&&w<.985?0:1.5}ke("techo",d.techo.v<.03&&B==="noche",()=>{i.andando&&(s.aplasta.empujar(1.6),M(1),os(),n.r.aplasta.empujar(1))});let Nt=B==="final",$t=!1;if(Nt){F=$("final",{z:.6}),F.y+=Tt*.3,ae=[1.2,.68];let ht=d.ch.v("s"),qt=w>.22;n.g.updateMatrixWorld();let Yt=n.g.localToWorld(C.set(ta.x,ta.y,0));Y&&(Yt.y+=0);let de=qt&&Math.abs(d.mon.v("y")-Yt.y)<.4;Vt=qt?{x:Yt.x,y:Yt.y,z:Yt.z-.24*ht,s:ta.r*ht,ry:6*je,rx:0,rz:0}:{x:Yt.x,y:Math.min(z*.36,Yt.y+z*.2),z:.3,s:ta.r*ht*1.6,ry:2*je*w*4,rx:0,rz:0},ue=qt?de?[9,1]:[1.7,.95]:[1.2,.85],ke("cayo",de,()=>{i.andando&&(n.trago(2),n.susto(1.8),M(1),a.explotar(Yt.x,Yt.y,{n:26,fuerza:.8,tam:.18}),na())}),$t=de}else ke("cayo",!1);d.ch.ir(F,...ae).paso(R).aplicar(n.g),n.dormido=y,ft.infla.o=Ht,ft.ojo.o=Jt,ft.boca.o=L,ft.tinte.o=st,ft.inclina.o=he(-d.ch.c.x.d*.02,-.25,.25);let bt=d.ch.c.y.d;if(n.g.scale.y*=1+he(bt*.012,-.12,.16),n.g.visible=n.g.position.y>-z*.5-2.4*d.ch.v("s"),n.g.visible)n.paso(R);else for(let ht in ft)ft[ht].paso(R);d.cel.ir(Wt,...St).paso(R).aplicar(s.g),s.ver(gt()),s.paso(R);let ie=s.aplasta.v;if(s.g.scale.y*=1-ie*.5,s.g.scale.x*=1+ie*.25,s.g.position.y-=Math.max(0,ie)*1.2,pt){let ht=d.tira.k,qt=Yr(ht);s.g.position.y+=Math.sin(ht*je)*z*.26,s.g.position.z+=Math.sin(ht*je)*2.6,s.g.rotation.x-=4*je*qt,s.g.rotation.z+=Math.sin(ht*je)*.2}s.g.visible=d.cel.v("s")>.05&&s.g.position.y>-z*1.15,s.u.brillo.value.set(s.g.rotation.y*1.9+.9+nt.x/N*.5,0);for(let[ht,qt,Yt,de]of At)ke("toque"+ht+qt,i.i>i.idx[ht]||B===ht&&w>qt,()=>{B===ht&&i.andando&&(s.tocar(Yt,de),Bd())});d.mon.ir(Vt,...ue).paso(R).aplicar(r),r.visible=Math.abs(d.mon.v("x"))<N/2+1.5&&Math.abs(d.mon.v("y"))<z/2+1.6,r.canto.castShadow=!(B==="noche"||dt&&w<.64),Nt&&(r.scale.z*=.5);for(let ht of r.simbolos)ht.visible=mt;d.noche.ir(Mt).paso(R);let Bt=he(d.noche.v);W.u.noche.value=Math.max(Bt,Rt*.75),W.u.luna.value.set(d.mon.v("x"),d.mon.v("y"),Math.max(Ct*Bt,Rt*0)*.9),W.u.linterna.value.set(nt.x,nt.y),W.ue.mira.value.set(nt.x*.12,nt.y*.12+i.y%40*0),i.luces(Math.max(Bt,Rt*.6)),W.sombra.material.opacity=Le(.24,.5,Bt),W.sombra.material.color.copy(rt).lerp(yt,Math.max(Bt,Rt)),d.piso.ir(xt).paso(R),x.position.set(0,d.piso.v,-.9),x.visible=d.piso.v>-z*.9,d.techo.ir(Lt,Lt?.9:1.5,Lt?1:.6).paso(R);let Dt=s.g.scale;p.visible=s.g.visible&&d.techo.v<1.4&&I>=i.idx.noche,p.position.set(s.g.position.x,s.g.position.y+(bi.h/2+.3)*Dt.y+Math.max(-.025,d.techo.v)*z,s.g.position.z);let re=d.cel.v("s")*bi.ancho/5.1;p.scale.set(re*(1+ie*.4),re*(1-ie*.7),re),p.rotation.set(0,s.g.rotation.y,d.techo.v*-.3),p.vent.color.set("#4a2f3a").lerp(Dn(te.oro2),B==="noche"?an(w,.44,.5):0);let Ne=B==="noche"?an(w,.06,.15):0;m.forEach((ht,qt)=>{let Yt=(J*.42+qt/3)%1,de=d.ch.v("s");ht.visible=Ne>0,ht.position.set(n.g.position.x-.35*de+Math.sin(Yt*7)*.12*de+Yt*.3*de,n.g.position.y+(1.45+Yt*1.15)*de,2.2),ht.scale.setScalar(de*(.12+Yt*.26)),ht.rotation.z=Math.sin(Yt*6)*.3,ht.mat.opacity=Ne*he(Yt*6)*he((1-Yt)*3)}),_.visible=$t,$t?(_.position.set(n.g.position.x,n.g.position.y,n.g.position.z-.35*d.ch.v("s")),_.scale.setScalar(d.ch.v("s")),(it.kr??=[0,1,2].map(()=>new Me(0,2,.4))).forEach((qt,Yt)=>{qt.o=1,qt.paso(R),_.children[Yt].scale.y=Math.max(.01,qt.v)})):it.kr?.forEach(ht=>ht.ya(0)),a.paso(R),W.paso(R,N,z,J);for(let ht of it.pals){let qt=ht.cond?ht.cond():i.caps[I]===ht.S&&w>=ht.desde&&w<=ht.hasta;ht.prender(qt,ht.S.i<I||ht.S.i===I&&w>(ht.desde+ht.hasta)/2?1:-1)&&qt&&ht.modo==="estampa"&&i.andando&&(M(.7),B!=="pide"&&os()),ht.paso(R,nt.activo?nt:null,ht.extra)}Q.x.ir(nt.x/N*1.3).paso(R),Q.y.ir(nt.y/z*.7).paso(R),Q.ty.paso(R),Q.rz.paso(R),i.camara.position.set(Q.x.v,Q.y.v+Q.ty.v*.4,i.D),i.camara.up.set(Math.sin(Q.rz.v),Math.cos(Q.rz.v),0),i.camara.lookAt(Q.x.v*.25,Q.y.v*.25+Q.ty.v*.6,0)};let D=(R,B)=>{R.pose.c.y.empujar(-7*B),R.pose.c.rx.empujar(3*B),R.pose.c.rz.empujar((R.i%2?1.1:-1.1)*B)},P=(R,B)=>{let w=i.p,I=i.ancla("noche","cel"),N=i.W,z=w>.15+B*.055,Y=I.w*(i.vert?.8:.72)/9.9;R.enNoche||(R.enNoche=!0,R.pose.ya({x:I.x-N*.3+B*2,y:i.H*.75,z:2,s:Y,rz:B-1,rx:.5,ry:0}));let nt=et(540,R.py-330,990,9.9)();R.pose.ir(z?{...nt,z:nt.z-.05,s:nt.s*.7}:{x:I.x+(i.vert?[.02,.42,.1]:[-.72,.5,-.45])[B]*I.w,y:I.y+[.2,.04,-.2][B]*I.h+Math.sin(E.t*1.1+B*2)*.12,z:1.3,s:Y,rz:[-.1,.08,.05][B],ry:Math.sin(E.t+B)*.2,rx:0},z?1.7:1.1,z?.9:.6).paso(i.dt).aplicar(R.g),R.g.visible=!(z&&Math.hypot(R.pose.v("x")-nt.x,R.pose.v("y")-nt.y)<.25),ke("entra"+B,z,()=>{i.andando&&oh(B*3)})};function H(R){W.olas[3].c.copy(tt).lerp(O,R),Ot[0].color.copy(ut).lerp(wt,R),Ot[1].color.set(te.vino)}return it.tocarEn=(R,B)=>{let w=d.ch,I=w.v("s"),N=R-w.v("x"),z=B-w.v("y")-.75*I,Y=Math.hypot(N/1.2,z)<.85*I;return i.id==="final"&&i.p>.24?(g.monedas++,a.tirar(R,B,()=>T,()=>{n.trago(1.2),ln(g.monedas),g.monedas%10===0&&(n.susto(2.4),M(1.2),a.explotar(T.x,T.y,{n:40,fuerza:.95,tam:.2}),na())}),{moneda:g.monedas}):Y?(n.cosquillas(),d.ch.c.y.empujar(4),lh(),{oinc:!0}):Math.hypot(R-d.mon.v("x"),B-d.mon.v("y"))<d.mon.v("s")*1.2&&r.visible?(d.mon.c.ry.empujar(38),d.mon.c.y.empujar(9),ln(5),a.explotar(R,B,{n:7,fuerza:.5,tam:.12}),{giro:!0}):null},it.papelEn=(R,B)=>{if(i.id!=="inicio"||g.succion>.02)return null;let w=null;for(let I of o)I.g.visible&&Math.abs(R-I.pose.v("x"))<I.w*I.pose.v("s")/2&&Math.abs(B-I.pose.v("y"))<I.h*I.pose.v("s")/2&&(!w||I.pose.v("z")>w.pose.v("z"))&&(w=I);return w},it.sobreChancho=(R,B)=>{let w=d.ch.v("s");return Math.hypot((R-d.ch.v("x"))/1.2,B-d.ch.v("y")-.75*w)<.8*w},it}var qs=document.documentElement,ls=i=>document.querySelector(i),Xs=10,Vd=28,Gd=()=>cx().catch(i=>{console.error(i),qs.className="quieta sin3d"});ls("#mover").addEventListener("click",()=>{try{sessionStorage.setItem("oinky-movimiento","si")}catch{}qs.className="viva",scrollTo(0,0),Gd()});qs.classList.contains("viva")&&Gd();async function cx(){let i=ls("#escena"),t=new ll({canvas:i,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Nn,t.shadowMap.enabled=!0,t.shadowMap.type=ji,th(t.capabilities.getMaxAnisotropy());let e={escena:new cr,camara:new hn(Vd,1,.5,60),D:Xs/2/Math.tan(Vd/2*Math.PI/180),H:Xs,W:16,Hv:Xs,dy:0,i:0,p:0,y:0,dt:.016,idx:{},raton:{x:0,y:0,vx:0,vy:0,activo:!1},vert:!1,andando:!1};window.oinky=e;let n=new Ir("#ffffff","#ffe9e0",1.75),s=new Ur("#ffffff",1.75);s.position.set(-6,11,18),s.castShadow=!0,Object.assign(s.shadow,{bias:-8e-4,normalBias:.03,radius:5}),e.escena.add(n,s,s.target);let r=new Kt("#ffffff"),a=new Kt("#cdbcf0");e.luces=rt=>{n.intensity=Le(1.75,1.05,rt),s.intensity=Le(1.75,.7,rt),n.color.copy(r).lerp(a,rt)},await document.fonts.load("900 40px Nunito"),await document.fonts.load("700 40px Nunito"),await Promise.all(["chancho-cuerpo","chancho-ojoI","chancho-ojoD","chancho-boca","logo","h0","a0","a1","a2","a3","a4k","a5","h1","v0","c0","h3","p1","n0","fila0","fila1","fila2","total",...["coope","ma","enero","planilla","audio","marzo","ticket","creo","clave","primo","pesos"].map(rt=>"pap-"+rt)].map(eh)),e.caps=[...document.querySelectorAll("[data-cap]")].map((rt,yt)=>(e.idx[rt.dataset.cap]=yt,{el:rt,i:yt,id:rt.dataset.cap,anclas:{},copias:[...rt.querySelectorAll("[data-desde]:not(.t3)")].map(A=>({el:A,a:+A.dataset.desde,b:+A.dataset.hasta}))}));let o=[te.tinta,te.vino],l=[te.vino,"#6d2f3a"],c=["#fff6ec","#8f6f9e"],h=[...document.querySelectorAll(".t3")].map(rt=>{let yt=e.caps[e.idx[rt.closest("[data-cap]").dataset.cap]],A=new dl(rt,yt.id,yt.id==="noche"?c:rt.matches(".cifra, .no, .pesos, .casi")?l:o);return A.S=yt,e.escena.add(A.g),A});e.ancla=(rt,yt)=>e.caps[e.idx[rt]].anclas[yt]??f;let f={x:0,y:0,w:1,h:1,abajo:0,arriba:0},u=0,p=0,x=Math.min(devicePixelRatio||1,2),_=1,m=(rt,yt)=>[(rt-u/2)*_,(p/2-yt)*_];function d(){u=i.clientWidth,p=i.clientHeight,_=Xs/p,e.W=u*_,e.vert=u<=p;let rt=e.caps[0].el.querySelector(".cuadro").offsetHeight;e.Hv=rt*_,e.dy=(p-rt)/2*_,e.vh=innerHeight,t.setPixelRatio(x),t.setSize(u,p,!1),e.camara.aspect=u/p,e.camara.updateProjectionMatrix();let yt=s.shadow.camera,A=3;Object.assign(yt,{left:-e.W/2-A,right:e.W/2+A,top:Xs/2+A,bottom:-Xs/2-A,near:1,far:45}),yt.updateProjectionMatrix();let D=e.W>9?[2048,1024]:[768,1280];s.shadow.mapSize.x!==D[0]&&(s.shadow.mapSize.set(...D),s.shadow.map?.dispose(),s.shadow.map=null);for(let P of e.caps){P.top=P.el.getBoundingClientRect().top+scrollY,P.alto=P.el.offsetHeight;for(let H of P.el.querySelectorAll("[data-ancla]")){let R=H.getBoundingClientRect(),B=R.width*_,w=R.height*_,[I,N]=m(R.left+R.width/2,R.top+R.height/2);P.anclas[H.dataset.ancla]={x:I,y:N,w:B,h:w,abajo:N-w/2,arriba:N+w/2}}}for(let P of h)P.medir(m,_)}d();let M=kd(e);M.vestir(h),e.M=M;let C=innerWidth,S=i.clientHeight;addEventListener("resize",()=>{(innerWidth!==C||i.clientHeight!==S)&&(C=innerWidth,S=i.clientHeight,d())}),document.querySelectorAll("details").forEach(rt=>rt.addEventListener("toggle",()=>{d(),rt.open&&e.id==="dudas"&&(M.ch.cosquillas(),M.P.mon.c.ry.empujar(24),ln(3))}));let E=e.raton,T=0,g=rt=>{let[yt,A]=m(rt.clientX,rt.clientY),D=Math.max(8,rt.timeStamp-T)/1e3;T=rt.timeStamp,E.vx=Le(E.vx,(yt-E.x)/D,.3),E.vy=Le(E.vy,(A-E.y)/D,.3),E.x=yt,E.y=A,E.activo=!0};addEventListener("pointermove",rt=>{g(rt),rt.pointerType==="mouse"&&(document.body.style.cursor=M.estado.arrastre?"grabbing":rt.target.closest?.("a,button,summary,.hoja")?"":M.papelEn(E.x,E.y)?"grab":e.id==="final"||M.sobreChancho(E.x,E.y)?"pointer":"")},{passive:!0}),addEventListener("pointerdown",rt=>{if(g(rt),rt.pointerType==="mouse"&&!rt.target.closest("a,button")){let yt=M.papelEn(E.x,E.y);yt&&(M.estado.arrastre=yt,rt.preventDefault())}});let b=rt=>{let yt=M.estado.arrastre;yt&&(yt.pose.c.x.d=E.vx,yt.pose.c.y.d=E.vy,yt.pose.c.rz.empujar(E.vx*.5),M.estado.arrastre=null),rt.pointerType!=="mouse"&&(E.activo=!1)};addEventListener("pointerup",b),addEventListener("pointercancel",b),document.documentElement.addEventListener("pointerleave",()=>{E.activo=!1});let G=ls("#oinc"),U=ls("#alcancia");addEventListener("click",rt=>{if(rt.target.closest("a,button,summary,details")||!rt.isTrusted&&!e.prueba)return;let[yt,A]=m(rt.clientX,rt.clientY),D=M.tocarEn(yt,A);if(D?.oinc&&G.animate([{opacity:0,transform:`translate(${rt.clientX}px,${rt.clientY-30}px) translate(-50%,0) scale(.6) rotate(-10deg)`},{opacity:1,transform:`translate(${rt.clientX}px,${rt.clientY-80}px) translate(-50%,0) scale(1) rotate(-6deg)`,offset:.3,easing:"ease-out"},{opacity:0,transform:`translate(${rt.clientX}px,${rt.clientY-120}px) translate(-50%,0) scale(1) rotate(4deg)`}],{duration:900,easing:"cubic-bezier(.23,1,.32,1)"}),D?.moneda){let P=D.moneda;U.textContent=P===1?"Pusiste 1 moneda. Est\xE1 en el chanchito. No vence.":P<10?`Pusiste ${P} monedas. Est\xE1n en el chanchito. No vencen.`:P<25?`Ya son ${P} monedas, todas en el chanchito. \xBFVes qu\xE9 f\xE1cil?`:`${P} monedas. No te va a decir cu\xE1nto ganaste, pero d\xF3nde est\xE1n, seguro.`}});let W=ls("#sonido");W.addEventListener("click",()=>W.setAttribute("aria-pressed",Qd()));let tt=ls("#ver-dolares"),O=ls("#ver-pesos");tt.addEventListener("click",()=>{M.estado.forzado=!1}),O.addEventListener("click",()=>{M.estado.forzado=!0});let $={inicio:0,oinky:.32,cuanto:.12,donde:.14,cuando:.12,moneda:.2,pide:.1,noche:.1,final:.7},K=rt=>{let yt=e.caps[e.idx[rt]];yt&&(d(),scrollTo({top:rt==="dudas"?yt.top+innerHeight*.96:yt.top+$[rt]*yt.alto,behavior:"instant"}))};document.addEventListener("click",rt=>{let yt=rt.target.closest('a[href^="#"]');yt&&(rt.preventDefault(),K(yt.hash.slice(1)),yt.classList.contains("saltar")&&document.querySelector("summary").focus())}),document.addEventListener("focusin",rt=>{let yt=rt.target.closest?.(".cuadro");if(yt&&rt.target.matches(":focus-visible")){let A=yt.parentElement.dataset.cap;A!==e.id&&K(A)}}),location.hash.length>1&&e.idx[location.hash.slice(1)]!==void 0&&K(location.hash.slice(1));let at=scrollY,j=performance.now(),et=0,X=0;function it(rt){let yt=scrollY,A=innerHeight;e.andando=Math.abs(yt-at)<A*2.2&&M.estado.listo,Math.abs(yt-at)>A*2.2?at=yt:at+=(yt-at)*(1-Math.exp(-rt*9)),Math.abs(yt-at)<.3&&(at=yt);let D=e.caps.length-1;for(;D>0&&at<e.caps[D].top-.5;)D--;let P=e.caps[D],H=D===e.caps.length-1;e.i=D,e.id=P.id,e.p=he((at-P.top)/(H?P.alto-A:P.alto)),e.y=at/A,e.dt=rt,E.vx*=.9,E.vy*=.9,M.cuadro(rt),At(D,e.p)}let gt="";function At(rt,yt){for(let R of e.caps)for(let B of R.copias){let w=R.i===rt&&yt>=B.a&&yt<=B.b,I=w?1:R.i<rt||R.i===rt&&yt>B.b?2:0;I!==B.q&&(B.q=I,B.el.classList.toggle("ver",w),B.el.classList.toggle("pasada",I===2))}let A=e.id,D=M.estado.oscuro??0,P=M.P.noche.v>.45,H=A+P+(D>.5?1:0)+M.estado.pesos;H!==gt&&(gt=H,qs.classList.toggle("en-dudas",A==="dudas"),qs.classList.toggle("de-noche",P||D>.5),e.caps[e.idx.cuando].el.style.color=D>.5?"#fff":"",tt.setAttribute("aria-pressed",!M.estado.pesos),O.setAttribute("aria-pressed",M.estado.pesos))}function Ot(rt){document.hidden||rt>200||(et=Le(et,rt,.06),++X>90&&et>21&&x>1&&(x=Math.max(1,x-.25),X=0,et=16,t.setPixelRatio(x),t.setSize(u,p,!1),M.fondo.ue.dpr.value=x))}M.fondo.ue.dpr.value=x,e.dibujar=()=>t.render(e.escena,e.camara),e.avanzar=it,e.R=t,e.ir=K,e.info=()=>({dpr:x,ms:et,id:e.id,p:e.p,llamadas:t.info.render.calls,tri:t.info.render.triangles});function ut(rt){if(e.pausa)j=rt;else{let yt=rt-j;j=rt,Ot(yt),it(Math.min(.05,Math.max(.001,yt/1e3))),e.dibujar()}requestAnimationFrame(ut)}it(.016);let wt=[];e.escena.traverse(rt=>{wt.push([rt,rt.visible]),rt.visible=!0}),await t.compileAsync(e.escena,e.camara),e.escena.traverse(rt=>{for(let yt of[rt.material].flat())yt?.map&&t.initTexture(yt.map)}),e.dibujar();for(let[rt,yt]of wt)rt.visible=yt;for(let rt of Object.values((await Promise.resolve().then(()=>(ss(),Md))).texturas))t.initTexture(rt);it(.016),e.dibujar(),qs.classList.add("lista"),M.estado.listo=!0,j=performance.now(),requestAnimationFrame(ut),window.listo=!0}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
