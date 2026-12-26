var fl=Object.defineProperty;var pl=(i,t,e)=>t in i?fl(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var O=(i,t,e)=>pl(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Br="170",ml=0,oa=1,gl=2,Sc=1,_l=2,pn=3,On=0,Ue=1,nn=2,wn=0,vi=1,ra=2,aa=3,ca=4,El=5,qn=100,xl=101,vl=102,Sl=103,yl=104,Ml=200,Tl=201,Al=202,bl=203,Xo=204,Ko=205,Rl=206,Ll=207,wl=208,Cl=209,Il=210,Ol=211,Pl=212,Dl=213,Nl=214,Yo=0,$o=1,jo=2,Ti=3,Zo=4,Jo=5,Qo=6,tr=7,Ur=0,Bl=1,Ul=2,Cn=0,Fl=1,kl=2,Gl=3,zl=4,Hl=5,Wl=6,Vl=7,yc=300,Ai=301,bi=302,er=303,nr=304,to=306,ji=1e3,Yn=1001,ir=1002,ve=1003,ql=1004,os=1005,on=1006,ro=1007,$n=1008,xn=1009,Mc=1010,Tc=1011,Zi=1012,Fr=1013,jn=1014,mn=1015,Qi=1016,kr=1017,Gr=1018,Ri=1020,Ac=35902,bc=1021,Rc=1022,Je=1023,Lc=1024,wc=1025,Si=1026,Li=1027,Cc=1028,zr=1029,Ic=1030,Hr=1031,Wr=1033,Ns=33776,Bs=33777,Us=33778,Fs=33779,sr=35840,or=35841,rr=35842,ar=35843,cr=36196,lr=37492,hr=37496,dr=37808,ur=37809,fr=37810,pr=37811,mr=37812,gr=37813,_r=37814,Er=37815,xr=37816,vr=37817,Sr=37818,yr=37819,Mr=37820,Tr=37821,ks=36492,Ar=36494,br=36495,Oc=36283,Rr=36284,Lr=36285,wr=36286,Xl=3200,Kl=3201,Pc=0,Yl=1,Ln="",me="srgb",Ii="srgb-linear",eo="linear",oe="srgb",ti=7680,la=519,$l=512,jl=513,Zl=514,Dc=515,Jl=516,Ql=517,th=518,eh=519,Cr=35044,ha="300 es",gn=2e3,Ks=2001;class Oi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gs=Math.PI/180,Ir=180/Math.PI;function In(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function nh(i,t){return(i%t+t)%t}function ao(i,t,e){return(1-e)*i+e*t}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Wt{constructor(t=0,e=0){Wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,o,r,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],p=n[2],h=n[5],E=n[8],g=s[0],f=s[3],m=s[6],v=s[1],S=s[4],y=s[7],D=s[2],C=s[5],R=s[8];return o[0]=r*g+a*v+c*D,o[3]=r*f+a*S+c*C,o[6]=r*m+a*y+c*R,o[1]=l*g+d*v+u*D,o[4]=l*f+d*S+u*C,o[7]=l*m+d*y+u*R,o[2]=p*g+h*v+E*D,o[5]=p*f+h*S+E*C,o[8]=p*m+h*y+E*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*r-a*l,p=a*c-d*o,h=l*o-r*c,E=e*u+n*p+s*h;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/E;return t[0]=u*g,t[1]=(s*l-d*n)*g,t[2]=(a*n-s*r)*g,t[3]=p*g,t[4]=(d*e-s*c)*g,t[5]=(s*o-a*e)*g,t[6]=h*g,t[7]=(n*c-l*e)*g,t[8]=(r*e-n*o)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(co.makeScale(t,e)),this}rotate(t){return this.premultiply(co.makeRotation(-t)),this}translate(t,e){return this.premultiply(co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const co=new Ht;function Nc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ih(){const i=Ys("canvas");return i.style.display="block",i}const da={};function qi(i){i in da||(da[i]=!0,console.warn(i))}function sh(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function oh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=_n(i.r),i.g=_n(i.g),i.b=_n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ua=[.64,.33,.3,.6,.15,.06],fa=[.2126,.7152,.0722],pa=[.3127,.329],ma=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ga=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ii]:{primaries:ua,whitePoint:pa,transfer:eo,toXYZ:ma,fromXYZ:ga,luminanceCoefficients:fa,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:ua,whitePoint:pa,transfer:oe,toXYZ:ma,fromXYZ:ga,luminanceCoefficients:fa,outputColorSpaceConfig:{drawingBufferColorSpace:me}}});let ei;class ah{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ei===void 0&&(ei=Ys("canvas")),ei.width=t.width,ei.height=t.height;const n=ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ys("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=_n(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_n(e[n]/255)*255):e[n]=_n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ch=0;class Bc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(lo(s[r].image)):o.push(lo(s[r]))}else o=lo(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lh=0;class Pe extends Oi{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=Yn,s=Yn,o=on,r=$n,a=Je,c=xn,l=Pe.DEFAULT_ANISOTROPY,d=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=In(),this.name="",this.source=new Bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=yc;Pe.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],u=c[8],p=c[1],h=c[5],E=c[9],g=c[2],f=c[6],m=c[10];if(Math.abs(d-p)<.01&&Math.abs(u-g)<.01&&Math.abs(E-f)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+g)<.1&&Math.abs(E+f)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,y=(h+1)/2,D=(m+1)/2,C=(d+p)/4,R=(u+g)/4,w=(E+f)/4;return S>y&&S>D?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=C/n,o=R/n):y>D?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=C/s,o=w/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=R/o,s=w/o),this.set(n,s,o,e),this}let v=Math.sqrt((f-E)*(f-E)+(u-g)*(u-g)+(p-d)*(p-d));return Math.abs(v)<.001&&(v=1),this.x=(f-E)/v,this.y=(u-g)/v,this.z=(p-d)/v,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hh extends Oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Pe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Bc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends hh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uc extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dh extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ts{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const p=o[r+0],h=o[r+1],E=o[r+2],g=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=E,t[e+3]=g;return}if(u!==g||c!==p||l!==h||d!==E){let f=1-a;const m=c*p+l*h+d*E+u*g,v=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const D=Math.sqrt(S),C=Math.atan2(D,m*v);f=Math.sin(f*C)/D,a=Math.sin(a*C)/D}const y=a*v;if(c=c*f+p*y,l=l*f+h*y,d=d*f+E*y,u=u*f+g*y,f===1-a){const D=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=D,l*=D,d*=D,u*=D}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=o[r],p=o[r+1],h=o[r+2],E=o[r+3];return t[e]=a*E+d*u+c*h-l*p,t[e+1]=c*E+d*p+l*u-a*h,t[e+2]=l*E+d*h+a*p-c*u,t[e+3]=d*E-a*u-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(o/2),p=c(n/2),h=c(s/2),E=c(o/2);switch(r){case"XYZ":this._x=p*d*u+l*h*E,this._y=l*h*u-p*d*E,this._z=l*d*E+p*h*u,this._w=l*d*u-p*h*E;break;case"YXZ":this._x=p*d*u+l*h*E,this._y=l*h*u-p*d*E,this._z=l*d*E-p*h*u,this._w=l*d*u+p*h*E;break;case"ZXY":this._x=p*d*u-l*h*E,this._y=l*h*u+p*d*E,this._z=l*d*E+p*h*u,this._w=l*d*u-p*h*E;break;case"ZYX":this._x=p*d*u-l*h*E,this._y=l*h*u+p*d*E,this._z=l*d*E-p*h*u,this._w=l*d*u+p*h*E;break;case"YZX":this._x=p*d*u+l*h*E,this._y=l*h*u+p*d*E,this._z=l*d*E-p*h*u,this._w=l*d*u-p*h*E;break;case"XZY":this._x=p*d*u-l*h*E,this._y=l*h*u-p*d*E,this._z=l*d*E+p*h*u,this._w=l*d*u+p*h*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],p=n+a+u;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(d-c)*h,this._y=(o-l)*h,this._z=(r-s)*h}else if(n>a&&n>u){const h=2*Math.sqrt(1+n-a-u);this._w=(d-c)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+l)/h}else if(a>u){const h=2*Math.sqrt(1+a-n-u);this._w=(o-l)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+u-n-a);this._w=(r-s)/h,this._x=(o+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,p=Math.sin(e*d)/l;return this._w=r*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_a.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_a.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*d,this.y=n+c*d+a*l-o*u,this.z=s+c*u+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ho=new P,_a=new ts;class es{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,$e):$e.fromBufferAttribute(o,r),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rs.copy(n.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bi),as.subVectors(this.max,Bi),ni.subVectors(t.a,Bi),ii.subVectors(t.b,Bi),si.subVectors(t.c,Bi),yn.subVectors(ii,ni),Mn.subVectors(si,ii),Nn.subVectors(ni,si);let e=[0,-yn.z,yn.y,0,-Mn.z,Mn.y,0,-Nn.z,Nn.y,yn.z,0,-yn.x,Mn.z,0,-Mn.x,Nn.z,0,-Nn.x,-yn.y,yn.x,0,-Mn.y,Mn.x,0,-Nn.y,Nn.x,0];return!uo(e,ni,ii,si,as)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,ni,ii,si,as))?!1:(cs.crossVectors(yn,Mn),e=[cs.x,cs.y,cs.z],uo(e,ni,ii,si,as))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ln=[new P,new P,new P,new P,new P,new P,new P,new P],$e=new P,rs=new es,ni=new P,ii=new P,si=new P,yn=new P,Mn=new P,Nn=new P,Bi=new P,as=new P,cs=new P,Bn=new P;function uo(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Bn.fromArray(i,o);const a=s.x*Math.abs(Bn.x)+s.y*Math.abs(Bn.y)+s.z*Math.abs(Bn.z),c=t.dot(Bn),l=e.dot(Bn),d=n.dot(Bn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const uh=new es,Ui=new P,fo=new P;class no{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):uh.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ui.subVectors(t,this.center);const e=Ui.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ui,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ui.copy(t.center).add(fo)),this.expandByPoint(Ui.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new P,po=new P,ls=new P,Tn=new P,mo=new P,hs=new P,go=new P;class Fc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){po.copy(t).add(e).multiplyScalar(.5),ls.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(po);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ls),a=Tn.dot(this.direction),c=-Tn.dot(ls),l=Tn.lengthSq(),d=Math.abs(1-r*r);let u,p,h,E;if(d>0)if(u=r*c-a,p=r*a-c,E=o*d,u>=0)if(p>=-E)if(p<=E){const g=1/d;u*=g,p*=g,h=u*(u+r*p+2*a)+p*(r*u+p+2*c)+l}else p=o,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*c)+l;else p=-o,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*c)+l;else p<=-E?(u=Math.max(0,-(-r*o+a)),p=u>0?-o:Math.min(Math.max(-o,-c),o),h=-u*u+p*(p+2*c)+l):p<=E?(u=0,p=Math.min(Math.max(-o,-c),o),h=p*(p+2*c)+l):(u=Math.max(0,-(r*o+a)),p=u>0?o:Math.min(Math.max(-o,-c),o),h=-u*u+p*(p+2*c)+l);else p=r>0?-o:o,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(po).addScaledVector(ls,p),h}intersectSphere(t,e){hn.subVectors(t.center,this.origin);const n=hn.dot(this.direction),s=hn.dot(hn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),d>=0?(o=(t.min.y-p.y)*d,r=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,r=(t.min.y-p.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,s,o){mo.subVectors(e,t),hs.subVectors(n,t),go.crossVectors(mo,hs);let r=this.direction.dot(go),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Tn.subVectors(this.origin,t);const c=a*this.direction.dot(hs.crossVectors(Tn,hs));if(c<0)return null;const l=a*this.direction.dot(mo.cross(Tn));if(l<0||c+l>r)return null;const d=-a*Tn.dot(go);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,s,o,r,a,c,l,d,u,p,h,E,g,f){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,u,p,h,E,g,f)}set(t,e,n,s,o,r,a,c,l,d,u,p,h,E,g,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=p,m[3]=h,m[7]=E,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/oi.setFromMatrixColumn(t,0).length(),o=1/oi.setFromMatrixColumn(t,1).length(),r=1/oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const p=r*d,h=r*u,E=a*d,g=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=h+E*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=E+h*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*d,h=c*u,E=l*d,g=l*u;e[0]=p+g*a,e[4]=E*a-h,e[8]=r*l,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=h*a-E,e[6]=g+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*d,h=c*u,E=l*d,g=l*u;e[0]=p-g*a,e[4]=-r*u,e[8]=E+h*a,e[1]=h+E*a,e[5]=r*d,e[9]=g-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*d,h=r*u,E=a*d,g=a*u;e[0]=c*d,e[4]=E*l-h,e[8]=p*l+g,e[1]=c*u,e[5]=g*l+p,e[9]=h*l-E,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,h=r*l,E=a*c,g=a*l;e[0]=c*d,e[4]=g-p*u,e[8]=E*u+h,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=h*u+E,e[10]=p-g*u}else if(t.order==="XZY"){const p=r*c,h=r*l,E=a*c,g=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=p*u+g,e[5]=r*d,e[9]=h*u-E,e[2]=E*u-h,e[6]=a*d,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fh,t,ph)}lookAt(t,e,n){const s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),An.crossVectors(n,ke),An.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),An.crossVectors(n,ke)),An.normalize(),ds.crossVectors(ke,An),s[0]=An.x,s[4]=ds.x,s[8]=ke.x,s[1]=An.y,s[5]=ds.y,s[9]=ke.y,s[2]=An.z,s[6]=ds.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],p=n[9],h=n[13],E=n[2],g=n[6],f=n[10],m=n[14],v=n[3],S=n[7],y=n[11],D=n[15],C=s[0],R=s[4],w=s[8],T=s[12],M=s[1],I=s[5],W=s[9],G=s[13],X=s[2],Z=s[6],j=s[10],nt=s[14],Y=s[3],ct=s[7],dt=s[11],yt=s[15];return o[0]=r*C+a*M+c*X+l*Y,o[4]=r*R+a*I+c*Z+l*ct,o[8]=r*w+a*W+c*j+l*dt,o[12]=r*T+a*G+c*nt+l*yt,o[1]=d*C+u*M+p*X+h*Y,o[5]=d*R+u*I+p*Z+h*ct,o[9]=d*w+u*W+p*j+h*dt,o[13]=d*T+u*G+p*nt+h*yt,o[2]=E*C+g*M+f*X+m*Y,o[6]=E*R+g*I+f*Z+m*ct,o[10]=E*w+g*W+f*j+m*dt,o[14]=E*T+g*G+f*nt+m*yt,o[3]=v*C+S*M+y*X+D*Y,o[7]=v*R+S*I+y*Z+D*ct,o[11]=v*w+S*W+y*j+D*dt,o[15]=v*T+S*G+y*nt+D*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],p=t[10],h=t[14],E=t[3],g=t[7],f=t[11],m=t[15];return E*(+o*c*u-s*l*u-o*a*p+n*l*p+s*a*h-n*c*h)+g*(+e*c*h-e*l*p+o*r*p-s*r*h+s*l*d-o*c*d)+f*(+e*l*u-e*a*h-o*r*u+n*r*h+o*a*d-n*l*d)+m*(-s*a*d-e*c*u+e*a*p+s*r*u-n*r*p+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],p=t[10],h=t[11],E=t[12],g=t[13],f=t[14],m=t[15],v=u*f*l-g*p*l+g*c*h-a*f*h-u*c*m+a*p*m,S=E*p*l-d*f*l-E*c*h+r*f*h+d*c*m-r*p*m,y=d*g*l-E*u*l+E*a*h-r*g*h-d*a*m+r*u*m,D=E*u*c-d*g*c-E*a*p+r*g*p+d*a*f-r*u*f,C=e*v+n*S+s*y+o*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=v*R,t[1]=(g*p*o-u*f*o-g*s*h+n*f*h+u*s*m-n*p*m)*R,t[2]=(a*f*o-g*c*o+g*s*l-n*f*l-a*s*m+n*c*m)*R,t[3]=(u*c*o-a*p*o-u*s*l+n*p*l+a*s*h-n*c*h)*R,t[4]=S*R,t[5]=(d*f*o-E*p*o+E*s*h-e*f*h-d*s*m+e*p*m)*R,t[6]=(E*c*o-r*f*o-E*s*l+e*f*l+r*s*m-e*c*m)*R,t[7]=(r*p*o-d*c*o+d*s*l-e*p*l-r*s*h+e*c*h)*R,t[8]=y*R,t[9]=(E*u*o-d*g*o-E*n*h+e*g*h+d*n*m-e*u*m)*R,t[10]=(r*g*o-E*a*o+E*n*l-e*g*l-r*n*m+e*a*m)*R,t[11]=(d*a*o-r*u*o-d*n*l+e*u*l+r*n*h-e*a*h)*R,t[12]=D*R,t[13]=(d*g*s-E*u*s+E*n*p-e*g*p-d*n*f+e*u*f)*R,t[14]=(E*a*s-r*g*s-E*n*c+e*g*c+r*n*f-e*a*f)*R,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*p+e*a*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,u=a+a,p=o*l,h=o*d,E=o*u,g=r*d,f=r*u,m=a*u,v=c*l,S=c*d,y=c*u,D=n.x,C=n.y,R=n.z;return s[0]=(1-(g+m))*D,s[1]=(h+y)*D,s[2]=(E-S)*D,s[3]=0,s[4]=(h-y)*C,s[5]=(1-(p+m))*C,s[6]=(f+v)*C,s[7]=0,s[8]=(E+S)*R,s[9]=(f-v)*R,s[10]=(1-(p+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=oi.set(s[0],s[1],s[2]).length();const r=oi.set(s[4],s[5],s[6]).length(),a=oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],je.copy(this);const l=1/o,d=1/r,u=1/a;return je.elements[0]*=l,je.elements[1]*=l,je.elements[2]*=l,je.elements[4]*=d,je.elements[5]*=d,je.elements[6]*=d,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,e.setFromRotationMatrix(je),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=gn){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let h,E;if(a===gn)h=-(r+o)/(r-o),E=-2*r*o/(r-o);else if(a===Ks)h=-r/(r-o),E=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=gn){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(r-o),p=(e+t)*l,h=(n+s)*d;let E,g;if(a===gn)E=(r+o)*u,g=-2*u;else if(a===Ks)E=o*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=g,c[14]=-E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const oi=new P,je=new ue,fh=new P(0,0,0),ph=new P(1,1,1),An=new P,ds=new P,ke=new P,Ea=new ue,xa=new ts;class rn{constructor(t=0,e=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ea.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ea,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xa.setFromEuler(this),this.setFromQuaternion(xa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mh=0;const va=new P,ri=new ts,dn=new ue,us=new P,Fi=new P,gh=new P,_h=new ts,Sa=new P(1,0,0),ya=new P(0,1,0),Ma=new P(0,0,1),Ta={type:"added"},Eh={type:"removed"},ai={type:"childadded",child:null},_o={type:"childremoved",child:null};class Ae extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new P,e=new rn,n=new ts,s=new P(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ht}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.multiply(ri),this}rotateOnWorldAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.premultiply(ri),this}rotateX(t){return this.rotateOnAxis(Sa,t)}rotateY(t){return this.rotateOnAxis(ya,t)}rotateZ(t){return this.rotateOnAxis(Ma,t)}translateOnAxis(t,e){return va.copy(t).applyQuaternion(this.quaternion),this.position.add(va.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sa,t)}translateY(t){return this.translateOnAxis(ya,t)}translateZ(t){return this.translateOnAxis(Ma,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?us.copy(t):us.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Fi,us,this.up):dn.lookAt(us,Fi,this.up),this.quaternion.setFromRotationMatrix(dn),s&&(dn.extractRotation(s.matrixWorld),ri.setFromRotationMatrix(dn),this.quaternion.premultiply(ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ta),ai.child=t,this.dispatchEvent(ai),ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eh),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ta),ai.child=t,this.dispatchEvent(ai),ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,t,gh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,_h,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),u=r(t.shapes),p=r(t.skeletons),h=r(t.animations),E=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),E.length>0&&(n.nodes=E)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new P(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ze=new P,un=new P,Eo=new P,fn=new P,ci=new P,li=new P,Aa=new P,xo=new P,vo=new P,So=new P,yo=new ge,Mo=new ge,To=new ge;class He{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ze.subVectors(t,e),s.cross(Ze);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Ze.subVectors(s,e),un.subVectors(n,e),Eo.subVectors(t,e);const r=Ze.dot(Ze),a=Ze.dot(un),c=Ze.dot(Eo),l=un.dot(un),d=un.dot(Eo),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const p=1/u,h=(l*c-a*d)*p,E=(r*d-a*c)*p;return o.set(1-h-E,E,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,fn.x),c.addScaledVector(r,fn.y),c.addScaledVector(a,fn.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return yo.setScalar(0),Mo.setScalar(0),To.setScalar(0),yo.fromBufferAttribute(t,e),Mo.fromBufferAttribute(t,n),To.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(yo,o.x),r.addScaledVector(Mo,o.y),r.addScaledVector(To,o.z),r}static isFrontFacing(t,e,n,s){return Ze.subVectors(n,e),un.subVectors(t,e),Ze.cross(un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Ze.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return He.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return He.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return He.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return He.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return He.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ci.subVectors(s,n),li.subVectors(o,n),xo.subVectors(t,n);const c=ci.dot(xo),l=li.dot(xo);if(c<=0&&l<=0)return e.copy(n);vo.subVectors(t,s);const d=ci.dot(vo),u=li.dot(vo);if(d>=0&&u<=d)return e.copy(s);const p=c*u-d*l;if(p<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(ci,r);So.subVectors(t,o);const h=ci.dot(So),E=li.dot(So);if(E>=0&&h<=E)return e.copy(o);const g=h*l-c*E;if(g<=0&&l>=0&&E<=0)return a=l/(l-E),e.copy(n).addScaledVector(li,a);const f=d*E-h*u;if(f<=0&&u-d>=0&&h-E>=0)return Aa.subVectors(o,s),a=(u-d)/(u-d+(h-E)),e.copy(s).addScaledVector(Aa,a);const m=1/(f+g+p);return r=g*m,a=p*m,e.copy(n).addScaledVector(ci,r).addScaledVector(li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=nh(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ao(r,o,t+1/3),this.g=Ao(r,o,t),this.b=Ao(r,o,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=me){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){const n=Gc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Zt.fromWorkingColorSpace(we.copy(this),t),Math.round(Be(we.r*255,0,255))*65536+Math.round(Be(we.g*255,0,255))*256+Math.round(Be(we.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(we.copy(this),e);const n=we.r,s=we.g,o=we.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=me){Zt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,s=we.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(fs);const n=ao(bn.h,fs.h,e),s=ao(bn.s,fs.s,e),o=ao(bn.l,fs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new Kt;Kt.NAMES=Gc;let xh=0;class Jn extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=In(),this.name="",this.blending=vi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=Ko,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=la,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==la&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yt extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ur,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new P,ps=new Wt;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cr,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ps.fromBufferAttribute(this,e),ps.applyMatrix3(t),this.setXY(e,ps.x,ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),o=re(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cr&&(t.usage=this.usage),t}}class zc extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hc extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let vh=0;const qe=new ue,bo=new Ae,hi=new P,Ge=new es,ki=new es,Me=new P;class De extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nc(t)?Hc:zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ht().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return bo.lookAt(t),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hi).negate(),this.translate(hi.x,hi.y,hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ge.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ki.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(Ge.min,ki.min),Ge.expandByPoint(Me),Me.addVectors(Ge.max,ki.max),Ge.expandByPoint(Me)):(Ge.expandByPoint(ki.min),Ge.expandByPoint(ki.max))}Ge.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Me.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Me.fromBufferAttribute(a,l),c&&(hi.fromBufferAttribute(t,l),Me.add(hi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new P,c[w]=new P;const l=new P,d=new P,u=new P,p=new Wt,h=new Wt,E=new Wt,g=new P,f=new P;function m(w,T,M){l.fromBufferAttribute(n,w),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),p.fromBufferAttribute(o,w),h.fromBufferAttribute(o,T),E.fromBufferAttribute(o,M),d.sub(l),u.sub(l),h.sub(p),E.sub(p);const I=1/(h.x*E.y-E.x*h.y);isFinite(I)&&(g.copy(d).multiplyScalar(E.y).addScaledVector(u,-h.y).multiplyScalar(I),f.copy(u).multiplyScalar(h.x).addScaledVector(d,-E.x).multiplyScalar(I),a[w].add(g),a[T].add(g),a[M].add(g),c[w].add(f),c[T].add(f),c[M].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,T=v.length;w<T;++w){const M=v[w],I=M.start,W=M.count;for(let G=I,X=I+W;G<X;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const S=new P,y=new P,D=new P,C=new P;function R(w){D.fromBufferAttribute(s,w),C.copy(D);const T=a[w];S.copy(T),S.sub(D.multiplyScalar(D.dot(T))).normalize(),y.crossVectors(C,T);const I=y.dot(c[w])<0?-1:1;r.setXYZW(w,S.x,S.y,S.z,I)}for(let w=0,T=v.length;w<T;++w){const M=v[w],I=M.start,W=M.count;for(let G=I,X=I+W;G<X;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);const s=new P,o=new P,r=new P,a=new P,c=new P,l=new P,d=new P,u=new P;if(t)for(let p=0,h=t.count;p<h;p+=3){const E=t.getX(p+0),g=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,E),o.fromBufferAttribute(e,g),r.fromBufferAttribute(e,f),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,E),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),a.add(d),c.add(d),l.add(d),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,p=new l.constructor(c.length*d);let h=0,E=0;for(let g=0,f=c.length;g<f;g++){a.isInterleavedBufferAttribute?h=c[g]*a.data.stride+a.offset:h=c[g]*d;for(let m=0;m<d;m++)p[E++]=l[h++]}return new Qe(p,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,u=l.length;d<u;d++){const p=l[d],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,p=l.length;u<p;u++){const h=l[u];d.push(h.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],u=o[l];for(let p=0,h=u.length;p<h;p++)d.push(u[p].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ba=new ue,Un=new Fc,ms=new no,Ra=new P,gs=new P,_s=new P,Es=new P,Ro=new P,xs=new P,La=new P,vs=new P;class U extends Ae{constructor(t=new De,e=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){xs.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],u=o[c];d!==0&&(Ro.fromBufferAttribute(u,t),r?xs.addScaledVector(Ro,d):xs.addScaledVector(Ro.sub(e),d))}e.add(xs)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(o),Un.copy(t.ray).recast(t.near),!(ms.containsPoint(Un.origin)===!1&&(Un.intersectSphere(ms,Ra)===null||Un.origin.distanceToSquared(Ra)>(t.far-t.near)**2))&&(ba.copy(o).invert(),Un.copy(t.ray).applyMatrix4(ba),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,p=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let E=0,g=p.length;E<g;E++){const f=p[E],m=r[f.materialIndex],v=Math.max(f.start,h.start),S=Math.min(a.count,Math.min(f.start+f.count,h.start+h.count));for(let y=v,D=S;y<D;y+=3){const C=a.getX(y),R=a.getX(y+1),w=a.getX(y+2);s=Ss(this,m,t,n,l,d,u,C,R,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const E=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let f=E,m=g;f<m;f+=3){const v=a.getX(f),S=a.getX(f+1),y=a.getX(f+2);s=Ss(this,r,t,n,l,d,u,v,S,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let E=0,g=p.length;E<g;E++){const f=p[E],m=r[f.materialIndex],v=Math.max(f.start,h.start),S=Math.min(c.count,Math.min(f.start+f.count,h.start+h.count));for(let y=v,D=S;y<D;y+=3){const C=y,R=y+1,w=y+2;s=Ss(this,m,t,n,l,d,u,C,R,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const E=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let f=E,m=g;f<m;f+=3){const v=f,S=f+1,y=f+2;s=Ss(this,r,t,n,l,d,u,v,S,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Sh(i,t,e,n,s,o,r,a){let c;if(t.side===Ue?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===On,a),c===null)return null;vs.copy(a),vs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(vs);return l<e.near||l>e.far?null:{distance:l,point:vs.clone(),object:i}}function Ss(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,gs),i.getVertexPosition(c,_s),i.getVertexPosition(l,Es);const d=Sh(i,t,e,n,gs,_s,Es,La);if(d){const u=new P;He.getBarycoord(La,gs,_s,Es,u),s&&(d.uv=He.getInterpolatedAttribute(s,a,c,l,u,new Wt)),o&&(d.uv1=He.getInterpolatedAttribute(o,a,c,l,u,new Wt)),r&&(d.normal=He.getInterpolatedAttribute(r,a,c,l,u,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new P,materialIndex:0};He.getNormal(gs,_s,Es,p.normal),d.face=p,d.barycoord=u}return d}class z extends De{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],u=[];let p=0,h=0;E("z","y","x",-1,-1,n,e,t,r,o,0),E("z","y","x",1,-1,n,e,-t,r,o,1),E("x","z","y",1,1,t,n,e,s,r,2),E("x","z","y",1,-1,t,n,-e,s,r,3),E("x","y","z",1,-1,t,e,n,s,o,4),E("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(u,2));function E(g,f,m,v,S,y,D,C,R,w,T){const M=y/R,I=D/w,W=y/2,G=D/2,X=C/2,Z=R+1,j=w+1;let nt=0,Y=0;const ct=new P;for(let dt=0;dt<j;dt++){const yt=dt*I-G;for(let Nt=0;Nt<Z;Nt++){const Jt=Nt*M-W;ct[g]=Jt*v,ct[f]=yt*S,ct[m]=X,l.push(ct.x,ct.y,ct.z),ct[g]=0,ct[f]=0,ct[m]=C>0?1:-1,d.push(ct.x,ct.y,ct.z),u.push(Nt/R),u.push(1-dt/w),nt+=1}}for(let dt=0;dt<w;dt++)for(let yt=0;yt<R;yt++){const Nt=p+yt+Z*dt,Jt=p+yt+Z*(dt+1),J=p+(yt+1)+Z*(dt+1),ot=p+(yt+1)+Z*dt;c.push(Nt,Jt,ot),c.push(Jt,J,ot),Y+=6}a.addGroup(h,Y,T),h+=Y,p+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new z(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ie(i){const t={};for(let e=0;e<i.length;e++){const n=wi(i[e]);for(const s in n)t[s]=n[s]}return t}function yh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Mh={clone:wi,merge:Ie};var Th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Th,this.fragmentShader=Ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vc extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rn=new P,wa=new Wt,Ca=new Wt;class ze extends Vc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,wa,Ca),e.subVectors(Ca,wa)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const di=-90,ui=1;class bh extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ze(di,ui,t,e);s.layers=this.layers,this.add(s);const o=new ze(di,ui,t,e);o.layers=this.layers,this.add(o);const r=new ze(di,ui,t,e);r.layers=this.layers,this.add(r);const a=new ze(di,ui,t,e);a.layers=this.layers,this.add(a);const c=new ze(di,ui,t,e);c.layers=this.layers,this.add(c);const l=new ze(di,ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,p,h),t.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class qc extends Pe{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rh extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new z(5,5,5),o=new Pn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:wn});o.uniforms.tEquirect.value=e;const r=new U(s,o),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=on),new bh(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Lo=new P,Lh=new P,wh=new Ht;class Hn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Lo.subVectors(n,e).cross(Lh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wh.getNormalMatrix(t),s=this.coplanarPoint(Lo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fn=new no,ys=new P;class Vr{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,o=new Hn,r=new Hn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],p=s[7],h=s[8],E=s[9],g=s[10],f=s[11],m=s[12],v=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-o,p-l,f-h,y-m).normalize(),n[1].setComponents(c+o,p+l,f+h,y+m).normalize(),n[2].setComponents(c+r,p+d,f+E,y+v).normalize(),n[3].setComponents(c-r,p-d,f-E,y-v).normalize(),n[4].setComponents(c-a,p-u,f-g,y-S).normalize(),e===gn)n[5].setComponents(c+a,p+u,f+g,y+S).normalize();else if(e===Ks)n[5].setComponents(a,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ys.x=s.normal.x>0?t.max.x:t.min.x,ys.y=s.normal.y>0?t.max.y:t.min.y,ys.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xc(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Ch(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,d),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((h,E)=>h.start-E.start);let p=0;for(let h=1;h<u.length;h++){const E=u[p],g=u[h];g.start<=E.start+E.count+1?E.count=Math.max(E.count,g.start+g.count-E.start):(++p,u[p]=g)}u.length=p+1;for(let h=0,E=u.length;h<E;h++){const g=u[h];i.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class ns extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,p=e/c,h=[],E=[],g=[],f=[];for(let m=0;m<d;m++){const v=m*p-r;for(let S=0;S<l;S++){const y=S*u-o;E.push(y,-v,0),g.push(0,0,1),f.push(S/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const S=v+l*m,y=v+l*(m+1),D=v+1+l*(m+1),C=v+1+l*m;h.push(S,y,C),h.push(y,D,C)}this.setIndex(h),this.setAttribute("position",new de(E,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ih=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oh=`#ifdef USE_ALPHAHASH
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
#endif`,Ph=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vh=`#ifdef USE_IRIDESCENCE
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
#endif`,qh=`#ifdef USE_BUMPMAP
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
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,td=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ed=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,nd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ld=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ed=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Md=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,wd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gd=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$d=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,tu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,su=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ou=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ru=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,au=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,du=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,pu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,mu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,gu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_u=`#ifdef USE_SKINNING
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
#endif`,Eu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xu=`#ifdef USE_SKINNING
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
#endif`,vu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Su=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tu=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Au=`#ifdef USE_TRANSMISSION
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
#endif`,bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iu=`uniform sampler2D t2D;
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bu=`#include <common>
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
}`,Uu=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fu=`#define DISTANCE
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
}`,ku=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hu=`uniform float scale;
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
}`,Wu=`uniform vec3 diffuse;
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
}`,Vu=`#include <common>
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
}`,qu=`uniform vec3 diffuse;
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
}`,Xu=`#define LAMBERT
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
}`,Ku=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Yu=`#define MATCAP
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
}`,$u=`#define MATCAP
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
}`,ju=`#define NORMAL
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
}`,Zu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ju=`#define PHONG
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
}`,Qu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tf=`#define STANDARD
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
}`,ef=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,nf=`#define TOON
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
}`,sf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,of=`uniform float size;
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
}`,rf=`uniform vec3 diffuse;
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
}`,af=`#include <common>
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
}`,cf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lf=`uniform float rotation;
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
}`,hf=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Ih,alphahash_pars_fragment:Oh,alphamap_fragment:Ph,alphamap_pars_fragment:Dh,alphatest_fragment:Nh,alphatest_pars_fragment:Bh,aomap_fragment:Uh,aomap_pars_fragment:Fh,batching_pars_vertex:kh,batching_vertex:Gh,begin_vertex:zh,beginnormal_vertex:Hh,bsdfs:Wh,iridescence_fragment:Vh,bumpmap_pars_fragment:qh,clipping_planes_fragment:Xh,clipping_planes_pars_fragment:Kh,clipping_planes_pars_vertex:Yh,clipping_planes_vertex:$h,color_fragment:jh,color_pars_fragment:Zh,color_pars_vertex:Jh,color_vertex:Qh,common:td,cube_uv_reflection_fragment:ed,defaultnormal_vertex:nd,displacementmap_pars_vertex:id,displacementmap_vertex:sd,emissivemap_fragment:od,emissivemap_pars_fragment:rd,colorspace_fragment:ad,colorspace_pars_fragment:cd,envmap_fragment:ld,envmap_common_pars_fragment:hd,envmap_pars_fragment:dd,envmap_pars_vertex:ud,envmap_physical_pars_fragment:Md,envmap_vertex:fd,fog_vertex:pd,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:_d,gradientmap_pars_fragment:Ed,lightmap_pars_fragment:xd,lights_lambert_fragment:vd,lights_lambert_pars_fragment:Sd,lights_pars_begin:yd,lights_toon_fragment:Td,lights_toon_pars_fragment:Ad,lights_phong_fragment:bd,lights_phong_pars_fragment:Rd,lights_physical_fragment:Ld,lights_physical_pars_fragment:wd,lights_fragment_begin:Cd,lights_fragment_maps:Id,lights_fragment_end:Od,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Dd,logdepthbuf_pars_vertex:Nd,logdepthbuf_vertex:Bd,map_fragment:Ud,map_pars_fragment:Fd,map_particle_fragment:kd,map_particle_pars_fragment:Gd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Hd,morphinstance_vertex:Wd,morphcolor_vertex:Vd,morphnormal_vertex:qd,morphtarget_pars_vertex:Xd,morphtarget_vertex:Kd,normal_fragment_begin:Yd,normal_fragment_maps:$d,normal_pars_fragment:jd,normal_pars_vertex:Zd,normal_vertex:Jd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:tu,clearcoat_normal_fragment_maps:eu,clearcoat_pars_fragment:nu,iridescence_pars_fragment:iu,opaque_fragment:su,packing:ou,premultiplied_alpha_fragment:ru,project_vertex:au,dithering_fragment:cu,dithering_pars_fragment:lu,roughnessmap_fragment:hu,roughnessmap_pars_fragment:du,shadowmap_pars_fragment:uu,shadowmap_pars_vertex:fu,shadowmap_vertex:pu,shadowmask_pars_fragment:mu,skinbase_vertex:gu,skinning_pars_vertex:_u,skinning_vertex:Eu,skinnormal_vertex:xu,specularmap_fragment:vu,specularmap_pars_fragment:Su,tonemapping_fragment:yu,tonemapping_pars_fragment:Mu,transmission_fragment:Tu,transmission_pars_fragment:Au,uv_pars_fragment:bu,uv_pars_vertex:Ru,uv_vertex:Lu,worldpos_vertex:wu,background_vert:Cu,background_frag:Iu,backgroundCube_vert:Ou,backgroundCube_frag:Pu,cube_vert:Du,cube_frag:Nu,depth_vert:Bu,depth_frag:Uu,distanceRGBA_vert:Fu,distanceRGBA_frag:ku,equirect_vert:Gu,equirect_frag:zu,linedashed_vert:Hu,linedashed_frag:Wu,meshbasic_vert:Vu,meshbasic_frag:qu,meshlambert_vert:Xu,meshlambert_frag:Ku,meshmatcap_vert:Yu,meshmatcap_frag:$u,meshnormal_vert:ju,meshnormal_frag:Zu,meshphong_vert:Ju,meshphong_frag:Qu,meshphysical_vert:tf,meshphysical_frag:ef,meshtoon_vert:nf,meshtoon_frag:sf,points_vert:of,points_frag:rf,shadow_vert:af,shadow_frag:cf,sprite_vert:lf,sprite_frag:hf},ht={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},en={basic:{uniforms:Ie([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ie([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ie([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ie([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ie([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ie([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ie([ht.points,ht.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ie([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ie([ht.common,ht.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ie([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ie([ht.sprite,ht.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ie([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ie([ht.lights,ht.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};en.physical={uniforms:Ie([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Ms={r:0,b:0,g:0},kn=new rn,df=new ue;function uf(i,t,e,n,s,o,r){const a=new Kt(0);let c=o===!0?0:1,l,d,u=null,p=0,h=null;function E(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?e:t).get(S)),S}function g(v){let S=!1;const y=E(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),S=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,S){const y=E(S);y&&(y.isCubeTexture||y.mapping===to)?(d===void 0&&(d=new U(new z(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:wi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(D,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),kn.copy(S.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(df.makeRotationFromEuler(kn)),d.material.toneMapped=Zt.getTransfer(y.colorSpace)!==oe,(u!==y||p!==y.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,u=y,p=y.version,h=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new U(new ns(2,2),new Pn({name:"BackgroundMaterial",uniforms:wi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,p=y.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(Ms,Wc(i)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:g,addToRenderList:f}}function ff(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(M,I,W,G,X){let Z=!1;const j=u(G,W,I);o!==j&&(o=j,l(o.object)),Z=h(M,G,W,X),Z&&E(M,G,W,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(M,I,W,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function u(M,I,W){const G=W.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let Z=X[I.id];Z===void 0&&(Z={},X[I.id]=Z);let j=Z[G];return j===void 0&&(j=p(c()),Z[G]=j),j}function p(M){const I=[],W=[],G=[];for(let X=0;X<e;X++)I[X]=0,W[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:G,object:M,attributes:{},index:null}}function h(M,I,W,G){const X=o.attributes,Z=I.attributes;let j=0;const nt=W.getAttributes();for(const Y in nt)if(nt[Y].location>=0){const dt=X[Y];let yt=Z[Y];if(yt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),dt===void 0||dt.attribute!==yt||yt&&dt.data!==yt.data)return!0;j++}return o.attributesNum!==j||o.index!==G}function E(M,I,W,G){const X={},Z=I.attributes;let j=0;const nt=W.getAttributes();for(const Y in nt)if(nt[Y].location>=0){let dt=Z[Y];dt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));const yt={};yt.attribute=dt,dt&&dt.data&&(yt.data=dt.data),X[Y]=yt,j++}o.attributes=X,o.attributesNum=j,o.index=G}function g(){const M=o.newAttributes;for(let I=0,W=M.length;I<W;I++)M[I]=0}function f(M){m(M,0)}function m(M,I){const W=o.newAttributes,G=o.enabledAttributes,X=o.attributeDivisors;W[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),X[M]!==I&&(i.vertexAttribDivisor(M,I),X[M]=I)}function v(){const M=o.newAttributes,I=o.enabledAttributes;for(let W=0,G=I.length;W<G;W++)I[W]!==M[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function S(M,I,W,G,X,Z,j){j===!0?i.vertexAttribIPointer(M,I,W,X,Z):i.vertexAttribPointer(M,I,W,G,X,Z)}function y(M,I,W,G){g();const X=G.attributes,Z=W.getAttributes(),j=I.defaultAttributeValues;for(const nt in Z){const Y=Z[nt];if(Y.location>=0){let ct=X[nt];if(ct===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const dt=ct.normalized,yt=ct.itemSize,Nt=t.get(ct);if(Nt===void 0)continue;const Jt=Nt.buffer,J=Nt.type,ot=Nt.bytesPerElement,_t=J===i.INT||J===i.UNSIGNED_INT||ct.gpuType===Fr;if(ct.isInterleavedBufferAttribute){const st=ct.data,bt=st.stride,Pt=ct.offset;if(st.isInstancedInterleavedBuffer){for(let wt=0;wt<Y.locationSize;wt++)m(Y.location+wt,st.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let wt=0;wt<Y.locationSize;wt++)f(Y.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let wt=0;wt<Y.locationSize;wt++)S(Y.location+wt,yt/Y.locationSize,J,dt,bt*ot,(Pt+yt/Y.locationSize*wt)*ot,_t)}else{if(ct.isInstancedBufferAttribute){for(let st=0;st<Y.locationSize;st++)m(Y.location+st,ct.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let st=0;st<Y.locationSize;st++)f(Y.location+st);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let st=0;st<Y.locationSize;st++)S(Y.location+st,yt/Y.locationSize,J,dt,yt*ot,yt/Y.locationSize*st*ot,_t)}}else if(j!==void 0){const dt=j[nt];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(Y.location,dt);break;case 3:i.vertexAttrib3fv(Y.location,dt);break;case 4:i.vertexAttrib4fv(Y.location,dt);break;default:i.vertexAttrib1fv(Y.location,dt)}}}}v()}function D(){w();for(const M in n){const I=n[M];for(const W in I){const G=I[W];for(const X in G)d(G[X].object),delete G[X];delete I[W]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const W in I){const G=I[W];for(const X in G)d(G[X].object),delete G[X];delete I[W]}delete n[M.id]}function R(M){for(const I in n){const W=n[I];if(W[M.id]===void 0)continue;const G=W[M.id];for(const X in G)d(G[X].object),delete G[X];delete W[M.id]}}function w(){T(),r=!0,o!==s&&(o=s,l(o.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:f,disableUnusedAttributes:v}}function pf(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let h=0;for(let E=0;E<u;E++)h+=d[E];e.update(h,n,1)}function c(l,d,u,p){if(u===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let E=0;E<l.length;E++)r(l[E],d[E],p[E]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,d,0,p,0,u);let E=0;for(let g=0;g<u;g++)E+=d[g]*p[g];e.update(E,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mf(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==Je&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const w=R===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==mn&&!w)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=E>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:E,maxTextureSize:g,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:D,maxSamples:C}}function gf(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Hn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const h=u.length!==0||p||n!==0||s;return s=p,n=u.length,h},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){e=d(u,p,0)},this.setState=function(u,p,h){const E=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||E===null||E.length===0||o&&!f)o?d(null):l();else{const v=o?0:n,S=v*4;let y=m.clippingState||null;c.value=y,y=d(E,p,S,h);for(let D=0;D!==S;++D)y[D]=e[D];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,p,h,E){const g=u!==null?u.length:0;let f=null;if(g!==0){if(f=c.value,E!==!0||f===null){const m=h+g*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,y=h;S!==g;++S,y+=4)r.copy(u[S]).applyMatrix4(v,a),r.normal.toArray(f,y),f[y+3]=r.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}function _f(i){let t=new WeakMap;function e(r,a){return a===er?r.mapping=Ai:a===nr&&(r.mapping=bi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===er||a===nr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Rh(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Kc extends Vc{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xi=4,Ia=[.125,.215,.35,.446,.526,.582],Xn=20,wo=new Kc,Oa=new Kt;let Co=null,Io=0,Oo=0,Po=!1;const Wn=(1+Math.sqrt(5))/2,fi=1/Wn,Pa=[new P(-Wn,fi,0),new P(Wn,fi,0),new P(-fi,0,Wn),new P(fi,0,Wn),new P(0,Wn,-fi),new P(0,Wn,fi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Co=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ua(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ba(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Io,Oo),this._renderer.xr.enabled=Po,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Qi,format:Je,colorSpace:Ii,depthBuffer:!1},s=Na(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Na(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ef(o)),this._blurMaterial=xf(o,t,e)}return s}_compileMaterial(t){const e=new U(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,n,s){const a=new ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Oa),d.toneMapping=Cn,d.autoClear=!1;const h=new Yt({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),E=new U(new z,h);let g=!1;const f=t.background;f?f.isColor&&(h.color.copy(f),t.background=null,g=!0):(h.color.copy(Oa),g=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const S=this._cubeSize;Ts(s,v*S,m>2?S:0,S,S),d.setRenderTarget(s),g&&d.render(E,a),d.render(t,a)}E.geometry.dispose(),E.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ai||t.mapping===bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ua()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ba());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new U(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ts(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,wo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Pa[(s-o-1)%Pa.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new U(this._lodPlanes[s],l),p=l.uniforms,h=this._sizeLods[n]-1,E=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*Xn-1),g=o/E,f=isFinite(o)?1+Math.floor(d*g):Xn;f>Xn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Xn}`);const m=[];let v=0;for(let R=0;R<Xn;++R){const w=R/g,T=Math.exp(-w*w/2);m.push(T),R===0?v+=T:R<f&&(v+=2*T)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=m,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:S}=this;p.dTheta.value=E,p.mipInt.value=S-n;const y=this._sizeLods[s],D=3*y*(s>S-xi?s-S+xi:0),C=4*(this._cubeSize-y);Ts(e,D,C,3*y,2*y),c.setRenderTarget(e),c.render(u,wo)}}function Ef(i){const t=[],e=[],n=[];let s=i;const o=i-xi+1+Ia.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-xi?c=Ia[r-i+xi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,p=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,E=6,g=3,f=2,m=1,v=new Float32Array(g*E*h),S=new Float32Array(f*E*h),y=new Float32Array(m*E*h);for(let C=0;C<h;C++){const R=C%3*2/3-1,w=C>2?0:-1,T=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];v.set(T,g*E*C),S.set(p,f*E*C);const M=[C,C,C,C,C,C];y.set(M,m*E*C)}const D=new De;D.setAttribute("position",new Qe(v,g)),D.setAttribute("uv",new Qe(S,f)),D.setAttribute("faceIndex",new Qe(y,m)),t.push(D),s>xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Na(i,t,e){const n=new Zn(i,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ts(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xf(i,t,e){const n=new Float32Array(Xn),s=new P(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ba(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ua(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function qr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===er||c===nr,d=c===Ai||c===bi;if(l||d){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Da(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const h=a.image;return l&&h&&h.height>0||d&&h&&s(h)?(e===null&&(e=new Da(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Sf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yf(i,t,e,n){const s={},o=new WeakMap;function r(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const E in p.attributes)t.remove(p.attributes[E]);for(const E in p.morphAttributes){const g=p.morphAttributes[E];for(let f=0,m=g.length;f<m;f++)t.remove(g[f])}p.removeEventListener("dispose",r),delete s[p.id];const h=o.get(p);h&&(t.remove(h),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const E in p)t.update(p[E],i.ARRAY_BUFFER);const h=u.morphAttributes;for(const E in h){const g=h[E];for(let f=0,m=g.length;f<m;f++)t.update(g[f],i.ARRAY_BUFFER)}}function l(u){const p=[],h=u.index,E=u.attributes.position;let g=0;if(h!==null){const v=h.array;g=h.version;for(let S=0,y=v.length;S<y;S+=3){const D=v[S+0],C=v[S+1],R=v[S+2];p.push(D,C,C,R,R,D)}}else if(E!==void 0){const v=E.array;g=E.version;for(let S=0,y=v.length/3-1;S<y;S+=3){const D=S+0,C=S+1,R=S+2;p.push(D,C,C,R,R,D)}}else return;const f=new(Nc(p)?Hc:zc)(p,1);f.version=g;const m=o.get(u);m&&t.remove(m),o.set(u,f)}function d(u){const p=o.get(u);if(p){const h=u.index;h!==null&&p.version<h.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Mf(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,h){i.drawElements(n,h,o,p*r),e.update(h,n,1)}function l(p,h,E){E!==0&&(i.drawElementsInstanced(n,h,o,p*r,E),e.update(h,n,E))}function d(p,h,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,o,p,0,E);let f=0;for(let m=0;m<E;m++)f+=h[m];e.update(f,n,1)}function u(p,h,E,g){if(E===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p.length;m++)l(p[m]/r,h[m],g[m]);else{f.multiDrawElementsInstancedWEBGL(n,h,0,o,p,0,g,0,E);let m=0;for(let v=0;v<E;v++)m+=h[v]*g[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Tf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Af(i,t,e){const n=new WeakMap,s=new ge;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var h=M;p!==void 0&&p.texture.dispose();const E=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;E===!0&&(y=1),g===!0&&(y=2),f===!0&&(y=3);let D=a.attributes.position.count*y,C=1;D>t.maxTextureSize&&(C=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const R=new Float32Array(D*C*4*u),w=new Uc(R,D,C,u);w.type=mn,w.needsUpdate=!0;const T=y*4;for(let I=0;I<u;I++){const W=m[I],G=v[I],X=S[I],Z=D*C*4*I;for(let j=0;j<W.count;j++){const nt=j*T;E===!0&&(s.fromBufferAttribute(W,j),R[Z+nt+0]=s.x,R[Z+nt+1]=s.y,R[Z+nt+2]=s.z,R[Z+nt+3]=0),g===!0&&(s.fromBufferAttribute(G,j),R[Z+nt+4]=s.x,R[Z+nt+5]=s.y,R[Z+nt+6]=s.z,R[Z+nt+7]=0),f===!0&&(s.fromBufferAttribute(X,j),R[Z+nt+8]=s.x,R[Z+nt+9]=s.y,R[Z+nt+10]=s.z,R[Z+nt+11]=X.itemSize===4?s.w:1)}}p={count:u,texture:w,size:new Wt(D,C)},n.set(a,p),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let E=0;for(let f=0;f<l.length;f++)E+=l[f];const g=a.morphTargetsRelative?1:1-E;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function bf(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Yc extends Pe{constructor(t,e,n,s,o,r,a,c,l,d=Si){if(d!==Si&&d!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Si&&(n=jn),n===void 0&&d===Li&&(n=Ri),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ve,this.minFilter=c!==void 0?c:ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $c=new Pe,Fa=new Yc(1,1),jc=new Uc,Zc=new dh,Jc=new qc,ka=[],Ga=[],za=new Float32Array(16),Ha=new Float32Array(9),Wa=new Float32Array(4);function Pi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=ka[s];if(o===void 0&&(o=new Float32Array(s),ka[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Ga[t];e===void 0&&(e=new Int32Array(t),Ga[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Cf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function If(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;Wa.set(n),i.uniformMatrix2fv(this.addr,!1,Wa),ye(e,n)}}function Of(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;Ha.set(n),i.uniformMatrix3fv(this.addr,!1,Ha),ye(e,n)}}function Pf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;za.set(n),i.uniformMatrix4fv(this.addr,!1,za),ye(e,n)}}function Df(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Uf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Ff(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Gf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function zf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Hf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Fa.compareFunction=Dc,o=Fa):o=$c,e.setTexture2D(t||o,s)}function Wf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zc,s)}function Vf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jc,s)}function qf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jc,s)}function Xf(i){switch(i){case 5126:return Rf;case 35664:return Lf;case 35665:return wf;case 35666:return Cf;case 35674:return If;case 35675:return Of;case 35676:return Pf;case 5124:case 35670:return Df;case 35667:case 35671:return Nf;case 35668:case 35672:return Bf;case 35669:case 35673:return Uf;case 5125:return Ff;case 36294:return kf;case 36295:return Gf;case 36296:return zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Wf;case 35680:case 36300:case 36308:case 36293:return Vf;case 36289:case 36303:case 36311:case 36292:return qf}}function Kf(i,t){i.uniform1fv(this.addr,t)}function Yf(i,t){const e=Pi(t,this.size,2);i.uniform2fv(this.addr,e)}function $f(i,t){const e=Pi(t,this.size,3);i.uniform3fv(this.addr,e)}function jf(i,t){const e=Pi(t,this.size,4);i.uniform4fv(this.addr,e)}function Zf(i,t){const e=Pi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jf(i,t){const e=Pi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qf(i,t){const e=Pi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tp(i,t){i.uniform1iv(this.addr,t)}function ep(i,t){i.uniform2iv(this.addr,t)}function np(i,t){i.uniform3iv(this.addr,t)}function ip(i,t){i.uniform4iv(this.addr,t)}function sp(i,t){i.uniform1uiv(this.addr,t)}function op(i,t){i.uniform2uiv(this.addr,t)}function rp(i,t){i.uniform3uiv(this.addr,t)}function ap(i,t){i.uniform4uiv(this.addr,t)}function cp(i,t,e){const n=this.cache,s=t.length,o=io(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),ye(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||$c,o[r])}function lp(i,t,e){const n=this.cache,s=t.length,o=io(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),ye(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Zc,o[r])}function hp(i,t,e){const n=this.cache,s=t.length,o=io(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),ye(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Jc,o[r])}function dp(i,t,e){const n=this.cache,s=t.length,o=io(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),ye(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||jc,o[r])}function up(i){switch(i){case 5126:return Kf;case 35664:return Yf;case 35665:return $f;case 35666:return jf;case 35674:return Zf;case 35675:return Jf;case 35676:return Qf;case 5124:case 35670:return tp;case 35667:case 35671:return ep;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return op;case 36295:return rp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return dp}}class fp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xf(e.type)}}class pp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=up(e.type)}}class mp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Va(i,t){i.seq.push(t),i.map[t.id]=t}function gp(i,t,e){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const o=Do.exec(n),r=Do.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Va(e,l===void 0?new fp(a,i,t):new pp(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new mp(a),Va(e,u)),e=u}}}class zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);gp(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function qa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _p=37297;let Ep=0;function xp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Xa=new Ht;function vp(i){Zt._getMatrix(Xa,Zt.workingColorSpace,i);const t=`mat3( ${Xa.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ka(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+xp(i.getShaderSource(t),r)}else return s}function Sp(i,t){const e=vp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yp(i,t){let e;switch(t){case Fl:e="Linear";break;case kl:e="Reinhard";break;case Gl:e="Cineon";break;case zl:e="ACESFilmic";break;case Wl:e="AgX";break;case Vl:e="Neutral";break;case Hl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const As=new P;function Mp(){Zt.getLuminanceCoefficients(As);const i=As.x.toFixed(4),t=As.y.toFixed(4),e=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xi).join(`
`)}function Ap(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Xi(i){return i!==""}function Ya(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $a(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Or(i){return i.replace(Rp,wp)}const Lp=new Map;function wp(i,t){let e=Xt[t];if(e===void 0){const n=Lp.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Or(e)}const Cp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ja(i){return i.replace(Cp,Ip)}function Ip(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Za(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Op(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Pp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case bi:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bi:t="ENVMAP_MODE_REFRACTION";break}return t}function Np(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ur:t="ENVMAP_BLENDING_MULTIPLY";break;case Bl:t="ENVMAP_BLENDING_MIX";break;case Ul:t="ENVMAP_BLENDING_ADD";break}return t}function Bp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Up(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Op(e),l=Pp(e),d=Dp(e),u=Np(e),p=Bp(e),h=Tp(e),E=Ap(o),g=s.createProgram();let f,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(Xi).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(Xi).join(`
`),m.length>0&&(m+=`
`)):(f=[Za(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xi).join(`
`),m=[Za(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Cn?yp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Sp("linearToOutputTexel",e.outputColorSpace),Mp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xi).join(`
`)),r=Or(r),r=Ya(r,e),r=$a(r,e),a=Or(a),a=Ya(a,e),a=$a(a,e),r=ja(r),a=ja(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===ha?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ha?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=v+f+r,y=v+m+a,D=qa(s,s.VERTEX_SHADER,S),C=qa(s,s.FRAGMENT_SHADER,y);s.attachShader(g,D),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(I){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(g).trim(),G=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(C).trim();let Z=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,D,C);else{const nt=Ka(s,D,"vertex"),Y=Ka(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+nt+`
`+Y)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||X==="")&&(j=!1);j&&(I.diagnostics={runnable:Z,programLog:W,vertexShader:{log:G,prefix:f},fragmentShader:{log:X,prefix:m}})}s.deleteShader(D),s.deleteShader(C),w=new zs(s,g),T=bp(s,g)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,_p)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ep++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=C,this}let Fp=0;class kp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Gp(t),e.set(t,n)),n}}class Gp{constructor(t){this.id=Fp++,this.code=t,this.usedTimes=0}}function zp(i,t,e,n,s,o,r){const a=new kc,c=new kp,l=new Set,d=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let h=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return l.add(T),T===0?"uv":`uv${T}`}function f(T,M,I,W,G){const X=W.fog,Z=G.geometry,j=T.isMeshStandardMaterial?W.environment:null,nt=(T.isMeshStandardMaterial?e:t).get(T.envMap||j),Y=nt&&nt.mapping===to?nt.image.height:null,ct=E[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=dt!==void 0?dt.length:0;let Nt=0;Z.morphAttributes.position!==void 0&&(Nt=1),Z.morphAttributes.normal!==void 0&&(Nt=2),Z.morphAttributes.color!==void 0&&(Nt=3);let Jt,J,ot,_t;if(ct){const ne=en[ct];Jt=ne.vertexShader,J=ne.fragmentShader}else Jt=T.vertexShader,J=T.fragmentShader,c.update(T),ot=c.getVertexShaderID(T),_t=c.getFragmentShaderID(T);const st=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Pt=G.isInstancedMesh===!0,wt=G.isBatchedMesh===!0,ie=!!T.map,Ot=!!T.matcap,Ft=!!nt,N=!!T.aoMap,Ee=!!T.lightMap,kt=!!T.bumpMap,Vt=!!T.normalMap,Ct=!!T.displacementMap,se=!!T.emissiveMap,It=!!T.metalnessMap,L=!!T.roughnessMap,A=T.anisotropy>0,V=T.clearcoat>0,tt=T.dispersion>0,it=T.iridescence>0,Q=T.sheen>0,Rt=T.transmission>0,ft=A&&!!T.anisotropyMap,Et=V&&!!T.clearcoatMap,jt=V&&!!T.clearcoatNormalMap,rt=V&&!!T.clearcoatRoughnessMap,xt=it&&!!T.iridescenceMap,Dt=it&&!!T.iridescenceThicknessMap,Bt=Q&&!!T.sheenColorMap,vt=Q&&!!T.sheenRoughnessMap,$t=!!T.specularMap,qt=!!T.specularColorMap,ae=!!T.specularIntensityMap,B=Rt&&!!T.transmissionMap,ut=Rt&&!!T.thicknessMap,$=!!T.gradientMap,et=!!T.alphaMap,gt=T.alphaTest>0,pt=!!T.alphaHash,Gt=!!T.extensions;let pe=Cn;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Re={shaderID:ct,shaderType:T.type,shaderName:T.name,vertexShader:Jt,fragmentShader:J,defines:T.defines,customVertexShaderID:ot,customFragmentShaderID:_t,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:wt,batchingColor:wt&&G._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&G.instanceColor!==null,instancingMorph:Pt&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ii,alphaToCoverage:!!T.alphaToCoverage,map:ie,matcap:Ot,envMap:Ft,envMapMode:Ft&&nt.mapping,envMapCubeUVHeight:Y,aoMap:N,lightMap:Ee,bumpMap:kt,normalMap:Vt,displacementMap:p&&Ct,emissiveMap:se,normalMapObjectSpace:Vt&&T.normalMapType===Yl,normalMapTangentSpace:Vt&&T.normalMapType===Pc,metalnessMap:It,roughnessMap:L,anisotropy:A,anisotropyMap:ft,clearcoat:V,clearcoatMap:Et,clearcoatNormalMap:jt,clearcoatRoughnessMap:rt,dispersion:tt,iridescence:it,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:Q,sheenColorMap:Bt,sheenRoughnessMap:vt,specularMap:$t,specularColorMap:qt,specularIntensityMap:ae,transmission:Rt,transmissionMap:B,thicknessMap:ut,gradientMap:$,opaque:T.transparent===!1&&T.blending===vi&&T.alphaToCoverage===!1,alphaMap:et,alphaTest:gt,alphaHash:pt,combine:T.combine,mapUv:ie&&g(T.map.channel),aoMapUv:N&&g(T.aoMap.channel),lightMapUv:Ee&&g(T.lightMap.channel),bumpMapUv:kt&&g(T.bumpMap.channel),normalMapUv:Vt&&g(T.normalMap.channel),displacementMapUv:Ct&&g(T.displacementMap.channel),emissiveMapUv:se&&g(T.emissiveMap.channel),metalnessMapUv:It&&g(T.metalnessMap.channel),roughnessMapUv:L&&g(T.roughnessMap.channel),anisotropyMapUv:ft&&g(T.anisotropyMap.channel),clearcoatMapUv:Et&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:jt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:vt&&g(T.sheenRoughnessMap.channel),specularMapUv:$t&&g(T.specularMap.channel),specularColorMapUv:qt&&g(T.specularColorMap.channel),specularIntensityMapUv:ae&&g(T.specularIntensityMap.channel),transmissionMapUv:B&&g(T.transmissionMap.channel),thicknessMapUv:ut&&g(T.thicknessMap.channel),alphaMapUv:et&&g(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Vt||A),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(ie||et),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Nt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ie&&T.map.isVideoTexture===!0&&Zt.getTransfer(T.map.colorSpace)===oe,decodeVideoTextureEmissive:se&&T.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(T.emissiveMap.colorSpace)===oe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===nn,flipSided:T.side===Ue,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Gt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&T.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function m(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)M.push(I),M.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(v(M,T),S(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function v(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function S(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const M=E[T.type];let I;if(M){const W=en[M];I=Mh.clone(W.uniforms)}else I=T.uniforms;return I}function D(T,M){let I;for(let W=0,G=d.length;W<G;W++){const X=d[W];if(X.cacheKey===M){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Up(i,M,T,o),d.push(I)),I}function C(T){if(--T.usedTimes===0){const M=d.indexOf(T);d[M]=d[d.length-1],d.pop(),T.destroy()}}function R(T){c.remove(T)}function w(){c.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:D,releaseProgram:C,releaseShaderCache:R,programs:d,dispose:w}}function Hp(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Wp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ja(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qa(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,p,h,E,g,f){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:h,groupOrder:E,renderOrder:u.renderOrder,z:g,group:f},i[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=h,m.groupOrder=E,m.renderOrder=u.renderOrder,m.z=g,m.group=f),t++,m}function a(u,p,h,E,g,f){const m=r(u,p,h,E,g,f);h.transmission>0?n.push(m):h.transparent===!0?s.push(m):e.push(m)}function c(u,p,h,E,g,f){const m=r(u,p,h,E,g,f);h.transmission>0?n.unshift(m):h.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,p){e.length>1&&e.sort(u||Wp),n.length>1&&n.sort(p||Ja),s.length>1&&s.sort(p||Ja)}function d(){for(let u=t,p=i.length;u<p;u++){const h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Vp(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Qa,i.set(n,[r])):s>=o.length?(r=new Qa,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function qp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Kt};break;case"SpotLight":e={position:new P,direction:new P,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Xp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Kp=0;function Yp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $p(i){const t=new qp,e=Xp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,o=new ue,r=new ue;function a(l){let d=0,u=0,p=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let h=0,E=0,g=0,f=0,m=0,v=0,S=0,y=0,D=0,C=0,R=0;l.sort(Yp);for(let T=0,M=l.length;T<M;T++){const I=l[T],W=I.color,G=I.intensity,X=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=W.r*G,u+=W.g*G,p+=W.b*G;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],G);R++}else if(I.isDirectionalLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const nt=I.shadow,Y=e.get(I);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,n.directionalShadow[h]=Y,n.directionalShadowMap[h]=Z,n.directionalShadowMatrix[h]=I.shadow.matrix,v++}n.directional[h]=j,h++}else if(I.isSpotLight){const j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(W).multiplyScalar(G),j.distance=X,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[g]=j;const nt=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,nt.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[g]=nt.matrix,I.castShadow){const Y=e.get(I);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=Z,y++}g++}else if(I.isRectAreaLight){const j=t.get(I);j.color.copy(W).multiplyScalar(G),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[f]=j,f++}else if(I.isPointLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){const nt=I.shadow,Y=e.get(I);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,Y.shadowCameraNear=nt.camera.near,Y.shadowCameraFar=nt.camera.far,n.pointShadow[E]=Y,n.pointShadowMap[E]=Z,n.pointShadowMatrix[E]=I.shadow.matrix,S++}n.point[E]=j,E++}else if(I.isHemisphereLight){const j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(G),j.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[m]=j,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;const w=n.hash;(w.directionalLength!==h||w.pointLength!==E||w.spotLength!==g||w.rectAreaLength!==f||w.hemiLength!==m||w.numDirectionalShadows!==v||w.numPointShadows!==S||w.numSpotShadows!==y||w.numSpotMaps!==D||w.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=f,n.point.length=E,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,w.directionalLength=h,w.pointLength=E,w.spotLength=g,w.rectAreaLength=f,w.hemiLength=m,w.numDirectionalShadows=v,w.numPointShadows=S,w.numSpotShadows=y,w.numSpotMaps=D,w.numLightProbes=R,n.version=Kp++)}function c(l,d){let u=0,p=0,h=0,E=0,g=0;const f=d.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const S=l[m];if(S.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),u++}else if(S.isSpotLight){const y=n.spot[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),h++}else if(S.isRectAreaLight){const y=n.rectArea[E];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),r.identity(),o.copy(S.matrixWorld),o.premultiply(f),r.extractRotation(o),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),E++}else if(S.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(f),g++}}}return{setup:a,setupView:c,state:n}}function tc(i){const t=new $p(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function jp(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new tc(i),t.set(s,[a])):o>=r.length?(a=new tc(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Zp extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jp extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function em(i,t,e){let n=new Vr;const s=new Wt,o=new Wt,r=new ge,a=new Zp({depthPacking:Kl}),c=new Jp,l={},d=e.maxTextureSize,u={[On]:Ue,[Ue]:On,[nn]:nn},p=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Qp,fragmentShader:tm}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const E=new De;E.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new U(E,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let m=this.type;this.render=function(C,R,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;const T=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(wn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const G=m!==pn&&this.type===pn,X=m===pn&&this.type!==pn;for(let Z=0,j=C.length;Z<j;Z++){const nt=C[Z],Y=nt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ct=Y.getFrameExtents();if(s.multiply(ct),o.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ct.x),s.x=o.x*ct.x,Y.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ct.y),s.y=o.y*ct.y,Y.mapSize.y=o.y)),Y.map===null||G===!0||X===!0){const yt=this.type!==pn?{minFilter:ve,magFilter:ve}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Zn(s.x,s.y,yt),Y.map.texture.name=nt.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const dt=Y.getViewportCount();for(let yt=0;yt<dt;yt++){const Nt=Y.getViewport(yt);r.set(o.x*Nt.x,o.y*Nt.y,o.x*Nt.z,o.y*Nt.w),W.viewport(r),Y.updateMatrices(nt,yt),n=Y.getFrustum(),y(R,w,Y.camera,nt,this.type)}Y.isPointLightShadow!==!0&&this.type===pn&&v(Y,w),Y.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(T,M,I)};function v(C,R){const w=t.update(g);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Zn(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,w,p,g,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,w,h,g,null)}function S(C,R,w,T){let M=null;const I=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)M=I;else if(M=w.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const W=M.uuid,G=R.uuid;let X=l[W];X===void 0&&(X={},l[W]=X);let Z=X[G];Z===void 0&&(Z=M.clone(),X[G]=Z,R.addEventListener("dispose",D)),M=Z}if(M.visible=R.visible,M.wireframe=R.wireframe,T===pn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const W=i.properties.get(M);W.light=w}return M}function y(C,R,w,T,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===pn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const G=t.update(C),X=C.material;if(Array.isArray(X)){const Z=G.groups;for(let j=0,nt=Z.length;j<nt;j++){const Y=Z[j],ct=X[Y.materialIndex];if(ct&&ct.visible){const dt=S(C,ct,T,M);C.onBeforeShadow(i,C,R,w,G,dt,Y),i.renderBufferDirect(w,null,G,dt,C,Y),C.onAfterShadow(i,C,R,w,G,dt,Y)}}}else if(X.visible){const Z=S(C,X,T,M);C.onBeforeShadow(i,C,R,w,G,Z,null),i.renderBufferDirect(w,null,G,Z,C,null),C.onAfterShadow(i,C,R,w,G,Z,null)}}const W=C.children;for(let G=0,X=W.length;G<X;G++)y(W[G],R,w,T,M)}function D(C){C.target.removeEventListener("dispose",D);for(const w in l){const T=l[w],M=C.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const nm={[Yo]:$o,[jo]:Qo,[Zo]:tr,[Ti]:Jo,[$o]:Yo,[Qo]:jo,[tr]:Zo,[Jo]:Ti};function im(i,t){function e(){let B=!1;const ut=new ge;let $=null;const et=new ge(0,0,0,0);return{setMask:function(gt){$!==gt&&!B&&(i.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){B=gt},setClear:function(gt,pt,Gt,pe,Re){Re===!0&&(gt*=pe,pt*=pe,Gt*=pe),ut.set(gt,pt,Gt,pe),et.equals(ut)===!1&&(i.clearColor(gt,pt,Gt,pe),et.copy(ut))},reset:function(){B=!1,$=null,et.set(-1,0,0,0)}}}function n(){let B=!1,ut=!1,$=null,et=null,gt=null;return{setReversed:function(pt){if(ut!==pt){const Gt=t.get("EXT_clip_control");ut?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const pe=gt;gt=null,this.setClear(pe)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?st(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(pt){$!==pt&&!B&&(i.depthMask(pt),$=pt)},setFunc:function(pt){if(ut&&(pt=nm[pt]),et!==pt){switch(pt){case Yo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case tr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=pt}},setLocked:function(pt){B=pt},setClear:function(pt){gt!==pt&&(ut&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){B=!1,$=null,et=null,gt=null,ut=!1}}}function s(){let B=!1,ut=null,$=null,et=null,gt=null,pt=null,Gt=null,pe=null,Re=null;return{setTest:function(ne){B||(ne?st(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(ne){ut!==ne&&!B&&(i.stencilMask(ne),ut=ne)},setFunc:function(ne,Ke,an){($!==ne||et!==Ke||gt!==an)&&(i.stencilFunc(ne,Ke,an),$=ne,et=Ke,gt=an)},setOp:function(ne,Ke,an){(pt!==ne||Gt!==Ke||pe!==an)&&(i.stencilOp(ne,Ke,an),pt=ne,Gt=Ke,pe=an)},setLocked:function(ne){B=ne},setClear:function(ne){Re!==ne&&(i.clearStencil(ne),Re=ne)},reset:function(){B=!1,ut=null,$=null,et=null,gt=null,pt=null,Gt=null,pe=null,Re=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let d={},u={},p=new WeakMap,h=[],E=null,g=!1,f=null,m=null,v=null,S=null,y=null,D=null,C=null,R=new Kt(0,0,0),w=0,T=!1,M=null,I=null,W=null,G=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,nt=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),j=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),j=nt>=2);let ct=null,dt={};const yt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Jt=new ge().fromArray(yt),J=new ge().fromArray(Nt);function ot(B,ut,$,et){const gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(B,pt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<$;Gt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ut+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}const _t={};_t[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),st(i.DEPTH_TEST),r.setFunc(Ti),kt(!1),Vt(oa),st(i.CULL_FACE),N(wn);function st(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function bt(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Pt(B,ut){return u[B]!==ut?(i.bindFramebuffer(B,ut),u[B]=ut,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function wt(B,ut){let $=h,et=!1;if(B){$=p.get(ut),$===void 0&&($=[],p.set(ut,$));const gt=B.textures;if($.length!==gt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Gt=gt.length;pt<Gt;pt++)$[pt]=i.COLOR_ATTACHMENT0+pt;$.length=gt.length,et=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,et=!0);et&&i.drawBuffers($)}function ie(B){return E!==B?(i.useProgram(B),E=B,!0):!1}const Ot={[qn]:i.FUNC_ADD,[xl]:i.FUNC_SUBTRACT,[vl]:i.FUNC_REVERSE_SUBTRACT};Ot[Sl]=i.MIN,Ot[yl]=i.MAX;const Ft={[Ml]:i.ZERO,[Tl]:i.ONE,[Al]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[Il]:i.SRC_ALPHA_SATURATE,[wl]:i.DST_COLOR,[Rl]:i.DST_ALPHA,[bl]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Cl]:i.ONE_MINUS_DST_COLOR,[Ll]:i.ONE_MINUS_DST_ALPHA,[Ol]:i.CONSTANT_COLOR,[Pl]:i.ONE_MINUS_CONSTANT_COLOR,[Dl]:i.CONSTANT_ALPHA,[Nl]:i.ONE_MINUS_CONSTANT_ALPHA};function N(B,ut,$,et,gt,pt,Gt,pe,Re,ne){if(B===wn){g===!0&&(bt(i.BLEND),g=!1);return}if(g===!1&&(st(i.BLEND),g=!0),B!==El){if(B!==f||ne!==T){if((m!==qn||y!==qn)&&(i.blendEquation(i.FUNC_ADD),m=qn,y=qn),ne)switch(B){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFunc(i.ONE,i.ONE);break;case aa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ca:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case aa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ca:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,S=null,D=null,C=null,R.set(0,0,0),w=0,f=B,T=ne}return}gt=gt||ut,pt=pt||$,Gt=Gt||et,(ut!==m||gt!==y)&&(i.blendEquationSeparate(Ot[ut],Ot[gt]),m=ut,y=gt),($!==v||et!==S||pt!==D||Gt!==C)&&(i.blendFuncSeparate(Ft[$],Ft[et],Ft[pt],Ft[Gt]),v=$,S=et,D=pt,C=Gt),(pe.equals(R)===!1||Re!==w)&&(i.blendColor(pe.r,pe.g,pe.b,Re),R.copy(pe),w=Re),f=B,T=!1}function Ee(B,ut){B.side===nn?bt(i.CULL_FACE):st(i.CULL_FACE);let $=B.side===Ue;ut&&($=!$),kt($),B.blending===vi&&B.transparent===!1?N(wn):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const et=B.stencilWrite;a.setTest(et),et&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),se(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function Vt(B){B!==ml?(st(i.CULL_FACE),B!==I&&(B===oa?i.cullFace(i.BACK):B===gl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),I=B}function Ct(B){B!==W&&(j&&i.lineWidth(B),W=B)}function se(B,ut,$){B?(st(i.POLYGON_OFFSET_FILL),(G!==ut||X!==$)&&(i.polygonOffset(ut,$),G=ut,X=$)):bt(i.POLYGON_OFFSET_FILL)}function It(B){B?st(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function L(B){B===void 0&&(B=i.TEXTURE0+Z-1),ct!==B&&(i.activeTexture(B),ct=B)}function A(B,ut,$){$===void 0&&(ct===null?$=i.TEXTURE0+Z-1:$=ct);let et=dt[$];et===void 0&&(et={type:void 0,texture:void 0},dt[$]=et),(et.type!==B||et.texture!==ut)&&(ct!==$&&(i.activeTexture($),ct=$),i.bindTexture(B,ut||_t[B]),et.type=B,et.texture=ut)}function V(){const B=dt[ct];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(B){Jt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Jt.copy(B))}function vt(B){J.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function $t(B,ut){let $=l.get(ut);$===void 0&&($=new WeakMap,l.set(ut,$));let et=$.get(B);et===void 0&&(et=i.getUniformBlockIndex(ut,B.name),$.set(B,et))}function qt(B,ut){const et=l.get(ut).get(B);c.get(ut)!==et&&(i.uniformBlockBinding(ut,et,B.__bindingPointIndex),c.set(ut,et))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ct=null,dt={},u={},p=new WeakMap,h=[],E=null,g=!1,f=null,m=null,v=null,S=null,y=null,D=null,C=null,R=new Kt(0,0,0),w=0,T=!1,M=null,I=null,W=null,G=null,X=null,Jt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:st,disable:bt,bindFramebuffer:Pt,drawBuffers:wt,useProgram:ie,setBlending:N,setMaterial:Ee,setFlipSided:kt,setCullFace:Vt,setLineWidth:Ct,setPolygonOffset:se,setScissorTest:It,activeTexture:L,bindTexture:A,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:xt,texImage3D:Dt,updateUBOMapping:$t,uniformBlockBinding:qt,texStorage2D:jt,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:Rt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Et,scissor:Bt,viewport:vt,reset:ae}}function ec(i,t,e,n){const s=sm(n);switch(e){case bc:return i*t;case Lc:return i*t;case wc:return i*t*2;case Cc:return i*t/s.components*s.byteLength;case zr:return i*t/s.components*s.byteLength;case Ic:return i*t*2/s.components*s.byteLength;case Hr:return i*t*2/s.components*s.byteLength;case Rc:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case Wr:return i*t*4/s.components*s.byteLength;case Ns:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case or:case ar:return Math.max(i,16)*Math.max(t,8)/4;case sr:case rr:return Math.max(i,8)*Math.max(t,8)/2;case cr:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ur:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _r:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Er:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ks:case Ar:case br:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oc:case Rr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lr:case wr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(i){switch(i){case xn:case Mc:return{byteLength:1,components:1};case Zi:case Tc:case Qi:return{byteLength:2,components:1};case kr:case Gr:return{byteLength:2,components:4};case jn:case Fr:case mn:return{byteLength:4,components:1};case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function om(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,d=new WeakMap;let u;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,A){return h?new OffscreenCanvas(L,A):Ys("canvas")}function g(L,A,V){let tt=1;const it=It(L);if((it.width>V||it.height>V)&&(tt=V/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(tt*it.width),Rt=Math.floor(tt*it.height);u===void 0&&(u=E(Q,Rt));const ft=A?E(Q,Rt):u;return ft.width=Q,ft.height=Rt,ft.getContext("2d").drawImage(L,0,0,Q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Rt+")."),ft}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function f(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,A,V,tt,it=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=A;if(A===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),A===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),A===i.RGBA){const Rt=it?eo:Zt.getTransfer(tt);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Rt===oe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(L,A){let V;return L?A===null||A===jn||A===Ri?V=i.DEPTH24_STENCIL8:A===mn?V=i.DEPTH32F_STENCIL8:A===Zi&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jn||A===Ri?V=i.DEPTH_COMPONENT24:A===mn?V=i.DEPTH_COMPONENT32F:A===Zi&&(V=i.DEPTH_COMPONENT16),V}function D(L,A){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==ve&&L.minFilter!==on?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function C(L){const A=L.target;A.removeEventListener("dispose",C),w(A),A.isVideoTexture&&d.delete(A)}function R(L){const A=L.target;A.removeEventListener("dispose",R),M(A)}function w(L){const A=n.get(L);if(A.__webglInit===void 0)return;const V=L.source,tt=p.get(V);if(tt){const it=tt[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&T(L),Object.keys(tt).length===0&&p.delete(V)}n.remove(L)}function T(L){const A=n.get(L);i.deleteTexture(A.__webglTexture);const V=L.source,tt=p.get(V);delete tt[A.__cacheKey],r.memory.textures--}function M(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let it=0;it<A.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[tt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const V=L.textures;for(let tt=0,it=V.length;tt<it;tt++){const Q=n.get(V[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(V[tt])}n.remove(L)}let I=0;function W(){I=0}function G(){const L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function X(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function Z(L,A){const V=n.get(L);if(L.isVideoTexture&&Ct(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,L,A);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function j(L,A){const V=n.get(L);if(L.version>0&&V.__version!==L.version){J(V,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function nt(L,A){const V=n.get(L);if(L.version>0&&V.__version!==L.version){J(V,L,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function Y(L,A){const V=n.get(L);if(L.version>0&&V.__version!==L.version){ot(V,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}const ct={[ji]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},dt={[ve]:i.NEAREST,[ql]:i.NEAREST_MIPMAP_NEAREST,[os]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},yt={[$l]:i.NEVER,[eh]:i.ALWAYS,[jl]:i.LESS,[Dc]:i.LEQUAL,[Zl]:i.EQUAL,[th]:i.GEQUAL,[Jl]:i.GREATER,[Ql]:i.NOTEQUAL};function Nt(L,A){if(A.type===mn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===on||A.magFilter===ro||A.magFilter===os||A.magFilter===$n||A.minFilter===on||A.minFilter===ro||A.minFilter===os||A.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ct[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ct[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ct[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,dt[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,dt[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,yt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ve||A.minFilter!==os&&A.minFilter!==$n||A.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Jt(L,A){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C));const tt=A.source;let it=p.get(tt);it===void 0&&(it={},p.set(tt,it));const Q=X(A);if(Q!==L.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),it[Q].usedTimes++;const Rt=it[L.__cacheKey];Rt!==void 0&&(it[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&T(A)),L.__cacheKey=Q,L.__webglTexture=it[Q].texture}return V}function J(L,A,V){let tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=i.TEXTURE_3D);const it=Jt(L,A),Q=A.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+V);const Rt=n.get(Q);if(Q.version!==Rt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const ft=Zt.getPrimaries(Zt.workingColorSpace),Et=A.colorSpace===Ln?null:Zt.getPrimaries(A.colorSpace),jt=A.colorSpace===Ln||ft===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let rt=g(A.image,!1,s.maxTextureSize);rt=se(A,rt);const xt=o.convert(A.format,A.colorSpace),Dt=o.convert(A.type);let Bt=S(A.internalFormat,xt,Dt,A.colorSpace,A.isVideoTexture);Nt(tt,A);let vt;const $t=A.mipmaps,qt=A.isVideoTexture!==!0,ae=Rt.__version===void 0||it===!0,B=Q.dataReady,ut=D(A,rt);if(A.isDepthTexture)Bt=y(A.format===Li,A.type),ae&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Bt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,xt,Dt,null));else if(A.isDataTexture)if($t.length>0){qt&&ae&&e.texStorage2D(i.TEXTURE_2D,ut,Bt,$t[0].width,$t[0].height);for(let $=0,et=$t.length;$<et;$++)vt=$t[$],qt?B&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,vt.width,vt.height,xt,Dt,vt.data):e.texImage2D(i.TEXTURE_2D,$,Bt,vt.width,vt.height,0,xt,Dt,vt.data);A.generateMipmaps=!1}else qt?(ae&&e.texStorage2D(i.TEXTURE_2D,ut,Bt,rt.width,rt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,xt,Dt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,xt,Dt,rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){qt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Bt,$t[0].width,$t[0].height,rt.depth);for(let $=0,et=$t.length;$<et;$++)if(vt=$t[$],A.format!==Je)if(xt!==null)if(qt){if(B)if(A.layerUpdates.size>0){const gt=ec(vt.width,vt.height,A.format,A.type);for(const pt of A.layerUpdates){const Gt=vt.data.subarray(pt*gt/vt.data.BYTES_PER_ELEMENT,(pt+1)*gt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,pt,vt.width,vt.height,1,xt,Gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,vt.width,vt.height,rt.depth,xt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Bt,vt.width,vt.height,rt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,vt.width,vt.height,rt.depth,xt,Dt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Bt,vt.width,vt.height,rt.depth,0,xt,Dt,vt.data)}else{qt&&ae&&e.texStorage2D(i.TEXTURE_2D,ut,Bt,$t[0].width,$t[0].height);for(let $=0,et=$t.length;$<et;$++)vt=$t[$],A.format!==Je?xt!==null?qt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Bt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?B&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,vt.width,vt.height,xt,Dt,vt.data):e.texImage2D(i.TEXTURE_2D,$,Bt,vt.width,vt.height,0,xt,Dt,vt.data)}else if(A.isDataArrayTexture)if(qt){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Bt,rt.width,rt.height,rt.depth),B)if(A.layerUpdates.size>0){const $=ec(rt.width,rt.height,A.format,A.type);for(const et of A.layerUpdates){const gt=rt.data.subarray(et*$/rt.data.BYTES_PER_ELEMENT,(et+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,xt,Dt,gt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,xt,Dt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,rt.width,rt.height,rt.depth,0,xt,Dt,rt.data);else if(A.isData3DTexture)qt?(ae&&e.texStorage3D(i.TEXTURE_3D,ut,Bt,rt.width,rt.height,rt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,xt,Dt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,rt.width,rt.height,rt.depth,0,xt,Dt,rt.data);else if(A.isFramebufferTexture){if(ae)if(qt)e.texStorage2D(i.TEXTURE_2D,ut,Bt,rt.width,rt.height);else{let $=rt.width,et=rt.height;for(let gt=0;gt<ut;gt++)e.texImage2D(i.TEXTURE_2D,gt,Bt,$,et,0,xt,Dt,null),$>>=1,et>>=1}}else if($t.length>0){if(qt&&ae){const $=It($t[0]);e.texStorage2D(i.TEXTURE_2D,ut,Bt,$.width,$.height)}for(let $=0,et=$t.length;$<et;$++)vt=$t[$],qt?B&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,xt,Dt,vt):e.texImage2D(i.TEXTURE_2D,$,Bt,xt,Dt,vt);A.generateMipmaps=!1}else if(qt){if(ae){const $=It(rt);e.texStorage2D(i.TEXTURE_2D,ut,Bt,$.width,$.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,xt,Dt,rt);f(A)&&m(tt),Rt.__version=Q.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ot(L,A,V){if(A.image.length!==6)return;const tt=Jt(L,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const Q=n.get(it);if(it.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const Rt=Zt.getPrimaries(Zt.workingColorSpace),ft=A.colorSpace===Ln?null:Zt.getPrimaries(A.colorSpace),Et=A.colorSpace===Ln||Rt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const jt=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,xt=[];for(let et=0;et<6;et++)!jt&&!rt?xt[et]=g(A.image[et],!0,s.maxCubemapSize):xt[et]=rt?A.image[et].image:A.image[et],xt[et]=se(A,xt[et]);const Dt=xt[0],Bt=o.convert(A.format,A.colorSpace),vt=o.convert(A.type),$t=S(A.internalFormat,Bt,vt,A.colorSpace),qt=A.isVideoTexture!==!0,ae=Q.__version===void 0||tt===!0,B=it.dataReady;let ut=D(A,Dt);Nt(i.TEXTURE_CUBE_MAP,A);let $;if(jt){qt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,$t,Dt.width,Dt.height);for(let et=0;et<6;et++){$=xt[et].mipmaps;for(let gt=0;gt<$.length;gt++){const pt=$[gt];A.format!==Je?Bt!==null?qt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,pt.width,pt.height,Bt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,$t,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,pt.width,pt.height,Bt,vt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,$t,pt.width,pt.height,0,Bt,vt,pt.data)}}}else{if($=A.mipmaps,qt&&ae){$.length>0&&ut++;const et=It(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,$t,et.width,et.height)}for(let et=0;et<6;et++)if(rt){qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,xt[et].width,xt[et].height,Bt,vt,xt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,xt[et].width,xt[et].height,0,Bt,vt,xt[et].data);for(let gt=0;gt<$.length;gt++){const Gt=$[gt].image[et].image;qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,Gt.width,Gt.height,Bt,vt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,$t,Gt.width,Gt.height,0,Bt,vt,Gt.data)}}else{qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,vt,xt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,Bt,vt,xt[et]);for(let gt=0;gt<$.length;gt++){const pt=$[gt];qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,Bt,vt,pt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,$t,Bt,vt,pt.image[et])}}}f(A)&&m(i.TEXTURE_CUBE_MAP),Q.__version=it.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function _t(L,A,V,tt,it,Q){const Rt=o.convert(V.format,V.colorSpace),ft=o.convert(V.type),Et=S(V.internalFormat,Rt,ft,V.colorSpace),jt=n.get(A),rt=n.get(V);if(rt.__renderTarget=A,!jt.__hasExternalTextures){const xt=Math.max(1,A.width>>Q),Dt=Math.max(1,A.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Et,xt,Dt,A.depth,0,Rt,ft,null):e.texImage2D(it,Q,Et,xt,Dt,0,Rt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,rt.__webglTexture,0,kt(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,rt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(L,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){const tt=A.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,Q=y(A.stencilBuffer,it),Rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=kt(A);Vt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Q,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{const tt=A.textures;for(let it=0;it<tt.length;it++){const Q=tt[it],Rt=o.convert(Q.format,Q.colorSpace),ft=o.convert(Q.type),Et=S(Q.internalFormat,Rt,ft,Q.colorSpace),jt=kt(A);V&&Vt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Et,A.width,A.height):Vt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(A.depthTexture);tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z(A.depthTexture,0);const it=tt.__webglTexture,Q=kt(A);if(A.depthTexture.format===Si)Vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===Li)Vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Pt(L){const A=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){const it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=tt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");bt(A.__webglFramebuffer,L)}else if(V){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=i.createRenderbuffer(),st(A.__webglDepthbuffer[tt],L,!1);else{const it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),st(A.__webglDepthbuffer,L,!1);else{const tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(L,A,V){const tt=n.get(L);A!==void 0&&_t(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Pt(L)}function ie(L){const A=L.texture,V=n.get(L),tt=n.get(A);L.addEventListener("dispose",R);const it=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=A.version,r.memory.textures++),Q){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let Et=0;Et<A.mipmaps.length;Et++)V.__webglFramebuffer[ft][Et]=i.createFramebuffer()}else V.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)V.__webglFramebuffer[ft]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ft=0,Et=it.length;ft<Et;ft++){const jt=n.get(it[ft]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&Vt(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){const Et=it[ft];V.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);const jt=o.convert(Et.format,Et.colorSpace),rt=o.convert(Et.type),xt=S(Et.internalFormat,jt,rt,Et.colorSpace,L.isXRRenderTarget===!0),Dt=kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,xt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),st(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)_t(V.__webglFramebuffer[ft][Et],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Et);else _t(V.__webglFramebuffer[ft],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);f(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ft=0,Et=it.length;ft<Et;ft++){const jt=it[ft],rt=n.get(jt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Nt(i.TEXTURE_2D,jt),_t(V.__webglFramebuffer,L,jt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),f(jt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,tt.__webglTexture),Nt(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)_t(V.__webglFramebuffer[Et],L,A,i.COLOR_ATTACHMENT0,ft,Et);else _t(V.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,ft,0);f(A)&&m(ft),e.unbindTexture()}L.depthBuffer&&Pt(L)}function Ot(L){const A=L.textures;for(let V=0,tt=A.length;V<tt;V++){const it=A[V];if(f(it)){const Q=v(L),Rt=n.get(it).__webglTexture;e.bindTexture(Q,Rt),m(Q),e.unbindTexture()}}}const Ft=[],N=[];function Ee(L){if(L.samples>0){if(Vt(L)===!1){const A=L.textures,V=L.width,tt=L.height;let it=i.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),ft=A.length>1;if(ft)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const jt=n.get(A[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,it,i.NEAREST),c===!0&&(Ft.length=0,N.length=0,Ft.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ft.push(Q),N.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const jt=n.get(A[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function kt(L){return Math.min(s.maxSamples,L.samples)}function Vt(L){const A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(L){const A=r.render.frame;d.get(L)!==A&&(d.set(L,A),L.update())}function se(L,A){const V=L.colorSpace,tt=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ii&&V!==Ln&&(Zt.getTransfer(V)===oe?(tt!==Je||it!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function It(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=j,this.setTexture3D=nt,this.setTextureCube=Y,this.rebindTextures=wt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Vt}function rm(i,t){function e(n,s=Ln){let o;const r=Zt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===kr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===Fr)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Rc)return i.RGB;if(n===Je)return i.RGBA;if(n===Lc)return i.LUMINANCE;if(n===wc)return i.LUMINANCE_ALPHA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===zr)return i.RED_INTEGER;if(n===Ic)return i.RG;if(n===Hr)return i.RG_INTEGER;if(n===Wr)return i.RGBA_INTEGER;if(n===Ns||n===Bs||n===Us||n===Fs)if(r===oe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ns)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ns)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sr||n===or||n===rr||n===ar)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===sr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===or)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ar)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cr||n===lr||n===hr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===cr||n===lr)return r===oe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===hr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dr||n===ur||n===fr||n===pr||n===mr||n===gr||n===_r||n===Er||n===xr||n===vr||n===Sr||n===yr||n===Mr||n===Tr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===dr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ur)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_r)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Er)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tr)return r===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ks||n===Ar||n===br)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ks)return r===oe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ar)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===br)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Rr||n===Lr||n===wr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ks)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Rr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class am extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class St extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cm={type:"move"};class No{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const g of t.hand.values()){const f=e.getJointPose(g,n),m=this._getHandJoint(l,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=d.position.distanceTo(u.position),h=.02,E=.005;l.inputState.pinching&&p>h+E?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-E&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hm=`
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

}`;class dm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Pe,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pn({vertexShader:lm,fragmentShader:hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class um extends Oi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,u=null,p=null,h=null,E=null;const g=new dm,f=e.getContextAttributes();let m=null,v=null;const S=[],y=[],D=new Wt;let C=null;const R=new ze;R.viewport=new ge;const w=new ze;w.viewport=new ge;const T=[R,w],M=new am;let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=S[J];return ot===void 0&&(ot=new No,S[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=S[J];return ot===void 0&&(ot=new No,S[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=S[J];return ot===void 0&&(ot=new No,S[J]=ot),ot.getHandSpace()};function G(J){const ot=y.indexOf(J.inputSource);if(ot===-1)return;const _t=S[ot];_t!==void 0&&(_t.update(J.inputSource,J.frame,l||r),_t.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<S.length;J++){const ot=y[J];ot!==null&&(y[J]=null,S[J].disconnect(ot))}I=null,W=null,g.reset(),t.setRenderTarget(m),h=null,p=null,u=null,s=null,v=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return u},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),f.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const ot={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Zn(h.framebufferWidth,h.framebufferHeight,{format:Je,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let ot=null,_t=null,st=null;f.depth&&(st=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=f.stencil?Li:Si,_t=f.stencil?Ri:jn);const bt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:o};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Zn(p.textureWidth,p.textureHeight,{format:Je,type:xn,depthTexture:new Yc(p.textureWidth,p.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(J){for(let ot=0;ot<J.removed.length;ot++){const _t=J.removed[ot],st=y.indexOf(_t);st>=0&&(y[st]=null,S[st].disconnect(_t))}for(let ot=0;ot<J.added.length;ot++){const _t=J.added[ot];let st=y.indexOf(_t);if(st===-1){for(let Pt=0;Pt<S.length;Pt++)if(Pt>=y.length){y.push(_t),st=Pt;break}else if(y[Pt]===null){y[Pt]=_t,st=Pt;break}if(st===-1)break}const bt=S[st];bt&&bt.connect(_t)}}const j=new P,nt=new P;function Y(J,ot,_t){j.setFromMatrixPosition(ot.matrixWorld),nt.setFromMatrixPosition(_t.matrixWorld);const st=j.distanceTo(nt),bt=ot.projectionMatrix.elements,Pt=_t.projectionMatrix.elements,wt=bt[14]/(bt[10]-1),ie=bt[14]/(bt[10]+1),Ot=(bt[9]+1)/bt[5],Ft=(bt[9]-1)/bt[5],N=(bt[8]-1)/bt[0],Ee=(Pt[8]+1)/Pt[0],kt=wt*N,Vt=wt*Ee,Ct=st/(-N+Ee),se=Ct*-N;if(ot.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(se),J.translateZ(Ct),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),bt[10]===-1)J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const It=wt+Ct,L=ie+Ct,A=kt-se,V=Vt+(st-se),tt=Ot*ie/L*It,it=Ft*ie/L*It;J.projectionMatrix.makePerspective(A,V,tt,it,It,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ct(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ot=J.near,_t=J.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),M.near=w.near=R.near=ot,M.far=w.far=R.far=_t,(I!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,W=M.far),R.layers.mask=J.layers.mask|2,w.layers.mask=J.layers.mask|4,M.layers.mask=R.layers.mask|w.layers.mask;const st=J.parent,bt=M.cameras;ct(M,st);for(let Pt=0;Pt<bt.length;Pt++)ct(bt[Pt],st);bt.length===2?Y(M,R,w):M.projectionMatrix.copy(R.projectionMatrix),dt(J,M,st)};function dt(J,ot,_t){_t===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(_t.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ir*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let yt=null;function Nt(J,ot){if(d=ot.getViewerPose(l||r),E=ot,d!==null){const _t=d.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let st=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let Pt=0;Pt<_t.length;Pt++){const wt=_t[Pt];let ie=null;if(h!==null)ie=h.getViewport(wt);else{const Ft=u.getViewSubImage(p,wt);ie=Ft.viewport,Pt===0&&(t.setRenderTargetTextures(v,Ft.colorTexture,p.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(v))}let Ot=T[Pt];Ot===void 0&&(Ot=new ze,Ot.layers.enable(Pt),Ot.viewport=new ge,T[Pt]=Ot),Ot.matrix.fromArray(wt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(wt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(ie.x,ie.y,ie.width,ie.height),Pt===0&&(M.matrix.copy(Ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(Ot)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Pt=u.getDepthInformation(_t[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(t,Pt,s.renderState)}}for(let _t=0;_t<S.length;_t++){const st=y[_t],bt=S[_t];st!==null&&bt!==void 0&&bt.update(st,ot,l||r)}yt&&yt(J,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),E=null}const Jt=new Xc;Jt.setAnimationLoop(Nt),this.setAnimationLoop=function(J){yt=J},this.dispose=function(){}}}const Gn=new rn,fm=new ue;function pm(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Wc(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(f,m):m.isMeshToonMaterial?(o(f,m),u(f,m)):m.isMeshPhongMaterial?(o(f,m),d(f,m)):m.isMeshStandardMaterial?(o(f,m),p(f,m),m.isMeshPhysicalMaterial&&h(f,m,y)):m.isMeshMatcapMaterial?(o(f,m),E(f,m)):m.isMeshDepthMaterial?o(f,m):m.isMeshDistanceMaterial?(o(f,m),g(f,m)):m.isMeshNormalMaterial?o(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,v,S):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ue&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ue&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=t.get(m),S=v.envMap,y=v.envMapRotation;S&&(f.envMap.value=S,Gn.copy(y),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),f.envMapRotation.value.setFromMatrix4(fm.makeRotationFromEuler(Gn)),f.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,v,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=S*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function h(f,m,v){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ue&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function E(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){const v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mm(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){const y=S.program;n.uniformBlockBinding(v,y)}function l(v,S){let y=s[v.id];y===void 0&&(E(v),y=d(v),s[v.id]=y,v.addEventListener("dispose",f));const D=S.program;n.updateUBOMapping(v,D);const C=t.render.frame;o[v.id]!==C&&(p(v),o[v.id]=C)}function d(v){const S=u();v.__bindingPointIndex=S;const y=i.createBuffer(),D=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const S=s[v.id],y=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,R=y.length;C<R;C++){const w=Array.isArray(y[C])?y[C]:[y[C]];for(let T=0,M=w.length;T<M;T++){const I=w[T];if(h(I,C,T,D)===!0){const W=I.__offset,G=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let Z=0;Z<G.length;Z++){const j=G[Z],nt=g(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,W+X,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,X),X+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,D){const C=v.value,R=S+"_"+y;if(D[R]===void 0)return typeof C=="number"||typeof C=="boolean"?D[R]=C:D[R]=C.clone(),!0;{const w=D[R];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return D[R]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function E(v){const S=v.uniforms;let y=0;const D=16;for(let R=0,w=S.length;R<w;R++){const T=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,I=T.length;M<I;M++){const W=T[M],G=Array.isArray(W.value)?W.value:[W.value];for(let X=0,Z=G.length;X<Z;X++){const j=G[X],nt=g(j),Y=y%D,ct=Y%nt.boundary,dt=Y+ct;y+=ct,dt!==0&&D-dt<nt.storage&&(y+=D-dt),W.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=nt.storage}}}const C=y%D;return C>0&&(y+=D-C),v.__size=y,v.__cache={},this}function g(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function f(v){const S=v.target;S.removeEventListener("dispose",f);const y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class gm{constructor(t={}){const{canvas:e=ih(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const E=new Uint32Array(4),g=new Int32Array(4);let f=null,m=null;const v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this.toneMapping=Cn,this.toneMappingExposure=1;const y=this;let D=!1,C=0,R=0,w=null,T=-1,M=null;const I=new ge,W=new ge;let G=null;const X=new Kt(0);let Z=0,j=e.width,nt=e.height,Y=1,ct=null,dt=null;const yt=new ge(0,0,j,nt),Nt=new ge(0,0,j,nt);let Jt=!1;const J=new Vr;let ot=!1,_t=!1;const st=new ue,bt=new ue,Pt=new P,wt=new ge,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function Ft(){return w===null?Y:1}let N=n;function Ee(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Br}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),N===null){const F="webgl2";if(N=Ee(F,b),N===null)throw Ee(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let kt,Vt,Ct,se,It,L,A,V,tt,it,Q,Rt,ft,Et,jt,rt,xt,Dt,Bt,vt,$t,qt,ae,B;function ut(){kt=new Sf(N),kt.init(),qt=new rm(N,kt),Vt=new mf(N,kt,t,qt),Ct=new im(N,kt),Vt.reverseDepthBuffer&&p&&Ct.buffers.depth.setReversed(!0),se=new Tf(N),It=new Hp,L=new om(N,kt,Ct,It,Vt,qt,se),A=new _f(y),V=new vf(y),tt=new Ch(N),ae=new ff(N,tt),it=new yf(N,tt,se,ae),Q=new bf(N,it,tt,se),Bt=new Af(N,Vt,L),rt=new gf(It),Rt=new zp(y,A,V,kt,Vt,ae,rt),ft=new pm(y,It),Et=new Vp,jt=new jp(kt),Dt=new uf(y,A,V,Ct,Q,h,c),xt=new em(y,Q,Vt),B=new mm(N,se,Vt,Ct),vt=new pf(N,kt,se),$t=new Mf(N,kt,se),se.programs=Rt.programs,y.capabilities=Vt,y.extensions=kt,y.properties=It,y.renderLists=Et,y.shadowMap=xt,y.state=Ct,y.info=se}ut();const $=new um(y,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=kt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=kt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(j,nt,!1))},this.getSize=function(b){return b.set(j,nt)},this.setSize=function(b,F,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,nt=F,e.width=Math.floor(b*Y),e.height=Math.floor(F*Y),q===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(j*Y,nt*Y).floor()},this.setDrawingBufferSize=function(b,F,q){j=b,nt=F,Y=q,e.width=Math.floor(b*q),e.height=Math.floor(F*q),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(yt)},this.setViewport=function(b,F,q,K){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,F,q,K),Ct.viewport(I.copy(yt).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,F,q,K){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,F,q,K),Ct.scissor(W.copy(Nt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(b){Ct.setScissorTest(Jt=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,F=!0,q=!0){let K=0;if(b){let k=!1;if(w!==null){const at=w.texture.format;k=at===Wr||at===Hr||at===zr}if(k){const at=w.texture.type,mt=at===xn||at===jn||at===Zi||at===Ri||at===kr||at===Gr,Mt=Dt.getClearColor(),Tt=Dt.getClearAlpha(),Ut=Mt.r,zt=Mt.g,At=Mt.b;mt?(E[0]=Ut,E[1]=zt,E[2]=At,E[3]=Tt,N.clearBufferuiv(N.COLOR,0,E)):(g[0]=Ut,g[1]=zt,g[2]=At,g[3]=Tt,N.clearBufferiv(N.COLOR,0,g))}else K|=N.COLOR_BUFFER_BIT}F&&(K|=N.DEPTH_BUFFER_BIT),q&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Et.dispose(),jt.dispose(),It.dispose(),A.dispose(),V.dispose(),Q.dispose(),ae.dispose(),B.dispose(),Rt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Zr),$.removeEventListener("sessionend",Jr),Dn.stop()};function et(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=se.autoReset,F=xt.enabled,q=xt.autoUpdate,K=xt.needsUpdate,k=xt.type;ut(),se.autoReset=b,xt.enabled=F,xt.autoUpdate=q,xt.needsUpdate=K,xt.type=k}function pt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Gt(b){const F=b.target;F.removeEventListener("dispose",Gt),pe(F)}function pe(b){Re(b),It.remove(b)}function Re(b){const F=It.get(b).programs;F!==void 0&&(F.forEach(function(q){Rt.releaseProgram(q)}),b.isShaderMaterial&&Rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,q,K,k,at){F===null&&(F=ie);const mt=k.isMesh&&k.matrixWorld.determinant()<0,Mt=hl(b,F,q,K,k);Ct.setMaterial(K,mt);let Tt=q.index,Ut=1;if(K.wireframe===!0){if(Tt=it.getWireframeAttribute(q),Tt===void 0)return;Ut=2}const zt=q.drawRange,At=q.attributes.position;let Qt=zt.start*Ut,ce=(zt.start+zt.count)*Ut;at!==null&&(Qt=Math.max(Qt,at.start*Ut),ce=Math.min(ce,(at.start+at.count)*Ut)),Tt!==null?(Qt=Math.max(Qt,0),ce=Math.min(ce,Tt.count)):At!=null&&(Qt=Math.max(Qt,0),ce=Math.min(ce,At.count));const le=ce-Qt;if(le<0||le===1/0)return;ae.setup(k,K,Mt,q,Tt);let Ne,te=vt;if(Tt!==null&&(Ne=tt.get(Tt),te=$t,te.setIndex(Ne)),k.isMesh)K.wireframe===!0?(Ct.setLineWidth(K.wireframeLinewidth*Ft()),te.setMode(N.LINES)):te.setMode(N.TRIANGLES);else if(k.isLine){let Lt=K.linewidth;Lt===void 0&&(Lt=1),Ct.setLineWidth(Lt*Ft()),k.isLineSegments?te.setMode(N.LINES):k.isLineLoop?te.setMode(N.LINE_LOOP):te.setMode(N.LINE_STRIP)}else k.isPoints?te.setMode(N.POINTS):k.isSprite&&te.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)te.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))te.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Lt=k._multiDrawStarts,cn=k._multiDrawCounts,ee=k._multiDrawCount,Ye=Tt?tt.get(Tt).bytesPerElement:1,Qn=It.get(K).currentProgram.getUniforms();for(let Fe=0;Fe<ee;Fe++)Qn.setValue(N,"_gl_DrawID",Fe),te.render(Lt[Fe]/Ye,cn[Fe])}else if(k.isInstancedMesh)te.renderInstances(Qt,le,k.count);else if(q.isInstancedBufferGeometry){const Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,cn=Math.min(q.instanceCount,Lt);te.renderInstances(Qt,le,cn)}else te.render(Qt,le)};function ne(b,F,q){b.transparent===!0&&b.side===nn&&b.forceSinglePass===!1?(b.side=Ue,b.needsUpdate=!0,ss(b,F,q),b.side=On,b.needsUpdate=!0,ss(b,F,q),b.side=nn):ss(b,F,q)}this.compile=function(b,F,q=null){q===null&&(q=b),m=jt.get(q),m.init(F),S.push(m),q.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),b!==q&&b.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const K=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const at=k.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){const Mt=at[mt];ne(Mt,q,k),K.add(Mt)}else ne(at,q,k),K.add(at)}),S.pop(),m=null,K},this.compileAsync=function(b,F,q=null){const K=this.compile(b,F,q);return new Promise(k=>{function at(){if(K.forEach(function(mt){It.get(mt).currentProgram.isReady()&&K.delete(mt)}),K.size===0){k(b);return}setTimeout(at,10)}kt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Ke=null;function an(b){Ke&&Ke(b)}function Zr(){Dn.stop()}function Jr(){Dn.start()}const Dn=new Xc;Dn.setAnimationLoop(an),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(b){Ke=b,$.setAnimationLoop(b),b===null?Dn.stop():Dn.start()},$.addEventListener("sessionstart",Zr),$.addEventListener("sessionend",Jr),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,F,w),m=jt.get(b,S.length),m.init(F),S.push(m),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(bt),_t=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,_t),f=Et.get(b,v.length),f.init(),v.push(f),$.enabled===!0&&$.isPresenting===!0){const at=y.xr.getDepthSensingMesh();at!==null&&oo(at,F,-1/0,y.sortObjects)}oo(b,F,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(ct,dt),Ot=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ot&&Dt.addToRenderList(f,b),this.info.render.frame++,ot===!0&&rt.beginShadows();const q=m.state.shadowsArray;xt.render(q,b,F),ot===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=f.opaque,k=f.transmissive;if(m.setupLights(),F.isArrayCamera){const at=F.cameras;if(k.length>0)for(let mt=0,Mt=at.length;mt<Mt;mt++){const Tt=at[mt];ta(K,k,b,Tt)}Ot&&Dt.render(b);for(let mt=0,Mt=at.length;mt<Mt;mt++){const Tt=at[mt];Qr(f,b,Tt,Tt.viewport)}}else k.length>0&&ta(K,k,b,F),Ot&&Dt.render(b),Qr(f,b,F);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),b.isScene===!0&&b.onAfterRender(y,b,F),ae.resetDefaultState(),T=-1,M=null,S.pop(),S.length>0?(m=S[S.length-1],ot===!0&&rt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?f=v[v.length-1]:f=null};function oo(b,F,q,K){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){K&&wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);const mt=Q.update(b),Mt=b.material;Mt.visible&&f.push(b,mt,Mt,q,wt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const mt=Q.update(b),Mt=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),wt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),wt.copy(mt.boundingSphere.center)),wt.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(Mt)){const Tt=mt.groups;for(let Ut=0,zt=Tt.length;Ut<zt;Ut++){const At=Tt[Ut],Qt=Mt[At.materialIndex];Qt&&Qt.visible&&f.push(b,mt,Qt,q,wt.z,At)}}else Mt.visible&&f.push(b,mt,Mt,q,wt.z,null)}}const at=b.children;for(let mt=0,Mt=at.length;mt<Mt;mt++)oo(at[mt],F,q,K)}function Qr(b,F,q,K){const k=b.opaque,at=b.transmissive,mt=b.transparent;m.setupLightsView(q),ot===!0&&rt.setGlobalState(y.clippingPlanes,q),K&&Ct.viewport(I.copy(K)),k.length>0&&is(k,F,q),at.length>0&&is(at,F,q),mt.length>0&&is(mt,F,q),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ta(b,F,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Zn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Qi:xn,minFilter:$n,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const at=m.state.transmissionRenderTarget[K.id],mt=K.viewport||I;at.setSize(mt.z,mt.w);const Mt=y.getRenderTarget();y.setRenderTarget(at),y.getClearColor(X),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Ot&&Dt.render(q);const Tt=y.toneMapping;y.toneMapping=Cn;const Ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),ot===!0&&rt.setGlobalState(y.clippingPlanes,K),is(b,q,K),L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at),kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let At=0,Qt=F.length;At<Qt;At++){const ce=F[At],le=ce.object,Ne=ce.geometry,te=ce.material,Lt=ce.group;if(te.side===nn&&le.layers.test(K.layers)){const cn=te.side;te.side=Ue,te.needsUpdate=!0,ea(le,q,K,Ne,te,Lt),te.side=cn,te.needsUpdate=!0,zt=!0}}zt===!0&&(L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at))}y.setRenderTarget(Mt),y.setClearColor(X,Z),Ut!==void 0&&(K.viewport=Ut),y.toneMapping=Tt}function is(b,F,q){const K=F.isScene===!0?F.overrideMaterial:null;for(let k=0,at=b.length;k<at;k++){const mt=b[k],Mt=mt.object,Tt=mt.geometry,Ut=K===null?mt.material:K,zt=mt.group;Mt.layers.test(q.layers)&&ea(Mt,F,q,Tt,Ut,zt)}}function ea(b,F,q,K,k,at){b.onBeforeRender(y,F,q,K,k,at),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(y,F,q,K,b,at),k.transparent===!0&&k.side===nn&&k.forceSinglePass===!1?(k.side=Ue,k.needsUpdate=!0,y.renderBufferDirect(q,F,K,k,b,at),k.side=On,k.needsUpdate=!0,y.renderBufferDirect(q,F,K,k,b,at),k.side=nn):y.renderBufferDirect(q,F,K,k,b,at),b.onAfterRender(y,F,q,K,k,at)}function ss(b,F,q){F.isScene!==!0&&(F=ie);const K=It.get(b),k=m.state.lights,at=m.state.shadowsArray,mt=k.state.version,Mt=Rt.getParameters(b,k.state,at,F,q),Tt=Rt.getProgramCacheKey(Mt);let Ut=K.programs;K.environment=b.isMeshStandardMaterial?F.environment:null,K.fog=F.fog,K.envMap=(b.isMeshStandardMaterial?V:A).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Gt),Ut=new Map,K.programs=Ut);let zt=Ut.get(Tt);if(zt!==void 0){if(K.currentProgram===zt&&K.lightsStateVersion===mt)return ia(b,Mt),zt}else Mt.uniforms=Rt.getUniforms(b),b.onBeforeCompile(Mt,y),zt=Rt.acquireProgram(Mt,Tt),Ut.set(Tt,zt),K.uniforms=Mt.uniforms;const At=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=rt.uniform),ia(b,Mt),K.needsLights=ul(b),K.lightsStateVersion=mt,K.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.directionalShadowMap.value=k.state.directionalShadowMap,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotShadowMap.value=k.state.spotShadowMap,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMap.value=k.state.pointShadowMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),K.currentProgram=zt,K.uniformsList=null,zt}function na(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=zs.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function ia(b,F){const q=It.get(b);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function hl(b,F,q,K,k){F.isScene!==!0&&(F=ie),L.resetTextureUnits();const at=F.fog,mt=K.isMeshStandardMaterial?F.environment:null,Mt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ii,Tt=(K.isMeshStandardMaterial?V:A).get(K.envMap||mt),Ut=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,zt=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),At=!!q.morphAttributes.position,Qt=!!q.morphAttributes.normal,ce=!!q.morphAttributes.color;let le=Cn;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(le=y.toneMapping);const Ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,te=Ne!==void 0?Ne.length:0,Lt=It.get(K),cn=m.state.lights;if(ot===!0&&(_t===!0||b!==M)){const Ve=b===M&&K.id===T;rt.setState(K,b,Ve)}let ee=!1;K.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==cn.state.version||Lt.outputColorSpace!==Mt||k.isBatchedMesh&&Lt.batching===!1||!k.isBatchedMesh&&Lt.batching===!0||k.isBatchedMesh&&Lt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Lt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Lt.instancing===!1||!k.isInstancedMesh&&Lt.instancing===!0||k.isSkinnedMesh&&Lt.skinning===!1||!k.isSkinnedMesh&&Lt.skinning===!0||k.isInstancedMesh&&Lt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Lt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Lt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Lt.instancingMorph===!1&&k.morphTexture!==null||Lt.envMap!==Tt||K.fog===!0&&Lt.fog!==at||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==zt||Lt.morphTargets!==At||Lt.morphNormals!==Qt||Lt.morphColors!==ce||Lt.toneMapping!==le||Lt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Lt.__version=K.version);let Ye=Lt.currentProgram;ee===!0&&(Ye=ss(K,F,k));let Qn=!1,Fe=!1,Di=!1;const he=Ye.getUniforms(),tn=Lt.uniforms;if(Ct.useProgram(Ye.program)&&(Qn=!0,Fe=!0,Di=!0),K.id!==T&&(T=K.id,Fe=!0),Qn||M!==b){Ct.buffers.depth.getReversed()?(st.copy(b.projectionMatrix),oh(st),rh(st),he.setValue(N,"projectionMatrix",st)):he.setValue(N,"projectionMatrix",b.projectionMatrix),he.setValue(N,"viewMatrix",b.matrixWorldInverse);const vn=he.map.cameraPosition;vn!==void 0&&vn.setValue(N,Pt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&he.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Fe=!0,Di=!0)}if(k.isSkinnedMesh){he.setOptional(N,k,"bindMatrix"),he.setOptional(N,k,"bindMatrixInverse");const Ve=k.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),he.setValue(N,"boneTexture",Ve.boneTexture,L))}k.isBatchedMesh&&(he.setOptional(N,k,"batchingTexture"),he.setValue(N,"batchingTexture",k._matricesTexture,L),he.setOptional(N,k,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",k._indirectTexture,L),he.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",k._colorsTexture,L));const Ni=q.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&Bt.update(k,q,Ye),(Fe||Lt.receiveShadow!==k.receiveShadow)&&(Lt.receiveShadow=k.receiveShadow,he.setValue(N,"receiveShadow",k.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(tn.envMap.value=Tt,tn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&F.environment!==null&&(tn.envMapIntensity.value=F.environmentIntensity),Fe&&(he.setValue(N,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&dl(tn,Di),at&&K.fog===!0&&ft.refreshFogUniforms(tn,at),ft.refreshMaterialUniforms(tn,K,Y,nt,m.state.transmissionRenderTarget[b.id]),zs.upload(N,na(Lt),tn,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(zs.upload(N,na(Lt),tn,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&he.setValue(N,"center",k.center),he.setValue(N,"modelViewMatrix",k.modelViewMatrix),he.setValue(N,"normalMatrix",k.normalMatrix),he.setValue(N,"modelMatrix",k.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ve=K.uniformsGroups;for(let vn=0,Sn=Ve.length;vn<Sn;vn++){const sa=Ve[vn];B.update(sa,Ye),B.bind(sa,Ye)}}return Ye}function dl(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function ul(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(b,F,q){It.get(b.texture).__webglTexture=F,It.get(b.depthTexture).__webglTexture=q;const K=It.get(b);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const q=It.get(b);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,q=0){w=b,C=F,R=q;let K=!0,k=null,at=!1,mt=!1;if(b){const Tt=It.get(b);if(Tt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(Tt.__webglFramebuffer===void 0)L.setupRenderTarget(b);else if(Tt.__hasExternalTextures)L.rebindTextures(b,It.get(b.texture).__webglTexture,It.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const At=b.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&It.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const zt=It.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?k=zt[F][q]:k=zt[F],at=!0):b.samples>0&&L.useMultisampledRTT(b)===!1?k=It.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[q]:k=zt,I.copy(b.viewport),W.copy(b.scissor),G=b.scissorTest}else I.copy(yt).multiplyScalar(Y).floor(),W.copy(Nt).multiplyScalar(Y).floor(),G=Jt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,k)&&K&&Ct.drawBuffers(b,k),Ct.viewport(I),Ct.scissor(W),Ct.setScissorTest(G),at){const Tt=It.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,q)}else if(mt){const Tt=It.get(b.texture),Ut=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.__webglTexture,q||0,Ut)}T=-1},this.readRenderTargetPixels=function(b,F,q,K,k,at,mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){Ct.bindFramebuffer(N.FRAMEBUFFER,Mt);try{const Tt=b.texture,Ut=Tt.format,zt=Tt.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-K&&q>=0&&q<=b.height-k&&N.readPixels(F,q,K,k,qt.convert(Ut),qt.convert(zt),at)}finally{const Tt=w!==null?It.get(w).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(b,F,q,K,k,at,mt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){const Tt=b.texture,Ut=Tt.format,zt=Tt.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-K&&q>=0&&q<=b.height-k){Ct.bindFramebuffer(N.FRAMEBUFFER,Mt);const At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,at.byteLength,N.STREAM_READ),N.readPixels(F,q,K,k,qt.convert(Ut),qt.convert(zt),0);const Qt=w!==null?It.get(w).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Qt);const ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sh(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,at),N.deleteBuffer(At),N.deleteSync(ce),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,q=0){b.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const K=Math.pow(2,-q),k=Math.floor(b.image.width*K),at=Math.floor(b.image.height*K),mt=F!==null?F.x:0,Mt=F!==null?F.y:0;L.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,mt,Mt,k,at),Ct.unbindTexture()},this.copyTextureToTexture=function(b,F,q=null,K=null,k=0){b.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,b=arguments[1],F=arguments[2],k=arguments[3]||0,q=null);let at,mt,Mt,Tt,Ut,zt,At,Qt,ce;const le=b.isCompressedTexture?b.mipmaps[k]:b.image;q!==null?(at=q.max.x-q.min.x,mt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,Ut=q.min.y,zt=q.isBox3?q.min.z:0):(at=le.width,mt=le.height,Mt=le.depth||1,Tt=0,Ut=0,zt=0),K!==null?(At=K.x,Qt=K.y,ce=K.z):(At=0,Qt=0,ce=0);const Ne=qt.convert(F.format),te=qt.convert(F.type);let Lt;F.isData3DTexture?(L.setTexture3D(F,0),Lt=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),Lt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),Lt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const cn=N.getParameter(N.UNPACK_ROW_LENGTH),ee=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ye=N.getParameter(N.UNPACK_SKIP_PIXELS),Qn=N.getParameter(N.UNPACK_SKIP_ROWS),Fe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,le.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Tt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zt);const Di=b.isDataArrayTexture||b.isData3DTexture,he=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const tn=It.get(b),Ni=It.get(F),Ve=It.get(tn.__renderTarget),vn=It.get(Ni.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ve.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let Sn=0;Sn<Mt;Sn++)Di&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(b).__webglTexture,k,zt+Sn),b.isDepthTexture?(he&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(F).__webglTexture,k,ce+Sn),N.blitFramebuffer(Tt,Ut,at,mt,At,Qt,at,mt,N.DEPTH_BUFFER_BIT,N.NEAREST)):he?N.copyTexSubImage3D(Lt,k,At,Qt,ce+Sn,Tt,Ut,at,mt):N.copyTexSubImage2D(Lt,k,At,Qt,ce+Sn,Tt,Ut,at,mt);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else he?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Lt,k,At,Qt,ce,at,mt,Mt,Ne,te,le.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Lt,k,At,Qt,ce,at,mt,Mt,Ne,le.data):N.texSubImage3D(Lt,k,At,Qt,ce,at,mt,Mt,Ne,te,le):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,At,Qt,at,mt,Ne,te,le.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,At,Qt,le.width,le.height,Ne,le.data):N.texSubImage2D(N.TEXTURE_2D,k,At,Qt,at,mt,Ne,te,le);N.pixelStorei(N.UNPACK_ROW_LENGTH,cn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ye),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fe),k===0&&F.generateMipmaps&&N.generateMipmap(Lt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(b,F,q=null,K=null,k=0){return b.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,K=arguments[1]||null,b=arguments[2],F=arguments[3],k=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,q,K,k)},this.initRenderTarget=function(b){It.get(b).__webglFramebuffer===void 0&&L.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?L.setTextureCube(b,0):b.isData3DTexture?L.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?L.setTexture2DArray(b,0):L.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){C=0,R=0,w=null,Ct.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Kn{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new Kn(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class nc extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _m{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cr,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ce=new P;class $s{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),o=re(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mi extends Jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let pi;const Gi=new P,mi=new P,gi=new P,_i=new Wt,zi=new Wt,Qc=new ue,bs=new P,Hi=new P,Rs=new P,ic=new Wt,Bo=new Wt,sc=new Wt;class $i extends Ae{constructor(t=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",pi===void 0){pi=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _m(e,5);pi.setIndex([0,1,2,0,2,3]),pi.setAttribute("position",new $s(n,3,0,!1)),pi.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=pi,this.material=t,this.center=new Wt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mi.setFromMatrixScale(this.matrixWorld),Qc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mi.multiplyScalar(-gi.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ls(bs.set(-.5,-.5,0),gi,r,mi,s,o),Ls(Hi.set(.5,-.5,0),gi,r,mi,s,o),Ls(Rs.set(.5,.5,0),gi,r,mi,s,o),ic.set(0,0),Bo.set(1,0),sc.set(1,1);let a=t.ray.intersectTriangle(bs,Hi,Rs,!1,Gi);if(a===null&&(Ls(Hi.set(-.5,.5,0),gi,r,mi,s,o),Bo.set(0,1),a=t.ray.intersectTriangle(bs,Rs,Hi,!1,Gi),a===null))return;const c=t.ray.origin.distanceTo(Gi);c<t.near||c>t.far||e.push({distance:c,point:Gi.clone(),uv:He.getInterpolation(Gi,bs,Hi,Rs,ic,Bo,sc,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ls(i,t,e,n,s,o){_i.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zi.x=o*_i.x-s*_i.y,zi.y=s*_i.x+o*_i.y):zi.copy(_i),i.copy(t),i.x+=zi.x,i.y+=zi.y,i.applyMatrix4(Qc)}class Xr extends Jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const js=new P,Zs=new P,oc=new ue,Wi=new Fc,ws=new no,Uo=new P,rc=new P;class Em extends Ae{constructor(t=new De,e=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)js.fromBufferAttribute(e,s-1),Zs.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=js.distanceTo(Zs);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(s),ws.radius+=o,t.ray.intersectsSphere(ws)===!1)return;oc.copy(s).invert(),Wi.copy(t.ray).applyMatrix4(oc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){const h=Math.max(0,r.start),E=Math.min(d.count,r.start+r.count);for(let g=h,f=E-1;g<f;g+=l){const m=d.getX(g),v=d.getX(g+1),S=Cs(this,t,Wi,c,m,v);S&&e.push(S)}if(this.isLineLoop){const g=d.getX(E-1),f=d.getX(h),m=Cs(this,t,Wi,c,g,f);m&&e.push(m)}}else{const h=Math.max(0,r.start),E=Math.min(p.count,r.start+r.count);for(let g=h,f=E-1;g<f;g+=l){const m=Cs(this,t,Wi,c,g,g+1);m&&e.push(m)}if(this.isLineLoop){const g=Cs(this,t,Wi,c,E-1,h);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Cs(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(js.fromBufferAttribute(r,s),Zs.fromBufferAttribute(r,o),e.distanceSqToSegment(js,Zs,Uo,rc)>n)return;Uo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Uo);if(!(c<t.near||c>t.far))return{distance:c,point:rc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const ac=new P,cc=new P;class tl extends Em{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)ac.fromBufferAttribute(e,s),cc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ac.distanceTo(cc);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class En extends Pe{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kr extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new P,d=new Wt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const h=n+u/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[p]/t+1)/2,d.y=(r[p+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Yr extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(o.slice(),3)),this.setAttribute("uv",new de(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const S=new P,y=new P,D=new P;for(let C=0;C<e.length;C+=3)h(e[C+0],S),h(e[C+1],y),h(e[C+2],D),c(S,y,D,v)}function c(v,S,y,D){const C=D+1,R=[];for(let w=0;w<=C;w++){R[w]=[];const T=v.clone().lerp(y,w/C),M=S.clone().lerp(y,w/C),I=C-w;for(let W=0;W<=I;W++)W===0&&w===C?R[w][W]=T:R[w][W]=T.clone().lerp(M,W/I)}for(let w=0;w<C;w++)for(let T=0;T<2*(C-w)-1;T++){const M=Math.floor(T/2);T%2===0?(p(R[w][M+1]),p(R[w+1][M]),p(R[w][M])):(p(R[w][M+1]),p(R[w+1][M+1]),p(R[w+1][M]))}}function l(v){const S=new P;for(let y=0;y<o.length;y+=3)S.x=o[y+0],S.y=o[y+1],S.z=o[y+2],S.normalize().multiplyScalar(v),o[y+0]=S.x,o[y+1]=S.y,o[y+2]=S.z}function d(){const v=new P;for(let S=0;S<o.length;S+=3){v.x=o[S+0],v.y=o[S+1],v.z=o[S+2];const y=f(v)/2/Math.PI+.5,D=m(v)/Math.PI+.5;r.push(y,1-D)}E(),u()}function u(){for(let v=0;v<r.length;v+=6){const S=r[v+0],y=r[v+2],D=r[v+4],C=Math.max(S,y,D),R=Math.min(S,y,D);C>.9&&R<.1&&(S<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),D<.2&&(r[v+4]+=1))}}function p(v){o.push(v.x,v.y,v.z)}function h(v,S){const y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function E(){const v=new P,S=new P,y=new P,D=new P,C=new Wt,R=new Wt,w=new Wt;for(let T=0,M=0;T<o.length;T+=9,M+=6){v.set(o[T+0],o[T+1],o[T+2]),S.set(o[T+3],o[T+4],o[T+5]),y.set(o[T+6],o[T+7],o[T+8]),C.set(r[M+0],r[M+1]),R.set(r[M+2],r[M+3]),w.set(r[M+4],r[M+5]),D.copy(v).add(S).add(y).divideScalar(3);const I=f(D);g(C,M+0,v,I),g(R,M+2,S,I),g(w,M+4,y,I)}}function g(v,S,y,D){D<0&&v.x===1&&(r[S]=v.x-1),y.x===0&&y.z===0&&(r[S]=D/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.vertices,t.indices,t.radius,t.details)}}const Is=new P,Os=new P,Fo=new P,Ps=new He;class el extends De{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(Gs*e),r=t.getIndex(),a=t.getAttribute("position"),c=r?r.count:a.count,l=[0,0,0],d=["a","b","c"],u=new Array(3),p={},h=[];for(let E=0;E<c;E+=3){r?(l[0]=r.getX(E),l[1]=r.getX(E+1),l[2]=r.getX(E+2)):(l[0]=E,l[1]=E+1,l[2]=E+2);const{a:g,b:f,c:m}=Ps;if(g.fromBufferAttribute(a,l[0]),f.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ps.getNormal(Fo),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){const S=(v+1)%3,y=u[v],D=u[S],C=Ps[d[v]],R=Ps[d[S]],w=`${y}_${D}`,T=`${D}_${y}`;T in p&&p[T]?(Fo.dot(p[T].normal)<=o&&(h.push(C.x,C.y,C.z),h.push(R.x,R.y,R.z)),p[T]=null):w in p||(p[w]={index0:l[v],index1:l[S],normal:Fo.clone()})}}for(const E in p)if(p[E]){const{index0:g,index1:f}=p[E];Is.fromBufferAttribute(a,g),Os.fromBufferAttribute(a,f),h.push(Is.x,Is.y,Is.z),h.push(Os.x,Os.y,Os.z)}this.setAttribute("position",new de(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ji extends Yr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ji(t.radius,t.detail)}}class so extends De{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new P,u=new P,p=new P;for(let h=0;h<=n;h++)for(let E=0;E<=s;E++){const g=E/s*o,f=h/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(g),u.y=(t+e*Math.cos(f))*Math.sin(g),u.z=e*Math.sin(f),a.push(u.x,u.y,u.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),l.push(E/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let E=1;E<=s;E++){const g=(s+1)*h+E-1,f=(s+1)*(h-1)+E-1,m=(s+1)*(h-1)+E,v=(s+1)*h+E;r.push(g,f,v),r.push(f,m,v)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lt extends Jn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ur,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nl extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const ko=new ue,lc=new P,hc=new P;class xm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(lc),hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hc),e.updateMatrixWorld(),ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class vm extends xm{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dc extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new vm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uc extends nl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Br}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Br);class Sm{constructor(){O(this,"ctx",null);O(this,"soundEnabled",!0);O(this,"musicEnabled",!0);O(this,"voiceEnabled",!0);O(this,"musicTimer",null);O(this,"noteIdx",0);O(this,"melody",[261.63,329.63,392,523.25,440,392,329.63,293.66,349.23,440,523.25,659.25,587.33,523.25,392,329.63])}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.syncMusicLoop()}syncMusicLoop(){this.musicEnabled&&this.ctx?this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(!this.musicEnabled||!this.ctx||this.ctx.state!=="running")return;const t=this.melody[this.noteIdx%this.melody.length];this.noteIdx++,this.playSoftPianoNote(t,.045,2.2),this.noteIdx%4===1&&this.playSoftPianoNote(t*.5,.032,3)},1650)):this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}playSoftPianoNote(t,e,n){if(!this.ctx)return;const s=this.ctx.currentTime,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(t,s),r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(e,s+.08),r.gain.exponentialRampToValueAtTime(1e-4,s+n),o.connect(r),r.connect(this.ctx.destination),o.start(s),o.stop(s+n+.05)}playBlockSound(t,e){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=e==="step"?.06:.18;if(t==="lego"){for(const[l,d]of[[0,e==="break"?1750:2350],[.032,e==="break"?1300:3200]]){const u=this.ctx.createOscillator(),p=this.ctx.createGain();u.type="triangle",u.frequency.setValueAtTime(d,n+l),u.frequency.exponentialRampToValueAtTime(d*.65,n+l+.035),p.gain.setValueAtTime(s*1.1,n+l),p.gain.exponentialRampToValueAtTime(.001,n+l+.04),u.connect(p),p.connect(this.ctx.destination),u.start(n+l),u.stop(n+l+.045)}return}if(t==="slime"){this.playBoing(s);return}if(t==="crystal"){const l=this.ctx.createOscillator(),d=this.ctx.createGain();l.type="sine";const u=e==="place"?1174:880;l.frequency.setValueAtTime(u,n),l.frequency.exponentialRampToValueAtTime(u*1.22,n+.1),d.gain.setValueAtTime(s*.85,n),d.gain.exponentialRampToValueAtTime(.001,n+.13),l.connect(d),d.connect(this.ctx.destination),l.start(n),l.stop(n+.14);return}const o=t==="stone"?150:t==="wood"?220:t==="glass"?980:t==="sand"||t==="snow"?330:190,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type=t==="glass"?"sine":"square";const c=e==="place"?1.25:e==="break"?.85:1;r.frequency.setValueAtTime(o*c,n),r.frequency.exponentialRampToValueAtTime(o*.5,n+.075),a.gain.setValueAtTime(s*.7,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),r.connect(a),a.connect(this.ctx.destination),r.start(n),r.stop(n+.09)}playBoing(t=.24){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(170,e),n.frequency.exponentialRampToValueAtTime(590,e+.22),s.gain.setValueAtTime(t,e),s.gain.exponentialRampToValueAtTime(.001,e+.26),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.28)}playKick(t=1){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(155*(.8+t*.4),e),n.frequency.exponentialRampToValueAtTime(42,e+.13),s.gain.setValueAtTime(.32*t,e),s.gain.exponentialRampToValueAtTime(.001,e+.14),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.15)}playGoalCelebration(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(2750,t),e.frequency.setValueAtTime(2920,t+.06),e.frequency.setValueAtTime(2750,t+.12),n.gain.setValueAtTime(.16,t),n.gain.exponentialRampToValueAtTime(.001,t+.35),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.36),[261.63,329.63,392,523.25,659.25].forEach((u,p)=>{if(!this.ctx)return;const h=this.ctx.createOscillator(),E=this.ctx.createGain();h.type="triangle";const g=t+.12+p*.09;h.frequency.setValueAtTime(u,g),E.gain.setValueAtTime(.18,g),E.gain.exponentialRampToValueAtTime(.001,g+.55),h.connect(E),E.connect(this.ctx.destination),h.start(g),h.stop(g+.58)});const o=this.ctx.sampleRate*1.4,r=this.ctx.createBuffer(1,o,this.ctx.sampleRate),a=r.getChannelData(0);for(let u=0;u<o;u++)a[u]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=900;const d=this.ctx.createGain();d.gain.setValueAtTime(.01,t),d.gain.linearRampToValueAtTime(.16,t+.2),d.gain.exponentialRampToValueAtTime(.001,t+1.35),c.connect(l),l.connect(d),d.connect(this.ctx.destination),c.start(t)}playFanfare(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[392,523.25,659.25,783.99].forEach((n,s)=>{if(!this.ctx)return;const o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="triangle";const a=t+s*.08;o.frequency.setValueAtTime(n,a),r.gain.setValueAtTime(.18,a),r.gain.exponentialRampToValueAtTime(.001,a+.36),o.connect(r),r.connect(this.ctx.destination),o.start(a),o.stop(a+.38)})}playCountdownBeep(t=!1){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(t?880:440,e),s.gain.setValueAtTime(.12,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.18)}playLaserBlaster(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(920,t),e.frequency.exponentialRampToValueAtTime(190,t+.14),n.gain.setValueAtTime(.16,t),n.gain.exponentialRampToValueAtTime(.001,t+.15),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.16)}playThunderSmash(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(220,t),e.frequency.exponentialRampToValueAtTime(38,t+.42),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.45),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.46)}playPortalWhoosh(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[330,440,554.37,659.25,880].forEach((e,n)=>{if(!this.ctx)return;const s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine";const r=t+n*.06;s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*1.35,r+.35),o.gain.setValueAtTime(.13,r),o.gain.exponentialRampToValueAtTime(.001,r+.38),s.connect(o),o.connect(this.ctx.destination),s.start(r),s.stop(r+.4)})}playDinoRoar(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(145,t),e.frequency.linearRampToValueAtTime(72,t+.55),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.6),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.62)}playLionRoar(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;for(const[e,n,s,o]of[[175,118,58,"sawtooth"],[112,82,44,"triangle"]]){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type=o,r.frequency.setValueAtTime(e,t),r.frequency.linearRampToValueAtTime(n,t+.22),r.frequency.exponentialRampToValueAtTime(s,t+.68),a.gain.setValueAtTime(.02,t),a.gain.linearRampToValueAtTime(.24,t+.1),a.gain.exponentialRampToValueAtTime(.001,t+.72),r.connect(a),a.connect(this.ctx.destination),r.start(t),r.stop(t+.74)}}playCarHorn(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;for(const[e,n]of[[0,.12],[.16,.18]]){const s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(415,t+e),o.gain.setValueAtTime(.14,t+e),o.gain.exponentialRampToValueAtTime(.001,t+e+n),s.connect(o),o.connect(this.ctx.destination),s.start(t+e),s.stop(t+e+n+.02)}}playShieldClang(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(1280,t),e.frequency.exponentialRampToValueAtTime(520,t+.22),n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.25),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.26)}speak(t){if(!(!this.voiceEnabled||!this.soundEnabled)&&!(typeof window>"u"||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(t);e.lang="en-GB",e.rate=1.04,e.pitch=1.08,e.volume=.9,window.speechSynthesis.speak(e)}catch{}}}var _=(i=>(i[i.AIR=0]="AIR",i[i.GRASS=1]="GRASS",i[i.DIRT=2]="DIRT",i[i.STONE=3]="STONE",i[i.COBBLESTONE=4]="COBBLESTONE",i[i.STONE_BRICK=5]="STONE_BRICK",i[i.OAK_LOG=6]="OAK_LOG",i[i.OAK_PLANKS=7]="OAK_PLANKS",i[i.LEAVES=8]="LEAVES",i[i.SAND=9]="SAND",i[i.WATER=10]="WATER",i[i.GLASS=11]="GLASS",i[i.BRICK=12]="BRICK",i[i.GOLD_BLOCK=13]="GOLD_BLOCK",i[i.DIAMOND_BLOCK=14]="DIAMOND_BLOCK",i[i.EMERALD_SAFE=15]="EMERALD_SAFE",i[i.LAVA=16]="LAVA",i[i.SLIME_BOUNCE=17]="SLIME_BOUNCE",i[i.GLOWSTONE=18]="GLOWSTONE",i[i.BOOKSHELF=19]="BOOKSHELF",i[i.TNT_POPPER=20]="TNT_POPPER",i[i.PITCH_TURF_LIGHT=21]="PITCH_TURF_LIGHT",i[i.PITCH_TURF_DARK=22]="PITCH_TURF_DARK",i[i.PITCH_WHITE_LINE=23]="PITCH_WHITE_LINE",i[i.GOAL_NET=24]="GOAL_NET",i[i.LEEDS_WHITE=25]="LEEDS_WHITE",i[i.LEEDS_BLUE=26]="LEEDS_BLUE",i[i.LEEDS_YELLOW=27]="LEEDS_YELLOW",i[i.LEEDS_CREST=28]="LEEDS_CREST",i[i.HARVEY_GOLD_9=29]="HARVEY_GOLD_9",i[i.LEGO_RED=30]="LEGO_RED",i[i.LEGO_BLUE=31]="LEGO_BLUE",i[i.LEGO_YELLOW=32]="LEGO_YELLOW",i[i.LEGO_GREEN=33]="LEGO_GREEN",i[i.LEGO_ORANGE=34]="LEGO_ORANGE",i[i.LEGO_WHITE=35]="LEGO_WHITE",i[i.LEGO_PURPLE=36]="LEGO_PURPLE",i[i.BEDROCK=37]="BEDROCK",i[i.FLOWER_GRASS=38]="FLOWER_GRASS",i[i.PEARL_MARBLE=39]="PEARL_MARBLE",i[i.CASTLE_PINK_BRICK=40]="CASTLE_PINK_BRICK",i[i.ROSE_QUARTZ=41]="ROSE_QUARTZ",i[i.LAVENDER_BLOCK=42]="LAVENDER_BLOCK",i[i.MAGENTA_SPIRE=43]="MAGENTA_SPIRE",i[i.ROYAL_CARPET=44]="ROYAL_CARPET",i[i.ROSIE_CROWN=45]="ROSIE_CROWN",i[i.PINK_GLASS=46]="PINK_GLASS",i[i.SNOW_GRASS=47]="SNOW_GRASS",i[i.PURE_SNOW=48]="PURE_SNOW",i[i.PACKED_ICE=49]="PACKED_ICE",i[i.FROZEN_CRYSTAL_ICE=50]="FROZEN_CRYSTAL_ICE",i[i.AURORA_GLOW=51]="AURORA_GLOW",i[i.FROST_BRICK=52]="FROST_BRICK",i[i.SNOWMAN_FACE=53]="SNOWMAN_FACE",i[i.BIRCH_LOG=54]="BIRCH_LOG",i[i.CHERRY_BLOSSOM=55]="CHERRY_BLOSSOM",i[i.CLOUD_BOUNCE=56]="CLOUD_BOUNCE",i[i.RAINBOW_PRISM=57]="RAINBOW_PRISM",i[i.BRICK_PINK=58]="BRICK_PINK",i[i.BRICK_SKY=59]="BRICK_SKY",i[i.BRICK_MINT=60]="BRICK_MINT",i[i.PORTAL_ROSIE=61]="PORTAL_ROSIE",i[i.PORTAL_HARVEY=62]="PORTAL_HARVEY",i[i.DEEPSLATE=63]="DEEPSLATE",i[i.OBSIDIAN=64]="OBSIDIAN",i[i.COAL_ORE=65]="COAL_ORE",i[i.DEEP_GOLD_ORE=66]="DEEP_GOLD_ORE",i[i.EMERALD_ORE=67]="EMERALD_ORE",i[i.DEEP_DIAMOND_ORE=68]="DEEP_DIAMOND_ORE",i[i.DINO_FOSSIL=69]="DINO_FOSSIL",i[i.IRON_ORE=70]="IRON_ORE",i[i.CANDY_CANE=71]="CANDY_CANE",i[i.PINE_NEEDLES=72]="PINE_NEEDLES",i[i.XMAS_PRESENT=73]="XMAS_PRESENT",i[i.PORTAL_XMAS=74]="PORTAL_XMAS",i))(_||{});const x={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87},fe={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.GRASS_TOP,x.GRASS_SIDE,x.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.DIRT,x.DIRT,x.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.STONE,x.STONE,x.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.COBBLESTONE,x.COBBLESTONE,x.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.STONE_BRICK,x.STONE_BRICK,x.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.OAK_LOG_TOP,x.OAK_LOG_SIDE,x.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.OAK_PLANKS,x.OAK_PLANKS,x.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEAVES,x.LEAVES,x.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.SAND,x.SAND,x.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[x.WATER,x.WATER,x.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[x.GLASS,x.GLASS,x.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.BRICK,x.BRICK,x.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.GOLD,x.GOLD,x.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.DIAMOND,x.DIAMOND,x.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.EMERALD_SAFE,x.EMERALD_SAFE,x.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.LAVA,x.LAVA,x.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[x.SLIME,x.SLIME,x.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.GLOWSTONE,x.GLOWSTONE,x.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.OAK_PLANKS,x.BOOKSHELF,x.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.TNT_TOP,x.TNT_SIDE,x.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PITCH_LIGHT,x.GRASS_SIDE,x.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PITCH_DARK,x.GRASS_SIDE,x.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PITCH_LINE,x.GRASS_SIDE,x.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[x.GOAL_NET,x.GOAL_NET,x.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_WHITE,x.LEEDS_WHITE,x.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_BLUE,x.LEEDS_BLUE,x.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_YELLOW,x.LEEDS_YELLOW,x.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_YELLOW,x.LEEDS_CREST,x.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.GOLD,x.HARVEY_9,x.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[x.LEGO_RED_TOP,x.LEGO_RED_SIDE,x.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[x.LEGO_BLUE_TOP,x.LEGO_BLUE_SIDE,x.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[x.LEGO_YELLOW_TOP,x.LEGO_YELLOW_SIDE,x.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[x.LEGO_GREEN_TOP,x.LEGO_GREEN_SIDE,x.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[x.LEGO_ORANGE_TOP,x.LEGO_ORANGE_SIDE,x.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[x.LEGO_WHITE_TOP,x.LEGO_WHITE_SIDE,x.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[x.LEGO_PURPLE_TOP,x.LEGO_PURPLE_SIDE,x.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[x.BEDROCK,x.BEDROCK,x.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.FLOWER_GRASS_TOP,x.GRASS_SIDE,x.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PEARL_MARBLE,x.PEARL_MARBLE,x.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.CASTLE_PINK_BRICK,x.CASTLE_PINK_BRICK,x.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.ROSE_QUARTZ,x.ROSE_QUARTZ,x.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LAVENDER_BLOCK,x.LAVENDER_BLOCK,x.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.MAGENTA_SPIRE,x.MAGENTA_SPIRE,x.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.ROYAL_CARPET,x.ROYAL_CARPET,x.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.GOLD,x.ROSIE_CROWN,x.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[x.PINK_GLASS,x.PINK_GLASS,x.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PURE_SNOW,x.SNOW_GRASS_SIDE,x.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PURE_SNOW,x.PURE_SNOW,x.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PACKED_ICE,x.PACKED_ICE,x.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.FROZEN_CRYSTAL_ICE,x.FROZEN_CRYSTAL_ICE,x.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.AURORA_GLOW,x.AURORA_GLOW,x.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.FROST_BRICK,x.FROST_BRICK,x.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PURE_SNOW,x.SNOWMAN_FACE,x.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.BIRCH_TOP,x.BIRCH_SIDE,x.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.CHERRY_BLOSSOM,x.CHERRY_BLOSSOM,x.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[x.CLOUD_BOUNCE,x.CLOUD_BOUNCE,x.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.RAINBOW_PRISM,x.RAINBOW_PRISM,x.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[x.BRICK_PINK_TOP,x.BRICK_PINK_SIDE,x.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[x.BRICK_SKY_TOP,x.BRICK_SKY_SIDE,x.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[x.BRICK_MINT_TOP,x.BRICK_MINT_SIDE,x.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[x.PORTAL_ROSIE,x.PORTAL_ROSIE,x.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[x.PORTAL_HARVEY,x.PORTAL_HARVEY,x.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[x.DEEPSLATE,x.DEEPSLATE,x.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[x.OBSIDIAN,x.OBSIDIAN,x.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[x.COAL_ORE,x.COAL_ORE,x.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[x.DEEP_GOLD_ORE,x.DEEP_GOLD_ORE,x.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[x.EMERALD_ORE,x.EMERALD_ORE,x.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[x.DEEP_DIAMOND_ORE,x.DEEP_DIAMOND_ORE,x.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[x.DINO_FOSSIL,x.DINO_FOSSIL,x.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[x.IRON_ORE,x.IRON_ORE,x.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.CANDY_CANE,x.CANDY_CANE,x.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.PINE_NEEDLES,x.PINE_NEEDLES,x.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[x.XMAS_PRESENT,x.XMAS_PRESENT,x.XMAS_PRESENT]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[x.PORTAL_XMAS,x.PORTAL_XMAS,x.PORTAL_XMAS]}},ym=[1,30,32,31,26,29,17,7,20],Mm=ym;function Go(i){return Object.values(fe).filter(t=>t.inInventory&&t.category===i)}const We=8,$r=11,Ei=16;function Tm(i){return function(){let t=i+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ds(i,t){const e=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,Math.round((e>>16&255)*t))),s=Math.min(255,Math.max(0,Math.round((e>>8&255)*t))),o=Math.min(255,Math.max(0,Math.round((e&255)*t)));return`rgb(${n},${s},${o})`}function Am(){const i=document.createElement("canvas");i.width=We*Ei,i.height=$r*Ei;const t=i.getContext("2d");t.imageSmoothingEnabled=!1;const e=Tm(20261225),n=g=>{const f=g%We,m=Math.floor(g/We);return[f*Ei,m*Ei]},s=(g,f)=>{const[m,v]=n(g);for(let S=0;S<Ei;S++)for(let y=0;y<Ei;y++)t.fillStyle=f[Math.floor(e()*f.length)],t.fillRect(m+y,v+S,1,1)},o=(g,f,m,v,S=1,y=1)=>{const[D,C]=n(g);t.fillStyle=v,t.fillRect(D+f,C+m,S,y)},r=(g,f,m,v)=>{s(g,[f,Ds(f,1.06),Ds(f,.94)]),o(g,0,0,m,16,1),o(g,0,0,m,1,16),o(g,0,15,v,16,1),o(g,15,0,v,1,16),o(g,2,2,m,4,2),o(g,2,4,m,2,2)};s(x.GRASS_TOP,["#59a83c","#63b543","#4f9934","#6ec24c","#55a138"]),s(x.DIRT,["#866043","#79553a","#946b4b","#6d4c33","#8c6547"]),s(x.GRASS_SIDE,["#866043","#79553a","#946b4b","#6d4c33"]);const a=[3,4,3,5,4,2,3,4,5,3,2,4,3,5,3,3];for(let g=0;g<16;g++){const f=a[g];for(let m=0;m<f;m++)o(x.GRASS_SIDE,g,m,m===f-1?"#45872d":"#63b844")}s(x.STONE,["#7d7d7d","#868686","#737373","#8f8f8f","#6d6d6d"]),s(x.COBBLESTONE,["#6a6a6a","#7c7c7c","#585858","#8a8a8a"]);for(const[g,f,m,v]of[[1,1,5,4],[7,1,4,3],[12,1,3,5],[1,6,4,4],[6,5,5,5],[12,7,3,4],[1,11,6,4],[8,11,7,4]])o(x.COBBLESTONE,g,f,"#929292",m,1),o(x.COBBLESTONE,g,f+v-1,"#4b4b4b",m,1),o(x.COBBLESTONE,g-1,f,"#454545",1,v);s(x.STONE_BRICK,["#7b7b7b","#848484","#757575"]),o(x.STONE_BRICK,0,0,"#969696",16,1),o(x.STONE_BRICK,0,7,"#525252",16,1),o(x.STONE_BRICK,0,8,"#969696",16,1),o(x.STONE_BRICK,0,15,"#525252",16,1),o(x.STONE_BRICK,7,0,"#525252",1,8),o(x.STONE_BRICK,15,8,"#525252",1,8),s(x.OAK_LOG_SIDE,["#665033","#57432a","#735b3b","#4d3b24"]);for(let g=1;g<16;g+=3)o(x.OAK_LOG_SIDE,g,0,"#473620",1,16);s(x.OAK_LOG_TOP,["#b5945f","#a68653","#c2a069"]),o(x.OAK_LOG_TOP,0,0,"#614c30",16,2),o(x.OAK_LOG_TOP,0,14,"#614c30",16,2),o(x.OAK_LOG_TOP,0,0,"#614c30",2,16),o(x.OAK_LOG_TOP,14,0,"#614c30",2,16),s(x.OAK_PLANKS,["#b8945f","#ad8a55","#c49f68","#a3814e"]);for(const g of[3,7,11,15])o(x.OAK_PLANKS,0,g,"#7d623b",16,1);s(x.LEAVES,["#3c8527","#499c30","#2f6e1d","#54ad39","#347821"]),s(x.SAND,["#dfd39c","#e8dca6","#d4c78e","#eee3b0"]),s(x.WATER,["#2f89e8","#3e9bfa","#2678d4","#56adff"]);for(let g=2;g<16;g+=4)o(x.WATER,g*3%10,g,"#99ceff",5,1);{const[g,f]=n(x.GLASS);t.clearRect(g,f,16,16),o(x.GLASS,0,0,"#d8f3ff",16,1),o(x.GLASS,0,15,"#9ad1ea",16,1),o(x.GLASS,0,0,"#d8f3ff",1,16),o(x.GLASS,15,0,"#9ad1ea",1,16),o(x.GLASS,3,3,"#ffffff",2,1)}s(x.BRICK,["#9e493b","#ad5344","#8f4033"]);for(const g of[3,7,11,15])o(x.BRICK,0,g,"#cbbfb3",16,1);r(x.GOLD,"#f7c622","#fff08a","#c28f08"),r(x.DIAMOND,"#4eedd9","#b8fff6","#22a898"),r(x.EMERALD_SAFE,"#23d160","#9effbe","#128a3c"),o(x.EMERALD_SAFE,6,4,"#ffffff",4,8),o(x.EMERALD_SAFE,4,6,"#ffffff",8,4),s(x.LAVA,["#ff5500","#ff7700","#e63900","#ffaa00","#ffcc22"]),o(x.LAVA,2,3,"#ffee55",5,2),o(x.LAVA,9,10,"#ffee55",4,3),s(x.SLIME,["#68d84b","#77e858","#5cc740"]),o(x.SLIME,0,0,"#9dff85",16,2),o(x.SLIME,3,3,"#48b02e",10,10),o(x.SLIME,5,5,"#8eff73",6,6),s(x.GLOWSTONE,["#ffe57f","#ffd54f","#fff8c9","#f0ad28"]),o(x.GLOWSTONE,4,4,"#ffffff",8,8),s(x.BOOKSHELF,["#b8945f","#ad8a55"]),o(x.BOOKSHELF,1,2,"#3d2c19",14,5),o(x.BOOKSHELF,1,9,"#3d2c19",14,5);const c=["#d93829","#266dd3","#f2c12e","#2ea84e","#9b4dca","#e87a24"];for(let g=2;g<14;g+=2)o(x.BOOKSHELF,g,3,c[g*3%c.length],2,4),o(x.BOOKSHELF,g,10,c[(g*5+1)%c.length],2,4);s(x.TNT_SIDE,["#d93426","#c72a1c"]),o(x.TNT_SIDE,0,5,"#f2f2f2",16,6),o(x.TNT_SIDE,3,6,"#111111",10,4),s(x.TNT_TOP,["#a8281d","#8c2017","#c73224"]),o(x.TNT_TOP,6,6,"#f0f0f0",4,4),s(x.PITCH_LIGHT,["#47b839","#50c441","#42ad34"]),s(x.PITCH_DARK,["#37992b","#3ea632","#318c26"]),s(x.PITCH_LINE,["#f4f7f5","#ffffff","#e8ede9"]);{const[g,f]=n(x.GOAL_NET);t.clearRect(g,f,16,16);for(let m=0;m<16;m+=4)o(x.GOAL_NET,m,0,"#f4f6f9",1,16),o(x.GOAL_NET,0,m,"#f4f6f9",16,1)}r(x.LEEDS_WHITE,"#f5f7fa","#ffffff","#cfd8e3"),r(x.LEEDS_BLUE,"#1D428A","#3965bd","#112959"),r(x.LEEDS_YELLOW,"#FFCD00","#ffe566","#cc9f00"),s(x.LEEDS_CREST,["#1D428A","#183978"]),o(x.LEEDS_CREST,0,0,"#FFCD00",16,2),o(x.LEEDS_CREST,0,14,"#FFCD00",16,2),o(x.LEEDS_CREST,0,0,"#FFCD00",2,16),o(x.LEEDS_CREST,14,0,"#FFCD00",2,16),o(x.LEEDS_CREST,5,4,"#ffffff",6,8),o(x.LEEDS_CREST,6,6,"#FFCD00",4,4),s(x.HARVEY_9,["#ffffff","#f3f6fb"]),o(x.HARVEY_9,0,0,"#1D428A",16,2),o(x.HARVEY_9,0,2,"#FFCD00",16,1),o(x.HARVEY_9,0,14,"#1D428A",16,2),o(x.HARVEY_9,5,4,"#1D428A",6,2),o(x.HARVEY_9,5,4,"#1D428A",2,5),o(x.HARVEY_9,9,4,"#1D428A",2,9),o(x.HARVEY_9,5,8,"#1D428A",6,2),o(x.HARVEY_9,5,11,"#1D428A",6,2),s(x.BEDROCK,["#333333","#4a4a4a","#222222","#5c5c5c"]),s(x.FLOWER_GRASS_TOP,["#5ec449","#67cf51","#54b840","#73db5c"]),o(x.FLOWER_GRASS_TOP,3,4,"#ff7eb9",2,2),o(x.FLOWER_GRASS_TOP,11,10,"#fff066",2,2),o(x.FLOWER_GRASS_TOP,9,3,"#ffffff",1,1),r(x.PEARL_MARBLE,"#f7f4fa","#ffffff","#dcd3e6"),s(x.CASTLE_PINK_BRICK,["#f788be","#ff99ca","#eb78b0"]);for(const g of[3,7,11,15])o(x.CASTLE_PINK_BRICK,0,g,"#ffe6f2",16,1);o(x.CASTLE_PINK_BRICK,7,0,"#ffe6f2",1,4),o(x.CASTLE_PINK_BRICK,3,4,"#ffe6f2",1,4),o(x.CASTLE_PINK_BRICK,11,4,"#ffe6f2",1,4),o(x.CASTLE_PINK_BRICK,7,8,"#ffe6f2",1,4),r(x.ROSE_QUARTZ,"#ffb3d9","#ffe6f3","#d97aa8"),r(x.LAVENDER_BLOCK,"#c490ff","#e5ccff","#8f59cc"),s(x.MAGENTA_SPIRE,["#d63384","#e34493","#c22574"]);for(let g=3;g<16;g+=4)o(x.MAGENTA_SPIRE,0,g,"#ff85c0",16,1);s(x.ROYAL_CARPET,["#d62865","#e0316e","#c4215a"]),o(x.ROYAL_CARPET,0,0,"#ffd43b",16,2),o(x.ROYAL_CARPET,0,14,"#ffd43b",16,2),s(x.ROSIE_CROWN,["#fff0f7","#ffe3f1"]),o(x.ROSIE_CROWN,0,0,"#ffd43b",16,2),o(x.ROSIE_CROWN,0,14,"#ffd43b",16,2),o(x.ROSIE_CROWN,0,0,"#ffd43b",2,16),o(x.ROSIE_CROWN,14,0,"#ffd43b",2,16),o(x.ROSIE_CROWN,4,4,"#ffb700",8,2),o(x.ROSIE_CROWN,7,2,"#ffb700",2,2),o(x.ROSIE_CROWN,5,7,"#d62872",2,6),o(x.ROSIE_CROWN,7,7,"#d62872",3,1),o(x.ROSIE_CROWN,10,8,"#d62872",1,2),o(x.ROSIE_CROWN,7,10,"#d62872",3,1),o(x.ROSIE_CROWN,9,11,"#d62872",2,2);{const[g,f]=n(x.PINK_GLASS);t.clearRect(g,f,16,16),o(x.PINK_GLASS,0,0,"#ffc2e2",16,2),o(x.PINK_GLASS,0,14,"#e68ab8",16,2),o(x.PINK_GLASS,0,0,"#ffc2e2",2,16),o(x.PINK_GLASS,14,0,"#e68ab8",2,16)}s(x.PURE_SNOW,["#f7fbff","#ffffff","#eaf4fc"]),s(x.SNOW_GRASS_SIDE,["#8c6547","#7d593e"]);for(let g=0;g<16;g++)for(let f=0;f<a[g];f++)o(x.SNOW_GRASS_SIDE,g,f,"#ffffff");r(x.PACKED_ICE,"#7cc6fe","#c9e9ff","#4da3e8"),r(x.FROZEN_CRYSTAL_ICE,"#9be8ff","#ffffff","#4cc3f7"),o(x.FROZEN_CRYSTAL_ICE,7,3,"#ffffff",2,10),o(x.FROZEN_CRYSTAL_ICE,3,7,"#ffffff",10,2);for(let g=0;g<16;g++){const f=g<4?"#69f0ae":g<8?"#40c4ff":g<12?"#b388ff":"#ff80ab";o(x.AURORA_GLOW,0,g,f,16,1)}s(x.FROST_BRICK,["#8bd3f7","#9ddcf9","#77c2eb"]);for(const g of[3,7,11,15])o(x.FROST_BRICK,0,g,"#e1f6ff",16,1);s(x.SNOWMAN_FACE,["#ffffff","#f2f9ff"]),o(x.SNOWMAN_FACE,4,4,"#222831",2,2),o(x.SNOWMAN_FACE,10,4,"#222831",2,2),o(x.SNOWMAN_FACE,7,7,"#ff7b00",4,2),o(x.SNOWMAN_FACE,4,11,"#222831",8,1),s(x.BIRCH_SIDE,["#f4f4f0","#eaeae4","#ffffff"]),o(x.BIRCH_SIDE,2,3,"#4a4a48",3,1),o(x.BIRCH_SIDE,10,8,"#4a4a48",4,1),s(x.BIRCH_TOP,["#d9c69e","#cfb98e"]),s(x.CHERRY_BLOSSOM,["#ff85c1","#ff9ece","#f26ca7","#ffb8dc"]),s(x.CLOUD_BOUNCE,["#ffbde6","#ffc9ec","#ffaadf"]),o(x.CLOUD_BOUNCE,4,5,"#ffffff",8,6);const l=["#ff4f79","#ff4f79","#ff9233","#ff9233","#ffe047","#ffe047","#4ee69d","#4ee69d","#4dc4ff","#4dc4ff","#8c66ff","#8c66ff","#e066ff","#e066ff","#ff85c1","#ff85c1"];for(let g=0;g<16;g++)o(x.RAINBOW_PRISM,0,g,l[g],16,1);s(x.PORTAL_ROSIE,["#d633ff","#ff66cc","#9933ff","#ffb3ff"]),o(x.PORTAL_ROSIE,4,4,"#ffffff",8,2),o(x.PORTAL_ROSIE,5,10,"#ffe066",6,2),s(x.PORTAL_HARVEY,["#1d62d9","#38b6ff","#ffcd00","#70d6ff"]),o(x.PORTAL_HARVEY,4,4,"#ffffff",8,2),o(x.PORTAL_HARVEY,5,10,"#ffcd00",6,2);const d=[[x.LEGO_RED_TOP,x.LEGO_RED_SIDE,"#e32619"],[x.LEGO_BLUE_TOP,x.LEGO_BLUE_SIDE,"#0057a8"],[x.LEGO_YELLOW_TOP,x.LEGO_YELLOW_SIDE,"#f7d117"],[x.LEGO_GREEN_TOP,x.LEGO_GREEN_SIDE,"#28a745"],[x.LEGO_ORANGE_TOP,x.LEGO_ORANGE_SIDE,"#ff7b00"],[x.LEGO_WHITE_TOP,x.LEGO_WHITE_SIDE,"#f0f3f7"],[x.LEGO_PURPLE_TOP,x.LEGO_PURPLE_SIDE,"#8b3dff"],[x.BRICK_PINK_TOP,x.BRICK_PINK_SIDE,"#ff66b3"],[x.BRICK_SKY_TOP,x.BRICK_SKY_SIDE,"#5cc8ff"],[x.BRICK_MINT_TOP,x.BRICK_MINT_SIDE,"#4ee69d"]];for(const[g,f,m]of d){const v=Ds(m,1.22),S=Ds(m,.76);o(f,0,0,m,16,16),o(f,0,0,v,16,1),o(f,0,0,v,1,16),o(f,0,15,S,16,1),o(f,15,0,S,1,16),o(f,2,2,v,1,11),o(g,0,0,m,16,16),o(g,0,0,v,16,1),o(g,0,15,S,16,1);for(const y of[2,10])for(const D of[2,10])o(g,y,D,v,4,1),o(g,y,D+1,m,4,2),o(g,y,D+3,S,4,1)}const u=g=>{s(g,["#323741","#292d36","#3c424f","#23262e"]);for(const f of[3,7,11,15])o(g,0,f,"#1d2027",16,1),o(g,f*3%11,f-1,"#484f5e",5,1)};u(x.DEEPSLATE),s(x.OBSIDIAN,["#161024","#211636","#100b1c","#2c1d47"]);for(const[g,f]of[[2,3],[9,2],[5,8],[12,10],[3,13],[10,14]])o(x.OBSIDIAN,g,f,"#4e3180",3,1),o(x.OBSIDIAN,g+1,f+1,"#6c46ab",1,1);const p=(g,f,m,v)=>{u(g);for(const[S,y]of[[2,2],[10,3],[6,7],[2,11],[10,11]])o(g,S,y,f,3,3),o(g,S,y,m,2,1),o(g,S+2,y+2,v,1,1)};p(x.COAL_ORE,"#15171c","#2c3038","#090a0c"),p(x.DEEP_GOLD_ORE,"#f5b800","#fff28c","#b57b00"),p(x.EMERALD_ORE,"#17dd62","#82ffad","#0b8f3c"),p(x.DEEP_DIAMOND_ORE,"#4eedd9","#bdfff6","#199e8d"),u(x.DINO_FOSSIL),o(x.DINO_FOSSIL,7,1,"#f4eedc",2,14);for(const g of[3,7,11])o(x.DINO_FOSSIL,2,g,"#f4eedc",12,2),o(x.DINO_FOSSIL,3,g,"#ffffff",10,1),o(x.DINO_FOSSIL,2,g+2,"#cfc4a9",2,1),o(x.DINO_FOSSIL,12,g+2,"#cfc4a9",2,1);s(x.IRON_ORE,["#7d7d7d","#868686","#737373","#8f8f8f"]);for(const[g,f]of[[2,2],[10,3],[6,7],[2,11],[10,11]])o(x.IRON_ORE,g,f,"#d8af93",3,3),o(x.IRON_ORE,g,f,"#f7decb",2,1),o(x.IRON_ORE,g+2,f+2,"#996d51",1,1);for(let g=0;g<16;g++)for(let f=0;f<16;f++){const m=(f+g)%8,v=m<4?m===0?"#f0f5fa":"#ffffff":m===4?"#ff3b47":"#d91925";o(x.CANDY_CANE,f,g,v)}s(x.PINE_NEEDLES,["#144d29","#1c6336","#0f3b1f","#227540"]);for(const[g,f,m]of[[3,3,"#ff2a38"],[11,4,"#ffe600"],[7,8,"#4eedd9"],[3,12,"#ffe600"],[12,11,"#ff5cb8"]])o(x.PINE_NEEDLES,g,f,m,2,2),o(x.PINE_NEEDLES,g,f,"#ffffff",1,1);s(x.XMAS_PRESENT,["#d91e2a","#c41622","#e82c38"]),o(x.XMAS_PRESENT,6,0,"#ffd700",4,16),o(x.XMAS_PRESENT,0,6,"#ffd700",16,4),o(x.XMAS_PRESENT,7,0,"#fff49c",2,16),o(x.XMAS_PRESENT,0,7,"#fff49c",16,2),o(x.XMAS_PRESENT,5,5,"#ffae00",6,6),o(x.XMAS_PRESENT,6,6,"#fff8bf",4,4),s(x.PORTAL_XMAS,["#16823e","#d91e2a","#1fa650","#ff3b47","#ffd700"]);for(const[g,f]of[[3,3],[11,4],[7,8],[4,12],[11,12]])o(x.PORTAL_XMAS,g,f,"#fff8bf",2,2);const h=new En(i);h.magFilter=ve,h.minFilter=ve,h.colorSpace=me,h.generateMipmaps=!1,h.needsUpdate=!0;const E=new Map;for(const g of Object.values(fe))g.inInventory&&E.set(g.id,bm(i,g.tiles,!!g.isLego));return{atlasCanvas:i,texture:h,iconDataUrls:E}}function bm(i,t,e){const s=document.createElement("canvas");s.width=64,s.height=64;const o=s.getContext("2d");o.imageSmoothingEnabled=!1;const r=(d,u)=>{const p=document.createElement("canvas");p.width=16,p.height=16;const h=p.getContext("2d");h.imageSmoothingEnabled=!1;const E=d%We*16,g=Math.floor(d/We)*16;return h.drawImage(i,E,g,16,16,0,0,16,16),u<1&&(h.fillStyle=`rgba(0,0,0,${1-u})`,h.globalCompositeOperation="source-atop",h.fillRect(0,0,16,16)),p},a=r(t[0],1),c=r(t[1],.82),l=r(t[1],.65);if(o.save(),o.translate(32,10),o.transform(1.4,.7,-1.4,.7,0,0),o.drawImage(a,0,0),o.restore(),o.save(),o.translate(9.6,21.2),o.transform(1.4,.7,0,1.55,0,0),o.drawImage(c,0,0),o.restore(),o.save(),o.translate(32,32.4),o.transform(1.4,-.7,0,1.55,0,0),o.drawImage(l,0,0),o.restore(),e)for(const[d,u]of[[32,15],[22,20],[42,20],[32,25]])o.fillStyle="rgba(0,0,0,0.28)",o.fillRect(d-4,u-1,8,5),o.drawImage(a,1,1,4,4,d-4,u-4,8,5),o.fillStyle="rgba(255,255,255,0.35)",o.fillRect(d-3,u-4,6,2);return s.toDataURL()}const Xe=16,Oe=-20,Hs=48,Rm=Hs-Oe,Ws=8,Vs=8,_e=Ws*Xe,Te=Vs*Xe,Lm=[{dir:[0,1,0],shade:1,tileSlot:0,corners:[{pos:[0,1,1],uv:[0,1],aoOffsets:[[-1,1,0],[0,1,1],[-1,1,1]]},{pos:[1,1,1],uv:[1,1],aoOffsets:[[1,1,0],[0,1,1],[1,1,1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,1,0],[0,1,-1],[1,1,-1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,1,0],[0,1,-1],[-1,1,-1]]}]},{dir:[0,-1,0],shade:.52,tileSlot:2,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,-1,0],[0,-1,-1],[-1,-1,-1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,-1,0],[0,-1,-1],[1,-1,-1]]},{pos:[1,0,1],uv:[1,0],aoOffsets:[[1,-1,0],[0,-1,1],[1,-1,1]]},{pos:[0,0,1],uv:[0,0],aoOffsets:[[-1,-1,0],[0,-1,1],[-1,-1,1]]}]},{dir:[0,0,1],shade:.84,tileSlot:1,corners:[{pos:[0,0,1],uv:[0,1],aoOffsets:[[-1,0,1],[0,-1,1],[-1,-1,1]]},{pos:[1,0,1],uv:[1,1],aoOffsets:[[1,0,1],[0,-1,1],[1,-1,1]]},{pos:[1,1,1],uv:[1,0],aoOffsets:[[1,0,1],[0,1,1],[1,1,1]]},{pos:[0,1,1],uv:[0,0],aoOffsets:[[-1,0,1],[0,1,1],[-1,1,1]]}]},{dir:[0,0,-1],shade:.8,tileSlot:1,corners:[{pos:[1,0,0],uv:[0,1],aoOffsets:[[1,0,-1],[0,-1,-1],[1,-1,-1]]},{pos:[0,0,0],uv:[1,1],aoOffsets:[[-1,0,-1],[0,-1,-1],[-1,-1,-1]]},{pos:[0,1,0],uv:[1,0],aoOffsets:[[-1,0,-1],[0,1,-1],[-1,1,-1]]},{pos:[1,1,0],uv:[0,0],aoOffsets:[[1,0,-1],[0,1,-1],[1,1,-1]]}]},{dir:[1,0,0],shade:.7,tileSlot:1,corners:[{pos:[1,0,1],uv:[0,1],aoOffsets:[[1,0,1],[1,-1,0],[1,-1,1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,0,-1],[1,-1,0],[1,-1,-1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,0,-1],[1,1,0],[1,1,-1]]},{pos:[1,1,1],uv:[0,0],aoOffsets:[[1,0,1],[1,1,0],[1,1,1]]}]},{dir:[-1,0,0],shade:.68,tileSlot:1,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,0,-1],[-1,-1,0],[-1,-1,-1]]},{pos:[0,0,1],uv:[1,1],aoOffsets:[[-1,0,1],[-1,-1,0],[-1,-1,1]]},{pos:[0,1,1],uv:[1,0],aoOffsets:[[-1,0,1],[-1,1,0],[-1,1,1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,0,-1],[-1,1,0],[-1,1,-1]]}]}],wm=[.46,.66,.83,1];class Cm{constructor(t){O(this,"data",new Uint8Array(_e*Rm*Te));O(this,"userDeltas",new Map);O(this,"group",new St);O(this,"opaqueMat");O(this,"waterMat");O(this,"chunkMeshes",new Map);O(this,"dirtyChunks",new Set);O(this,"activeFluids",new Set);O(this,"fluidLevels",new Map);this.opaqueMat=new Yt({map:t,vertexColors:!0,alphaTest:.4}),this.waterMat=new Yt({map:t,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1})}clearFluidState(){this.activeFluids.clear(),this.fluidLevels.clear()}index(t,e,n){return(e-Oe)*(_e*Te)+n*_e+t}inBounds(t,e,n){return t>=0&&t<_e&&e>=Oe&&e<Hs&&n>=0&&n<Te}getBlock(t,e,n){return this.inBounds(t,e,n)?this.data[this.index(t,e,n)]:_.AIR}setBlock(t,e,n,s,o=!1){if(!this.inBounds(t,e,n))return!1;const r=this.index(t,e,n);if(this.data[r]===s)return!1;if(this.data[r]=s,o&&this.userDeltas.set(r,s),s===_.WATER||s===_.LAVA)this.fluidLevels.has(r)||this.fluidLevels.set(r,s===_.WATER?6:4),this.activeFluids.add(r);else if(s===_.AIR){this.fluidLevels.delete(r),this.activeFluids.delete(r);for(const[p,h,E]of[[t,e+1,n],[t+1,e,n],[t-1,e,n],[t,e,n+1],[t,e,n-1]]){if(!this.inBounds(p,h,E))continue;const g=this.getBlock(p,h,E);if(g===_.WATER||g===_.LAVA){const f=this.index(p,h,E);this.fluidLevels.has(f)||this.fluidLevels.set(f,g===_.WATER?6:4),this.activeFluids.add(f)}}}const c=Math.floor(t/Xe),l=Math.floor(n/Xe);this.markChunkDirty(c,l);const d=t%Xe,u=n%Xe;return d===0&&c>0&&this.markChunkDirty(c-1,l),d===Xe-1&&c<Ws-1&&this.markChunkDirty(c+1,l),u===0&&l>0&&this.markChunkDirty(c,l-1),u===Xe-1&&l<Vs-1&&this.markChunkDirty(c,l+1),!0}isSolid(t,e,n){if(e<Oe)return!0;if(!this.inBounds(t,e,n))return t<0||t>=_e||n<0||n>=Te;const s=this.data[this.index(t,e,n)];return fe[s]?.solid??!1}isOpaqueForAO(t,e,n){if(!this.inBounds(t,e,n))return!1;const s=this.data[this.index(t,e,n)];return fe[s]?.opaque??!1}markAllChunksDirty(){for(let t=0;t<Vs;t++)for(let e=0;e<Ws;e++)this.markChunkDirty(e,t)}markChunkDirty(t,e){t<0||t>=Ws||e<0||e>=Vs||this.dirtyChunks.add(`${t},${e}`)}rebuildDirtyChunks(t=64){let e=0;for(const n of Array.from(this.dirtyChunks)){this.dirtyChunks.delete(n);const[s,o]=n.split(",").map(Number);if(this.rebuildChunk(s,o),e++,e>=t)break}}rebuildChunk(t,e){const n=`${t},${e}`,s=this.chunkMeshes.get(n);s?.opaque&&(this.group.remove(s.opaque),s.opaque.geometry.dispose()),s?.water&&(this.group.remove(s.water),s.water.geometry.dispose());const o=[],r=[],a=[],c=[],l=[],d=[],u=[],p=[],h=t*Xe,E=e*Xe,g=1/We,f=1/$r,m=8e-4;for(let S=Oe;S<Hs;S++)for(let y=E;y<E+Xe;y++)for(let D=h;D<h+Xe;D++){const C=this.getBlock(D,S,y);if(C===_.AIR)continue;const R=fe[C];if(!R)continue;const w=!!R.translucent,T=w?l:o,M=w?d:r,I=w?u:a,W=w?p:c;for(let G=0;G<6;G++){const X=Lm[G],Z=D+X.dir[0],j=S+X.dir[1],nt=y+X.dir[2],Y=this.getBlock(Z,j,nt),ct=fe[Y];if(w){if(Y===C||ct?.opaque)continue}else if(R.cutout){if(ct?.opaque)continue}else if(ct?.opaque)continue;const dt=R.tiles[X.tileSlot],yt=dt%We,Nt=Math.floor(dt/We),Jt=yt*g+m,J=(yt+1)*g-m,ot=1-Nt*f-m,_t=1-(Nt+1)*f+m,st=T.length/3,bt=[];for(let Pt=0;Pt<4;Pt++){const wt=X.corners[Pt];T.push(D+wt.pos[0],S+wt.pos[1]-((C===_.WATER||C===_.LAVA)&&X.dir[1]===1?.12:0),y+wt.pos[2]);const ie=wt.uv[0]===0?Jt:J,Ot=wt.uv[1]===0?ot:_t;M.push(ie,Ot);let Ft=X.shade;if(R.emissive)bt.push(3),Ft=1;else{const N=this.isOpaqueForAO(D+wt.aoOffsets[0][0],S+wt.aoOffsets[0][1],y+wt.aoOffsets[0][2])?1:0,Ee=this.isOpaqueForAO(D+wt.aoOffsets[1][0],S+wt.aoOffsets[1][1],y+wt.aoOffsets[1][2])?1:0,kt=this.isOpaqueForAO(D+wt.aoOffsets[2][0],S+wt.aoOffsets[2][1],y+wt.aoOffsets[2][2])?1:0,Vt=N&&Ee?0:3-(N+Ee+kt);bt.push(Vt),Ft*=wm[Vt]}I.push(Ft,Ft,Ft)}bt[0]+bt[2]>bt[1]+bt[3]?W.push(st,st+1,st+2,st,st+2,st+3):W.push(st+1,st+2,st+3,st+1,st+3,st),R.isLego&&G===0&&Y===_.AIR&&this.appendLegoStuds(D,S+1,y,R.tiles[0],g,f,m,o,r,a,c)}}const v={};if(c.length>0){const S=new De;S.setAttribute("position",new de(o,3)),S.setAttribute("uv",new de(r,2)),S.setAttribute("color",new de(a,3)),S.setIndex(c),S.computeBoundingSphere();const y=new U(S,this.opaqueMat);this.group.add(y),v.opaque=y}if(p.length>0){const S=new De;S.setAttribute("position",new de(l,3)),S.setAttribute("uv",new de(d,2)),S.setAttribute("color",new de(u,3)),S.setIndex(p),S.computeBoundingSphere();const y=new U(S,this.waterMat);y.renderOrder=2,this.group.add(y),v.water=y}this.chunkMeshes.set(n,v)}appendLegoStuds(t,e,n,s,o,r,a,c,l,d,u){const p=s%We,h=Math.floor(s/We),E=(p+.5)*o,g=1-(h+.5)*r,f=.14,m=.13,v=[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],S=(y,D,C,R,w)=>{const T=c.length/3;c.push(...y,...D,...C,...R),l.push(E,g,E+a,g,E+a,g+a,E,g+a);for(let M=0;M<4;M++)d.push(w,w,w);u.push(T,T+1,T+2,T,T+2,T+3)};for(const[y,D]of v){const C=t+y-m,R=t+y+m,w=n+D-m,T=n+D+m,M=e,I=e+f;S([C,I,T],[R,I,T],[R,I,w],[C,I,w],1.05),S([C,M,T],[R,M,T],[R,I,T],[C,I,T],.88),S([R,M,w],[C,M,w],[C,I,w],[R,I,w],.78),S([R,M,T],[R,M,w],[R,I,w],[R,I,T],.72),S([C,M,w],[C,M,T],[C,I,T],[C,I,w],.72)}}raycast(t,e,n=7.5,s=!1){const o=e.x,r=e.y,a=e.z,c=Math.hypot(o,r,a);if(c<1e-6)return null;const l=o/c,d=r/c,u=a/c;let p=Math.floor(t.x),h=Math.floor(t.y),E=Math.floor(t.z);const g=l>0?1:-1,f=d>0?1:-1,m=u>0?1:-1,v=l===0?1/0:Math.abs(1/l),S=d===0?1/0:Math.abs(1/d),y=u===0?1/0:Math.abs(1/u);let D=l===0?1/0:(l>0?p+1-t.x:t.x-p)*v,C=d===0?1/0:(d>0?h+1-t.y:t.y-h)*S,R=u===0?1/0:(u>0?E+1-t.z:t.z-E)*y,w=0,T=0,M=0,I=0;for(;w<=n;){if(this.inBounds(p,h,E)){const W=this.getBlock(p,h,E);if(!(W===_.AIR||W===_.PORTAL_ROSIE||W===_.PORTAL_HARVEY||W===_.PORTAL_XMAS||!s&&(W===_.WATER||W===_.LAVA)))return{x:p,y:h,z:E,nx:T,ny:M,nz:I,placeX:p+T,placeY:h+M,placeZ:E+I,blockId:W,distance:w}}D<C?D<R?(p+=g,w=D,D+=v,T=-g,M=0,I=0):(E+=m,w=R,R+=y,T=0,M=0,I=-m):C<R?(h+=f,w=C,C+=S,T=0,M=-f,I=0):(E+=m,w=R,R+=y,T=0,M=0,I=-m)}return null}getHighestSolidY(t,e){const n=Math.max(0,Math.min(_e-1,Math.floor(t))),s=Math.max(0,Math.min(Te-1,Math.floor(e)));for(let o=Hs-1;o>=Oe;o--)if(this.isSolid(n,o,s))return o+1;return Oe+1}serializeDeltas(){return Array.from(this.userDeltas.entries())}applyDeltas(t){this.userDeltas.clear();for(const[e,n]of t)e>=0&&e<this.data.length&&(this.data[e]=n,this.userDeltas.set(e,n));this.markAllChunksDirty()}detonateTNT(t,e,n,s=2.6,o,r){const a=[];this.inBounds(t,e,n)&&(this.setBlock(t,e,n,_.AIR,!0),a.push([t,e,n]));const c=Math.ceil(s),l=s*s;for(let d=-c;d<=c;d++)for(let u=-c;u<=c;u++)for(let p=-c;p<=c;p++){if(p===0&&d===0&&u===0||p*p+d*d*1.15+u*u>l)continue;const h=t+p,E=e+d,g=n+u;if(!this.inBounds(h,E,g)||E<=Oe)continue;const f=this.getBlock(h,E,g);if(f===_.AIR||f===_.OBSIDIAN)continue;if(f===_.TNT_POPPER){this.setBlock(h,E,g,_.AIR,!0),a.push([h,E,g]),r?.(h,E,g);continue}const m=fe[f];!m||!m.breakable||this.setBlock(h,E,g,_.AIR,!0)&&(a.push([h,E,g]),o?.(f,h,E,g))}return a}stepFluids(t){if(this.activeFluids.size===0)return 0;const e=Array.from(this.activeFluids).slice(0,96),n=_e*Te;let s=0;for(const o of e){this.activeFluids.delete(o);const r=this.data[o];if(r!==_.WATER&&r!==_.LAVA)continue;const a=Math.floor(o/n),c=a+Oe,l=o-a*n,d=Math.floor(l/_e),u=l-d*_e,p=r===_.WATER?6:4,h=this.fluidLevels.get(o)??p;if(c-1>Oe){const g=this.getBlock(u,c-1,d);if(g===_.AIR){const f=this.index(u,c-1,d);this.fluidLevels.set(f,p-1),this.setBlock(u,c-1,d,r,!0)&&(s++,t?.(u,c-1,d,r)),this.activeFluids.add(o);continue}(r===_.WATER&&g===_.LAVA||r===_.LAVA&&g===_.WATER)&&this.setBlock(u,c-1,d,_.OBSIDIAN,!0)&&(s++,t?.(u,c-1,d,_.OBSIDIAN))}if(!(h<=1||!(this.isSolid(u,c-1,d)||(this.getBlock(u,c-1,d)===_.WATER||this.getBlock(u,c-1,d)===_.LAVA)&&this.isSolid(u,c-2,d))))for(const[g,f]of[[u+1,d],[u-1,d],[u,d+1],[u,d-1]]){if(g<=1||g>=_e-2||f<=1||f>=Te-2)continue;const m=this.getBlock(g,c,f);if(r===_.WATER&&m===_.LAVA||r===_.LAVA&&m===_.WATER)this.setBlock(g,c,f,_.COBBLESTONE,!0)&&(s++,t?.(g,c,f,_.COBBLESTONE));else if(m===_.AIR){const S=c-1>Oe&&this.getBlock(g,c-1,f)===_.AIR?Math.max(h-1,3):h-1,y=this.index(g,c,f);this.fluidLevels.set(y,S),this.setBlock(g,c,f,r,!0)&&(s++,t?.(g,c,f,r))}}}return s}}const Ki={label:"👑 ROSIE'S CASTLE PORTAL",x:76.5,z:51.5,arrivalX:33.5,arrivalY:9.5,arrivalZ:61.5,arrivalYaw:0},Yi={label:"⚽ HARVEY'S STADIUM PORTAL",x:45.5,z:58.5,arrivalX:68.5,arrivalY:10.5,arrivalZ:58.5,arrivalYaw:0},Im=[{name:"North Stand Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:23.2,maxZ:26.2},{name:"South Kop Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:61.8,maxZ:64.8}],zo=[{id:"home",label:"Home",emoji:"🏠",x:68.5,y:10.5,z:58.5,yaw:0,pitch:.09},{id:"stadium",label:"Pitch",emoji:"⚽",x:33.5,y:9.5,z:46.8,yaw:0,pitch:-.05},{id:"lego",label:"LEGO",emoji:"🧱",x:92.5,y:9.5,z:56.5,yaw:0,pitch:.05},{id:"mine",label:"Mine",emoji:"⛏️",x:96.5,y:9.2,z:76.2,yaw:Math.PI,pitch:-.05},{id:"lava",label:"Arena",emoji:"🌋",x:64.5,y:9.5,z:79.5,yaw:Math.PI,pitch:.1},{id:"obby",label:"Obby",emoji:"☁️",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}],zn={x:96.5,y:3.5,z:89.5},qs={x:96.5,y:8.5,z:79.5},Xs={label:"🎄✨ SECRET CHRISTMAS PORTAL!",x:80.5,z:77.5,arrivalX:64.5,arrivalY:9.5,arrivalZ:62.5,arrivalYaw:0},Ho=[{id:"tree",label:"Xmas Tree",emoji:"🎄",x:64.5,y:9.5,z:61.5,yaw:0,pitch:.14},{id:"santa",label:"Workshop",emoji:"🎅",x:34.5,y:9.5,z:55.5,yaw:0,pitch:.08},{id:"rink",label:"Ice Rink",emoji:"⛸️",x:96.5,y:9.5,z:65.5,yaw:0,pitch:.05},{id:"gifts",label:"Presents",emoji:"🎁",x:64.5,y:9.5,z:53.5,yaw:0,pitch:.1}],Wo=[{id:"castle",label:"Castle",emoji:"🏰",x:33.5,y:9.5,z:61.5,yaw:0,pitch:.1},{id:"frozen",label:"Frozen",emoji:"❄️",x:94.5,y:9.5,z:59.5,yaw:0,pitch:.12},{id:"meadow",label:"Unicorns",emoji:"🦄",x:64.5,y:9.5,z:78.5,yaw:Math.PI,pitch:.1},{id:"pool",label:"Lagoon",emoji:"🏊‍♀️",x:64.5,y:9.5,z:58.5,yaw:0,pitch:.1},{id:"obby",label:"Sky Obby",emoji:"☁️",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}],Om={H:["10001","10001","10001","11111","10001","10001","10001"],A:["01110","10001","10001","11111","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],V:["10001","10001","10001","10001","10001","01010","00100"],E:["11111","10000","10000","11110","10000","10000","11111"],Y:["10001","10001","01010","00100","00100","00100","00100"],O:["01110","10001","10001","10001","10001","10001","01110"],S:["01111","10000","10000","01110","00001","00001","11110"],I:["11111","00100","00100","00100","00100","00100","11111"],X:["10001","10001","01010","00100","01010","10001","10001"],M:["10001","11011","10101","10101","10001","10001","10001"],D:["11110","10001","10001","10001","10001","10001","11110"]};function H(i,t,e,n,s,o,r,a){const c=Math.max(0,Math.min(t,s)),l=Math.min(_e-1,Math.max(t,s)),d=Math.max(Oe,Math.min(e,o)),u=Math.min(47,Math.max(e,o)),p=Math.max(0,Math.min(n,r)),h=Math.min(Te-1,Math.max(n,r));for(let E=d;E<=u;E++)for(let g=p;g<=h;g++)for(let f=c;f<=l;f++)i.data[i.index(f,E,g)]=a}function Ci(i,t,e,n,s=7){const o=n==="to-christmas"?_.CANDY_CANE:n==="to-rosie"?_.CASTLE_PINK_BRICK:_.LEEDS_BLUE,r=n==="to-christmas"||n==="to-rosie"?_.GOLD_BLOCK:_.LEEDS_YELLOW,a=n==="to-christmas"?_.PURE_SNOW:n==="to-rosie"?_.ROYAL_CARPET:_.LEEDS_WHITE,c=n==="to-christmas"?_.XMAS_PRESENT:n==="to-rosie"?_.ROSIE_CROWN:_.HARVEY_GOLD_9,l=n==="to-christmas"?_.PORTAL_XMAS:n==="to-rosie"?_.PORTAL_ROSIE:_.PORTAL_HARVEY;H(i,t-4,s,e-3,t+4,s,e+4,r),H(i,t-2,s,e-3,t+2,s,e+4,a),H(i,t-4,s+1,e-3,t+4,s+8,e+4,_.AIR),H(i,t-3,s+1,e,t-3,s+6,e+1,o),H(i,t+3,s+1,e,t+3,s+6,e+1,o),H(i,t-3,s+6,e,t+3,s+6,e+1,o),H(i,t-2,s+1,e,t+2,s+5,e+1,l);for(const d of[e,e+1])i.data[i.index(t-3,s+6,d)]=_.GLOWSTONE,i.data[i.index(t+3,s+6,d)]=_.GLOWSTONE;H(i,t-2,s+7,e,t+2,s+7,e+1,r),i.data[i.index(t,s+8,e)]=c,i.data[i.index(t,s+8,e+1)]=c}function il(i,t){const e=[[45,9,77,_.SLIME_BOUNCE],[41,12,81,t?_.BRICK_PINK:_.LEGO_RED],[37,14,84,t?_.BRICK_SKY:_.LEGO_BLUE],[34,16,88,t?_.CLOUD_BOUNCE:_.SLIME_BOUNCE],[34,20,93,t?_.RAINBOW_PRISM:_.LEGO_YELLOW],[38,22,97,t?_.BRICK_MINT:_.LEGO_GREEN],[42,24,99,t?_.CLOUD_BOUNCE:_.SLIME_BOUNCE]];for(const[n,s,o,r]of e)H(i,n-1,s,o-1,n+1,s,o+1,r);H(i,38,27,101,46,27,109,t?_.CLOUD_BOUNCE:_.PEARL_MARBLE),H(i,39,28,102,45,28,108,_.GOLD_BLOCK),i.data[i.index(42,29,105)]=t?_.ROSIE_CROWN:_.HARVEY_GOLD_9,i.data[i.index(39,29,102)]=_.DIAMOND_BLOCK,i.data[i.index(45,29,102)]=_.DIAMOND_BLOCK,i.data[i.index(39,29,108)]=_.GLOWSTONE,i.data[i.index(45,29,108)]=_.GLOWSTONE}function Pm(i,t="harvey"){if(i.clearFluidState(),i.data.fill(_.AIR),t==="christmas"){Hm(i),i.markAllChunksDirty();return}if(t==="rosie"||t==="frozen"||t==="rainbow"){Fm(i,t),i.markAllChunksDirty();return}if(t==="lego"){Qs(i);for(let e=0;e<Te;e++)for(let n=0;n<_e;n++){for(let o=2;o<=6;o++)i.data[i.index(n,o,e)]=_.DIRT;const s=(Math.floor(n/16)+Math.floor(e/16))%2===0;i.data[i.index(n,7,e)]=s?_.LEGO_GREEN:_.GRASS}Js(i,"HARVEY",52,!1),fc(i),Ci(i,76,51,"to-rosie"),i.markAllChunksDirty();return}Qs(i);for(let e=0;e<Te;e++)for(let n=0;n<_e;n++){const s=Math.sin(n*.075)*2.1+Math.cos(e*.07)*2.1+Math.sin((n+e)*.045)*1.6;let o=Math.round(7.5+s);e<18&&(o=Math.max(o,11+Math.round((18-e)*.35)));const r=n>=11&&n<=55&&e>=18&&e<=70,a=n>=55&&n<=80&&e>=46&&e<=76,c=n>=78&&n<=112&&e>=26&&e<=64,l=n>=46&&n<=84&&e>=75&&e<=112,d=n>=84&&n<=105&&e>=74&&e<=97;(r||a||c||l||d)&&(o=7);const u=!r&&!a&&!c&&!l&&!d&&e>66&&e<74&&n>84&&n<118;u&&(o=5);for(let p=2;p<=o;p++){let h=_.STONE;if(p===o)h=o<=5?_.SAND:_.GRASS;else if(p>=o-2)h=_.DIRT;else{const g=((n*26544357^p*19349663^e*83492791)>>>0)%100;g<9?h=_.IRON_ORE:g>=9&&g<16&&(h=_.COAL_ORE)}i.data[i.index(n,p,e)]=h}u&&(i.data[i.index(n,6,e)]=_.WATER,i.data[i.index(n,7,e)]=_.WATER)}Js(i,"HARVEY",52,!1),Dm(i),Nm(i),fc(i),Bm(i),il(i,!1),Um(i),Ci(i,76,51,"to-rosie");for(const[e,n]of[[8,18],[6,40],[8,66],[18,82],[108,80],[114,48],[116,26],[92,18],[38,14]])sl(i,e,i.getHighestSolidY(e,n),n,_.OAK_LOG,_.LEAVES);i.markAllChunksDirty()}function sl(i,t,e,n,s,o){H(i,t,e,n,t,e+4,n,s),H(i,t-2,e+3,n-2,t+2,e+4,n+2,o),H(i,t-1,e+5,n-1,t+1,e+6,n+1,o),H(i,t,e,n,t,e+4,n,s)}function Js(i,t,e,n){const r=n?_.LAVENDER_BLOCK:_.LEEDS_BLUE,a=n?_.GOLD_BLOCK:_.LEEDS_YELLOW;H(i,e-2,12,14,e+t.length*6+1,14,16,r),H(i,e-2,14,16,e+t.length*6+1,14,16,a);for(let c=0;c<t.length;c++){const l=Om[t[c]];if(!l)continue;const d=e+c*6,u=n?c%2===0?_.ROSE_QUARTZ:_.FROZEN_CRYSTAL_ICE:_.LEEDS_WHITE,p=n?_.MAGENTA_SPIRE:_.LEEDS_BLUE;for(let h=0;h<7;h++)for(let E=0;E<5;E++)if(l[h][E]==="1"){const g=15+(6-h);i.data[i.index(d+E,g,16)]=h===0?_.GOLD_BLOCK:u,i.data[i.index(d+E,g,15)]=p}}for(let c=e;c<=e+t.length*6-2;c+=6)i.data[i.index(c,14,17)]=_.GLOWSTONE}function Dm(i){for(let c=24;c<=64;c++){const l=Math.floor((c-26)/3)%2===0;for(let d=17;d<=49;d++){i.data[i.index(d,7,c)]=l?_.PITCH_TURF_LIGHT:_.PITCH_TURF_DARK;for(let u=8;u<=24;u++)i.data[i.index(d,u,c)]=_.AIR}}for(let c=19;c<=47;c++)i.data[i.index(c,7,26)]=_.PITCH_WHITE_LINE,i.data[i.index(c,7,62)]=_.PITCH_WHITE_LINE,i.data[i.index(c,7,44)]=_.PITCH_WHITE_LINE;for(let c=26;c<=62;c++)i.data[i.index(19,7,c)]=_.PITCH_WHITE_LINE,i.data[i.index(47,7,c)]=_.PITCH_WHITE_LINE;for(let c=-4;c<=4;c++)for(let l=-4;l<=4;l++)Math.round(Math.hypot(l,c))===4&&(i.data[i.index(33+l,7,44+c)]=_.PITCH_WHITE_LINE);i.data[i.index(33,7,44)]=_.PITCH_WHITE_LINE;for(let c=26;c<=40;c++)i.data[i.index(c,7,32)]=_.PITCH_WHITE_LINE,i.data[i.index(c,7,56)]=_.PITCH_WHITE_LINE;for(let c=0;c<=6;c++)i.data[i.index(26,7,26+c)]=_.PITCH_WHITE_LINE,i.data[i.index(40,7,26+c)]=_.PITCH_WHITE_LINE,i.data[i.index(26,7,62-c)]=_.PITCH_WHITE_LINE,i.data[i.index(40,7,62-c)]=_.PITCH_WHITE_LINE;const a=(c,l)=>{const d=c+l*3,u=Math.min(c,d),p=Math.max(c,d);H(i,29,8,d,37,12,d,_.GOAL_NET),H(i,29,12,u,37,12,p,_.GOAL_NET),H(i,29,8,u,29,12,p,_.GOAL_NET),H(i,37,8,u,37,12,p,_.GOAL_NET),H(i,29,8,c,29,12,c,_.LEEDS_WHITE),H(i,37,8,c,37,12,c,_.LEEDS_WHITE),H(i,29,12,c,37,12,c,_.LEEDS_WHITE),H(i,30,8,Math.min(c,c+l*2),36,11,Math.max(c,c+l*2),_.AIR)};a(26,-1),a(62,1);for(let c=0;c<5;c++){const l=8+c,d=c%3===0?_.LEEDS_BLUE:c%3===1?_.LEEDS_WHITE:_.LEEDS_YELLOW;H(i,16-c,8,24,16-c,l,64,d),H(i,50+c,8,24,50+c,l,41,d),H(i,50+c,8,47,50+c,l,64,d)}H(i,11,14,24,12,15,64,_.LEEDS_BLUE),H(i,12,15,24,12,15,64,_.LEEDS_YELLOW);for(let c=28;c<=60;c+=8)i.data[i.index(12,14,c)]=_.LEEDS_CREST,i.data[i.index(54,14,c)]=_.HARVEY_GOLD_9;H(i,54,14,24,55,15,41,_.LEEDS_BLUE),H(i,54,14,47,55,15,64,_.LEEDS_BLUE),H(i,50,12,41,55,13,47,_.LEEDS_BLUE),i.data[i.index(55,13,44)]=_.HARVEY_GOLD_9,i.data[i.index(55,13,43)]=_.LEEDS_CREST,i.data[i.index(55,13,45)]=_.LEEDS_CREST;for(const[c,l]of[[15,21],[51,21],[15,67],[51,67]])H(i,c,8,l,c,21,l,_.STONE_BRICK),H(i,c-1,22,l-1,c+1,24,l+1,_.GLOWSTONE),H(i,c-1,25,l-1,c+1,25,l+1,_.LEEDS_BLUE)}function Nm(i){H(i,50,7,43,66,7,45,_.STONE_BRICK),H(i,63,7,43,65,7,79,_.STONE_BRICK),H(i,65,7,54,86,7,56,_.STONE_BRICK);const t=67,e=73,n=60,s=66;H(i,t,7,n,e,11,s,_.OAK_PLANKS),H(i,t+1,8,n+1,e-1,11,s-1,_.AIR);for(const o of[t,e])for(const r of[n,s])H(i,o,8,r,o,11,r,_.OAK_LOG);H(i,t,8,n+2,t,10,n+4,_.AIR),H(i,t+2,9,n,t+4,10,n,_.GLASS),H(i,e,9,n+2,e,10,n+4,_.GLASS),H(i,e-1,8,s-1,e-1,9,s-1,_.BOOKSHELF),i.data[i.index(t+3,11,n+3)]=_.GLOWSTONE,i.data[i.index(t,11,n+3)]=_.HARVEY_GOLD_9,H(i,t-1,12,n-1,e+1,12,s+1,_.LEGO_RED),H(i,t,13,n,e,13,s,_.LEGO_YELLOW),H(i,60,8,52,61,8,53,_.SLIME_BOUNCE)}function fc(i){H(i,84,7,38,100,7,54,_.LEGO_GREEN);const t=[_.LEGO_RED,_.LEGO_YELLOW,_.LEGO_BLUE,_.LEGO_ORANGE,_.LEGO_PURPLE];for(let e=0;e<=16;e++){const n=t[e%t.length];i.data[i.index(84+e,7,38)]=n,i.data[i.index(84+e,7,54)]=n,i.data[i.index(84,7,38+e)]=n,i.data[i.index(100,7,38+e)]=n}H(i,88,8,32,89,13,34,_.LEGO_RED),H(i,95,8,32,96,13,34,_.LEGO_BLUE),H(i,88,14,32,96,15,34,_.LEGO_YELLOW),H(i,90,16,32,94,16,34,_.LEGO_ORANGE),H(i,103,8,42,106,9,47,_.LEGO_BLUE),H(i,103,10,43,106,11,48,_.LEGO_RED),H(i,103,12,42,106,13,46,_.LEGO_YELLOW),H(i,80,8,45,82,8,47,_.SLIME_BOUNCE)}function Bm(i){const t=[[64,8,83,_.EMERALD_SAFE],[64,9,86,_.LEGO_RED],[61,10,89,_.LEGO_YELLOW],[58,11,91,_.SLIME_BOUNCE],[58,14,95,_.EMERALD_SAFE],[62,15,97,_.LEGO_BLUE],[66,16,97,_.LEGO_ORANGE],[70,17,95,_.OAK_PLANKS],[68,8,84,_.LEGO_BLUE],[71,9,86,_.LEGO_GREEN],[73,10,89,_.LEGO_YELLOW],[74,11,92,_.SLIME_BOUNCE]];for(const[e,n,s,o]of t)H(i,e-1,8,s-1,e+1,n-1,s+1,_.STONE_BRICK),H(i,e-1,n,s-1,e+1,n,s+1,o);H(i,63,8,100,65,17,102,_.STONE_BRICK),H(i,61,18,98,67,18,104,_.GOLD_BLOCK),H(i,62,18,99,66,18,103,_.EMERALD_SAFE),i.data[i.index(64,19,101)]=_.HARVEY_GOLD_9,i.data[i.index(61,19,98)]=_.GLOWSTONE,i.data[i.index(67,19,98)]=_.GLOWSTONE,i.data[i.index(61,19,104)]=_.GLOWSTONE,i.data[i.index(67,19,104)]=_.GLOWSTONE}function Qs(i){for(let n=0;n<Te;n++)for(let s=0;s<_e;s++){i.data[i.index(s,Oe,n)]=_.BEDROCK;const o=s===0||s===_e-1||n===0||n===Te-1;for(let r=Oe+1;r<=1;r++){if(o){i.data[i.index(s,r,n)]=_.BEDROCK;continue}let a=r<=-18&&(s*7+n*11)%5===0?_.OBSIDIAN:_.DEEPSLATE;const l=((s*73856093^r*19349663^n*83492791)>>>0)%100;r<=-10&&l<4?a=_.DEEP_DIAMOND_ORE:r<=-9&&l>=4&&l<7?a=_.DINO_FOSSIL:r<=-5&&l>=7&&l<12?a=_.DEEP_GOLD_ORE:r<=-4&&l>=12&&l<17?a=_.EMERALD_ORE:l>=17&&l<23?a=_.IRON_ORE:l>=23&&l<29&&(a=_.COAL_ORE),i.data[i.index(s,r,n)]=a}}const t=(n,s,o,r,a,c)=>{for(let l=a;l<=c;l++){const d=(l-a)/Math.max(1,c-a),u=d>.55?1-(d-.55)*.95:1,p=o*u,h=r*u;for(let E=Math.max(2,Math.floor(s-h));E<=Math.min(Te-3,Math.ceil(s+h));E++)for(let g=Math.max(2,Math.floor(n-p));g<=Math.min(_e-3,Math.ceil(n+p));g++){const f=(g-n)/Math.max(1,p),m=(E-s)/Math.max(1,h);f*f+m*m<=1&&(i.data[i.index(g,l,E)]=_.AIR)}}for(let l=0;l<16;l++){const d=l/16*Math.PI*2,u=Math.round(n+Math.cos(d)*(o-1.5)),p=Math.round(s+Math.sin(d)*(r-1.5));if(i.inBounds(u,a-1,p)){const g=l%4===0?_.DEEP_DIAMOND_ORE:l%4===1?_.DEEP_GOLD_ORE:l%4===2?_.EMERALD_ORE:_.GLOWSTONE;i.data[i.index(u,a,p)]=g}const h=Math.round(n+Math.cos(d)*(o*.55)),E=Math.round(s+Math.sin(d)*(r*.55));l%2===0&&i.inBounds(h,c,E)&&(i.data[i.index(h,c,E)]=l%4===0?_.AURORA_GLOW:_.GLOWSTONE)}};t(94,90,13,12,-15,-3),t(66,64,13,12,-15,-4),t(34,44,13,12,-15,-4);const e=(n,s,o,r)=>{const a=Math.max(Math.abs(o-n),Math.abs(r-s));for(let c=0;c<=a;c++){const l=a===0?0:c/a,d=Math.round(n+(o-n)*l),u=Math.round(s+(r-s)*l);H(i,d-2,-15,u-2,d+2,-11,u+2,_.AIR),H(i,d-2,-16,u-2,d+2,-16,u+2,_.DEEPSLATE),c%5===0&&(i.data[i.index(d,-11,u)]=_.GLOWSTONE,i.data[i.index(d-2,-14,u)]=_.DEEP_GOLD_ORE,i.data[i.index(d+2,-14,u)]=_.DEEP_DIAMOND_ORE)}};e(86,84,73,69),e(59,59,41,49),H(i,95,-4,91,97,0,93,_.AIR),H(i,94,-16,90,98,-16,94,_.EMERALD_SAFE),H(i,95,-15,91,97,-15,93,_.SLIME_BOUNCE),H(i,91,-9,89,93,-9,91,_.SLIME_BOUNCE),H(i,91,-10,89,93,-10,91,_.GOLD_BLOCK),H(i,86,-15,86,88,-12,88,_.DEEP_DIAMOND_ORE),i.data[i.index(87,-11,87)]=_.DIAMOND_BLOCK,i.data[i.index(87,-10,87)]=_.AURORA_GLOW,H(i,61,-12,64,71,-12,64,_.DINO_FOSSIL);for(const n of[62,65,68])H(i,n,-15,61,n,-12,61,_.DINO_FOSSIL),H(i,n,-15,67,n,-12,67,_.DINO_FOSSIL),H(i,n,-12,61,n,-12,67,_.DINO_FOSSIL);H(i,72,-13,62,74,-10,66,_.DINO_FOSSIL),i.data[i.index(74,-11,63)]=_.GLOWSTONE,i.data[i.index(74,-11,65)]=_.GLOWSTONE,H(i,65,-15,58,67,-15,60,_.SLIME_BOUNCE),H(i,31,-15,41,37,-15,47,_.DEEP_GOLD_ORE),H(i,32,-14,42,36,-14,46,_.DEEP_DIAMOND_ORE),H(i,33,-13,43,35,-13,45,_.DIAMOND_BLOCK),i.data[i.index(34,-12,44)]=_.HARVEY_GOLD_9,i.data[i.index(34,-11,44)]=_.GLOWSTONE,H(i,39,-15,43,41,-15,45,_.SLIME_BOUNCE),t(80,77,9,9,-15,-4),H(i,73,-16,70,87,-16,84,_.SNOW_GRASS),Ci(i,80,77,"to-christmas",-16);for(const[n,s]of[[75,73],[85,73],[75,82],[85,82]])H(i,n,-15,s,n,-12,s,_.CANDY_CANE),i.data[i.index(n,-11,s)]=_.GLOWSTONE;i.data[i.index(76,-15,75)]=_.XMAS_PRESENT,i.data[i.index(84,-15,75)]=_.XMAS_PRESENT}function Um(i){H(i,65,7,75,98,7,77,_.STONE_BRICK),H(i,92,7,75,100,7,81,_.STONE_BRICK),H(i,91,8,75,101,16,80,_.AIR),H(i,91,8,82,101,11,96,_.STONE),H(i,91,12,82,101,12,96,_.GRASS),H(i,92,13,83,100,13,95,_.GRASS),H(i,92,1,81,100,11,95,_.BEDROCK),H(i,93,2,82,99,10,94,_.STONE_BRICK),H(i,94,3,87,98,9,93,_.AIR);for(let t=0;t<5;t++){const e=82+t,n=7-t;H(i,94,2,e,98,n,e,_.STONE_BRICK),H(i,94,n+1,e,98,Math.min(10,n+4),e,_.AIR),t%2===0&&(i.data[i.index(94,Math.min(10,n+3),e)]=_.GLOWSTONE,i.data[i.index(98,Math.min(10,n+3),e)]=_.GLOWSTONE)}for(const[t,e]of[[94,87],[98,87],[94,93],[98,93]])H(i,t,3,e,t,6,e,_.LEEDS_BLUE),i.data[i.index(t,7,e)]=_.GLOWSTONE;H(i,95,2,88,97,2,90,_.GOLD_BLOCK),i.data[i.index(96,3,89)]=_.DIAMOND_BLOCK,H(i,95,1,91,97,2,93,_.DEEPSLATE),H(i,92,8,80,93,13,81,_.OAK_LOG),H(i,99,8,80,100,13,81,_.OAK_LOG),H(i,92,12,80,100,13,81,_.OAK_PLANKS),H(i,94,8,80,98,11,80,_.AIR),i.data[i.index(93,11,79)]=_.GLOWSTONE,i.data[i.index(99,11,79)]=_.GLOWSTONE,H(i,94,14,80,98,14,81,_.GOLD_BLOCK),H(i,95,15,80,97,15,80,_.DIAMOND_BLOCK),i.data[i.index(96,16,80)]=_.HARVEY_GOLD_9,H(i,94,8,81,98,11,81,_.OBSIDIAN),i.data[i.index(96,9,81)]=_.GOLD_BLOCK,i.data[i.index(96,10,81)]=_.DIAMOND_BLOCK}function pc(i,t=!1){for(let e=8;e<=11;e++)for(let n=94;n<=98;n++)i.setBlock(n,e,81,_.AIR,t),e>=8&&i.setBlock(n,e,80,_.AIR,t)}function Fm(i,t){Qs(i);for(let e=0;e<Te;e++)for(let n=0;n<_e;n++){const s=t==="frozen"||t==="rosie"&&n>=76&&e<=68,o=t==="rainbow"?0:Math.sin(n*.07)*1.8+Math.cos(e*.07)*1.8+Math.sin((n+e)*.04)*1.3;let r=Math.round(7.4+o);e<18&&(r=Math.max(r,11+Math.round((18-e)*.35)));const a=n>=14&&n<=53&&e>=22&&e<=65,c=n>=53&&n<=77&&e>=38&&e<=74,l=n>=77&&n<=112&&e>=22&&e<=64,d=n>=44&&n<=86&&e>=74&&e<=112;(a||c||l||d||t==="rainbow")&&(r=7);const u=t==="rosie"&&n>=17&&n<=49&&e>=25&&e<=55&&(n<=19||n>=47||e<=27||e>=53)&&!(n>=31&&n<=35&&e>=52),p=t==="rosie"&&n>=57&&n<=71&&e>=42&&e<=51;(u||p)&&(r=5);for(let h=2;h<=r;h++){let E=h<=r-2?_.STONE:_.DIRT;if(h<=r-2){const f=((n*26544357^h*19349663^e*83492791)>>>0)%100;f<9?E=_.IRON_ORE:f>=9&&f<16&&(E=_.COAL_ORE)}h===r&&(r<=5?E=s?_.PACKED_ICE:_.PEARL_MARBLE:s?E=_.SNOW_GRASS:E=_.FLOWER_GRASS),i.data[i.index(n,h,e)]=E}(u||p)&&(i.data[i.index(n,6,e)]=_.WATER,i.data[i.index(n,7,e)]=_.WATER)}if(Js(i,"ROSIE",50,!0),t!=="frozen"&&km(i),t!=="rainbow"&&Gm(i,t==="frozen"?48:94),zm(i),il(i,!0),t==="rosie"){H(i,35,7,57,94,7,59,_.PEARL_MARBLE),H(i,63,7,52,65,7,81,_.PEARL_MARBLE),H(i,63,7,41,72,7,52,_.ROSE_QUARTZ);for(let e=42;e<=51;e++)for(let n=57;n<=71;n++)i.data[i.index(n,6,e)]=_.WATER,i.data[i.index(n,7,e)]=_.WATER;H(i,64,8,51,64,8,52,_.GOLD_BLOCK),i.data[i.index(64,8,50)]=_.CLOUD_BOUNCE}Ci(i,45,58,"to-harvey");for(const[e,n,s]of[[10,32,!1],[10,56,!1],[24,74,!1],[88,82,!1],[104,74,!1],[82,20,!0],[114,34,!0],[114,54,!0],[42,16,!1]]){const o=s||t==="frozen";sl(i,e,i.getHighestSolidY(e,n),n,o?_.PACKED_ICE:_.BIRCH_LOG,o?_.FROZEN_CRYSTAL_ICE:_.CHERRY_BLOSSOM)}}function Vi(i,t,e,n){for(let s=8;s<=n;s++){const o=s%4===0?_.PEARL_MARBLE:_.CASTLE_PINK_BRICK;H(i,t-2,s,e-2,t+2,s,e+2,o),i.data[i.index(t-2,s,e-2)]=_.AIR,i.data[i.index(t+2,s,e-2)]=_.AIR,i.data[i.index(t-2,s,e+2)]=_.AIR,i.data[i.index(t+2,s,e+2)]=_.AIR}H(i,t-3,n+1,e-3,t+3,n+1,e+3,_.MAGENTA_SPIRE),H(i,t-2,n+2,e-2,t+2,n+3,e+2,_.MAGENTA_SPIRE),H(i,t-1,n+4,e-1,t+1,n+5,e+1,_.LAVENDER_BLOCK),H(i,t,n+6,e,t,n+8,e,_.GOLD_BLOCK),i.data[i.index(t,n+9,e)]=_.GLOWSTONE}function km(i){H(i,20,7,28,46,7,52,_.PEARL_MARBLE),H(i,22,8,30,44,13,50,_.CASTLE_PINK_BRICK),H(i,23,8,31,43,13,49,_.AIR);for(let t=22;t<=44;t+=2)i.data[i.index(t,14,30)]=_.GOLD_BLOCK,i.data[i.index(t,14,50)]=_.GOLD_BLOCK;for(let t=30;t<=50;t+=2)i.data[i.index(22,14,t)]=_.GOLD_BLOCK,i.data[i.index(44,14,t)]=_.GOLD_BLOCK;for(const t of[26,39])H(i,t,10,50,t+1,12,50,_.PINK_GLASS),H(i,t,10,30,t+1,12,30,_.PINK_GLASS);H(i,28,14,31,38,18,41,_.ROSE_QUARTZ),H(i,29,14,32,37,17,40,_.AIR),H(i,31,15,41,35,17,41,_.PINK_GLASS),i.data[i.index(33,16,41)]=_.ROSIE_CROWN,Vi(i,22,30,16),Vi(i,44,30,16),Vi(i,22,50,16),Vi(i,44,50,16),Vi(i,33,35,22),H(i,31,8,50,35,12,50,_.AIR),H(i,30,12,50,36,13,50,_.GOLD_BLOCK),i.data[i.index(33,13,50)]=_.ROSIE_CROWN,H(i,31,7,33,35,7,60,_.PEARL_MARBLE),H(i,32,7,33,34,7,60,_.ROYAL_CARPET),H(i,31,8,32,35,8,34,_.GOLD_BLOCK),H(i,32,9,32,34,11,32,_.GOLD_BLOCK),i.data[i.index(33,9,33)]=_.ROYAL_CARPET,i.data[i.index(32,9,33)]=_.GOLD_BLOCK,i.data[i.index(34,9,33)]=_.GOLD_BLOCK,i.data[i.index(33,10,32)]=_.ROSIE_CROWN,i.data[i.index(33,12,32)]=_.DIAMOND_BLOCK,H(i,26,8,57,27,8,58,_.CLOUD_BOUNCE)}function Gm(i,t){H(i,t-12,7,28,t+12,7,56,_.PURE_SNOW),H(i,t-9,7,31,t+9,7,49,_.PACKED_ICE),H(i,t-8,8,32,t+8,14,48,_.FROST_BRICK),H(i,t-7,8,33,t+7,14,47,_.AIR);for(let n=0;n<5;n++){const s=8+n,o=54-n;H(i,t-2,8,o,t+2,s,o,_.FROZEN_CRYSTAL_ICE),i.data[i.index(t-3,s+1,o)]=_.DIAMOND_BLOCK,i.data[i.index(t+3,s+1,o)]=_.DIAMOND_BLOCK}H(i,t-2,8,48,t+2,11,48,_.AIR),H(i,t-4,12,47,t+4,12,50,_.FROZEN_CRYSTAL_ICE),H(i,t-2,13,48,t+2,15,48,_.AIR);for(const[n,s,o]of[[t-8,32,20],[t+8,32,20],[t-8,48,20],[t+8,48,20],[t,40,27]])H(i,n-2,8,s-2,n+2,o-5,s+2,_.PACKED_ICE),H(i,n-1,o-4,s-1,n+1,o-2,s+1,_.FROZEN_CRYSTAL_ICE),H(i,n,o-1,s,n,o,s,_.DIAMOND_BLOCK),i.data[i.index(n,o+1,s)]=_.AURORA_GLOW;H(i,t-6,8,34,t+6,15,46,_.AIR),H(i,t-1,8,38,t+1,9,40,_.DIAMOND_BLOCK),i.data[i.index(t,10,39)]=_.AURORA_GLOW;for(const[n,s]of[[t-6,53],[t+6,53],[t+9,51]])i.data[i.index(n,8,s)]=_.PURE_SNOW,i.data[i.index(n,9,s)]=_.PURE_SNOW,i.data[i.index(n,10,s)]=_.SNOWMAN_FACE}function zm(i){const t=[_.BRICK_PINK,_.LEGO_YELLOW,_.BRICK_MINT,_.BRICK_SKY,_.LEGO_PURPLE];for(let n=82;n<=90;n++)for(let s=58;s<=70;s++){const o=s===58||s===70||n===82||n===90;i.data[i.index(s,7,n)]=o?t[(s+n)%t.length]:_.LEGO_WHITE}const e=[_.LEGO_RED,_.BRICK_PINK,_.LEGO_YELLOW,_.BRICK_MINT,_.BRICK_SKY,_.LEGO_PURPLE,_.RAINBOW_PRISM];for(let n=0;n<e.length;n++){const s=14-n*.85;for(let o=0;o<=180;o+=4){const r=o*Math.PI/180,a=Math.round(64+Math.cos(r)*s),c=Math.round(8+Math.sin(r)*s*.95);i.inBounds(a,c,98)&&(i.data[i.index(a,c,98)]=e[n],i.data[i.index(a,c,99)]=e[n])}}H(i,49,8,97,52,9,100,_.CLOUD_BOUNCE),H(i,76,8,97,79,9,100,_.CLOUD_BOUNCE)}function Hm(i){Qs(i);for(let e=0;e<Te;e++)for(let n=0;n<_e;n++){const s=Math.sin(n*.065)*1.6+Math.cos(e*.065)*1.6+Math.sin((n+e)*.04)*1.2;let o=Math.round(7.4+s);e<18&&(o=Math.max(o,11+Math.round((18-e)*.35))),n>=20&&n<=112&&e>=26&&e<=78&&(o=7);for(let r=2;r<=o;r++){let a=_.STONE;r===o?a=_.SNOW_GRASS:r>=o-1&&(a=_.PURE_SNOW),i.data[i.index(n,r,e)]=a}}Js(i,"XMAS",53,!0),H(i,34,7,56,98,7,60,_.PEARL_MARBLE),H(i,62,7,38,66,7,70,_.PEARL_MARBLE),H(i,62,8,45,66,13,49,_.OAK_LOG);const t=[[11,13,8],[14,17,7],[18,21,5],[22,25,4],[26,28,3],[29,30,1]];for(const[e,n,s]of t)for(let o=e;o<=n;o++)for(let r=-s;r<=s;r++)for(let a=-s;a<=s;a++)if(a*a+r*r<=s*s+1){const c=a*a+r*r>=(s-1)*(s-1);let l=_.PINE_NEEDLES;if(c&&(Math.abs(a)+Math.abs(r)+o)%5===0){const d=a*3+r*7+o&3;l=d===0?_.LEGO_RED:d===1?_.GOLD_BLOCK:d===2?_.DIAMOND_BLOCK:_.GLOWSTONE}i.data[i.index(64+a,o,47+r)]=l}H(i,64,31,47,64,34,47,_.GOLD_BLOCK),H(i,62,32,47,66,32,47,_.GOLD_BLOCK),i.data[i.index(64,32,47)]=_.GLOWSTONE;for(const[e,n,s]of[[59,51,2],[61,52,1],[67,52,2],[69,51,1],[58,46,2],[70,46,2],[60,42,1],[68,42,1]])H(i,e,8,n,e+1,7+s,n+1,_.XMAS_PRESENT);H(i,26,7,36,42,7,50,_.OAK_PLANKS),H(i,27,8,37,41,13,49,_.OAK_LOG),H(i,28,8,38,40,12,48,_.AIR),H(i,32,8,49,36,11,49,_.AIR);for(const e of[27,31,37,41])H(i,e,8,50,e,13,50,_.CANDY_CANE);for(let e=0;e<4;e++)H(i,26+e,14+e,36+e,42-e,14+e,50-e,e%2===0?_.LEGO_RED:_.PURE_SNOW);H(i,29,8,38,31,19,40,_.BRICK),i.data[i.index(30,9,40)]=_.GLOWSTONE,H(i,33,8,41,38,9,43,_.XMAS_PRESENT),H(i,84,7,34,108,7,60,_.PACKED_ICE);for(let e=84;e<=108;e++)i.data[i.index(e,8,34)]=_.CANDY_CANE,i.data[i.index(e,8,60)]=_.CANDY_CANE;for(let e=34;e<=60;e++)i.data[i.index(84,8,e)]=_.CANDY_CANE,i.data[i.index(108,8,e)]=_.CANDY_CANE;for(const e of[36,58])H(i,93,8,e,93,11,e,_.CANDY_CANE),H(i,99,8,e,99,11,e,_.CANDY_CANE),H(i,93,11,e,99,11,e,_.CANDY_CANE);for(const[e,n]of[[48,54],[80,54],[60,62],[68,62]])i.data[i.index(e,8,n)]=_.PURE_SNOW,i.data[i.index(e,9,n)]=_.PURE_SNOW,i.data[i.index(e,10,n)]=_.SNOWMAN_FACE;Ci(i,50,65,"to-harvey",7),Ci(i,78,65,"to-rosie",7)}class Wm{constructor(){O(this,"group",new St);O(this,"position",new P(33.5,8.5,44.5));O(this,"velocity",new P(0,0,0));O(this,"radius",.42);O(this,"goldenMode",!1);O(this,"ballMesh");O(this,"shadowMesh");O(this,"goalCooldown",0);O(this,"onGoalScored");O(this,"onBallKick");this.ballMesh=this.createVoxelBallMesh(!1),this.group.add(this.ballMesh);const t=new Kr(.42,12);t.rotateX(-Math.PI/2),this.shadowMesh=new U(t,new Yt({color:0,transparent:!0,opacity:.28})),this.group.add(this.shadowMesh)}setGoldenMode(t){this.goldenMode!==t&&(this.goldenMode=t,this.group.remove(this.ballMesh),this.ballMesh.geometry.dispose(),this.ballMesh=this.createVoxelBallMesh(t),this.group.add(this.ballMesh))}createVoxelBallMesh(t){const e=r=>{const a=document.createElement("canvas");a.width=16,a.height=16;const c=a.getContext("2d");c.fillStyle=t?"#ffd633":"#f7f9fc",c.fillRect(0,0,16,16),c.fillStyle=t?"#1D428A":"#1b1f26",r?(c.fillRect(6,0,4,4),c.fillRect(6,12,4,4),c.fillRect(0,6,4,4),c.fillRect(12,6,4,4)):(c.fillRect(5,4,6,7),c.fillRect(4,5,8,5),c.fillRect(0,0,3,3),c.fillRect(13,0,3,3),c.fillRect(0,13,3,3),c.fillRect(13,13,3,3)),c.fillStyle=t?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",c.fillRect(0,0,16,1),c.fillRect(0,0,1,16);const l=new En(a);return l.magFilter=ve,l.minFilter=ve,l.colorSpace=me,new lt({map:l})},n=e(!1),s=e(!0),o=new z(.72,.72,.72);return new U(o,[n,n,s,s,n,n])}resetToCentreSpot(){this.position.set(33.5,8.6,44.5),this.velocity.set(0,2.5,0)}summonInFrontOfPlayer(t,e,n){const s=t.x-Math.sin(e)*1.65,o=t.z-Math.cos(e)*1.65,r=n.getHighestSolidY(s,o);this.position.set(s,Math.max(t.y+.55,r+.55),o),this.velocity.set(0,2.4,0)}superKick(t,e=18.5){const n=new P(t.x,0,t.z);n.lengthSq()<.001&&n.set(0,0,-1),n.normalize(),this.velocity.x=n.x*e,this.velocity.z=n.z*e,this.velocity.y=Math.max(5.8,t.y*11.5+6.4),this.onBallKick?.(1)}update(t,e,n,s,o){const r=Math.min(t,.05);this.goalCooldown>0&&(this.goalCooldown-=r),this.velocity.y-=21*r;const a=this.position.x-n.x,c=this.position.z-n.z,l=this.position.y-(n.y+.55),d=Math.hypot(a,c);if(d<.88&&Math.abs(l)<1.15){const f=d>.01?a/d:0,m=d>.01?c/d:-1,v=Math.max(5.5,Math.hypot(s.x,s.z)*1.45);this.velocity.x=f*v,this.velocity.z=m*v,this.velocity.y<2.2&&(this.velocity.y=2.6),this.position.x=n.x+f*.9,this.position.z=n.z+m*.9,this.onBallKick?.(.45)}o&&Math.hypot(this.position.x-o.x,this.position.z-o.z)<.85&&this.position.y<o.y+1.85&&(this.velocity.z=Math.abs(this.velocity.z)*.75+4.5,this.velocity.x+=(this.position.x-o.x)*6,this.velocity.y=4.2,this.onBallKick?.(.6)),this.position.y+=this.velocity.y*r,e.isSolid(Math.floor(this.position.x),Math.floor(this.position.y-this.radius),Math.floor(this.position.z))?(this.position.y=Math.floor(this.position.y-this.radius)+1+this.radius,Math.abs(this.velocity.y)>1.6?this.velocity.y=-this.velocity.y*.64:this.velocity.y=0,this.velocity.x*=Math.pow(.22,r),this.velocity.z*=Math.pow(.22,r)):(this.velocity.x*=Math.pow(.75,r),this.velocity.z*=Math.pow(.75,r)),this.velocity.y>0&&e.isSolid(Math.floor(this.position.x),Math.floor(this.position.y+this.radius),Math.floor(this.position.z))&&(this.velocity.y=-this.velocity.y*.6);const u=this.position.x+this.velocity.x*r;e.isSolid(Math.floor(u+Math.sign(this.velocity.x)*this.radius),Math.floor(this.position.y),Math.floor(this.position.z))?this.velocity.x=-this.velocity.x*.68:this.position.x=u;const p=this.position.z+this.velocity.z*r;if(e.isSolid(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(p+Math.sign(this.velocity.z)*this.radius))){const m=e.getBlock(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(p+Math.sign(this.velocity.z)*this.radius))===_.GOAL_NET?.2:.68;this.velocity.z=-this.velocity.z*m}else this.position.z=p;this.ballMesh.position.copy(this.position),this.ballMesh.rotation.x+=this.velocity.z*r*1.9,this.ballMesh.rotation.z-=this.velocity.x*r*1.9;const h=e.getHighestSolidY(this.position.x,this.position.z);this.shadowMesh.position.set(this.position.x,h+.02,this.position.z);const E=Math.max(0,this.position.y-h),g=Math.max(.35,1-E*.08);if(this.shadowMesh.scale.set(g,g,g),this.goalCooldown<=0){for(const m of Im)if(this.position.x>=m.minX&&this.position.x<=m.maxX&&this.position.y>=m.minY&&this.position.y<=m.maxY&&this.position.z>=m.minZ&&this.position.z<=m.maxZ){this.goalCooldown=2.6,this.onGoalScored?.(m.name,this.position.clone());return}if(this.velocity.length()>3){const m=Math.floor(this.position.x),v=Math.floor(this.position.y),S=Math.floor(this.position.z);for(const[y,D]of[[1,0],[-1,0],[0,1],[0,-1]])if(e.getBlock(m+y,v,S+D)===_.GOAL_NET&&(S<22||S>66||m<27||m>39)){this.goalCooldown=2.6,this.onGoalScored?.("Harvey's Custom Goal",this.position.clone());return}}}}}class Vm{constructor(){O(this,"group",new St);O(this,"keeperPos",new P(33.5,8,26.8));O(this,"keeperEnabled",!0);O(this,"keeperGroup",new St);O(this,"keeperTime",0);O(this,"sheepList",[]);O(this,"cloudsGroup",new St);O(this,"particles",[]);this.buildGoalkeeper(),this.buildSheepFlock(),this.buildVoxelClouds()}buildGoalkeeper(){const t=new lt({color:2080603}),e=new lt({color:16764160}),n=new lt({color:1124697}),s=new lt({color:15777943}),o=new U(new z(.42,.62,.22),n);o.position.y=.31;const r=new U(new z(.48,.62,.25),t);r.position.y=.92;const a=new U(new z(.44,.44,.44),s);a.position.y=1.46;const c=new U(new z(.46,.12,.52),e);c.position.set(0,1.66,-.03);const l=new U(new z(.18,.52,.18),e);l.position.set(-.38,1.05,0),l.rotation.z=.35;const d=l.clone();d.position.x=.38,d.rotation.z=-.35,this.keeperGroup.add(o,r,a,c,l,d),this.keeperGroup.position.copy(this.keeperPos),this.group.add(this.keeperGroup)}buildSheepFlock(){const t=[[56,32,16119802],[60,35,1917578],[74,48,16764160],[85,68,16119802],[42,76,16764160],[22,75,1917578]],e=new lt({color:14271405}),n=new lt({color:7034951});for(const[s,o,r]of t){const a=new St,c=new lt({color:r}),l=new U(new z(.68,.56,.96),c);l.position.y=.58;const d=new U(new z(.42,.42,.44),e);d.position.set(0,.78,-.56);for(const[u,p]of[[-.2,-.32],[.2,-.32],[-.2,.32],[.2,.32]]){const h=new U(new z(.16,.36,.16),n);h.position.set(u,.18,p),a.add(h)}a.add(l,d),this.group.add(a),this.sheepList.push({mesh:a,x:s,z:o,dir:Math.random()*Math.PI*2,timer:2})}}buildVoxelClouds(){const t=new Yt({color:16777215,transparent:!0,opacity:.86});for(let e=0;e<14;e++){const n=6+e%4*3,s=4+e*3%4*2,o=new U(new z(n,1.4,s),t);o.position.set(e*23%128,34+e%3*2,e*31%128),this.cloudsGroup.add(o)}this.group.add(this.cloudsGroup)}spawnParticles(t,e,n=18,s=5.5){const o=new z(.16,.16,.16);for(let r=0;r<n;r++){const a=new Yt({color:e[r%e.length]}),c=new U(o,a);c.position.copy(t);const l=Math.random()*Math.PI*2,d=(.35+Math.random()*.75)*s;this.group.add(c),this.particles.push({mesh:c,vx:Math.cos(l)*d,vy:2.5+Math.random()*s,vz:Math.sin(l)*d,life:.65+Math.random()*.55})}}spawnGoalFireworks(t){const e=[1917578,16764160,16777215,3761597,16770406];this.spawnParticles(t.clone().add(new P(0,1.6,0)),e,42,8.5)}update(t,e){const n=Math.min(t,.05);this.keeperGroup.visible=this.keeperEnabled,this.keeperEnabled&&(this.keeperTime+=n*1.45,this.keeperPos.x=33.5+Math.sin(this.keeperTime)*2.35,this.keeperPos.y=8+Math.abs(Math.sin(this.keeperTime*2))*.18,this.keeperGroup.position.copy(this.keeperPos));for(const s of this.sheepList){s.timer-=n,s.timer<=0&&(s.dir+=(Math.random()-.5)*2.2,s.timer=2.5+Math.random()*3);const o=s.x-Math.sin(s.dir)*n*.85,r=s.z-Math.cos(s.dir)*n*.85,a=e.getHighestSolidY(s.x,s.z),c=e.getHighestSolidY(o,r);Math.abs(c-a)<=1&&o>6&&o<120&&r>18&&r<120?(s.x=o,s.z=r):s.dir+=Math.PI*.75,s.mesh.position.set(s.x,e.getHighestSolidY(s.x,s.z)+Math.abs(Math.sin(s.timer*4))*.06,s.z),s.mesh.rotation.y=s.dir}for(const s of this.cloudsGroup.children)s.position.x+=n*.9,s.position.x>136&&(s.position.x=-8);for(let s=this.particles.length-1;s>=0;s--){const o=this.particles[s];if(o.life-=n,o.life<=0){this.group.remove(o.mesh),o.mesh.material.dispose(),this.particles.splice(s,1);continue}o.vy-=16*n,o.mesh.position.x+=o.vx*n,o.mesh.position.y+=o.vy*n,o.mesh.position.z+=o.vz*n,o.mesh.rotation.x+=n*5,o.mesh.rotation.y+=n*4}}}const Vn=[{stage:0,npcId:"miner-mack",npcName:"Miner Mack",npcEmoji:"⛏️",badge:"💎 DIAMOND PICKAXE QUEST (STEP 1 OF 4)",nextHint:"⚽ STEP 2/4: Follow the Golden Beam to Coach Billy by the Pitch!",question:{prompt:'⛏️ MINER MACK: "Deep caves lie under tough rock! I dug 5 carts of stone on Monday and 5 more on Tuesday. How many carts altogether?"',spokenPrompt:"Ey up Harvey! Deep diamond caves lie under tough rock, and only the Legendary Diamond Pickaxe can break through! Solve Clue 1: I dug 5 carts of stone on Monday and 5 more on Tuesday. How many carts altogether?",choices:["8","10","12"],correctIndex:1,praise:"Spot on! 5 plus 5 makes 10! Now follow the Golden Sky Beam to Coach Billy by the pitch for Clue 2!"}},{stage:1,npcId:"coach-billy",npcName:"Coach Billy #9",npcEmoji:"⚽",badge:"💎 DIAMOND PICKAXE QUEST (STEP 2 OF 4)",nextHint:"🦖 STEP 3/4: Follow the Golden Beam to Professor Rex by LEGO Park!",question:{prompt:'⚽ COACH BILLY: "Cheeky goblins hid the Pickaxe map! Pick the missing letter to spell what a pickaxe does:  D - I - _ !"',spokenPrompt:"Great job Harvey! Here is Clue 2 for the Diamond Pickaxe! Pick the missing letter to spell Dig: D, I, blank!",choices:["B","G","T"],correctIndex:1,praise:"Top bins spelling! D, I, G spells DIG! Next, visit Professor Rex by LEGO Park for Clue 3!"}},{stage:2,npcId:"prof-rex",npcName:"Professor Rex",npcEmoji:"🦖",badge:"💎 DIAMOND PICKAXE QUEST (STEP 3 OF 4)",nextHint:"🛡️ STEP 4/4: Visit Knight Barnaby by Home for the Final Vault Key!",question:{prompt:'🦖 PROFESSOR REX: "My scanner found dino fossils deep below! Count in tens to measure the cave depth: 10, 20, 30... what comes next?"',spokenPrompt:"Roar-some! My scanner found dinosaur fossils deep underground! Count in tens to measure how deep: ten, twenty, thirty... what comes next?",choices:["31","40","50"],correctIndex:1,praise:"Dino genius! 40 comes after 30! Now visit Knight Barnaby by your Clubhouse for the final Vault Key!"}},{stage:3,npcId:"armourer-barnaby",npcName:"Knight Barnaby",npcEmoji:"🛡️",badge:"🗝️ DIAMOND PICKAXE QUEST (FINAL STEP 4 OF 4!)",nextHint:"💎 VAULT OPEN! Walk down into Miner Mack’s Mine to find the Pickaxe!",question:{prompt:'🛡️ KNIGHT BARNABY: "To unseal the Secret Mine Vault Door, make 10! I hold Key 6... which number adds to 6 to make 10?"',spokenPrompt:"Brave Sir Harvey! This final riddle unseals the Secret Mine Vault! Make 10 with me: 6 plus which number makes 10?",choices:["3","4","5"],correctIndex:1,praise:"6 plus 4 makes 10! Rumbling rocks! The Secret Mine Vault Door behind Miner Mack is OPEN! Walk down the mine stairs to find your Diamond Pickaxe!"}}];function Pr(i=1){const t=new St,e=.048*i,n=.072*i,s=new lt({color:9396791}),o=new lt({color:6044702}),r=new lt({color:5172697,emissive:1063734}),a=new lt({color:11927542,emissive:1923410}),c=new lt({color:1678476}),l=[[0,0,o],[1,1,s],[2,2,s],[3,3,s],[4,4,s],[5,5,s],[6,6,s],[7,7,o],[9,9,o],[8,8,r],[7,8,c],[8,7,c],[6,9,r],[7,9,a],[5,10,r],[6,10,a],[4,10,r],[3,9,r],[4,9,c],[2,8,a],[3,8,c],[9,6,r],[9,7,a],[10,5,r],[10,6,a],[10,4,r],[9,3,r],[9,4,c],[8,2,a],[8,3,c]],d=new z(e*1.03,e*1.03,n);for(const[u,p,h]of l){const E=new U(d,h);E.position.set((u-4.5)*e,(p-4.5)*e,0),t.add(E)}return t}function ol(i=!1){const t=new St,e=new lt({color:14916644}),n=new lt({color:16244904}),s=new lt({color:8206856}),o=new lt({color:12081937}),r=new lt({color:2758672}),a=new Yt({color:16766720}),c=new Yt({color:1314828}),l=new U(new z(.78,.68,1.48),e);l.position.set(0,.78,.06);const d=new U(new z(.68,.16,1.32),n);if(d.position.set(0,.46,.06),t.add(l,d),i){const W=new lt({color:1917578}),G=new lt({color:16764160}),X=new U(new z(.84,.14,.72),W);X.position.set(0,1.13,.08);const Z=new U(new z(.86,.08,.76),G);Z.position.set(0,1.07,.08),t.add(X,Z)}const u=new U(new z(1.06,1.04,.72),s);u.position.set(0,1.14,-.64);const p=new U(new z(.92,.9,.78),o);p.position.set(0,1.14,-.68);const h=new U(new z(.86,.56,.46),s);h.position.set(0,.78,-.62);const E=new U(new z(.62,.56,.62),e);E.position.set(0,1.16,-.96);for(const W of[-.3,.3]){const G=new U(new z(.18,.18,.12),e);G.position.set(W,1.56,-.82);const X=new U(new z(.1,.1,.06),s);X.position.set(W,1.56,-.86),t.add(G,X)}const g=new U(new z(.4,.22,.34),e);g.position.set(0,1.1,-1.34);const f=new U(new z(.44,.18,.28),n);f.position.set(0,1.02,-1.36);const m=new U(new z(.16,.1,.1),r);m.position.set(0,1.16,-1.5);for(const W of[-.18,.18]){const G=new U(new z(.11,.1,.05),a);G.position.set(W,1.25,-1.27);const X=new U(new z(.06,.08,.06),c);X.position.set(W,1.25,-1.28),t.add(G,X)}const v=new St,S=new U(new z(.34,.13,.32),n);S.position.set(0,-.05,-.16),v.add(S),v.position.set(0,.96,-1.2);const y=new St,D=new U(new z(.12,.12,.72),e);D.position.set(0,-.1,.34),D.rotation.x=-.35;const C=new U(new z(.22,.22,.26),s);C.position.set(0,-.22,.72),y.add(D,C),y.position.set(0,.96,.78);const R=(W,G)=>{const X=new St,Z=new U(new z(.22,.56,.24),e);Z.position.y=-.26;const j=new U(new z(.24,.14,.28),n);return j.position.set(0,-.52,-.03),X.add(Z,j),X.position.set(W,.58,G),X},w=R(-.25,-.46),T=R(.25,-.46),M=R(-.25,.54),I=R(.25,.54);return t.add(u,p,h,E,g,f,m,v,y,w,T,M,I),{root:t,jawPivot:v,tailPivot:y,legs:[w,T,M,I]}}const Dr=[{id:"miner-mack",name:"Miner Mack",emoji:"⛏️",role:"helpful",homeX:92.8,homeZ:77.6,bodyColor:2644392,legColor:3878175,skinColor:15909531,hatColor:16764928,hatStyle:"miner",questions:[{prompt:"💎 Deep underground, Harvey found 8 diamonds and 4 emeralds! How many gems altogether?",spokenPrompt:"Deep underground, you found 8 diamonds and 4 emeralds! How many gems altogether?",choices:["11","12","14"],correctIndex:1,praise:"Master Miner Harvey! 8 plus 4 makes 12 sparkling gems!"},{prompt:"🪨 Which rock is the HARDEST to mine through?",spokenPrompt:"Which of these is super hard underground rock? Deep Slate, Soft Mud, or Fluffy Cloud?",choices:["SOFT MUD","DEEP SLATE","CLOUD"],correctIndex:1,praise:"Spot on! Only your Diamond Pickaxe smashes Deep Slate!"},{prompt:"🦴 We dug up ancient dinosaur bones turned to stone! What are they called?",spokenPrompt:"Ancient dinosaur bones turned into stone underground! Are they called Fossils, Bananas, or Pillows?",choices:["BANANAS","FOSSILS","PILLOWS"],correctIndex:1,praise:"Brilliant science! Ancient dino bones in rock are fossils!"}]},{id:"coach-billy",name:"Coach Billy #9",emoji:"⚽",role:"helpful",homeX:50.5,homeZ:47.5,bodyColor:1917578,legColor:16119802,skinColor:15909531,hatColor:16764160,hatStyle:"cap",rewardId:"car",rewardName:"Leeds #9 Turbo Race Car",rewardEmoji:"🏎️",questions:[{prompt:"⚽ Leeds scored 4 goals, then Harvey scored 3 more! How many goals altogether?",spokenPrompt:"Hi Harvey! Leeds scored 4 goals, then you scored 3 more! How many goals altogether?",choices:["5","7","9"],correctIndex:1,praise:"Goal-scoring maths genius! 4 plus 3 makes 7!"},{prompt:"👕 Harvey wears number 9! Which number comes right AFTER 9?",spokenPrompt:"You wear shirt number 9! Which number comes right after 9?",choices:["8","10","12"],correctIndex:1,praise:"Spot on! 10 comes right after 9!"},{prompt:"👟 Count in twos with Coach Billy! 2, 4, 6... what comes next?",spokenPrompt:"Count in twos with me! Two, four, six... what comes next?",choices:["7","8","10"],correctIndex:1,praise:"Brilliant counting in twos! 8 comes next!"},{prompt:"⚽ Double 6! Two teams have 6 players each. How many players altogether?",spokenPrompt:"Double 6! Each team has 6 players. How many players altogether?",choices:["10","12","14"],correctIndex:1,praise:"Super striker! Double 6 is 12!"},{prompt:"🥅 Half-time maths! What is HALF of 10 footballs?",spokenPrompt:"Half time maths! What is half of 10 footballs?",choices:["4","5","6"],correctIndex:1,praise:"Top bins! Half of 10 is 5!"}]},{id:"prof-rex",name:"Professor Rex",emoji:"🦖",role:"helpful",homeX:81.5,homeZ:56.5,bodyColor:13148517,legColor:7032620,skinColor:16041116,hatColor:14268792,hatStyle:"safari",rewardId:"trex",rewardName:"Rideable Roaring T-Rex Dinosaur",rewardEmoji:"🦖",questions:[{prompt:"🦖 ROAR! Which letter does D-D-DINOSAUR start with?",spokenPrompt:"Roar! Which letter sound does dinosaur start with?",choices:["B","D","P"],correctIndex:1,praise:"Roar-some phonics! Dinosaur starts with D!"},{prompt:"🦴 Pick the missing vowel to spell:  T - R - _ - X !",spokenPrompt:"Pick the missing letter to spell T Rex! T, R, blank, X!",choices:["A","E","O"],correctIndex:1,praise:"Amazing spelling! T, R, E, X spells T-Rex!"},{prompt:"🎵 Which word RHYMES with REX?",spokenPrompt:"Which of these words rhymes with Rex? Cat, Hex, or Dog?",choices:["CAT","HEX","DOG"],correctIndex:1,praise:"Great rhyming! Rex and Hex rhyme!"},{prompt:"🥩 T-Rex had big sharp teeth for eating meat! What is a meat-eater called?",spokenPrompt:"T-Rex had big sharp teeth for eating meat! What is a meat eater called? Carnivore, Sleepy, or Fish?",choices:["CARNIVORE","SLEEPY","FISH"],correctIndex:0,praise:"Dino scientist Harvey! Meat eaters are called carnivores!"},{prompt:"👏 Clap the beats in DI - NO - SAUR! How many claps is that?",spokenPrompt:"Clap the beats in Di, no, saur! How many claps is that?",choices:["2","3","5"],correctIndex:1,praise:"Brilliant! Di-no-saur has 3 syllables!"}]},{id:"armourer-barnaby",name:"Knight Barnaby",emoji:"🛡️",role:"helpful",homeX:65.5,homeZ:54.5,bodyColor:6055539,legColor:3554373,skinColor:15644818,hatColor:5172697,hatStyle:"helmet",rewardId:"armour",rewardName:"Diamond Knight Armour & Shield",rewardEmoji:"🛡️",questions:[{prompt:"🛡️ I forged 10 shields and gave 4 away. How many shields are left?",spokenPrompt:"Brave Harvey! I forged 10 shields and gave 4 away. How many shields are left?",choices:["5","6","7"],correctIndex:1,praise:"Mighty maths! 10 take away 4 leaves 6!"},{prompt:"💎 Which number of diamonds is the BIGGEST?",spokenPrompt:"Which number of diamonds is the biggest? 14, 19, or 12?",choices:["14","19","12"],correctIndex:1,praise:"Spot on! 19 is the biggest number!"},{prompt:"🔺 Look at a shield crest! How many sides does a TRIANGLE have?",spokenPrompt:"How many sides does a triangle have?",choices:["3","4","6"],correctIndex:0,praise:"Sharp eyes! A triangle has 3 sides!"},{prompt:"🧊 Every Minecraft block is a 3D square! What is that 3D shape called?",spokenPrompt:"Every Minecraft block is a 3D square! Is it called a Circle, a Cube, or a Star?",choices:["CIRCLE","CUBE","STAR"],correctIndex:1,praise:"Master of shapes! A 3D square block is a cube!"},{prompt:"🖐️ Count in fives! 5, 10, 15... what comes next?",spokenPrompt:"Count in fives! Five, ten, fifteen... what comes next?",choices:["16","20","25"],correctIndex:1,praise:"Champion! 20 comes after 15!"}]},{id:"builder-leo",name:"Builder Leo",emoji:"🧱",role:"helpful",homeX:62.5,homeZ:74.5,bodyColor:16240919,legColor:22440,skinColor:16107682,hatColor:14886425,hatStyle:"hardhat",rewardId:"pet_dino",rewardName:"Pet Baby Dino Squad",rewardEmoji:"🦕",questions:[{prompt:"🔥 Read the danger sign! Which word says L - A - V - A ?",spokenPrompt:"Read the warning sign! Which word spells Lava?",choices:["LAKE","LAVA","LEAF"],correctIndex:1,praise:"Super reading Harvey! L, A, V, A spells Lava!"},{prompt:"🎨 Mix Leeds BLUE and Leeds YELLOW paint together! What colour do you make?",spokenPrompt:"If you mix Leeds blue and Leeds yellow together, what colour do you make? Green, Purple, or Pink?",choices:["GREEN","PURPLE","PINK"],correctIndex:0,praise:"Brilliant! Blue and yellow make green!"},{prompt:"🧱 Number bonds to 10!  7 LEGO bricks + ___ = 10 bricks!",spokenPrompt:"Number bonds to 10! 7 Lego bricks plus how many more makes 10?",choices:["2","3","4"],correctIndex:1,praise:"Master LEGO builder! 7 plus 3 makes 10!"},{prompt:"🕒 Big hand on 12, little hand pointing at 3. What time is it?",spokenPrompt:"The big hand is on 12 and the little hand points to 3. What time is it?",choices:["3 O'CLOCK","9 O'CLOCK","12 O'CLOCK"],correctIndex:0,praise:"Time wizard! That is 3 o'clock!"},{prompt:"📏 Which word means the OPPOSITE of TALL?",spokenPrompt:"Which word is the opposite of tall? Fast, Short, or Loud?",choices:["FAST","SHORT","LOUD"],correctIndex:1,praise:"Spot on! Short is the opposite of tall!"}]},{id:"sneaky-sid",name:"Sneaky Sid",emoji:"😈",role:"villain",homeX:73.5,homeZ:64.5,bodyColor:2829099,legColor:1710618,skinColor:15450269,hatColor:1118481,hatStyle:"mask",taunts:["😈 SNEAKY SID: Hehehe! Those LEGO bricks are MINE!","😈 SNEAKY SID: Catch me if you can, Harvey!","😈 SNEAKY SID: Watch out for my mud blocks!"]},{id:"grumpy-gary",name:"Grumpy Goblin Gary",emoji:"👺",role:"villain",homeX:38.5,homeZ:38.5,bodyColor:7024544,legColor:3873113,skinColor:6211396,hatColor:5023284,hatStyle:"goblin",taunts:["👺 GRUMPY GARY: No goals allowed on MY pitch!","👺 GRUMPY GARY: Bwahaha! Here comes a Goblin Slimeball!","👺 GRUMPY GARY: Boo to Leeds! Hehehe!"]},{id:"trickster-terry",name:"Trickster Terry",emoji:"🧙‍♂️",role:"helpful",homeX:52.5,homeZ:71.5,bodyColor:8072383,legColor:3934572,skinColor:15778976,hatColor:10309341,hatStyle:"wizard",questions:[{prompt:"🧙‍♂️ TRICKSTER RIDDLE: Which has MORE legs: 1 Spider (8 legs) or 1 T-Rex (2 legs)?",spokenPrompt:"Hehehe! You will never guess my riddle! Which has more legs, a spider or a T-Rex?",choices:["SPIDER","T-REX","A SNAKE"],correctIndex:0,praise:"Drat! You outsmarted Trickster Terry! A spider has 8 legs!"},{prompt:"🧙‍♂️ TRICKSTER RIDDLE: What is 10 + 10? (Definitely do NOT tap 20, hehehe!)",spokenPrompt:"Bwahaha! What is 10 plus 10? Definitely do not tap 20!",choices:["15","20","99"],correctIndex:1,praise:"Oh no, my backwards trick failed! 10 plus 10 IS 20!"},{prompt:"🧙‍♂️ TRICKSTER RIDDLE: Which word spells a magical fire-breathing beast?",spokenPrompt:"Which word spells a fire breathing beast? Dragon, Spoon, or Sock?",choices:["SPOON","DRAGON","SOCK"],correctIndex:1,praise:"Shazam! You beat my riddle again, Harvey!"}]}];class qm{constructor(){O(this,"group",new St);O(this,"companionGroup",new St);O(this,"npcs",[]);O(this,"nearestHelpfulNpc",null);O(this,"petDinoActive",!1);O(this,"lionCompanionActive",!0);O(this,"pickaxeQuestStage",0);O(this,"pickaxeFound",!1);O(this,"nearShrinePickaxe",!1);O(this,"mudballs",[]);O(this,"petDinoGroup",new St);O(this,"kingLeoRig");O(this,"kingLeoWalkPhase",0);O(this,"shrinePickaxeGroup",new St);O(this,"shrinePickaxeSpin",new St);O(this,"questBeaconGroup",new St);O(this,"questBeaconColumn");O(this,"questBeaconGem");O(this,"onVillainTaunt");O(this,"onVillainBumpedPlayer");O(this,"onVillainDefeated");O(this,"onSpawnParticles");O(this,"onBlockChanged");O(this,"onPickaxeDiscoveredInShrine");for(const t of Dr){const e=this.createNpcMesh(t);this.npcs.push(e),this.group.add(e.root)}this.buildPetBabyTriceratops(),this.buildKingLeoCompanion(),this.buildShrinePedestalPickaxe(),this.buildQuestBeacon()}setWorldVisibility(t){this.group.visible=t}buildPetBabyTriceratops(){const t=new lt({color:3781962}),e=new lt({color:16240919}),n=new lt({color:16777215}),s=new Yt({color:1118481}),o=new U(new z(.55,.45,.85),t);o.position.y=.42;const r=new U(new z(.68,.56,.14),e);r.position.set(0,.62,-.38);const a=new U(new z(.44,.36,.46),t);a.position.set(0,.48,-.58);const c=new U(new z(.07,.2,.07),n);c.position.set(-.14,.68,-.64);const l=c.clone();l.position.x=.14;const d=new U(new z(.07,.14,.07),n);d.position.set(0,.58,-.78);const u=new U(new z(.06,.06,.04),s);u.position.set(-.22,.52,-.6);const p=u.clone();p.position.x=.22;const h=new U(new z(.24,.22,.52),t);h.position.set(0,.42,.6);for(const[E,g]of[[-.18,-.25],[.18,-.25],[-.18,.25],[.18,.25]]){const f=new U(new z(.15,.26,.15),t);f.position.set(E,.13,g),this.petDinoGroup.add(f)}this.petDinoGroup.add(o,r,a,c,l,d,u,p,h),this.petDinoGroup.visible=!1,this.group.add(this.petDinoGroup)}buildKingLeoCompanion(){this.kingLeoRig=ol(!1);const t=document.createElement("canvas");t.width=380,t.height=96;const e=t.getContext("2d");e.fillStyle="rgba(140, 62, 10, 0.93)",e.strokeStyle="#FFD700",e.lineWidth=8,e.beginPath(),e.roundRect(8,8,364,80,20),e.fill(),e.stroke(),e.fillStyle="#FFFFFF",e.font='900 28px "Trebuchet MS", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("🦁 KING LEO",190,36),e.fillStyle="#FFEA00",e.font='900 20px "Trebuchet MS", Arial, sans-serif',e.fillText("TAP 🦁 LION TO RIDE!",190,68);const n=new En(t);n.colorSpace=me;const s=new $i(new Mi({map:n,transparent:!0}));s.scale.set(2.35,.6,1),s.position.set(0,2.05,-.2),this.kingLeoRig.root.add(s),this.kingLeoRig.root.position.set(66.5,9,58.5),this.companionGroup.add(this.kingLeoRig.root)}buildShrinePedestalPickaxe(){const t=Pr(1.45);this.shrinePickaxeSpin.add(t),this.shrinePickaxeSpin.position.y=1.05;const e=new U(new so(.55,.05,8,20),new Yt({color:5172697}));e.rotation.x=Math.PI/2,e.position.y=.62;const n=document.createElement("canvas");n.width=480,n.height=104;const s=n.getContext("2d");s.fillStyle="rgba(12, 68, 84, 0.94)",s.strokeStyle="#4EEDD9",s.lineWidth=8,s.beginPath(),s.roundRect(8,8,464,88,22),s.fill(),s.stroke(),s.fillStyle="#FFFFFF",s.font='900 27px "Trebuchet MS", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("💎 LEGENDARY DIAMOND PICKAXE",240,38),s.fillStyle="#FFEA00",s.font='900 21px "Trebuchet MS", Arial, sans-serif',s.fillText("WALK HERE TO PICK IT UP!",240,72);const o=new En(n);o.colorSpace=me;const r=new $i(new Mi({map:o,transparent:!0}));r.scale.set(2.9,.65,1),r.position.set(0,1.95,0),this.shrinePickaxeGroup.add(this.shrinePickaxeSpin,e,r),this.shrinePickaxeGroup.position.set(zn.x,zn.y,zn.z),this.group.add(this.shrinePickaxeGroup)}buildQuestBeacon(){this.questBeaconColumn=new U(new z(.42,26,.42),new Yt({color:16771584,transparent:!0,opacity:.42})),this.questBeaconColumn.position.y=14.5,this.questBeaconGem=new U(new Ji(.58,0),new Yt({color:5172697})),this.questBeaconGem.position.y=3.6,this.questBeaconGroup.add(this.questBeaconColumn,this.questBeaconGem),this.group.add(this.questBeaconGroup)}createNpcMesh(t){const e=new St,n=new lt({color:t.skinColor}),s=new lt({color:t.bodyColor}),o=new lt({color:t.legColor}),r=new lt({color:t.hatColor}),a=new U(new z(.48,.48,.48),n);a.position.y=1.48;const c=t.role==="villain"?16771584:1710618,l=new Yt({color:c}),d=new U(new z(.08,.08,.04),l);d.position.set(-.11,1.5,-.24);const u=d.clone();if(u.position.x=.11,e.add(a,d,u),t.hatStyle==="mask"){const w=new U(new z(.5,.16,.5),new Yt({color:1118481}));w.position.y=1.51;const T=new U(new z(.5,.14,.5),r);T.position.y=1.72,e.add(w,T)}else if(t.hatStyle==="goblin"){const w=new U(new z(.22,.12,.08),r);w.position.set(-.32,1.52,0),w.rotation.z=.3;const T=w.clone();T.position.x=.32,T.rotation.z=-.3;const M=new U(new z(.36,.06,.05),new Yt({color:2047252}));M.position.set(0,1.58,-.25),e.add(w,T,M)}else if(t.hatStyle==="wizard"){const w=new U(new z(.72,.08,.72),r);w.position.y=1.74;const T=new U(new z(.42,.32,.42),r);T.position.y=1.92;const M=new U(new z(.22,.3,.22),new lt({color:16766720}));M.position.y=2.2,e.add(w,T,M)}else if(t.hatStyle==="safari"){const w=new U(new z(.68,.08,.68),r);w.position.y=1.72;const T=new U(new z(.46,.18,.46),r);T.position.y=1.84,e.add(w,T)}else if(t.hatStyle==="miner"){const w=new U(new z(.58,.08,.62),r);w.position.set(0,1.71,-.03);const T=new U(new z(.5,.18,.52),r);T.position.set(0,1.81,0);const M=new U(new z(.16,.14,.08),new Yt({color:16775344}));M.position.set(0,1.82,-.28),e.add(w,T,M)}else{const w=new U(new z(.52,.18,.54),r);w.position.set(0,1.74,-.02),e.add(w)}const p=new U(new z(.48,.62,.26),s);p.position.y=.94,e.add(p);const h=w=>{const T=new St,M=new U(new z(.2,.58,.2),w);return M.position.y=-.29,T.add(M),T},E=h(s);E.position.set(-.35,1.22,0);const g=h(s);g.position.set(.35,1.22,0);const f=h(o);f.position.set(-.12,.62,0);const m=h(o);m.position.set(.12,.62,0),e.add(E,g,f,m);const v=document.createElement("canvas");v.width=420,v.height=104;const S=v.getContext("2d");S.fillStyle=t.role==="villain"?"rgba(168, 24, 24, 0.93)":"rgba(22, 82, 160, 0.93)",S.strokeStyle=t.role==="villain"?"#FF7700":"#FFEA00",S.lineWidth=8,S.beginPath(),S.roundRect(8,8,404,88,22),S.fill(),S.stroke(),S.fillStyle="#FFFFFF",S.font='900 30px "Trebuchet MS", Arial, sans-serif',S.textAlign="center",S.textBaseline="middle";const y=t.role==="villain"?"⚠️ WATCH OUT!":"❓ QUEST!";S.fillText(`${t.emoji} ${t.name.toUpperCase()}`,210,38),S.fillStyle="#FFEA00",S.font='900 22px "Trebuchet MS", Arial, sans-serif',S.fillText(y,210,72);const D=new En(v);D.colorSpace=me;const C=new $i(new Mi({map:D,transparent:!0}));C.scale.set(2.8,.7,1),C.position.set(0,2.45,0),e.add(C);const R=new P(t.homeX,8,t.homeZ);return e.position.copy(R),{def:t,root:e,leftLeg:f,rightLeg:m,leftArm:E,rightArm:g,pos:R,vel:new P,dir:0,walkPhase:0,aiTimer:1.5,stunTimer:0,tauntCooldown:2,questionIndex:0}}hitVillainsNear(t,e){let n=0;for(const s of this.npcs)s.def.role==="villain"&&s.pos.distanceTo(t)<=e&&s.stunTimer<=.5&&(s.stunTimer=14,s.vel.y=10.5,n++,this.onSpawnParticles?.(s.pos.clone().add(new P(0,1,0)),[16771584,16733440,16777215],28,7.5),this.onVillainDefeated?.(s.def.name,s.pos.clone()));return n}getActiveQuestion(t){const e=this.npcs.find(s=>s.def.id===t);if(!e||!e.def.questions||e.def.questions.length===0)return null;const n=e.def.questions[e.questionIndex%e.def.questions.length];return{npc:e,question:n}}advanceQuestion(t){const e=this.npcs.find(n=>n.def.id===t);e&&(e.questionIndex++,e.def.id==="trickster-terry"&&(e.stunTimer=12))}update(t,e,n,s,o,r,a,c,l){const d=Math.min(t,.05);if(this.updateKingLeoCompanion(d,e,n,o,l),!this.group.visible)return;let u=null,p=5.6;for(const h of this.npcs){h.tauntCooldown>0&&(h.tauntCooldown-=d),h.vel.y-=22*d;const E=e.getHighestSolidY(h.pos.x,h.pos.z);if(h.stunTimer>0)h.stunTimer-=d,h.root.rotation.y+=d*10,h.def.id==="trickster-terry"&&h.root.scale.setScalar(.55);else{h.root.scale.setScalar(1);const y=h.pos.distanceTo(n);if(h.def.role==="helpful")if(y<p&&(p=y,u=h),y<7.5)h.dir=Math.atan2(h.pos.x-n.x,h.pos.z-n.z),h.rightArm.rotation.x=-2.3+Math.sin(performance.now()*.01)*.35,h.vel.x=0,h.vel.z=0;else{if(h.aiTimer-=d,h.aiTimer<=0){h.aiTimer=2.5+Math.random()*2;const D=new P(h.def.homeX-h.pos.x,0,h.def.homeZ-h.pos.z);D.length()>3.5?h.dir=Math.atan2(-D.x,-D.z):h.dir=Math.random()*Math.PI*2}h.vel.x=-Math.sin(h.dir)*.9,h.vel.z=-Math.cos(h.dir)*.9,h.rightArm.rotation.x=0}else{if(l!=="none"&&y<2.3){this.hitVillainsNear(n,2.6);continue}if(h.def.id==="grumpy-gary"&&h.pos.distanceTo(r)<9.5){const D=new P(r.x-h.pos.x,0,r.z-h.pos.z);h.dir=Math.atan2(-D.x,-D.z),h.vel.x=-Math.sin(h.dir)*3.1,h.vel.z=-Math.cos(h.dir)*3.1,D.length()<1.3&&(a.x=(Math.random()-.5)*14,a.z=8,a.y=4.5,h.tauntCooldown<=0&&h.def.taunts&&(h.tauntCooldown=8,this.onVillainTaunt?.(h.def.taunts[0])))}else if(y<13){const D=n.x-h.pos.x,C=n.z-h.pos.z;if(l==="trex"||l==="lion")h.dir=Math.atan2(D,C),h.vel.x=-Math.sin(h.dir)*3.6,h.vel.z=-Math.cos(h.dir)*3.6;else{if(h.dir=Math.atan2(-D,-C),h.vel.x=-Math.sin(h.dir)*2.5,h.vel.z=-Math.cos(h.dir)*2.5,h.tauntCooldown<=0&&h.def.taunts){h.tauntCooldown=8.5;const R=h.def.taunts[Math.floor(Math.random()*h.def.taunts.length)];if(this.onVillainTaunt?.(R),h.def.id==="grumpy-gary")this.throwGoblinMudball(h.pos,n);else if(h.def.id==="sneaky-sid"&&y<6){const w=Math.round(h.pos.x-Math.sin(h.dir)*1.3),T=Math.round(h.pos.z-Math.cos(h.dir)*1.3),M=e.getHighestSolidY(w,T);e.inBounds(w,M,T)&&e.getBlock(w,M,T)===_.AIR&&(e.setBlock(w,M,T,_.COBBLESTONE,!0),this.onBlockChanged?.(w,M,T,_.COBBLESTONE))}}if(y<1.35)if(c)this.hitVillainsNear(n,2.2),this.onVillainBumpedPlayer?.(!0,h.def.name,h.pos.clone());else{const R=n.clone().sub(h.pos).setY(0).normalize();s.x=R.x*8,s.z=R.z*8,s.y=7.5,h.tauntCooldown=4,h.pos.x-=R.x*1.6,h.pos.z-=R.z*1.6,this.onVillainBumpedPlayer?.(!1,h.def.name,h.pos.clone())}}}else{if(h.aiTimer-=d,h.aiTimer<=0){h.aiTimer=2.5;const D=new P(h.def.homeX-h.pos.x,0,h.def.homeZ-h.pos.z);h.dir=D.length()>6?Math.atan2(-D.x,-D.z):Math.random()*Math.PI*2}h.vel.x=-Math.sin(h.dir)*1.3,h.vel.z=-Math.cos(h.dir)*1.3}}h.root.rotation.y=h.dir}const g=Math.max(8,Math.min(120,h.pos.x+h.vel.x*d)),f=Math.max(18,Math.min(114,h.pos.z+h.vel.z*d)),m=e.getHighestSolidY(g,f);Math.abs(m-E)<=1.2&&e.getBlock(Math.floor(g),m-1,Math.floor(f))!==_.WATER&&(h.pos.x=g,h.pos.z=f),h.pos.y+=h.vel.y*d;const v=e.getHighestSolidY(h.pos.x,h.pos.z);h.pos.y<v&&(h.pos.y=v,h.vel.y=0);const S=Math.hypot(h.vel.x,h.vel.z);if(S>.2){h.walkPhase+=d*S*3.2;const y=Math.sin(h.walkPhase)*.65;h.leftLeg.rotation.x=y,h.rightLeg.rotation.x=-y,h.leftArm.rotation.x=-y*.7,h.def.role==="villain"&&(h.rightArm.rotation.x=y*.7)}else h.leftLeg.rotation.x*=.8,h.rightLeg.rotation.x*=.8,h.leftArm.rotation.x*=.8;h.root.position.copy(h.pos)}this.nearestHelpfulNpc=u;for(let h=this.mudballs.length-1;h>=0;h--){const E=this.mudballs[h];E.life-=d,E.vel.y-=15*d,E.pos.addScaledVector(E.vel,d),E.mesh.position.copy(E.pos);const g=E.pos.distanceTo(n.clone().add(new P(0,.9,0)))<1.1;g&&(c||l!=="none"?this.onVillainBumpedPlayer?.(!0,"Grumpy Gary",E.pos.clone()):(s.y=8.2,this.onVillainBumpedPlayer?.(!1,"Grumpy Gary",E.pos.clone()))),(g||E.life<=0||e.isSolid(Math.floor(E.pos.x),Math.floor(E.pos.y),Math.floor(E.pos.z)))&&(this.group.remove(E.mesh),E.mesh.geometry.dispose(),E.mesh.material.dispose(),this.mudballs.splice(h,1))}if(this.petDinoGroup.visible=this.petDinoActive,this.petDinoActive){const h=n.x+Math.sin(o)*2.1+Math.cos(o)*.8,E=n.z+Math.cos(o)*2.1-Math.sin(o)*.8;this.petDinoGroup.position.x+=(h-this.petDinoGroup.position.x)*Math.min(1,d*5),this.petDinoGroup.position.z+=(E-this.petDinoGroup.position.z)*Math.min(1,d*5);const g=e.getHighestSolidY(this.petDinoGroup.position.x,this.petDinoGroup.position.z);this.petDinoGroup.position.y=g+Math.abs(Math.sin(performance.now()*.008))*.14,this.petDinoGroup.rotation.y=o}if(this.shrinePickaxeGroup.visible=!this.pickaxeFound,this.nearShrinePickaxe=!1,!this.pickaxeFound&&(this.shrinePickaxeSpin.rotation.y+=d*2.2,this.shrinePickaxeSpin.position.y=1.05+Math.sin(performance.now()*.004)*.16,this.pickaxeQuestStage>=4)){const h=n.distanceTo(new P(zn.x,3,zn.z));h<4.2&&(this.nearShrinePickaxe=!0),h<2.35&&(this.pickaxeFound=!0,this.shrinePickaxeGroup.visible=!1,this.onPickaxeDiscoveredInShrine?.(new P(zn.x,4.3,zn.z)))}if(this.questBeaconGroup.visible=!this.pickaxeFound,!this.pickaxeFound){this.questBeaconGem.rotation.y+=d*2.8,this.questBeaconGem.position.y=3.5+Math.sin(performance.now()*.005)*.25;const h=this.questBeaconColumn.material;if(this.pickaxeQuestStage<4){const E=Vn[this.pickaxeQuestStage],g=this.npcs.find(f=>f.def.id===E?.npcId);g&&this.questBeaconGroup.position.set(g.pos.x,g.pos.y,g.pos.z),h.color.setHex(16771584)}else this.questBeaconGroup.position.set(qs.x,qs.y,qs.z),h.color.setHex(5172697)}}throwGoblinMudball(t,e){const n=new U(new z(.34,.34,.34),new lt({color:6211396})),s=t.clone().add(new P(0,1.35,0));n.position.copy(s);const o=e.clone().sub(t),r=Math.max(1,Math.hypot(o.x,o.z)),a=new P(o.x/r*10.5,4.8,o.z/r*10.5);this.group.add(n),this.mudballs.push({mesh:n,pos:s,vel:a,life:2.2})}updateKingLeoCompanion(t,e,n,s,o){if(!this.kingLeoRig)return;const r=this.kingLeoRig.root;if(o==="lion"||!this.lionCompanionActive){r.visible=!1,r.position.set(n.x-Math.cos(s)*1.65,n.y,n.z+Math.sin(s)*1.65);return}r.visible=!0;const a=n.x-Math.cos(s)*1.85-Math.sin(s)*1.15,c=n.z+Math.sin(s)*1.85-Math.cos(s)*1.15,l=a-r.position.x,d=c-r.position.z,u=Math.hypot(l,d);if(u>26)r.position.set(a,n.y,c);else if(u>.25){const g=Math.min(1,t*6.2);r.position.x+=l*g,r.position.z+=d*g,r.rotation.y=Math.atan2(-l,-d),this.kingLeoWalkPhase+=t*Math.min(12,u*5.5)}else r.rotation.y=s,this.kingLeoWalkPhase*=.85;const p=e.getHighestSolidY(r.position.x,r.position.z),h=n.y>p+2.5?n.y:p;r.position.y+=(h-r.position.y)*Math.min(1,t*10);const E=u>.28?Math.sin(this.kingLeoWalkPhase)*.58:0;this.kingLeoRig.legs[0].rotation.x=E,this.kingLeoRig.legs[3].rotation.x=E,this.kingLeoRig.legs[1].rotation.x=-E,this.kingLeoRig.legs[2].rotation.x=-E,this.kingLeoRig.tailPivot.rotation.y=Math.sin(performance.now()*.005)*.35,this.kingLeoRig.jawPivot.rotation.x=.08+Math.abs(Math.sin(performance.now()*.003))*.08,this.group.visible&&this.hitVillainsNear(r.position,2.5)}}class Xm{constructor(t){O(this,"position",new P(68.5,10.5,58.5));O(this,"velocity",new P(0,0,0));O(this,"yaw",0);O(this,"pitch",.05);O(this,"isGrounded",!1);O(this,"isFlying",!1);O(this,"thirdPerson",!1);O(this,"speedMultiplier",1);O(this,"armourEquipped",!1);O(this,"pickaxeEquipped",!1);O(this,"activeMount","none");O(this,"selectedBlock",_.GRASS);O(this,"halfWidth",.3);O(this,"height",1.74);O(this,"eyeHeight",1.54);O(this,"fpGroup",new St);O(this,"fpHeldMesh");O(this,"fpPickaxeGroup",new St);O(this,"tpPickaxeGroup",new St);O(this,"fpArmMesh");O(this,"fpShieldGroup",new St);O(this,"fpCarHoodGroup",new St);O(this,"fpTrexHeadGroup",new St);O(this,"fpLionHeadGroup",new St);O(this,"atlasTexture");O(this,"avatarGroup",new St);O(this,"humanBodyGroup",new St);O(this,"armour3dGroup",new St);O(this,"car3dGroup",new St);O(this,"carWheels",[]);O(this,"trex3dGroup",new St);O(this,"trexJawPivot",new St);O(this,"trexTailPivot",new St);O(this,"trexLeftLeg",new St);O(this,"trexRightLeg",new St);O(this,"lionRig");O(this,"leftArmPivot",new St);O(this,"rightArmPivot",new St);O(this,"leftLegPivot",new St);O(this,"rightLegPivot",new St);O(this,"headGroup",new St);O(this,"walkPhase",0);O(this,"swingTimer",0);O(this,"roarJawTimer",0);O(this,"stepSoundAccum",0);O(this,"onFootstep");O(this,"onSlimeBounce");this.atlasTexture=t;const e=new z(.16,.45,.16),n=new lt({color:16054010});this.fpArmMesh=new U(e,n),this.fpArmMesh.position.set(.46,-.44,-.56),this.fpArmMesh.rotation.set(.45,-.3,-.25);const s=new U(new z(.17,.07,.17),new lt({color:1917578}));s.position.y=.18,this.fpArmMesh.add(s);const o=new U(new z(.15,.12,.15),new lt({color:15909531}));o.position.y=.25,this.fpArmMesh.add(o),this.fpHeldMesh=this.buildHeldBlockMesh(this.selectedBlock),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.buildFpOverlays();const r=Pr(.95);this.fpPickaxeGroup.add(r),this.fpPickaxeGroup.position.set(.46,-.28,-.62),this.fpPickaxeGroup.rotation.set(.15,-1.25,-.18),this.fpPickaxeGroup.visible=!1,this.fpGroup.add(this.fpArmMesh,this.fpHeldMesh,this.fpPickaxeGroup,this.fpShieldGroup,this.fpCarHoodGroup,this.fpTrexHeadGroup,this.fpLionHeadGroup),this.buildHarveyAvatar(),this.build3dCarAndTrex(),this.avatarGroup.visible=!1}buildFpOverlays(){const t=new U(new z(.32,.42,.05),new lt({color:16766720})),e=new U(new z(.26,.36,.06),new lt({color:5172697}));this.fpShieldGroup.add(t,e),this.fpShieldGroup.position.set(-.48,-.36,-.62),this.fpShieldGroup.rotation.set(.1,.42,.08),this.fpShieldGroup.visible=!1;const n=new U(new z(.95,.14,.55),new lt({color:1917578}));n.position.set(0,-.48,-.85);const s=new U(new z(.22,.15,.56),new lt({color:16764160}));s.position.set(0,-.48,-.85);const o=new U(new so(.13,.025,6,12),new lt({color:1710618}));o.position.set(0,-.36,-.58),this.fpCarHoodGroup.add(n,s,o),this.fpCarHoodGroup.visible=!1;const r=new U(new z(.42,.26,.52),new lt({color:2926655}));r.position.set(0,-.38,-.88);const a=new U(new z(.1,.08,.44),new lt({color:16764160}));a.position.set(0,-.23,-.86),this.fpTrexHeadGroup.add(r,a),this.fpTrexHeadGroup.visible=!1;const c=new U(new z(.66,.24,.36),new lt({color:9060104}));c.position.set(0,-.4,-.82);const l=new U(new z(.42,.2,.38),new lt({color:14916644}));l.position.set(0,-.34,-.98);for(const d of[-.22,.22]){const u=new U(new z(.12,.12,.08),new lt({color:14916644}));u.position.set(d,-.21,-.92),this.fpLionHeadGroup.add(u)}this.fpLionHeadGroup.add(c,l),this.fpLionHeadGroup.visible=!1}triggerDinoRoarAnim(){this.roarJawTimer=.55}setSelectedBlock(t){this.selectedBlock!==t&&(this.selectedBlock=t,this.fpGroup.remove(this.fpHeldMesh),this.fpHeldMesh.geometry.dispose(),this.fpHeldMesh=this.buildHeldBlockMesh(t),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.fpGroup.add(this.fpHeldMesh),this.triggerSwing())}triggerSwing(){this.swingTimer=.24}buildHeldBlockMesh(t){const e=fe[t]??fe[_.GRASS],n=new z(.28,.28,.28),s=n.getAttribute("uv"),o=1/We,r=1/$r,a=.001,c=[e.tiles[1],e.tiles[1],e.tiles[0],e.tiles[2],e.tiles[1],e.tiles[1]];for(let u=0;u<6;u++){const p=c[u],h=p%We,E=Math.floor(p/We),g=h*o+a,f=(h+1)*o-a,m=1-E*r-a,v=1-(E+1)*r+a,S=u*4;s.setXY(S+0,g,m),s.setXY(S+1,f,m),s.setXY(S+2,g,v),s.setXY(S+3,f,v)}s.needsUpdate=!0;const l=new lt({map:this.atlasTexture,alphaTest:.3}),d=new U(n,l);if(e.isLego){const u=new lt({color:e.studColor??14886425});for(const p of[-.065,.065])for(const h of[-.065,.065]){const E=new U(new z(.065,.045,.065),u);E.position.set(p,.16,h),d.add(E)}}return d}buildHarveyAvatar(){const t=new lt({color:16041116}),e=new lt({color:6044704}),n=new lt({color:16185596}),s=new lt({color:1917578}),o=new lt({color:16764160}),r=new lt({color:5172697}),a=new lt({color:16766720}),c=new U(new z(.46,.46,.46),t);c.position.y=.23;const l=new U(new z(.48,.14,.48),e);l.position.y=.42;const d=new U(new z(.48,.32,.12),e);d.position.set(0,.28,.2);const u=new Yt({color:1917578}),p=new U(new z(.07,.07,.02),u);p.position.set(-.1,.24,-.235);const h=p.clone();h.position.x=.1;const E=new U(new z(.16,.04,.02),new Yt({color:12082499}));E.position.set(0,.13,-.235),this.headGroup.add(c,l,d,p,h,E),this.headGroup.position.set(0,1.26,0);const g=this.createHarveyJerseyTexture(),f=[n,n,s,n,new lt({map:g}),n],m=new U(new z(.46,.62,.24),f);m.position.set(0,.95,0);const v=()=>{const I=new St,W=new U(new z(.2,.26,.2),n);W.position.y=-.13;const G=new U(new z(.21,.05,.21),o);G.position.y=-.24;const X=new U(new z(.19,.32,.19),t);return X.position.y=-.42,I.add(W,G,X),I};this.leftArmPivot=v(),this.leftArmPivot.position.set(-.34,1.24,0),this.rightArmPivot=v(),this.rightArmPivot.position.set(.34,1.24,0);const S=Pr(1.05);this.tpPickaxeGroup.add(S),this.tpPickaxeGroup.position.set(0,-.52,-.22),this.tpPickaxeGroup.rotation.set(.35,Math.PI/2,0),this.tpPickaxeGroup.visible=!1,this.rightArmPivot.add(this.tpPickaxeGroup);const y=()=>{const I=new St,W=new U(new z(.21,.26,.21),s);W.position.y=-.13;const G=new U(new z(.19,.26,.19),n);G.position.y=-.38;const X=new U(new z(.21,.12,.25),o);return X.position.set(0,-.58,-.02),I.add(W,G,X),I};this.leftLegPivot=y(),this.leftLegPivot.position.set(-.12,.64,0),this.rightLegPivot=y(),this.rightLegPivot.position.set(.12,.64,0);const D=new U(new z(.54,.2,.54),r);D.position.set(0,1.7,0);const C=new U(new z(.12,.14,.56),a);C.position.set(0,1.84,0);const R=new U(new z(.52,.52,.3),r);R.position.set(0,.99,0);const w=new U(new z(.26,.22,.26),r);w.position.set(-.36,1.2,0);const T=w.clone();T.position.x=.36;const M=new U(new z(.08,.54,.44),a);M.position.set(-.48,.92,-.08),this.armour3dGroup.add(D,C,R,w,T,M),this.armour3dGroup.visible=!1,this.humanBodyGroup.add(this.headGroup,m,this.leftArmPivot,this.rightArmPivot,this.leftLegPivot,this.rightLegPivot,this.armour3dGroup),this.avatarGroup.add(this.humanBodyGroup)}build3dCarAndTrex(){const t=new lt({color:1917578}),e=new lt({color:16764160}),n=new lt({color:16185596}),s=new lt({color:1842204}),o=new lt({color:10217727,transparent:!0,opacity:.72}),r=new U(new z(1.36,.44,2.24),t);r.position.y=.44;const a=new U(new z(.32,.46,2.26),e);a.position.y=.44;const c=new U(new z(1.16,.38,.14),o);c.position.set(0,.82,-.45),c.rotation.x=-.25;const l=new U(new z(1.42,.1,.34),e);l.position.set(0,.92,1);const d=new U(new z(.1,.28,.14),n);d.position.set(-.48,.76,.98);const u=d.clone();u.position.x=.48;const p=new U(new z(.24,.16,.08),new Yt({color:16774557}));p.position.set(-.44,.48,-1.13);const h=p.clone();h.position.x=.44,this.car3dGroup.add(r,a,c,l,d,u,p,h);for(const[G,X]of[[-.74,-.68],[.74,-.68],[-.74,.72],[.74,.72]]){const Z=new U(new z(.26,.48,.48),s);Z.position.set(G,.25,X),this.carWheels.push(Z),this.car3dGroup.add(Z)}this.car3dGroup.visible=!1,this.avatarGroup.add(this.car3dGroup);const E=new lt({color:2926655}),g=new lt({color:1997356}),f=new lt({color:16764160}),m=new Yt({color:16777215}),v=new Yt({color:16771584}),S=new U(new z(1.05,.96,1.72),E);S.position.set(0,1.25,.05),S.rotation.x=-.15;for(let G=0;G<5;G++){const X=new U(new z(.16,.22,.22),f);X.position.set(0,1.82-G*.08,-.45+G*.36),this.trex3dGroup.add(X)}const y=new U(new z(.68,.78,.68),E);y.position.set(0,1.88,-.78),y.rotation.x=.25;const D=new U(new z(.76,.48,1.04),E);D.position.set(0,2.34,-1.24);const C=new U(new z(.08,.12,.12),v);C.position.set(-.39,2.42,-1.05);const R=C.clone();R.position.x=.39;const w=new U(new z(.68,.12,.88),m);w.position.set(0,2.06,-1.28);const T=new U(new z(.66,.22,.92),g);T.position.set(0,-.1,-.44),this.trexJawPivot.add(T),this.trexJawPivot.position.set(0,2.05,-.84);for(const G of[-.56,.56]){const X=new U(new z(.16,.18,.36),g);X.position.set(G,1.38,-.68),this.trex3dGroup.add(X)}const M=new U(new z(.62,.54,1.15),E);M.position.set(0,0,.55);const I=new U(new z(.38,.34,.95),g);I.position.set(0,.05,1.45),this.trexTailPivot.add(M,I),this.trexTailPivot.position.set(0,1.15,.82);const W=()=>{const G=new St,X=new U(new z(.38,.68,.48),g);X.position.y=-.32;const Z=new U(new z(.28,.56,.32),E);Z.position.set(0,-.82,.06);const j=new U(new z(.42,.18,.58),g);return j.position.set(0,-1.08,-.06),G.add(X,Z,j),G};this.trexLeftLeg=W(),this.trexLeftLeg.position.set(-.48,1.16,.15),this.trexRightLeg=W(),this.trexRightLeg.position.set(.48,1.16,.15),this.trex3dGroup.add(S,y,D,C,R,w,this.trexJawPivot,this.trexTailPivot,this.trexLeftLeg,this.trexRightLeg),this.trex3dGroup.visible=!1,this.avatarGroup.add(this.trex3dGroup),this.lionRig=ol(!0),this.lionRig.root.visible=!1,this.avatarGroup.add(this.lionRig.root)}createHarveyJerseyTexture(){const t=document.createElement("canvas");t.width=16,t.height=20;const e=t.getContext("2d");e.fillStyle="#f7f9fc",e.fillRect(0,0,16,20),e.fillStyle="#1D428A",e.fillRect(0,0,16,2),e.fillStyle="#FFCD00",e.fillRect(0,2,16,1),e.fillStyle="#1D428A",e.fillRect(3,4,10,2),e.fillRect(5,8,6,2),e.fillRect(5,8,2,5),e.fillRect(9,8,2,9),e.fillRect(5,12,6,2),e.fillRect(5,15,6,2);const n=new En(t);return n.magFilter=ve,n.minFilter=ve,n.colorSpace=me,n}update(t,e,n,s){const o=Math.min(t,.05),r=-Math.sin(this.yaw),a=-Math.cos(this.yaw),c=Math.cos(this.yaw),l=-Math.sin(this.yaw);let d=c*e.moveX+r*e.moveZ,u=l*e.moveX+a*e.moveZ;const p=Math.hypot(d,u);p>1&&(d/=p,u/=p);const E=(this.isFlying?11.5:this.activeMount==="car"?13.4:this.activeMount==="lion"?11.4:this.activeMount==="trex"?8.8:6.4)*this.speedMultiplier;this.velocity.x=d*E,this.velocity.z=u*E;const g=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.5),Math.floor(this.position.z))===_.WATER,f=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.28),Math.floor(this.position.z))===_.LAVA;if(this.isFlying){let S=0;e.jump&&(S+=8.2),e.descend&&(S-=8.2),this.velocity.y=S}else f?(this.velocity.y=11.8,this.isGrounded=!1):g?(this.velocity.y-=9.5*o,this.velocity.y=Math.max(this.velocity.y,-3.5),e.jump&&(this.velocity.y=5.6)):(this.velocity.y-=25*o,e.jump&&this.isGrounded&&(this.velocity.y=this.activeMount==="lion"?12.6:this.activeMount==="trex"?11.4:8.9,this.isGrounded=!1));this.moveWithCollision(n,o,!this.isFlying&&p>.15),this.position.x=Math.max(1.4,Math.min(_e-1.4,this.position.x)),this.position.z=Math.max(1.4,Math.min(Te-1.4,this.position.z)),this.position.y<Oe+1.1&&(this.position.y=n.getHighestSolidY(this.position.x,this.position.z)+.1,this.velocity.y=0);const m=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.08),Math.floor(this.position.z));(m===_.SLIME_BOUNCE||m===_.CLOUD_BOUNCE)&&this.isGrounded&&!this.isFlying&&(this.velocity.y=fe[m].bounce??15.5,this.isGrounded=!1,this.onSlimeBounce?.());const v=Math.hypot(this.velocity.x,this.velocity.z);v>.4&&(this.isGrounded||this.isFlying)?(this.walkPhase+=o*v*1.65,this.isGrounded&&(this.stepSoundAccum+=o*v,this.stepSoundAccum>2.15&&(this.stepSoundAccum=0,this.onFootstep?.(this.activeMount==="trex"?_.STONE:m||_.GRASS)))):this.walkPhase*=.85,this.swingTimer>0&&(this.swingTimer=Math.max(0,this.swingTimer-o)),this.roarJawTimer>0&&(this.roarJawTimer=Math.max(0,this.roarJawTimer-o)),this.syncCameraAndModels(s,n,v)}moveWithCollision(t,e,n){const s=this.velocity.y*e;this.position.y+=s,this.collides(t,this.position.x,this.position.y,this.position.z)?(this.position.y-=s,s<0&&(this.isGrounded=!0),this.velocity.y=0):s!==0&&(this.isGrounded=!1);const o=this.velocity.x*e;this.position.x+=o,this.collides(t,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(t,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.x-=o,this.velocity.x=0));const r=this.velocity.z*e;this.position.z+=r,this.collides(t,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(t,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.z-=r,this.velocity.z=0))}collides(t,e,n,s){const o=Math.floor(e-this.halfWidth),r=Math.floor(e+this.halfWidth),a=Math.floor(n),c=Math.floor(n+this.height),l=Math.floor(s-this.halfWidth),d=Math.floor(s+this.halfWidth);for(let u=a;u<=c;u++)for(let p=l;p<=d;p++)for(let h=o;h<=r;h++)if(t.isSolid(h,u,p))return!0;return!1}overlapsBlock(t,e,n){return this.position.x+this.halfWidth>t&&this.position.x-this.halfWidth<t+1&&this.position.y+this.height>e&&this.position.y<e+1&&this.position.z+this.halfWidth>n&&this.position.z-this.halfWidth<n+1}syncCameraAndModels(t,e,n){const s=this.activeMount==="trex"?1.15:this.activeMount==="lion"?.48:this.activeMount==="car"?-.15:0,o=new P(this.position.x,this.position.y+this.eyeHeight+s,this.position.z),r=this.swingTimer>0?Math.sin(this.swingTimer/.24*Math.PI):0,a=n>.3&&this.isGrounded?Math.sin(this.walkPhase)*.025:0;if(this.avatarGroup.visible=this.thirdPerson,this.avatarGroup.position.copy(this.position),this.avatarGroup.rotation.y=this.yaw,this.headGroup.rotation.x=this.pitch*.65,this.armour3dGroup.visible=this.armourEquipped,this.tpPickaxeGroup.visible=this.pickaxeEquipped,this.car3dGroup.visible=this.activeMount==="car",this.trex3dGroup.visible=this.activeMount==="trex",this.lionRig.root.visible=this.activeMount==="lion",this.activeMount==="car"){this.humanBodyGroup.position.set(0,-.1,.15);for(const l of this.carWheels)l.rotation.x=-this.walkPhase*1.2}else if(this.activeMount==="lion"){const l=n>.3?Math.abs(Math.sin(this.walkPhase*.9))*.09:0;this.humanBodyGroup.position.set(0,.62+l,.08),this.lionRig.root.position.y=l;const d=n>.3?Math.sin(this.walkPhase*.9)*.68:0;this.lionRig.legs[0].rotation.x=d,this.lionRig.legs[3].rotation.x=d,this.lionRig.legs[1].rotation.x=-d,this.lionRig.legs[2].rotation.x=-d,this.lionRig.tailPivot.rotation.y=Math.sin(performance.now()*.006)*.36,this.lionRig.jawPivot.rotation.x=this.roarJawTimer>0?.52:.08+Math.abs(Math.sin(this.walkPhase*.5))*.1}else if(this.activeMount==="trex"){this.humanBodyGroup.position.set(0,1.32,.12);const l=n>.3?Math.sin(this.walkPhase*.7)*.6:0;this.trexLeftLeg.rotation.x=l,this.trexRightLeg.rotation.x=-l,this.trexTailPivot.rotation.y=Math.sin(performance.now()*.005)*.28,this.trexJawPivot.rotation.x=this.roarJawTimer>0?.55:.08+Math.abs(Math.sin(this.walkPhase*.5))*.12}else this.humanBodyGroup.position.set(0,0,0);const c=this.activeMount==="none"&&n>.3?Math.sin(this.walkPhase)*.72:0;if(this.leftLegPivot.rotation.x=c,this.rightLegPivot.rotation.x=-c,this.leftArmPivot.rotation.x=-c*.8,this.rightArmPivot.rotation.x=c*.8-r*1.4,this.fpGroup.visible=!this.thirdPerson,this.fpShieldGroup.visible=this.armourEquipped&&this.activeMount==="none",this.fpCarHoodGroup.visible=this.activeMount==="car",this.fpTrexHeadGroup.visible=this.activeMount==="trex",this.fpTrexHeadGroup.position.y=Math.sin(this.walkPhase*.6)*.03,this.fpLionHeadGroup.visible=this.activeMount==="lion",this.fpLionHeadGroup.position.y=Math.abs(Math.sin(this.walkPhase*.85))*.04,this.fpHeldMesh.visible=!this.pickaxeEquipped,this.fpPickaxeGroup.visible=this.pickaxeEquipped,this.fpHeldMesh.position.set(.44-r*.14,-.34+a-r*.1,-.62-r*.15),this.fpHeldMesh.rotation.set(.22-r*.8,-.65+r*.3,.05),this.fpPickaxeGroup.position.set(.46-r*.16,-.28+a-r*.14,-.62-r*.18),this.fpPickaxeGroup.rotation.set(.15-r*1.15,-1.25+r*.25,-.18-r*.45),this.fpArmMesh.position.set(.46,-.44+a-r*.08,-.56-r*.1),t.rotation.order="YXZ",t.rotation.y=this.yaw,t.rotation.x=this.pitch,!this.thirdPerson)t.position.set(o.x,o.y+a*1.2,o.z);else{const d=new P(0,0,-1).applyEuler(t.rotation).clone().negate();let u=this.activeMount==="trex"?5.6:this.activeMount==="car"||this.activeMount==="lion"?4.7:3.8;const p=e.raycast(o,d,u);p&&p.distance>.6&&(u=Math.max(1.1,p.distance-.35)),t.position.copy(o).addScaledVector(d,u),t.position.y+=.4}}}function Km(){return{coal:0,ironOre:0,goldOre:0,emeraldGem:0,diamondGem:0,dinoFossil:0,ironBar:0,goldBar:0,emeraldBar:0,diamondBar:0}}function mc(i){return{...Km(),...i||{}}}function Ym(i){return(i.ironBar||0)+(i.goldBar||0)+(i.emeraldBar||0)+(i.diamondBar||0)}function gc(i,t,e=0){const n=fe[t];if(!n)return null;switch(n.oreDrop){case"coal":return i.coal++,{banner:`⛏️ +1 ⚫ COAL (Pouch: ${i.coal})`,stars:1};case"ironOre":return i.ironOre++,{banner:`⛏️ +1 🪨 RAW IRON ORE (Pouch: ${i.ironOre})`,stars:1};case"goldOre":return i.goldOre++,{banner:`⛏️ +1 🌕 RAW GOLD ORE (Pouch: ${i.goldOre})`,stars:2};case"emeraldGem":return i.emeraldGem++,{banner:`⛏️ +1 💚 EMERALD GEM (Pouch: ${i.emeraldGem})`,stars:2};case"diamondGem":return i.diamondGem++,{banner:`⛏️ +1 💠 DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:3};case"dinoFossil":return i.dinoFossil++,{banner:`🦴 +1 DINO FOSSIL BONE (Pouch: ${i.dinoFossil})`,stars:4};case"xmasPresent":return i.goldBar++,i.diamondGem++,i.coal++,{banner:"🎁 XMAS PRESENT! +1 🥇 GOLD BAR & +1 💠 DIAMOND!",stars:3}}return t===_.GOLD_BLOCK?(i.goldOre++,{banner:`⛏️ +1 🌕 GOLD NUGGET (Pouch: ${i.goldOre})`,stars:0}):t===_.DIAMOND_BLOCK?(i.diamondGem++,{banner:`⛏️ +1 💠 DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:0}):(t===_.STONE||t===_.COBBLESTONE||t===_.DEEPSLATE)&&e>0&&e%4===0?(i.ironOre++,{banner:`⛏️ FOUND +1 🪨 IRON ORE IN ROCK! (Pouch: ${i.ironOre})`,stars:0}):null}const $m=[{id:"smelt-iron-blast",title:"🔥 Blast-Smelt 2x Iron Bars",costLabel:"1x 🪨 Iron Ore + 1x ⚫ Coal",resultLabel:"🥈 +2 Iron Bars!",canSmelt:i=>i.ironOre>=1&&i.coal>=1,smelt:i=>(i.ironOre--,i.coal--,i.ironBar+=2,`🔥 BLAST FURNACE! +2 🥈 IRON BARS (Now: ${i.ironBar})!`)},{id:"smelt-iron",title:"🥈 Smelt Iron Bar",costLabel:"1x 🪨 Raw Iron Ore",resultLabel:"🥈 +1 Iron Bar",canSmelt:i=>i.ironOre>=1,smelt:i=>(i.ironOre--,i.ironBar++,`🔥 SMELTED +1 🥈 IRON BAR (Now: ${i.ironBar})!`)},{id:"smelt-gold",title:"🥇 Smelt Gold Bar",costLabel:"1x 🌕 Raw Gold Ore",resultLabel:"🥇 +1 Gold Bar",canSmelt:i=>i.goldOre>=1,smelt:i=>(i.goldOre--,i.goldBar++,`🔥 SMELTED +1 🥇 GOLD BAR (Now: ${i.goldBar})!`)},{id:"smelt-emerald",title:"❇️ Polish Emerald Bar",costLabel:"1x 💚 Emerald Gem",resultLabel:"❇️ +1 Emerald Bar",canSmelt:i=>i.emeraldGem>=1,smelt:i=>(i.emeraldGem--,i.emeraldBar++,`✨ FORGED +1 ❇️ EMERALD BAR (Now: ${i.emeraldBar})!`)},{id:"smelt-diamond",title:"💎 Forge Diamond Bar",costLabel:"1x 💠 Diamond Gem",resultLabel:"💎 +1 Diamond Bar",canSmelt:i=>i.diamondGem>=1,smelt:i=>(i.diamondGem--,i.diamondBar++,`💎 FORGED +1 💎 DIAMOND BAR (Now: ${i.diamondBar})!`)}];function jm(i){let t=0;for(;i.ironOre>0&&i.coal>0;)i.ironOre--,i.coal--,i.ironBar+=2,t+=2;return i.ironOre>0&&(t+=i.ironOre,i.ironBar+=i.ironOre,i.ironOre=0),i.goldOre>0&&(t+=i.goldOre,i.goldBar+=i.goldOre,i.goldOre=0),i.emeraldGem>0&&(t+=i.emeraldGem,i.emeraldBar+=i.emeraldGem,i.emeraldGem=0),i.diamondGem>0&&(t+=i.diamondGem,i.diamondBar+=i.diamondGem,i.diamondGem=0),t}const _c=[{id:"tnt_pack",emoji:"🧨",title:"Explosive TNT & Mining Pack",costLabel:"1x 🥈 Iron Bar + 1x ⚫ Coal",desc:"Equips real Explosive TNT that blows 3D craters through rock & ores!",canCraft:i=>i.ironBar>=1&&i.coal>=1,spend:i=>{i.ironBar-=1,i.coal-=1}},{id:"fluid_pack",emoji:"🌊",title:"Flowing Water & Lava Buckets",costLabel:"1x 🥈 Iron Bar",desc:"Equips Flowing Water & Lava blocks to pour waterfalls & fill craters!",canCraft:i=>i.ironBar>=1,spend:i=>{i.ironBar-=1}},{id:"gold_blocks",emoji:"🧱",title:"Golden & Candy Castle Blocks",costLabel:"2x 🥇 Gold Bars",desc:"Forges shiny Gold Blocks & Candy Cane blocks into your hotbar!",canCraft:i=>i.goldBar>=2,spend:i=>{i.goldBar-=2}},{id:"armour",emoji:"🛡️",title:"Forge Diamond Knight Armour",costLabel:"2x 🥈 Iron Bars + 1x 💎 Diamond Bar",desc:"Hammers your bars into full 3D Diamond Knight Armour & Shield!",canCraft:i=>i.ironBar>=2&&i.diamondBar>=1,spend:i=>{i.ironBar-=2,i.diamondBar-=1}},{id:"car",emoji:"🏎️",title:"Build Turbo Race Car",costLabel:"3x 🥈 Iron Bars + 1x 🥇 Gold Bar",desc:"Builds & spawns your drivable 3D Leeds #9 Turbo Sports Car!",canCraft:i=>i.ironBar>=3&&i.goldBar>=1,spend:i=>{i.ironBar-=3,i.goldBar-=1}},{id:"trex",emoji:"🦖",title:"Revive Rideable T-Rex!",costLabel:"2x 🦴 Dino Fossils + 1x ❇️ Emerald Bar",desc:"Brings ancient Dinosaur Fossils to life as a giant Rideable T-Rex!",canCraft:i=>i.dinoFossil>=2&&i.emeraldBar>=1,spend:i=>{i.dinoFossil-=2,i.emeraldBar-=1}},{id:"pickaxe",emoji:"💎",title:"Forge Diamond Pickaxe",costLabel:"2x 💎 Diamond Bars + 1x 🥇 Gold Bar",desc:"Forges the Legendary 3D Diamond Pickaxe to dig into deep caves!",canCraft:i=>i.diamondBar>=2&&i.goldBar>=1,spend:i=>{i.diamondBar-=2,i.goldBar-=1}}];function Zm(i,t,e){i.innerHTML="";const n=document.createElement("div");n.style.cssText="display:flex;flex-wrap:wrap;gap:6px;background:#1c2538;border:2px solid #ffcd00;padding:8px 10px;border-radius:8px;color:#fff;font-weight:900;font-size:13px;justify-content:space-between;align-items:center;";const s=[`⚫ Coal: ${t.coal}`,`🪨 Iron Ore: ${t.ironOre}`,`🌕 Gold Ore: ${t.goldOre}`,`💚 Emerald: ${t.emeraldGem}`,`💠 Diamond: ${t.diamondGem}`,`🦴 Fossils: ${t.dinoFossil}`,`🥈 Iron Bars: ${t.ironBar}`,`🥇 Gold Bars: ${t.goldBar}`,`❇️ Emerald Bars: ${t.emeraldBar}`,`💎 Diamond Bars: ${t.diamondBar}`];n.innerHTML=s.map((p,h)=>`<span style="background:${h>=6?"#2a4d8f":"#2d3340"};padding:4px 8px;border-radius:6px;border:1px solid ${h>=6?"#4eedd9":"#666"};">${p}</span>`).join(""),i.appendChild(n);const o=document.createElement("div");o.style.cssText="display:flex;justify-content:space-between;align-items:center;margin-top:8px;",o.innerHTML='<strong style="font-size:16px;color:#1b2840;">🔥 STEP 1: SMELT RAW ORES INTO BARS</strong>';const r=document.createElement("button");r.className="mc-btn mc-btn-lava",r.style.cssText="padding:7px 12px;font-size:13px;";const a=t.ironOre+t.goldOre+t.emeraldGem+t.diamondGem;r.textContent=a>0?`🔥 SMELT ALL ORES (${a})!`:"⛏️ Mine Rock & Ores First!",r.disabled=a===0,r.style.opacity=a>0?"1":"0.55",r.addEventListener("click",()=>{const p=jm(t);p>0&&e.onSmelt(`🔥 FURNACE SMELTED +${p} SHINY BARS!`)}),o.appendChild(r),i.appendChild(o);const c=document.createElement("div");c.className="cards-grid";for(const p of $m){const h=p.canSmelt(t),E=document.createElement("div");E.className="lego-card",E.innerHTML=`
      <div class="lego-card-title">${p.title}</div>
      <div class="lego-card-desc">Needs: <strong>${p.costLabel}</strong> &rarr; Gives <strong>${p.resultLabel}</strong></div>
    `;const g=document.createElement("button");g.className=`mc-btn ${h?"mc-btn-lava":""}`,g.textContent=h?`🔥 SMELT (${p.resultLabel})`:`🔒 Need ${p.costLabel}`,g.disabled=!h,g.style.opacity=h?"1":"0.55",g.addEventListener("click",()=>{if(!p.canSmelt(t))return;const f=p.smelt(t);e.onSmelt(f)}),E.appendChild(g),c.appendChild(E)}i.appendChild(c);const l=document.createElement("div");l.style.cssText="margin-top:10px;",l.innerHTML='<strong style="font-size:16px;color:#1b2840;">🛠️ STEP 2: BUILD BLOCKS, ARMOUR, CARS &amp; DINOS FROM BARS</strong>',i.appendChild(l);const d=document.createElement("div");d.className="cards-grid";const u=e.allowedCrafts?_c.filter(p=>e.allowedCrafts.includes(p.id)):_c;for(const p of u){const h=p.canCraft(t),E=document.createElement("div");E.className="lego-card",E.innerHTML=`
      <div class="lego-card-title">${p.emoji} ${p.title}</div>
      <div class="lego-card-desc">${p.desc}<br/><strong>Cost: ${p.costLabel}</strong></div>
    `;const g=document.createElement("button");g.className=`mc-btn ${h?"mc-btn-green":""}`,g.textContent=h?`⚒️ BUILD ${p.emoji} NOW!`:`🔒 Need ${p.costLabel}`,g.disabled=!h,g.style.opacity=h?"1":"0.55",g.addEventListener("click",()=>{p.canCraft(t)&&(p.spend(t),e.onCraft(p.id,p))}),E.appendChild(g),d.appendChild(E)}i.appendChild(d)}class Jm{constructor(){O(this,"group",new St);O(this,"phase","idle");O(this,"countdown",0);O(this,"timeRemaining",0);O(this,"lavaHeight",6.5);O(this,"targetLavaHeight",10.85);O(this,"lavaMesh");O(this,"lavaTex");O(this,"trophyBeacon",new St);O(this,"trophySpinMesh");O(this,"bounceGrace",0);O(this,"lastSpokenSecond",-1);O(this,"onCountdownTick");O(this,"onLavaStart");O(this,"onHotToesBounce");O(this,"onVictory");this.lavaTex=this.createAnimatedLavaTexture();const t=new ns(_e,Te,1,1);t.rotateX(-Math.PI/2);const e=new Yt({map:this.lavaTex,transparent:!0,opacity:.93,side:nn});this.lavaMesh=new U(t,e),this.lavaMesh.position.set(_e/2,this.lavaHeight,Te/2),this.lavaMesh.visible=!1,this.group.add(this.lavaMesh),this.trophySpinMesh=new U(new z(.95,.95,.95),new lt({color:16766720,emissive:6702080}));const n=new U(new z(1.25,.25,1.25),new Yt({color:2347360}));n.position.y=-.55;const s=new U(new z(.28,18,.28),new Yt({color:16772693,transparent:!0,opacity:.42}));s.position.y=8,this.trophyBeacon.add(this.trophySpinMesh,n,s),this.trophyBeacon.visible=!1,this.group.add(this.trophyBeacon)}createAnimatedLavaTexture(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d"),n=["#ff4800","#ff6d00","#e02f00","#ff9e00","#ffd000"];for(let o=0;o<32;o++)for(let r=0;r<32;r++)e.fillStyle=n[(r*7+o*13)%n.length],e.fillRect(r,o,1,1);e.fillStyle="#ffee66",e.fillRect(4,6,6,3),e.fillRect(18,20,7,3),e.fillRect(22,7,4,4);const s=new En(t);return s.wrapS=ji,s.wrapT=ji,s.repeat.set(36,36),s.magFilter=ve,s.minFilter=ve,s.colorSpace=me,s}startRound(t){if(this.phase="countdown",this.countdown=5,this.timeRemaining=24,this.lavaHeight=5.8,this.bounceGrace=0,this.lastSpokenSecond=6,this.lavaMesh.visible=!0,this.lavaMesh.position.y=this.lavaHeight,Math.hypot(t.x-64.5,t.z-101.5)<28)this.trophyBeacon.position.set(64.5,20.2,101.5);else{const n=Math.max(14,Math.min(114,Math.round(t.x+6))),s=Math.max(20,Math.min(110,Math.round(t.z-6)));this.trophyBeacon.position.set(n+.5,13.2,s+.5)}this.trophyBeacon.visible=!0}stopRound(){this.phase="idle",this.lavaMesh.visible=!1,this.trophyBeacon.visible=!1}update(t,e,n,s){const o=Math.min(t,.05);if(this.phase!=="idle"&&(this.lavaTex.offset.x=(this.lavaTex.offset.x+o*.18)%1,this.lavaTex.offset.y=(this.lavaTex.offset.y+o*.12)%1,this.trophySpinMesh.rotation.y+=o*2.4,this.trophySpinMesh.position.y=Math.sin(performance.now()*.004)*.22),this.bounceGrace>0&&(this.bounceGrace-=o),this.phase==="countdown"){s(),this.countdown-=o;const r=Math.ceil(this.countdown);r<this.lastSpokenSecond&&r>=1&&(this.lastSpokenSecond=r,this.onCountdownTick?.(r)),this.countdown<=0&&(this.phase="rising",this.lavaHeight=8.22,this.lavaMesh.position.y=this.lavaHeight,this.onLavaStart?.())}else this.phase==="rising"?(s(),this.timeRemaining-=o,this.lavaHeight=Math.min(this.targetLavaHeight,this.lavaHeight+o*.42),this.lavaMesh.position.y=this.lavaHeight+Math.sin(performance.now()*.005)*.06,e.distanceTo(this.trophyBeacon.position)<2.2?this.triggerWin():e.y<this.lavaHeight-.05&&this.bounceGrace<=0?(this.bounceGrace=1.6,n.y=15.6,e.y=this.lavaHeight+.45,this.onHotToesBounce?.()):this.timeRemaining<=0&&(e.y>=this.lavaHeight-.1?this.triggerWin():this.timeRemaining=4)):this.phase==="victory"&&(this.lavaHeight-=o*3.5,this.lavaMesh.position.y=this.lavaHeight,this.lavaHeight<=5.2&&this.stopRound());return{phase:this.phase,countdown:Math.max(0,Math.ceil(this.countdown)),timeRemaining:Math.max(0,Math.ceil(this.timeRemaining)),lavaHeight:this.lavaHeight,playerSafe:e.y>=this.lavaHeight,trophyPos:this.trophyBeacon.position}}triggerWin(){this.phase="victory",this.trophyBeacon.visible=!1,this.onVictory?.()}}const Qm=[{id:"leeds-cup",name:"Leeds Trophy Cup",emoji:"🏆",description:"Build Harvey #9 a golden Leeds United cup!",steps:[{dx:0,dy:0,dz:0,block:_.LEGO_BLUE},{dx:-1,dy:0,dz:0,block:_.LEGO_BLUE},{dx:1,dy:0,dz:0,block:_.LEGO_BLUE},{dx:0,dy:1,dz:0,block:_.LEGO_YELLOW},{dx:0,dy:2,dz:0,block:_.LEGO_YELLOW},{dx:-1,dy:2,dz:0,block:_.LEGO_YELLOW},{dx:1,dy:2,dz:0,block:_.LEGO_YELLOW},{dx:-2,dy:3,dz:0,block:_.LEGO_WHITE},{dx:-1,dy:3,dz:0,block:_.GOLD_BLOCK},{dx:0,dy:3,dz:0,block:_.HARVEY_GOLD_9},{dx:1,dy:3,dz:0,block:_.GOLD_BLOCK},{dx:2,dy:3,dz:0,block:_.LEGO_WHITE}]},{id:"lava-tower",name:"Lava Escape Tower",emoji:"🗼",description:"Climb above the lava and bounce at the top!",steps:[{dx:0,dy:0,dz:0,block:_.LEGO_RED},{dx:1,dy:0,dz:0,block:_.LEGO_RED},{dx:1,dy:1,dz:0,block:_.LEGO_YELLOW},{dx:1,dy:1,dz:1,block:_.LEGO_YELLOW},{dx:1,dy:2,dz:1,block:_.LEGO_BLUE},{dx:0,dy:2,dz:1,block:_.LEGO_BLUE},{dx:0,dy:3,dz:1,block:_.LEGO_ORANGE},{dx:0,dy:3,dz:0,block:_.LEGO_ORANGE},{dx:0,dy:4,dz:0,block:_.LEGO_GREEN},{dx:1,dy:4,dz:0,block:_.SLIME_BOUNCE}]},{id:"mini-goal",name:"Backyard Football Goal",emoji:"🥅",description:"Build a real working goal anywhere!",steps:[{dx:-2,dy:0,dz:0,block:_.LEGO_WHITE},{dx:-2,dy:1,dz:0,block:_.LEGO_WHITE},{dx:-2,dy:2,dz:0,block:_.LEGO_WHITE},{dx:2,dy:0,dz:0,block:_.LEGO_WHITE},{dx:2,dy:1,dz:0,block:_.LEGO_WHITE},{dx:2,dy:2,dz:0,block:_.LEGO_WHITE},{dx:-1,dy:2,dz:0,block:_.LEGO_WHITE},{dx:0,dy:2,dz:0,block:_.LEGO_WHITE},{dx:1,dy:2,dz:0,block:_.LEGO_WHITE},{dx:-1,dy:0,dz:-1,block:_.GOAL_NET},{dx:0,dy:0,dz:-1,block:_.GOAL_NET},{dx:1,dy:0,dz:-1,block:_.GOAL_NET},{dx:-1,dy:1,dz:-1,block:_.GOAL_NET},{dx:0,dy:1,dz:-1,block:_.GOAL_NET},{dx:1,dy:1,dz:-1,block:_.GOAL_NET}]},{id:"lego-rocket",name:"LEGO Space Rocket",emoji:"🚀",description:"Red, White and Orange LEGO Moon Rocket!",steps:[{dx:-1,dy:0,dz:0,block:_.LEGO_RED},{dx:1,dy:0,dz:0,block:_.LEGO_RED},{dx:0,dy:0,dz:-1,block:_.LEGO_RED},{dx:0,dy:0,dz:1,block:_.LEGO_RED},{dx:0,dy:0,dz:0,block:_.LEGO_ORANGE},{dx:0,dy:1,dz:0,block:_.LEGO_WHITE},{dx:0,dy:2,dz:0,block:_.LEGO_WHITE},{dx:0,dy:3,dz:0,block:_.LEGO_BLUE},{dx:0,dy:4,dz:0,block:_.LEGO_RED},{dx:0,dy:5,dz:0,block:_.GLOWSTONE}]},{id:"king-crown",name:"Harvey's King Crown",emoji:"👑",description:"Giant Yellow LEGO & Diamond Crown!",steps:[{dx:-2,dy:0,dz:0,block:_.LEGO_YELLOW},{dx:-1,dy:0,dz:0,block:_.LEGO_YELLOW},{dx:0,dy:0,dz:0,block:_.LEGO_YELLOW},{dx:1,dy:0,dz:0,block:_.LEGO_YELLOW},{dx:2,dy:0,dz:0,block:_.LEGO_YELLOW},{dx:-2,dy:1,dz:0,block:_.DIAMOND_BLOCK},{dx:-1,dy:1,dz:0,block:_.LEGO_YELLOW},{dx:0,dy:1,dz:0,block:_.DIAMOND_BLOCK},{dx:1,dy:1,dz:0,block:_.LEGO_YELLOW},{dx:2,dy:1,dz:0,block:_.DIAMOND_BLOCK},{dx:-2,dy:2,dz:0,block:_.LEGO_YELLOW},{dx:0,dy:2,dz:0,block:_.GOLD_BLOCK},{dx:2,dy:2,dz:0,block:_.LEGO_YELLOW}]}];class t0{constructor(){O(this,"group",new St);O(this,"activeBlueprint",null);O(this,"stepIndex",0);O(this,"origin",new P);O(this,"ghostMesh");O(this,"wireMesh");O(this,"onStepPlaced");O(this,"onBlueprintCompleted");const t=new z(1.03,1.03,1.03);this.ghostMesh=new U(t,new Yt({color:5177233,transparent:!0,opacity:.45,depthWrite:!1})),this.wireMesh=new tl(new el(t),new Xr({color:16777215})),this.ghostMesh.add(this.wireMesh),this.ghostMesh.visible=!1,this.group.add(this.ghostMesh)}startBlueprint(t,e,n,s){this.activeBlueprint=t,this.stepIndex=0;const o=Math.round(e.x-Math.sin(n)*3.4),r=Math.round(e.z-Math.cos(n)*3.4),a=s.getHighestSolidY(o,r);return this.origin.set(o,a,r),this.syncGhost(),t.steps[0].block}cancel(){this.activeBlueprint=null,this.ghostMesh.visible=!1}getCurrentTarget(){if(!this.activeBlueprint||this.stepIndex>=this.activeBlueprint.steps.length)return null;const t=this.activeBlueprint.steps[this.stepIndex];return{x:this.origin.x+t.dx,y:this.origin.y+t.dy,z:this.origin.z+t.dz,block:t.block}}snapNextStep(t){const e=this.getCurrentTarget();if(!e||!this.activeBlueprint)return null;t.setBlock(e.x,e.y,e.z,e.block,!0);const n=new P(e.x+.5,e.y+.5,e.z+.5);if(this.stepIndex++,this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,e.block,n),this.stepIndex>=this.activeBlueprint.steps.length){const s=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(s,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}checkManualPlacement(t,e,n){const s=this.getCurrentTarget();if(!s||!this.activeBlueprint)return null;if(s.x===t&&s.y===e&&s.z===n){this.stepIndex++;const o=new P(t+.5,e+.5,n+.5);if(this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,s.block,o),this.stepIndex>=this.activeBlueprint.steps.length){const r=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(r,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}return s.block}syncGhost(){const t=this.getCurrentTarget();if(!t){this.ghostMesh.visible=!1;return}this.ghostMesh.visible=!0,this.ghostMesh.position.set(t.x+.5,t.y+.5,t.z+.5)}update(){if(this.ghostMesh.visible){const t=this.ghostMesh.material;t.opacity=.34+Math.sin(performance.now()*.007)*.16}}}const Vo=[{id:"blaster",emoji:"🔫",label:"LEGO BLASTER",color:"#e32619"},{id:"lightning",emoji:"⚡",label:"THOR HAMMER",color:"#f5b700"},{id:"jetpack",emoji:"🚀",label:"TURBO JETPACK",color:"#1d428a"},{id:"grapple",emoji:"🕸️",label:"SLIME GRAPPLE",color:"#23d160"}];class e0{constructor(){O(this,"group",new St);O(this,"jetpackActive",!1);O(this,"iceBridgeActive",!1);O(this,"potionStage","normal");O(this,"petsActive",!1);O(this,"slimeWaveActive",!1);O(this,"slimes",[]);O(this,"slimesRemaining",0);O(this,"projectiles",[]);O(this,"beams",[]);O(this,"petMeshes",[]);O(this,"portalSignSprites",[]);O(this,"portalCooldown",.45);O(this,"nextSlimeId",1);O(this,"wandShotCounter",0);O(this,"onSpawnParticles");O(this,"onSlimePopped");O(this,"onSlimeWaveCleared");O(this,"onSlimeBoingPlayer");O(this,"onEnterPortal");O(this,"onBlockChanged");O(this,"onHitTntBlock");this.buildPetSquad()}syncPortalSignForWorld(t){for(const n of this.portalSignSprites)this.group.remove(n),n.material.map?.dispose(),n.material.dispose();this.portalSignSprites=[];const e=(n,s,o,r,a)=>{const c=document.createElement("canvas");c.width=512,c.height=128;const l=c.getContext("2d");l.fillStyle=s,l.strokeStyle="#FFD700",l.lineWidth=10,l.beginPath(),l.roundRect(12,12,488,104,24),l.fill(),l.stroke(),l.fillStyle="#FFFFFF",l.font='900 34px "Trebuchet MS", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(n,256,64);const d=new En(c);d.colorSpace=me;const u=new $i(new Mi({map:d,transparent:!0}));u.scale.set(5.6,1.4,1),u.position.set(o,r,a),this.group.add(u),this.portalSignSprites.push(u)};if(t==="christmas")e("⚽ HARVEY'S STADIUM PORTAL","rgba(29, 66, 138, 0.94)",50.5,17.2,65.5),e("👑 ROSIE'S CASTLE PORTAL","rgba(186, 38, 128, 0.94)",78.5,17.2,65.5);else{const n=t==="rosie"||t==="frozen"||t==="rainbow",s=n?Yi:Ki;e(s.label,n?"rgba(29, 66, 138, 0.92)":"rgba(186, 38, 128, 0.92)",s.x,17.2,s.z+.5),e(Xs.label,"rgba(180, 22, 36, 0.95)",Xs.x,-6.6,Xs.z+.5)}this.portalCooldown=Math.max(this.portalCooldown,.45)}buildPetSquad(){const t=[{body:16761570,accent:16766720,ears:"unicorn"},{body:15247432,accent:7028249,ears:"puppy"},{body:16777215,accent:16752334,ears:"bunny"}];for(const e of t){const n=new St,s=new lt({color:e.body}),o=new lt({color:e.accent}),r=new Yt({color:1973028}),a=new U(new z(.38,.32,.56),s);a.position.y=.32;const c=new U(new z(.32,.28,.32),s);c.position.set(0,.52,-.26);const l=new U(new z(.05,.05,.03),r);l.position.set(-.09,.54,-.43);const d=l.clone();if(d.position.x=.09,e.ears==="unicorn"){const p=new U(new z(.06,.2,.06),o);p.position.set(0,.72,-.32),n.add(p)}else if(e.ears==="bunny"){const p=new U(new z(.08,.24,.06),o);p.position.set(-.08,.74,-.24);const h=p.clone();h.position.x=.08,n.add(p,h)}else{const p=new U(new z(.08,.14,.1),o);p.position.set(-.16,.54,-.24);const h=p.clone();h.position.x=.16,n.add(p,h)}for(const[p,h]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]]){const E=new U(new z(.1,.2,.1),s);E.position.set(p,.1,h),n.add(E)}const u=new U(new z(.1,.14,.14),o);u.position.set(0,.42,.32),n.add(a,c,l,d,u),n.visible=!1,this.group.add(n),this.petMeshes.push(n)}}startSlimeWave(t,e){this.stopSlimeWave(),this.slimeWaveActive=!0;const n=[6871115,16735416,3716863,16764928,10639871,3073691,16743209,6087142];for(let s=0;s<8;s++){const o=s/8*Math.PI*2,r=6.5+s%2*3,a=Math.max(8,Math.min(120,t.x+Math.cos(o)*r)),c=Math.max(18,Math.min(116,t.z+Math.sin(o)*r)),l=e.getHighestSolidY(a,c)+.6,d=new St,u=n[s%n.length],p=new U(new z(1.05,1.05,1.05),new lt({color:u,transparent:!0,opacity:.82}));p.position.y=.52;const h=new U(new z(.62,.62,.62),new lt({color:u}));h.position.y=.52;const E=new Yt({color:16777215}),g=new Yt({color:1118481});for(const v of[-.22,.22]){const S=new U(new z(.22,.22,.06),E);S.position.set(v,.66,-.52);const y=new U(new z(.11,.11,.08),g);y.position.set(v,.65,-.53),d.add(S,y)}const f=new U(new z(.24,.09,.06),g);f.position.set(0,.36,-.52),d.add(p,h,f);const m=new U(new z(1.32,1.32,1.32),new lt({color:10217727,transparent:!0,opacity:.62,emissive:2254472}));m.position.y=.64,m.visible=!1,d.add(m),d.position.set(a,l,c),this.group.add(d),this.slimes.push({id:this.nextSlimeId++,group:d,iceShell:m,pos:new P(a,l,c),vel:new P,color:u,frozen:!1,hopTimer:.3+s%4*.25})}this.slimesRemaining=this.slimes.length}stopSlimeWave(){this.slimeWaveActive=!1;for(const t of this.slimes)this.group.remove(t.group);this.slimes=[],this.slimesRemaining=0}usePower(t,e,n,s,o,r){switch(t){case"blaster":{const a=[[_.LEGO_RED,14886425],[_.LEGO_YELLOW,16240919],[_.LEGO_BLUE,22440],[_.LEGO_GREEN,2664261],[_.LEGO_ORANGE,16743168]],[c,l]=a[Math.floor(Math.random()*a.length)],d=new U(new z(.36,.36,.36),new lt({color:l})),u=e.clone().addScaledVector(n,.8);return d.position.copy(u),this.group.add(d),this.projectiles.push({kind:"lego",mesh:d,pos:u,vel:n.clone().normalize().multiplyScalar(29),life:1.6,blockId:c}),"🔫 LEGO BRICK BLASTER!"}case"lightning":{const a=r.raycast(e,n,22,!0),c=a?new P(a.x+.5,a.y+1,a.z+.5):e.clone().addScaledVector(n,8);this.spawnLightningBolt(c);for(let l=this.slimes.length-1;l>=0;l--)this.slimes[l].pos.distanceTo(c)<6.2&&this.popSlimeAtIndex(l,!1);if(a)for(let l=-1;l<=1;l++)for(let d=-1;d<=1;d++){const u=a.x+d,p=a.y,h=a.z+l,E=r.getBlock(u,p,h);p>1&&fe[E]?.breakable&&!fe[E]?.requiresDiamondPickaxe&&r.setBlock(u,p,h,_.AIR,!0)&&this.onBlockChanged?.(u,p,h,_.AIR)}return this.onSpawnParticles?.(c,[16771584,6551023,16777215,1917578],38,9.5),"⚡ THOR LIGHTNING SMASH!"}case"jetpack":return this.jetpackActive=!this.jetpackActive,this.jetpackActive&&(o.y=11.5),this.jetpackActive?"🚀 TURBO JETPACK ON! HOLD JUMP TO ROCKET!":"🚀 JETPACK OFF";case"grapple":{const a=r.raycast(e,n,32,!1);if(!a)return o.x=n.x*16,o.z=n.z*16,o.y=Math.max(10,n.y*16+7),"🕸️ SUPER LEAP!";const c=new P(a.x+.5,a.y+1.25,a.z+.5);return this.spawnBeamLine(e,c,3800938,.35),s.set(c.x,Math.max(c.y,r.getHighestSolidY(c.x,c.z)+.2),c.z),o.set(0,5.5,0),r.inBounds(a.x,a.y+1,a.z)&&r.getBlock(a.x,a.y+1,a.z)===_.AIR&&(r.setBlock(a.x,a.y+1,a.z,_.SLIME_BOUNCE,!0),this.onBlockChanged?.(a.x,a.y+1,a.z,_.SLIME_BOUNCE),s.y=a.y+2.2),this.onSpawnParticles?.(c,[6871115,16777215,16771584],22,6),"🕸️ SLIME GRAPPLE ZIP!"}case"starwand":{const a=new U(new Ji(.32,0),new Yt({color:16737996})),c=e.clone().addScaledVector(n,.8);return a.position.copy(c),this.group.add(a),this.projectiles.push({kind:"star",mesh:a,pos:c,vel:n.clone().normalize().multiplyScalar(27),life:1.7,blockId:_.ROSE_QUARTZ}),"🪄 RAINBOW STAR WAND! ✨"}case"freezeray":{this.iceBridgeActive=!0;const a=new U(new Ji(.3,0),new Yt({color:7399679})),c=e.clone().addScaledVector(n,.8);return a.position.copy(c),this.group.add(a),this.projectiles.push({kind:"freeze",mesh:a,pos:c,vel:n.clone().normalize().multiplyScalar(28),life:1.6,blockId:_.FROZEN_CRYSTAL_ICE}),"❄️ ELSA FREEZE-RAY & ICE BRIDGE!"}case"potion":return this.potionStage=this.potionStage==="normal"?"giant":this.potionStage==="giant"?"fairy":"normal",this.onSpawnParticles?.(s,[16737971,12021503,16766720,6551023],28,6.5),this.potionStage==="giant"?"🧪 GIANT PRINCESS POTION!":this.potionStage==="fairy"?"🧪 SUPER FAIRY SPEED POTION!":"🧪 NORMAL SIZE!";case"pets":{this.petsActive=!this.petsActive;for(const a of this.petMeshes)a.visible=this.petsActive,a.position.copy(s);return this.petsActive&&this.onSpawnParticles?.(s,[16745921,16766720,16777215],24,5.5),this.petsActive?"🐾 ROYAL PET PARADE HERE!":"🐾 PETS RESTING!"}}}spawnRemoteEffect(t,e,n){t==="lightning"?(this.spawnLightningBolt(n),this.onSpawnParticles?.(n,[16771584,6551023,16777215],24,7.5)):t==="grapple"?this.spawnBeamLine(e,n,3800938,.35):t==="freezeray"?(this.spawnBeamLine(e,n,7399679,.32),this.onSpawnParticles?.(n,[10217727,16777215],18,5)):(this.spawnBeamLine(e,n,16737996,.28),this.onSpawnParticles?.(n,[16737971,16766720,6551023],18,5))}spawnLightningBolt(t){const e=new St,n=new Yt({color:16773197}),s=new Yt({color:8451583});for(let o=0;o<7;o++){const r=new U(new z(.38,3.6,.38),o%2===0?n:s);r.position.set(t.x+(o%2===0?.25:-.25),t.y+o*3.2+1.5,t.z),r.rotation.z=o%2===0?.16:-.16,e.add(r)}this.group.add(e),this.beams.push({mesh:e,life:.32})}spawnBeamLine(t,e,n,s){const o=t.distanceTo(e),r=t.clone().add(e).multiplyScalar(.5),a=new U(new z(.14,.14,o),new Yt({color:n}));a.position.copy(r),a.lookAt(e),this.group.add(a),this.beams.push({mesh:a,life:s})}popSlimeAtIndex(t,e){const n=this.slimes[t];if(!n)return;const s=n.pos.clone();this.group.remove(n.group),this.slimes.splice(t,1),this.slimesRemaining=this.slimes.length;const o=e?[10217727,16777215,5172697,16766720]:[n.color,16766720,16777215,16737971];this.onSpawnParticles?.(s.add(new P(0,.6,0)),o,34,8.2),this.onSlimePopped?.(this.slimesRemaining,8,s,e),this.slimeWaveActive&&this.slimes.length===0&&(this.slimeWaveActive=!1,this.onSlimeWaveCleared?.(s))}update(t,e,n,s,o,r){const a=Math.min(t,.05);if(this.portalCooldown>0)this.portalCooldown-=a;else{let c=null;for(const l of[.25,.9,1.5]){for(const d of[-.42,0,.42]){for(const u of[-.42,0,.42]){const p=e.getBlock(Math.floor(n.x+d),Math.floor(n.y+l),Math.floor(n.z+u));if(p===_.PORTAL_ROSIE){c="rosie";break}if(p===_.PORTAL_HARVEY){c="harvey";break}if(p===_.PORTAL_XMAS){c="christmas";break}}if(c)break}if(c)break}if(c){this.portalCooldown=2.6,this.onEnterPortal?.(c);return}}if(this.jetpackActive&&r&&(s.y=Math.min(11.5,s.y+38*a),Math.random()<.65&&this.onSpawnParticles?.(n.clone().add(new P(0,.2,0)),[16737792,16764160,1917578],2,2.8)),this.iceBridgeActive){const c=Math.floor(n.x-Math.sin(o)*.85),l=Math.floor(n.z-Math.cos(o)*.85),d=Math.floor(n.y-.15);for(const[u,p]of[[Math.floor(n.x),Math.floor(n.z)],[c,l]])e.getBlock(u,d,p)===_.WATER&&(e.setBlock(u,d,p,_.FROZEN_CRYSTAL_ICE,!0),this.onBlockChanged?.(u,d,p,_.FROZEN_CRYSTAL_ICE))}for(let c=this.projectiles.length-1;c>=0;c--){const l=this.projectiles[c];if(l.life-=a,l.pos.addScaledVector(l.vel,a),l.mesh.position.copy(l.pos),l.mesh.rotation.x+=a*10,l.mesh.rotation.y+=a*12,Math.random()<.55){const f=l.kind==="freeze"?[10217727,16777215]:l.kind==="star"?[16737971,16766720,6551023]:[16766720,16777215];this.onSpawnParticles?.(l.pos,f,1,1.5)}let d=!1;for(let f=this.slimes.length-1;f>=0;f--){const m=this.slimes[f];if(l.pos.distanceTo(m.pos.clone().add(new P(0,.55,0)))<1.65){d=!0,l.kind==="freeze"&&!m.frozen?(m.frozen=!0,m.iceShell.visible=!0,m.vel.set(0,0,0),this.onSpawnParticles?.(m.pos,[10217727,16777215],20,5)):this.popSlimeAtIndex(f,m.frozen);break}}const u=Math.floor(l.pos.x),p=Math.floor(l.pos.y),h=Math.floor(l.pos.z),E=e.getBlock(u,p,h),g=!d&&e.inBounds(u,p,h)&&(fe[E]?.solid||l.kind==="freeze"&&E===_.WATER);if(d||g||l.life<=0){if(g&&E===_.TNT_POPPER)this.onHitTntBlock?.(u,p,h);else if(g){if(l.kind==="lego"){const f=l.pos.clone().addScaledVector(l.vel,-a*1.2),m=Math.floor(f.x),v=Math.floor(f.y),S=Math.floor(f.z);e.inBounds(m,v,S)&&e.getBlock(m,v,S)===_.AIR&&(e.setBlock(m,v,S,l.blockId,!0),this.onBlockChanged?.(m,v,S,l.blockId)),this.onSpawnParticles?.(l.pos,[14886425,16240919,22440],12,4.5)}else if(l.kind==="star"){if(this.wandShotCounter++,this.wandShotCounter%3===0&&(E===_.GRASS||E===_.FLOWER_GRASS)&&e.inBounds(u,p+5,h)){for(let f=1;f<=3;f++)e.setBlock(u,p+f,h,_.BIRCH_LOG,!0),this.onBlockChanged?.(u,p+f,h,_.BIRCH_LOG);for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++)e.setBlock(u+f,p+4,h+m,_.CHERRY_BLOSSOM,!0),this.onBlockChanged?.(u+f,p+4,h+m,_.CHERRY_BLOSSOM)}else if(fe[E]?.breakable&&p>1){const f=this.wandShotCounter%2===0?_.GOLD_BLOCK:_.ROSE_QUARTZ;e.setBlock(u,p,h,f,!0),this.onBlockChanged?.(u,p,h,f)}this.onSpawnParticles?.(l.pos,[16737971,16766720,6551023,16777215],18,5.5)}else if(l.kind==="freeze"){for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){const v=e.getBlock(u+m,p,h+f);if(v===_.WATER||v===_.GRASS||v===_.FLOWER_GRASS){const S=v===_.WATER?_.FROZEN_CRYSTAL_ICE:_.SNOW_GRASS;e.setBlock(u+m,p,h+f,S,!0),this.onBlockChanged?.(u+m,p,h+f,S)}}this.onSpawnParticles?.(l.pos,[10217727,16777215,5172697],18,5.5)}}this.group.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),this.projectiles.splice(c,1)}}for(let c=this.beams.length-1;c>=0;c--)this.beams[c].life-=a,this.beams[c].life<=0&&(this.group.remove(this.beams[c].mesh),this.beams.splice(c,1));for(const c of this.slimes){if(c.frozen){c.group.position.copy(c.pos);continue}c.vel.y-=20*a,c.hopTimer-=a;const l=e.getHighestSolidY(c.pos.x,c.pos.z);if(c.pos.y<=l+.02&&(c.pos.y=l,c.vel.y=0,c.vel.x*=.8,c.vel.z*=.8,c.hopTimer<=0)){c.hopTimer=.85+Math.random()*.7;const u=new P(n.x-c.pos.x,0,n.z-c.pos.z);u.lengthSq()>.1&&u.normalize(),c.vel.x=u.x*3.4,c.vel.z=u.z*3.4,c.vel.y=7.6,c.group.rotation.y=Math.atan2(-u.x,-u.z)}c.pos.x=Math.max(6,Math.min(122,c.pos.x+c.vel.x*a)),c.pos.z=Math.max(18,Math.min(118,c.pos.z+c.vel.z*a)),c.pos.y+=c.vel.y*a,c.pos.y<l&&(c.pos.y=l);const d=c.vel.y>1?1.18:c.pos.y<=l+.05?.86:1;if(c.group.scale.set(1/Math.sqrt(d),d,1/Math.sqrt(d)),c.group.position.copy(c.pos),c.pos.distanceTo(n)<1.25){const u=n.clone().sub(c.pos).setY(0).normalize();s.y=Math.max(s.y,9.5),c.vel.x=-u.x*5,c.vel.z=-u.z*5,c.vel.y=5,this.onSlimeBoingPlayer?.()}}if(this.petsActive){const c=performance.now()*.008;this.petMeshes.forEach((l,d)=>{l.visible=!0;const u=1.6+d*1.15,p=(d-1)*.75,h=n.x+Math.sin(o)*u+Math.cos(o)*p,E=n.z+Math.cos(o)*u-Math.sin(o)*p;l.position.x+=(h-l.position.x)*Math.min(1,a*5.5),l.position.z+=(E-l.position.z)*Math.min(1,a*5.5);const g=e.getHighestSolidY(l.position.x,l.position.z);l.position.y=g+Math.abs(Math.sin(c+d*1.5))*.16,l.rotation.y=o})}}}const Nr=[{id:"first-goal",title:"First Goal!",emoji:"⚽",desc:"Score your first goal for Leeds!",check:i=>i.goalsScored>=1},{id:"hat-trick",title:"Hat-Trick Hero!",emoji:"🎩",desc:"Score 3 goals!",check:i=>i.goalsScored>=3},{id:"leeds-9",title:"Leeds #9 Legend!",emoji:"🏆",desc:"Score 10 goals!",check:i=>i.goalsScored>=10},{id:"lava-1",title:"Lava Survivor!",emoji:"🔥",desc:"Win a game of The Floor Is Lava!",check:i=>i.lavaWins>=1},{id:"lava-3",title:"Lava King!",emoji:"🌋",desc:"Win 3 rounds of The Floor Is Lava!",check:i=>i.lavaWins>=3},{id:"lego-15",title:"LEGO Builder!",emoji:"🧱",desc:"Snap 15 LEGO bricks!",check:i=>i.legoPlaced>=15},{id:"lego-set",title:"Master LEGO Set!",emoji:"🚀",desc:"Finish a Guided LEGO Set!",check:i=>i.setsCompleted>=1},{id:"miner-20",title:"Master Miner!",emoji:"⛏️",desc:"Smash 20 blocks!",check:i=>i.blocksBroken>=20},{id:"architect-50",title:"Architect Harvey!",emoji:"🏰",desc:"Build 50 blocks!",check:i=>i.blocksPlaced>=50},{id:"bouncer",title:"Super Slime Bouncer!",emoji:"🟢",desc:"Bounce 8 times on Slime Pads!",check:i=>i.slimeBounces>=8},{id:"sky-flyer",title:"Cloud Explorer!",emoji:"🪽",desc:"Fly high up into the clouds!",check:i=>i.flewHigh},{id:"diamond-pickaxe",title:"Diamond Pickaxe Finder!",emoji:"💎",desc:"Finish the 4-Quest Chain and find the Diamond Pickaxe!",check:i=>i.pickaxeFound},{id:"deep-miner",title:"Deep Cave Explorer!",emoji:"🦴",desc:"Mine 5 Deep Ores or Dinosaur Fossils underground!",check:i=>i.oresMined>=5},{id:"king-harvey",title:"King of HarveyCraft!",emoji:"👑",desc:"Win 6 Trophies to unlock the Golden Football!",check:i=>i.unlockedTrophies.length>=6}],rl="harveycraft_stats_v1",jr="harveycraft_world_v4_";function n0(){const i={goalsScored:0,lavaWins:0,legoPlaced:0,setsCompleted:0,blocksPlaced:0,blocksBroken:0,oresMined:0,slimeBounces:0,flewHigh:!1,questStars:0,pickaxeQuestStage:0,pickaxeFound:!1,pickaxeEquipped:!1,unlockedRewards:[],armourEquipped:!1,unlockedTrophies:[],goldenBallEnabled:!1,soundEnabled:!0,musicEnabled:!0,voiceEnabled:!0,sunsetMode:!1};try{const t=localStorage.getItem(rl);return t?{...i,...JSON.parse(t)}:i}catch{return i}}function be(i){try{localStorage.setItem(rl,JSON.stringify(i))}catch{}}function i0(i){const t=[];for(const e of Nr)!i.unlockedTrophies.includes(e.id)&&e.check(i)&&(i.unlockedTrophies.push(e.id),t.push(e),e.id==="king-harvey"&&(i.goldenBallEnabled=!0));return t.length>0&&be(i),t}function s0(i,t){try{const e=localStorage.getItem(jr+i);return e?JSON.parse(e):{preset:t,deltas:[]}}catch{return{preset:t,deltas:[]}}}function o0(i,t){try{localStorage.setItem(jr+i,JSON.stringify(t))}catch{}}function r0(i){try{localStorage.removeItem(jr+i)}catch{}}const a0=["wss://tracker.webtorrent.dev","wss://tracker.openwebtorrent.com"],Ec="7363686f6669656c6432",c0=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],l0="schofield/siblings/coop/2026/v3";function xc(i){return(i+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)+"00000000000000000000").slice(0,20)}function al(i){return i==="christmas"?"🎄 Secret Xmas World":i==="rosie"||i==="frozen"||i==="rainbow"?"👑 Rosie's Castle":"⚽ Harvey's World"}function cl(i){return i==="daddy"?{emoji:"🧔‍♂️",name:"Daddy"}:i==="rosie"?{emoji:"👑",name:"Rosie"}:{emoji:"⚽",name:"Harvey"}}class h0{constructor(t,e,n){O(this,"connected",!1);O(this,"hadError",!1);O(this,"ws",null);O(this,"peerId");O(this,"announceTimer",null);O(this,"reconnectTimer",null);O(this,"closed",!1);this.url=t,this.onJsonPacket=n,this.peerId=xc(`-SF26-${e[0].toUpperCase()}-`),this.connect()}connect(){if(!(this.closed||typeof WebSocket>"u"))try{const t=new WebSocket(this.url);this.ws=t,t.onopen=()=>{this.connected=!0,this.hadError=!1,this.sendPresenceAnnounce(),this.announceTimer&&clearInterval(this.announceTimer),this.announceTimer=setInterval(()=>this.sendPresenceAnnounce(),12e3)},t.onmessage=n=>{try{const s=JSON.parse(String(n.data)),o=s?.offer?.sdp||s?.answer?.sdp;typeof o=="string"&&o.startsWith("{")&&this.onJsonPacket(o)}catch{}};const e=()=>{this.connected=!1,this.announceTimer&&(clearInterval(this.announceTimer),this.announceTimer=null),!this.closed&&!this.reconnectTimer&&(this.reconnectTimer=setTimeout(()=>{this.reconnectTimer=null,this.connect()},2400))};t.onclose=e,t.onerror=()=>{this.hadError=!0;try{t.close()}catch{}}}catch{this.hadError=!0}}sendPresenceAnnounce(){if(!(!this.ws||this.ws.readyState!==WebSocket.OPEN))try{this.ws.send(JSON.stringify({action:"announce",info_hash:Ec,peer_id:this.peerId,numwant:8,uploaded:0,downloaded:0,left:1e3}))}catch{}}publish(t){if(!(!this.connected||!this.ws||this.ws.readyState!==WebSocket.OPEN))try{const e=[];for(let n=0;n<5;n++)e.push({offer_id:xc(`of${n}`),offer:{type:"offer",sdp:t}});this.ws.send(JSON.stringify({action:"announce",info_hash:Ec,peer_id:this.peerId,numwant:5,uploaded:0,downloaded:0,left:1e3,offers:e}))}catch{}}}function qo(i){const t=[];let e=i;do{let n=e%128;e=Math.floor(e/128),e>0&&(n|=128),t.push(n)}while(e>0);return t}class d0{constructor(t,e,n,s){O(this,"connected",!1);O(this,"ws",null);O(this,"pingTimer",null);O(this,"reconnectTimer",null);O(this,"encoder",new TextEncoder);O(this,"decoder",new TextDecoder);O(this,"topicBytes");this.url=t,this.clientId=e,this.onJsonPacket=s,this.topicBytes=this.encoder.encode(n),this.connect()}connect(){if(!(typeof WebSocket>"u"))try{const t=new WebSocket(this.url,"mqtt");t.binaryType="arraybuffer",this.ws=t,t.onopen=()=>{const e=this.encoder.encode(this.clientId),n=12+e.length,s=qo(n),o=new Uint8Array(1+s.length+n);let r=0;o[r++]=16;for(const a of s)o[r++]=a;o[r++]=0,o[r++]=4,o[r++]=77,o[r++]=81,o[r++]=84,o[r++]=84,o[r++]=4,o[r++]=2,o[r++]=0,o[r++]=30,o[r++]=e.length>>8&255,o[r++]=e.length&255,o.set(e,r),t.send(o)},t.onmessage=e=>{if(!(e.data instanceof ArrayBuffer))return;const n=new Uint8Array(e.data);let s=0;for(;s<n.length;){const r=n[s++]>>4;let a=1,c=0,l=0;do{if(s>=n.length)return;l=n[s++],c+=(l&127)*a,a*=128}while(l&128);const d=s+c;if(d>n.length)return;if(r===2){const u=4+this.topicBytes.length+1,p=qo(u),h=new Uint8Array(1+p.length+u);let E=0;h[E++]=130;for(const g of p)h[E++]=g;h[E++]=0,h[E++]=1,h[E++]=this.topicBytes.length>>8&255,h[E++]=this.topicBytes.length&255,h.set(this.topicBytes,E),E+=this.topicBytes.length,h[E]=0,t.send(h)}else if(r===9)this.connected=!0,this.pingTimer&&clearInterval(this.pingTimer),this.pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send(new Uint8Array([192,0]))}catch{}},15e3);else if(r===3){const u=n[s]<<8|n[s+1],p=s+2+u;p<=d&&this.onJsonPacket(this.decoder.decode(n.subarray(p,d)))}s=d}},t.onclose=()=>{this.connected=!1,this.pingTimer&&clearInterval(this.pingTimer),this.reconnectTimer||(this.reconnectTimer=setTimeout(()=>{this.reconnectTimer=null,this.connect()},3e3))},t.onerror=()=>{try{t.close()}catch{}}}catch{}}publish(t){if(!(!this.connected||!this.ws||this.ws.readyState!==WebSocket.OPEN))try{const e=this.encoder.encode(t),n=2+this.topicBytes.length+e.length,s=qo(n),o=new Uint8Array(1+s.length+n);let r=0;o[r++]=48;for(const a of s)o[r++]=a;o[r++]=this.topicBytes.length>>8&255,o[r++]=this.topicBytes.length&255,o.set(this.topicBytes,r),r+=this.topicBytes.length,o.set(e,r),this.ws.send(o)}catch{}}}class u0{constructor(t){O(this,"group",new St);O(this,"uid",`${Math.random().toString(36).slice(2,9)}`);O(this,"myIdentity");O(this,"port443Relays",[]);O(this,"mqttRelays",[]);O(this,"broadcastChan",null);O(this,"remotes",new Map);O(this,"seenEventKeys",new Set);O(this,"seenEventQueue",[]);O(this,"outSeq",0);O(this,"stateSendAccum",0);O(this,"lastPresenceKey","");O(this,"onRemoteBlock");O(this,"onRemoteTnt");O(this,"onRemoteBall");O(this,"onRemotePower");O(this,"onRemoteWave");O(this,"onPresenceChanged");if(this.myIdentity=t,typeof BroadcastChannel<"u")try{this.broadcastChan=new BroadcastChannel("schofield-family-coop-v3"),this.broadcastChan.onmessage=n=>{n.data&&typeof n.data=="object"&&this.handlePacket(n.data)}}catch{}const e=n=>{try{this.handlePacket(JSON.parse(n))}catch{}};for(const n of a0)this.port443Relays.push(new h0(n,t,e));c0.forEach((n,s)=>{this.mqttRelays.push(new d0(n,`sch_${t}_${this.uid}_${s}`,l0,e))})}getDiagnostics(){const t=this.port443Relays.some(s=>s.connected),e=this.mqttRelays.some(s=>s.connected),n=this.port443Relays.length>0&&this.port443Relays.every(s=>s.hadError&&!s.connected);return{port443Connected:t,anyConnected:t||e,allBlocked:!t&&!e&&n,whitelistUrl:"https://tracker.webtorrent.dev"}}broadcast(t){t.seq=++this.outSeq;try{this.broadcastChan?.postMessage(t)}catch{}const e=JSON.stringify(t);for(const n of this.port443Relays)n.publish(e);for(const n of this.mqttRelays)n.publish(e)}sendBlockEdit(t,e,n,s,o){this.broadcast({type:"block",uid:this.uid,worldId:t,x:e,y:n,z:s,blockId:o})}sendTntExplosion(t,e,n,s,o=2.6){this.broadcast({type:"tnt",uid:this.uid,worldId:t,x:e,y:n,z:s,radius:o})}sendBallSync(t,e,n){this.broadcast({type:"ball",uid:this.uid,worldId:t,x:e.x,y:e.y,z:e.z,vx:n.x,vy:n.y,vz:n.z})}sendPowerEffect(t,e,n,s){this.broadcast({type:"power",uid:this.uid,worldId:t,power:e,ox:n.x,oy:n.y,oz:n.z,tx:s.x,ty:s.y,tz:s.z})}sendWave(t,e){this.broadcast({type:"wave",uid:this.uid,identity:this.myIdentity,worldId:t,x:e.x,y:e.y,z:e.z})}handlePacket(t){if(!(!t||t.uid===this.uid)){if(t.type==="state"){let e=this.remotes.get(t.uid);if(e||(e=this.createRemoteSiblingAvatar(t.uid,t.identity),this.remotes.set(t.uid,e),this.group.add(e.root)),t.seq&&t.seq<e.lastStateSeq)return;t.seq&&(e.lastStateSeq=t.seq),e.worldId=t.worldId,e.targetPos.set(t.x,t.y,t.z),e.root.position.lengthSq()<.01&&e.root.position.copy(e.targetPos),e.targetYaw=t.yaw,e.moving=t.moving,e.ridingUnicorn=t.ridingUnicorn,e.ridingLion=!!t.ridingLion,e.hasLionCompanion=!!t.hasLionCompanion,e.hasBunnyCompanion=!!t.hasBunnyCompanion,e.scale=t.scale||(t.identity==="daddy"?1.12:1),e.lastSeen=performance.now();return}if(t.seq){const e=`${t.uid}:${t.type}:${t.seq}`;if(this.seenEventKeys.has(e))return;if(this.seenEventKeys.add(e),this.seenEventQueue.push(e),this.seenEventQueue.length>220){const n=this.seenEventQueue.shift();n&&this.seenEventKeys.delete(n)}}t.type==="block"?this.onRemoteBlock?.(t.worldId,t.x,t.y,t.z,t.blockId):t.type==="tnt"?this.onRemoteTnt?.(t.worldId,t.x,t.y,t.z,t.radius):t.type==="ball"?this.onRemoteBall?.(t.worldId,new P(t.x,t.y,t.z),new P(t.vx,t.vy,t.vz)):t.type==="power"?this.onRemotePower?.(t.worldId,t.power,new P(t.ox,t.oy,t.oz),new P(t.tx,t.ty,t.tz)):t.type==="wave"&&this.onRemoteWave?.(t.identity,new P(t.x,t.y,t.z))}}getAllOnlineFamily(){const t=new Map;for(const e of this.remotes.values()){const n=e.identity!==this.myIdentity?e.identity:e.uid,s=t.get(n);(!s||e.lastSeen>s.lastSeen)&&t.set(n,e)}return Array.from(t.values()).map(e=>{const n=cl(e.identity);return{uid:e.uid,identity:e.identity,displayName:n.name,emoji:n.emoji,worldId:e.worldId,worldLabel:al(e.worldId),pos:e.targetPos.clone(),yaw:e.targetYaw}})}getPrimarySibling(){const t=this.getAllOnlineFamily();return t.length===0?null:t.find(e=>e.identity!==this.myIdentity)??t[0]}getMemberByIdentity(t){return this.getAllOnlineFamily().find(e=>e.identity===t)??null}update(t,e,n,s,o,r,a,c=1,l=!1,d=!1,u=!1){const p=Math.min(t,.05);this.stateSendAccum+=p,this.stateSendAccum>=.09&&(this.stateSendAccum=0,this.broadcast({type:"state",uid:this.uid,identity:this.myIdentity,worldId:e,x:Number(n.x.toFixed(2)),y:Number(n.y.toFixed(2)),z:Number(n.z.toFixed(2)),yaw:Number(s.toFixed(3)),pitch:Number(o.toFixed(3)),moving:r,ridingUnicorn:a,ridingLion:l,hasLionCompanion:d,hasBunnyCompanion:u,scale:c}));const h=performance.now(),E=new Map;for(const m of this.remotes.values()){if(m.identity===this.myIdentity)continue;const v=E.get(m.identity);(!v||m.lastSeen>v.lastSeen)&&E.set(m.identity,m)}for(const[m,v]of Array.from(this.remotes.entries())){if(h-v.lastSeen>7e3){this.group.remove(v.root),this.remotes.delete(m);continue}const y=(v.identity===this.myIdentity||E.get(v.identity)===v)&&v.worldId===e;if(v.root.visible=y,!y)continue;v.root.position.distanceTo(v.targetPos)>30?v.root.position.copy(v.targetPos):v.root.position.lerp(v.targetPos,Math.min(1,p*14)),v.root.rotation.y=v.targetYaw,v.root.scale.setScalar(v.scale);const D=v.root.position.distanceTo(n),C=Math.min(5.4,Math.max(2.6,2.4+D*.065));v.tagSprite.scale.set(C,C*.25,1);const R=v.beaconBeam.material;if(R.opacity=D<5.5?.1:Math.min(.46,.15+(D-5.5)*.015),v.unicornMount.visible=v.ridingUnicorn,v.lionMount.visible=!v.ridingUnicorn&&v.ridingLion,v.companionLion.visible=!v.ridingLion&&v.hasLionCompanion,v.companionBunny.visible=v.hasBunnyCompanion,v.companionBunny.position.y=v.hasBunnyCompanion?Math.abs(Math.sin(h*.009))*.32:0,v.bodyGroup.position.y=v.ridingUnicorn?.58:v.ridingLion?.62:0,v.ridingUnicorn){const w=Math.sin(h*.012)*.45;v.leftWing.rotation.z=w,v.rightWing.rotation.z=-w}if(v.moving&&!v.ridingUnicorn&&!v.ridingLion){v.walkPhase+=p*10;const w=Math.sin(v.walkPhase)*.7;v.leftLeg.rotation.x=w,v.rightLeg.rotation.x=-w,v.leftArm.rotation.x=-w*.8,v.rightArm.rotation.x=w*.8}else v.leftLeg.rotation.x*=.8,v.rightLeg.rotation.x*=.8,v.leftArm.rotation.x*=.8,v.rightArm.rotation.x*=.8}const g=this.getAllOnlineFamily(),f=g.length===0?`offline:${this.getDiagnostics().anyConnected?"ready":"wait"}`:g.map(m=>`${m.identity}:${m.worldId}`).sort().join("|");f!==this.lastPresenceKey&&(this.lastPresenceKey=f,this.onPresenceChanged?.(g))}createRemoteSiblingAvatar(t,e){const n=new St,s=new St,o=new St,r=e==="rosie",a=e==="daddy",c=new lt({color:16107168}),l=new lt({color:r?13208139:a?3876372:6044704}),d=new lt({color:r?16744121:a?1256540:16185596}),u=new lt({color:r?8378623:a?2242639:1917578}),p=new lt({color:16766720}),h=new U(new z(.46,.46,.46),c);h.position.set(0,1.48,0);const E=new U(new z(.48,.16,.48),l);E.position.set(0,1.66,0);const g=new Yt({color:1917578}),f=new U(new z(.07,.07,.03),g);f.position.set(-.1,1.5,-.23);const m=f.clone();if(m.position.x=.1,s.add(h,E,f,m),r){const Ot=new U(new z(.48,.52,.14),l);Ot.position.set(0,1.4,.2);const Ft=new U(new z(.36,.12,.36),p);Ft.position.set(0,1.76,0);const N=new U(new z(.56,.38,.38),d);N.position.set(0,.56,0),s.add(Ot,Ft,N)}else if(a){const Ot=new U(new z(.47,.17,.47),l);Ot.position.set(0,1.33,-.01);const Ft=new U(new z(.38,.11,.38),p);Ft.position.set(0,1.78,0);const N=new U(new z(.47,.1,.25),p);N.position.set(0,1.1,0),s.add(Ot,Ft,N)}const v=new U(new z(.46,.6,.24),d);v.position.set(0,.96,0),s.add(v);const S=(Ot,Ft)=>{const N=new St,Ee=new U(new z(.2,.28,.2),Ot);Ee.position.y=-.14;const kt=new U(new z(.19,.28,.19),Ft);return kt.position.y=-.42,N.add(Ee,kt),N},y=S(r?u:d,c);y.position.set(-.33,1.24,0);const D=S(r?u:d,c);D.position.set(.33,1.24,0);const C=S(u,p);C.position.set(-.12,.62,0);const R=S(u,p);R.position.set(.12,.62,0),s.add(y,D,C,R);const w=r?16737996:a?5172697:16764160,T=new U(new z(.32,24,.32),new Yt({color:w,transparent:!0,opacity:.32,depthWrite:!1}));T.position.set(0,14.5,0),n.add(T);const M=document.createElement("canvas");M.width=420,M.height=104;const I=M.getContext("2d");I.fillStyle=r?"rgba(196, 36, 130, 0.95)":a?"rgba(15, 92, 110, 0.95)":"rgba(29, 66, 138, 0.95)",I.strokeStyle="#FFD700",I.lineWidth=9,I.beginPath(),I.roundRect(8,8,404,88,22),I.fill(),I.stroke(),I.fillStyle="#FFFFFF",I.font='900 34px "Trebuchet MS", Arial, sans-serif',I.textAlign="center",I.textBaseline="middle";const W=r?"👑 PRINCESS ROSIE":a?"🧔‍♂️ DADDY #1":"⚽ HARVEY #9";I.fillText(W,210,52);const G=new En(M);G.colorSpace=me;const X=new Mi({map:G,transparent:!0,depthTest:!1,depthWrite:!1}),Z=new $i(X);Z.renderOrder=12,Z.scale.set(2.6,.65,1),Z.position.set(0,2.38,0),s.add(Z);const j=new lt({color:16777215}),nt=new U(new z(.6,.54,1.18),j);nt.position.set(0,.7,0);const Y=new U(new z(.36,.32,.46),j);Y.position.set(0,1.28,-.68);const ct=new U(new z(.08,.34,.08),p);ct.position.set(0,1.54,-.78);const dt=new St,yt=new U(new z(.62,.09,.4),j);yt.position.x=-.31,dt.add(yt),dt.position.set(-.28,.94,0);const Nt=new St,Jt=new U(new z(.62,.09,.4),j);Jt.position.x=.31,Nt.add(Jt),Nt.position.set(.28,.94,0),o.add(nt,Y,ct,dt,Nt),o.visible=!1;const J=()=>{const Ot=new St,Ft=new lt({color:14916644}),N=new lt({color:8206856}),Ee=new lt({color:16244904}),kt=new U(new z(.76,.66,1.44),Ft);kt.position.set(0,.76,.05);const Vt=new U(new z(1.04,1.02,.72),N);Vt.position.set(0,1.12,-.64);const Ct=new U(new z(.6,.54,.6),Ft);Ct.position.set(0,1.14,-.96);const se=new U(new z(.4,.22,.3),Ee);se.position.set(0,1.04,-1.32);for(const[It,L]of[[-.24,-.45],[.24,-.45],[-.24,.52],[.24,.52]]){const A=new U(new z(.22,.56,.22),Ft);A.position.set(It,.28,L),Ot.add(A)}return Ot.add(kt,Vt,Ct,se),Ot},ot=J();ot.visible=!1;const _t=J();_t.position.set(-1.55,0,-.35),_t.visible=!1;const st=new St,bt=new lt({color:16754377}),Pt=new U(new z(.46,.4,.66),j);Pt.position.set(0,.34,0);const wt=new U(new z(.42,.36,.4),j);wt.position.set(0,.62,-.32);for(const Ot of[-.12,.12]){const Ft=new U(new z(.12,.4,.08),j);Ft.position.set(Ot,1,-.3);const N=new U(new z(.06,.3,.04),bt);N.position.set(Ot,1,-.34),st.add(Ft,N)}const ie=new U(new z(.16,.09,.12),p);return ie.position.set(0,.86,-.32),st.add(Pt,wt,ie),st.position.set(1.4,0,-.35),st.visible=!1,n.add(o,ot,_t,st,s),{uid:t,identity:e,worldId:"harvey",targetPos:new P,targetYaw:0,moving:!1,ridingUnicorn:!1,ridingLion:!1,hasLionCompanion:!1,hasBunnyCompanion:!1,scale:a?1.12:1,lastSeen:performance.now(),lastStateSeq:0,root:n,unicornMount:o,lionMount:ot,companionLion:_t,companionBunny:st,beaconBeam:T,tagSprite:Z,bodyGroup:s,leftLeg:C,rightLeg:R,leftArm:y,rightArm:D,leftWing:dt,rightWing:Nt,walkPhase:0}}}function f0(i,t,e,n,s){i.innerHTML="";const o=t.getDiagnostics(),r=t.getAllOnlineFamily(),a=document.createElement("div"),c=o.anyConnected?"#165b33":o.allBlocked?"#8a2520":"#2c3e59";a.style.cssText=`background:${c};color:#fff;border:2px solid #ffd700;padding:10px 14px;border-radius:8px;font-weight:900;font-size:14px;`,o.anyConnected?a.textContent=`🟢 FAMILY CO-OP CONNECTED! (${r.length+1} Family Device${r.length===0?"":"s"} Active)`:o.allBlocked?a.textContent=`🔒 Amazon Kids Web Filter blocked multiplayer relay. In Parent Dashboard -> Manage Web Content -> Websites, add: ${o.whitelistUrl}`:a.textContent="⏳ Connecting to Family Co-Op over Wi-Fi...",i.appendChild(a);const l=document.createElement("div");l.className="cards-grid",l.style.marginTop="10px";const d=["daddy","harvey","rosie"];for(const g of d){const f=cl(g),m=document.createElement("div");if(m.className="lego-card",g===t.myIdentity){m.innerHTML=`
        <div class="lego-card-title">${f.emoji} ${f.name} (YOU!)</div>
        <div class="lego-card-desc">🟢 Playing in <strong>${al(e)}</strong></div>
      `,l.appendChild(m);continue}const v=r.find(S=>S.identity===g);if(v){m.innerHTML=`
        <div class="lego-card-title">${f.emoji} ${f.name} &bull; <span style="color:#1b8a3d;">🟢 ONLINE!</span></div>
        <div class="lego-card-desc">Currently in <strong>${v.worldLabel}</strong></div>
      `;const S=document.createElement("button");S.className="mc-btn mc-btn-green",S.textContent=`🌀 WARP RIGHT TO ${f.name.toUpperCase()}! 👋`,S.addEventListener("click",()=>s.onJoinMember(v)),m.appendChild(S)}else m.innerHTML=`
        <div class="lego-card-title">${f.emoji} ${f.name}</div>
        <div class="lego-card-desc">⚪ Offline (open ${f.name}Craft on Wi-Fi to play together!)</div>
      `;l.appendChild(m)}i.appendChild(l);const u=e==="christmas"||r.some(g=>g.worldId==="christmas"),p=n||u,h=document.createElement("div");h.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;";const E=(g,f,m)=>{const v=document.createElement("button");v.className=`mc-btn ${m}`,v.style.flex="1",v.textContent=f,v.addEventListener("click",()=>s.onTravelWorld(g)),h.appendChild(v)};if(E("harvey","⚽ Harvey's World","mc-btn-leeds"),E("rosie","👑 Rosie's Castle","mc-btn-portal"),p)E("christmas","🎄 Secret Christmas World!","mc-btn-green");else{const g=document.createElement("div");g.style.cssText="flex:1 1 100%;background:#1e293b;color:#ffd700;padding:8px 12px;border-radius:6px;font-weight:900;font-size:13px;text-align:center;",g.textContent="🎄 SECRET MYSTERY: Dig deep down into the Underground Caves to discover a hidden Christmas Portal!",h.appendChild(g)}i.appendChild(h)}const vc=["Made for Harvey!","Visit Rosie via the Portal!","LEGO Brick Blaster!","Thor Lightning Smash!","Marching On Together!","HARVEY #9!"];class p0{constructor(){O(this,"renderer");O(this,"scene",new nc);O(this,"camera");O(this,"fpScene",new nc);O(this,"fpCamera",new ze(65,1,.05,10));O(this,"world");O(this,"player");O(this,"football",new Wm);O(this,"mobs",new Vm);O(this,"lavaMode",new Jm);O(this,"legoBuilder",new t0);O(this,"powers",new e0);O(this,"npcs",new qm);O(this,"multiplayer",new u0("harvey"));O(this,"sound",new Sm);O(this,"stats",n0());O(this,"hotbar",[...Mm]);O(this,"selectedSlot",0);O(this,"activePower","blaster");O(this,"activeSlotId","harvey");O(this,"isPlaying",!1);O(this,"pickaxeQuestBarActive",!1);O(this,"currentHit",null);O(this,"fps",60);O(this,"iconUrls");O(this,"highlightBox");O(this,"skyDay",new Kt(7322367));O(this,"skyRosie",new Kt(8966911));O(this,"skySunset",new Kt(1780050));O(this,"ambientLight");O(this,"dirLight");O(this,"input",{moveX:0,moveZ:0,jump:!1,descend:!1});O(this,"keyState",new Set);O(this,"activeDpadDirs",new Map);O(this,"bannerTimeout",null);O(this,"autoSaveAccum",0);O(this,"fluidAccum",0);O(this,"panoramaAngle",0);O(this,"frameCounter",0);O(this,"fpsTimer",0);const t=document.getElementById("voxel-canvas");this.renderer=new gm({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.autoClear=!1,this.renderer.outputColorSpace=me,this.camera=new ze(72,window.innerWidth/window.innerHeight,.1,190),this.fpCamera.aspect=window.innerWidth/window.innerHeight,this.fpCamera.updateProjectionMatrix(),this.scene.background=this.skyDay.clone(),this.scene.fog=new Kn(9160959,58,128),this.ambientLight=new uc(16777215,.88),this.dirLight=new dc(16774622,.85),this.dirLight.position.set(45,80,35),this.scene.add(this.ambientLight,this.dirLight),this.fpScene.add(new uc(16777215,.9));const e=new dc(16774880,.75);e.position.set(2,4,3),this.fpScene.add(e);const n=Am();this.iconUrls=n.iconDataUrls,this.world=new Cm(n.texture),this.player=new Xm(n.texture),this.fpScene.add(this.player.fpGroup),this.scene.add(this.world.group,this.player.avatarGroup,this.football.group,this.mobs.group,this.lavaMode.group,this.legoBuilder.group,this.powers.group,this.npcs.group,this.npcs.companionGroup,this.multiplayer.group);const s=new el(new z(1.015,1.015,1.015));this.highlightBox=new tl(s,new Xr({color:1118481})),this.highlightBox.visible=!1,this.scene.add(this.highlightBox),this.applySavedAudioAndTheme(),this.loadSlot("harvey"),this.wireCallbacks(),this.setupUI(),this.setupControls(),window.addEventListener("resize",()=>this.onResize())}applySavedAudioAndTheme(){this.sound.soundEnabled=this.stats.soundEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,this.football.setGoldenMode(this.stats.goldenBallEnabled),this.player.armourEquipped=!!this.stats.armourEquipped,this.player.pickaxeEquipped=!!(this.stats.pickaxeFound&&this.stats.pickaxeEquipped),this.npcs.petDinoActive=(this.stats.unlockedRewards||[]).includes("pet_dino"),this.npcs.pickaxeQuestStage=this.stats.pickaxeQuestStage||0,this.npcs.pickaxeFound=!!this.stats.pickaxeFound,this.pickaxeQuestBarActive=(this.stats.pickaxeQuestStage||0)>0&&!this.stats.pickaxeFound,this.applySkyTheme()}getForge(){return this.stats.forge?typeof this.stats.forge.ironBar!="number"&&Object.assign(this.stats.forge,mc(this.stats.forge)):this.stats.forge=mc(),this.stats.forge}applySkyTheme(){this.activeSlotId==="christmas"?(this.scene.background=new Kt(2308974),this.scene.fog=new Kn(3824540,55,130),this.ambientLight.intensity=.92):this.stats.sunsetMode?(this.scene.background=this.skySunset.clone(),this.scene.fog=new Kn(1780050,52,122),this.ambientLight.intensity=.7):this.activeSlotId==="rosie"?(this.scene.background=this.skyRosie.clone(),this.scene.fog=new Kn(10936831,58,128),this.ambientLight.intensity=.94):(this.scene.background=this.skyDay.clone(),this.scene.fog=new Kn(9160959,58,128),this.ambientLight.intensity=.92)}loadSlot(t,e){this.activeSlotId=t,this.lavaMode.stopRound(),this.powers.stopSlimeWave(),document.getElementById("lava-hud")?.classList.add("hidden"),document.getElementById("slime-hud")?.classList.add("hidden"),this.legoBuilder.cancel(),Pm(this.world,t);const n=s0(t,t);n.deltas.length>0&&this.world.applyDeltas(n.deltas),t==="harvey"&&(this.stats.pickaxeQuestStage||0)>=4&&pc(this.world,!1),this.world.rebuildDirtyChunks(64),this.powers.syncPortalSignForWorld(t),this.applySkyTheme(),this.renderWarpBar(),this.syncPickaxeQuestBar(),this.syncPickaxeActionButton();const s=document.getElementById("btn-portal-switch");if(s&&(s.textContent=t==="rosie"||t==="christmas"?"🌀 Harvey's World":"🌀 Rosie's Castle"),this.mobs.keeperEnabled=t==="harvey"||t==="stadium",this.npcs.setWorldVisibility(t==="harvey"),e){const r=!this.player.collides(this.world,e.x,e.y+.12,e.z)?e.y+.12:Math.max(e.y,this.world.getHighestSolidY(e.x,e.z)+.15);this.player.position.set(e.x,r,e.z),this.player.yaw=e.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0)}else if(n.player)this.player.position.set(n.player.x,n.player.y,n.player.z),this.player.yaw=n.player.yaw,this.player.pitch=n.player.pitch;else{const o=t==="christmas"?Ho:t==="rosie"?Wo:zo;this.warpTo(o[0].id,!1)}t==="rosie"||t==="christmas"?this.football.summonInFrontOfPlayer(this.player.position,this.player.yaw,this.world):this.football.resetToCentreSpot(),this.syncCoopPillLabel()}computeFaceToFaceSpot(t){const e=[[-Math.sin(t.yaw)*2.6,-Math.cos(t.yaw)*2.6],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]];for(const[n,s]of e){const o=Math.max(3,Math.min(124,t.pos.x+n)),r=Math.max(3,Math.min(124,t.pos.z+s));if(!this.player.collides(this.world,o,t.pos.y+.15,r))return{x:o,y:t.pos.y,z:r,yaw:Math.atan2(o-t.pos.x,r-t.pos.z)}}return{x:t.pos.x+2,y:t.pos.y,z:t.pos.z+2,yaw:Math.atan2(2,2)}}syncCoopPillLabel(t=!1){const e=document.getElementById("btn-coop-pill"),n=document.getElementById("coop-label");if(!e||!n)return;const s=this.multiplayer.getAllOnlineFamily();if(s.length===0){e.classList.remove("online"),n.textContent=this.multiplayer.getDiagnostics().anyConnected?"Family Co-Op":"Co-Op Connecting";return}if(e.classList.add("online"),s.length>=2)n.textContent=`Family (${s.length+1} Online!) 👋`;else{const o=s[0];n.textContent=o.worldId===this.activeSlotId?`With ${o.displayName}! 👋`:`Join ${o.displayName}! 🌀`}if(t&&this.isPlaying){const o=s.map(r=>r.displayName.toUpperCase()).join(" & ");this.sound.playFanfare(),this.showBanner(`👫 ${o} ONLINE! TAP FAMILY CO-OP TOP-LEFT!`,2800)}}warpFaceToFaceWithMember(t){t.worldId!==this.activeSlotId&&(t.worldId==="christmas"&&(this.stats.discoveredXmas=!0),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot(t.worldId));const e=this.computeFaceToFaceSpot(t),s=!this.player.collides(this.world,e.x,e.y+.12,e.z)?e.y+.12:Math.max(e.y,this.world.getHighestSolidY(e.x,e.z)+.15);this.player.position.set(e.x,s,e.z),this.player.yaw=e.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0),this.syncCoopPillLabel(),this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.mobs.spawnGoalFireworks(this.player.position),this.showBanner(`👫 RIGHT IN FRONT OF ${t.displayName.toUpperCase()}! 👋`,2400)}openFamilyCoopModal(){const t=document.getElementById("coop-modal-body");t&&(f0(t,this.multiplayer,this.activeSlotId,!!this.stats.discoveredXmas,{onJoinMember:e=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.warpFaceToFaceWithMember(e)},onTravelWorld:e=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.travelThroughPortal(e)}}),document.getElementById("modal-coop")?.classList.remove("hidden"))}travelThroughPortal(t){this.activeSlotId==="christmas"?this.player.position.set(64.5,9.2,61.5):this.player.position.y<0?this.player.position.set(80.5,-14.8,81.8):this.activeSlotId==="rosie"?this.player.position.set(Yi.arrivalX,Yi.arrivalY,Yi.arrivalZ):this.player.position.set(Ki.arrivalX,Ki.arrivalY,Ki.arrivalZ),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),t==="christmas"&&(this.stats.discoveredXmas=!0,be(this.stats));const e=this.multiplayer.getAllOnlineFamily().find(s=>s.worldId===t),n=t==="christmas"?Xs:t==="rosie"?Ki:Yi;if(this.loadSlot(t,{x:n.arrivalX,y:n.arrivalY,z:n.arrivalZ,yaw:n.arrivalYaw}),e){const s=this.computeFaceToFaceSpot(e),o=!this.player.collides(this.world,s.x,s.y+.12,s.z);this.player.position.set(s.x,o?s.y+.12:this.world.getHighestSolidY(s.x,s.z)+.15,s.z),this.player.yaw=s.yaw,this.player.pitch=-.04,this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(`Whoosh! Look right ahead, there is ${e.displayName}!`),this.showBanner(`👫 TELEPORTED RIGHT IN FRONT OF ${e.displayName.toUpperCase()}! 👋`,2800);return}this.mobs.spawnGoalFireworks(this.player.position),t==="christmas"?(this.sound.playGoalCelebration(),this.sound.speak("Ho ho ho! Amazing discovery! Welcome to the Secret North Pole Christmas World!"),this.showBanner("🎄✨ SECRET NORTH POLE CHRISTMAS WORLD DISCOVERED! 🎁",3600)):t==="rosie"?(this.sound.speak("Whoosh! Welcome to Princess Rosie's Castle, Harvey!"),this.showBanner("👑 WELCOME TO ROSIE'S KINGDOM!",2600)):(this.sound.speak("Whoosh! Back to Harvey's Elland Road World!"),this.showBanner("⚽ WELCOME TO HARVEY'S WORLD!",2600))}renderWarpBar(){const t=document.getElementById("warp-bar");if(!t)return;t.innerHTML="";const e=this.activeSlotId==="christmas"?Ho:this.activeSlotId==="rosie"?Wo:zo;for(const n of e){const s=document.createElement("button");s.className="mc-chip",s.textContent=`${n.emoji} ${n.label}`,s.addEventListener("click",()=>this.warpTo(n.id,!0)),t.appendChild(s)}if(this.stats.discoveredXmas&&this.activeSlotId!=="christmas"){const n=document.createElement("button");n.className="mc-chip",n.textContent="🎄 Xmas",n.addEventListener("click",()=>this.travelThroughPortal("christmas")),t.appendChild(n)}}saveCurrentWorld(){o0(this.activeSlotId,{preset:this.activeSlotId,deltas:this.world.serializeDeltas(),player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch}}),be(this.stats)}warpTo(t,e=!0){const n=this.activeSlotId==="christmas"?Ho:this.activeSlotId==="rosie"?Wo:zo,s=n.find(r=>r.id===t)??n[0],o=Math.max(s.y,this.world.getHighestSolidY(s.x,s.z)+.15);this.player.position.set(s.x,o,s.z),this.player.velocity.set(0,0,0),this.player.yaw=s.yaw,this.player.pitch=s.pitch,t==="stadium"&&this.football.resetToCentreSpot(),e&&this.showBanner(`${s.emoji} ${s.label.toUpperCase()}!`,1600)}wireCallbacks(){this.player.onFootstep=t=>{const e=fe[t]??fe[_.GRASS];this.sound.playBlockSound(e.sound,"step")},this.player.onSlimeBounce=()=>{this.sound.playBoing(.28),this.stats.slimeBounces++,this.checkTrophies()},this.football.onBallKick=t=>{this.sound.playKick(t),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)},this.football.onGoalScored=(t,e)=>{this.stats.goalsScored++,this.updateTopCounters(),this.mobs.spawnGoalFireworks(e),this.sound.playGoalCelebration(),this.sound.speak("Goal for Harvey! Marching on together!"),this.showBanner(`⚽ GOALLLLL! HARVEY #9! (${this.stats.goalsScored})`,3e3),this.checkTrophies(),this.saveCurrentWorld(),window.setTimeout(()=>{this.football.resetToCentreSpot()},1900)},this.npcs.onSpawnParticles=(t,e,n,s)=>{this.mobs.spawnParticles(t,e,n,s)},this.npcs.onBlockChanged=(t,e,n,s)=>{this.multiplayer.sendBlockEdit(this.activeSlotId,t,e,n,s)},this.npcs.onVillainTaunt=t=>{this.showBanner(t,2200)},this.npcs.onVillainBumpedPlayer=(t,e,n)=>{t?(this.sound.playShieldClang(),this.mobs.spawnParticles(n,[5172697,16766720,16777215],22,6.5),this.showBanner(`🛡️ DIAMOND SHIELD BLOCKED ${e.toUpperCase()}!`,1800)):(this.sound.playBoing(.28),this.showBanner(`😈 ${e.toUpperCase()} BUMPED YOU! BLAST HIM!`,1800))},this.npcs.onVillainDefeated=(t,e)=>{this.stats.questStars=(this.stats.questStars||0)+1,be(this.stats),this.sound.playFanfare(),this.mobs.spawnGoalFireworks(e),this.showBanner(`⭐ BLASTED ${t.toUpperCase()}! +1 GOLD STAR!`,2200)},this.npcs.onPickaxeDiscoveredInShrine=t=>{this.claimDiamondPickaxeFromShrine(t)},this.powers.onSpawnParticles=(t,e,n,s)=>{this.mobs.spawnParticles(t,e,n,s)},this.powers.onBlockChanged=(t,e,n,s)=>{this.multiplayer.sendBlockEdit(this.activeSlotId,t,e,n,s)},this.powers.onEnterPortal=t=>{this.travelThroughPortal(t)},this.powers.onHitTntBlock=(t,e,n)=>{this.triggerTntFuse(t,e,n,250)},this.powers.onSlimeBoingPlayer=()=>{this.sound.playBoing(.2)},this.powers.onSlimePopped=(t,e,n,s)=>{s?this.sound.playBlockSound("crystal","break"):this.sound.playBoing(.32);const o=document.getElementById("slime-hud-text");o&&(o.textContent=`👾 BLAST THE SLIMES: ${t} LEFT!`)},this.powers.onSlimeWaveCleared=t=>{this.sound.playFanfare(),this.sound.speak("Awesome shooting Harvey! You blasted all the cheeky slimes!"),this.mobs.spawnGoalFireworks(t),document.getElementById("slime-hud")?.classList.add("hidden"),this.showBanner("🏆 SLIME BUSTER CHAMPION!",3e3)},this.multiplayer.onRemoteBlock=(t,e,n,s,o)=>{t===this.activeSlotId&&this.world.setBlock(e,n,s,o,!0)},this.multiplayer.onRemoteTnt=(t,e,n,s,o)=>{t===this.activeSlotId&&(this.world.detonateTNT(e,n,s,o),this.sound.playThunderSmash(),this.mobs.spawnGoalFireworks(new P(e+.5,n+.5,s+.5)))},this.multiplayer.onRemoteBall=(t,e,n)=>{t===this.activeSlotId&&(this.football.position.copy(e),this.football.velocity.copy(n))},this.multiplayer.onRemotePower=(t,e,n,s)=>{t===this.activeSlotId&&this.powers.spawnRemoteEffect(e,n,s)},this.multiplayer.onRemoteWave=(t,e)=>{this.sound.playFanfare(),this.mobs.spawnGoalFireworks(e);const n=t==="rosie"?"PRINCESS ROSIE":t==="daddy"?"DADDY #1":"HARVEY #9";this.showBanner(`👋 ${n} SAYS HI!`,2200)},this.multiplayer.onPresenceChanged=t=>{this.syncCoopPillLabel(t.length>0)},this.lavaMode.onCountdownTick=t=>{this.sound.playCountdownBeep(t===1),t===5&&this.sound.speak("Five, four, three, two, one! Harvey, the floor is lava!"),this.showBanner(`🔥 LAVA IN ${t}... CLIMB OR GRAPPLE!`,950)},this.lavaMode.onLavaStart=()=>{this.sound.playCountdownBeep(!0),this.showBanner("🌋 THE FLOOR IS LAVA! GO HIGH!",2e3),document.getElementById("lava-hud")?.classList.remove("hidden")},this.lavaMode.onHotToesBounce=()=>{this.sound.playBoing(.32),this.mobs.spawnParticles(this.player.position,[16737792,16768256,16777215],22,6.5),this.showBanner("🔥 WHOOSH! HOT TOES BOUNCE!",1400)},this.lavaMode.onVictory=()=>{this.stats.lavaWins++,this.sound.playFanfare(),this.sound.speak("Amazing! Harvey survived the lava!"),this.mobs.spawnGoalFireworks(this.player.position),this.showBanner("🏆 HARVEY BEAT THE LAVA!",3e3),document.getElementById("lava-hud")?.classList.add("hidden"),this.checkTrophies(),this.saveCurrentWorld()},this.legoBuilder.onStepPlaced=(t,e,n,s)=>{this.sound.playBlockSound("lego","place"),this.mobs.spawnParticles(s,[5177233,16771584,16777215],10,3.5),this.stats.blocksPlaced++,fe[n]?.isLego&&this.stats.legoPlaced++,this.updateLegoGuideBar(t,e),this.checkTrophies()},this.legoBuilder.onBlueprintCompleted=(t,e)=>{this.stats.setsCompleted++,this.sound.playFanfare(),this.sound.speak(`Awesome! Harvey built the ${t.name}!`),this.mobs.spawnGoalFireworks(e),document.getElementById("lego-guide-bar")?.classList.add("hidden"),this.showBanner(`${t.emoji} ${t.name.toUpperCase()} COMPLETE!`,3e3),this.checkTrophies(),this.saveCurrentWorld()}}fireEquippedPower(){this.player.triggerSwing();const t=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight,this.player.position.z),e=new P;if(this.camera.getWorldDirection(e),this.player.activeMount==="trex"||this.player.activeMount==="lion"){this.player.triggerDinoRoarAnim(),this.player.activeMount==="lion"?this.sound.playLionRoar():this.sound.playDinoRoar(),this.npcs.hitVillainsNear(this.player.position,8.5);for(let o=this.powers.slimes.length-1;o>=0;o--)if(this.powers.slimes[o].pos.distanceTo(this.player.position)<7.5){this.powers.usePower("lightning",t,this.powers.slimes[o].pos.clone().sub(t).normalize(),this.player.position,this.player.velocity,this.world);break}}else this.player.activeMount==="car"&&this.sound.playCarHorn();const n=this.powers.usePower(this.activePower,t,e,this.player.position,this.player.velocity,this.world),s=this.currentHit?new P(this.currentHit.x+.5,this.currentHit.y+1,this.currentHit.z+.5):t.clone().addScaledVector(e,7);(this.activePower==="lightning"||this.activePower==="blaster")&&this.npcs.hitVillainsNear(s,this.activePower==="lightning"?6.5:3.6),this.player.speedMultiplier=this.powers.jetpackActive?1.85:1,this.activePower==="lightning"?this.sound.playThunderSmash():this.activePower==="blaster"?this.sound.playLaserBlaster():this.sound.playBoing(.25),this.multiplayer.sendPowerEffect(this.activeSlotId,this.activePower,t,s),this.renderPowerBelt(),this.showBanner(n,1300)}renderPowerBelt(){const t=document.getElementById("power-belt");if(t){t.innerHTML="";for(const e of Vo){const n=document.createElement("button"),s=e.id==="jetpack"&&this.powers.jetpackActive;n.className=`power-chip${this.activePower===e.id?" active":""}`,(this.activePower===e.id||s)&&(n.style.background=e.color),n.innerHTML=`<span>${e.emoji}</span><span>${e.label}${s?" ON":""}</span>`,n.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this.activePower=e.id,this.syncPowerActionButton(),this.fireEquippedPower()}),t.appendChild(n)}this.syncPowerActionButton()}}syncPowerActionButton(){const t=Vo.find(s=>s.id===this.activePower)??Vo[0],e=document.getElementById("power-fire-icon"),n=document.getElementById("power-fire-lbl");e&&(e.textContent=t.emoji),n&&(n.textContent=t.id==="blaster"?"BLAST!":t.id==="lightning"?"THOR!":t.id==="jetpack"?"BOOST!":"ZIP!")}checkTrophies(){const t=i0(this.stats);if(this.updateTopCounters(),t.length>0){const e=t[0];this.sound.playFanfare(),this.football.setGoldenMode(this.stats.goldenBallEnabled),window.setTimeout(()=>{this.showBanner(`🏆 TROPHY UNLOCKED: ${e.emoji} ${e.title}`,2800)},900)}}placeBlockAction(){if(this.player.triggerSwing(),this.legoBuilder.activeBlueprint){const o=this.legoBuilder.getCurrentTarget();if(o&&this.player.position.distanceTo(new P(o.x+.5,o.y+.5,o.z+.5))<7.5&&(!this.currentHit||this.currentHit.placeX===o.x&&this.currentHit.placeY===o.y&&this.currentHit.placeZ===o.z)){const a=this.legoBuilder.snapNextStep(this.world);return this.multiplayer.sendBlockEdit(this.activeSlotId,o.x,o.y,o.z,o.block),a&&this.equipBlockInHotbar(a),!0}}if(!this.currentHit)return!1;const{placeX:t,placeY:e,placeZ:n}=this.currentHit;if(!this.world.inBounds(t,e,n))return!1;const s=this.hotbar[this.selectedSlot];if(this.player.overlapsBlock(t,e,n))if(e<=Math.floor(this.player.position.y+.35))this.player.position.y=e+1.02,this.player.velocity.y=Math.max(0,this.player.velocity.y);else return!1;if(this.world.setBlock(t,e,n,s,!0)){this.multiplayer.sendBlockEdit(this.activeSlotId,t,e,n,s);const o=fe[s];this.sound.playBlockSound(o.sound,"place"),this.stats.blocksPlaced++,o.isLego&&this.stats.legoPlaced++,s===_.TNT_POPPER&&(this.showBanner("🧨 TNT FUSE LIT! STAND BACK! 💥",1150),this.sound.playCountdownBeep(!0),this.triggerTntFuse(t,e,n,1150));const r=this.legoBuilder.checkManualPlacement(t,e,n);return r&&this.equipBlockInHotbar(r),this.checkTrophies(),!0}return!1}triggerTntFuse(t,e,n,s=1150){window.setTimeout(()=>{if(this.world.getBlock(t,e,n)!==_.TNT_POPPER&&s>300)return;const o=this.getForge();let r=0;this.world.detonateTNT(t,e,n,2.6,l=>{this.stats.blocksBroken++;const d=gc(o,l,this.stats.blocksBroken);d&&(r++,d.stars>0&&(this.stats.oresMined=(this.stats.oresMined||0)+1,this.stats.questStars=(this.stats.questStars||0)+d.stars))},(l,d,u)=>{this.triggerTntFuse(l,d,u,220)}),this.multiplayer.sendTntExplosion(this.activeSlotId,t,e,n,2.6);const a=new P(t+.5,e+.5,n+.5);if(this.sound.playThunderSmash(),this.mobs.spawnGoalFireworks(a),this.mobs.spawnParticles(a,[16733440,16764928,5592405,16777215],42,9.5),this.npcs.hitVillainsNear(a,5.5),this.player.position.distanceTo(a)<5&&!this.player.isFlying){const l=this.player.position.clone().sub(a).setY(.4).normalize();this.player.velocity.x+=l.x*9,this.player.velocity.z+=l.z*9,this.player.velocity.y=Math.max(this.player.velocity.y,10.5)}this.updateTopCounters(),be(this.stats),r>0?this.showBanner(`💥 KABOOM! BLASTED +${r} ORES INTO FORGE!`,2400):this.showBanner("💥 KABOOM! CRATER BLASTED!",1600),this.checkTrophies()},s)}claimDiamondPickaxeFromShrine(t){this.stats.pickaxeFound||(this.stats.pickaxeFound=!0,this.stats.pickaxeEquipped=!0,this.stats.pickaxeQuestStage=Math.max(4,this.stats.pickaxeQuestStage||0),this.stats.questStars=(this.stats.questStars||0)+5,this.stats.unlockedRewards||(this.stats.unlockedRewards=[]),this.stats.unlockedRewards.includes("pickaxe")||this.stats.unlockedRewards.push("pickaxe"),this.npcs.pickaxeFound=!0,this.player.pickaxeEquipped=!0,this.player.triggerSwing(),this.pickaxeQuestBarActive=!1,this.syncPickaxeQuestBar(),this.syncPickaxeActionButton(),this.updateTopCounters(),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(t),this.mobs.spawnParticles(t,[5172697,16766720,16777215],46,9.2),this.sound.speak("Woohoo! Harvey found the Legendary Diamond Pickaxe! Smash through the dark Deep Slate floor right here to enter the Giant Diamond and Dinosaur Caves!"),this.showBanner("💎 FOUND LEGENDARY DIAMOND PICKAXE! DIG DEEP! ⛏️",4e3),this.checkTrophies(),this.saveCurrentWorld())}syncPickaxeActionButton(){const t=document.getElementById("btn-break"),e=document.getElementById("break-btn-icon"),n=document.getElementById("break-btn-lbl"),s=!!(this.stats.pickaxeFound&&this.player.pickaxeEquipped);t?.classList.toggle("diamond-pickaxe",s),e&&(e.textContent=s?"💎":"⛏️"),n&&(n.textContent=s?"MINE":"SMASH")}syncPickaxeQuestBar(){const t=document.getElementById("pickaxe-quest-bar"),e=document.getElementById("pickaxe-quest-label"),n=document.getElementById("btn-pickaxe-guide");if(!t||!e)return;if(!(this.isPlaying&&this.activeSlotId==="harvey"&&!this.stats.pickaxeFound&&(this.pickaxeQuestBarActive||(this.stats.pickaxeQuestStage||0)>0)&&this.lavaMode.phase==="idle"&&!this.legoBuilder.activeBlueprint)){t.classList.add("hidden");return}const o=this.stats.pickaxeQuestStage||0;if(o<4){const r=Vn[o];e.textContent=`💎 PICKAXE QUEST ${o+1}/4: Talk to ${r.npcEmoji} ${r.npcName}!`,n&&(n.textContent="🧭 GO!")}else e.textContent="💎 MINE VAULT OPEN! Walk down into Miner Mack’s Mine to find it!",n&&(n.textContent="🧭 MINE!");t.classList.remove("hidden")}guideToCurrentPickaxeQuestStep(){this.activeSlotId!=="harvey"&&this.loadSlot("harvey");const t=this.stats.pickaxeQuestStage||0;if(t<4){const e=Vn[t],n=Dr.find(s=>s.id===e.npcId);n&&(this.player.position.set(n.homeX,9.2,n.homeZ+2.6),this.player.yaw=0,this.player.pitch=-.05,this.player.velocity.set(0,0,0)),this.openNpcQuestModal(e.npcId)}else this.player.position.set(qs.x,8.5,77.2),this.player.yaw=Math.PI,this.player.pitch=-.14,this.player.velocity.set(0,0,0),this.sound.speak("Look ahead Harvey! Walk straight through the open Mine doorway and down the stairs to find your Diamond Pickaxe!"),this.showBanner("💎 WALK DOWN THE MINE STAIRS TO FIND THE PICKAXE!",3200)}breakBlockAction(){if(this.player.triggerSwing(),!this.currentHit)return!1;const{x:t,y:e,z:n,blockId:s}=this.currentHit,o=fe[s];if(!o||!o.breakable)return!1;if(o.requiresDiamondPickaxe){if(!this.stats.pickaxeFound){this.sound.playShieldClang(),this.mobs.spawnParticles(new P(t+.5,e+.5,n+.5),[16755200,14212841,16777215],15,4.8),this.pickaxeQuestBarActive=!0,this.syncPickaxeQuestBar();const r=this.stats.pickaxeQuestStage||0;if(r<4){const a=Vn[r];this.sound.speak(`Clink! Too tough! Talk to ${a.npcName} for Quest ${r+1} of 4 to find the Diamond Pickaxe!`),this.showBanner(`⛏️ TOO HARD! QUEST ${r+1}/4: TALK TO ${a.npcName.toUpperCase()}!`,2800)}else this.sound.speak("The Mine Vault is open! Walk down into Miner Mack's Mine to grab the Diamond Pickaxe!"),this.showBanner("💎 VAULT OPEN! WALK INTO THE MINE TO GRAB YOUR PICKAXE!",2800);return!1}this.player.pickaxeEquipped||(this.player.pickaxeEquipped=!0,this.stats.pickaxeEquipped=!0,this.syncPickaxeActionButton())}if(this.world.setBlock(t,e,n,_.AIR,!0)){this.multiplayer.sendBlockEdit(this.activeSlotId,t,e,n,_.AIR),this.sound.playBlockSound(o.sound,"break");const r=o.requiresDiamondPickaxe?[5172697,16766720,16777215]:[o.studColor??(o.category==="football"?1917578:7951674),16777215,5875772];this.mobs.spawnParticles(new P(t+.5,e+.5,n+.5),r,o.requiresDiamondPickaxe?22:14,o.requiresDiamondPickaxe?6:4.5),this.stats.blocksBroken++;const a=gc(this.getForge(),s,this.stats.blocksBroken);return a&&(a.stars>0&&(this.stats.oresMined=(this.stats.oresMined||0)+1,this.stats.questStars=(this.stats.questStars||0)+a.stars,this.sound.playFanfare()),this.updateTopCounters(),this.showBanner(a.banner,2200),be(this.stats)),this.checkTrophies(),!0}return!1}kickOrSummonFootball(){this.player.triggerSwing();const t=this.player.position.distanceTo(this.football.position),e=new P(0,0,-1).applyEuler(this.camera.rotation);t<=4.3?(this.football.superKick(e,19.5),this.football.goldenMode&&this.mobs.spawnParticles(this.football.position,[16764160,1917578,16777215],14,4)):(this.football.summonInFrontOfPlayer(this.player.position,this.player.yaw,this.world),this.sound.playBoing(.18),this.showBanner("⚽ BALL AT YOUR FEET! TAP KICK!",1400)),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)}toggleLionRide(){this.player.activeMount==="lion"?(this.player.activeMount="none",this.npcs.lionCompanionActive=!0,this.sound.playBoing(.24),this.showBanner("🦁 KING LEO IS TROTTING BESIDE YOU!",1800)):(this.npcs.lionCompanionActive=!0,this.player.activeMount="lion",this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playLionRoar(),this.mobs.spawnParticles(this.player.position.clone().add(new P(0,1,0)),[16766720,14916644,1917578],30,7),this.sound.speak("Roar! Riding King Leo your mighty lion!"),this.showBanner("🦁 RIDING KING LEO! TAP JUMP FOR LION POUNCE!",2600)),document.getElementById("btn-lion")?.classList.toggle("active",this.player.activeMount==="lion")}toggleFloorIsLava(){this.lavaMode.phase==="idle"?this.lavaMode.startRound(this.player.position):(this.lavaMode.stopRound(),document.getElementById("lava-hud")?.classList.add("hidden"),this.showBanner("Lava Drained! Safe to build!",1500))}toggleSlimeWave(){if(this.powers.slimeWaveActive)this.powers.stopSlimeWave(),document.getElementById("slime-hud")?.classList.add("hidden");else{this.powers.startSlimeWave(this.player.position,this.world),document.getElementById("slime-hud")?.classList.remove("hidden");const t=document.getElementById("slime-hud-text");t&&(t.textContent="👾 BLAST THE SLIMES: 8 LEFT!"),this.sound.playBoing(.3),this.sound.speak("Cheeky slime attack! Blast them with your LEGO blaster or Thor hammer!"),this.showBanner("👾 8 CHEEKY SLIMES! TAP BLAST! 🔫",2400)}}equipBlockInHotbar(t){const e=this.hotbar.indexOf(t);e!==-1?this.selectHotbarSlot(e):(this.hotbar[this.selectedSlot]=t,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot))}selectHotbarSlot(t){this.selectedSlot=Math.max(0,Math.min(8,t));const e=this.hotbar[this.selectedSlot];this.player.setSelectedBlock(e);const n=document.getElementById("block-toast");n&&(n.textContent=fe[e]?.name??"Block"),document.querySelectorAll(".hotbar-slot").forEach((s,o)=>{s.classList.toggle("selected",o===this.selectedSlot)})}setupUI(){const t=document.getElementById("splash-text");let e=0;window.setInterval(()=>{!this.isPlaying&&t&&(e=(e+1)%vc.length,t.textContent=vc[e])},3200);const n=()=>{try{const o=document.documentElement;document.fullscreenElement||(o.requestFullscreen?o.requestFullscreen().catch(()=>{}):o.webkitRequestFullscreen&&o.webkitRequestFullscreen()),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}},s=o=>{n(),this.sound.unlock(),this.isPlaying=!0,document.getElementById("title-screen")?.classList.add("hidden"),document.getElementById("hud")?.classList.remove("hidden"),document.getElementById("crosshair")?.classList.remove("hidden"),o==="rosie"?this.travelThroughPortal("rosie"):o==="stadium"?(this.loadSlot("harvey"),this.warpTo("stadium",!1),this.sound.speak("Welcome to Elland Road, Harvey number nine!"),this.showBanner("⚽ KICK OFF AT ELLAND ROAD!",2400)):o==="lava"?(this.loadSlot("harvey"),this.warpTo("lava",!1),this.lavaMode.startRound(this.player.position)):(this.sound.speak("Welcome to HarveyCraft!"),this.showBanner("👑 WELCOME TO HARVEYCRAFT!",2200)),this.syncPickaxeQuestBar(),this.syncPickaxeActionButton()};document.getElementById("btn-play-main")?.addEventListener("click",()=>s("main")),document.getElementById("btn-play-stadium")?.addEventListener("click",()=>s("stadium")),document.getElementById("btn-play-lava")?.addEventListener("click",()=>s("lava")),document.getElementById("btn-play-rosie")?.addEventListener("click",()=>s("rosie")),document.getElementById("btn-portal-switch")?.addEventListener("click",()=>{this.travelThroughPortal(this.activeSlotId==="rosie"?"harvey":"rosie")}),document.getElementById("btn-coop-pill")?.addEventListener("click",()=>{this.openFamilyCoopModal()}),document.getElementById("btn-lava-toggle")?.addEventListener("click",()=>this.toggleFloorIsLava()),document.getElementById("btn-lava-stop")?.addEventListener("click",()=>this.toggleFloorIsLava()),document.getElementById("btn-slimes-toggle")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-slime-stop")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-camera")?.addEventListener("click",()=>{this.player.thirdPerson=!this.player.thirdPerson,this.showBanner(this.player.thirdPerson?"👕 HARVEY #9 VIEW!":"👁️ FIRST-PERSON VIEW!",1400)}),document.getElementById("btn-fullscreen")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):n()}),document.getElementById("btn-inventory")?.addEventListener("click",()=>{this.renderInventoryGrid("lego"),document.getElementById("modal-inventory")?.classList.remove("hidden")}),document.querySelectorAll(".mc-tab").forEach(o=>{o.addEventListener("click",()=>{document.querySelectorAll(".mc-tab").forEach(r=>r.classList.remove("active")),o.classList.add("active"),this.renderInventoryGrid(o.dataset.cat||"lego")})}),document.getElementById("btn-lego-sets")?.addEventListener("click",()=>{this.renderLegoSetsModal(),document.getElementById("modal-lego")?.classList.remove("hidden")}),document.getElementById("btn-lego-snap")?.addEventListener("click",()=>{const o=this.legoBuilder.getCurrentTarget(),r=this.legoBuilder.snapNextStep(this.world);o&&this.multiplayer.sendBlockEdit(this.activeSlotId,o.x,o.y,o.z,o.block),r&&this.equipBlockInHotbar(r)}),document.getElementById("btn-lego-cancel")?.addEventListener("click",()=>{this.legoBuilder.cancel(),document.getElementById("lego-guide-bar")?.classList.add("hidden")}),document.getElementById("btn-trophies")?.addEventListener("click",()=>{this.renderTrophiesModal(),document.getElementById("modal-trophies")?.classList.remove("hidden")}),document.getElementById("btn-lion")?.addEventListener("click",()=>{this.toggleLionRide()}),document.getElementById("btn-forge")?.addEventListener("click",()=>{this.openForgeModal()}),document.getElementById("btn-gear")?.addEventListener("click",()=>{this.renderGearModal(),document.getElementById("modal-gear")?.classList.remove("hidden")}),document.getElementById("btn-pickaxe-guide")?.addEventListener("click",()=>{this.guideToCurrentPickaxeQuestStep()}),document.getElementById("btn-talk-npc")?.addEventListener("click",()=>{if(this.npcs.nearShrinePickaxe&&!this.stats.pickaxeFound&&(this.stats.pickaxeQuestStage||0)>=4){this.claimDiamondPickaxeFromShrine(this.player.position.clone());return}this.npcs.nearestHelpfulNpc&&this.openNpcQuestModal(this.npcs.nearestHelpfulNpc.def.id)}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.syncSettingsLabels(),document.getElementById("modal-settings")?.classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(o=>{o.addEventListener("click",()=>{document.getElementById(o.dataset.close)?.classList.add("hidden")})}),this.setupSettingsButtons(),this.renderPowerBelt(),this.renderHotbar(),this.selectHotbarSlot(0),this.updateTopCounters()}setupSettingsButtons(){document.getElementById("tog-sound")?.addEventListener("click",()=>{this.stats.soundEnabled=!this.stats.soundEnabled,this.sound.soundEnabled=this.stats.soundEnabled,be(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-music")?.addEventListener("click",()=>{this.stats.musicEnabled=!this.stats.musicEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.syncMusicLoop(),be(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-voice")?.addEventListener("click",()=>{this.stats.voiceEnabled=!this.stats.voiceEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,be(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-keeper")?.addEventListener("click",()=>{this.mobs.keeperEnabled=!this.mobs.keeperEnabled,this.syncSettingsLabels()}),document.getElementById("tog-sunset")?.addEventListener("click",()=>{this.stats.sunsetMode=!this.stats.sunsetMode,this.applySkyTheme(),be(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-goldball")?.addEventListener("click",()=>{this.stats.goldenBallEnabled=!this.stats.goldenBallEnabled,this.football.setGoldenMode(this.stats.goldenBallEnabled),be(this.stats),this.syncSettingsLabels()}),document.querySelectorAll("[data-slot]").forEach(s=>{s.addEventListener("click",()=>{this.saveCurrentWorld();const o=s.dataset.slot;this.loadSlot(o),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner(`🌍 LOADED ${o.toUpperCase()} WORLD!`,1800)})}),document.getElementById("btn-home-title")?.addEventListener("click",()=>{this.saveCurrentWorld(),this.isPlaying=!1,document.getElementById("modal-settings")?.classList.add("hidden"),document.getElementById("hud")?.classList.add("hidden"),document.getElementById("crosshair")?.classList.add("hidden"),document.getElementById("title-screen")?.classList.remove("hidden")});let t=null;const e=document.getElementById("btn-reset-world"),n=()=>{t!==null&&(clearTimeout(t),t=null),e&&(e.textContent="🔄 Hold 2s to Reset World")};e?.addEventListener("pointerdown",()=>{e.textContent="⏳ Keep Holding...",t=window.setTimeout(()=>{r0(this.activeSlotId),this.loadSlot(this.activeSlotId),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner("✨ FRESH NEW WORLD READY!",2e3),n()},1800)}),e?.addEventListener("pointerup",n),e?.addEventListener("pointercancel",n),e?.addEventListener("pointerleave",n)}syncSettingsLabels(){const t=(e,n)=>{const s=document.getElementById(e);s&&(s.textContent=n)};t("tog-sound",`🔊 Sound: ${this.stats.soundEnabled?"ON":"OFF"}`),t("tog-music",`🎵 Music: ${this.stats.musicEnabled?"ON":"OFF"}`),t("tog-voice",`🗣️ Voice: ${this.stats.voiceEnabled?"ON":"OFF"}`),t("tog-keeper",`🧤 Goalie: ${this.mobs.keeperEnabled?"ON":"OFF"}`),t("tog-sunset",`🌅 Stadium Sky: ${this.stats.sunsetMode?"FLOODLIGHTS":"SUNNY"}`),t("tog-goldball",`⚽ Golden Ball: ${this.stats.goldenBallEnabled?"ON":"OFF"}`)}renderHotbar(){const t=document.getElementById("hotbar-slots");t&&(t.innerHTML="",this.hotbar.forEach((e,n)=>{const s=document.createElement("button");s.className=`hotbar-slot${n===this.selectedSlot?" selected":""}`,s.title=fe[e]?.name??"";const o=document.createElement("img");o.src=this.iconUrls.get(e)??"",o.alt=fe[e]?.name??"",s.appendChild(o),s.addEventListener("pointerdown",r=>{r.stopPropagation(),this.selectHotbarSlot(n)}),t.appendChild(s)}))}renderInventoryGrid(t){const e=document.getElementById("inventory-grid");if(!e)return;e.innerHTML="";const n=t==="castle"?[...Go("castle"),...Go("rainbow")]:Go(t);for(const s of n){const o=document.createElement("button");o.className="inv-item";const r=document.createElement("img");r.src=this.iconUrls.get(s.id)??"",r.alt=s.name;const a=document.createElement("span");a.textContent=s.name,o.append(r,a),o.addEventListener("click",()=>{this.hotbar[this.selectedSlot]=s.id,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot),this.sound.playBlockSound(s.sound,"place"),document.getElementById("modal-inventory")?.classList.add("hidden")}),e.appendChild(o)}}renderLegoSetsModal(){const t=document.getElementById("lego-sets-grid");if(t){t.innerHTML="";for(const e of Qm){const n=document.createElement("div");n.className="lego-card",n.innerHTML=`
        <div class="lego-card-title">${e.emoji} ${e.name}</div>
        <div class="lego-card-desc">${e.description} (${e.steps.length} bricks)</div>
      `;const s=document.createElement("button");s.className="mc-btn mc-btn-green",s.textContent="▶ START LEGO BUILD",s.addEventListener("click",()=>{const o=this.legoBuilder.startBlueprint(e,this.player.position,this.player.yaw,this.world);this.equipBlockInHotbar(o),this.updateLegoGuideBar(0,e.steps.length),document.getElementById("lego-guide-bar")?.classList.remove("hidden"),document.getElementById("modal-lego")?.classList.add("hidden"),this.showBanner(`${e.emoji} FOLLOW THE GREEN LEGO GUIDE!`,2200)}),n.appendChild(s),t.appendChild(n)}}}updateLegoGuideBar(t,e){const n=document.getElementById("lego-guide-label");n&&this.legoBuilder.activeBlueprint&&(n.textContent=`${this.legoBuilder.activeBlueprint.emoji} ${this.legoBuilder.activeBlueprint.name}: ${t}/${e}`)}renderTrophiesModal(){const t=document.getElementById("trophies-grid");if(t){t.innerHTML="";for(const e of Nr){const n=this.stats.unlockedTrophies.includes(e.id),s=document.createElement("div");s.className=`trophy-card${n?" unlocked":""}`,s.innerHTML=`
        <div class="trophy-emoji">${n?e.emoji:"🔒"}</div>
        <div class="trophy-title">${e.title}</div>
        <div class="trophy-desc">${e.desc}</div>
      `,t.appendChild(s)}}}updateTopCounters(){const t=document.getElementById("goal-count");t&&(t.textContent=String(this.stats.goalsScored));const e=document.getElementById("trophy-count");e&&(e.textContent=`${this.stats.unlockedTrophies.length}/${Nr.length}`);const n=document.getElementById("star-count");n&&(n.textContent=String(this.stats.questStars||0));const s=document.getElementById("bar-count");s&&(s.textContent=String(Ym(this.getForge())))}openForgeModal(){const t=document.getElementById("forge-body");if(!t)return;const e=this.getForge(),n=()=>{this.updateTopCounters(),be(this.stats),Zm(t,e,{onSmelt:s=>{this.sound.playShieldClang(),this.showBanner(s,2200),n()},onCraft:(s,o)=>{this.handleForgeCraft(s,o.title),n()}})};n(),document.getElementById("modal-forge")?.classList.remove("hidden")}handleForgeCraft(t,e){this.stats.unlockedRewards||(this.stats.unlockedRewards=[]);const n=s=>{this.stats.unlockedRewards.includes(s)||this.stats.unlockedRewards.push(s)};t==="tnt_pack"?this.equipBlockInHotbar(_.TNT_POPPER):t==="fluid_pack"?(this.hotbar[7]=_.WATER,this.hotbar[8]=_.LAVA,this.renderHotbar(),this.equipBlockInHotbar(_.WATER)):t==="gold_blocks"?(this.hotbar[5]=_.GOLD_BLOCK,this.hotbar[6]=_.CANDY_CANE,this.renderHotbar(),this.equipBlockInHotbar(_.GOLD_BLOCK)):t==="armour"?(n("armour"),this.equipRewardImmediately("armour")):t==="car"?(n("car"),this.equipRewardImmediately("car")):t==="trex"?(n("trex"),this.equipRewardImmediately("trex")):t==="pickaxe"&&(n("pickaxe"),this.stats.pickaxeFound=!0,this.npcs.pickaxeFound=!0,this.equipRewardImmediately("pickaxe"),this.syncPickaxeQuestBar()),be(this.stats),this.updateTopCounters(),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(this.player.position),document.getElementById("modal-forge")?.classList.add("hidden"),this.showBanner(`⚒️ BUILT FROM BARS: ${e.toUpperCase()}!`,2800)}openNpcQuestModal(t){const e=document.getElementById("quest-npc-title"),n=document.getElementById("quest-reward-badge"),s=document.getElementById("quest-prompt"),o=document.getElementById("quest-choices"),r=document.getElementById("quest-feedback"),a=document.getElementById("btn-quest-speak"),c=this.stats.pickaxeQuestStage||0,l=!this.stats.pickaxeFound&&c<4?Vn[c]:null;if(l&&l.npcId===t){e&&(e.textContent=`${l.npcEmoji} ${l.npcName.toUpperCase()}`),n&&(n.textContent=l.badge),s&&(s.textContent=l.question.prompt),r&&(r.textContent=""),a&&(a.onclick=()=>this.sound.speak(l.question.spokenPrompt)),this.sound.speak(l.question.spokenPrompt),o&&(o.innerHTML="",l.question.choices.forEach((E,g)=>{const f=document.createElement("button");f.className="mc-btn mc-btn-green quest-choice-btn",f.textContent=E,f.addEventListener("click",()=>{if(g===l.question.correctIndex){const m=l.stage+1;if(this.stats.pickaxeQuestStage=m,this.npcs.pickaxeQuestStage=m,this.stats.questStars=(this.stats.questStars||0)+2,this.pickaxeQuestBarActive=!0,this.updateTopCounters(),this.syncPickaxeQuestBar(),m>=4){pc(this.world,!0),this.world.rebuildDirtyChunks(16);for(let v=8;v<=11;v++)for(let S=94;S<=98;S++)this.multiplayer.sendBlockEdit(this.activeSlotId,S,v,81,_.AIR),this.multiplayer.sendBlockEdit(this.activeSlotId,S,v,80,_.AIR);this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(l.question.praise),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner("🗝️ MINE VAULT UNSEALED! WALK INTO MINER MACK’S MINE TO FIND YOUR PICKAXE! 💎",4200)}else this.sound.playFanfare(),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(l.question.praise),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`🗺️ ${l.nextHint.toUpperCase()}`,3400);this.saveCurrentWorld()}else this.sound.playBoing(.18),this.sound.speak("Nearly! Have another go, Harvey!"),r&&(r.textContent="🤔 Nearly! Tap another answer!")}),o.appendChild(f)})),document.getElementById("modal-quest")?.classList.remove("hidden");return}if(t==="miner-mack"&&!this.stats.pickaxeFound){if(e&&(e.textContent="⛏️ MINER MACK"),r&&(r.textContent=""),o&&(o.innerHTML=""),l){n&&(n.textContent=`🗺️ PICKAXE QUEST IN PROGRESS (${c}/4 DONE)`);const E=`Clue ${c+1} of 4 is waiting with ${l.npcEmoji} ${l.npcName}! Follow the Golden Sky Beam!`;if(s&&(s.textContent=E),a&&(a.onclick=()=>this.sound.speak(E)),this.sound.speak(E),o){const g=document.createElement("button");g.className="mc-btn mc-btn-green quest-choice-btn",g.style.gridColumn="1 / -1",g.textContent=`🧭 GO TO ${l.npcName.toUpperCase()}!`,g.addEventListener("click",()=>{document.getElementById("modal-quest")?.classList.add("hidden"),this.guideToCurrentPickaxeQuestStep()}),o.appendChild(g)}}else{n&&(n.textContent="💎 SECRET MINE VAULT IS OPEN!");const E="The Obsidian Vault Door right behind me is OPEN! Walk down the torch-lit stairs inside the Mine to grab the Legendary Diamond Pickaxe!";if(s&&(s.textContent=E),a&&(a.onclick=()=>this.sound.speak(E)),this.sound.speak(E),o){const g=document.createElement("button");g.className="mc-btn mc-btn-green quest-choice-btn",g.style.gridColumn="1 / -1",g.textContent="💎 LET’S GO FIND IT!",g.addEventListener("click",()=>{document.getElementById("modal-quest")?.classList.add("hidden"),this.guideToCurrentPickaxeQuestStep()}),o.appendChild(g)}}document.getElementById("modal-quest")?.classList.remove("hidden");return}const d=this.npcs.getActiveQuestion(t);if(!d)return;const{npc:u,question:p}=d;e&&(e.textContent=`${u.def.emoji} ${u.def.name.toUpperCase()}`);const h=u.def.rewardId&&(this.stats.unlockedRewards||[]).includes(u.def.rewardId);n&&(n.textContent=u.def.rewardName?h?`⭐ BONUS QUEST FOR GOLD STARS! (${u.def.rewardEmoji} ${u.def.rewardName} Unlocked!)`:`🎁 ANSWER TO UNLOCK: ${u.def.rewardEmoji} ${u.def.rewardName}!`:u.def.id==="trickster-terry"?"⭐ SOLVE TRICKSTER RIDDLE FOR +3 GOLD STARS!":"⭐ MINER BONUS QUEST FOR GOLD STARS!"),s&&(s.textContent=p.prompt),r&&(r.textContent=""),a&&(a.onclick=()=>this.sound.speak(p.spokenPrompt)),this.sound.speak(p.spokenPrompt),o&&(o.innerHTML="",p.choices.forEach((E,g)=>{const f=document.createElement("button");f.className="mc-btn mc-btn-green quest-choice-btn",f.textContent=E,f.addEventListener("click",()=>{if(g===p.correctIndex){this.npcs.advanceQuestion(t),this.stats.questStars=(this.stats.questStars||0)+(u.def.id==="trickster-terry"?3:1);let m=null;u.def.rewardId&&(this.stats.unlockedRewards||(this.stats.unlockedRewards=[]),this.stats.unlockedRewards.includes(u.def.rewardId)||(this.stats.unlockedRewards.push(u.def.rewardId),m=u.def.rewardId)),be(this.stats),this.updateTopCounters(),this.sound.playFanfare(),this.mobs.spawnGoalFireworks(this.player.position),m?(this.equipRewardImmediately(m),this.sound.speak(`${p.praise} You unlocked the ${u.def.rewardName}!`),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`🎁 UNLOCKED: ${u.def.rewardEmoji} ${u.def.rewardName?.toUpperCase()}!`,3400)):(this.sound.speak(`${p.praise} Plus gold stars!`),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`⭐ ${p.praise.toUpperCase()}`,2800))}else this.sound.playBoing(.18),this.sound.speak("Nearly! Have another go, Harvey!"),r&&(r.textContent="🤔 Nearly! Tap another answer!")}),o.appendChild(f)})),document.getElementById("modal-quest")?.classList.remove("hidden")}equipRewardImmediately(t){t==="pickaxe"?(this.player.pickaxeEquipped=!0,this.stats.pickaxeEquipped=!0,this.syncPickaxeActionButton()):t==="armour"?(this.player.armourEquipped=!0,this.stats.armourEquipped=!0,this.sound.playShieldClang()):t==="car"?(this.player.activeMount="car",this.player.thirdPerson=!0,this.sound.playCarHorn()):t==="trex"?(this.player.activeMount="trex",this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playDinoRoar()):t==="pet_dino"&&(this.npcs.petDinoActive=!0,this.sound.playDinoRoar()),be(this.stats)}renderGearModal(){this.updateTopCounters();const t=document.getElementById("gear-grid");if(!t)return;t.innerHTML="";const e=document.createElement("div");e.className="lego-card",e.innerHTML=`
      <div class="lego-card-title">🦁 King Leo (Rideable Lion Companion)</div>
      <div class="lego-card-desc">Trots beside Harvey as his loyal protector, or hop on his back to gallop, pounce &amp; ROAR!</div>
    `;const n=document.createElement("button"),s=this.player.activeMount==="lion";n.className=`mc-btn ${s?"mc-btn-lava":"mc-btn-green"}`,n.textContent=s?"✓ RIDING KING LEO (TAP TO WALK BESIDE HIM)":"▶ RIDE 🦁 KING LEO NOW!",n.addEventListener("click",()=>{this.toggleLionRide(),document.getElementById("modal-gear")?.classList.add("hidden")}),e.appendChild(n),t.appendChild(e);const o=this.stats.pickaxeQuestStage||0,r=o<4?Vn[o]:null,a=document.createElement("div");a.className="lego-card",a.innerHTML=`
      <div class="lego-card-title">💎 Legendary Diamond Pickaxe</div>
      <div class="lego-card-desc">Dig deep through tough Deep Slate into the Giant Diamond &amp; Dinosaur Fossil Caverns!</div>
    `;const c=document.createElement("button");if(this.stats.pickaxeFound){const u=this.player.pickaxeEquipped;c.className=`mc-btn ${u?"mc-btn-lava":"mc-btn-green"}`,c.textContent=u?"✓ EQUIPPED IN HAND (TAP TO PUT AWAY)":"▶ EQUIP 💎 PICKAXE!",c.addEventListener("click",()=>{this.player.pickaxeEquipped=!this.player.pickaxeEquipped,this.stats.pickaxeEquipped=this.player.pickaxeEquipped,this.syncPickaxeActionButton(),be(this.stats),document.getElementById("modal-gear")?.classList.add("hidden")})}else c.className="mc-btn mc-btn-leeds",c.textContent=r?`🗺️ QUEST ${o+1}/4: TALK TO ${r.npcName.toUpperCase()}!`:"💎 VAULT OPEN! WALK INTO THE MINE TO FIND IT!",c.addEventListener("click",()=>{document.getElementById("modal-gear")?.classList.add("hidden"),this.pickaxeQuestBarActive=!0,this.syncPickaxeQuestBar(),this.guideToCurrentPickaxeQuestStep()});a.appendChild(c),t.appendChild(a);const l=[{id:"car",emoji:"🏎️",title:"Leeds #9 Turbo Race Car",desc:"Super-fast car! Bowl over goblins and play Car Football!",npcId:"coach-billy",npcName:"Coach Billy (by Pitch)",isActive:()=>this.player.activeMount==="car",toggle:()=>{this.player.activeMount=this.player.activeMount==="car"?"none":"car",this.player.activeMount==="car"&&(this.player.thirdPerson=!0,this.sound.playCarHorn())}},{id:"trex",emoji:"🦖",title:"Roaring T-Rex Dinosaur",desc:"Ride a giant T-Rex! Tap Power to ROAR and scare bandits!",npcId:"prof-rex",npcName:"Professor Rex (by LEGO)",isActive:()=>this.player.activeMount==="trex",toggle:()=>{this.player.activeMount=this.player.activeMount==="trex"?"none":"trex",this.player.activeMount==="trex"&&(this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playDinoRoar())}},{id:"armour",emoji:"🛡️",title:"Diamond Knight Armour",desc:"Full Diamond Helmet, Chestplate & Golden Shield!",npcId:"armourer-barnaby",npcName:"Knight Barnaby (by Home)",isActive:()=>this.player.armourEquipped,toggle:()=>{this.player.armourEquipped=!this.player.armourEquipped,this.stats.armourEquipped=this.player.armourEquipped,be(this.stats),this.sound.playShieldClang()}},{id:"pet_dino",emoji:"🦕",title:"Pet Baby Triceratops",desc:"Friendly baby dinosaur that follows Harvey everywhere!",npcId:"builder-leo",npcName:"Builder Leo (by Lava Arena)",isActive:()=>this.npcs.petDinoActive,toggle:()=>{this.npcs.petDinoActive=!this.npcs.petDinoActive,this.sound.playBoing(.25)}}],d=this.stats.unlockedRewards||[];for(const u of l){const p=d.includes(u.id),h=document.createElement("div");h.className="lego-card",h.innerHTML=`
        <div class="lego-card-title">${u.emoji} ${u.title}</div>
        <div class="lego-card-desc">${u.desc}</div>
      `;const E=document.createElement("button");if(p){const g=u.isActive();E.className=`mc-btn ${g?"mc-btn-lava":"mc-btn-green"}`,E.textContent=g?"✓ EQUIPPED (TAP TO TAKE OFF)":`▶ USE ${u.emoji} NOW!`,E.addEventListener("click",()=>{u.toggle(),document.getElementById("modal-gear")?.classList.add("hidden")})}else E.className="mc-btn mc-btn-leeds",E.textContent=`🧭 VISIT ${u.npcName.toUpperCase()} TO UNLOCK!`,E.addEventListener("click",()=>{const g=Dr.find(f=>f.id===u.npcId);g&&(this.activeSlotId!=="harvey"&&this.loadSlot("harvey"),this.player.position.set(g.homeX,9.5,g.homeZ+2.6),this.player.yaw=0,this.player.pitch=-.04),document.getElementById("modal-gear")?.classList.add("hidden"),this.openNpcQuestModal(u.npcId)});h.appendChild(E),t.appendChild(h)}}showBanner(t,e=2e3){const n=document.getElementById("banner-toast");n&&(n.textContent=t,n.classList.remove("hidden"),this.bannerTimeout!==null&&clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{n.classList.add("hidden")},e))}setupControls(){const t=document.getElementById("left-dpad"),e=(f,m,v)=>{const S=t.getBoundingClientRect(),y=S.left+S.width/2,D=S.top+S.height/2,C=(m-y)/(S.width/2),R=(v-D)/(S.height/2);let w="";(Math.abs(C)>.2||Math.abs(R)>.2)&&(Math.abs(R)>=Math.abs(C)*.7&&(w+=R<0?"up":"down"),Math.abs(C)>=Math.abs(R)*.7&&(w+=C<0?"left":"right")),this.activeDpadDirs.set(f,w),this.recomputeMoveInput()};t.addEventListener("pointerdown",f=>{f.preventDefault(),t.setPointerCapture(f.pointerId),e(f.pointerId,f.clientX,f.clientY)}),t.addEventListener("pointermove",f=>{this.activeDpadDirs.has(f.pointerId)&&e(f.pointerId,f.clientX,f.clientY)});const n=f=>{this.activeDpadDirs.delete(f.pointerId)&&this.recomputeMoveInput()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n);const s=document.getElementById("look-zone");let o=null,r=0,a=0,c=0,l=0;s.addEventListener("pointerdown",f=>{o===null&&(o=f.pointerId,r=f.clientX,a=f.clientY,c=0,l=performance.now(),s.setPointerCapture(f.pointerId))}),s.addEventListener("pointermove",f=>{if(f.pointerId!==o)return;const m=f.clientX-r,v=f.clientY-a;r=f.clientX,a=f.clientY,c+=Math.hypot(m,v),this.player.yaw-=m*.0052,this.player.pitch=Math.max(-Math.PI*.47,Math.min(Math.PI*.47,this.player.pitch-v*.0046))});const d=f=>{if(f.pointerId!==o)return;const m=performance.now()-l;o=null,c<10&&m<230&&this.placeBlockAction()};s.addEventListener("pointerup",d),s.addEventListener("pointercancel",d),document.getElementById("btn-power-fire")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.fireEquippedPower()}),document.getElementById("btn-build")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.placeBlockAction()}),document.getElementById("btn-break")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.breakBlockAction()}),document.getElementById("btn-kick")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.kickOrSummonFootball()});const u=document.getElementById("btn-fly"),p=document.getElementById("btn-down");u.addEventListener("pointerdown",f=>{if(f.preventDefault(),f.stopPropagation(),this.lavaMode.phase==="countdown"||this.lavaMode.phase==="rising"){this.showBanner("🔥 USE SLIME GRAPPLE OR CLIMB DURING LAVA!",1400);return}this.player.isFlying=!this.player.isFlying,u.classList.toggle("active",this.player.isFlying),p.classList.toggle("hidden",!this.player.isFlying),this.player.isFlying&&(this.player.position.y+=.4,this.showBanner("🪽 FLYING ON! HOLD JUMP TO GO UP!",1500))});const h=document.getElementById("btn-jump");h.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),h.setPointerCapture(f.pointerId),this.input.jump=!0});const E=()=>{this.input.jump=!1};h.addEventListener("pointerup",E),h.addEventListener("pointercancel",E),p.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),p.setPointerCapture(f.pointerId),this.input.descend=!0});const g=()=>{this.input.descend=!1};p.addEventListener("pointerup",g),p.addEventListener("pointercancel",g),window.addEventListener("keydown",f=>{if(this.keyState.add(f.code),this.recomputeMoveInput(),f.code==="Space"&&(this.input.jump=!0),f.code==="ShiftLeft"&&(this.input.descend=!0),f.code==="KeyK"&&this.kickOrSummonFootball(),f.code==="KeyR"&&this.fireEquippedPower(),f.code==="KeyE"&&this.placeBlockAction(),f.code==="KeyQ"&&this.breakBlockAction(),f.code==="KeyF"&&u.dispatchEvent(new PointerEvent("pointerdown")),f.code.startsWith("Digit")){const m=Number(f.code.replace("Digit",""));m>=1&&m<=9&&this.selectHotbarSlot(m-1)}}),window.addEventListener("keyup",f=>{this.keyState.delete(f.code),this.recomputeMoveInput(),f.code==="Space"&&(this.input.jump=!1),f.code==="ShiftLeft"&&(this.input.descend=!1)})}recomputeMoveInput(){let t=0,e=0;for(const n of this.activeDpadDirs.values())n.includes("up")&&(e+=1),n.includes("down")&&(e-=1),n.includes("left")&&(t-=1),n.includes("right")&&(t+=1);(this.keyState.has("KeyW")||this.keyState.has("ArrowUp"))&&(e+=1),(this.keyState.has("KeyS")||this.keyState.has("ArrowDown"))&&(e-=1),(this.keyState.has("KeyA")||this.keyState.has("ArrowLeft"))&&(t-=1),(this.keyState.has("KeyD")||this.keyState.has("ArrowRight"))&&(t+=1),this.input.moveX=Math.max(-1,Math.min(1,t)),this.input.moveZ=Math.max(-1,Math.min(1,e)),document.querySelector(".dpad-up")?.classList.toggle("active",this.input.moveZ>0),document.querySelector(".dpad-down")?.classList.toggle("active",this.input.moveZ<0),document.querySelector(".dpad-left")?.classList.toggle("active",this.input.moveX<0),document.querySelector(".dpad-right")?.classList.toggle("active",this.input.moveX>0)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fpCamera.aspect=t/e,this.fpCamera.updateProjectionMatrix()}start(){let t=performance.now();const e=n=>{const s=(n-t)/1e3;t=n,this.update(s),this.render(),requestAnimationFrame(e)};requestAnimationFrame(e)}update(t){this.frameCounter++,this.fpsTimer+=t,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCounter/this.fpsTimer),this.frameCounter=0,this.fpsTimer=0),this.world.rebuildDirtyChunks(8),this.fluidAccum+=t,this.fluidAccum>=.2&&(this.fluidAccum=0,this.world.stepFluids()),this.mobs.update(t,this.world);const e=Math.hypot(this.player.velocity.x,this.player.velocity.z)>.35;if(this.multiplayer.update(t,this.activeSlotId,this.player.position,this.player.yaw,this.player.pitch,e,!1,1,this.player.activeMount==="lion",this.npcs.lionCompanionActive,!1),!this.isPlaying){this.panoramaAngle+=t*.14;const a=48+Math.cos(this.panoramaAngle)*18,c=46+Math.sin(this.panoramaAngle)*16;this.camera.position.set(a,20.5,c),this.camera.lookAt(52,12,26),this.highlightBox.visible=!1;return}this.player.update(t,this.input,this.world,this.camera),this.powers.update(t,this.world,this.player.position,this.player.velocity,this.player.yaw,this.input.jump),this.npcs.update(t,this.world,this.player.position,this.player.velocity,this.player.yaw,this.football.position,this.football.velocity,this.player.armourEquipped,this.player.activeMount);const n=document.getElementById("btn-talk-npc");if(n){const a=this.npcs.nearestHelpfulNpc,c=this.stats.pickaxeQuestStage||0,l=!this.stats.pickaxeFound&&c<4?Vn[c].npcId:null;this.activeSlotId==="harvey"&&this.npcs.nearShrinePickaxe&&!this.stats.pickaxeFound&&c>=4?(n.textContent="💎 GRAB LEGENDARY DIAMOND PICKAXE! ⛏️",n.classList.remove("hidden")):a&&this.activeSlotId==="harvey"?(a.def.id===l?n.textContent=`💬 💎 PICKAXE QUEST ${c+1}/4: TALK TO ${a.def.name.toUpperCase()}!`:n.textContent=`💬 ${a.def.emoji} TALK TO ${a.def.name.toUpperCase()}! ❓`,n.classList.remove("hidden")):n.classList.add("hidden")}(this.player.isFlying||this.powers.jetpackActive)&&this.player.position.y>27&&!this.stats.flewHigh&&(this.stats.flewHigh=!0,this.checkTrophies()),this.football.update(t,this.world,this.player.position,this.player.velocity,this.mobs.keeperEnabled?this.mobs.keeperPos:void 0);const s=this.lavaMode.update(t,this.player.position,this.player.velocity,()=>{this.player.isFlying&&(this.player.isFlying=!1,document.getElementById("btn-fly")?.classList.remove("active"),document.getElementById("btn-down")?.classList.add("hidden"))});if(s.phase==="rising"){const a=document.getElementById("lava-hud-text");a&&(a.textContent=`🔥 LAVA WAVE: ${s.timeRemaining}s | ${s.playerSafe?"✅ SAFE HIGH!":"🌋 JUMP!"}`)}this.legoBuilder.update();const o=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight,this.player.position.z),r=new P;this.camera.getWorldDirection(r),this.currentHit=this.world.raycast(o,r,7.2),this.currentHit?(this.highlightBox.visible=!0,this.highlightBox.position.set(this.currentHit.x+.5,this.currentHit.y+.5,this.currentHit.z+.5)):this.highlightBox.visible=!1,this.autoSaveAccum+=t,this.autoSaveAccum>5&&(this.autoSaveAccum=0,this.saveCurrentWorld())}render(){this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.isPlaying&&!this.player.thirdPerson&&(this.renderer.clearDepth(),this.renderer.render(this.fpScene,this.fpCamera))}}const ll=new p0;ll.start();window.__HARVEYCRAFT__=ll;"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{let i=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{i||(i=!0,window.location.reload())}),navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(t=>t.update()).catch(()=>{})});
