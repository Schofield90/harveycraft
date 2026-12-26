var Ih=Object.defineProperty;var Lh=(i,e,t)=>e in i?Ih(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var L=(i,e,t)=>Lh(i,typeof e!="symbol"?e+"":e,t);var il="170";var Ph=0,Pl=1,Oh=2;var Uc=1,Bh=2,_n=3,Gn=0,Ft=1,en=2,Hn=0,Bi=1,Ol=2,Bl=3,Dl=4,Dh=5,ni=100,Nh=101,kh=102,Hh=103,Uh=104,Fh=200,Gh=201,zh=202,Vh=203,Uo=204,Fo=205,Wh=206,qh=207,Xh=208,Yh=209,Kh=210,Zh=211,$h=212,Jh=213,jh=214,Go=0,zo=1,Vo=2,Hi=3,Wo=4,qo=5,Xo=6,Yo=7,sl=0,Qh=1,ed=2,Un=0,td=1,nd=2,id=3,sd=4,rd=5,od=6,ad=7;var Fc=300,Ui=301,Fi=302,Ko=303,Zo=304,Lr=306,Gi=1e3,si=1001,$o=1002,mt=1003,ld=1004;var ws=1005;var cn=1006,ro=1007;var ri=1008;var Rn=1009,Gc=1010,zc=1011,gs=1012,rl=1013,oi=1014,Sn=1015,vs=1016,ol=1017,al=1018,zi=1020,Vc=35902,Wc=1021,qc=1022,tn=1023,Xc=1024,Yc=1025,Di=1026,Vi=1027,Kc=1028,ll=1029,Zc=1030,cl=1031;var hl=1033,sr=33776,rr=33777,or=33778,ar=33779,Jo=35840,jo=35841,Qo=35842,ea=35843,ta=36196,na=37492,ia=37496,sa=37808,ra=37809,oa=37810,aa=37811,la=37812,ca=37813,ha=37814,da=37815,ua=37816,fa=37817,pa=37818,ma=37819,ga=37820,xa=37821,lr=36492,Ea=36494,ya=36495,$c=36283,_a=36284,va=36285,ba=36286;var hr=2300,Sa=2301,oo=2302,Nl=2400,kl=2401,Hl=2402;var cd=3200,hd=3201;var Jc=0,dd=1,kn="",tt="srgb",Ji="srgb-linear",Pr="linear",ot="srgb";var mi=7680;var Ul=519,ud=512,fd=513,pd=514,jc=515,md=516,gd=517,xd=518,Ed=519,Ma=35044;var Fl="300 es",Mn=2e3,dr=2001,zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cr=Math.PI/180,Ta=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function yd(i,e){return(i%e+e)%e}function ao(i,e,t){return(1-t)*i+t*e}function ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function at(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],x=n[8],g=s[0],f=s[3],m=s[6],y=s[1],_=s[4],v=s[7],O=s[2],w=s[5],A=s[8];return r[0]=o*g+a*y+l*O,r[3]=o*f+a*_+l*w,r[6]=o*m+a*v+l*A,r[1]=c*g+h*y+u*O,r[4]=c*f+h*_+u*w,r[7]=c*m+h*v+u*A,r[2]=p*g+d*y+x*O,r[5]=p*f+d*_+x*w,r[8]=p*m+d*v+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,x=t*u+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=p*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lo=new ze;function Qc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=ur("canvas");return i.style.display="block",i}var Gl={};function fs(i){i in Gl||(Gl[i]=!0,console.warn(i))}function vd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function bd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var $e={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(i.r=Tn(i.r),i.g=Tn(i.g),i.b=Tn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?Pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zl=[.64,.33,.3,.6,.15,.06],Vl=[.2126,.7152,.0722],Wl=[.3127,.329],ql=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[Ji]:{primaries:zl,whitePoint:Wl,transfer:Pr,toXYZ:ql,fromXYZ:Xl,luminanceCoefficients:Vl,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:zl,whitePoint:Wl,transfer:ot,toXYZ:ql,fromXYZ:Xl,luminanceCoefficients:Vl,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}});var gi,Ra=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gi===void 0&&(gi=ur("canvas")),gi.width=e.width,gi.height=e.height;let n=gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Tn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tn(t[n]/255)*255):t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(co(s[o].image)):r.push(co(s[o]))}else r=co(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Td=0,Nt=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=cn,o=ri,a=tn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Fn(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Fc;Nt.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],x=l[9],g=l[2],f=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(x+f)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,O=(m+1)/2,w=(h+p)/4,A=(u+g)/4,C=(x+f)/4;return _>v&&_>O?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=A/n):v>O?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=C/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=A/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((f-x)*(f-x)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(f-x)/y,this.y=(u-g)/y,this.z=(p-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends zn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Nt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==p||c!==d||h!==x){let f=1-a,m=l*p+c*d+h*x+u*g,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let O=Math.sqrt(_),w=Math.atan2(O,m*y);f=Math.sin(f*w)/O,a=Math.sin(a*w)/O}let v=a*y;if(l=l*f+p*v,c=c*f+d*v,h=h*f+x*v,u=u*f+g*v,f===1-a){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*d-c*p,e[t+1]=l*x+h*p+c*u-a*d,e[t+2]=c*x+h*d+a*p-l*u,e[t+3]=h*x-a*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*x,this._y=c*d*u-p*h*x,this._z=c*h*x+p*d*u,this._w=c*h*u-p*d*x;break;case"YXZ":this._x=p*h*u+c*d*x,this._y=c*d*u-p*h*x,this._z=c*h*x-p*d*u,this._w=c*h*u+p*d*x;break;case"ZXY":this._x=p*h*u-c*d*x,this._y=c*d*u+p*h*x,this._z=c*h*x+p*d*u,this._w=c*h*u-p*d*x;break;case"ZYX":this._x=p*h*u-c*d*x,this._y=c*d*u+p*h*x,this._z=c*h*x-p*d*u,this._w=c*h*u+p*d*x;break;case"YZX":this._x=p*h*u+c*d*x,this._y=c*d*u+p*h*x,this._z=c*h*x-p*d*u,this._w=c*h*u-p*d*x;break;case"XZY":this._x=p*h*u-c*d*x,this._y=c*d*u-p*h*x,this._z=c*h*x+p*d*u,this._w=c*h*u+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ho=new P,Yl=new Vn,ai=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jt):Jt.fromBufferAttribute(r,o),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Is.subVectors(this.max,rs),xi.subVectors(e.a,rs),Ei.subVectors(e.b,rs),yi.subVectors(e.c,rs),Ln.subVectors(Ei,xi),Pn.subVectors(yi,Ei),Zn.subVectors(xi,yi);let t=[0,-Ln.z,Ln.y,0,-Pn.z,Pn.y,0,-Zn.z,Zn.y,Ln.z,0,-Ln.x,Pn.z,0,-Pn.x,Zn.z,0,-Zn.x,-Ln.y,Ln.x,0,-Pn.y,Pn.x,0,-Zn.y,Zn.x,0];return!uo(t,xi,Ei,yi,Is)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,xi,Ei,yi,Is))?!1:(Ls.crossVectors(Ln,Pn),t=[Ls.x,Ls.y,Ls.z],uo(t,xi,Ei,yi,Is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mn=[new P,new P,new P,new P,new P,new P,new P,new P],Jt=new P,Cs=new ai,xi=new P,Ei=new P,yi=new P,Ln=new P,Pn=new P,Zn=new P,rs=new P,Is=new P,Ls=new P,$n=new P;function uo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$n.fromArray(i,r);let a=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),l=e.dot($n),c=t.dot($n),h=n.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rd=new ai,os=new P,fo=new P,Wi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(fo)),this.expandByPoint(os.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new P,po=new P,Ps=new P,On=new P,mo=new P,Os=new P,go=new P,mr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){po.copy(e).add(t).multiplyScalar(.5),Ps.copy(t).sub(e).normalize(),On.copy(this.origin).sub(po);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ps),a=On.dot(this.direction),l=-On.dot(Ps),c=On.lengthSq(),h=Math.abs(1-o*o),u,p,d,x;if(h>0)if(u=o*l-a,p=o*a-l,x=r*h,u>=0)if(p>=-x)if(p<=x){let g=1/h;u*=g,p*=g,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-x?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=x?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(po).addScaledVector(Ps,p),d}intersectSphere(e,t){gn.subVectors(e.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,n,s,r){mo.subVectors(t,e),Os.subVectors(n,e),go.crossVectors(mo,Os);let o=this.direction.dot(go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);let l=a*this.direction.dot(Os.crossVectors(On,Os));if(l<0)return null;let c=a*this.direction.dot(mo.cross(On));if(c<0||l+c>o)return null;let h=-a*On.dot(go);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,p,d,x,g,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,p,d,x,g,f)}set(e,t,n,s,r,o,a,l,c,h,u,p,d,x,g,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=x,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_i.setFromMatrixColumn(e,0).length(),r=1/_i.setFromMatrixColumn(e,1).length(),o=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,d=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+x*c,t[5]=p-g*c,t[9]=-a*l,t[2]=g-p*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,x=c*h,g=c*u;t[0]=p+g*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=g+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,x=c*h,g=c*u;t[0]=p-g*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=g-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,d=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-d,t[8]=p*c+g,t[1]=l*u,t[5]=g*c+p,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-p*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+x,t[10]=p-g*u}else if(e.order==="XZY"){let p=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+g,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=g*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ad,e,wd)}lookAt(e,t,n){let s=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Bn.crossVectors(n,zt),Bn.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Bn.crossVectors(n,zt)),Bn.normalize(),Bs.crossVectors(zt,Bn),s[0]=Bn.x,s[4]=Bs.x,s[8]=zt.x,s[1]=Bn.y,s[5]=Bs.y,s[9]=zt.y,s[2]=Bn.z,s[6]=Bs.z,s[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],x=n[2],g=n[6],f=n[10],m=n[14],y=n[3],_=n[7],v=n[11],O=n[15],w=s[0],A=s[4],C=s[8],S=s[12],b=s[1],I=s[5],V=s[9],F=s[13],z=s[2],J=s[6],K=s[10],se=s[14],Y=s[3],le=s[7],de=s[11],ve=s[15];return r[0]=o*w+a*b+l*z+c*Y,r[4]=o*A+a*I+l*J+c*le,r[8]=o*C+a*V+l*K+c*de,r[12]=o*S+a*F+l*se+c*ve,r[1]=h*w+u*b+p*z+d*Y,r[5]=h*A+u*I+p*J+d*le,r[9]=h*C+u*V+p*K+d*de,r[13]=h*S+u*F+p*se+d*ve,r[2]=x*w+g*b+f*z+m*Y,r[6]=x*A+g*I+f*J+m*le,r[10]=x*C+g*V+f*K+m*de,r[14]=x*S+g*F+f*se+m*ve,r[3]=y*w+_*b+v*z+O*Y,r[7]=y*A+_*I+v*J+O*le,r[11]=y*C+_*V+v*K+O*de,r[15]=y*S+_*F+v*se+O*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],x=e[3],g=e[7],f=e[11],m=e[15];return x*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*d-n*l*d)+g*(+t*l*d-t*c*p+r*o*p-s*o*d+s*c*h-r*l*h)+f*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*p+s*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],x=e[12],g=e[13],f=e[14],m=e[15],y=u*f*c-g*p*c+g*l*d-a*f*d-u*l*m+a*p*m,_=x*p*c-h*f*c-x*l*d+o*f*d+h*l*m-o*p*m,v=h*g*c-x*u*c+x*a*d-o*g*d-h*a*m+o*u*m,O=x*u*l-h*g*l-x*a*p+o*g*p+h*a*f-o*u*f,w=t*y+n*_+s*v+r*O;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(g*p*r-u*f*r-g*s*d+n*f*d+u*s*m-n*p*m)*A,e[2]=(a*f*r-g*l*r+g*s*c-n*f*c-a*s*m+n*l*m)*A,e[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*d-n*l*d)*A,e[4]=_*A,e[5]=(h*f*r-x*p*r+x*s*d-t*f*d-h*s*m+t*p*m)*A,e[6]=(x*l*r-o*f*r-x*s*c+t*f*c+o*s*m-t*l*m)*A,e[7]=(o*p*r-h*l*r+h*s*c-t*p*c-o*s*d+t*l*d)*A,e[8]=v*A,e[9]=(x*u*r-h*g*r-x*n*d+t*g*d+h*n*m-t*u*m)*A,e[10]=(o*g*r-x*a*r+x*n*c-t*g*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=O*A,e[13]=(h*g*s-x*u*s+x*n*p-t*g*p-h*n*f+t*u*f)*A,e[14]=(x*a*s-o*g*s-x*n*l+t*g*l+o*n*f-t*a*f)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*p+t*a*p)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,x=r*u,g=o*h,f=o*u,m=a*u,y=l*c,_=l*h,v=l*u,O=n.x,w=n.y,A=n.z;return s[0]=(1-(g+m))*O,s[1]=(d+v)*O,s[2]=(x-_)*O,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(p+m))*w,s[6]=(f+y)*w,s[7]=0,s[8]=(x+_)*A,s[9]=(f-y)*A,s[10]=(1-(p+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_i.set(s[0],s[1],s[2]).length(),o=_i.set(s[4],s[5],s[6]).length(),a=_i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jt.copy(this);let c=1/r,h=1/o,u=1/a;return jt.elements[0]*=c,jt.elements[1]*=c,jt.elements[2]*=c,jt.elements[4]*=h,jt.elements[5]*=h,jt.elements[6]*=h,jt.elements[8]*=u,jt.elements[9]*=u,jt.elements[10]*=u,t.setFromRotationMatrix(jt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Mn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),d,x;if(a===Mn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===dr)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),p=(t+e)*c,d=(n+s)*h,x,g;if(a===Mn)x=(o+r)*u,g=-2*u;else if(a===dr)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_i=new P,jt=new gt,Ad=new P(0,0,0),wd=new P(1,1,1),Bn=new P,Bs=new P,zt=new P,Kl=new gt,Zl=new Vn,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cd=0,$l=new P,vi=new Vn,xn=new gt,Ds=new P,as=new P,Id=new P,Ld=new Vn,Jl=new P(1,0,0),jl=new P(0,1,0),Ql=new P(0,0,1),ec={type:"added"},Pd={type:"removed"},bi={type:"childadded",child:null},xo={type:"childremoved",child:null},Pt=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new hn,n=new Vn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new ze}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ds.copy(e):Ds.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(as,Ds,this.up):xn.lookAt(Ds,as,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),vi.setFromRotationMatrix(xn),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ec),bi.child=e,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ec),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new P(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=new P,En=new P,Eo=new P,yn=new P,Si=new P,Mi=new P,tc=new P,yo=new P,_o=new P,vo=new P,bo=new Et,So=new Et,Mo=new Et,bn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qt.subVectors(e,t),s.cross(Qt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qt.subVectors(s,t),En.subVectors(n,t),Eo.subVectors(e,t);let o=Qt.dot(Qt),a=Qt.dot(En),l=Qt.dot(Eo),c=En.dot(En),h=En.dot(Eo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,x=(o*h-a*l)*p;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(o,yn.y),l.addScaledVector(a,yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return bo.setScalar(0),So.setScalar(0),Mo.setScalar(0),bo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),Mo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bo,r.x),o.addScaledVector(So,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(e,t,n,s){return Qt.subVectors(n,t),En.subVectors(e,t),Qt.cross(En).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),En.subVectors(this.a,this.b),Qt.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Si.subVectors(s,n),Mi.subVectors(r,n),yo.subVectors(e,n);let l=Si.dot(yo),c=Mi.dot(yo);if(l<=0&&c<=0)return t.copy(n);_o.subVectors(e,s);let h=Si.dot(_o),u=Mi.dot(_o);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Si,o);vo.subVectors(e,r);let d=Si.dot(vo),x=Mi.dot(vo);if(x>=0&&d<=x)return t.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Mi,a);let f=h*x-d*u;if(f<=0&&u-h>=0&&d-x>=0)return tc.subVectors(r,s),a=(u-h)/(u-h+(d-x)),t.copy(s).addScaledVector(tc,a);let m=1/(f+g+p);return o=g*m,a=p*m,t.copy(n).addScaledVector(Si,o).addScaledVector(Mi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function To(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=yd(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=To(o,r,e+1/3),this.g=To(o,r,e),this.b=To(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return $e.fromWorkingColorSpace(It.copy(this),e),Math.round(Ut(It.r*255,0,255))*65536+Math.round(Ut(It.g*255,0,255))*256+Math.round(Ut(It.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(It.copy(this),t);let n=It.r,s=It.g,r=It.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=tt){$e.fromWorkingColorSpace(It.copy(this),e);let t=It.r,n=It.g,s=It.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Ns);let n=ao(Dn.h,Ns.h,t),s=ao(Dn.s,Ns.s,t),r=ao(Dn.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new Ve;Ve.NAMES=eh;var Od=0,wn=class extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Fn(),this.name="",this.blending=Bi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Fo,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Be=class extends wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new P,ks=new We,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ks.fromBufferAttribute(this,t),ks.applyMatrix3(e),this.setXY(t,ks.x,ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ma&&(e.usage=this.usage),e}};var xr=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bd=0,Xt=new gt,Ro=new Pt,Ti=new P,Vt=new ai,ls=new ai,Mt=new P,Ot=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qc(e)?Er:xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(Vt.min,ls.min),Vt.expandByPoint(Mt),Mt.addVectors(Vt.max,ls.max),Vt.expandByPoint(Mt)):(Vt.expandByPoint(ls.min),Vt.expandByPoint(ls.max))}Vt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mt.fromBufferAttribute(a,c),l&&(Ti.fromBufferAttribute(e,c),Mt.add(Ti)),s=Math.max(s,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let c=new P,h=new P,u=new P,p=new We,d=new We,x=new We,g=new P,f=new P;function m(C,S,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),x.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(p),x.sub(p);let I=1/(d.x*x.y-x.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(I),f.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(I),a[C].add(g),a[S].add(g),a[b].add(g),l[C].add(f),l[S].add(f),l[b].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){let b=y[C],I=b.start,V=b.count;for(let F=I,z=I+V;F<z;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new P,v=new P,O=new P,w=new P;function A(C){O.fromBufferAttribute(s,C),w.copy(O);let S=a[C];_.copy(S),_.sub(O.multiplyScalar(O.dot(S))).normalize(),v.crossVectors(w,S);let I=v.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,S=y.length;C<S;++C){let b=y[C],I=b.start,V=b.count;for(let F=I,z=I+V;F<z;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),g=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,x=0;for(let g=0,f=l.length;g<f;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let m=0;m<h;m++)p[x++]=c[d++]}return new Wt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nc=new gt,Jn=new mr,Hs=new Wi,ic=new P,Us=new P,Fs=new P,Gs=new P,Ao=new P,zs=new P,sc=new P,Vs=new P,D=class extends Pt{constructor(e=new Ot,t=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ao.fromBufferAttribute(u,e),o?zs.addScaledVector(Ao,h):zs.addScaledVector(Ao.sub(t),h))}t.add(zs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(Hs.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Hs,ic)===null||Jn.origin.distanceToSquared(ic)>(e.far-e.near)**2))&&(nc.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(nc),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let f=p[x],m=o[f.materialIndex],y=Math.max(f.start,d.start),_=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let v=y,O=_;v<O;v+=3){let w=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=Ws(this,m,e,n,c,h,u,w,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let f=x,m=g;f<m;f+=3){let y=a.getX(f),_=a.getX(f+1),v=a.getX(f+2);s=Ws(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let f=p[x],m=o[f.materialIndex],y=Math.max(f.start,d.start),_=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let v=y,O=_;v<O;v+=3){let w=v,A=v+1,C=v+2;s=Ws(this,m,e,n,c,h,u,w,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let f=x,m=g;f<m;f+=3){let y=f,_=f+1,v=f+2;s=Ws(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Dd(i,e,t,n,s,r,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Gn,a),l===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:i}}function Ws(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Us),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Gs);let h=Dd(i,e,t,n,Us,Fs,Gs,sc);if(h){let u=new P;bn.getBarycoord(sc,Us,Fs,Gs,u),s&&(h.uv=bn.getInterpolatedAttribute(s,a,l,c,u,new We)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,l,c,u,new We)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new P,materialIndex:0};bn.getNormal(Us,Fs,Gs,p.normal),h.face=p,h.barycoord=u}return h}var U=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function x(g,f,m,y,_,v,O,w,A,C,S){let b=v/A,I=O/C,V=v/2,F=O/2,z=w/2,J=A+1,K=C+1,se=0,Y=0,le=new P;for(let de=0;de<K;de++){let ve=de*I-F;for(let De=0;De<J;De++){let Je=De*b-V;le[g]=Je*y,le[f]=ve*_,le[m]=z,c.push(le.x,le.y,le.z),le[g]=0,le[f]=0,le[m]=w>0?1:-1,h.push(le.x,le.y,le.z),u.push(De/A),u.push(1-de/C),se+=1}}for(let de=0;de<C;de++)for(let ve=0;ve<A;ve++){let De=p+ve+J*de,Je=p+ve+J*(de+1),$=p+(ve+1)+J*(de+1),ie=p+(ve+1)+J*de;l.push(De,Je,ie),l.push(Je,$,ie),Y+=6}a.addGroup(d,Y,S),d+=Y,p+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function Nd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var kd={clone:qi,merge:Dt},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yr=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Mn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new P,rc=new We,oc=new We,Lt=class extends yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,rc,oc),t.subVectors(oc,rc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ri=-90,Ai=1,Ca=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Ri,Ai,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Ri,Ai,e,t);r.layers=this.layers,this.add(r);let o=new Lt(Ri,Ai,e,t);o.layers=this.layers,this.add(o);let a=new Lt(Ri,Ai,e,t);a.layers=this.layers,this.add(a);let l=new Lt(Ri,Ai,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Ri,Ai,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},_r=class extends Nt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ui,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ia=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new U(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Hn});r.uniforms.tEquirect.value=t;let o=new D(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=cn),new Ca(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wo=new P,Fd=new P,Gd=new ze,vn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wo.subVectors(n,t).cross(Fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gd.getNormalMatrix(e),s=this.coplanarPoint(wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jn=new Wi,qs=new P,xs=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],d=s[8],x=s[9],g=s[10],f=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,p-c,f-d,v-m).normalize(),n[1].setComponents(l+r,p+c,f+d,v+m).normalize(),n[2].setComponents(l+o,p+h,f+x,v+y).normalize(),n[3].setComponents(l-o,p-h,f-x,v-y).normalize(),n[4].setComponents(l-a,p-u,f-g,v-_).normalize(),t===Mn)n[5].setComponents(l+a,p+u,f+g,v+_).normalize();else if(t===dr)n[5].setComponents(a,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(e){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qs.x=s.normal.x>0?e.max.x:e.min.x,qs.y=s.normal.y>0?e.max.y:e.min.y,qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<u.length;d++){let x=u[p],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xi=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,d=[],x=[],g=[],f=[];for(let m=0;m<h;m++){let y=m*p-o;for(let _=0;_<c;_++){let v=_*u-r;x.push(v,-y,0),g.push(0,0,1),f.push(_/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),O=y+1+c*(m+1),w=y+1+c*m;d.push(_,v,w),d.push(v,O,w)}this.setIndex(d),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nu=`#ifdef USE_IRIDESCENCE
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
#endif`,iu=`#ifdef USE_BUMPMAP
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
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uu=`#define PI 3.141592653589793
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
} // validated`,fu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pu=`vec3 transformedNormal = objectNormal;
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
#endif`,mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",_u=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vu=`#ifdef USE_ENVMAP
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
#endif`,bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Su=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iu=`#ifdef USE_GRADIENTMAP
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
}`,Lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bu=`uniform bool receiveShadow;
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
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fu=`PhysicalMaterial material;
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
#endif`,Gu=`struct PhysicalMaterial {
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
}`,zu=`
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
#endif`,Vu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ju=`#if defined( USE_POINTS_UV )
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
#endif`,Qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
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
#endif`,of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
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
#endif`,ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wf=`float getShadowMask() {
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
}`,Cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pf=`#ifdef USE_SKINNING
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
#endif`,Of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`#include <common>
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
}`,$f=`#if DEPTH_PACKING == 3200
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
}`,Jf=`#define DISTANCE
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
}`,jf=`#define DISTANCE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`uniform float scale;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#define LAMBERT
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
}`,op=`#define LAMBERT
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
}`,ap=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,cp=`#define NORMAL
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
}`,hp=`#define NORMAL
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
}`,dp=`#define PHONG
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
}`,up=`#define PHONG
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
}`,fp=`#define STANDARD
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
}`,pp=`#define STANDARD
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
}`,mp=`#define TOON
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
}`,gp=`#define TOON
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
}`,xp=`uniform float size;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,_p=`uniform vec3 color;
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
}`,vp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Vd,alphahash_pars_fragment:Wd,alphamap_fragment:qd,alphamap_pars_fragment:Xd,alphatest_fragment:Yd,alphatest_pars_fragment:Kd,aomap_fragment:Zd,aomap_pars_fragment:$d,batching_pars_vertex:Jd,batching_vertex:jd,begin_vertex:Qd,beginnormal_vertex:eu,bsdfs:tu,iridescence_fragment:nu,bumpmap_pars_fragment:iu,clipping_planes_fragment:su,clipping_planes_pars_fragment:ru,clipping_planes_pars_vertex:ou,clipping_planes_vertex:au,color_fragment:lu,color_pars_fragment:cu,color_pars_vertex:hu,color_vertex:du,common:uu,cube_uv_reflection_fragment:fu,defaultnormal_vertex:pu,displacementmap_pars_vertex:mu,displacementmap_vertex:gu,emissivemap_fragment:xu,emissivemap_pars_fragment:Eu,colorspace_fragment:yu,colorspace_pars_fragment:_u,envmap_fragment:vu,envmap_common_pars_fragment:bu,envmap_pars_fragment:Su,envmap_pars_vertex:Mu,envmap_physical_pars_fragment:Du,envmap_vertex:Tu,fog_vertex:Ru,fog_pars_vertex:Au,fog_fragment:wu,fog_pars_fragment:Cu,gradientmap_pars_fragment:Iu,lightmap_pars_fragment:Lu,lights_lambert_fragment:Pu,lights_lambert_pars_fragment:Ou,lights_pars_begin:Bu,lights_toon_fragment:Nu,lights_toon_pars_fragment:ku,lights_phong_fragment:Hu,lights_phong_pars_fragment:Uu,lights_physical_fragment:Fu,lights_physical_pars_fragment:Gu,lights_fragment_begin:zu,lights_fragment_maps:Vu,lights_fragment_end:Wu,logdepthbuf_fragment:qu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:Yu,logdepthbuf_vertex:Ku,map_fragment:Zu,map_pars_fragment:$u,map_particle_fragment:Ju,map_particle_pars_fragment:ju,metalnessmap_fragment:Qu,metalnessmap_pars_fragment:ef,morphinstance_vertex:tf,morphcolor_vertex:nf,morphnormal_vertex:sf,morphtarget_pars_vertex:rf,morphtarget_vertex:of,normal_fragment_begin:af,normal_fragment_maps:lf,normal_pars_fragment:cf,normal_pars_vertex:hf,normal_vertex:df,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:ff,clearcoat_normal_fragment_maps:pf,clearcoat_pars_fragment:mf,iridescence_pars_fragment:gf,opaque_fragment:xf,packing:Ef,premultiplied_alpha_fragment:yf,project_vertex:_f,dithering_fragment:vf,dithering_pars_fragment:bf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:Tf,shadowmap_pars_vertex:Rf,shadowmap_vertex:Af,shadowmask_pars_fragment:wf,skinbase_vertex:Cf,skinning_pars_vertex:If,skinning_vertex:Lf,skinnormal_vertex:Pf,specularmap_fragment:Of,specularmap_pars_fragment:Bf,tonemapping_fragment:Df,tonemapping_pars_fragment:Nf,transmission_fragment:kf,transmission_pars_fragment:Hf,uv_pars_fragment:Uf,uv_pars_vertex:Ff,uv_vertex:Gf,worldpos_vertex:zf,background_vert:Vf,background_frag:Wf,backgroundCube_vert:qf,backgroundCube_frag:Xf,cube_vert:Yf,cube_frag:Kf,depth_vert:Zf,depth_frag:$f,distanceRGBA_vert:Jf,distanceRGBA_frag:jf,equirect_vert:Qf,equirect_frag:ep,linedashed_vert:tp,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:sp,meshlambert_vert:rp,meshlambert_frag:op,meshmatcap_vert:ap,meshmatcap_frag:lp,meshnormal_vert:cp,meshnormal_frag:hp,meshphong_vert:dp,meshphong_frag:up,meshphysical_vert:fp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:gp,points_vert:xp,points_frag:Ep,shadow_vert:yp,shadow_frag:_p,sprite_vert:vp,sprite_frag:bp},ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},an={basic:{uniforms:Dt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Dt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Dt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Dt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Dt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Dt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Dt([ce.points,ce.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Dt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Dt([ce.common,ce.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Dt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Dt([ce.sprite,ce.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Dt([ce.common,ce.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Dt([ce.lights,ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};an.physical={uniforms:Dt([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Xs={r:0,b:0,g:0},Qn=new hn,Sp=new gt;function Mp(i,e,t,n,s,r,o){let a=new Ve(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function g(y){let _=!1,v=x(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),_=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,_){let v=x(_);v&&(v.isCubeTexture||v.mapping===Lr)?(h===void 0&&(h=new D(new U(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:qi(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qn.copy(_.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(Qn)),h.material.toneMapped=$e.getTransfer(v.colorSpace)!==ot,(u!==v||p!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,p=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new D(new Xi(2,2),new dn({name:"BackgroundMaterial",uniforms:qi(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=$e.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Xs,th(i)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:g,addToRenderList:f}}function Tp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(b,I,V,F,z){let J=!1,K=u(F,V,I);r!==K&&(r=K,c(r.object)),J=d(b,F,V,z),J&&x(b,F,V,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(b,I,V,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,V){let F=V.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let J=z[I.id];J===void 0&&(J={},z[I.id]=J);let K=J[F];return K===void 0&&(K=p(l()),J[F]=K),K}function p(b){let I=[],V=[],F=[];for(let z=0;z<t;z++)I[z]=0,V[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,I,V,F){let z=r.attributes,J=I.attributes,K=0,se=V.getAttributes();for(let Y in se)if(se[Y].location>=0){let de=z[Y],ve=J[Y];if(ve===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;K++}return r.attributesNum!==K||r.index!==F}function x(b,I,V,F){let z={},J=I.attributes,K=0,se=V.getAttributes();for(let Y in se)if(se[Y].location>=0){let de=J[Y];de===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),z[Y]=ve,K++}r.attributes=z,r.attributesNum=K,r.index=F}function g(){let b=r.newAttributes;for(let I=0,V=b.length;I<V;I++)b[I]=0}function f(b){m(b,0)}function m(b,I){let V=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;V[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),z[b]!==I&&(i.vertexAttribDivisor(b,I),z[b]=I)}function y(){let b=r.newAttributes,I=r.enabledAttributes;for(let V=0,F=I.length;V<F;V++)I[V]!==b[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function _(b,I,V,F,z,J,K){K===!0?i.vertexAttribIPointer(b,I,V,z,J):i.vertexAttribPointer(b,I,V,F,z,J)}function v(b,I,V,F){g();let z=F.attributes,J=V.getAttributes(),K=I.defaultAttributeValues;for(let se in J){let Y=J[se];if(Y.location>=0){let le=z[se];if(le===void 0&&(se==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),se==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),le!==void 0){let de=le.normalized,ve=le.itemSize,De=e.get(le);if(De===void 0)continue;let Je=De.buffer,$=De.type,ie=De.bytesPerElement,xe=$===i.INT||$===i.UNSIGNED_INT||le.gpuType===rl;if(le.isInterleavedBufferAttribute){let ne=le.data,Te=ne.stride,Pe=le.offset;if(ne.isInstancedInterleavedBuffer){for(let we=0;we<Y.locationSize;we++)m(Y.location+we,ne.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<Y.locationSize;we++)f(Y.location+we);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let we=0;we<Y.locationSize;we++)_(Y.location+we,ve/Y.locationSize,$,de,Te*ie,(Pe+ve/Y.locationSize*we)*ie,xe)}else{if(le.isInstancedBufferAttribute){for(let ne=0;ne<Y.locationSize;ne++)m(Y.location+ne,le.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ne=0;ne<Y.locationSize;ne++)f(Y.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let ne=0;ne<Y.locationSize;ne++)_(Y.location+ne,ve/Y.locationSize,$,de,ve*ie,ve/Y.locationSize*ne*ie,xe)}}else if(K!==void 0){let de=K[se];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(Y.location,de);break;case 3:i.vertexAttrib3fv(Y.location,de);break;case 4:i.vertexAttrib4fv(Y.location,de);break;default:i.vertexAttrib1fv(Y.location,de)}}}}y()}function O(){C();for(let b in n){let I=n[b];for(let V in I){let F=I[V];for(let z in F)h(F[z].object),delete F[z];delete I[V]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let V in I){let F=I[V];for(let z in F)h(F[z].object),delete F[z];delete I[V]}delete n[b.id]}function A(b){for(let I in n){let V=n[I];if(V[b.id]===void 0)continue;let F=V[b.id];for(let z in F)h(F[z].object),delete F[z];delete V[b.id]}}function C(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:f,disableUnusedAttributes:y}}function Rp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*p[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ap(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:O,maxSamples:w}}function wp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let x=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=h(x,p,_,d);for(let O=0;O!==_;++O)v[O]=t[O];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,x){let g=u!==null?u.length:0,f=null;if(g!==0){if(f=l.value,x!==!0||f===null){let m=d+g*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,v=d;_!==g;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}}function Cp(i){let e=new WeakMap;function t(o,a){return a===Ko?o.mapping=Ui:a===Zo&&(o.mapping=Fi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ko||a===Zo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ia(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vr=class extends yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oi=4,ac=[.125,.215,.35,.446,.526,.582],ii=20,Co=new vr,lc=new Ve,Io=null,Lo=0,Po=0,Oo=!1,ti=(1+Math.sqrt(5))/2,wi=1/ti,cc=[new P(-ti,wi,0),new P(ti,wi,0),new P(-wi,0,ti),new P(wi,0,ti),new P(0,ti,-wi),new P(0,ti,wi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],br=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Io,Lo,Po),this._renderer.xr.enabled=Oo,e.scissorTest=!1,Ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:vs,format:tn,colorSpace:Ji,depthBuffer:!1},s=hc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(r)),this._blurMaterial=Lp(r,e,t)}return s}_compileMaterial(e){let t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Co)}_sceneToCubeUV(e,t,n,s){let a=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(lc),h.toneMapping=Un,h.autoClear=!1;let d=new Be({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),x=new D(new U,d),g=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,g=!0):(d.color.copy(lc),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Ys(s,y*_,m>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ui||e.mapping===Fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new D(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ys(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Co)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cc[(s-r-1)%cc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new D(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ii-1),g=r/x,f=isFinite(r)?1+Math.floor(h*g):ii;f>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ii}`);let m=[],y=0;for(let A=0;A<ii;++A){let C=A/g,S=Math.exp(-C*C/2);m.push(S),A===0?y+=S:A<f&&(y+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=x,p.mipInt.value=_-n;let v=this._sizeLods[s],O=3*v*(s>_-Oi?s-_+Oi:0),w=4*(this._cubeSize-v);Ys(t,O,w,3*v,2*v),l.setRenderTarget(t),l.render(u,Co)}};function Ip(i){let e=[],t=[],n=[],s=i,r=i-Oi+1+ac.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Oi?l=ac[o-i+Oi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,g=3,f=2,m=1,y=new Float32Array(g*x*d),_=new Float32Array(f*x*d),v=new Float32Array(m*x*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,C=w>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,g*x*w),_.set(p,f*x*w);let b=[w,w,w,w,w,w];v.set(b,m*x*w)}let O=new Ot;O.setAttribute("position",new Wt(y,g)),O.setAttribute("uv",new Wt(_,f)),O.setAttribute("faceIndex",new Wt(v,m)),e.push(O),s>Oi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hc(i,e,t){let n=new An(i,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ys(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lp(i,e,t){let n=new Float32Array(ii),s=new P(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function dc(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function uc(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function dl(){return`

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
	`}function Pp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ko||l===Zo,h=l===Ui||l===Fi;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new br(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new br(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Op(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bp(i,e,t,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);for(let x in p.morphAttributes){let g=p.morphAttributes[x];for(let f=0,m=g.length;f<m;f++)e.remove(g[f])}p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let x in p)e.update(p[x],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let x in d){let g=d[x];for(let f=0,m=g.length;f<m;f++)e.update(g[f],i.ARRAY_BUFFER)}}function c(u){let p=[],d=u.index,x=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let _=0,v=y.length;_<v;_+=3){let O=y[_+0],w=y[_+1],A=y[_+2];p.push(O,w,w,A,A,O)}}else if(x!==void 0){let y=x.array;g=x.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let O=_+0,w=_+1,A=_+2;p.push(O,w,w,A,A,O)}}else return;let f=new(Qc(p)?Er:xr)(p,1);f.version=g;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Dp(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,p*o,x),t.update(d,n,x))}function h(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,x);let f=0;for(let m=0;m<x;m++)f+=d[m];t.update(f,n,1)}function u(p,d,x,g){if(x===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p.length;m++)c(p[m]/o,d[m],g[m]);else{f.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,g,0,x);let m=0;for(let y=0;y<x;y++)m+=d[y]*g[y];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Np(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kp(i,e,t){let n=new WeakMap,s=new Et;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let v=a.attributes.position.count*_,O=1;v>e.maxTextureSize&&(O=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*O*4*u),A=new pr(w,v,O,u);A.type=Sn,A.needsUpdate=!0;let C=_*4;for(let b=0;b<u;b++){let I=f[b],V=m[b],F=y[b],z=v*O*4*b;for(let J=0;J<I.count;J++){let K=J*C;d===!0&&(s.fromBufferAttribute(I,J),w[z+K+0]=s.x,w[z+K+1]=s.y,w[z+K+2]=s.z,w[z+K+3]=0),x===!0&&(s.fromBufferAttribute(V,J),w[z+K+4]=s.x,w[z+K+5]=s.y,w[z+K+6]=s.z,w[z+K+7]=0),g===!0&&(s.fromBufferAttribute(F,J),w[z+K+8]=s.x,w[z+K+9]=s.y,w[z+K+10]=s.z,w[z+K+11]=F.itemSize===4?s.w:1)}}p={count:u,texture:A,size:new We(v,O)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Hp(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Sr=class extends Nt{constructor(e,t,n,s,r,o,a,l,c,h=Di){if(h!==Di&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Di&&(n=oi),n===void 0&&h===Vi&&(n=zi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mt,this.minFilter=l!==void 0?l:mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ih=new Nt,fc=new Sr(1,1),sh=new pr,rh=new wa,oh=new _r,pc=[],mc=[],gc=new Float32Array(16),xc=new Float32Array(9),Ec=new Float32Array(4);function ji(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pc[s];if(r===void 0&&(r=new Float32Array(s),pc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Or(i,e){let t=mc[e];t===void 0&&(t=new Int32Array(e),mc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Up(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function Gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function Vp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(bt(t,n))return;Ec.set(n),i.uniformMatrix2fv(this.addr,!1,Ec),St(t,n)}}function Wp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(bt(t,n))return;xc.set(n),i.uniformMatrix3fv(this.addr,!1,xc),St(t,n)}}function qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(bt(t,n))return;gc.set(n),i.uniformMatrix4fv(this.addr,!1,gc),St(t,n)}}function Xp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function $p(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function Qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fc.compareFunction=jc,r=fc):r=ih,t.setTexture2D(e||r,s)}function tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rh,s)}function nm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||oh,s)}function im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sh,s)}function sm(i){switch(i){case 5126:return Up;case 35664:return Fp;case 35665:return Gp;case 35666:return zp;case 35674:return Vp;case 35675:return Wp;case 35676:return qp;case 5124:case 35670:return Xp;case 35667:case 35671:return Yp;case 35668:case 35672:return Kp;case 35669:case 35673:return Zp;case 5125:return $p;case 36294:return Jp;case 36295:return jp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}function rm(i,e){i.uniform1fv(this.addr,e)}function om(i,e){let t=ji(e,this.size,2);i.uniform2fv(this.addr,t)}function am(i,e){let t=ji(e,this.size,3);i.uniform3fv(this.addr,t)}function lm(i,e){let t=ji(e,this.size,4);i.uniform4fv(this.addr,t)}function cm(i,e){let t=ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hm(i,e){let t=ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dm(i,e){let t=ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function um(i,e){i.uniform1iv(this.addr,e)}function fm(i,e){i.uniform2iv(this.addr,e)}function pm(i,e){i.uniform3iv(this.addr,e)}function mm(i,e){i.uniform4iv(this.addr,e)}function gm(i,e){i.uniform1uiv(this.addr,e)}function xm(i,e){i.uniform2uiv(this.addr,e)}function Em(i,e){i.uniform3uiv(this.addr,e)}function ym(i,e){i.uniform4uiv(this.addr,e)}function _m(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ih,r[o])}function vm(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rh,r[o])}function bm(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||oh,r[o])}function Sm(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sh,r[o])}function Mm(i){switch(i){case 5126:return rm;case 35664:return om;case 35665:return am;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return dm;case 5124:case 35670:return um;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return xm;case 36295:return Em;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Sm}}var La=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sm(t.type)}},Pa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mm(t.type)}},Oa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bo=/(\w+)(\])?(\[|\.)?/g;function yc(i,e){i.seq.push(e),i.map[e.id]=e}function Tm(i,e,t){let n=i.name,s=n.length;for(Bo.lastIndex=0;;){let r=Bo.exec(n),o=Bo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yc(t,c===void 0?new La(a,i,e):new Pa(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Oa(a),yc(t,u)),t=u}}}var ki=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Tm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _c(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rm=37297,Am=0;function wm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vc=new ze;function Cm(i){$e._getMatrix(vc,$e.workingColorSpace,i);let e=`mat3( ${vc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+wm(i.getShaderSource(e),o)}else return s}function Im(i,e){let t=Cm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lm(i,e){let t;switch(e){case td:t="Linear";break;case nd:t="Reinhard";break;case id:t="Cineon";break;case sd:t="ACESFilmic";break;case od:t="AgX";break;case ad:t="Neutral";break;case rd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ks=new P;function Pm(){$e.getLuminanceCoefficients(Ks);let i=Ks.x.toFixed(4),e=Ks.y.toFixed(4),t=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function Bm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ps(i){return i!==""}function Sc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(i){return i.replace(Nm,Hm)}var km=new Map;function Hm(i,e){let t=Ye[e];if(t===void 0){let n=km.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ba(t)}var Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tc(i){return i.replace(Um,Fm)}function Fm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Gm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(e="SHADOWMAP_TYPE_VSM"),e}function zm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Fi:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fi:e="ENVMAP_MODE_REFRACTION";break}return e}function Wm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sl:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case ed:e="ENVMAP_BLENDING_ADD";break}return e}function qm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Xm(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gm(t),c=zm(t),h=Vm(t),u=Wm(t),p=qm(t),d=Om(t),x=Bm(r),g=s.createProgram(),f,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ps).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ps).join(`
`),m.length>0&&(m+=`
`)):(f=[Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),m=[Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Un?Lm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Im("linearToOutputTexel",t.outputColorSpace),Pm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ps).join(`
`)),o=Ba(o),o=Sc(o,t),o=Mc(o,t),a=Ba(a),a=Sc(a,t),a=Mc(a,t),o=Tc(o),a=Tc(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+f+o,v=y+m+a,O=_c(s,s.VERTEX_SHADER,_),w=_c(s,s.FRAGMENT_SHADER,v);s.attachShader(g,O),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(g).trim(),F=s.getShaderInfoLog(O).trim(),z=s.getShaderInfoLog(w).trim(),J=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,O,w);else{let se=bc(s,O,"vertex"),Y=bc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+se+`
`+Y)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||z==="")&&(K=!1);K&&(I.diagnostics={runnable:J,programLog:V,vertexShader:{log:F,prefix:f},fragmentShader:{log:z,prefix:m}})}s.deleteShader(O),s.deleteShader(w),C=new ki(s,g),S=Dm(s,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,Rm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Am++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=O,this.fragmentShader=w,this}var Ym=0,Da=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Na(e),t.set(e,n)),n}},Na=class{constructor(e){this.id=Ym++,this.code=e,this.usedTimes=0}};function Km(i,e,t,n,s,r,o){let a=new gr,l=new Da,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function f(S,b,I,V,F){let z=V.fog,J=F.geometry,K=S.isMeshStandardMaterial?V.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||K),Y=se&&se.mapping===Lr?se.image.height:null,le=x[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let de=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ve=de!==void 0?de.length:0,De=0;J.morphAttributes.position!==void 0&&(De=1),J.morphAttributes.normal!==void 0&&(De=2),J.morphAttributes.color!==void 0&&(De=3);let Je,$,ie,xe;if(le){let nt=an[le];Je=nt.vertexShader,$=nt.fragmentShader}else Je=S.vertexShader,$=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),xe=l.getFragmentShaderID(S);let ne=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,st=!!S.map,Le=!!S.matcap,He=!!se,B=!!S.aoMap,_t=!!S.lightMap,Ue=!!S.bumpMap,qe=!!S.normalMap,Ce=!!S.displacementMap,rt=!!S.emissiveMap,Ie=!!S.metalnessMap,R=!!S.roughnessMap,M=S.anisotropy>0,W=S.clearcoat>0,Q=S.dispersion>0,te=S.iridescence>0,j=S.sheen>0,Re=S.transmission>0,fe=M&&!!S.anisotropyMap,Ee=W&&!!S.clearcoatMap,Ze=W&&!!S.clearcoatNormalMap,re=W&&!!S.clearcoatRoughnessMap,ye=te&&!!S.iridescenceMap,Oe=te&&!!S.iridescenceThicknessMap,Ne=j&&!!S.sheenColorMap,_e=j&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,Xe=!!S.specularColorMap,ct=!!S.specularIntensityMap,N=Re&&!!S.transmissionMap,ue=Re&&!!S.thicknessMap,Z=!!S.gradientMap,ee=!!S.alphaMap,ge=S.alphaTest>0,pe=!!S.alphaHash,Fe=!!S.extensions,xt=Un;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(xt=i.toneMapping);let wt={shaderID:le,shaderType:S.type,shaderName:S.name,vertexShader:Je,fragmentShader:$,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:xe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ji,alphaToCoverage:!!S.alphaToCoverage,map:st,matcap:Le,envMap:He,envMapMode:He&&se.mapping,envMapCubeUVHeight:Y,aoMap:B,lightMap:_t,bumpMap:Ue,normalMap:qe,displacementMap:p&&Ce,emissiveMap:rt,normalMapObjectSpace:qe&&S.normalMapType===dd,normalMapTangentSpace:qe&&S.normalMapType===Jc,metalnessMap:Ie,roughnessMap:R,anisotropy:M,anisotropyMap:fe,clearcoat:W,clearcoatMap:Ee,clearcoatNormalMap:Ze,clearcoatRoughnessMap:re,dispersion:Q,iridescence:te,iridescenceMap:ye,iridescenceThicknessMap:Oe,sheen:j,sheenColorMap:Ne,sheenRoughnessMap:_e,specularMap:Ke,specularColorMap:Xe,specularIntensityMap:ct,transmission:Re,transmissionMap:N,thicknessMap:ue,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Bi&&S.alphaToCoverage===!1,alphaMap:ee,alphaTest:ge,alphaHash:pe,combine:S.combine,mapUv:st&&g(S.map.channel),aoMapUv:B&&g(S.aoMap.channel),lightMapUv:_t&&g(S.lightMap.channel),bumpMapUv:Ue&&g(S.bumpMap.channel),normalMapUv:qe&&g(S.normalMap.channel),displacementMapUv:Ce&&g(S.displacementMap.channel),emissiveMapUv:rt&&g(S.emissiveMap.channel),metalnessMapUv:Ie&&g(S.metalnessMap.channel),roughnessMapUv:R&&g(S.roughnessMap.channel),anisotropyMapUv:fe&&g(S.anisotropyMap.channel),clearcoatMapUv:Ee&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(S.sheenRoughnessMap.channel),specularMapUv:Ke&&g(S.specularMap.channel),specularColorMapUv:Xe&&g(S.specularColorMap.channel),specularIntensityMapUv:ct&&g(S.specularIntensityMap.channel),transmissionMapUv:N&&g(S.transmissionMap.channel),thicknessMapUv:ue&&g(S.thicknessMap.channel),alphaMapUv:ee&&g(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(qe||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(st||ee),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:De,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:st&&S.map.isVideoTexture===!0&&$e.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:rt&&S.emissiveMap.isVideoTexture===!0&&$e.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===Ft,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(b,S),_(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let b=x[S.type],I;if(b){let V=an[b];I=kd.clone(V.uniforms)}else I=S.uniforms;return I}function O(S,b){let I;for(let V=0,F=h.length;V<F;V++){let z=h[V];if(z.cacheKey===b){I=z,++I.usedTimes;break}}return I===void 0&&(I=new Xm(i,b,S,r),h.push(I)),I}function w(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function C(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:O,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function Zm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $m(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ac(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,p,d,x,g,f){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:f},i[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=d,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=g,m.group=f),e++,m}function a(u,p,d,x,g,f){let m=o(u,p,d,x,g,f);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,p,d,x,g,f){let m=o(u,p,d,x,g,f);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,p){t.length>1&&t.sort(u||$m),n.length>1&&n.sort(p||Ac),s.length>1&&s.sort(p||Ac)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jm(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new wc,i.set(n,[o])):s>=r.length?(o=new wc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ve};break;case"SpotLight":t={position:new P,direction:new P,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Qm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e0=0;function t0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n0(i){let e=new jm,t=Qm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new gt,o=new gt;function a(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,x=0,g=0,f=0,m=0,y=0,_=0,v=0,O=0,w=0,A=0;c.sort(t0);for(let S=0,b=c.length;S<b;S++){let I=c[S],V=I.color,F=I.intensity,z=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*F,u+=V.g*F,p+=V.b*F;else if(I.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(I.sh.coefficients[K],F);A++}else if(I.isDirectionalLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let se=I.shadow,Y=t.get(I);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=K,d++}else if(I.isSpotLight){let K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(V).multiplyScalar(F),K.distance=z,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[g]=K;let se=I.shadow;if(I.map&&(n.spotLightMap[O]=I.map,O++,se.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[g]=se.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=J,v++}g++}else if(I.isRectAreaLight){let K=e.get(I);K.color.copy(V).multiplyScalar(F),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[f]=K,f++}else if(I.isPointLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let se=I.shadow,Y=t.get(I);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,Y.shadowCameraNear=se.camera.near,Y.shadowCameraFar=se.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=J,n.pointShadowMatrix[x]=I.shadow.matrix,_++}n.point[x]=K,x++}else if(I.isHemisphereLight){let K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(F),K.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[m]=K,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==f||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==O||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=f,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+O-w,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=d,C.pointLength=x,C.spotLength=g,C.rectAreaLength=f,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=O,C.numLightProbes=A,n.version=e0++)}function l(c,h){let u=0,p=0,d=0,x=0,g=0,f=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),d++}else if(_.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:n}}function Cc(i){let e=new n0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function i0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cc(i),e.set(s,[a])):r>=o.length?(a=new Cc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ka=class extends wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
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
}`;function o0(i,e,t){let n=new xs,s=new We,r=new We,o=new Et,a=new ka({depthPacking:hd}),l=new Ha,c={},h=t.maxTextureSize,u={[Gn]:Ft,[Ft]:Gn,[en]:en},p=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:s0,fragmentShader:r0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new D(x,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let m=this.type;this.render=function(w,A,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Hn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=m!==_n&&this.type===_n,z=m===_n&&this.type!==_n;for(let J=0,K=w.length;J<K;J++){let se=w[J],Y=se.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let le=Y.getFrameExtents();if(s.multiply(le),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,Y.mapSize.y=r.y)),Y.map===null||F===!0||z===!0){let ve=this.type!==_n?{minFilter:mt,magFilter:mt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new An(s.x,s.y,ve),Y.map.texture.name=se.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let de=Y.getViewportCount();for(let ve=0;ve<de;ve++){let De=Y.getViewport(ve);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),V.viewport(o),Y.updateMatrices(se,ve),n=Y.getFrustum(),v(A,C,Y.camera,se,this.type)}Y.isPointLightShadow!==!0&&this.type===_n&&y(Y,C),Y.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(S,b,I)};function y(w,A){let C=e.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new An(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,C,p,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,C,d,g,null)}function _(w,A,C,S){let b=null,I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=b.uuid,F=A.uuid,z=c[V];z===void 0&&(z={},c[V]=z);let J=z[F];J===void 0&&(J=b.clone(),z[F]=J,A.addEventListener("dispose",O)),b=J}if(b.visible=A.visible,b.wireframe=A.wireframe,S===_n?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=i.properties.get(b);V.light=C}return b}function v(w,A,C,S,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===_n)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let F=e.update(w),z=w.material;if(Array.isArray(z)){let J=F.groups;for(let K=0,se=J.length;K<se;K++){let Y=J[K],le=z[Y.materialIndex];if(le&&le.visible){let de=_(w,le,S,b);w.onBeforeShadow(i,w,A,C,F,de,Y),i.renderBufferDirect(C,null,F,de,w,Y),w.onAfterShadow(i,w,A,C,F,de,Y)}}}else if(z.visible){let J=_(w,z,S,b);w.onBeforeShadow(i,w,A,C,F,J,null),i.renderBufferDirect(C,null,F,J,w,null),w.onAfterShadow(i,w,A,C,F,J,null)}}let V=w.children;for(let F=0,z=V.length;F<z;F++)v(V[F],A,C,S,b)}function O(w){w.target.removeEventListener("dispose",O);for(let C in c){let S=c[C],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var a0={[Go]:zo,[Vo]:Xo,[Wo]:Yo,[Hi]:qo,[zo]:Go,[Xo]:Vo,[Yo]:Wo,[qo]:Hi};function l0(i,e){function t(){let N=!1,ue=new Et,Z=null,ee=new Et(0,0,0,0);return{setMask:function(ge){Z!==ge&&!N&&(i.colorMask(ge,ge,ge,ge),Z=ge)},setLocked:function(ge){N=ge},setClear:function(ge,pe,Fe,xt,wt){wt===!0&&(ge*=xt,pe*=xt,Fe*=xt),ue.set(ge,pe,Fe,xt),ee.equals(ue)===!1&&(i.clearColor(ge,pe,Fe,xt),ee.copy(ue))},reset:function(){N=!1,Z=null,ee.set(-1,0,0,0)}}}function n(){let N=!1,ue=!1,Z=null,ee=null,ge=null;return{setReversed:function(pe){if(ue!==pe){let Fe=e.get("EXT_clip_control");ue?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);let xt=ge;ge=null,this.setClear(xt)}ue=pe},getReversed:function(){return ue},setTest:function(pe){pe?ne(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(pe){Z!==pe&&!N&&(i.depthMask(pe),Z=pe)},setFunc:function(pe){if(ue&&(pe=a0[pe]),ee!==pe){switch(pe){case Go:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=pe}},setLocked:function(pe){N=pe},setClear:function(pe){ge!==pe&&(ue&&(pe=1-pe),i.clearDepth(pe),ge=pe)},reset:function(){N=!1,Z=null,ee=null,ge=null,ue=!1}}}function s(){let N=!1,ue=null,Z=null,ee=null,ge=null,pe=null,Fe=null,xt=null,wt=null;return{setTest:function(nt){N||(nt?ne(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(nt){ue!==nt&&!N&&(i.stencilMask(nt),ue=nt)},setFunc:function(nt,Zt,fn){(Z!==nt||ee!==Zt||ge!==fn)&&(i.stencilFunc(nt,Zt,fn),Z=nt,ee=Zt,ge=fn)},setOp:function(nt,Zt,fn){(pe!==nt||Fe!==Zt||xt!==fn)&&(i.stencilOp(nt,Zt,fn),pe=nt,Fe=Zt,xt=fn)},setLocked:function(nt){N=nt},setClear:function(nt){wt!==nt&&(i.clearStencil(nt),wt=nt)},reset:function(){N=!1,ue=null,Z=null,ee=null,ge=null,pe=null,Fe=null,xt=null,wt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],x=null,g=!1,f=null,m=null,y=null,_=null,v=null,O=null,w=null,A=new Ve(0,0,0),C=0,S=!1,b=null,I=null,V=null,F=null,z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,se=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=se>=1):Y.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=se>=2);let le=null,de={},ve=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Je=new Et().fromArray(ve),$=new Et().fromArray(De);function ie(N,ue,Z,ee){let ge=new Uint8Array(4),pe=i.createTexture();i.bindTexture(N,pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Z;Fe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ue+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return pe}let xe={};xe[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Hi),Ue(!1),qe(Pl),ne(i.CULL_FACE),B(Hn);function ne(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Te(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Pe(N,ue){return u[N]!==ue?(i.bindFramebuffer(N,ue),u[N]=ue,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function we(N,ue){let Z=d,ee=!1;if(N){Z=p.get(ue),Z===void 0&&(Z=[],p.set(ue,Z));let ge=N.textures;if(Z.length!==ge.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Fe=ge.length;pe<Fe;pe++)Z[pe]=i.COLOR_ATTACHMENT0+pe;Z.length=ge.length,ee=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Z)}function st(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Le={[ni]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};Le[Hh]=i.MIN,Le[Uh]=i.MAX;let He={[Fh]:i.ZERO,[Gh]:i.ONE,[zh]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[qh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function B(N,ue,Z,ee,ge,pe,Fe,xt,wt,nt){if(N===Hn){g===!0&&(Te(i.BLEND),g=!1);return}if(g===!1&&(ne(i.BLEND),g=!0),N!==Dh){if(N!==f||nt!==S){if((m!==ni||v!==ni)&&(i.blendEquation(i.FUNC_ADD),m=ni,v=ni),nt)switch(N){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,O=null,w=null,A.set(0,0,0),C=0,f=N,S=nt}return}ge=ge||ue,pe=pe||Z,Fe=Fe||ee,(ue!==m||ge!==v)&&(i.blendEquationSeparate(Le[ue],Le[ge]),m=ue,v=ge),(Z!==y||ee!==_||pe!==O||Fe!==w)&&(i.blendFuncSeparate(He[Z],He[ee],He[pe],He[Fe]),y=Z,_=ee,O=pe,w=Fe),(xt.equals(A)===!1||wt!==C)&&(i.blendColor(xt.r,xt.g,xt.b,wt),A.copy(xt),C=wt),f=N,S=!1}function _t(N,ue){N.side===en?Te(i.CULL_FACE):ne(i.CULL_FACE);let Z=N.side===Ft;ue&&(Z=!Z),Ue(Z),N.blending===Bi&&N.transparent===!1?B(Hn):B(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ee=N.stencilWrite;a.setTest(ee),ee&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function qe(N){N!==Ph?(ne(i.CULL_FACE),N!==I&&(N===Pl?i.cullFace(i.BACK):N===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),I=N}function Ce(N){N!==V&&(K&&i.lineWidth(N),V=N)}function rt(N,ue,Z){N?(ne(i.POLYGON_OFFSET_FILL),(F!==ue||z!==Z)&&(i.polygonOffset(ue,Z),F=ue,z=Z)):Te(i.POLYGON_OFFSET_FILL)}function Ie(N){N?ne(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function R(N){N===void 0&&(N=i.TEXTURE0+J-1),le!==N&&(i.activeTexture(N),le=N)}function M(N,ue,Z){Z===void 0&&(le===null?Z=i.TEXTURE0+J-1:Z=le);let ee=de[Z];ee===void 0&&(ee={type:void 0,texture:void 0},de[Z]=ee),(ee.type!==N||ee.texture!==ue)&&(le!==Z&&(i.activeTexture(Z),le=Z),i.bindTexture(N,ue||xe[N]),ee.type=N,ee.texture=ue)}function W(){let N=de[le];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(N){Je.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Je.copy(N))}function _e(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function Ke(N,ue){let Z=c.get(ue);Z===void 0&&(Z=new WeakMap,c.set(ue,Z));let ee=Z.get(N);ee===void 0&&(ee=i.getUniformBlockIndex(ue,N.name),Z.set(N,ee))}function Xe(N,ue){let ee=c.get(ue).get(N);l.get(ue)!==ee&&(i.uniformBlockBinding(ue,ee,N.__bindingPointIndex),l.set(ue,ee))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,de={},u={},p=new WeakMap,d=[],x=null,g=!1,f=null,m=null,y=null,_=null,v=null,O=null,w=null,A=new Ve(0,0,0),C=0,S=!1,b=null,I=null,V=null,F=null,z=null,Je.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Te,bindFramebuffer:Pe,drawBuffers:we,useProgram:st,setBlending:B,setMaterial:_t,setFlipSided:Ue,setCullFace:qe,setLineWidth:Ce,setPolygonOffset:rt,setScissorTest:Ie,activeTexture:R,bindTexture:M,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:ye,texImage3D:Oe,updateUBOMapping:Ke,uniformBlockBinding:Xe,texStorage2D:Ze,texStorage3D:re,texSubImage2D:j,texSubImage3D:Re,compressedTexSubImage2D:fe,compressedTexSubImage3D:Ee,scissor:Ne,viewport:_e,reset:ct}}function Ic(i,e,t,n){let s=c0(n);switch(t){case Wc:return i*e;case Xc:return i*e;case Yc:return i*e*2;case Kc:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Zc:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case qc:return i*e*3/s.components*s.byteLength;case tn:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case or:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:case ea:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lr:case Ea:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $c:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(i){switch(i){case Rn:case Gc:return{byteLength:1,components:1};case gs:case zc:case vs:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case oi:case rl:case Sn:return{byteLength:4,components:1};case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function h0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,M){return d?new OffscreenCanvas(R,M):ur("canvas")}function g(R,M,W){let Q=1,te=Ie(R);if((te.width>W||te.height>W)&&(Q=W/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(Q*te.width),Re=Math.floor(Q*te.height);u===void 0&&(u=x(j,Re));let fe=M?x(j,Re):u;return fe.width=j,fe.height=Re,fe.getContext("2d").drawImage(R,0,0,j,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Re+")."),fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function f(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,M,W,Q,te=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),M===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),M===i.RGBA){let Re=te?Pr:$e.getTransfer(Q);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Re===ot?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(R,M){let W;return R?M===null||M===oi||M===zi?W=i.DEPTH24_STENCIL8:M===Sn?W=i.DEPTH32F_STENCIL8:M===gs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===oi||M===zi?W=i.DEPTH_COMPONENT24:M===Sn?W=i.DEPTH_COMPONENT32F:M===gs&&(W=i.DEPTH_COMPONENT16),W}function O(R,M){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==mt&&R.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){let M=R.target;M.removeEventListener("dispose",w),C(M),M.isVideoTexture&&h.delete(M)}function A(R){let M=R.target;M.removeEventListener("dispose",A),b(M)}function C(R){let M=n.get(R);if(M.__webglInit===void 0)return;let W=R.source,Q=p.get(W);if(Q){let te=Q[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(R),Object.keys(Q).length===0&&p.delete(W)}n.remove(R)}function S(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let W=R.source,Q=p.get(W);delete Q[M.__cacheKey],o.memory.textures--}function b(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let te=0;te<M.__webglFramebuffer[Q].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[Q][te]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=R.textures;for(let Q=0,te=W.length;Q<te;Q++){let j=n.get(W[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[Q])}n.remove(R)}let I=0;function V(){I=0}function F(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function z(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function J(R,M){let W=n.get(R);if(R.isVideoTexture&&Ce(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,R,M);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function K(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function se(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function Y(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){ie(W,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let le={[Gi]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},de={[mt]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},ve={[ud]:i.NEVER,[Ed]:i.ALWAYS,[fd]:i.LESS,[jc]:i.LEQUAL,[pd]:i.EQUAL,[xd]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function De(R,M){if(M.type===Sn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===ro||M.magFilter===ws||M.magFilter===ri||M.minFilter===cn||M.minFilter===ro||M.minFilter===ws||M.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,le[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,le[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,le[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,de[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,de[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mt||M.minFilter!==ws&&M.minFilter!==ri||M.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Je(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",w));let Q=M.source,te=p.get(Q);te===void 0&&(te={},p.set(Q,te));let j=z(M);if(j!==R.__cacheKey){te[j]===void 0&&(te[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[j].usedTimes++;let Re=te[R.__cacheKey];Re!==void 0&&(te[R.__cacheKey].usedTimes--,Re.usedTimes===0&&S(M)),R.__cacheKey=j,R.__webglTexture=te[j].texture}return W}function $(R,M,W){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let te=Je(R,M),j=M.source;t.bindTexture(Q,R.__webglTexture,i.TEXTURE0+W);let Re=n.get(j);if(j.version!==Re.__version||te===!0){t.activeTexture(i.TEXTURE0+W);let fe=$e.getPrimaries($e.workingColorSpace),Ee=M.colorSpace===kn?null:$e.getPrimaries(M.colorSpace),Ze=M.colorSpace===kn||fe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let re=g(M.image,!1,s.maxTextureSize);re=rt(M,re);let ye=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),Ne=_(M.internalFormat,ye,Oe,M.colorSpace,M.isVideoTexture);De(Q,M);let _e,Ke=M.mipmaps,Xe=M.isVideoTexture!==!0,ct=Re.__version===void 0||te===!0,N=j.dataReady,ue=O(M,re);if(M.isDepthTexture)Ne=v(M.format===Vi,M.type),ct&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,Ne,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ne,re.width,re.height,0,ye,Oe,null));else if(M.isDataTexture)if(Ke.length>0){Xe&&ct&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,Ke[0].width,Ke[0].height);for(let Z=0,ee=Ke.length;Z<ee;Z++)_e=Ke[Z],Xe?N&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,_e.width,_e.height,ye,Oe,_e.data):t.texImage2D(i.TEXTURE_2D,Z,Ne,_e.width,_e.height,0,ye,Oe,_e.data);M.generateMipmaps=!1}else Xe?(ct&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,re.width,re.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,ye,Oe,re.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,re.width,re.height,0,ye,Oe,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Xe&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ne,Ke[0].width,Ke[0].height,re.depth);for(let Z=0,ee=Ke.length;Z<ee;Z++)if(_e=Ke[Z],M.format!==tn)if(ye!==null)if(Xe){if(N)if(M.layerUpdates.size>0){let ge=Ic(_e.width,_e.height,M.format,M.type);for(let pe of M.layerUpdates){let Fe=_e.data.subarray(pe*ge/_e.data.BYTES_PER_ELEMENT,(pe+1)*ge/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,pe,_e.width,_e.height,1,ye,Fe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,_e.width,_e.height,re.depth,ye,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ne,_e.width,_e.height,re.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,_e.width,_e.height,re.depth,ye,Oe,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ne,_e.width,_e.height,re.depth,0,ye,Oe,_e.data)}else{Xe&&ct&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,Ke[0].width,Ke[0].height);for(let Z=0,ee=Ke.length;Z<ee;Z++)_e=Ke[Z],M.format!==tn?ye!==null?Xe?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,_e.width,_e.height,ye,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ne,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?N&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,_e.width,_e.height,ye,Oe,_e.data):t.texImage2D(i.TEXTURE_2D,Z,Ne,_e.width,_e.height,0,ye,Oe,_e.data)}else if(M.isDataArrayTexture)if(Xe){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ne,re.width,re.height,re.depth),N)if(M.layerUpdates.size>0){let Z=Ic(re.width,re.height,M.format,M.type);for(let ee of M.layerUpdates){let ge=re.data.subarray(ee*Z/re.data.BYTES_PER_ELEMENT,(ee+1)*Z/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,ye,Oe,ge)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,re.width,re.height,re.depth,0,ye,Oe,re.data);else if(M.isData3DTexture)Xe?(ct&&t.texStorage3D(i.TEXTURE_3D,ue,Ne,re.width,re.height,re.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,re.width,re.height,re.depth,0,ye,Oe,re.data);else if(M.isFramebufferTexture){if(ct)if(Xe)t.texStorage2D(i.TEXTURE_2D,ue,Ne,re.width,re.height);else{let Z=re.width,ee=re.height;for(let ge=0;ge<ue;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ne,Z,ee,0,ye,Oe,null),Z>>=1,ee>>=1}}else if(Ke.length>0){if(Xe&&ct){let Z=Ie(Ke[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ne,Z.width,Z.height)}for(let Z=0,ee=Ke.length;Z<ee;Z++)_e=Ke[Z],Xe?N&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ye,Oe,_e):t.texImage2D(i.TEXTURE_2D,Z,Ne,ye,Oe,_e);M.generateMipmaps=!1}else if(Xe){if(ct){let Z=Ie(re);t.texStorage2D(i.TEXTURE_2D,ue,Ne,Z.width,Z.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,Ne,ye,Oe,re);f(M)&&m(Q),Re.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ie(R,M,W){if(M.image.length!==6)return;let Q=Je(R,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let j=n.get(te);if(te.version!==j.__version||Q===!0){t.activeTexture(i.TEXTURE0+W);let Re=$e.getPrimaries($e.workingColorSpace),fe=M.colorSpace===kn?null:$e.getPrimaries(M.colorSpace),Ee=M.colorSpace===kn||Re===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!Ze&&!re?ye[ee]=g(M.image[ee],!0,s.maxCubemapSize):ye[ee]=re?M.image[ee].image:M.image[ee],ye[ee]=rt(M,ye[ee]);let Oe=ye[0],Ne=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),Ke=_(M.internalFormat,Ne,_e,M.colorSpace),Xe=M.isVideoTexture!==!0,ct=j.__version===void 0||Q===!0,N=te.dataReady,ue=O(M,Oe);De(i.TEXTURE_CUBE_MAP,M);let Z;if(Ze){Xe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ke,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){Z=ye[ee].mipmaps;for(let ge=0;ge<Z.length;ge++){let pe=Z[ge];M.format!==tn?Ne!==null?Xe?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,pe.width,pe.height,Ne,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,Ke,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,pe.width,pe.height,Ne,_e,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,Ke,pe.width,pe.height,0,Ne,_e,pe.data)}}}else{if(Z=M.mipmaps,Xe&&ct){Z.length>0&&ue++;let ee=Ie(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){Xe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,Ne,_e,ye[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,ye[ee].width,ye[ee].height,0,Ne,_e,ye[ee].data);for(let ge=0;ge<Z.length;ge++){let Fe=Z[ge].image[ee].image;Xe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Fe.width,Fe.height,Ne,_e,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,Ke,Fe.width,Fe.height,0,Ne,_e,Fe.data)}}else{Xe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ne,_e,ye[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,Ne,_e,ye[ee]);for(let ge=0;ge<Z.length;ge++){let pe=Z[ge];Xe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Ne,_e,pe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,Ke,Ne,_e,pe.image[ee])}}}f(M)&&m(i.TEXTURE_CUBE_MAP),j.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function xe(R,M,W,Q,te,j){let Re=r.convert(W.format,W.colorSpace),fe=r.convert(W.type),Ee=_(W.internalFormat,Re,fe,W.colorSpace),Ze=n.get(M),re=n.get(W);if(re.__renderTarget=M,!Ze.__hasExternalTextures){let ye=Math.max(1,M.width>>j),Oe=Math.max(1,M.height>>j);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,j,Ee,ye,Oe,M.depth,0,Re,fe,null):t.texImage2D(te,j,Ee,ye,Oe,0,Re,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),qe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,te,re.__webglTexture,0,Ue(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,te,re.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(R,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let Q=M.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,j=v(M.stencilBuffer,te),Re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=Ue(M);qe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,j,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,R)}else{let Q=M.textures;for(let te=0;te<Q.length;te++){let j=Q[te],Re=r.convert(j.format,j.colorSpace),fe=r.convert(j.type),Ee=_(j.internalFormat,Re,fe,j.colorSpace),Ze=Ue(M);W&&qe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ee,M.width,M.height):qe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let te=Q.__webglTexture,j=Ue(M);if(M.depthTexture.format===Di)qe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===Vi)qe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Pe(R){let M=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Q}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Te(M.__webglFramebuffer,R)}else if(W){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),ne(M.__webglDepthbuffer[Q],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ne(M.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(R,M,W){let Q=n.get(R);M!==void 0&&xe(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Pe(R)}function st(R){let M=R.texture,W=n.get(R),Q=n.get(M);R.addEventListener("dispose",A);let te=R.textures,j=R.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[fe]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)W.__webglFramebuffer[fe][Ee]=i.createFramebuffer()}else W.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)W.__webglFramebuffer[fe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Re)for(let fe=0,Ee=te.length;fe<Ee;fe++){let Ze=n.get(te[fe]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&qe(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let fe=0;fe<te.length;fe++){let Ee=te[fe];W.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[fe]);let Ze=r.convert(Ee.format,Ee.colorSpace),re=r.convert(Ee.type),ye=_(Ee.internalFormat,Ze,re,Ee.colorSpace,R.isXRRenderTarget===!0),Oe=Ue(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,W.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),De(i.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)xe(W.__webglFramebuffer[fe][Ee],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee);else xe(W.__webglFramebuffer[fe],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);f(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,Ee=te.length;fe<Ee;fe++){let Ze=te[fe],re=n.get(Ze);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),De(i.TEXTURE_2D,Ze),xe(W.__webglFramebuffer,R,Ze,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),f(Ze)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),De(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)xe(W.__webglFramebuffer[Ee],R,M,i.COLOR_ATTACHMENT0,fe,Ee);else xe(W.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,fe,0);f(M)&&m(fe),t.unbindTexture()}R.depthBuffer&&Pe(R)}function Le(R){let M=R.textures;for(let W=0,Q=M.length;W<Q;W++){let te=M[W];if(f(te)){let j=y(R),Re=n.get(te).__webglTexture;t.bindTexture(j,Re),m(j),t.unbindTexture()}}}let He=[],B=[];function _t(R){if(R.samples>0){if(qe(R)===!1){let M=R.textures,W=R.width,Q=R.height,te=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(R),fe=M.length>1;if(fe)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let Ze=n.get(M[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,W,Q,0,0,W,Q,te,i.NEAREST),l===!0&&(He.length=0,B.length=0,He.push(i.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.resolveDepthBuffer===!1&&(He.push(j),B.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let Ze=n.get(M[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ue(R){return Math.min(s.maxSamples,R.samples)}function qe(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function rt(R,M){let W=R.colorSpace,Q=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ji&&W!==kn&&($e.getTransfer(W)===ot?(Q!==tn||te!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=se,this.setTextureCube=Y,this.rebindTextures=we,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=qe}function d0(i,e){function t(n,s=kn){let r,o=$e.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.BYTE;if(n===zc)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===qc)return i.RGB;if(n===tn)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===Yc)return i.LUMINANCE_ALPHA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Zc)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===sr||n===rr||n===or||n===ar)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===jo||n===Qo||n===ea)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===na)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===xa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===la)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lr||n===Ea||n===ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lr)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===_a||n===va||n===ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ua=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},he=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},u0={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),m=this._getHandJoint(c,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},f0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p0=`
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

}`,Fa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Nt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:f0,fragmentShader:p0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ga=class extends zn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,x=null,g=new Fa,f=t.getContextAttributes(),m=null,y=null,_=[],v=[],O=new We,w=null,A=new Lt;A.viewport=new Et;let C=new Lt;C.viewport=new Et;let S=[A,C],b=new Ua,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=_[$];return ie===void 0&&(ie=new ms,_[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=_[$];return ie===void 0&&(ie=new ms,_[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=_[$];return ie===void 0&&(ie=new ms,_[$]=ie),ie.getHandSpace()};function F($){let ie=v.indexOf($.inputSource);if(ie===-1)return;let xe=_[ie];xe!==void 0&&(xe.update($.inputSource,$.frame,c||o),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let $=0;$<_.length;$++){let ie=v[$];ie!==null&&(v[$]=null,_[$].disconnect(ie))}I=null,V=null,g.reset(),e.setRenderTarget(m),d=null,p=null,u=null,s=null,y=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),f.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let ie={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new An(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ie=null,xe=null,ne=null;f.depth&&(ne=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=f.stencil?Vi:Di,xe=f.stencil?zi:oi);let Te={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(Te),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new An(p.textureWidth,p.textureHeight,{format:tn,type:Rn,depthTexture:new Sr(p.textureWidth,p.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let ie=0;ie<$.removed.length;ie++){let xe=$.removed[ie],ne=v.indexOf(xe);ne>=0&&(v[ne]=null,_[ne].disconnect(xe))}for(let ie=0;ie<$.added.length;ie++){let xe=$.added[ie],ne=v.indexOf(xe);if(ne===-1){for(let Pe=0;Pe<_.length;Pe++)if(Pe>=v.length){v.push(xe),ne=Pe;break}else if(v[Pe]===null){v[Pe]=xe,ne=Pe;break}if(ne===-1)break}let Te=_[ne];Te&&Te.connect(xe)}}let K=new P,se=new P;function Y($,ie,xe){K.setFromMatrixPosition(ie.matrixWorld),se.setFromMatrixPosition(xe.matrixWorld);let ne=K.distanceTo(se),Te=ie.projectionMatrix.elements,Pe=xe.projectionMatrix.elements,we=Te[14]/(Te[10]-1),st=Te[14]/(Te[10]+1),Le=(Te[9]+1)/Te[5],He=(Te[9]-1)/Te[5],B=(Te[8]-1)/Te[0],_t=(Pe[8]+1)/Pe[0],Ue=we*B,qe=we*_t,Ce=ne/(-B+_t),rt=Ce*-B;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(rt),$.translateZ(Ce),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Te[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ie=we+Ce,R=st+Ce,M=Ue-rt,W=qe+(ne-rt),Q=Le*st/R*Ie,te=He*st/R*Ie;$.projectionMatrix.makePerspective(M,W,Q,te,Ie,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function le($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ie=$.near,xe=$.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),b.near=C.near=A.near=ie,b.far=C.far=A.far=xe,(I!==b.near||V!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,V=b.far),A.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,b.layers.mask=A.layers.mask|C.layers.mask;let ne=$.parent,Te=b.cameras;le(b,ne);for(let Pe=0;Pe<Te.length;Pe++)le(Te[Pe],ne);Te.length===2?Y(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),de($,b,ne)};function de($,ie,xe){xe===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ta*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let ve=null;function De($,ie){if(h=ie.getViewerPose(c||o),x=ie,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ne=!1;xe.length!==b.cameras.length&&(b.cameras.length=0,ne=!0);for(let Pe=0;Pe<xe.length;Pe++){let we=xe[Pe],st=null;if(d!==null)st=d.getViewport(we);else{let He=u.getViewSubImage(p,we);st=He.viewport,Pe===0&&(e.setRenderTargetTextures(y,He.colorTexture,p.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(y))}let Le=S[Pe];Le===void 0&&(Le=new Lt,Le.layers.enable(Pe),Le.viewport=new Et,S[Pe]=Le),Le.matrix.fromArray(we.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(we.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(st.x,st.y,st.width,st.height),Pe===0&&(b.matrix.copy(Le.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ne===!0&&b.cameras.push(Le)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Pe=u.getDepthInformation(xe[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(e,Pe,s.renderState)}}for(let xe=0;xe<_.length;xe++){let ne=v[xe],Te=_[xe];ne!==null&&Te!==void 0&&Te.update(ne,ie,c||o)}ve&&ve($,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),x=null}let Je=new nh;Je.setAnimationLoop(De),this.setAnimationLoop=function($){ve=$},this.dispose=function(){}}},ei=new hn,m0=new gt;function g0(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,th(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&d(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),g(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,y,_):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ft&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ft&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,v=y.envMapRotation;_&&(f.envMap.value=_,ei.copy(v),ei.x*=-1,ei.y*=-1,ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),f.envMapRotation.value.setFromMatrix4(m0.makeRotationFromEuler(ei)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=_*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ft&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(x(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",f));let O=_.program;n.updateUBOMapping(y,O);let w=e.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),O=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,O,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let _=s[y.id],v=y.uniforms,O=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=v.length;w<A;w++){let C=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,b=C.length;S<b;S++){let I=C[S];if(d(I,w,S,O)===!0){let V=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],z=0;for(let J=0;J<F.length;J++){let K=F[J],se=g(K);typeof K=="number"||typeof K=="boolean"?(I.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,V+z,I.__data)):K.isMatrix3?(I.__data[0]=K.elements[0],I.__data[1]=K.elements[1],I.__data[2]=K.elements[2],I.__data[3]=0,I.__data[4]=K.elements[3],I.__data[5]=K.elements[4],I.__data[6]=K.elements[5],I.__data[7]=0,I.__data[8]=K.elements[6],I.__data[9]=K.elements[7],I.__data[10]=K.elements[8],I.__data[11]=0):(K.toArray(I.__data,z),z+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,O){let w=y.value,A=_+"_"+v;if(O[A]===void 0)return typeof w=="number"||typeof w=="boolean"?O[A]=w:O[A]=w.clone(),!0;{let C=O[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return O[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function x(y){let _=y.uniforms,v=0,O=16;for(let A=0,C=_.length;A<C;A++){let S=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,I=S.length;b<I;b++){let V=S[b],F=Array.isArray(V.value)?V.value:[V.value];for(let z=0,J=F.length;z<J;z++){let K=F[z],se=g(K),Y=v%O,le=Y%se.boundary,de=Y+le;v+=le,de!==0&&O-de<se.storage&&(v+=O-de),V.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=se.storage}}}let w=v%O;return w>0&&(v+=O-w),y.__size=v,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function f(y){let _=y.target;_.removeEventListener("dispose",f);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Mr=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),f=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tt,this.toneMapping=Un,this.toneMappingExposure=1;let v=this,O=!1,w=0,A=0,C=null,S=-1,b=null,I=new Et,V=new Et,F=null,z=new Ve(0),J=0,K=t.width,se=t.height,Y=1,le=null,de=null,ve=new Et(0,0,K,se),De=new Et(0,0,K,se),Je=!1,$=new xs,ie=!1,xe=!1,ne=new gt,Te=new gt,Pe=new P,we=new Et,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function He(){return C===null?Y:1}let B=n;function _t(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),B===null){let k="webgl2";if(B=_t(k,T),B===null)throw _t(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ue,qe,Ce,rt,Ie,R,M,W,Q,te,j,Re,fe,Ee,Ze,re,ye,Oe,Ne,_e,Ke,Xe,ct,N;function ue(){Ue=new Op(B),Ue.init(),Xe=new d0(B,Ue),qe=new Ap(B,Ue,e,Xe),Ce=new l0(B,Ue),qe.reverseDepthBuffer&&p&&Ce.buffers.depth.setReversed(!0),rt=new Np(B),Ie=new Zm,R=new h0(B,Ue,Ce,Ie,qe,Xe,rt),M=new Cp(v),W=new Pp(v),Q=new zd(B),ct=new Tp(B,Q),te=new Bp(B,Q,rt,ct),j=new Hp(B,te,Q,rt),Ne=new kp(B,qe,R),re=new wp(Ie),Re=new Km(v,M,W,Ue,qe,ct,re),fe=new g0(v,Ie),Ee=new Jm,Ze=new i0(Ue),Oe=new Mp(v,M,W,Ce,j,d,l),ye=new o0(v,j,qe),N=new x0(B,rt,qe,Ce),_e=new Rp(B,Ue,rt),Ke=new Dp(B,Ue,rt),rt.programs=Re.programs,v.capabilities=qe,v.extensions=Ue,v.properties=Ie,v.renderLists=Ee,v.shadowMap=ye,v.state=Ce,v.info=rt}ue();let Z=new Ga(v,B);this.xr=Z,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(K,se,!1))},this.getSize=function(T){return T.set(K,se)},this.setSize=function(T,k,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,se=k,t.width=Math.floor(T*Y),t.height=Math.floor(k*Y),q===!0&&(t.style.width=T+"px",t.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(K*Y,se*Y).floor()},this.setDrawingBufferSize=function(T,k,q){K=T,se=k,Y=q,t.width=Math.floor(T*q),t.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,k,q,X){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,k,q,X),Ce.viewport(I.copy(ve).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,k,q,X){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,k,q,X),Ce.scissor(V.copy(De).multiplyScalar(Y).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){Ce.setScissorTest(Je=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(T=!0,k=!0,q=!0){let X=0;if(T){let H=!1;if(C!==null){let oe=C.texture.format;H=oe===hl||oe===cl||oe===ll}if(H){let oe=C.texture.type,me=oe===Rn||oe===oi||oe===gs||oe===zi||oe===ol||oe===al,be=Oe.getClearColor(),Se=Oe.getClearAlpha(),ke=be.r,Ge=be.g,Me=be.b;me?(x[0]=ke,x[1]=Ge,x[2]=Me,x[3]=Se,B.clearBufferuiv(B.COLOR,0,x)):(g[0]=ke,g[1]=Ge,g[2]=Me,g[3]=Se,B.clearBufferiv(B.COLOR,0,g))}else X|=B.COLOR_BUFFER_BIT}k&&(X|=B.DEPTH_BUFFER_BIT),q&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ee.dispose(),Ze.dispose(),Ie.dispose(),M.dispose(),W.dispose(),j.dispose(),ct.dispose(),N.dispose(),Re.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ml),Z.removeEventListener("sessionend",Tl),Kn.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let T=rt.autoReset,k=ye.enabled,q=ye.autoUpdate,X=ye.needsUpdate,H=ye.type;ue(),rt.autoReset=T,ye.enabled=k,ye.autoUpdate=q,ye.needsUpdate=X,ye.type=H}function pe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Fe(T){let k=T.target;k.removeEventListener("dispose",Fe),xt(k)}function xt(T){wt(T),Ie.remove(T)}function wt(T){let k=Ie.get(T).programs;k!==void 0&&(k.forEach(function(q){Re.releaseProgram(q)}),T.isShaderMaterial&&Re.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,X,H,oe){k===null&&(k=st);let me=H.isMesh&&H.matrixWorld.determinant()<0,be=Ah(T,k,q,X,H);Ce.setMaterial(X,me);let Se=q.index,ke=1;if(X.wireframe===!0){if(Se=te.getWireframeAttribute(q),Se===void 0)return;ke=2}let Ge=q.drawRange,Me=q.attributes.position,je=Ge.start*ke,ht=(Ge.start+Ge.count)*ke;oe!==null&&(je=Math.max(je,oe.start*ke),ht=Math.min(ht,(oe.start+oe.count)*ke)),Se!==null?(je=Math.max(je,0),ht=Math.min(ht,Se.count)):Me!=null&&(je=Math.max(je,0),ht=Math.min(ht,Me.count));let dt=ht-je;if(dt<0||dt===1/0)return;ct.setup(H,X,be,q,Se);let Ht,Qe=_e;if(Se!==null&&(Ht=Q.get(Se),Qe=Ke,Qe.setIndex(Ht)),H.isMesh)X.wireframe===!0?(Ce.setLineWidth(X.wireframeLinewidth*He()),Qe.setMode(B.LINES)):Qe.setMode(B.TRIANGLES);else if(H.isLine){let Ae=X.linewidth;Ae===void 0&&(Ae=1),Ce.setLineWidth(Ae*He()),H.isLineSegments?Qe.setMode(B.LINES):H.isLineLoop?Qe.setMode(B.LINE_LOOP):Qe.setMode(B.LINE_STRIP)}else H.isPoints?Qe.setMode(B.POINTS):H.isSprite&&Qe.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Qe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Qe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ae=H._multiDrawStarts,pn=H._multiDrawCounts,et=H._multiDrawCount,$t=Se?Q.get(Se).bytesPerElement:1,pi=Ie.get(X).currentProgram.getUniforms();for(let Gt=0;Gt<et;Gt++)pi.setValue(B,"_gl_DrawID",Gt),Qe.render(Ae[Gt]/$t,pn[Gt])}else if(H.isInstancedMesh)Qe.renderInstances(je,dt,H.count);else if(q.isInstancedBufferGeometry){let Ae=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,pn=Math.min(q.instanceCount,Ae);Qe.renderInstances(je,dt,pn)}else Qe.render(je,dt)};function nt(T,k,q){T.transparent===!0&&T.side===en&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,As(T,k,q),T.side=Gn,T.needsUpdate=!0,As(T,k,q),T.side=en):As(T,k,q)}this.compile=function(T,k,q=null){q===null&&(q=T),m=Ze.get(q),m.init(k),_.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let X=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let oe=H.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let be=oe[me];nt(be,q,H),X.add(be)}else nt(oe,q,H),X.add(oe)}),_.pop(),m=null,X},this.compileAsync=function(T,k,q=null){let X=this.compile(T,k,q);return new Promise(H=>{function oe(){if(X.forEach(function(me){Ie.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){H(T);return}setTimeout(oe,10)}Ue.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Zt=null;function fn(T){Zt&&Zt(T)}function Ml(){Kn.stop()}function Tl(){Kn.start()}let Kn=new nh;Kn.setAnimationLoop(fn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(T){Zt=T,Z.setAnimationLoop(T),T===null?Kn.stop():Kn.start()},Z.addEventListener("sessionstart",Ml),Z.addEventListener("sessionend",Tl),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,k,C),m=Ze.get(T,_.length),m.init(k),_.push(m),Te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),$.setFromProjectionMatrix(Te),xe=this.localClippingEnabled,ie=re.init(this.clippingPlanes,xe),f=Ee.get(T,y.length),f.init(),y.push(f),Z.enabled===!0&&Z.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&so(oe,k,-1/0,v.sortObjects)}so(T,k,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(le,de),Le=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Le&&Oe.addToRenderList(f,T),this.info.render.frame++,ie===!0&&re.beginShadows();let q=m.state.shadowsArray;ye.render(q,T,k),ie===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=f.opaque,H=f.transmissive;if(m.setupLights(),k.isArrayCamera){let oe=k.cameras;if(H.length>0)for(let me=0,be=oe.length;me<be;me++){let Se=oe[me];Al(X,H,T,Se)}Le&&Oe.render(T);for(let me=0,be=oe.length;me<be;me++){let Se=oe[me];Rl(f,T,Se,Se.viewport)}}else H.length>0&&Al(X,H,T,k),Le&&Oe.render(T),Rl(f,T,k);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,k),ct.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],ie===!0&&re.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function so(T,k,q,X){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){X&&we.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let me=j.update(T),be=T.material;be.visible&&f.push(T,me,be,q,we.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let me=j.update(T),be=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),we.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),we.copy(me.boundingSphere.center)),we.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(be)){let Se=me.groups;for(let ke=0,Ge=Se.length;ke<Ge;ke++){let Me=Se[ke],je=be[Me.materialIndex];je&&je.visible&&f.push(T,me,je,q,we.z,Me)}}else be.visible&&f.push(T,me,be,q,we.z,null)}}let oe=T.children;for(let me=0,be=oe.length;me<be;me++)so(oe[me],k,q,X)}function Rl(T,k,q,X){let H=T.opaque,oe=T.transmissive,me=T.transparent;m.setupLightsView(q),ie===!0&&re.setGlobalState(v.clippingPlanes,q),X&&Ce.viewport(I.copy(X)),H.length>0&&Rs(H,k,q),oe.length>0&&Rs(oe,k,q),me.length>0&&Rs(me,k,q),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Al(T,k,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new An(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?vs:Rn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let oe=m.state.transmissionRenderTarget[X.id],me=X.viewport||I;oe.setSize(me.z,me.w);let be=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(z),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Le&&Oe.render(q);let Se=v.toneMapping;v.toneMapping=Un;let ke=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ie===!0&&re.setGlobalState(v.clippingPlanes,X),Rs(T,q,X),R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Me=0,je=k.length;Me<je;Me++){let ht=k[Me],dt=ht.object,Ht=ht.geometry,Qe=ht.material,Ae=ht.group;if(Qe.side===en&&dt.layers.test(X.layers)){let pn=Qe.side;Qe.side=Ft,Qe.needsUpdate=!0,wl(dt,q,X,Ht,Qe,Ae),Qe.side=pn,Qe.needsUpdate=!0,Ge=!0}}Ge===!0&&(R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe))}v.setRenderTarget(be),v.setClearColor(z,J),ke!==void 0&&(X.viewport=ke),v.toneMapping=Se}function Rs(T,k,q){let X=k.isScene===!0?k.overrideMaterial:null;for(let H=0,oe=T.length;H<oe;H++){let me=T[H],be=me.object,Se=me.geometry,ke=X===null?me.material:X,Ge=me.group;be.layers.test(q.layers)&&wl(be,k,q,Se,ke,Ge)}}function wl(T,k,q,X,H,oe){T.onBeforeRender(v,k,q,X,H,oe),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,k,q,X,T,oe),H.transparent===!0&&H.side===en&&H.forceSinglePass===!1?(H.side=Ft,H.needsUpdate=!0,v.renderBufferDirect(q,k,X,H,T,oe),H.side=Gn,H.needsUpdate=!0,v.renderBufferDirect(q,k,X,H,T,oe),H.side=en):v.renderBufferDirect(q,k,X,H,T,oe),T.onAfterRender(v,k,q,X,H,oe)}function As(T,k,q){k.isScene!==!0&&(k=st);let X=Ie.get(T),H=m.state.lights,oe=m.state.shadowsArray,me=H.state.version,be=Re.getParameters(T,H.state,oe,k,q),Se=Re.getProgramCacheKey(be),ke=X.programs;X.environment=T.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(T.isMeshStandardMaterial?W:M).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Fe),ke=new Map,X.programs=ke);let Ge=ke.get(Se);if(Ge!==void 0){if(X.currentProgram===Ge&&X.lightsStateVersion===me)return Il(T,be),Ge}else be.uniforms=Re.getUniforms(T),T.onBeforeCompile(be,v),Ge=Re.acquireProgram(be,Se),ke.set(Se,Ge),X.uniforms=be.uniforms;let Me=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Me.clippingPlanes=re.uniform),Il(T,be),X.needsLights=Ch(T),X.lightsStateVersion=me,X.needsLights&&(Me.ambientLightColor.value=H.state.ambient,Me.lightProbe.value=H.state.probe,Me.directionalLights.value=H.state.directional,Me.directionalLightShadows.value=H.state.directionalShadow,Me.spotLights.value=H.state.spot,Me.spotLightShadows.value=H.state.spotShadow,Me.rectAreaLights.value=H.state.rectArea,Me.ltc_1.value=H.state.rectAreaLTC1,Me.ltc_2.value=H.state.rectAreaLTC2,Me.pointLights.value=H.state.point,Me.pointLightShadows.value=H.state.pointShadow,Me.hemisphereLights.value=H.state.hemi,Me.directionalShadowMap.value=H.state.directionalShadowMap,Me.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Me.spotShadowMap.value=H.state.spotShadowMap,Me.spotLightMatrix.value=H.state.spotLightMatrix,Me.spotLightMap.value=H.state.spotLightMap,Me.pointShadowMap.value=H.state.pointShadowMap,Me.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Ge,X.uniformsList=null,Ge}function Cl(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ki.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Il(T,k){let q=Ie.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Ah(T,k,q,X,H){k.isScene!==!0&&(k=st),R.resetTextureUnits();let oe=k.fog,me=X.isMeshStandardMaterial?k.environment:null,be=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ji,Se=(X.isMeshStandardMaterial?W:M).get(X.envMap||me),ke=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ge=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Me=!!q.morphAttributes.position,je=!!q.morphAttributes.normal,ht=!!q.morphAttributes.color,dt=Un;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(dt=v.toneMapping);let Ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qe=Ht!==void 0?Ht.length:0,Ae=Ie.get(X),pn=m.state.lights;if(ie===!0&&(xe===!0||T!==b)){let qt=T===b&&X.id===S;re.setState(X,T,qt)}let et=!1;X.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==pn.state.version||Ae.outputColorSpace!==be||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Se||X.fog===!0&&Ae.fog!==oe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==re.numPlanes||Ae.numIntersection!==re.numIntersection)||Ae.vertexAlphas!==ke||Ae.vertexTangents!==Ge||Ae.morphTargets!==Me||Ae.morphNormals!==je||Ae.morphColors!==ht||Ae.toneMapping!==dt||Ae.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Ae.__version=X.version);let $t=Ae.currentProgram;et===!0&&($t=As(X,k,H));let pi=!1,Gt=!1,is=!1,ut=$t.getUniforms(),on=Ae.uniforms;if(Ce.useProgram($t.program)&&(pi=!0,Gt=!0,is=!0),X.id!==S&&(S=X.id,Gt=!0),pi||b!==T){Ce.buffers.depth.getReversed()?(ne.copy(T.projectionMatrix),bd(ne),Sd(ne),ut.setValue(B,"projectionMatrix",ne)):ut.setValue(B,"projectionMatrix",T.projectionMatrix),ut.setValue(B,"viewMatrix",T.matrixWorldInverse);let Cn=ut.map.cameraPosition;Cn!==void 0&&Cn.setValue(B,Pe.setFromMatrixPosition(T.matrixWorld)),qe.logarithmicDepthBuffer&&ut.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Gt=!0,is=!0)}if(H.isSkinnedMesh){ut.setOptional(B,H,"bindMatrix"),ut.setOptional(B,H,"bindMatrixInverse");let qt=H.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),ut.setValue(B,"boneTexture",qt.boneTexture,R))}H.isBatchedMesh&&(ut.setOptional(B,H,"batchingTexture"),ut.setValue(B,"batchingTexture",H._matricesTexture,R),ut.setOptional(B,H,"batchingIdTexture"),ut.setValue(B,"batchingIdTexture",H._indirectTexture,R),ut.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&ut.setValue(B,"batchingColorTexture",H._colorsTexture,R));let ss=q.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&Ne.update(H,q,$t),(Gt||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,ut.setValue(B,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(on.envMap.value=Se,on.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),Gt&&(ut.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&wh(on,is),oe&&X.fog===!0&&fe.refreshFogUniforms(on,oe),fe.refreshMaterialUniforms(on,X,Y,se,m.state.transmissionRenderTarget[T.id]),ki.upload(B,Cl(Ae),on,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ki.upload(B,Cl(Ae),on,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(B,"center",H.center),ut.setValue(B,"modelViewMatrix",H.modelViewMatrix),ut.setValue(B,"normalMatrix",H.normalMatrix),ut.setValue(B,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let qt=X.uniformsGroups;for(let Cn=0,In=qt.length;Cn<In;Cn++){let Ll=qt[Cn];N.update(Ll,$t),N.bind(Ll,$t)}}return $t}function wh(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Ch(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,k,q){Ie.get(T.texture).__webglTexture=k,Ie.get(T.depthTexture).__webglTexture=q;let X=Ie.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){let q=Ie.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,q=0){C=T,w=k,A=q;let X=!0,H=null,oe=!1,me=!1;if(T){let Se=Ie.get(T);if(Se.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(B.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Se.__hasExternalTextures)R.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Me=T.depthTexture;if(Se.__boundDepthTexture!==Me){if(Me!==null&&Ie.has(Me)&&(T.width!==Me.image.width||T.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(me=!0);let Ge=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?H=Ge[k][q]:H=Ge[k],oe=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?H=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?H=Ge[q]:H=Ge,I.copy(T.viewport),V.copy(T.scissor),F=T.scissorTest}else I.copy(ve).multiplyScalar(Y).floor(),V.copy(De).multiplyScalar(Y).floor(),F=Je;if(Ce.bindFramebuffer(B.FRAMEBUFFER,H)&&X&&Ce.drawBuffers(T,H),Ce.viewport(I),Ce.scissor(V),Ce.setScissorTest(F),oe){let Se=Ie.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,q)}else if(me){let Se=Ie.get(T.texture),ke=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.__webglTexture,q||0,ke)}S=-1},this.readRenderTargetPixels=function(T,k,q,X,H,oe,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){Ce.bindFramebuffer(B.FRAMEBUFFER,be);try{let Se=T.texture,ke=Se.format,Ge=Se.type;if(!qe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-X&&q>=0&&q<=T.height-H&&B.readPixels(k,q,X,H,Xe.convert(ke),Xe.convert(Ge),oe)}finally{let Se=C!==null?Ie.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(B.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,X,H,oe,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){let Se=T.texture,ke=Se.format,Ge=Se.type;if(!qe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-X&&q>=0&&q<=T.height-H){Ce.bindFramebuffer(B.FRAMEBUFFER,be);let Me=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.bufferData(B.PIXEL_PACK_BUFFER,oe.byteLength,B.STREAM_READ),B.readPixels(k,q,X,H,Xe.convert(ke),Xe.convert(Ge),0);let je=C!==null?Ie.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(B.FRAMEBUFFER,je);let ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vd(B,ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,oe),B.deleteBuffer(Me),B.deleteSync(ht),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,q=0){T.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-q),H=Math.floor(T.image.width*X),oe=Math.floor(T.image.height*X),me=k!==null?k.x:0,be=k!==null?k.y:0;R.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,me,be,H,oe),Ce.unbindTexture()},this.copyTextureToTexture=function(T,k,q=null,X=null,H=0){T.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],k=arguments[2],H=arguments[3]||0,q=null);let oe,me,be,Se,ke,Ge,Me,je,ht,dt=T.isCompressedTexture?T.mipmaps[H]:T.image;q!==null?(oe=q.max.x-q.min.x,me=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Se=q.min.x,ke=q.min.y,Ge=q.isBox3?q.min.z:0):(oe=dt.width,me=dt.height,be=dt.depth||1,Se=0,ke=0,Ge=0),X!==null?(Me=X.x,je=X.y,ht=X.z):(Me=0,je=0,ht=0);let Ht=Xe.convert(k.format),Qe=Xe.convert(k.type),Ae;k.isData3DTexture?(R.setTexture3D(k,0),Ae=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Ae=B.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Ae=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let pn=B.getParameter(B.UNPACK_ROW_LENGTH),et=B.getParameter(B.UNPACK_IMAGE_HEIGHT),$t=B.getParameter(B.UNPACK_SKIP_PIXELS),pi=B.getParameter(B.UNPACK_SKIP_ROWS),Gt=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,dt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,dt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Se),B.pixelStorei(B.UNPACK_SKIP_ROWS,ke),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);let is=T.isDataArrayTexture||T.isData3DTexture,ut=k.isDataArrayTexture||k.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let on=Ie.get(T),ss=Ie.get(k),qt=Ie.get(on.__renderTarget),Cn=Ie.get(ss.__renderTarget);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,qt.__webglFramebuffer),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let In=0;In<be;In++)is&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,H,Ge+In),T.isDepthTexture?(ut&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,H,ht+In),B.blitFramebuffer(Se,ke,oe,me,Me,je,oe,me,B.DEPTH_BUFFER_BIT,B.NEAREST)):ut?B.copyTexSubImage3D(Ae,H,Me,je,ht+In,Se,ke,oe,me):B.copyTexSubImage2D(Ae,H,Me,je,ht+In,Se,ke,oe,me);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ut?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ae,H,Me,je,ht,oe,me,be,Ht,Qe,dt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,H,Me,je,ht,oe,me,be,Ht,dt.data):B.texSubImage3D(Ae,H,Me,je,ht,oe,me,be,Ht,Qe,dt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,H,Me,je,oe,me,Ht,Qe,dt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,H,Me,je,dt.width,dt.height,Ht,dt.data):B.texSubImage2D(B.TEXTURE_2D,H,Me,je,oe,me,Ht,Qe,dt);B.pixelStorei(B.UNPACK_ROW_LENGTH,pn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),B.pixelStorei(B.UNPACK_SKIP_ROWS,pi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Gt),H===0&&k.generateMipmaps&&B.generateMipmap(Ae),Ce.unbindTexture()},this.copyTextureToTexture3D=function(T,k,q=null,X=null,H=0){return T.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,T=arguments[2],k=arguments[3],H=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,q,X,H)},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,Ce.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Wn=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bt=new P,Tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nn=class extends wn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ci,cs=new P,Ii=new P,Li=new P,Pi=new We,hs=new We,ah=new gt,Zs=new P,ds=new P,$s=new P,Lc=new We,Do=new We,Pc=new We,sn=class extends Pt{constructor(e=new nn){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new za(t,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new Tr(n,3,0,!1)),Ci.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=Ci,this.material=e,this.center=new We(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),ah.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-Li.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Js(Zs.set(-.5,-.5,0),Li,o,Ii,s,r),Js(ds.set(.5,-.5,0),Li,o,Ii,s,r),Js($s.set(.5,.5,0),Li,o,Ii,s,r),Lc.set(0,0),Do.set(1,0),Pc.set(1,1);let a=e.ray.intersectTriangle(Zs,ds,$s,!1,cs);if(a===null&&(Js(ds.set(-.5,.5,0),Li,o,Ii,s,r),Do.set(0,1),a=e.ray.intersectTriangle(Zs,$s,ds,!1,cs),a===null))return;let l=e.ray.origin.distanceTo(cs);l<e.near||l>e.far||t.push({distance:l,point:cs.clone(),uv:bn.getInterpolation(cs,Zs,ds,$s,Lc,Do,Pc,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Js(i,e,t,n,s,r){Pi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(hs.x=r*Pi.x-s*Pi.y,hs.y=s*Pi.x+r*Pi.y):hs.copy(Pi),i.copy(e),i.x+=hs.x,i.y+=hs.y,i.applyMatrix4(ah)}var li=class extends wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rr=new P,Ar=new P,Oc=new gt,us=new mr,js=new Wi,No=new P,Bc=new P,Va=class extends Pt{constructor(e=new Ot,t=new li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Rr.fromBufferAttribute(t,s-1),Ar.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Rr.distanceTo(Ar);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),js.radius+=r,e.ray.intersectsSphere(js)===!1)return;Oc.copy(s).invert(),us.copy(e.ray).applyMatrix4(Oc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,f=x-1;g<f;g+=c){let m=h.getX(g),y=h.getX(g+1),_=Qs(this,e,us,l,m,y);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(x-1),f=h.getX(d),m=Qs(this,e,us,l,g,f);m&&t.push(m)}}else{let d=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let g=d,f=x-1;g<f;g+=c){let m=Qs(this,e,us,l,g,g+1);m&&t.push(m)}if(this.isLineLoop){let g=Qs(this,e,us,l,x-1,d);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qs(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Rr.fromBufferAttribute(o,s),Ar.fromBufferAttribute(o,r),t.distanceSqToSegment(Rr,Ar,No,Bc)>n)return;No.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(No);if(!(l<e.near||l>e.far))return{distance:l,point:Bc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Dc=new P,Nc=new P,Yi=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dc.fromBufferAttribute(t,s),Nc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dc.distanceTo(Nc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tt=class extends Nt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wr=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new We;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Wa=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new P,v=new P,O=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],v),d(t[w+2],O),l(_,v,O,y)}function l(y,_,v,O){let w=O+1,A=[];for(let C=0;C<=w;C++){A[C]=[];let S=y.clone().lerp(v,C/w),b=_.clone().lerp(v,C/w),I=w-C;for(let V=0;V<=I;V++)V===0&&C===w?A[C][V]=S:A[C][V]=S.clone().lerp(b,V/I)}for(let C=0;C<w;C++)for(let S=0;S<2*(w-C)-1;S++){let b=Math.floor(S/2);S%2===0?(p(A[C][b+1]),p(A[C+1][b]),p(A[C][b])):(p(A[C][b+1]),p(A[C+1][b+1]),p(A[C+1][b]))}}function c(y){let _=new P;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new P;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=f(y)/2/Math.PI+.5,O=m(y)/Math.PI+.5;o.push(v,1-O)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],O=o[y+4],w=Math.max(_,v,O),A=Math.min(_,v,O);w>.9&&A<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),O<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function x(){let y=new P,_=new P,v=new P,O=new P,w=new We,A=new We,C=new We;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),O.copy(y).add(_).add(v).divideScalar(3);let I=f(O);g(w,b+0,y,I),g(A,b+2,_,I),g(C,b+4,v,I)}}function g(y,_,v,O){O<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=O/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var er=new P,tr=new P,ko=new P,nr=new bn,Ki=class extends Ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(cr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:g,b:f,c:m}=nr;if(g.fromBufferAttribute(a,c[0]),f.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),nr.getNormal(ko),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=u[y],O=u[_],w=nr[h[y]],A=nr[h[_]],C=`${v}_${O}`,S=`${O}_${v}`;S in p&&p[S]?(ko.dot(p[S].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(A.x,A.y,A.z)),p[S]=null):C in p||(p[C]={index0:c[y],index1:c[_],normal:ko.clone()})}}for(let x in p)if(p[x]){let{index0:g,index1:f}=p[x];er.fromBufferAttribute(a,g),tr.fromBufferAttribute(a,f),d.push(er.x,er.y,er.z),d.push(tr.x,tr.y,tr.z)}this.setAttribute("position",new lt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var ci=class i extends Wa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zi=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,p=new P;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let g=x/s*r,f=d/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,f=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,y=(s+1)*d+x;o.push(g,f,y),o.push(f,m,y)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ae=class extends wn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ir(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kl:r=e,a=2*t-n;break;case Hl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kl:o=e,l=2*n-t;break;case Hl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),g=x*x,f=g*x,m=-p*f+2*p*g-p*x,y=(1+p)*f+(-1.5-2*p)*g+(-.5+p)*x+1,_=(-1-d)*f+(1.5+d)*g+.5*x,v=d*f-d*g;for(let O=0;O!==a;++O)r[O]=m*o[h+O]+y*o[c+O]+_*o[l+O]+v*o[u+O];return r}},Xa=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Ya=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&E0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[p+x]||g!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Sa;var hi=class extends rn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=hr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends rn{};Ka.prototype.ValueTypeName="color";var Za=class extends rn{};Za.prototype.ValueTypeName="number";var $a=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Cr=class extends rn{InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends rn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=hr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends rn{};Ja.prototype.ValueTypeName="vector";var ja=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},y0=new ja,Qa=class{constructor(e){this.manager=e!==void 0?e:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ho=new gt,kc=new P,Hc=new P,el=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(kc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var tl=class extends el{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new tl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_s=class extends Ir{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ul="\\[\\]\\.:\\/",_0=new RegExp("["+ul+"]","g"),fl="[^"+ul+"]",v0="[^"+ul.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",fl),S0=/(WCOD+)?/.source.replace("WCOD",v0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),R0=new RegExp("^"+b0+S0+M0+T0+"$"),A0=["material","materials","bones","map"],nl=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(e){let t=R0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=nl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);var Br=class{constructor(){L(this,"ctx",null);L(this,"soundEnabled",!0);L(this,"musicEnabled",!0);L(this,"voiceEnabled",!0);L(this,"musicTimer",null);L(this,"noteIdx",0);L(this,"melody",[261.63,329.63,392,523.25,440,392,329.63,293.66,349.23,440,523.25,659.25,587.33,523.25,392,329.63])}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.syncMusicLoop()}syncMusicLoop(){this.musicEnabled&&this.ctx?this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(!this.musicEnabled||!this.ctx||this.ctx.state!=="running")return;let e=this.melody[this.noteIdx%this.melody.length];this.noteIdx++,this.playSoftPianoNote(e,.045,2.2),this.noteIdx%4===1&&this.playSoftPianoNote(e*.5,.032,3)},1650)):this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}playSoftPianoNote(e,t,n){if(!this.ctx)return;let s=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,s),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(t,s+.08),o.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(o),o.connect(this.ctx.destination),r.start(s),r.stop(s+n+.05)}playBlockSound(e,t){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let n=this.ctx.currentTime,s=t==="step"?.06:.18;if(e==="lego"){for(let[c,h]of[[0,t==="break"?1750:2350],[.032,t==="break"?1300:3200]]){let u=this.ctx.createOscillator(),p=this.ctx.createGain();u.type="triangle",u.frequency.setValueAtTime(h,n+c),u.frequency.exponentialRampToValueAtTime(h*.65,n+c+.035),p.gain.setValueAtTime(s*1.1,n+c),p.gain.exponentialRampToValueAtTime(.001,n+c+.04),u.connect(p),p.connect(this.ctx.destination),u.start(n+c),u.stop(n+c+.045)}return}if(e==="slime"){this.playBoing(s);return}if(e==="crystal"){let c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine";let u=t==="place"?1174:880;c.frequency.setValueAtTime(u,n),c.frequency.exponentialRampToValueAtTime(u*1.22,n+.1),h.gain.setValueAtTime(s*.85,n),h.gain.exponentialRampToValueAtTime(.001,n+.13),c.connect(h),h.connect(this.ctx.destination),c.start(n),c.stop(n+.14);return}let r=e==="stone"?150:e==="wood"?220:e==="glass"?980:e==="sand"||e==="snow"?330:190,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=e==="glass"?"sine":"square";let l=t==="place"?1.25:t==="break"?.85:1;o.frequency.setValueAtTime(r*l,n),o.frequency.exponentialRampToValueAtTime(r*.5,n+.075),a.gain.setValueAtTime(s*.7,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+.09)}playBoing(e=.24){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(590,t+.22),s.gain.setValueAtTime(e,t),s.gain.exponentialRampToValueAtTime(.001,t+.26),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.28)}playKick(e=1){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(155*(.8+e*.4),t),n.frequency.exponentialRampToValueAtTime(42,t+.13),s.gain.setValueAtTime(.32*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.15)}playGoalCelebration(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(2750,e),t.frequency.setValueAtTime(2920,e+.06),t.frequency.setValueAtTime(2750,e+.12),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.36),[261.63,329.63,392,523.25,659.25].forEach((u,p)=>{if(!this.ctx)return;let d=this.ctx.createOscillator(),x=this.ctx.createGain();d.type="triangle";let g=e+.12+p*.09;d.frequency.setValueAtTime(u,g),x.gain.setValueAtTime(.18,g),x.gain.exponentialRampToValueAtTime(.001,g+.55),d.connect(x),x.connect(this.ctx.destination),d.start(g),d.stop(g+.58)});let r=this.ctx.sampleRate*1.4,o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=Math.random()*2-1;let l=this.ctx.createBufferSource();l.buffer=o;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=900;let h=this.ctx.createGain();h.gain.setValueAtTime(.01,e),h.gain.linearRampToValueAtTime(.16,e+.2),h.gain.exponentialRampToValueAtTime(.001,e+1.35),l.connect(c),c.connect(h),h.connect(this.ctx.destination),l.start(e)}playFanfare(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[392,523.25,659.25,783.99].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";let a=e+s*.08;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.18,a),o.gain.exponentialRampToValueAtTime(.001,a+.36),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.38)})}playCountdownBeep(e=!1){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(e?880:440,t),s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.18)}playLaserBlaster(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(920,e),t.frequency.exponentialRampToValueAtTime(190,e+.14),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.15),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.16)}playThunderSmash(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(38,e+.42),n.gain.setValueAtTime(.28,e),n.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.46)}playPortalWhoosh(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[330,440,554.37,659.25,880].forEach((t,n)=>{if(!this.ctx)return;let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine";let o=e+n*.06;s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(t*1.35,o+.35),r.gain.setValueAtTime(.13,o),r.gain.exponentialRampToValueAtTime(.001,o+.38),s.connect(r),r.connect(this.ctx.destination),s.start(o),s.stop(o+.4)})}playDinoRoar(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(145,e),t.frequency.linearRampToValueAtTime(72,e+.55),n.gain.setValueAtTime(.28,e),n.gain.exponentialRampToValueAtTime(.001,e+.6),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.62)}playLionRoar(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;for(let[t,n,s,r]of[[175,118,58,"sawtooth"],[112,82,44,"triangle"]]){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(t,e),o.frequency.linearRampToValueAtTime(n,e+.22),o.frequency.exponentialRampToValueAtTime(s,e+.68),a.gain.setValueAtTime(.02,e),a.gain.linearRampToValueAtTime(.24,e+.1),a.gain.exponentialRampToValueAtTime(.001,e+.72),o.connect(a),a.connect(this.ctx.destination),o.start(e),o.stop(e+.74)}}playCarHorn(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;for(let[t,n]of[[0,.12],[.16,.18]]){let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(415,e+t),r.gain.setValueAtTime(.14,e+t),r.gain.exponentialRampToValueAtTime(.001,e+t+n),s.connect(r),r.connect(this.ctx.destination),s.start(e+t),s.stop(e+t+n+.02)}}playShieldClang(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(1280,e),t.frequency.exponentialRampToValueAtTime(520,e+.22),n.gain.setValueAtTime(.22,e),n.gain.exponentialRampToValueAtTime(.001,e+.25),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.26)}speak(e){if(!(!this.voiceEnabled||!this.soundEnabled)&&!(typeof window>"u"||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="en-GB",t.rate=1.04,t.pitch=1.08,t.volume=.9,window.speechSynthesis.speak(t)}catch{}}};var E={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87},it={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.GRASS_TOP,E.GRASS_SIDE,E.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.DIRT,E.DIRT,E.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.STONE,E.STONE,E.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.COBBLESTONE,E.COBBLESTONE,E.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.STONE_BRICK,E.STONE_BRICK,E.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.OAK_LOG_TOP,E.OAK_LOG_SIDE,E.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.OAK_PLANKS,E.OAK_PLANKS,E.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.LEAVES,E.LEAVES,E.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.SAND,E.SAND,E.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[E.WATER,E.WATER,E.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[E.GLASS,E.GLASS,E.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.BRICK,E.BRICK,E.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.GOLD,E.GOLD,E.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.DIAMOND,E.DIAMOND,E.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.EMERALD_SAFE,E.EMERALD_SAFE,E.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.LAVA,E.LAVA,E.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[E.SLIME,E.SLIME,E.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.GLOWSTONE,E.GLOWSTONE,E.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.OAK_PLANKS,E.BOOKSHELF,E.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.TNT_TOP,E.TNT_SIDE,E.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PITCH_LIGHT,E.GRASS_SIDE,E.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PITCH_DARK,E.GRASS_SIDE,E.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PITCH_LINE,E.GRASS_SIDE,E.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[E.GOAL_NET,E.GOAL_NET,E.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.LEEDS_WHITE,E.LEEDS_WHITE,E.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.LEEDS_BLUE,E.LEEDS_BLUE,E.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.LEEDS_YELLOW,E.LEEDS_YELLOW,E.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.LEEDS_YELLOW,E.LEEDS_CREST,E.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.GOLD,E.HARVEY_9,E.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[E.LEGO_RED_TOP,E.LEGO_RED_SIDE,E.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[E.LEGO_BLUE_TOP,E.LEGO_BLUE_SIDE,E.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[E.LEGO_YELLOW_TOP,E.LEGO_YELLOW_SIDE,E.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[E.LEGO_GREEN_TOP,E.LEGO_GREEN_SIDE,E.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[E.LEGO_ORANGE_TOP,E.LEGO_ORANGE_SIDE,E.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[E.LEGO_WHITE_TOP,E.LEGO_WHITE_SIDE,E.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[E.LEGO_PURPLE_TOP,E.LEGO_PURPLE_SIDE,E.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[E.BEDROCK,E.BEDROCK,E.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.FLOWER_GRASS_TOP,E.GRASS_SIDE,E.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PEARL_MARBLE,E.PEARL_MARBLE,E.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.CASTLE_PINK_BRICK,E.CASTLE_PINK_BRICK,E.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.ROSE_QUARTZ,E.ROSE_QUARTZ,E.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.LAVENDER_BLOCK,E.LAVENDER_BLOCK,E.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.MAGENTA_SPIRE,E.MAGENTA_SPIRE,E.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.ROYAL_CARPET,E.ROYAL_CARPET,E.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.GOLD,E.ROSIE_CROWN,E.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[E.PINK_GLASS,E.PINK_GLASS,E.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PURE_SNOW,E.SNOW_GRASS_SIDE,E.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PURE_SNOW,E.PURE_SNOW,E.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PACKED_ICE,E.PACKED_ICE,E.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.FROZEN_CRYSTAL_ICE,E.FROZEN_CRYSTAL_ICE,E.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.AURORA_GLOW,E.AURORA_GLOW,E.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.FROST_BRICK,E.FROST_BRICK,E.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.PURE_SNOW,E.SNOWMAN_FACE,E.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.BIRCH_TOP,E.BIRCH_SIDE,E.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.CHERRY_BLOSSOM,E.CHERRY_BLOSSOM,E.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[E.CLOUD_BOUNCE,E.CLOUD_BOUNCE,E.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.RAINBOW_PRISM,E.RAINBOW_PRISM,E.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[E.BRICK_PINK_TOP,E.BRICK_PINK_SIDE,E.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[E.BRICK_SKY_TOP,E.BRICK_SKY_SIDE,E.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[E.BRICK_MINT_TOP,E.BRICK_MINT_SIDE,E.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[E.PORTAL_ROSIE,E.PORTAL_ROSIE,E.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[E.PORTAL_HARVEY,E.PORTAL_HARVEY,E.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[E.DEEPSLATE,E.DEEPSLATE,E.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[E.OBSIDIAN,E.OBSIDIAN,E.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[E.COAL_ORE,E.COAL_ORE,E.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[E.DEEP_GOLD_ORE,E.DEEP_GOLD_ORE,E.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[E.EMERALD_ORE,E.EMERALD_ORE,E.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[E.DEEP_DIAMOND_ORE,E.DEEP_DIAMOND_ORE,E.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[E.DINO_FOSSIL,E.DINO_FOSSIL,E.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[E.IRON_ORE,E.IRON_ORE,E.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[E.CANDY_CANE,E.CANDY_CANE,E.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[E.PINE_NEEDLES,E.PINE_NEEDLES,E.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[E.XMAS_PRESENT,E.XMAS_PRESENT,E.XMAS_PRESENT]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[E.PORTAL_XMAS,E.PORTAL_XMAS,E.PORTAL_XMAS]}};var w0=[1,30,32,31,26,29,17,7,20];var lh=w0;function Dr(i){return Object.values(it).filter(e=>e.inInventory&&e.category===i)}var kt=8,bs=11,Qi=16;function C0(i){return function(){let e=i+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Nr(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,Math.round((t>>16&255)*e))),s=Math.min(255,Math.max(0,Math.round((t>>8&255)*e))),r=Math.min(255,Math.max(0,Math.round((t&255)*e)));return`rgb(${n},${s},${r})`}function ch(){let i=document.createElement("canvas");i.width=kt*Qi,i.height=bs*Qi;let e=i.getContext("2d");e.imageSmoothingEnabled=!1;let t=C0(20261225),n=g=>{let f=g%kt,m=Math.floor(g/kt);return[f*Qi,m*Qi]},s=(g,f)=>{let[m,y]=n(g);for(let _=0;_<Qi;_++)for(let v=0;v<Qi;v++)e.fillStyle=f[Math.floor(t()*f.length)],e.fillRect(m+v,y+_,1,1)},r=(g,f,m,y,_=1,v=1)=>{let[O,w]=n(g);e.fillStyle=y,e.fillRect(O+f,w+m,_,v)},o=(g,f,m,y)=>{s(g,[f,Nr(f,1.06),Nr(f,.94)]),r(g,0,0,m,16,1),r(g,0,0,m,1,16),r(g,0,15,y,16,1),r(g,15,0,y,1,16),r(g,2,2,m,4,2),r(g,2,4,m,2,2)};s(E.GRASS_TOP,["#59a83c","#63b543","#4f9934","#6ec24c","#55a138"]),s(E.DIRT,["#866043","#79553a","#946b4b","#6d4c33","#8c6547"]),s(E.GRASS_SIDE,["#866043","#79553a","#946b4b","#6d4c33"]);let a=[3,4,3,5,4,2,3,4,5,3,2,4,3,5,3,3];for(let g=0;g<16;g++){let f=a[g];for(let m=0;m<f;m++)r(E.GRASS_SIDE,g,m,m===f-1?"#45872d":"#63b844")}s(E.STONE,["#7d7d7d","#868686","#737373","#8f8f8f","#6d6d6d"]),s(E.COBBLESTONE,["#6a6a6a","#7c7c7c","#585858","#8a8a8a"]);for(let[g,f,m,y]of[[1,1,5,4],[7,1,4,3],[12,1,3,5],[1,6,4,4],[6,5,5,5],[12,7,3,4],[1,11,6,4],[8,11,7,4]])r(E.COBBLESTONE,g,f,"#929292",m,1),r(E.COBBLESTONE,g,f+y-1,"#4b4b4b",m,1),r(E.COBBLESTONE,g-1,f,"#454545",1,y);s(E.STONE_BRICK,["#7b7b7b","#848484","#757575"]),r(E.STONE_BRICK,0,0,"#969696",16,1),r(E.STONE_BRICK,0,7,"#525252",16,1),r(E.STONE_BRICK,0,8,"#969696",16,1),r(E.STONE_BRICK,0,15,"#525252",16,1),r(E.STONE_BRICK,7,0,"#525252",1,8),r(E.STONE_BRICK,15,8,"#525252",1,8),s(E.OAK_LOG_SIDE,["#665033","#57432a","#735b3b","#4d3b24"]);for(let g=1;g<16;g+=3)r(E.OAK_LOG_SIDE,g,0,"#473620",1,16);s(E.OAK_LOG_TOP,["#b5945f","#a68653","#c2a069"]),r(E.OAK_LOG_TOP,0,0,"#614c30",16,2),r(E.OAK_LOG_TOP,0,14,"#614c30",16,2),r(E.OAK_LOG_TOP,0,0,"#614c30",2,16),r(E.OAK_LOG_TOP,14,0,"#614c30",2,16),s(E.OAK_PLANKS,["#b8945f","#ad8a55","#c49f68","#a3814e"]);for(let g of[3,7,11,15])r(E.OAK_PLANKS,0,g,"#7d623b",16,1);s(E.LEAVES,["#3c8527","#499c30","#2f6e1d","#54ad39","#347821"]),s(E.SAND,["#dfd39c","#e8dca6","#d4c78e","#eee3b0"]),s(E.WATER,["#2f89e8","#3e9bfa","#2678d4","#56adff"]);for(let g=2;g<16;g+=4)r(E.WATER,g*3%10,g,"#99ceff",5,1);{let[g,f]=n(E.GLASS);e.clearRect(g,f,16,16),r(E.GLASS,0,0,"#d8f3ff",16,1),r(E.GLASS,0,15,"#9ad1ea",16,1),r(E.GLASS,0,0,"#d8f3ff",1,16),r(E.GLASS,15,0,"#9ad1ea",1,16),r(E.GLASS,3,3,"#ffffff",2,1)}s(E.BRICK,["#9e493b","#ad5344","#8f4033"]);for(let g of[3,7,11,15])r(E.BRICK,0,g,"#cbbfb3",16,1);o(E.GOLD,"#f7c622","#fff08a","#c28f08"),o(E.DIAMOND,"#4eedd9","#b8fff6","#22a898"),o(E.EMERALD_SAFE,"#23d160","#9effbe","#128a3c"),r(E.EMERALD_SAFE,6,4,"#ffffff",4,8),r(E.EMERALD_SAFE,4,6,"#ffffff",8,4),s(E.LAVA,["#ff5500","#ff7700","#e63900","#ffaa00","#ffcc22"]),r(E.LAVA,2,3,"#ffee55",5,2),r(E.LAVA,9,10,"#ffee55",4,3),s(E.SLIME,["#68d84b","#77e858","#5cc740"]),r(E.SLIME,0,0,"#9dff85",16,2),r(E.SLIME,3,3,"#48b02e",10,10),r(E.SLIME,5,5,"#8eff73",6,6),s(E.GLOWSTONE,["#ffe57f","#ffd54f","#fff8c9","#f0ad28"]),r(E.GLOWSTONE,4,4,"#ffffff",8,8),s(E.BOOKSHELF,["#b8945f","#ad8a55"]),r(E.BOOKSHELF,1,2,"#3d2c19",14,5),r(E.BOOKSHELF,1,9,"#3d2c19",14,5);let l=["#d93829","#266dd3","#f2c12e","#2ea84e","#9b4dca","#e87a24"];for(let g=2;g<14;g+=2)r(E.BOOKSHELF,g,3,l[g*3%l.length],2,4),r(E.BOOKSHELF,g,10,l[(g*5+1)%l.length],2,4);s(E.TNT_SIDE,["#d93426","#c72a1c"]),r(E.TNT_SIDE,0,5,"#f2f2f2",16,6),r(E.TNT_SIDE,3,6,"#111111",10,4),s(E.TNT_TOP,["#a8281d","#8c2017","#c73224"]),r(E.TNT_TOP,6,6,"#f0f0f0",4,4),s(E.PITCH_LIGHT,["#47b839","#50c441","#42ad34"]),s(E.PITCH_DARK,["#37992b","#3ea632","#318c26"]),s(E.PITCH_LINE,["#f4f7f5","#ffffff","#e8ede9"]);{let[g,f]=n(E.GOAL_NET);e.clearRect(g,f,16,16);for(let m=0;m<16;m+=4)r(E.GOAL_NET,m,0,"#f4f6f9",1,16),r(E.GOAL_NET,0,m,"#f4f6f9",16,1)}o(E.LEEDS_WHITE,"#f5f7fa","#ffffff","#cfd8e3"),o(E.LEEDS_BLUE,"#1D428A","#3965bd","#112959"),o(E.LEEDS_YELLOW,"#FFCD00","#ffe566","#cc9f00"),s(E.LEEDS_CREST,["#1D428A","#183978"]),r(E.LEEDS_CREST,0,0,"#FFCD00",16,2),r(E.LEEDS_CREST,0,14,"#FFCD00",16,2),r(E.LEEDS_CREST,0,0,"#FFCD00",2,16),r(E.LEEDS_CREST,14,0,"#FFCD00",2,16),r(E.LEEDS_CREST,5,4,"#ffffff",6,8),r(E.LEEDS_CREST,6,6,"#FFCD00",4,4),s(E.HARVEY_9,["#ffffff","#f3f6fb"]),r(E.HARVEY_9,0,0,"#1D428A",16,2),r(E.HARVEY_9,0,2,"#FFCD00",16,1),r(E.HARVEY_9,0,14,"#1D428A",16,2),r(E.HARVEY_9,5,4,"#1D428A",6,2),r(E.HARVEY_9,5,4,"#1D428A",2,5),r(E.HARVEY_9,9,4,"#1D428A",2,9),r(E.HARVEY_9,5,8,"#1D428A",6,2),r(E.HARVEY_9,5,11,"#1D428A",6,2),s(E.BEDROCK,["#333333","#4a4a4a","#222222","#5c5c5c"]),s(E.FLOWER_GRASS_TOP,["#5ec449","#67cf51","#54b840","#73db5c"]),r(E.FLOWER_GRASS_TOP,3,4,"#ff7eb9",2,2),r(E.FLOWER_GRASS_TOP,11,10,"#fff066",2,2),r(E.FLOWER_GRASS_TOP,9,3,"#ffffff",1,1),o(E.PEARL_MARBLE,"#f7f4fa","#ffffff","#dcd3e6"),s(E.CASTLE_PINK_BRICK,["#f788be","#ff99ca","#eb78b0"]);for(let g of[3,7,11,15])r(E.CASTLE_PINK_BRICK,0,g,"#ffe6f2",16,1);r(E.CASTLE_PINK_BRICK,7,0,"#ffe6f2",1,4),r(E.CASTLE_PINK_BRICK,3,4,"#ffe6f2",1,4),r(E.CASTLE_PINK_BRICK,11,4,"#ffe6f2",1,4),r(E.CASTLE_PINK_BRICK,7,8,"#ffe6f2",1,4),o(E.ROSE_QUARTZ,"#ffb3d9","#ffe6f3","#d97aa8"),o(E.LAVENDER_BLOCK,"#c490ff","#e5ccff","#8f59cc"),s(E.MAGENTA_SPIRE,["#d63384","#e34493","#c22574"]);for(let g=3;g<16;g+=4)r(E.MAGENTA_SPIRE,0,g,"#ff85c0",16,1);s(E.ROYAL_CARPET,["#d62865","#e0316e","#c4215a"]),r(E.ROYAL_CARPET,0,0,"#ffd43b",16,2),r(E.ROYAL_CARPET,0,14,"#ffd43b",16,2),s(E.ROSIE_CROWN,["#fff0f7","#ffe3f1"]),r(E.ROSIE_CROWN,0,0,"#ffd43b",16,2),r(E.ROSIE_CROWN,0,14,"#ffd43b",16,2),r(E.ROSIE_CROWN,0,0,"#ffd43b",2,16),r(E.ROSIE_CROWN,14,0,"#ffd43b",2,16),r(E.ROSIE_CROWN,4,4,"#ffb700",8,2),r(E.ROSIE_CROWN,7,2,"#ffb700",2,2),r(E.ROSIE_CROWN,5,7,"#d62872",2,6),r(E.ROSIE_CROWN,7,7,"#d62872",3,1),r(E.ROSIE_CROWN,10,8,"#d62872",1,2),r(E.ROSIE_CROWN,7,10,"#d62872",3,1),r(E.ROSIE_CROWN,9,11,"#d62872",2,2);{let[g,f]=n(E.PINK_GLASS);e.clearRect(g,f,16,16),r(E.PINK_GLASS,0,0,"#ffc2e2",16,2),r(E.PINK_GLASS,0,14,"#e68ab8",16,2),r(E.PINK_GLASS,0,0,"#ffc2e2",2,16),r(E.PINK_GLASS,14,0,"#e68ab8",2,16)}s(E.PURE_SNOW,["#f7fbff","#ffffff","#eaf4fc"]),s(E.SNOW_GRASS_SIDE,["#8c6547","#7d593e"]);for(let g=0;g<16;g++)for(let f=0;f<a[g];f++)r(E.SNOW_GRASS_SIDE,g,f,"#ffffff");o(E.PACKED_ICE,"#7cc6fe","#c9e9ff","#4da3e8"),o(E.FROZEN_CRYSTAL_ICE,"#9be8ff","#ffffff","#4cc3f7"),r(E.FROZEN_CRYSTAL_ICE,7,3,"#ffffff",2,10),r(E.FROZEN_CRYSTAL_ICE,3,7,"#ffffff",10,2);for(let g=0;g<16;g++){let f=g<4?"#69f0ae":g<8?"#40c4ff":g<12?"#b388ff":"#ff80ab";r(E.AURORA_GLOW,0,g,f,16,1)}s(E.FROST_BRICK,["#8bd3f7","#9ddcf9","#77c2eb"]);for(let g of[3,7,11,15])r(E.FROST_BRICK,0,g,"#e1f6ff",16,1);s(E.SNOWMAN_FACE,["#ffffff","#f2f9ff"]),r(E.SNOWMAN_FACE,4,4,"#222831",2,2),r(E.SNOWMAN_FACE,10,4,"#222831",2,2),r(E.SNOWMAN_FACE,7,7,"#ff7b00",4,2),r(E.SNOWMAN_FACE,4,11,"#222831",8,1),s(E.BIRCH_SIDE,["#f4f4f0","#eaeae4","#ffffff"]),r(E.BIRCH_SIDE,2,3,"#4a4a48",3,1),r(E.BIRCH_SIDE,10,8,"#4a4a48",4,1),s(E.BIRCH_TOP,["#d9c69e","#cfb98e"]),s(E.CHERRY_BLOSSOM,["#ff85c1","#ff9ece","#f26ca7","#ffb8dc"]),s(E.CLOUD_BOUNCE,["#ffbde6","#ffc9ec","#ffaadf"]),r(E.CLOUD_BOUNCE,4,5,"#ffffff",8,6);let c=["#ff4f79","#ff4f79","#ff9233","#ff9233","#ffe047","#ffe047","#4ee69d","#4ee69d","#4dc4ff","#4dc4ff","#8c66ff","#8c66ff","#e066ff","#e066ff","#ff85c1","#ff85c1"];for(let g=0;g<16;g++)r(E.RAINBOW_PRISM,0,g,c[g],16,1);s(E.PORTAL_ROSIE,["#d633ff","#ff66cc","#9933ff","#ffb3ff"]),r(E.PORTAL_ROSIE,4,4,"#ffffff",8,2),r(E.PORTAL_ROSIE,5,10,"#ffe066",6,2),s(E.PORTAL_HARVEY,["#1d62d9","#38b6ff","#ffcd00","#70d6ff"]),r(E.PORTAL_HARVEY,4,4,"#ffffff",8,2),r(E.PORTAL_HARVEY,5,10,"#ffcd00",6,2);let h=[[E.LEGO_RED_TOP,E.LEGO_RED_SIDE,"#e32619"],[E.LEGO_BLUE_TOP,E.LEGO_BLUE_SIDE,"#0057a8"],[E.LEGO_YELLOW_TOP,E.LEGO_YELLOW_SIDE,"#f7d117"],[E.LEGO_GREEN_TOP,E.LEGO_GREEN_SIDE,"#28a745"],[E.LEGO_ORANGE_TOP,E.LEGO_ORANGE_SIDE,"#ff7b00"],[E.LEGO_WHITE_TOP,E.LEGO_WHITE_SIDE,"#f0f3f7"],[E.LEGO_PURPLE_TOP,E.LEGO_PURPLE_SIDE,"#8b3dff"],[E.BRICK_PINK_TOP,E.BRICK_PINK_SIDE,"#ff66b3"],[E.BRICK_SKY_TOP,E.BRICK_SKY_SIDE,"#5cc8ff"],[E.BRICK_MINT_TOP,E.BRICK_MINT_SIDE,"#4ee69d"]];for(let[g,f,m]of h){let y=Nr(m,1.22),_=Nr(m,.76);r(f,0,0,m,16,16),r(f,0,0,y,16,1),r(f,0,0,y,1,16),r(f,0,15,_,16,1),r(f,15,0,_,1,16),r(f,2,2,y,1,11),r(g,0,0,m,16,16),r(g,0,0,y,16,1),r(g,0,15,_,16,1);for(let v of[2,10])for(let O of[2,10])r(g,v,O,y,4,1),r(g,v,O+1,m,4,2),r(g,v,O+3,_,4,1)}let u=g=>{s(g,["#323741","#292d36","#3c424f","#23262e"]);for(let f of[3,7,11,15])r(g,0,f,"#1d2027",16,1),r(g,f*3%11,f-1,"#484f5e",5,1)};u(E.DEEPSLATE),s(E.OBSIDIAN,["#161024","#211636","#100b1c","#2c1d47"]);for(let[g,f]of[[2,3],[9,2],[5,8],[12,10],[3,13],[10,14]])r(E.OBSIDIAN,g,f,"#4e3180",3,1),r(E.OBSIDIAN,g+1,f+1,"#6c46ab",1,1);let p=(g,f,m,y)=>{u(g);for(let[_,v]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(g,_,v,f,3,3),r(g,_,v,m,2,1),r(g,_+2,v+2,y,1,1)};p(E.COAL_ORE,"#15171c","#2c3038","#090a0c"),p(E.DEEP_GOLD_ORE,"#f5b800","#fff28c","#b57b00"),p(E.EMERALD_ORE,"#17dd62","#82ffad","#0b8f3c"),p(E.DEEP_DIAMOND_ORE,"#4eedd9","#bdfff6","#199e8d"),u(E.DINO_FOSSIL),r(E.DINO_FOSSIL,7,1,"#f4eedc",2,14);for(let g of[3,7,11])r(E.DINO_FOSSIL,2,g,"#f4eedc",12,2),r(E.DINO_FOSSIL,3,g,"#ffffff",10,1),r(E.DINO_FOSSIL,2,g+2,"#cfc4a9",2,1),r(E.DINO_FOSSIL,12,g+2,"#cfc4a9",2,1);s(E.IRON_ORE,["#7d7d7d","#868686","#737373","#8f8f8f"]);for(let[g,f]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(E.IRON_ORE,g,f,"#d8af93",3,3),r(E.IRON_ORE,g,f,"#f7decb",2,1),r(E.IRON_ORE,g+2,f+2,"#996d51",1,1);for(let g=0;g<16;g++)for(let f=0;f<16;f++){let m=(f+g)%8,y=m<4?m===0?"#f0f5fa":"#ffffff":m===4?"#ff3b47":"#d91925";r(E.CANDY_CANE,f,g,y)}s(E.PINE_NEEDLES,["#144d29","#1c6336","#0f3b1f","#227540"]);for(let[g,f,m]of[[3,3,"#ff2a38"],[11,4,"#ffe600"],[7,8,"#4eedd9"],[3,12,"#ffe600"],[12,11,"#ff5cb8"]])r(E.PINE_NEEDLES,g,f,m,2,2),r(E.PINE_NEEDLES,g,f,"#ffffff",1,1);s(E.XMAS_PRESENT,["#d91e2a","#c41622","#e82c38"]),r(E.XMAS_PRESENT,6,0,"#ffd700",4,16),r(E.XMAS_PRESENT,0,6,"#ffd700",16,4),r(E.XMAS_PRESENT,7,0,"#fff49c",2,16),r(E.XMAS_PRESENT,0,7,"#fff49c",16,2),r(E.XMAS_PRESENT,5,5,"#ffae00",6,6),r(E.XMAS_PRESENT,6,6,"#fff8bf",4,4),s(E.PORTAL_XMAS,["#16823e","#d91e2a","#1fa650","#ff3b47","#ffd700"]);for(let[g,f]of[[3,3],[11,4],[7,8],[4,12],[11,12]])r(E.PORTAL_XMAS,g,f,"#fff8bf",2,2);let d=new Tt(i);d.magFilter=mt,d.minFilter=mt,d.colorSpace=tt,d.generateMipmaps=!1,d.needsUpdate=!0;let x=new Map;for(let g of Object.values(it))g.inInventory&&x.set(g.id,I0(i,g.tiles,!!g.isLego));return{atlasCanvas:i,texture:d,iconDataUrls:x}}function I0(i,e,t){let s=document.createElement("canvas");s.width=64,s.height=64;let r=s.getContext("2d");r.imageSmoothingEnabled=!1;let o=(h,u)=>{let p=document.createElement("canvas");p.width=16,p.height=16;let d=p.getContext("2d");d.imageSmoothingEnabled=!1;let x=h%kt*16,g=Math.floor(h/kt)*16;return d.drawImage(i,x,g,16,16,0,0,16,16),u<1&&(d.fillStyle=`rgba(0,0,0,${1-u})`,d.globalCompositeOperation="source-atop",d.fillRect(0,0,16,16)),p},a=o(e[0],1),l=o(e[1],.82),c=o(e[1],.65);if(r.save(),r.translate(32,10),r.transform(1.4,.7,-1.4,.7,0,0),r.drawImage(a,0,0),r.restore(),r.save(),r.translate(9.6,21.2),r.transform(1.4,.7,0,1.55,0,0),r.drawImage(l,0,0),r.restore(),r.save(),r.translate(32,32.4),r.transform(1.4,-.7,0,1.55,0,0),r.drawImage(c,0,0),r.restore(),t)for(let[h,u]of[[32,15],[22,20],[42,20],[32,25]])r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(h-4,u-1,8,5),r.drawImage(a,1,1,4,4,h-4,u-4,8,5),r.fillStyle="rgba(255,255,255,0.35)",r.fillRect(h-3,u-4,6,2);return s.toDataURL()}var Yt=16,At=-20,kr=48,L0=kr-At,Hr=8,Ur=8,pt=Hr*Yt,yt=Ur*Yt,P0=[{dir:[0,1,0],shade:1,tileSlot:0,corners:[{pos:[0,1,1],uv:[0,1],aoOffsets:[[-1,1,0],[0,1,1],[-1,1,1]]},{pos:[1,1,1],uv:[1,1],aoOffsets:[[1,1,0],[0,1,1],[1,1,1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,1,0],[0,1,-1],[1,1,-1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,1,0],[0,1,-1],[-1,1,-1]]}]},{dir:[0,-1,0],shade:.52,tileSlot:2,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,-1,0],[0,-1,-1],[-1,-1,-1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,-1,0],[0,-1,-1],[1,-1,-1]]},{pos:[1,0,1],uv:[1,0],aoOffsets:[[1,-1,0],[0,-1,1],[1,-1,1]]},{pos:[0,0,1],uv:[0,0],aoOffsets:[[-1,-1,0],[0,-1,1],[-1,-1,1]]}]},{dir:[0,0,1],shade:.84,tileSlot:1,corners:[{pos:[0,0,1],uv:[0,1],aoOffsets:[[-1,0,1],[0,-1,1],[-1,-1,1]]},{pos:[1,0,1],uv:[1,1],aoOffsets:[[1,0,1],[0,-1,1],[1,-1,1]]},{pos:[1,1,1],uv:[1,0],aoOffsets:[[1,0,1],[0,1,1],[1,1,1]]},{pos:[0,1,1],uv:[0,0],aoOffsets:[[-1,0,1],[0,1,1],[-1,1,1]]}]},{dir:[0,0,-1],shade:.8,tileSlot:1,corners:[{pos:[1,0,0],uv:[0,1],aoOffsets:[[1,0,-1],[0,-1,-1],[1,-1,-1]]},{pos:[0,0,0],uv:[1,1],aoOffsets:[[-1,0,-1],[0,-1,-1],[-1,-1,-1]]},{pos:[0,1,0],uv:[1,0],aoOffsets:[[-1,0,-1],[0,1,-1],[-1,1,-1]]},{pos:[1,1,0],uv:[0,0],aoOffsets:[[1,0,-1],[0,1,-1],[1,1,-1]]}]},{dir:[1,0,0],shade:.7,tileSlot:1,corners:[{pos:[1,0,1],uv:[0,1],aoOffsets:[[1,0,1],[1,-1,0],[1,-1,1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,0,-1],[1,-1,0],[1,-1,-1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,0,-1],[1,1,0],[1,1,-1]]},{pos:[1,1,1],uv:[0,0],aoOffsets:[[1,0,1],[1,1,0],[1,1,1]]}]},{dir:[-1,0,0],shade:.68,tileSlot:1,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,0,-1],[-1,-1,0],[-1,-1,-1]]},{pos:[0,0,1],uv:[1,1],aoOffsets:[[-1,0,1],[-1,-1,0],[-1,-1,1]]},{pos:[0,1,1],uv:[1,0],aoOffsets:[[-1,0,1],[-1,1,0],[-1,1,1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,0,-1],[-1,1,0],[-1,1,-1]]}]}],O0=[.46,.66,.83,1],Fr=class{constructor(e){L(this,"data",new Uint8Array(pt*L0*yt));L(this,"userDeltas",new Map);L(this,"group",new he);L(this,"opaqueMat");L(this,"waterMat");L(this,"chunkMeshes",new Map);L(this,"dirtyChunks",new Set);L(this,"activeFluids",new Set);L(this,"fluidLevels",new Map);L(this,"onRecordedCell");L(this,"simulateFluids",!0);this.opaqueMat=new Be({map:e,vertexColors:!0,alphaTest:.4}),this.waterMat=new Be({map:e,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1})}hasActiveFluids(){return this.activeFluids.size>0}snapshotFluidState(){return{active:[...this.activeFluids],levels:[...this.fluidLevels]}}restoreFluidState(e){this.activeFluids=new Set(e.active),this.fluidLevels=new Map(e.levels)}clearFluidState(){this.activeFluids.clear(),this.fluidLevels.clear()}index(e,t,n){return(t-At)*(pt*yt)+n*pt+e}inBounds(e,t,n){return e>=0&&e<pt&&t>=At&&t<kr&&n>=0&&n<yt}getBlock(e,t,n){return this.inBounds(e,t,n)?this.data[this.index(e,t,n)]:0}setBlock(e,t,n,s,r=!1){if(!this.inBounds(e,t,n))return!1;let o=this.index(e,t,n);if(this.data[o]===s)return!1;if(this.data[o]=s,r&&(this.userDeltas.set(o,s),this.onRecordedCell?.(o,s)),this.simulateFluids&&(s===10||s===16))this.fluidLevels.has(o)||this.fluidLevels.set(o,s===10?6:4),this.activeFluids.add(o);else if(this.simulateFluids&&s===0){this.fluidLevels.delete(o),this.activeFluids.delete(o);for(let[p,d,x]of[[e,t+1,n],[e+1,t,n],[e-1,t,n],[e,t,n+1],[e,t,n-1]]){if(!this.inBounds(p,d,x))continue;let g=this.getBlock(p,d,x);if(g===10||g===16){let f=this.index(p,d,x);this.fluidLevels.has(f)||this.fluidLevels.set(f,g===10?6:4),this.activeFluids.add(f)}}}let l=Math.floor(e/Yt),c=Math.floor(n/Yt);this.markChunkDirty(l,c);let h=e%Yt,u=n%Yt;return h===0&&l>0&&this.markChunkDirty(l-1,c),h===Yt-1&&l<Hr-1&&this.markChunkDirty(l+1,c),u===0&&c>0&&this.markChunkDirty(l,c-1),u===Yt-1&&c<Ur-1&&this.markChunkDirty(l,c+1),!0}isSolid(e,t,n){if(t<At)return!0;if(!this.inBounds(e,t,n))return e<0||e>=pt||n<0||n>=yt;let s=this.data[this.index(e,t,n)];return it[s]?.solid??!1}isOpaqueForAO(e,t,n){if(!this.inBounds(e,t,n))return!1;let s=this.data[this.index(e,t,n)];return it[s]?.opaque??!1}markAllChunksDirty(){for(let e=0;e<Ur;e++)for(let t=0;t<Hr;t++)this.markChunkDirty(t,e)}markChunkDirty(e,t){e<0||e>=Hr||t<0||t>=Ur||this.dirtyChunks.add(`${e},${t}`)}rebuildDirtyChunks(e=64){let t=0;for(let n of Array.from(this.dirtyChunks)){this.dirtyChunks.delete(n);let[s,r]=n.split(",").map(Number);if(this.rebuildChunk(s,r),t++,t>=e)break}}rebuildChunk(e,t){let n=`${e},${t}`,s=this.chunkMeshes.get(n);s?.opaque&&(this.group.remove(s.opaque),s.opaque.geometry.dispose()),s?.water&&(this.group.remove(s.water),s.water.geometry.dispose());let r=[],o=[],a=[],l=[],c=[],h=[],u=[],p=[],d=e*Yt,x=t*Yt,g=1/kt,f=1/bs,m=8e-4;for(let _=At;_<kr;_++)for(let v=x;v<x+Yt;v++)for(let O=d;O<d+Yt;O++){let w=this.getBlock(O,_,v);if(w===0)continue;let A=it[w];if(!A)continue;let C=!!A.translucent,S=C?c:r,b=C?h:o,I=C?u:a,V=C?p:l;for(let F=0;F<6;F++){let z=P0[F],J=O+z.dir[0],K=_+z.dir[1],se=v+z.dir[2],Y=this.getBlock(J,K,se),le=it[Y];if(C){if(Y===w||le?.opaque)continue}else if(A.cutout){if(le?.opaque)continue}else if(le?.opaque)continue;let de=A.tiles[z.tileSlot],ve=de%kt,De=Math.floor(de/kt),Je=ve*g+m,$=(ve+1)*g-m,ie=1-De*f-m,xe=1-(De+1)*f+m,ne=S.length/3,Te=[];for(let Pe=0;Pe<4;Pe++){let we=z.corners[Pe];S.push(O+we.pos[0],_+we.pos[1]-((w===10||w===16)&&z.dir[1]===1?.12:0),v+we.pos[2]);let st=we.uv[0]===0?Je:$,Le=we.uv[1]===0?ie:xe;b.push(st,Le);let He=z.shade;if(A.emissive)Te.push(3),He=1;else{let B=this.isOpaqueForAO(O+we.aoOffsets[0][0],_+we.aoOffsets[0][1],v+we.aoOffsets[0][2])?1:0,_t=this.isOpaqueForAO(O+we.aoOffsets[1][0],_+we.aoOffsets[1][1],v+we.aoOffsets[1][2])?1:0,Ue=this.isOpaqueForAO(O+we.aoOffsets[2][0],_+we.aoOffsets[2][1],v+we.aoOffsets[2][2])?1:0,qe=B&&_t?0:3-(B+_t+Ue);Te.push(qe),He*=O0[qe]}I.push(He,He,He)}Te[0]+Te[2]>Te[1]+Te[3]?V.push(ne,ne+1,ne+2,ne,ne+2,ne+3):V.push(ne+1,ne+2,ne+3,ne+1,ne+3,ne),A.isLego&&F===0&&Y===0&&this.appendLegoStuds(O,_+1,v,A.tiles[0],g,f,m,r,o,a,l)}}let y={};if(l.length>0){let _=new Ot;_.setAttribute("position",new lt(r,3)),_.setAttribute("uv",new lt(o,2)),_.setAttribute("color",new lt(a,3)),_.setIndex(l),_.computeBoundingSphere();let v=new D(_,this.opaqueMat);this.group.add(v),y.opaque=v}if(p.length>0){let _=new Ot;_.setAttribute("position",new lt(c,3)),_.setAttribute("uv",new lt(h,2)),_.setAttribute("color",new lt(u,3)),_.setIndex(p),_.computeBoundingSphere();let v=new D(_,this.waterMat);v.renderOrder=2,this.group.add(v),y.water=v}this.chunkMeshes.set(n,y)}appendLegoStuds(e,t,n,s,r,o,a,l,c,h,u){let p=s%kt,d=Math.floor(s/kt),x=(p+.5)*r,g=1-(d+.5)*o,f=.14,m=.13,y=[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],_=(v,O,w,A,C)=>{let S=l.length/3;l.push(...v,...O,...w,...A),c.push(x,g,x+a,g,x+a,g+a,x,g+a);for(let b=0;b<4;b++)h.push(C,C,C);u.push(S,S+1,S+2,S,S+2,S+3)};for(let[v,O]of y){let w=e+v-m,A=e+v+m,C=n+O-m,S=n+O+m,b=t,I=t+f;_([w,I,S],[A,I,S],[A,I,C],[w,I,C],1.05),_([w,b,S],[A,b,S],[A,I,S],[w,I,S],.88),_([A,b,C],[w,b,C],[w,I,C],[A,I,C],.78),_([A,b,S],[A,b,C],[A,I,C],[A,I,S],.72),_([w,b,C],[w,b,S],[w,I,S],[w,I,C],.72)}}raycast(e,t,n=7.5,s=!1){let r=t.x,o=t.y,a=t.z,l=Math.hypot(r,o,a);if(l<1e-6)return null;let c=r/l,h=o/l,u=a/l,p=Math.floor(e.x),d=Math.floor(e.y),x=Math.floor(e.z),g=c>0?1:-1,f=h>0?1:-1,m=u>0?1:-1,y=c===0?1/0:Math.abs(1/c),_=h===0?1/0:Math.abs(1/h),v=u===0?1/0:Math.abs(1/u),O=c===0?1/0:(c>0?p+1-e.x:e.x-p)*y,w=h===0?1/0:(h>0?d+1-e.y:e.y-d)*_,A=u===0?1/0:(u>0?x+1-e.z:e.z-x)*v,C=0,S=0,b=0,I=0;for(;C<=n;){if(this.inBounds(p,d,x)){let V=this.getBlock(p,d,x);if(!(V===0||V===61||V===62||V===74||!s&&(V===10||V===16)))return{x:p,y:d,z:x,nx:S,ny:b,nz:I,placeX:p+S,placeY:d+b,placeZ:x+I,blockId:V,distance:C}}O<w?O<A?(p+=g,C=O,O+=y,S=-g,b=0,I=0):(x+=m,C=A,A+=v,S=0,b=0,I=-m):w<A?(d+=f,C=w,w+=_,S=0,b=-f,I=0):(x+=m,C=A,A+=v,S=0,b=0,I=-m)}return null}getHighestSolidY(e,t){let n=Math.max(0,Math.min(pt-1,Math.floor(e))),s=Math.max(0,Math.min(yt-1,Math.floor(t)));for(let r=kr-1;r>=At;r--)if(this.isSolid(n,r,s))return r+1;return At+1}serializeDeltas(){return Array.from(this.userDeltas.entries())}applyDeltas(e){this.userDeltas.clear();for(let[t,n]of e)t>=0&&t<this.data.length&&(this.data[t]=n,this.userDeltas.set(t,n));this.markAllChunksDirty()}detonateTNT(e,t,n,s=2.6,r,o){let a=[];this.inBounds(e,t,n)&&(this.setBlock(e,t,n,0,!0),a.push([e,t,n]));let l=Math.ceil(s),c=s*s;for(let h=-l;h<=l;h++)for(let u=-l;u<=l;u++)for(let p=-l;p<=l;p++){if(p===0&&h===0&&u===0||p*p+h*h*1.15+u*u>c)continue;let d=e+p,x=t+h,g=n+u;if(!this.inBounds(d,x,g)||x<=At)continue;let f=this.getBlock(d,x,g);if(f===0||f===64)continue;if(f===20){this.setBlock(d,x,g,0,!0),a.push([d,x,g]),o?.(d,x,g);continue}let m=it[f];!m||!m.breakable||this.setBlock(d,x,g,0,!0)&&(a.push([d,x,g]),r?.(f,d,x,g))}return a}stepFluids(e){if(this.activeFluids.size===0)return 0;let t=Array.from(this.activeFluids).slice(0,96),n=pt*yt,s=0;for(let r of t){this.activeFluids.delete(r);let o=this.data[r];if(o!==10&&o!==16)continue;let a=Math.floor(r/n),l=a+At,c=r-a*n,h=Math.floor(c/pt),u=c-h*pt,p=o===10?6:4,d=this.fluidLevels.get(r)??p;if(l-1>At){let g=this.getBlock(u,l-1,h);if(g===0){let f=this.index(u,l-1,h);this.fluidLevels.set(f,p-1),this.setBlock(u,l-1,h,o,!0)&&(s++,e?.(u,l-1,h,o)),this.activeFluids.add(r);continue}(o===10&&g===16||o===16&&g===10)&&this.setBlock(u,l-1,h,64,!0)&&(s++,e?.(u,l-1,h,64))}if(!(d<=1||!(this.isSolid(u,l-1,h)||(this.getBlock(u,l-1,h)===10||this.getBlock(u,l-1,h)===16)&&this.isSolid(u,l-2,h))))for(let[g,f]of[[u+1,h],[u-1,h],[u,h+1],[u,h-1]]){if(g<=1||g>=pt-2||f<=1||f>=yt-2)continue;let m=this.getBlock(g,l,f);if(o===10&&m===16||o===16&&m===10)this.setBlock(g,l,f,4,!0)&&(s++,e?.(g,l,f,4));else if(m===0){let _=l-1>At&&this.getBlock(g,l-1,f)===0?Math.max(d-1,3):d-1,v=this.index(g,l,f);this.fluidLevels.set(v,_),this.setBlock(g,l,f,o,!0)&&(s++,e?.(g,l,f,o))}}}return s}};var ui={targetWorld:"rosie",label:"\u{1F451} ROSIE'S CASTLE PORTAL",x:76.5,y:9.5,z:51.5,arrivalX:33.5,arrivalY:9.5,arrivalZ:61.5,arrivalYaw:0},fi={targetWorld:"harvey",label:"\u26BD HARVEY'S STADIUM PORTAL",x:45.5,y:9.5,z:58.5,arrivalX:68.5,arrivalY:10.5,arrivalZ:58.5,arrivalYaw:0},dh=[{name:"North Stand Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:23.2,maxZ:26.2},{name:"South Kop Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:61.8,maxZ:64.8}],Vr=[{id:"home",label:"Home",emoji:"\u{1F3E0}",x:68.5,y:10.5,z:58.5,yaw:0,pitch:.09},{id:"stadium",label:"Pitch",emoji:"\u26BD",x:33.5,y:9.5,z:46.8,yaw:0,pitch:-.05},{id:"lego",label:"LEGO",emoji:"\u{1F9F1}",x:92.5,y:9.5,z:56.5,yaw:0,pitch:.05},{id:"mine",label:"Mine",emoji:"\u26CF\uFE0F",x:96.5,y:9.2,z:76.2,yaw:Math.PI,pitch:-.05},{id:"lava",label:"Arena",emoji:"\u{1F30B}",x:64.5,y:9.5,z:79.5,yaw:Math.PI,pitch:.1},{id:"obby",label:"Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}],Xn={x:96.5,y:3.5,z:89.5},ts={x:96.5,y:8.5,z:79.5},ns={targetWorld:"christmas",label:"\u{1F384}\u2728 SECRET CHRISTMAS PORTAL!",x:80.5,y:-14.5,z:77.5,arrivalX:64.5,arrivalY:9.5,arrivalZ:62.5,arrivalYaw:0},Wr=[{id:"tree",label:"Xmas Tree",emoji:"\u{1F384}",x:64.5,y:9.5,z:61.5,yaw:0,pitch:.14},{id:"santa",label:"Workshop",emoji:"\u{1F385}",x:34.5,y:9.5,z:55.5,yaw:0,pitch:.08},{id:"rink",label:"Ice Rink",emoji:"\u26F8\uFE0F",x:96.5,y:9.5,z:65.5,yaw:0,pitch:.05},{id:"gifts",label:"Presents",emoji:"\u{1F381}",x:64.5,y:9.5,z:53.5,yaw:0,pitch:.1}],qr=[{id:"castle",label:"Castle",emoji:"\u{1F3F0}",x:33.5,y:9.5,z:61.5,yaw:0,pitch:.1},{id:"frozen",label:"Frozen",emoji:"\u2744\uFE0F",x:94.5,y:9.5,z:59.5,yaw:0,pitch:.12},{id:"meadow",label:"Unicorns",emoji:"\u{1F984}",x:64.5,y:9.5,z:78.5,yaw:Math.PI,pitch:.1},{id:"pool",label:"Lagoon",emoji:"\u{1F3CA}\u200D\u2640\uFE0F",x:64.5,y:9.5,z:58.5,yaw:0,pitch:.1},{id:"obby",label:"Sky Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}];var B0={H:["10001","10001","10001","11111","10001","10001","10001"],A:["01110","10001","10001","11111","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],V:["10001","10001","10001","10001","10001","01010","00100"],E:["11111","10000","10000","11110","10000","10000","11111"],Y:["10001","10001","01010","00100","00100","00100","00100"],O:["01110","10001","10001","10001","10001","10001","01110"],S:["01111","10000","10000","01110","00001","00001","11110"],I:["11111","00100","00100","00100","00100","00100","11111"],X:["10001","10001","01010","00100","01010","10001","10001"],M:["10001","11011","10101","10101","10001","10001","10001"],D:["11110","10001","10001","10001","10001","10001","11110"]};function G(i,e,t,n,s,r,o,a){let l=Math.max(0,Math.min(e,s)),c=Math.min(pt-1,Math.max(e,s)),h=Math.max(At,Math.min(t,r)),u=Math.min(47,Math.max(t,r)),p=Math.max(0,Math.min(n,o)),d=Math.min(yt-1,Math.max(n,o));for(let x=h;x<=u;x++)for(let g=p;g<=d;g++)for(let f=l;f<=c;f++)i.data[i.index(f,x,g)]=a}function es(i,e,t,n,s=7){let r=n==="to-christmas"?71:n==="to-rosie"?40:26,o=n==="to-christmas"?13:n==="to-rosie"?13:27,a=n==="to-christmas"?48:n==="to-rosie"?44:25,l=n==="to-christmas"?73:n==="to-rosie"?45:29,c=n==="to-christmas"?74:n==="to-rosie"?61:62;G(i,e-4,s,t-3,e+4,s,t+4,o),G(i,e-2,s,t-3,e+2,s,t+4,a),G(i,e-4,s+1,t-3,e+4,s+8,t+4,0),G(i,e-3,s+1,t,e-3,s+6,t+1,r),G(i,e+3,s+1,t,e+3,s+6,t+1,r),G(i,e-3,s+6,t,e+3,s+6,t+1,r),G(i,e-2,s+1,t,e+2,s+5,t+1,c);for(let h of[t,t+1])i.data[i.index(e-3,s+6,h)]=18,i.data[i.index(e+3,s+6,h)]=18;G(i,e-2,s+7,t,e+2,s+7,t+1,o),i.data[i.index(e,s+8,t)]=l,i.data[i.index(e,s+8,t+1)]=l}function uh(i,e){let t=[[45,9,77,17],[41,12,81,e?58:30],[37,14,84,e?59:31],[34,16,88,e?56:17],[34,20,93,e?57:32],[38,22,97,e?60:33],[42,24,99,e?56:17]];for(let[n,s,r,o]of t)G(i,n-1,s,r-1,n+1,s,r+1,o);G(i,38,27,101,46,27,109,e?56:39),G(i,39,28,102,45,28,108,13),i.data[i.index(42,29,105)]=e?45:29,i.data[i.index(39,29,102)]=14,i.data[i.index(45,29,102)]=14,i.data[i.index(39,29,108)]=18,i.data[i.index(45,29,108)]=18}function pl(i,e="harvey"){if(i.userDeltas.clear(),i.clearFluidState(),i.data.fill(0),e==="christmas"){V0(i),i.markAllChunksDirty();return}if(e==="rosie"||e==="frozen"||e==="rainbow"){U0(i,e),i.markAllChunksDirty();return}if(e==="lego"){zr(i);for(let t=0;t<yt;t++)for(let n=0;n<pt;n++){for(let r=2;r<=6;r++)i.data[i.index(n,r,t)]=2;let s=(Math.floor(n/16)+Math.floor(t/16))%2===0;i.data[i.index(n,7,t)]=s?33:1}Gr(i,"HARVEY",52,!1),hh(i),es(i,76,51,"to-rosie"),i.markAllChunksDirty();return}zr(i);for(let t=0;t<yt;t++)for(let n=0;n<pt;n++){let s=Math.sin(n*.075)*2.1+Math.cos(t*.07)*2.1+Math.sin((n+t)*.045)*1.6,r=Math.round(7.5+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35)));let o=n>=11&&n<=55&&t>=18&&t<=70,a=n>=55&&n<=80&&t>=46&&t<=76,l=n>=78&&n<=112&&t>=26&&t<=64,c=n>=46&&n<=84&&t>=75&&t<=112,h=n>=84&&n<=105&&t>=74&&t<=97;(o||a||l||c||h)&&(r=7);let u=!o&&!a&&!l&&!c&&!h&&t>66&&t<74&&n>84&&n<118;u&&(r=5);for(let p=2;p<=r;p++){let d=3;if(p===r)d=r<=5?9:1;else if(p>=r-2)d=2;else{let g=((n*26544357^p*19349663^t*83492791)>>>0)%100;g<9?d=70:g>=9&&g<16&&(d=65)}i.data[i.index(n,p,t)]=d}u&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}Gr(i,e==="daddy"?"DADDY":"HARVEY",52,!1),D0(i),N0(i),hh(i),k0(i),uh(i,!1),H0(i),es(i,76,51,"to-rosie");for(let[t,n]of[[8,18],[6,40],[8,66],[18,82],[108,80],[114,48],[116,26],[92,18],[38,14]])fh(i,t,i.getHighestSolidY(t,n),n,6,8);i.markAllChunksDirty()}function fh(i,e,t,n,s,r){G(i,e,t,n,e,t+4,n,s),G(i,e-2,t+3,n-2,e+2,t+4,n+2,r),G(i,e-1,t+5,n-1,e+1,t+6,n+1,r),G(i,e,t,n,e,t+4,n,s)}function Gr(i,e,t,n){let o=n?42:26,a=n?13:27;G(i,t-2,12,14,t+e.length*6+1,14,16,o),G(i,t-2,14,16,t+e.length*6+1,14,16,a);for(let l=0;l<e.length;l++){let c=B0[e[l]];if(!c)continue;let h=t+l*6,u=n?l%2===0?41:50:25,p=n?43:26;for(let d=0;d<7;d++)for(let x=0;x<5;x++)if(c[d][x]==="1"){let g=15+(6-d);i.data[i.index(h+x,g,16)]=d===0?13:u,i.data[i.index(h+x,g,15)]=p}}for(let l=t;l<=t+e.length*6-2;l+=6)i.data[i.index(l,14,17)]=18}function D0(i){for(let l=24;l<=64;l++){let c=Math.floor((l-26)/3)%2===0;for(let h=17;h<=49;h++){i.data[i.index(h,7,l)]=c?21:22;for(let u=8;u<=24;u++)i.data[i.index(h,u,l)]=0}}for(let l=19;l<=47;l++)i.data[i.index(l,7,26)]=23,i.data[i.index(l,7,62)]=23,i.data[i.index(l,7,44)]=23;for(let l=26;l<=62;l++)i.data[i.index(19,7,l)]=23,i.data[i.index(47,7,l)]=23;for(let l=-4;l<=4;l++)for(let c=-4;c<=4;c++)Math.round(Math.hypot(c,l))===4&&(i.data[i.index(33+c,7,44+l)]=23);i.data[i.index(33,7,44)]=23;for(let l=26;l<=40;l++)i.data[i.index(l,7,32)]=23,i.data[i.index(l,7,56)]=23;for(let l=0;l<=6;l++)i.data[i.index(26,7,26+l)]=23,i.data[i.index(40,7,26+l)]=23,i.data[i.index(26,7,62-l)]=23,i.data[i.index(40,7,62-l)]=23;let a=(l,c)=>{let h=l+c*3,u=Math.min(l,h),p=Math.max(l,h);G(i,29,8,h,37,12,h,24),G(i,29,12,u,37,12,p,24),G(i,29,8,u,29,12,p,24),G(i,37,8,u,37,12,p,24),G(i,29,8,l,29,12,l,25),G(i,37,8,l,37,12,l,25),G(i,29,12,l,37,12,l,25),G(i,30,8,Math.min(l,l+c*2),36,11,Math.max(l,l+c*2),0)};a(26,-1),a(62,1);for(let l=0;l<5;l++){let c=8+l,h=l%3===0?26:l%3===1?25:27;G(i,16-l,8,24,16-l,c,64,h),G(i,50+l,8,24,50+l,c,41,h),G(i,50+l,8,47,50+l,c,64,h)}G(i,11,14,24,12,15,64,26),G(i,12,15,24,12,15,64,27);for(let l=28;l<=60;l+=8)i.data[i.index(12,14,l)]=28,i.data[i.index(54,14,l)]=29;G(i,54,14,24,55,15,41,26),G(i,54,14,47,55,15,64,26),G(i,50,12,41,55,13,47,26),i.data[i.index(55,13,44)]=29,i.data[i.index(55,13,43)]=28,i.data[i.index(55,13,45)]=28;for(let[l,c]of[[15,21],[51,21],[15,67],[51,67]])G(i,l,8,c,l,21,c,5),G(i,l-1,22,c-1,l+1,24,c+1,18),G(i,l-1,25,c-1,l+1,25,c+1,26)}function N0(i){G(i,50,7,43,66,7,45,5),G(i,63,7,43,65,7,79,5),G(i,65,7,54,86,7,56,5);let e=67,t=73,n=60,s=66;G(i,e,7,n,t,11,s,7),G(i,e+1,8,n+1,t-1,11,s-1,0);for(let r of[e,t])for(let o of[n,s])G(i,r,8,o,r,11,o,6);G(i,e,8,n+2,e,10,n+4,0),G(i,e+2,9,n,e+4,10,n,11),G(i,t,9,n+2,t,10,n+4,11),G(i,t-1,8,s-1,t-1,9,s-1,19),i.data[i.index(e+3,11,n+3)]=18,i.data[i.index(e,11,n+3)]=29,G(i,e-1,12,n-1,t+1,12,s+1,30),G(i,e,13,n,t,13,s,32),G(i,60,8,52,61,8,53,17)}function hh(i){G(i,84,7,38,100,7,54,33);let e=[30,32,31,34,36];for(let t=0;t<=16;t++){let n=e[t%e.length];i.data[i.index(84+t,7,38)]=n,i.data[i.index(84+t,7,54)]=n,i.data[i.index(84,7,38+t)]=n,i.data[i.index(100,7,38+t)]=n}G(i,88,8,32,89,13,34,30),G(i,95,8,32,96,13,34,31),G(i,88,14,32,96,15,34,32),G(i,90,16,32,94,16,34,34),G(i,103,8,42,106,9,47,31),G(i,103,10,43,106,11,48,30),G(i,103,12,42,106,13,46,32),G(i,80,8,45,82,8,47,17)}function k0(i){let e=[[64,8,83,15],[64,9,86,30],[61,10,89,32],[58,11,91,17],[58,14,95,15],[62,15,97,31],[66,16,97,34],[70,17,95,7],[68,8,84,31],[71,9,86,33],[73,10,89,32],[74,11,92,17]];for(let[t,n,s,r]of e)G(i,t-1,8,s-1,t+1,n-1,s+1,5),G(i,t-1,n,s-1,t+1,n,s+1,r);G(i,63,8,100,65,17,102,5),G(i,61,18,98,67,18,104,13),G(i,62,18,99,66,18,103,15),i.data[i.index(64,19,101)]=29,i.data[i.index(61,19,98)]=18,i.data[i.index(67,19,98)]=18,i.data[i.index(61,19,104)]=18,i.data[i.index(67,19,104)]=18}function zr(i){for(let n=0;n<yt;n++)for(let s=0;s<pt;s++){i.data[i.index(s,At,n)]=37;let r=s===0||s===pt-1||n===0||n===yt-1;for(let o=At+1;o<=1;o++){if(r){i.data[i.index(s,o,n)]=37;continue}let a=o<=-18&&(s*7+n*11)%5===0?64:63,c=((s*73856093^o*19349663^n*83492791)>>>0)%100;o<=-10&&c<4?a=68:o<=-9&&c>=4&&c<7?a=69:o<=-5&&c>=7&&c<12?a=66:o<=-4&&c>=12&&c<17?a=67:c>=17&&c<23?a=70:c>=23&&c<29&&(a=65),i.data[i.index(s,o,n)]=a}}let e=(n,s,r,o,a,l)=>{for(let c=a;c<=l;c++){let h=(c-a)/Math.max(1,l-a),u=h>.55?1-(h-.55)*.95:1,p=r*u,d=o*u;for(let x=Math.max(2,Math.floor(s-d));x<=Math.min(yt-3,Math.ceil(s+d));x++)for(let g=Math.max(2,Math.floor(n-p));g<=Math.min(pt-3,Math.ceil(n+p));g++){let f=(g-n)/Math.max(1,p),m=(x-s)/Math.max(1,d);f*f+m*m<=1&&(i.data[i.index(g,c,x)]=0)}}for(let c=0;c<16;c++){let h=c/16*Math.PI*2,u=Math.round(n+Math.cos(h)*(r-1.5)),p=Math.round(s+Math.sin(h)*(o-1.5));if(i.inBounds(u,a-1,p)){let g=c%4===0?68:c%4===1?66:c%4===2?67:18;i.data[i.index(u,a,p)]=g}let d=Math.round(n+Math.cos(h)*(r*.55)),x=Math.round(s+Math.sin(h)*(o*.55));c%2===0&&i.inBounds(d,l,x)&&(i.data[i.index(d,l,x)]=c%4===0?51:18)}};e(94,90,13,12,-15,-3),e(66,64,13,12,-15,-4),e(34,44,13,12,-15,-4);let t=(n,s,r,o)=>{let a=Math.max(Math.abs(r-n),Math.abs(o-s));for(let l=0;l<=a;l++){let c=a===0?0:l/a,h=Math.round(n+(r-n)*c),u=Math.round(s+(o-s)*c);G(i,h-2,-15,u-2,h+2,-11,u+2,0),G(i,h-2,-16,u-2,h+2,-16,u+2,63),l%5===0&&(i.data[i.index(h,-11,u)]=18,i.data[i.index(h-2,-14,u)]=66,i.data[i.index(h+2,-14,u)]=68)}};t(86,84,73,69),t(59,59,41,49),G(i,95,-4,91,97,0,93,0),G(i,94,-16,90,98,-16,94,15),G(i,95,-15,91,97,-15,93,17),G(i,91,-9,89,93,-9,91,17),G(i,91,-10,89,93,-10,91,13),G(i,86,-15,86,88,-12,88,68),i.data[i.index(87,-11,87)]=14,i.data[i.index(87,-10,87)]=51,G(i,61,-12,64,71,-12,64,69);for(let n of[62,65,68])G(i,n,-15,61,n,-12,61,69),G(i,n,-15,67,n,-12,67,69),G(i,n,-12,61,n,-12,67,69);G(i,72,-13,62,74,-10,66,69),i.data[i.index(74,-11,63)]=18,i.data[i.index(74,-11,65)]=18,G(i,65,-15,58,67,-15,60,17),G(i,31,-15,41,37,-15,47,66),G(i,32,-14,42,36,-14,46,68),G(i,33,-13,43,35,-13,45,14),i.data[i.index(34,-12,44)]=29,i.data[i.index(34,-11,44)]=18,G(i,39,-15,43,41,-15,45,17),e(80,77,9,9,-15,-4),G(i,73,-16,70,87,-16,84,47),es(i,80,77,"to-christmas",-16);for(let[n,s]of[[75,73],[85,73],[75,82],[85,82]])G(i,n,-15,s,n,-12,s,71),i.data[i.index(n,-11,s)]=18;i.data[i.index(76,-15,75)]=73,i.data[i.index(84,-15,75)]=73}function H0(i){G(i,65,7,75,98,7,77,5),G(i,92,7,75,100,7,81,5),G(i,91,8,75,101,16,80,0),G(i,91,8,82,101,11,96,3),G(i,91,12,82,101,12,96,1),G(i,92,13,83,100,13,95,1),G(i,92,1,81,100,11,95,37),G(i,93,2,82,99,10,94,5),G(i,94,3,87,98,9,93,0);for(let e=0;e<5;e++){let t=82+e,n=7-e;G(i,94,2,t,98,n,t,5),G(i,94,n+1,t,98,Math.min(10,n+4),t,0),e%2===0&&(i.data[i.index(94,Math.min(10,n+3),t)]=18,i.data[i.index(98,Math.min(10,n+3),t)]=18)}for(let[e,t]of[[94,87],[98,87],[94,93],[98,93]])G(i,e,3,t,e,6,t,26),i.data[i.index(e,7,t)]=18;G(i,95,2,88,97,2,90,13),i.data[i.index(96,3,89)]=14,G(i,95,1,91,97,2,93,63),G(i,92,8,80,93,13,81,6),G(i,99,8,80,100,13,81,6),G(i,92,12,80,100,13,81,7),G(i,94,8,80,98,11,80,0),i.data[i.index(93,11,79)]=18,i.data[i.index(99,11,79)]=18,G(i,94,14,80,98,14,81,13),G(i,95,15,80,97,15,80,14),i.data[i.index(96,16,80)]=29,G(i,94,8,81,98,11,81,64),i.data[i.index(96,9,81)]=13,i.data[i.index(96,10,81)]=14}function ml(i,e=!1){for(let t=8;t<=11;t++)for(let n=94;n<=98;n++)i.setBlock(n,t,81,0,e),t>=8&&i.setBlock(n,t,80,0,e)}function U0(i,e){zr(i);for(let t=0;t<yt;t++)for(let n=0;n<pt;n++){let s=e==="frozen"||e==="rosie"&&n>=76&&t<=68,r=e==="rainbow"?0:Math.sin(n*.07)*1.8+Math.cos(t*.07)*1.8+Math.sin((n+t)*.04)*1.3,o=Math.round(7.4+r);t<18&&(o=Math.max(o,11+Math.round((18-t)*.35)));let a=n>=14&&n<=53&&t>=22&&t<=65,l=n>=53&&n<=77&&t>=38&&t<=74,c=n>=77&&n<=112&&t>=22&&t<=64,h=n>=44&&n<=86&&t>=74&&t<=112;(a||l||c||h||e==="rainbow")&&(o=7);let u=e==="rosie"&&n>=17&&n<=49&&t>=25&&t<=55&&(n<=19||n>=47||t<=27||t>=53)&&!(n>=31&&n<=35&&t>=52),p=e==="rosie"&&n>=57&&n<=71&&t>=42&&t<=51;(u||p)&&(o=5);for(let d=2;d<=o;d++){let x=d<=o-2?3:2;if(d<=o-2){let f=((n*26544357^d*19349663^t*83492791)>>>0)%100;f<9?x=70:f>=9&&f<16&&(x=65)}d===o&&(o<=5?x=s?49:39:s?x=47:x=38),i.data[i.index(n,d,t)]=x}(u||p)&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}if(Gr(i,"ROSIE",50,!0),e!=="frozen"&&F0(i),e!=="rainbow"&&G0(i,e==="frozen"?48:94),z0(i),uh(i,!0),e==="rosie"){G(i,35,7,57,94,7,59,39),G(i,63,7,52,65,7,81,39),G(i,63,7,41,72,7,52,41);for(let t=42;t<=51;t++)for(let n=57;n<=71;n++)i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10;G(i,64,8,51,64,8,52,13),i.data[i.index(64,8,50)]=56}es(i,45,58,"to-harvey");for(let[t,n,s]of[[10,32,!1],[10,56,!1],[24,74,!1],[88,82,!1],[104,74,!1],[82,20,!0],[114,34,!0],[114,54,!0],[42,16,!1]]){let r=s||e==="frozen";fh(i,t,i.getHighestSolidY(t,n),n,r?49:54,r?50:55)}}function Ss(i,e,t,n){for(let s=8;s<=n;s++){let r=s%4===0?39:40;G(i,e-2,s,t-2,e+2,s,t+2,r),i.data[i.index(e-2,s,t-2)]=0,i.data[i.index(e+2,s,t-2)]=0,i.data[i.index(e-2,s,t+2)]=0,i.data[i.index(e+2,s,t+2)]=0}G(i,e-3,n+1,t-3,e+3,n+1,t+3,43),G(i,e-2,n+2,t-2,e+2,n+3,t+2,43),G(i,e-1,n+4,t-1,e+1,n+5,t+1,42),G(i,e,n+6,t,e,n+8,t,13),i.data[i.index(e,n+9,t)]=18}function F0(i){G(i,20,7,28,46,7,52,39),G(i,22,8,30,44,13,50,40),G(i,23,8,31,43,13,49,0);for(let e=22;e<=44;e+=2)i.data[i.index(e,14,30)]=13,i.data[i.index(e,14,50)]=13;for(let e=30;e<=50;e+=2)i.data[i.index(22,14,e)]=13,i.data[i.index(44,14,e)]=13;for(let e of[26,39])G(i,e,10,50,e+1,12,50,46),G(i,e,10,30,e+1,12,30,46);G(i,28,14,31,38,18,41,41),G(i,29,14,32,37,17,40,0),G(i,31,15,41,35,17,41,46),i.data[i.index(33,16,41)]=45,Ss(i,22,30,16),Ss(i,44,30,16),Ss(i,22,50,16),Ss(i,44,50,16),Ss(i,33,35,22),G(i,31,8,50,35,12,50,0),G(i,30,12,50,36,13,50,13),i.data[i.index(33,13,50)]=45,G(i,31,7,33,35,7,60,39),G(i,32,7,33,34,7,60,44),G(i,31,8,32,35,8,34,13),G(i,32,9,32,34,11,32,13),i.data[i.index(33,9,33)]=44,i.data[i.index(32,9,33)]=13,i.data[i.index(34,9,33)]=13,i.data[i.index(33,10,32)]=45,i.data[i.index(33,12,32)]=14,G(i,26,8,57,27,8,58,56)}function G0(i,e){G(i,e-12,7,28,e+12,7,56,48),G(i,e-9,7,31,e+9,7,49,49),G(i,e-8,8,32,e+8,14,48,52),G(i,e-7,8,33,e+7,14,47,0);for(let n=0;n<5;n++){let s=8+n,r=54-n;G(i,e-2,8,r,e+2,s,r,50),i.data[i.index(e-3,s+1,r)]=14,i.data[i.index(e+3,s+1,r)]=14}G(i,e-2,8,48,e+2,11,48,0),G(i,e-4,12,47,e+4,12,50,50),G(i,e-2,13,48,e+2,15,48,0);for(let[n,s,r]of[[e-8,32,20],[e+8,32,20],[e-8,48,20],[e+8,48,20],[e,40,27]])G(i,n-2,8,s-2,n+2,r-5,s+2,49),G(i,n-1,r-4,s-1,n+1,r-2,s+1,50),G(i,n,r-1,s,n,r,s,14),i.data[i.index(n,r+1,s)]=51;G(i,e-6,8,34,e+6,15,46,0),G(i,e-1,8,38,e+1,9,40,14),i.data[i.index(e,10,39)]=51;for(let[n,s]of[[e-6,53],[e+6,53],[e+9,51]])i.data[i.index(n,8,s)]=48,i.data[i.index(n,9,s)]=48,i.data[i.index(n,10,s)]=53}function z0(i){let e=[58,32,60,59,36];for(let n=82;n<=90;n++)for(let s=58;s<=70;s++){let r=s===58||s===70||n===82||n===90;i.data[i.index(s,7,n)]=r?e[(s+n)%e.length]:35}let t=[30,58,32,60,59,36,57];for(let n=0;n<t.length;n++){let s=14-n*.85;for(let r=0;r<=180;r+=4){let o=r*Math.PI/180,a=Math.round(64+Math.cos(o)*s),l=Math.round(8+Math.sin(o)*s*.95);i.inBounds(a,l,98)&&(i.data[i.index(a,l,98)]=t[n],i.data[i.index(a,l,99)]=t[n])}}G(i,49,8,97,52,9,100,56),G(i,76,8,97,79,9,100,56)}function V0(i){zr(i);for(let t=0;t<yt;t++)for(let n=0;n<pt;n++){let s=Math.sin(n*.065)*1.6+Math.cos(t*.065)*1.6+Math.sin((n+t)*.04)*1.2,r=Math.round(7.4+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35))),n>=20&&n<=112&&t>=26&&t<=78&&(r=7);for(let o=2;o<=r;o++){let a=3;o===r?a=47:o>=r-1&&(a=48),i.data[i.index(n,o,t)]=a}}Gr(i,"XMAS",53,!0),G(i,34,7,56,98,7,60,39),G(i,62,7,38,66,7,70,39),G(i,62,8,45,66,13,49,6);let e=[[11,13,8],[14,17,7],[18,21,5],[22,25,4],[26,28,3],[29,30,1]];for(let[t,n,s]of e)for(let r=t;r<=n;r++)for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++)if(a*a+o*o<=s*s+1){let l=a*a+o*o>=(s-1)*(s-1),c=72;if(l&&(Math.abs(a)+Math.abs(o)+r)%5===0){let h=a*3+o*7+r&3;c=h===0?30:h===1?13:h===2?14:18}i.data[i.index(64+a,r,47+o)]=c}G(i,64,31,47,64,34,47,13),G(i,62,32,47,66,32,47,13),i.data[i.index(64,32,47)]=18;for(let[t,n,s]of[[59,51,2],[61,52,1],[67,52,2],[69,51,1],[58,46,2],[70,46,2],[60,42,1],[68,42,1]])G(i,t,8,n,t+1,7+s,n+1,73);G(i,26,7,36,42,7,50,7),G(i,27,8,37,41,13,49,6),G(i,28,8,38,40,12,48,0),G(i,32,8,49,36,11,49,0);for(let t of[27,31,37,41])G(i,t,8,50,t,13,50,71);for(let t=0;t<4;t++)G(i,26+t,14+t,36+t,42-t,14+t,50-t,t%2===0?30:48);G(i,29,8,38,31,19,40,12),i.data[i.index(30,9,40)]=18,G(i,33,8,41,38,9,43,73),G(i,84,7,34,108,7,60,49);for(let t=84;t<=108;t++)i.data[i.index(t,8,34)]=71,i.data[i.index(t,8,60)]=71;for(let t=34;t<=60;t++)i.data[i.index(84,8,t)]=71,i.data[i.index(108,8,t)]=71;for(let t of[36,58])G(i,93,8,t,93,11,t,71),G(i,99,8,t,99,11,t,71),G(i,93,11,t,99,11,t,71);for(let[t,n]of[[48,54],[80,54],[60,62],[68,62]])i.data[i.index(t,8,n)]=48,i.data[i.index(t,9,n)]=48,i.data[i.index(t,10,n)]=53;es(i,50,65,"to-harvey",7),es(i,78,65,"to-rosie",7)}var Xr=class{constructor(){L(this,"group",new he);L(this,"position",new P(33.5,8.5,44.5));L(this,"velocity",new P(0,0,0));L(this,"radius",.42);L(this,"goldenMode",!1);L(this,"ballMesh");L(this,"shadowMesh");L(this,"goalCooldown",0);L(this,"onGoalScored");L(this,"onBallKick");this.ballMesh=this.createVoxelBallMesh(!1),this.group.add(this.ballMesh);let e=new wr(.42,12);e.rotateX(-Math.PI/2),this.shadowMesh=new D(e,new Be({color:0,transparent:!0,opacity:.28})),this.group.add(this.shadowMesh)}setGoldenMode(e){this.goldenMode!==e&&(this.goldenMode=e,this.group.remove(this.ballMesh),this.ballMesh.geometry.dispose(),this.ballMesh=this.createVoxelBallMesh(e),this.group.add(this.ballMesh))}createVoxelBallMesh(e){let t=o=>{let a=document.createElement("canvas");a.width=16,a.height=16;let l=a.getContext("2d");l.fillStyle=e?"#ffd633":"#f7f9fc",l.fillRect(0,0,16,16),l.fillStyle=e?"#1D428A":"#1b1f26",o?(l.fillRect(6,0,4,4),l.fillRect(6,12,4,4),l.fillRect(0,6,4,4),l.fillRect(12,6,4,4)):(l.fillRect(5,4,6,7),l.fillRect(4,5,8,5),l.fillRect(0,0,3,3),l.fillRect(13,0,3,3),l.fillRect(0,13,3,3),l.fillRect(13,13,3,3)),l.fillStyle=e?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",l.fillRect(0,0,16,1),l.fillRect(0,0,1,16);let c=new Tt(a);return c.magFilter=mt,c.minFilter=mt,c.colorSpace=tt,new ae({map:c})},n=t(!1),s=t(!0),r=new U(.72,.72,.72);return new D(r,[n,n,s,s,n,n])}resetToCentreSpot(){this.position.set(33.5,8.6,44.5),this.velocity.set(0,2.5,0)}summonInFrontOfPlayer(e,t,n){let s=e.x-Math.sin(t)*1.65,r=e.z-Math.cos(t)*1.65,o=n.getHighestSolidY(s,r);this.position.set(s,Math.max(e.y+.55,o+.55),r),this.velocity.set(0,2.4,0)}superKick(e,t=18.5){let n=new P(e.x,0,e.z);n.lengthSq()<.001&&n.set(0,0,-1),n.normalize(),this.velocity.x=n.x*t,this.velocity.z=n.z*t,this.velocity.y=Math.max(5.8,e.y*11.5+6.4),this.onBallKick?.(1)}update(e,t,n,s,r){let o=Math.min(e,.05);this.goalCooldown>0&&(this.goalCooldown-=o),this.velocity.y-=21*o;let a=this.position.x-n.x,l=this.position.z-n.z,c=this.position.y-(n.y+.55),h=Math.hypot(a,l);if(h<.88&&Math.abs(c)<1.15){let f=h>.01?a/h:0,m=h>.01?l/h:-1,y=Math.max(5.5,Math.hypot(s.x,s.z)*1.45);this.velocity.x=f*y,this.velocity.z=m*y,this.velocity.y<2.2&&(this.velocity.y=2.6),this.position.x=n.x+f*.9,this.position.z=n.z+m*.9,this.onBallKick?.(.45)}r&&Math.hypot(this.position.x-r.x,this.position.z-r.z)<.85&&this.position.y<r.y+1.85&&(this.velocity.z=Math.abs(this.velocity.z)*.75+4.5,this.velocity.x+=(this.position.x-r.x)*6,this.velocity.y=4.2,this.onBallKick?.(.6)),this.position.y+=this.velocity.y*o,t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y-this.radius),Math.floor(this.position.z))?(this.position.y=Math.floor(this.position.y-this.radius)+1+this.radius,Math.abs(this.velocity.y)>1.6?this.velocity.y=-this.velocity.y*.64:this.velocity.y=0,this.velocity.x*=Math.pow(.22,o),this.velocity.z*=Math.pow(.22,o)):(this.velocity.x*=Math.pow(.75,o),this.velocity.z*=Math.pow(.75,o)),this.velocity.y>0&&t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y+this.radius),Math.floor(this.position.z))&&(this.velocity.y=-this.velocity.y*.6);let u=this.position.x+this.velocity.x*o;t.isSolid(Math.floor(u+Math.sign(this.velocity.x)*this.radius),Math.floor(this.position.y),Math.floor(this.position.z))?this.velocity.x=-this.velocity.x*.68:this.position.x=u;let p=this.position.z+this.velocity.z*o;if(t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(p+Math.sign(this.velocity.z)*this.radius))){let m=t.getBlock(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(p+Math.sign(this.velocity.z)*this.radius))===24?.2:.68;this.velocity.z=-this.velocity.z*m}else this.position.z=p;this.ballMesh.position.copy(this.position),this.ballMesh.rotation.x+=this.velocity.z*o*1.9,this.ballMesh.rotation.z-=this.velocity.x*o*1.9;let d=t.getHighestSolidY(this.position.x,this.position.z);this.shadowMesh.position.set(this.position.x,d+.02,this.position.z);let x=Math.max(0,this.position.y-d),g=Math.max(.35,1-x*.08);if(this.shadowMesh.scale.set(g,g,g),this.goalCooldown<=0){for(let m of dh)if(this.position.x>=m.minX&&this.position.x<=m.maxX&&this.position.y>=m.minY&&this.position.y<=m.maxY&&this.position.z>=m.minZ&&this.position.z<=m.maxZ){this.goalCooldown=2.6,this.onGoalScored?.(m.name,this.position.clone());return}if(this.velocity.length()>3){let m=Math.floor(this.position.x),y=Math.floor(this.position.y),_=Math.floor(this.position.z);for(let[v,O]of[[1,0],[-1,0],[0,1],[0,-1]])if(t.getBlock(m+v,y,_+O)===24&&(_<22||_>66||m<27||m>39)){this.goalCooldown=2.6,this.onGoalScored?.("Harvey's Custom Goal",this.position.clone());return}}}}},Yr=class{constructor(){L(this,"group",new he);L(this,"keeperPos",new P(33.5,8,26.8));L(this,"keeperEnabled",!0);L(this,"keeperGroup",new he);L(this,"keeperTime",0);L(this,"sheepList",[]);L(this,"cloudsGroup",new he);L(this,"particles",[]);this.buildGoalkeeper(),this.buildSheepFlock(),this.buildVoxelClouds()}buildGoalkeeper(){let e=new ae({color:2080603}),t=new ae({color:16764160}),n=new ae({color:1124697}),s=new ae({color:15777943}),r=new D(new U(.42,.62,.22),n);r.position.y=.31;let o=new D(new U(.48,.62,.25),e);o.position.y=.92;let a=new D(new U(.44,.44,.44),s);a.position.y=1.46;let l=new D(new U(.46,.12,.52),t);l.position.set(0,1.66,-.03);let c=new D(new U(.18,.52,.18),t);c.position.set(-.38,1.05,0),c.rotation.z=.35;let h=c.clone();h.position.x=.38,h.rotation.z=-.35,this.keeperGroup.add(r,o,a,l,c,h),this.keeperGroup.position.copy(this.keeperPos),this.group.add(this.keeperGroup)}buildSheepFlock(){let e=[[56,32,16119802],[60,35,1917578],[74,48,16764160],[85,68,16119802],[42,76,16764160],[22,75,1917578]],t=new ae({color:14271405}),n=new ae({color:7034951});for(let[s,r,o]of e){let a=new he,l=new ae({color:o}),c=new D(new U(.68,.56,.96),l);c.position.y=.58;let h=new D(new U(.42,.42,.44),t);h.position.set(0,.78,-.56);for(let[u,p]of[[-.2,-.32],[.2,-.32],[-.2,.32],[.2,.32]]){let d=new D(new U(.16,.36,.16),n);d.position.set(u,.18,p),a.add(d)}a.add(c,h),this.group.add(a),this.sheepList.push({mesh:a,x:s,z:r,dir:Math.random()*Math.PI*2,timer:2})}}buildVoxelClouds(){let e=new Be({color:16777215,transparent:!0,opacity:.86});for(let t=0;t<14;t++){let n=6+t%4*3,s=4+t*3%4*2,r=new D(new U(n,1.4,s),e);r.position.set(t*23%128,34+t%3*2,t*31%128),this.cloudsGroup.add(r)}this.group.add(this.cloudsGroup)}spawnParticles(e,t,n=18,s=5.5){let r=new U(.16,.16,.16);for(let o=0;o<n;o++){let a=new Be({color:t[o%t.length]}),l=new D(r,a);l.position.copy(e);let c=Math.random()*Math.PI*2,h=(.35+Math.random()*.75)*s;this.group.add(l),this.particles.push({mesh:l,vx:Math.cos(c)*h,vy:2.5+Math.random()*s,vz:Math.sin(c)*h,life:.65+Math.random()*.55})}}spawnGoalFireworks(e){let t=[1917578,16764160,16777215,3761597,16770406];this.spawnParticles(e.clone().add(new P(0,1.6,0)),t,42,8.5)}update(e,t){let n=Math.min(e,.05);this.keeperGroup.visible=this.keeperEnabled,this.keeperEnabled&&(this.keeperTime+=n*1.45,this.keeperPos.x=33.5+Math.sin(this.keeperTime)*2.35,this.keeperPos.y=8+Math.abs(Math.sin(this.keeperTime*2))*.18,this.keeperGroup.position.copy(this.keeperPos));for(let s of this.sheepList){s.timer-=n,s.timer<=0&&(s.dir+=(Math.random()-.5)*2.2,s.timer=2.5+Math.random()*3);let r=s.x-Math.sin(s.dir)*n*.85,o=s.z-Math.cos(s.dir)*n*.85,a=t.getHighestSolidY(s.x,s.z),l=t.getHighestSolidY(r,o);Math.abs(l-a)<=1&&r>6&&r<120&&o>18&&o<120?(s.x=r,s.z=o):s.dir+=Math.PI*.75,s.mesh.position.set(s.x,t.getHighestSolidY(s.x,s.z)+Math.abs(Math.sin(s.timer*4))*.06,s.z),s.mesh.rotation.y=s.dir}for(let s of this.cloudsGroup.children)s.position.x+=n*.9,s.position.x>136&&(s.position.x=-8);for(let s=this.particles.length-1;s>=0;s--){let r=this.particles[s];if(r.life-=n,r.life<=0){this.group.remove(r.mesh),r.mesh.material.dispose(),this.particles.splice(s,1);continue}r.vy-=16*n,r.mesh.position.x+=r.vx*n,r.mesh.position.y+=r.vy*n,r.mesh.position.z+=r.vz*n,r.mesh.rotation.x+=n*5,r.mesh.rotation.y+=n*4}}};var Yn=[{stage:0,npcId:"miner-mack",npcName:"Miner Mack",npcEmoji:"\u26CF\uFE0F",badge:"\u{1F48E} DIAMOND PICKAXE QUEST (STEP 1 OF 4)",nextHint:"\u26BD STEP 2/4: Follow the Golden Beam to Coach Billy by the Pitch!",question:{prompt:'\u26CF\uFE0F MINER MACK: "Deep caves lie under tough rock! I dug 5 carts of stone on Monday and 5 more on Tuesday. How many carts altogether?"',spokenPrompt:"Ey up Harvey! Deep diamond caves lie under tough rock, and only the Legendary Diamond Pickaxe can break through! Solve Clue 1: I dug 5 carts of stone on Monday and 5 more on Tuesday. How many carts altogether?",choices:["8","10","12"],correctIndex:1,praise:"Spot on! 5 plus 5 makes 10! Now follow the Golden Sky Beam to Coach Billy by the pitch for Clue 2!"}},{stage:1,npcId:"coach-billy",npcName:"Coach Billy #9",npcEmoji:"\u26BD",badge:"\u{1F48E} DIAMOND PICKAXE QUEST (STEP 2 OF 4)",nextHint:"\u{1F996} STEP 3/4: Follow the Golden Beam to Professor Rex by LEGO Park!",question:{prompt:'\u26BD COACH BILLY: "Cheeky goblins hid the Pickaxe map! Pick the missing letter to spell what a pickaxe does:  D - I - _ !"',spokenPrompt:"Great job Harvey! Here is Clue 2 for the Diamond Pickaxe! Pick the missing letter to spell Dig: D, I, blank!",choices:["B","G","T"],correctIndex:1,praise:"Top bins spelling! D, I, G spells DIG! Next, visit Professor Rex by LEGO Park for Clue 3!"}},{stage:2,npcId:"prof-rex",npcName:"Professor Rex",npcEmoji:"\u{1F996}",badge:"\u{1F48E} DIAMOND PICKAXE QUEST (STEP 3 OF 4)",nextHint:"\u{1F6E1}\uFE0F STEP 4/4: Visit Knight Barnaby by Home for the Final Vault Key!",question:{prompt:'\u{1F996} PROFESSOR REX: "My scanner found dino fossils deep below! Count in tens to measure the cave depth: 10, 20, 30... what comes next?"',spokenPrompt:"Roar-some! My scanner found dinosaur fossils deep underground! Count in tens to measure how deep: ten, twenty, thirty... what comes next?",choices:["31","40","50"],correctIndex:1,praise:"Dino genius! 40 comes after 30! Now visit Knight Barnaby by your Clubhouse for the final Vault Key!"}},{stage:3,npcId:"armourer-barnaby",npcName:"Knight Barnaby",npcEmoji:"\u{1F6E1}\uFE0F",badge:"\u{1F5DD}\uFE0F DIAMOND PICKAXE QUEST (FINAL STEP 4 OF 4!)",nextHint:"\u{1F48E} VAULT OPEN! Walk down into Miner Mack\u2019s Mine to find the Pickaxe!",question:{prompt:'\u{1F6E1}\uFE0F KNIGHT BARNABY: "To unseal the Secret Mine Vault Door, make 10! I hold Key 6... which number adds to 6 to make 10?"',spokenPrompt:"Brave Sir Harvey! This final riddle unseals the Secret Mine Vault! Make 10 with me: 6 plus which number makes 10?",choices:["3","4","5"],correctIndex:1,praise:"6 plus 4 makes 10! Rumbling rocks! The Secret Mine Vault Door behind Miner Mack is OPEN! Walk down the mine stairs to find your Diamond Pickaxe!"}}];function Zr(i=1){let e=new he,t=.048*i,n=.072*i,s=new ae({color:9396791}),r=new ae({color:6044702}),o=new ae({color:5172697,emissive:1063734}),a=new ae({color:11927542,emissive:1923410}),l=new ae({color:1678476}),c=[[0,0,r],[1,1,s],[2,2,s],[3,3,s],[4,4,s],[5,5,s],[6,6,s],[7,7,r],[9,9,r],[8,8,o],[7,8,l],[8,7,l],[6,9,o],[7,9,a],[5,10,o],[6,10,a],[4,10,o],[3,9,o],[4,9,l],[2,8,a],[3,8,l],[9,6,o],[9,7,a],[10,5,o],[10,6,a],[10,4,o],[9,3,o],[9,4,l],[8,2,a],[8,3,l]],h=new U(t*1.03,t*1.03,n);for(let[u,p,d]of c){let x=new D(h,d);x.position.set((u-4.5)*t,(p-4.5)*t,0),e.add(x)}return e}function gl(i=!1){let e=new he,t=new ae({color:14916644}),n=new ae({color:16244904}),s=new ae({color:8206856}),r=new ae({color:12081937}),o=new ae({color:2758672}),a=new Be({color:16766720}),l=new Be({color:1314828}),c=new D(new U(.78,.68,1.48),t);c.position.set(0,.78,.06);let h=new D(new U(.68,.16,1.32),n);if(h.position.set(0,.46,.06),e.add(c,h),i){let V=new ae({color:1917578}),F=new ae({color:16764160}),z=new D(new U(.84,.14,.72),V);z.position.set(0,1.13,.08);let J=new D(new U(.86,.08,.76),F);J.position.set(0,1.07,.08),e.add(z,J)}let u=new D(new U(1.06,1.04,.72),s);u.position.set(0,1.14,-.64);let p=new D(new U(.92,.9,.78),r);p.position.set(0,1.14,-.68);let d=new D(new U(.86,.56,.46),s);d.position.set(0,.78,-.62);let x=new D(new U(.62,.56,.62),t);x.position.set(0,1.16,-.96);for(let V of[-.3,.3]){let F=new D(new U(.18,.18,.12),t);F.position.set(V,1.56,-.82);let z=new D(new U(.1,.1,.06),s);z.position.set(V,1.56,-.86),e.add(F,z)}let g=new D(new U(.4,.22,.34),t);g.position.set(0,1.1,-1.34);let f=new D(new U(.44,.18,.28),n);f.position.set(0,1.02,-1.36);let m=new D(new U(.16,.1,.1),o);m.position.set(0,1.16,-1.5);for(let V of[-.18,.18]){let F=new D(new U(.11,.1,.05),a);F.position.set(V,1.25,-1.27);let z=new D(new U(.06,.08,.06),l);z.position.set(V,1.25,-1.28),e.add(F,z)}let y=new he,_=new D(new U(.34,.13,.32),n);_.position.set(0,-.05,-.16),y.add(_),y.position.set(0,.96,-1.2);let v=new he,O=new D(new U(.12,.12,.72),t);O.position.set(0,-.1,.34),O.rotation.x=-.35;let w=new D(new U(.22,.22,.26),s);w.position.set(0,-.22,.72),v.add(O,w),v.position.set(0,.96,.78);let A=(V,F)=>{let z=new he,J=new D(new U(.22,.56,.24),t);J.position.y=-.26;let K=new D(new U(.24,.14,.28),n);return K.position.set(0,-.52,-.03),z.add(J,K),z.position.set(V,.58,F),z},C=A(-.25,-.46),S=A(.25,-.46),b=A(-.25,.54),I=A(.25,.54);return e.add(u,p,d,x,g,f,m,y,v,C,S,b,I),{root:e,jawPivot:y,tailPivot:v,legs:[C,S,b,I]}}var $r=[{id:"miner-mack",name:"Miner Mack",emoji:"\u26CF\uFE0F",role:"helpful",homeX:92.8,homeZ:77.6,bodyColor:2644392,legColor:3878175,skinColor:15909531,hatColor:16764928,hatStyle:"miner",questions:[{prompt:"\u{1F48E} Deep underground, Harvey found 8 diamonds and 4 emeralds! How many gems altogether?",spokenPrompt:"Deep underground, you found 8 diamonds and 4 emeralds! How many gems altogether?",choices:["11","12","14"],correctIndex:1,praise:"Master Miner Harvey! 8 plus 4 makes 12 sparkling gems!"},{prompt:"\u{1FAA8} Which rock is the HARDEST to mine through?",spokenPrompt:"Which of these is super hard underground rock? Deep Slate, Soft Mud, or Fluffy Cloud?",choices:["SOFT MUD","DEEP SLATE","CLOUD"],correctIndex:1,praise:"Spot on! Only your Diamond Pickaxe smashes Deep Slate!"},{prompt:"\u{1F9B4} We dug up ancient dinosaur bones turned to stone! What are they called?",spokenPrompt:"Ancient dinosaur bones turned into stone underground! Are they called Fossils, Bananas, or Pillows?",choices:["BANANAS","FOSSILS","PILLOWS"],correctIndex:1,praise:"Brilliant science! Ancient dino bones in rock are fossils!"}]},{id:"coach-billy",name:"Coach Billy #9",emoji:"\u26BD",role:"helpful",homeX:50.5,homeZ:47.5,bodyColor:1917578,legColor:16119802,skinColor:15909531,hatColor:16764160,hatStyle:"cap",rewardId:"car",rewardName:"Leeds #9 Turbo Race Car",rewardEmoji:"\u{1F3CE}\uFE0F",questions:[{prompt:"\u26BD Leeds scored 4 goals, then Harvey scored 3 more! How many goals altogether?",spokenPrompt:"Hi Harvey! Leeds scored 4 goals, then you scored 3 more! How many goals altogether?",choices:["5","7","9"],correctIndex:1,praise:"Goal-scoring maths genius! 4 plus 3 makes 7!"},{prompt:"\u{1F455} Harvey wears number 9! Which number comes right AFTER 9?",spokenPrompt:"You wear shirt number 9! Which number comes right after 9?",choices:["8","10","12"],correctIndex:1,praise:"Spot on! 10 comes right after 9!"},{prompt:"\u{1F45F} Count in twos with Coach Billy! 2, 4, 6... what comes next?",spokenPrompt:"Count in twos with me! Two, four, six... what comes next?",choices:["7","8","10"],correctIndex:1,praise:"Brilliant counting in twos! 8 comes next!"},{prompt:"\u26BD Double 6! Two teams have 6 players each. How many players altogether?",spokenPrompt:"Double 6! Each team has 6 players. How many players altogether?",choices:["10","12","14"],correctIndex:1,praise:"Super striker! Double 6 is 12!"},{prompt:"\u{1F945} Half-time maths! What is HALF of 10 footballs?",spokenPrompt:"Half time maths! What is half of 10 footballs?",choices:["4","5","6"],correctIndex:1,praise:"Top bins! Half of 10 is 5!"}]},{id:"prof-rex",name:"Professor Rex",emoji:"\u{1F996}",role:"helpful",homeX:81.5,homeZ:56.5,bodyColor:13148517,legColor:7032620,skinColor:16041116,hatColor:14268792,hatStyle:"safari",rewardId:"trex",rewardName:"Rideable Roaring T-Rex Dinosaur",rewardEmoji:"\u{1F996}",questions:[{prompt:"\u{1F996} ROAR! Which letter does D-D-DINOSAUR start with?",spokenPrompt:"Roar! Which letter sound does dinosaur start with?",choices:["B","D","P"],correctIndex:1,praise:"Roar-some phonics! Dinosaur starts with D!"},{prompt:"\u{1F9B4} Pick the missing vowel to spell:  T - R - _ - X !",spokenPrompt:"Pick the missing letter to spell T Rex! T, R, blank, X!",choices:["A","E","O"],correctIndex:1,praise:"Amazing spelling! T, R, E, X spells T-Rex!"},{prompt:"\u{1F3B5} Which word RHYMES with REX?",spokenPrompt:"Which of these words rhymes with Rex? Cat, Hex, or Dog?",choices:["CAT","HEX","DOG"],correctIndex:1,praise:"Great rhyming! Rex and Hex rhyme!"},{prompt:"\u{1F969} T-Rex had big sharp teeth for eating meat! What is a meat-eater called?",spokenPrompt:"T-Rex had big sharp teeth for eating meat! What is a meat eater called? Carnivore, Sleepy, or Fish?",choices:["CARNIVORE","SLEEPY","FISH"],correctIndex:0,praise:"Dino scientist Harvey! Meat eaters are called carnivores!"},{prompt:"\u{1F44F} Clap the beats in DI - NO - SAUR! How many claps is that?",spokenPrompt:"Clap the beats in Di, no, saur! How many claps is that?",choices:["2","3","5"],correctIndex:1,praise:"Brilliant! Di-no-saur has 3 syllables!"}]},{id:"armourer-barnaby",name:"Knight Barnaby",emoji:"\u{1F6E1}\uFE0F",role:"helpful",homeX:65.5,homeZ:54.5,bodyColor:6055539,legColor:3554373,skinColor:15644818,hatColor:5172697,hatStyle:"helmet",rewardId:"armour",rewardName:"Diamond Knight Armour & Shield",rewardEmoji:"\u{1F6E1}\uFE0F",questions:[{prompt:"\u{1F6E1}\uFE0F I forged 10 shields and gave 4 away. How many shields are left?",spokenPrompt:"Brave Harvey! I forged 10 shields and gave 4 away. How many shields are left?",choices:["5","6","7"],correctIndex:1,praise:"Mighty maths! 10 take away 4 leaves 6!"},{prompt:"\u{1F48E} Which number of diamonds is the BIGGEST?",spokenPrompt:"Which number of diamonds is the biggest? 14, 19, or 12?",choices:["14","19","12"],correctIndex:1,praise:"Spot on! 19 is the biggest number!"},{prompt:"\u{1F53A} Look at a shield crest! How many sides does a TRIANGLE have?",spokenPrompt:"How many sides does a triangle have?",choices:["3","4","6"],correctIndex:0,praise:"Sharp eyes! A triangle has 3 sides!"},{prompt:"\u{1F9CA} Every Minecraft block is a 3D square! What is that 3D shape called?",spokenPrompt:"Every Minecraft block is a 3D square! Is it called a Circle, a Cube, or a Star?",choices:["CIRCLE","CUBE","STAR"],correctIndex:1,praise:"Master of shapes! A 3D square block is a cube!"},{prompt:"\u{1F590}\uFE0F Count in fives! 5, 10, 15... what comes next?",spokenPrompt:"Count in fives! Five, ten, fifteen... what comes next?",choices:["16","20","25"],correctIndex:1,praise:"Champion! 20 comes after 15!"}]},{id:"builder-leo",name:"Builder Leo",emoji:"\u{1F9F1}",role:"helpful",homeX:62.5,homeZ:74.5,bodyColor:16240919,legColor:22440,skinColor:16107682,hatColor:14886425,hatStyle:"hardhat",rewardId:"pet_dino",rewardName:"Pet Baby Dino Squad",rewardEmoji:"\u{1F995}",questions:[{prompt:"\u{1F525} Read the danger sign! Which word says L - A - V - A ?",spokenPrompt:"Read the warning sign! Which word spells Lava?",choices:["LAKE","LAVA","LEAF"],correctIndex:1,praise:"Super reading Harvey! L, A, V, A spells Lava!"},{prompt:"\u{1F3A8} Mix Leeds BLUE and Leeds YELLOW paint together! What colour do you make?",spokenPrompt:"If you mix Leeds blue and Leeds yellow together, what colour do you make? Green, Purple, or Pink?",choices:["GREEN","PURPLE","PINK"],correctIndex:0,praise:"Brilliant! Blue and yellow make green!"},{prompt:"\u{1F9F1} Number bonds to 10!  7 LEGO bricks + ___ = 10 bricks!",spokenPrompt:"Number bonds to 10! 7 Lego bricks plus how many more makes 10?",choices:["2","3","4"],correctIndex:1,praise:"Master LEGO builder! 7 plus 3 makes 10!"},{prompt:"\u{1F552} Big hand on 12, little hand pointing at 3. What time is it?",spokenPrompt:"The big hand is on 12 and the little hand points to 3. What time is it?",choices:["3 O'CLOCK","9 O'CLOCK","12 O'CLOCK"],correctIndex:0,praise:"Time wizard! That is 3 o'clock!"},{prompt:"\u{1F4CF} Which word means the OPPOSITE of TALL?",spokenPrompt:"Which word is the opposite of tall? Fast, Short, or Loud?",choices:["FAST","SHORT","LOUD"],correctIndex:1,praise:"Spot on! Short is the opposite of tall!"}]},{id:"sneaky-sid",name:"Sneaky Sid",emoji:"\u{1F608}",role:"villain",homeX:73.5,homeZ:64.5,bodyColor:2829099,legColor:1710618,skinColor:15450269,hatColor:1118481,hatStyle:"mask",taunts:["\u{1F608} SNEAKY SID: Hehehe! Those LEGO bricks are MINE!","\u{1F608} SNEAKY SID: Catch me if you can, Harvey!","\u{1F608} SNEAKY SID: Watch out for my mud blocks!"]},{id:"grumpy-gary",name:"Grumpy Goblin Gary",emoji:"\u{1F47A}",role:"villain",homeX:38.5,homeZ:38.5,bodyColor:7024544,legColor:3873113,skinColor:6211396,hatColor:5023284,hatStyle:"goblin",taunts:["\u{1F47A} GRUMPY GARY: No goals allowed on MY pitch!","\u{1F47A} GRUMPY GARY: Bwahaha! Here comes a Goblin Slimeball!","\u{1F47A} GRUMPY GARY: Boo to Leeds! Hehehe!"]},{id:"trickster-terry",name:"Trickster Terry",emoji:"\u{1F9D9}\u200D\u2642\uFE0F",role:"helpful",homeX:52.5,homeZ:71.5,bodyColor:8072383,legColor:3934572,skinColor:15778976,hatColor:10309341,hatStyle:"wizard",questions:[{prompt:"\u{1F9D9}\u200D\u2642\uFE0F TRICKSTER RIDDLE: Which has MORE legs: 1 Spider (8 legs) or 1 T-Rex (2 legs)?",spokenPrompt:"Hehehe! You will never guess my riddle! Which has more legs, a spider or a T-Rex?",choices:["SPIDER","T-REX","A SNAKE"],correctIndex:0,praise:"Drat! You outsmarted Trickster Terry! A spider has 8 legs!"},{prompt:"\u{1F9D9}\u200D\u2642\uFE0F TRICKSTER RIDDLE: What is 10 + 10? (Definitely do NOT tap 20, hehehe!)",spokenPrompt:"Bwahaha! What is 10 plus 10? Definitely do not tap 20!",choices:["15","20","99"],correctIndex:1,praise:"Oh no, my backwards trick failed! 10 plus 10 IS 20!"},{prompt:"\u{1F9D9}\u200D\u2642\uFE0F TRICKSTER RIDDLE: Which word spells a magical fire-breathing beast?",spokenPrompt:"Which word spells a fire breathing beast? Dragon, Spoon, or Sock?",choices:["SPOON","DRAGON","SOCK"],correctIndex:1,praise:"Shazam! You beat my riddle again, Harvey!"}]}],Kr=class{constructor(){L(this,"group",new he);L(this,"companionGroup",new he);L(this,"npcs",[]);L(this,"nearestHelpfulNpc",null);L(this,"petDinoActive",!1);L(this,"lionCompanionActive",!0);L(this,"pickaxeQuestStage",0);L(this,"pickaxeFound",!1);L(this,"nearShrinePickaxe",!1);L(this,"mudballs",[]);L(this,"petDinoGroup",new he);L(this,"kingLeoRig");L(this,"kingLeoWalkPhase",0);L(this,"shrinePickaxeGroup",new he);L(this,"shrinePickaxeSpin",new he);L(this,"questBeaconGroup",new he);L(this,"questBeaconColumn");L(this,"questBeaconGem");L(this,"onVillainTaunt");L(this,"onVillainBumpedPlayer");L(this,"onVillainDefeated");L(this,"onSpawnParticles");L(this,"onBlockChanged");L(this,"onPickaxeDiscoveredInShrine");for(let e of $r){let t=this.createNpcMesh(e);this.npcs.push(t),this.group.add(t.root)}this.buildPetBabyTriceratops(),this.buildKingLeoCompanion(),this.buildShrinePedestalPickaxe(),this.buildQuestBeacon()}setWorldVisibility(e){this.group.visible=e}buildPetBabyTriceratops(){let e=new ae({color:3781962}),t=new ae({color:16240919}),n=new ae({color:16777215}),s=new Be({color:1118481}),r=new D(new U(.55,.45,.85),e);r.position.y=.42;let o=new D(new U(.68,.56,.14),t);o.position.set(0,.62,-.38);let a=new D(new U(.44,.36,.46),e);a.position.set(0,.48,-.58);let l=new D(new U(.07,.2,.07),n);l.position.set(-.14,.68,-.64);let c=l.clone();c.position.x=.14;let h=new D(new U(.07,.14,.07),n);h.position.set(0,.58,-.78);let u=new D(new U(.06,.06,.04),s);u.position.set(-.22,.52,-.6);let p=u.clone();p.position.x=.22;let d=new D(new U(.24,.22,.52),e);d.position.set(0,.42,.6);for(let[x,g]of[[-.18,-.25],[.18,-.25],[-.18,.25],[.18,.25]]){let f=new D(new U(.15,.26,.15),e);f.position.set(x,.13,g),this.petDinoGroup.add(f)}this.petDinoGroup.add(r,o,a,l,c,h,u,p,d),this.petDinoGroup.visible=!1,this.group.add(this.petDinoGroup)}buildKingLeoCompanion(){this.kingLeoRig=gl(!1);let e=document.createElement("canvas");e.width=380,e.height=96;let t=e.getContext("2d");t.fillStyle="rgba(140, 62, 10, 0.93)",t.strokeStyle="#FFD700",t.lineWidth=8,t.beginPath(),t.roundRect(8,8,364,80,20),t.fill(),t.stroke(),t.fillStyle="#FFFFFF",t.font='900 28px "Trebuchet MS", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F981} KING LEO",190,36),t.fillStyle="#FFEA00",t.font='900 20px "Trebuchet MS", Arial, sans-serif',t.fillText("TAP \u{1F981} LION TO RIDE!",190,68);let n=new Tt(e);n.colorSpace=tt;let s=new sn(new nn({map:n,transparent:!0}));s.name="pet-label",s.scale.set(2.35,.6,1),s.position.set(0,2.05,-.2),this.kingLeoRig.root.add(s),this.kingLeoRig.root.position.set(66.5,9,58.5),this.companionGroup.add(this.kingLeoRig.root)}buildShrinePedestalPickaxe(){let e=Zr(1.45);this.shrinePickaxeSpin.add(e),this.shrinePickaxeSpin.position.y=1.05;let t=new D(new Zi(.55,.05,8,20),new Be({color:5172697}));t.rotation.x=Math.PI/2,t.position.y=.62;let n=document.createElement("canvas");n.width=480,n.height=104;let s=n.getContext("2d");s.fillStyle="rgba(12, 68, 84, 0.94)",s.strokeStyle="#4EEDD9",s.lineWidth=8,s.beginPath(),s.roundRect(8,8,464,88,22),s.fill(),s.stroke(),s.fillStyle="#FFFFFF",s.font='900 27px "Trebuchet MS", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("\u{1F48E} LEGENDARY DIAMOND PICKAXE",240,38),s.fillStyle="#FFEA00",s.font='900 21px "Trebuchet MS", Arial, sans-serif',s.fillText("WALK HERE TO PICK IT UP!",240,72);let r=new Tt(n);r.colorSpace=tt;let o=new sn(new nn({map:r,transparent:!0}));o.scale.set(2.9,.65,1),o.position.set(0,1.95,0),this.shrinePickaxeGroup.add(this.shrinePickaxeSpin,t,o),this.shrinePickaxeGroup.position.set(Xn.x,Xn.y,Xn.z),this.group.add(this.shrinePickaxeGroup)}buildQuestBeacon(){this.questBeaconColumn=new D(new U(.42,26,.42),new Be({color:16771584,transparent:!0,opacity:.42})),this.questBeaconColumn.position.y=14.5,this.questBeaconGem=new D(new ci(.58,0),new Be({color:5172697})),this.questBeaconGem.position.y=3.6,this.questBeaconGroup.add(this.questBeaconColumn,this.questBeaconGem),this.group.add(this.questBeaconGroup)}createNpcMesh(e){let t=new he,n=new ae({color:e.skinColor}),s=new ae({color:e.bodyColor}),r=new ae({color:e.legColor}),o=new ae({color:e.hatColor}),a=new D(new U(.48,.48,.48),n);a.position.y=1.48;let l=e.role==="villain"?16771584:1710618,c=new Be({color:l}),h=new D(new U(.08,.08,.04),c);h.position.set(-.11,1.5,-.24);let u=h.clone();if(u.position.x=.11,t.add(a,h,u),e.hatStyle==="mask"){let C=new D(new U(.5,.16,.5),new Be({color:1118481}));C.position.y=1.51;let S=new D(new U(.5,.14,.5),o);S.position.y=1.72,t.add(C,S)}else if(e.hatStyle==="goblin"){let C=new D(new U(.22,.12,.08),o);C.position.set(-.32,1.52,0),C.rotation.z=.3;let S=C.clone();S.position.x=.32,S.rotation.z=-.3;let b=new D(new U(.36,.06,.05),new Be({color:2047252}));b.position.set(0,1.58,-.25),t.add(C,S,b)}else if(e.hatStyle==="wizard"){let C=new D(new U(.72,.08,.72),o);C.position.y=1.74;let S=new D(new U(.42,.32,.42),o);S.position.y=1.92;let b=new D(new U(.22,.3,.22),new ae({color:16766720}));b.position.y=2.2,t.add(C,S,b)}else if(e.hatStyle==="safari"){let C=new D(new U(.68,.08,.68),o);C.position.y=1.72;let S=new D(new U(.46,.18,.46),o);S.position.y=1.84,t.add(C,S)}else if(e.hatStyle==="miner"){let C=new D(new U(.58,.08,.62),o);C.position.set(0,1.71,-.03);let S=new D(new U(.5,.18,.52),o);S.position.set(0,1.81,0);let b=new D(new U(.16,.14,.08),new Be({color:16775344}));b.position.set(0,1.82,-.28),t.add(C,S,b)}else{let C=new D(new U(.52,.18,.54),o);C.position.set(0,1.74,-.02),t.add(C)}let p=new D(new U(.48,.62,.26),s);p.position.y=.94,t.add(p);let d=C=>{let S=new he,b=new D(new U(.2,.58,.2),C);return b.position.y=-.29,S.add(b),S},x=d(s);x.position.set(-.35,1.22,0);let g=d(s);g.position.set(.35,1.22,0);let f=d(r);f.position.set(-.12,.62,0);let m=d(r);m.position.set(.12,.62,0),t.add(x,g,f,m);let y=document.createElement("canvas");y.width=420,y.height=104;let _=y.getContext("2d");_.fillStyle=e.role==="villain"?"rgba(168, 24, 24, 0.93)":"rgba(22, 82, 160, 0.93)",_.strokeStyle=e.role==="villain"?"#FF7700":"#FFEA00",_.lineWidth=8,_.beginPath(),_.roundRect(8,8,404,88,22),_.fill(),_.stroke(),_.fillStyle="#FFFFFF",_.font='900 30px "Trebuchet MS", Arial, sans-serif',_.textAlign="center",_.textBaseline="middle";let v=e.role==="villain"?"\u26A0\uFE0F WATCH OUT!":"\u2753 QUEST!";_.fillText(`${e.emoji} ${e.name.toUpperCase()}`,210,38),_.fillStyle="#FFEA00",_.font='900 22px "Trebuchet MS", Arial, sans-serif',_.fillText(v,210,72);let O=new Tt(y);O.colorSpace=tt;let w=new sn(new nn({map:O,transparent:!0}));w.scale.set(2.8,.7,1),w.position.set(0,2.45,0),t.add(w);let A=new P(e.homeX,8,e.homeZ);return t.position.copy(A),{def:e,root:t,leftLeg:f,rightLeg:m,leftArm:x,rightArm:g,pos:A,vel:new P,dir:0,walkPhase:0,aiTimer:1.5,stunTimer:0,tauntCooldown:2,questionIndex:0}}hitVillainsNear(e,t){let n=0;for(let s of this.npcs)s.def.role==="villain"&&s.pos.distanceTo(e)<=t&&s.stunTimer<=.5&&(s.stunTimer=14,s.vel.y=10.5,n++,this.onSpawnParticles?.(s.pos.clone().add(new P(0,1,0)),[16771584,16733440,16777215],28,7.5),this.onVillainDefeated?.(s.def.name,s.pos.clone()));return n}getActiveQuestion(e){let t=this.npcs.find(s=>s.def.id===e);if(!t||!t.def.questions||t.def.questions.length===0)return null;let n=t.def.questions[t.questionIndex%t.def.questions.length];return{npc:t,question:n}}advanceQuestion(e){let t=this.npcs.find(n=>n.def.id===e);t&&(t.questionIndex++,t.def.id==="trickster-terry"&&(t.stunTimer=12))}update(e,t,n,s,r,o,a,l,c){let h=Math.min(e,.05);if(this.updateKingLeoCompanion(h,t,n,r,c),!this.group.visible)return;let u=null,p=5.6;for(let d of this.npcs){d.tauntCooldown>0&&(d.tauntCooldown-=h),d.vel.y-=22*h;let x=t.getHighestSolidY(d.pos.x,d.pos.z);if(d.stunTimer>0)d.stunTimer-=h,d.root.rotation.y+=h*10,d.def.id==="trickster-terry"&&d.root.scale.setScalar(.55);else{d.root.scale.setScalar(1);let v=d.pos.distanceTo(n);if(d.def.role==="helpful")if(v<p&&(p=v,u=d),v<7.5)d.dir=Math.atan2(d.pos.x-n.x,d.pos.z-n.z),d.rightArm.rotation.x=-2.3+Math.sin(performance.now()*.01)*.35,d.vel.x=0,d.vel.z=0;else{if(d.aiTimer-=h,d.aiTimer<=0){d.aiTimer=2.5+Math.random()*2;let O=new P(d.def.homeX-d.pos.x,0,d.def.homeZ-d.pos.z);O.length()>3.5?d.dir=Math.atan2(-O.x,-O.z):d.dir=Math.random()*Math.PI*2}d.vel.x=-Math.sin(d.dir)*.9,d.vel.z=-Math.cos(d.dir)*.9,d.rightArm.rotation.x=0}else{if(c!=="none"&&v<2.3){this.hitVillainsNear(n,2.6);continue}if(d.def.id==="grumpy-gary"&&d.pos.distanceTo(o)<9.5){let O=new P(o.x-d.pos.x,0,o.z-d.pos.z);d.dir=Math.atan2(-O.x,-O.z),d.vel.x=-Math.sin(d.dir)*3.1,d.vel.z=-Math.cos(d.dir)*3.1,O.length()<1.3&&(a.x=(Math.random()-.5)*14,a.z=8,a.y=4.5,d.tauntCooldown<=0&&d.def.taunts&&(d.tauntCooldown=8,this.onVillainTaunt?.(d.def.taunts[0])))}else if(v<13){let O=n.x-d.pos.x,w=n.z-d.pos.z;if(c==="trex"||c==="lion")d.dir=Math.atan2(O,w),d.vel.x=-Math.sin(d.dir)*3.6,d.vel.z=-Math.cos(d.dir)*3.6;else{if(d.dir=Math.atan2(-O,-w),d.vel.x=-Math.sin(d.dir)*2.5,d.vel.z=-Math.cos(d.dir)*2.5,d.tauntCooldown<=0&&d.def.taunts){d.tauntCooldown=8.5;let A=d.def.taunts[Math.floor(Math.random()*d.def.taunts.length)];if(this.onVillainTaunt?.(A),d.def.id==="grumpy-gary")this.throwGoblinMudball(d.pos,n);else if(d.def.id==="sneaky-sid"&&v<6){let C=Math.round(d.pos.x-Math.sin(d.dir)*1.3),S=Math.round(d.pos.z-Math.cos(d.dir)*1.3),b=t.getHighestSolidY(C,S);t.inBounds(C,b,S)&&t.getBlock(C,b,S)===0&&(t.setBlock(C,b,S,4,!0),this.onBlockChanged?.(C,b,S,4))}}if(v<1.35)if(l)this.hitVillainsNear(n,2.2),this.onVillainBumpedPlayer?.(!0,d.def.name,d.pos.clone());else{let A=n.clone().sub(d.pos).setY(0).normalize();s.x=A.x*8,s.z=A.z*8,s.y=7.5,d.tauntCooldown=4,d.pos.x-=A.x*1.6,d.pos.z-=A.z*1.6,this.onVillainBumpedPlayer?.(!1,d.def.name,d.pos.clone())}}}else{if(d.aiTimer-=h,d.aiTimer<=0){d.aiTimer=2.5;let O=new P(d.def.homeX-d.pos.x,0,d.def.homeZ-d.pos.z);d.dir=O.length()>6?Math.atan2(-O.x,-O.z):Math.random()*Math.PI*2}d.vel.x=-Math.sin(d.dir)*1.3,d.vel.z=-Math.cos(d.dir)*1.3}}d.root.rotation.y=d.dir}let g=Math.max(8,Math.min(120,d.pos.x+d.vel.x*h)),f=Math.max(18,Math.min(114,d.pos.z+d.vel.z*h)),m=t.getHighestSolidY(g,f);Math.abs(m-x)<=1.2&&t.getBlock(Math.floor(g),m-1,Math.floor(f))!==10&&(d.pos.x=g,d.pos.z=f),d.pos.y+=d.vel.y*h;let y=t.getHighestSolidY(d.pos.x,d.pos.z);d.pos.y<y&&(d.pos.y=y,d.vel.y=0);let _=Math.hypot(d.vel.x,d.vel.z);if(_>.2){d.walkPhase+=h*_*3.2;let v=Math.sin(d.walkPhase)*.65;d.leftLeg.rotation.x=v,d.rightLeg.rotation.x=-v,d.leftArm.rotation.x=-v*.7,d.def.role==="villain"&&(d.rightArm.rotation.x=v*.7)}else d.leftLeg.rotation.x*=.8,d.rightLeg.rotation.x*=.8,d.leftArm.rotation.x*=.8;d.root.position.copy(d.pos)}this.nearestHelpfulNpc=u;for(let d=this.mudballs.length-1;d>=0;d--){let x=this.mudballs[d];x.life-=h,x.vel.y-=15*h,x.pos.addScaledVector(x.vel,h),x.mesh.position.copy(x.pos);let g=x.pos.distanceTo(n.clone().add(new P(0,.9,0)))<1.1;g&&(l||c!=="none"?this.onVillainBumpedPlayer?.(!0,"Grumpy Gary",x.pos.clone()):(s.y=8.2,this.onVillainBumpedPlayer?.(!1,"Grumpy Gary",x.pos.clone()))),(g||x.life<=0||t.isSolid(Math.floor(x.pos.x),Math.floor(x.pos.y),Math.floor(x.pos.z)))&&(this.group.remove(x.mesh),x.mesh.geometry.dispose(),x.mesh.material.dispose(),this.mudballs.splice(d,1))}if(this.petDinoGroup.visible=this.petDinoActive,this.petDinoActive){let d=n.x+Math.sin(r)*2.1+Math.cos(r)*.8,x=n.z+Math.cos(r)*2.1-Math.sin(r)*.8;this.petDinoGroup.position.x+=(d-this.petDinoGroup.position.x)*Math.min(1,h*5),this.petDinoGroup.position.z+=(x-this.petDinoGroup.position.z)*Math.min(1,h*5);let g=t.getHighestSolidY(this.petDinoGroup.position.x,this.petDinoGroup.position.z);this.petDinoGroup.position.y=g+Math.abs(Math.sin(performance.now()*.008))*.14,this.petDinoGroup.rotation.y=r}if(this.shrinePickaxeGroup.visible=!this.pickaxeFound,this.nearShrinePickaxe=!1,!this.pickaxeFound&&(this.shrinePickaxeSpin.rotation.y+=h*2.2,this.shrinePickaxeSpin.position.y=1.05+Math.sin(performance.now()*.004)*.16,this.pickaxeQuestStage>=4)){let d=n.distanceTo(new P(Xn.x,3,Xn.z));d<4.2&&(this.nearShrinePickaxe=!0),d<2.35&&(this.pickaxeFound=!0,this.shrinePickaxeGroup.visible=!1,this.onPickaxeDiscoveredInShrine?.(new P(Xn.x,4.3,Xn.z)))}if(this.questBeaconGroup.visible=!this.pickaxeFound,!this.pickaxeFound){this.questBeaconGem.rotation.y+=h*2.8,this.questBeaconGem.position.y=3.5+Math.sin(performance.now()*.005)*.25;let d=this.questBeaconColumn.material;if(this.pickaxeQuestStage<4){let x=Yn[this.pickaxeQuestStage],g=this.npcs.find(f=>f.def.id===x?.npcId);g&&this.questBeaconGroup.position.set(g.pos.x,g.pos.y,g.pos.z),d.color.setHex(16771584)}else this.questBeaconGroup.position.set(ts.x,ts.y,ts.z),d.color.setHex(5172697)}}throwGoblinMudball(e,t){let n=new D(new U(.34,.34,.34),new ae({color:6211396})),s=e.clone().add(new P(0,1.35,0));n.position.copy(s);let r=t.clone().sub(e),o=Math.max(1,Math.hypot(r.x,r.z)),a=new P(r.x/o*10.5,4.8,r.z/o*10.5);this.group.add(n),this.mudballs.push({mesh:n,pos:s,vel:a,life:2.2})}updateKingLeoCompanion(e,t,n,s,r){if(!this.kingLeoRig)return;let o=this.kingLeoRig.root;if(r==="lion"||!this.lionCompanionActive){o.visible=!1,o.position.set(n.x-Math.cos(s)*1.65,n.y,n.z+Math.sin(s)*1.65);return}o.visible=!0;let a=o.getObjectByName("pet-label");a&&(a.visible=o.position.distanceTo(n)>3);let l=n.x-Math.cos(s)*1.85-Math.sin(s)*1.15,c=n.z+Math.sin(s)*1.85-Math.cos(s)*1.15,h=l-o.position.x,u=c-o.position.z,p=Math.hypot(h,u);if(p>26)o.position.set(l,n.y,c);else if(p>.25){let f=Math.min(1,e*6.2);o.position.x+=h*f,o.position.z+=u*f,o.rotation.y=Math.atan2(-h,-u),this.kingLeoWalkPhase+=e*Math.min(12,p*5.5)}else o.rotation.y=s,this.kingLeoWalkPhase*=.85;let d=t.getHighestSolidY(o.position.x,o.position.z),x=n.y>d+2.5?n.y:d;o.position.y+=(x-o.position.y)*Math.min(1,e*10);let g=p>.28?Math.sin(this.kingLeoWalkPhase)*.58:0;this.kingLeoRig.legs[0].rotation.x=g,this.kingLeoRig.legs[3].rotation.x=g,this.kingLeoRig.legs[1].rotation.x=-g,this.kingLeoRig.legs[2].rotation.x=-g,this.kingLeoRig.tailPivot.rotation.y=Math.sin(performance.now()*.005)*.35,this.kingLeoRig.jawPivot.rotation.x=.08+Math.abs(Math.sin(performance.now()*.003))*.08,this.group.visible&&this.hitVillainsNear(o.position,2.5)}};var Jr=class{constructor(e){L(this,"position",new P(68.5,10.5,58.5));L(this,"velocity",new P(0,0,0));L(this,"yaw",0);L(this,"pitch",.05);L(this,"isGrounded",!1);L(this,"isFlying",!1);L(this,"thirdPerson",!1);L(this,"speedMultiplier",1);L(this,"armourEquipped",!1);L(this,"pickaxeEquipped",!1);L(this,"activeMount","none");L(this,"selectedBlock",1);L(this,"halfWidth",.3);L(this,"height",1.74);L(this,"eyeHeight",1.54);L(this,"fpGroup",new he);L(this,"fpHeldMesh");L(this,"fpPickaxeGroup",new he);L(this,"tpPickaxeGroup",new he);L(this,"fpArmMesh");L(this,"fpShieldGroup",new he);L(this,"fpCarHoodGroup",new he);L(this,"fpTrexHeadGroup",new he);L(this,"fpLionHeadGroup",new he);L(this,"atlasTexture");L(this,"avatarGroup",new he);L(this,"humanBodyGroup",new he);L(this,"armour3dGroup",new he);L(this,"car3dGroup",new he);L(this,"carWheels",[]);L(this,"trex3dGroup",new he);L(this,"trexJawPivot",new he);L(this,"trexTailPivot",new he);L(this,"trexLeftLeg",new he);L(this,"trexRightLeg",new he);L(this,"lionRig");L(this,"leftArmPivot",new he);L(this,"rightArmPivot",new he);L(this,"leftLegPivot",new he);L(this,"rightLegPivot",new he);L(this,"headGroup",new he);L(this,"walkPhase",0);L(this,"swingTimer",0);L(this,"roarJawTimer",0);L(this,"stepSoundAccum",0);L(this,"onFootstep");L(this,"onSlimeBounce");this.atlasTexture=e;let t=new U(.16,.45,.16),n=new ae({color:16054010});this.fpArmMesh=new D(t,n),this.fpArmMesh.position.set(.46,-.44,-.56),this.fpArmMesh.rotation.set(.45,-.3,-.25);let s=new D(new U(.17,.07,.17),new ae({color:1917578}));s.position.y=.18,this.fpArmMesh.add(s);let r=new D(new U(.15,.12,.15),new ae({color:15909531}));r.position.y=.25,this.fpArmMesh.add(r),this.fpHeldMesh=this.buildHeldBlockMesh(this.selectedBlock),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.buildFpOverlays();let o=Zr(.95);this.fpPickaxeGroup.add(o),this.fpPickaxeGroup.position.set(.46,-.28,-.62),this.fpPickaxeGroup.rotation.set(.15,-1.25,-.18),this.fpPickaxeGroup.visible=!1,this.fpGroup.add(this.fpArmMesh,this.fpHeldMesh,this.fpPickaxeGroup,this.fpShieldGroup,this.fpCarHoodGroup,this.fpTrexHeadGroup,this.fpLionHeadGroup),this.buildHarveyAvatar(),this.build3dCarAndTrex(),this.avatarGroup.visible=!1}buildFpOverlays(){let e=new D(new U(.32,.42,.05),new ae({color:16766720})),t=new D(new U(.26,.36,.06),new ae({color:5172697}));this.fpShieldGroup.add(e,t),this.fpShieldGroup.position.set(-.48,-.36,-.62),this.fpShieldGroup.rotation.set(.1,.42,.08),this.fpShieldGroup.visible=!1;let n=new D(new U(.95,.14,.55),new ae({color:1917578}));n.position.set(0,-.48,-.85);let s=new D(new U(.22,.15,.56),new ae({color:16764160}));s.position.set(0,-.48,-.85);let r=new D(new Zi(.13,.025,6,12),new ae({color:1710618}));r.position.set(0,-.36,-.58),this.fpCarHoodGroup.add(n,s,r),this.fpCarHoodGroup.visible=!1;let o=new D(new U(.42,.26,.52),new ae({color:2926655}));o.position.set(0,-.38,-.88);let a=new D(new U(.1,.08,.44),new ae({color:16764160}));a.position.set(0,-.23,-.86),this.fpTrexHeadGroup.add(o,a),this.fpTrexHeadGroup.visible=!1;let l=new D(new U(.66,.24,.36),new ae({color:9060104}));l.position.set(0,-.4,-.82);let c=new D(new U(.42,.2,.38),new ae({color:14916644}));c.position.set(0,-.34,-.98);for(let h of[-.22,.22]){let u=new D(new U(.12,.12,.08),new ae({color:14916644}));u.position.set(h,-.21,-.92),this.fpLionHeadGroup.add(u)}this.fpLionHeadGroup.add(l,c),this.fpLionHeadGroup.visible=!1}triggerDinoRoarAnim(){this.roarJawTimer=.55}setSelectedBlock(e){this.selectedBlock!==e&&(this.selectedBlock=e,this.fpGroup.remove(this.fpHeldMesh),this.fpHeldMesh.geometry.dispose(),this.fpHeldMesh=this.buildHeldBlockMesh(e),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.fpGroup.add(this.fpHeldMesh),this.triggerSwing())}triggerSwing(){this.swingTimer=.24}buildHeldBlockMesh(e){let t=it[e]??it[1],n=new U(.28,.28,.28),s=n.getAttribute("uv"),r=1/kt,o=1/bs,a=.001,l=[t.tiles[1],t.tiles[1],t.tiles[0],t.tiles[2],t.tiles[1],t.tiles[1]];for(let u=0;u<6;u++){let p=l[u],d=p%kt,x=Math.floor(p/kt),g=d*r+a,f=(d+1)*r-a,m=1-x*o-a,y=1-(x+1)*o+a,_=u*4;s.setXY(_+0,g,m),s.setXY(_+1,f,m),s.setXY(_+2,g,y),s.setXY(_+3,f,y)}s.needsUpdate=!0;let c=new ae({map:this.atlasTexture,alphaTest:.3}),h=new D(n,c);if(t.isLego){let u=new ae({color:t.studColor??14886425});for(let p of[-.065,.065])for(let d of[-.065,.065]){let x=new D(new U(.065,.045,.065),u);x.position.set(p,.16,d),h.add(x)}}return h}buildHarveyAvatar(){let e=new ae({color:16041116}),t=new ae({color:6044704}),n=new ae({color:16185596}),s=new ae({color:1917578}),r=new ae({color:16764160}),o=new ae({color:5172697}),a=new ae({color:16766720}),l=new D(new U(.46,.46,.46),e);l.position.y=.23;let c=new D(new U(.48,.14,.48),t);c.position.y=.42;let h=new D(new U(.48,.32,.12),t);h.position.set(0,.28,.2);let u=new Be({color:1917578}),p=new D(new U(.07,.07,.02),u);p.position.set(-.1,.24,-.235);let d=p.clone();d.position.x=.1;let x=new D(new U(.16,.04,.02),new Be({color:12082499}));x.position.set(0,.13,-.235),this.headGroup.add(l,c,h,p,d,x),this.headGroup.position.set(0,1.26,0);let g=this.createHarveyJerseyTexture(),f=[n,n,s,n,new ae({map:g}),n],m=new D(new U(.46,.62,.24),f);m.position.set(0,.95,0);let y=()=>{let I=new he,V=new D(new U(.2,.26,.2),n);V.position.y=-.13;let F=new D(new U(.21,.05,.21),r);F.position.y=-.24;let z=new D(new U(.19,.32,.19),e);return z.position.y=-.42,I.add(V,F,z),I};this.leftArmPivot=y(),this.leftArmPivot.position.set(-.34,1.24,0),this.rightArmPivot=y(),this.rightArmPivot.position.set(.34,1.24,0);let _=Zr(1.05);this.tpPickaxeGroup.add(_),this.tpPickaxeGroup.position.set(0,-.52,-.22),this.tpPickaxeGroup.rotation.set(.35,Math.PI/2,0),this.tpPickaxeGroup.visible=!1,this.rightArmPivot.add(this.tpPickaxeGroup);let v=()=>{let I=new he,V=new D(new U(.21,.26,.21),s);V.position.y=-.13;let F=new D(new U(.19,.26,.19),n);F.position.y=-.38;let z=new D(new U(.21,.12,.25),r);return z.position.set(0,-.58,-.02),I.add(V,F,z),I};this.leftLegPivot=v(),this.leftLegPivot.position.set(-.12,.64,0),this.rightLegPivot=v(),this.rightLegPivot.position.set(.12,.64,0);let O=new D(new U(.54,.2,.54),o);O.position.set(0,1.7,0);let w=new D(new U(.12,.14,.56),a);w.position.set(0,1.84,0);let A=new D(new U(.52,.52,.3),o);A.position.set(0,.99,0);let C=new D(new U(.26,.22,.26),o);C.position.set(-.36,1.2,0);let S=C.clone();S.position.x=.36;let b=new D(new U(.08,.54,.44),a);b.position.set(-.48,.92,-.08),this.armour3dGroup.add(O,w,A,C,S,b),this.armour3dGroup.visible=!1,this.humanBodyGroup.add(this.headGroup,m,this.leftArmPivot,this.rightArmPivot,this.leftLegPivot,this.rightLegPivot,this.armour3dGroup),this.avatarGroup.add(this.humanBodyGroup)}build3dCarAndTrex(){let e=new ae({color:1917578}),t=new ae({color:16764160}),n=new ae({color:16185596}),s=new ae({color:1842204}),r=new ae({color:10217727,transparent:!0,opacity:.72}),o=new D(new U(1.36,.44,2.24),e);o.position.y=.44;let a=new D(new U(.32,.46,2.26),t);a.position.y=.44;let l=new D(new U(1.16,.38,.14),r);l.position.set(0,.82,-.45),l.rotation.x=-.25;let c=new D(new U(1.42,.1,.34),t);c.position.set(0,.92,1);let h=new D(new U(.1,.28,.14),n);h.position.set(-.48,.76,.98);let u=h.clone();u.position.x=.48;let p=new D(new U(.24,.16,.08),new Be({color:16774557}));p.position.set(-.44,.48,-1.13);let d=p.clone();d.position.x=.44,this.car3dGroup.add(o,a,l,c,h,u,p,d);for(let[F,z]of[[-.74,-.68],[.74,-.68],[-.74,.72],[.74,.72]]){let J=new D(new U(.26,.48,.48),s);J.position.set(F,.25,z),this.carWheels.push(J),this.car3dGroup.add(J)}this.car3dGroup.visible=!1,this.avatarGroup.add(this.car3dGroup);let x=new ae({color:2926655}),g=new ae({color:1997356}),f=new ae({color:16764160}),m=new Be({color:16777215}),y=new Be({color:16771584}),_=new D(new U(1.05,.96,1.72),x);_.position.set(0,1.25,.05),_.rotation.x=-.15;for(let F=0;F<5;F++){let z=new D(new U(.16,.22,.22),f);z.position.set(0,1.82-F*.08,-.45+F*.36),this.trex3dGroup.add(z)}let v=new D(new U(.68,.78,.68),x);v.position.set(0,1.88,-.78),v.rotation.x=.25;let O=new D(new U(.76,.48,1.04),x);O.position.set(0,2.34,-1.24);let w=new D(new U(.08,.12,.12),y);w.position.set(-.39,2.42,-1.05);let A=w.clone();A.position.x=.39;let C=new D(new U(.68,.12,.88),m);C.position.set(0,2.06,-1.28);let S=new D(new U(.66,.22,.92),g);S.position.set(0,-.1,-.44),this.trexJawPivot.add(S),this.trexJawPivot.position.set(0,2.05,-.84);for(let F of[-.56,.56]){let z=new D(new U(.16,.18,.36),g);z.position.set(F,1.38,-.68),this.trex3dGroup.add(z)}let b=new D(new U(.62,.54,1.15),x);b.position.set(0,0,.55);let I=new D(new U(.38,.34,.95),g);I.position.set(0,.05,1.45),this.trexTailPivot.add(b,I),this.trexTailPivot.position.set(0,1.15,.82);let V=()=>{let F=new he,z=new D(new U(.38,.68,.48),g);z.position.y=-.32;let J=new D(new U(.28,.56,.32),x);J.position.set(0,-.82,.06);let K=new D(new U(.42,.18,.58),g);return K.position.set(0,-1.08,-.06),F.add(z,J,K),F};this.trexLeftLeg=V(),this.trexLeftLeg.position.set(-.48,1.16,.15),this.trexRightLeg=V(),this.trexRightLeg.position.set(.48,1.16,.15),this.trex3dGroup.add(_,v,O,w,A,C,this.trexJawPivot,this.trexTailPivot,this.trexLeftLeg,this.trexRightLeg),this.trex3dGroup.visible=!1,this.avatarGroup.add(this.trex3dGroup),this.lionRig=gl(!0),this.lionRig.root.visible=!1,this.avatarGroup.add(this.lionRig.root)}createHarveyJerseyTexture(){let e=document.createElement("canvas");e.width=16,e.height=20;let t=e.getContext("2d");t.fillStyle="#f7f9fc",t.fillRect(0,0,16,20),t.fillStyle="#1D428A",t.fillRect(0,0,16,2),t.fillStyle="#FFCD00",t.fillRect(0,2,16,1),t.fillStyle="#1D428A",t.fillRect(3,4,10,2),t.fillRect(5,8,6,2),t.fillRect(5,8,2,5),t.fillRect(9,8,2,9),t.fillRect(5,12,6,2),t.fillRect(5,15,6,2);let n=new Tt(e);return n.magFilter=mt,n.minFilter=mt,n.colorSpace=tt,n}update(e,t,n,s){let r=Math.min(e,.05),o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=-Math.sin(this.yaw),h=l*t.moveX+o*t.moveZ,u=c*t.moveX+a*t.moveZ,p=Math.hypot(h,u);p>1&&(h/=p,u/=p);let x=(this.isFlying?11.5:this.activeMount==="car"?13.4:this.activeMount==="lion"?11.4:this.activeMount==="trex"?8.8:6.4)*this.speedMultiplier;this.velocity.x=h*x,this.velocity.z=u*x;let g=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.5),Math.floor(this.position.z))===10,f=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.28),Math.floor(this.position.z))===16;if(this.isFlying){let _=0;t.jump&&(_+=8.2),t.descend&&(_-=8.2),this.velocity.y=_}else f?(this.velocity.y=11.8,this.isGrounded=!1):g?(this.velocity.y-=9.5*r,this.velocity.y=Math.max(this.velocity.y,-3.5),t.jump&&(this.velocity.y=5.6)):(this.velocity.y-=25*r,t.jump&&this.isGrounded&&(this.velocity.y=this.activeMount==="lion"?12.6:this.activeMount==="trex"?11.4:8.9,this.isGrounded=!1));this.moveWithCollision(n,r,!this.isFlying&&p>.15),this.position.x=Math.max(1.4,Math.min(pt-1.4,this.position.x)),this.position.z=Math.max(1.4,Math.min(yt-1.4,this.position.z)),this.position.y>128&&(this.position.y=128,this.velocity.y=Math.min(0,this.velocity.y)),this.position.y<At+1.1&&(this.position.y=n.getHighestSolidY(this.position.x,this.position.z)+.1,this.velocity.y=0);let m=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.08),Math.floor(this.position.z));(m===17||m===56)&&this.isGrounded&&!this.isFlying&&(this.velocity.y=it[m].bounce??15.5,this.isGrounded=!1,this.onSlimeBounce?.());let y=Math.hypot(this.velocity.x,this.velocity.z);y>.4&&(this.isGrounded||this.isFlying)?(this.walkPhase+=r*y*1.65,this.isGrounded&&(this.stepSoundAccum+=r*y,this.stepSoundAccum>2.15&&(this.stepSoundAccum=0,this.onFootstep?.(this.activeMount==="trex"?3:m||1)))):this.walkPhase*=.85,this.swingTimer>0&&(this.swingTimer=Math.max(0,this.swingTimer-r)),this.roarJawTimer>0&&(this.roarJawTimer=Math.max(0,this.roarJawTimer-r)),this.syncCameraAndModels(s,n,y)}moveWithCollision(e,t,n){let s=this.velocity.y*t;this.position.y+=s,this.collides(e,this.position.x,this.position.y,this.position.z)?(this.position.y-=s,s<0&&(this.isGrounded=!0),this.velocity.y=0):s!==0&&(this.isGrounded=!1);let r=this.velocity.x*t;this.position.x+=r,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.x-=r,this.velocity.x=0));let o=this.velocity.z*t;this.position.z+=o,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.z-=o,this.velocity.z=0))}collides(e,t,n,s){let r=Math.floor(t-this.halfWidth),o=Math.floor(t+this.halfWidth),a=Math.floor(n),l=Math.floor(n+this.height),c=Math.floor(s-this.halfWidth),h=Math.floor(s+this.halfWidth);for(let u=a;u<=l;u++)for(let p=c;p<=h;p++)for(let d=r;d<=o;d++)if(e.isSolid(d,u,p))return!0;return!1}overlapsBlock(e,t,n){return this.position.x+this.halfWidth>e&&this.position.x-this.halfWidth<e+1&&this.position.y+this.height>t&&this.position.y<t+1&&this.position.z+this.halfWidth>n&&this.position.z-this.halfWidth<n+1}syncCameraAndModels(e,t,n){let s=this.activeMount==="trex"?1.15:this.activeMount==="lion"?.48:this.activeMount==="car"?-.15:0,r=new P(this.position.x,this.position.y+this.eyeHeight+s,this.position.z),o=this.swingTimer>0?Math.sin(this.swingTimer/.24*Math.PI):0,a=n>.3&&this.isGrounded?Math.sin(this.walkPhase)*.025:0;if(this.avatarGroup.visible=this.thirdPerson,this.avatarGroup.position.copy(this.position),this.avatarGroup.rotation.y=this.yaw,this.headGroup.rotation.x=this.pitch*.65,this.armour3dGroup.visible=this.armourEquipped,this.tpPickaxeGroup.visible=this.pickaxeEquipped,this.car3dGroup.visible=this.activeMount==="car",this.trex3dGroup.visible=this.activeMount==="trex",this.lionRig.root.visible=this.activeMount==="lion",this.activeMount==="car"){this.humanBodyGroup.position.set(0,-.1,.15);for(let c of this.carWheels)c.rotation.x=-this.walkPhase*1.2}else if(this.activeMount==="lion"){let c=n>.3?Math.abs(Math.sin(this.walkPhase*.9))*.09:0;this.humanBodyGroup.position.set(0,.62+c,.08),this.lionRig.root.position.y=c;let h=n>.3?Math.sin(this.walkPhase*.9)*.68:0;this.lionRig.legs[0].rotation.x=h,this.lionRig.legs[3].rotation.x=h,this.lionRig.legs[1].rotation.x=-h,this.lionRig.legs[2].rotation.x=-h,this.lionRig.tailPivot.rotation.y=Math.sin(performance.now()*.006)*.36,this.lionRig.jawPivot.rotation.x=this.roarJawTimer>0?.52:.08+Math.abs(Math.sin(this.walkPhase*.5))*.1}else if(this.activeMount==="trex"){this.humanBodyGroup.position.set(0,1.32,.12);let c=n>.3?Math.sin(this.walkPhase*.7)*.6:0;this.trexLeftLeg.rotation.x=c,this.trexRightLeg.rotation.x=-c,this.trexTailPivot.rotation.y=Math.sin(performance.now()*.005)*.28,this.trexJawPivot.rotation.x=this.roarJawTimer>0?.55:.08+Math.abs(Math.sin(this.walkPhase*.5))*.12}else this.humanBodyGroup.position.set(0,0,0);let l=this.activeMount==="none"&&n>.3?Math.sin(this.walkPhase)*.72:0;if(this.leftLegPivot.rotation.x=l,this.rightLegPivot.rotation.x=-l,this.leftArmPivot.rotation.x=-l*.8,this.rightArmPivot.rotation.x=l*.8-o*1.4,this.fpGroup.visible=!this.thirdPerson,this.fpShieldGroup.visible=this.armourEquipped&&this.activeMount==="none",this.fpCarHoodGroup.visible=this.activeMount==="car",this.fpTrexHeadGroup.visible=this.activeMount==="trex",this.fpTrexHeadGroup.position.y=Math.sin(this.walkPhase*.6)*.03,this.fpLionHeadGroup.visible=this.activeMount==="lion",this.fpLionHeadGroup.position.y=Math.abs(Math.sin(this.walkPhase*.85))*.04,this.fpHeldMesh.visible=!this.pickaxeEquipped,this.fpPickaxeGroup.visible=this.pickaxeEquipped,this.fpHeldMesh.position.set(.44-o*.14,-.34+a-o*.1,-.62-o*.15),this.fpHeldMesh.rotation.set(.22-o*.8,-.65+o*.3,.05),this.fpPickaxeGroup.position.set(.46-o*.16,-.28+a-o*.14,-.62-o*.18),this.fpPickaxeGroup.rotation.set(.15-o*1.15,-1.25+o*.25,-.18-o*.45),this.fpArmMesh.position.set(.46,-.44+a-o*.08,-.56-o*.1),e.rotation.set(this.pitch,this.yaw,0,"YXZ"),!this.thirdPerson)e.position.set(r.x,r.y+a*1.2,r.z);else{let h=new P(0,0,-1).applyEuler(e.rotation).clone().negate(),u=this.activeMount==="trex"?5.6:this.activeMount==="car"||this.activeMount==="lion"?4.7:3.8,p=t.raycast(r,h,u);p&&p.distance>.6&&(u=Math.max(1.1,p.distance-.35)),e.position.copy(r).addScaledVector(h,u),e.position.y+=.4}}};function W0(){return{coal:0,ironOre:0,goldOre:0,emeraldGem:0,diamondGem:0,dinoFossil:0,ironBar:0,goldBar:0,emeraldBar:0,diamondBar:0}}function xl(i){return{...W0(),...i||{}}}function mh(i){return(i.ironBar||0)+(i.goldBar||0)+(i.emeraldBar||0)+(i.diamondBar||0)}function El(i,e,t=0){let n=it[e];if(!n)return null;switch(n.oreDrop){case"coal":return i.coal++,{banner:`\u26CF\uFE0F +1 \u26AB COAL (Pouch: ${i.coal})`,stars:1};case"ironOre":return i.ironOre++,{banner:`\u26CF\uFE0F +1 \u{1FAA8} RAW IRON ORE (Pouch: ${i.ironOre})`,stars:1};case"goldOre":return i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} RAW GOLD ORE (Pouch: ${i.goldOre})`,stars:2};case"emeraldGem":return i.emeraldGem++,{banner:`\u26CF\uFE0F +1 \u{1F49A} EMERALD GEM (Pouch: ${i.emeraldGem})`,stars:2};case"diamondGem":return i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:3};case"dinoFossil":return i.dinoFossil++,{banner:`\u{1F9B4} +1 DINO FOSSIL BONE (Pouch: ${i.dinoFossil})`,stars:4};case"xmasPresent":return i.goldBar++,i.diamondGem++,i.coal++,{banner:"\u{1F381} XMAS PRESENT! +1 \u{1F947} GOLD BAR & +1 \u{1F4A0} DIAMOND!",stars:3}}return e===13?(i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} GOLD NUGGET (Pouch: ${i.goldOre})`,stars:0}):e===14?(i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:0}):(e===3||e===4||e===63)&&t>0&&t%4===0?(i.ironOre++,{banner:`\u26CF\uFE0F FOUND +1 \u{1FAA8} IRON ORE IN ROCK! (Pouch: ${i.ironOre})`,stars:0}):null}var q0=[{id:"smelt-iron-blast",title:"\u{1F525} Blast-Smelt 2x Iron Bars",costLabel:"1x \u{1FAA8} Iron Ore + 1x \u26AB Coal",resultLabel:"\u{1F948} +2 Iron Bars!",canSmelt:i=>i.ironOre>=1&&i.coal>=1,smelt:i=>(i.ironOre--,i.coal--,i.ironBar+=2,`\u{1F525} BLAST FURNACE! +2 \u{1F948} IRON BARS (Now: ${i.ironBar})!`)},{id:"smelt-iron",title:"\u{1F948} Smelt Iron Bar",costLabel:"1x \u{1FAA8} Raw Iron Ore",resultLabel:"\u{1F948} +1 Iron Bar",canSmelt:i=>i.ironOre>=1,smelt:i=>(i.ironOre--,i.ironBar++,`\u{1F525} SMELTED +1 \u{1F948} IRON BAR (Now: ${i.ironBar})!`)},{id:"smelt-gold",title:"\u{1F947} Smelt Gold Bar",costLabel:"1x \u{1F315} Raw Gold Ore",resultLabel:"\u{1F947} +1 Gold Bar",canSmelt:i=>i.goldOre>=1,smelt:i=>(i.goldOre--,i.goldBar++,`\u{1F525} SMELTED +1 \u{1F947} GOLD BAR (Now: ${i.goldBar})!`)},{id:"smelt-emerald",title:"\u2747\uFE0F Polish Emerald Bar",costLabel:"1x \u{1F49A} Emerald Gem",resultLabel:"\u2747\uFE0F +1 Emerald Bar",canSmelt:i=>i.emeraldGem>=1,smelt:i=>(i.emeraldGem--,i.emeraldBar++,`\u2728 FORGED +1 \u2747\uFE0F EMERALD BAR (Now: ${i.emeraldBar})!`)},{id:"smelt-diamond",title:"\u{1F48E} Forge Diamond Bar",costLabel:"1x \u{1F4A0} Diamond Gem",resultLabel:"\u{1F48E} +1 Diamond Bar",canSmelt:i=>i.diamondGem>=1,smelt:i=>(i.diamondGem--,i.diamondBar++,`\u{1F48E} FORGED +1 \u{1F48E} DIAMOND BAR (Now: ${i.diamondBar})!`)}];function X0(i){let e=0;for(;i.ironOre>0&&i.coal>0;)i.ironOre--,i.coal--,i.ironBar+=2,e+=2;return i.ironOre>0&&(e+=i.ironOre,i.ironBar+=i.ironOre,i.ironOre=0),i.goldOre>0&&(e+=i.goldOre,i.goldBar+=i.goldOre,i.goldOre=0),i.emeraldGem>0&&(e+=i.emeraldGem,i.emeraldBar+=i.emeraldGem,i.emeraldGem=0),i.diamondGem>0&&(e+=i.diamondGem,i.diamondBar+=i.diamondGem,i.diamondGem=0),e}var ph=[{id:"tnt_pack",emoji:"\u{1F9E8}",title:"Explosive TNT & Mining Pack",costLabel:"1x \u{1F948} Iron Bar + 1x \u26AB Coal",desc:"Equips real Explosive TNT that blows 3D craters through rock & ores!",canCraft:i=>i.ironBar>=1&&i.coal>=1,spend:i=>{i.ironBar-=1,i.coal-=1}},{id:"fluid_pack",emoji:"\u{1F30A}",title:"Flowing Water & Lava Buckets",costLabel:"1x \u{1F948} Iron Bar",desc:"Equips Flowing Water & Lava blocks to pour waterfalls & fill craters!",canCraft:i=>i.ironBar>=1,spend:i=>{i.ironBar-=1}},{id:"gold_blocks",emoji:"\u{1F9F1}",title:"Golden & Candy Castle Blocks",costLabel:"2x \u{1F947} Gold Bars",desc:"Forges shiny Gold Blocks & Candy Cane blocks into your hotbar!",canCraft:i=>i.goldBar>=2,spend:i=>{i.goldBar-=2}},{id:"armour",emoji:"\u{1F6E1}\uFE0F",title:"Forge Diamond Knight Armour",costLabel:"2x \u{1F948} Iron Bars + 1x \u{1F48E} Diamond Bar",desc:"Hammers your bars into full 3D Diamond Knight Armour & Shield!",canCraft:i=>i.ironBar>=2&&i.diamondBar>=1,spend:i=>{i.ironBar-=2,i.diamondBar-=1}},{id:"car",emoji:"\u{1F3CE}\uFE0F",title:"Build Turbo Race Car",costLabel:"3x \u{1F948} Iron Bars + 1x \u{1F947} Gold Bar",desc:"Builds & spawns your drivable 3D Leeds #9 Turbo Sports Car!",canCraft:i=>i.ironBar>=3&&i.goldBar>=1,spend:i=>{i.ironBar-=3,i.goldBar-=1}},{id:"trex",emoji:"\u{1F996}",title:"Revive Rideable T-Rex!",costLabel:"2x \u{1F9B4} Dino Fossils + 1x \u2747\uFE0F Emerald Bar",desc:"Brings ancient Dinosaur Fossils to life as a giant Rideable T-Rex!",canCraft:i=>i.dinoFossil>=2&&i.emeraldBar>=1,spend:i=>{i.dinoFossil-=2,i.emeraldBar-=1}},{id:"pickaxe",emoji:"\u{1F48E}",title:"Forge Diamond Pickaxe",costLabel:"2x \u{1F48E} Diamond Bars + 1x \u{1F947} Gold Bar",desc:"Forges the Legendary 3D Diamond Pickaxe to dig into deep caves!",canCraft:i=>i.diamondBar>=2&&i.goldBar>=1,spend:i=>{i.diamondBar-=2,i.goldBar-=1}}];function gh(i,e,t){i.innerHTML="";let n=document.createElement("div");n.style.cssText="display:flex;flex-wrap:wrap;gap:6px;background:#1c2538;border:2px solid #ffcd00;padding:8px 10px;border-radius:8px;color:#fff;font-weight:900;font-size:13px;justify-content:space-between;align-items:center;";let s=[`\u26AB Coal: ${e.coal}`,`\u{1FAA8} Iron Ore: ${e.ironOre}`,`\u{1F315} Gold Ore: ${e.goldOre}`,`\u{1F49A} Emerald: ${e.emeraldGem}`,`\u{1F4A0} Diamond: ${e.diamondGem}`,`\u{1F9B4} Fossils: ${e.dinoFossil}`,`\u{1F948} Iron Bars: ${e.ironBar}`,`\u{1F947} Gold Bars: ${e.goldBar}`,`\u2747\uFE0F Emerald Bars: ${e.emeraldBar}`,`\u{1F48E} Diamond Bars: ${e.diamondBar}`];n.innerHTML=s.map((p,d)=>`<span style="background:${d>=6?"#2a4d8f":"#2d3340"};padding:4px 8px;border-radius:6px;border:1px solid ${d>=6?"#4eedd9":"#666"};">${p}</span>`).join(""),i.appendChild(n);let r=document.createElement("div");r.style.cssText="display:flex;justify-content:space-between;align-items:center;margin-top:8px;",r.innerHTML='<strong style="font-size:16px;color:#1b2840;">\u{1F525} STEP 1: SMELT RAW ORES INTO BARS</strong>';let o=document.createElement("button");o.className="mc-btn mc-btn-lava",o.style.cssText="padding:7px 12px;font-size:13px;";let a=e.ironOre+e.goldOre+e.emeraldGem+e.diamondGem;o.textContent=a>0?`\u{1F525} SMELT ALL ORES (${a})!`:"\u26CF\uFE0F Mine Rock & Ores First!",o.disabled=a===0,o.style.opacity=a>0?"1":"0.55",o.addEventListener("click",()=>{let p=X0(e);p>0&&t.onSmelt(`\u{1F525} FURNACE SMELTED +${p} SHINY BARS!`)}),r.appendChild(o),i.appendChild(r);let l=document.createElement("div");l.className="cards-grid";for(let p of q0){let d=p.canSmelt(e),x=document.createElement("div");x.className="lego-card",x.innerHTML=`
      <div class="lego-card-title">${p.title}</div>
      <div class="lego-card-desc">Needs: <strong>${p.costLabel}</strong> &rarr; Gives <strong>${p.resultLabel}</strong></div>
    `;let g=document.createElement("button");g.className=`mc-btn ${d?"mc-btn-lava":""}`,g.textContent=d?`\u{1F525} SMELT (${p.resultLabel})`:`\u{1F512} Need ${p.costLabel}`,g.disabled=!d,g.style.opacity=d?"1":"0.55",g.addEventListener("click",()=>{if(!p.canSmelt(e))return;let f=p.smelt(e);t.onSmelt(f)}),x.appendChild(g),l.appendChild(x)}i.appendChild(l);let c=document.createElement("div");c.style.cssText="margin-top:10px;",c.innerHTML='<strong style="font-size:16px;color:#1b2840;">\u{1F6E0}\uFE0F STEP 2: BUILD BLOCKS, ARMOUR, CARS &amp; DINOS FROM BARS</strong>',i.appendChild(c);let h=document.createElement("div");h.className="cards-grid";let u=t.allowedCrafts?ph.filter(p=>t.allowedCrafts.includes(p.id)):ph;for(let p of u){let d=p.canCraft(e),x=document.createElement("div");x.className="lego-card",x.innerHTML=`
      <div class="lego-card-title">${p.emoji} ${p.title}</div>
      <div class="lego-card-desc">${p.desc}<br/><strong>Cost: ${p.costLabel}</strong></div>
    `;let g=document.createElement("button");g.className=`mc-btn ${d?"mc-btn-green":""}`,g.textContent=d?`\u2692\uFE0F BUILD ${p.emoji} NOW!`:`\u{1F512} Need ${p.costLabel}`,g.disabled=!d,g.style.opacity=d?"1":"0.55",g.addEventListener("click",()=>{p.canCraft(e)&&(p.spend(e),t.onCraft(p.id,p))}),x.appendChild(g),h.appendChild(x)}i.appendChild(h)}var jr=class{constructor(){L(this,"group",new he);L(this,"phase","idle");L(this,"countdown",0);L(this,"timeRemaining",0);L(this,"lavaHeight",6.5);L(this,"targetLavaHeight",10.85);L(this,"lavaMesh");L(this,"lavaTex");L(this,"trophyBeacon",new he);L(this,"trophySpinMesh");L(this,"bounceGrace",0);L(this,"lastSpokenSecond",-1);L(this,"onCountdownTick");L(this,"onLavaStart");L(this,"onHotToesBounce");L(this,"onVictory");this.lavaTex=this.createAnimatedLavaTexture();let e=new Xi(pt,yt,1,1);e.rotateX(-Math.PI/2);let t=new Be({map:this.lavaTex,transparent:!0,opacity:.93,side:en});this.lavaMesh=new D(e,t),this.lavaMesh.position.set(pt/2,this.lavaHeight,yt/2),this.lavaMesh.visible=!1,this.group.add(this.lavaMesh),this.trophySpinMesh=new D(new U(.95,.95,.95),new ae({color:16766720,emissive:6702080}));let n=new D(new U(1.25,.25,1.25),new Be({color:2347360}));n.position.y=-.55;let s=new D(new U(.28,18,.28),new Be({color:16772693,transparent:!0,opacity:.42}));s.position.y=8,this.trophyBeacon.add(this.trophySpinMesh,n,s),this.trophyBeacon.visible=!1,this.group.add(this.trophyBeacon)}createAnimatedLavaTexture(){let e=document.createElement("canvas");e.width=32,e.height=32;let t=e.getContext("2d"),n=["#ff4800","#ff6d00","#e02f00","#ff9e00","#ffd000"];for(let r=0;r<32;r++)for(let o=0;o<32;o++)t.fillStyle=n[(o*7+r*13)%n.length],t.fillRect(o,r,1,1);t.fillStyle="#ffee66",t.fillRect(4,6,6,3),t.fillRect(18,20,7,3),t.fillRect(22,7,4,4);let s=new Tt(e);return s.wrapS=Gi,s.wrapT=Gi,s.repeat.set(36,36),s.magFilter=mt,s.minFilter=mt,s.colorSpace=tt,s}startRound(e){if(this.phase="countdown",this.countdown=5,this.timeRemaining=24,this.lavaHeight=5.8,this.bounceGrace=0,this.lastSpokenSecond=6,this.lavaMesh.visible=!0,this.lavaMesh.position.y=this.lavaHeight,Math.hypot(e.x-64.5,e.z-101.5)<28)this.trophyBeacon.position.set(64.5,20.2,101.5);else{let n=Math.max(14,Math.min(114,Math.round(e.x+6))),s=Math.max(20,Math.min(110,Math.round(e.z-6)));this.trophyBeacon.position.set(n+.5,13.2,s+.5)}this.trophyBeacon.visible=!0}stopRound(){this.phase="idle",this.lavaMesh.visible=!1,this.trophyBeacon.visible=!1}update(e,t,n,s){let r=Math.min(e,.05);if(this.phase!=="idle"&&(this.lavaTex.offset.x=(this.lavaTex.offset.x+r*.18)%1,this.lavaTex.offset.y=(this.lavaTex.offset.y+r*.12)%1,this.trophySpinMesh.rotation.y+=r*2.4,this.trophySpinMesh.position.y=Math.sin(performance.now()*.004)*.22),this.bounceGrace>0&&(this.bounceGrace-=r),this.phase==="countdown"){s(),this.countdown-=r;let o=Math.ceil(this.countdown);o<this.lastSpokenSecond&&o>=1&&(this.lastSpokenSecond=o,this.onCountdownTick?.(o)),this.countdown<=0&&(this.phase="rising",this.lavaHeight=8.22,this.lavaMesh.position.y=this.lavaHeight,this.onLavaStart?.())}else this.phase==="rising"?(s(),this.timeRemaining-=r,this.lavaHeight=Math.min(this.targetLavaHeight,this.lavaHeight+r*.42),this.lavaMesh.position.y=this.lavaHeight+Math.sin(performance.now()*.005)*.06,t.distanceTo(this.trophyBeacon.position)<2.2?this.triggerWin():t.y<this.lavaHeight-.05&&this.bounceGrace<=0?(this.bounceGrace=1.6,n.y=15.6,t.y=this.lavaHeight+.45,this.onHotToesBounce?.()):this.timeRemaining<=0&&(t.y>=this.lavaHeight-.1?this.triggerWin():this.timeRemaining=4)):this.phase==="victory"&&(this.lavaHeight-=r*3.5,this.lavaMesh.position.y=this.lavaHeight,this.lavaHeight<=5.2&&this.stopRound());return{phase:this.phase,countdown:Math.max(0,Math.ceil(this.countdown)),timeRemaining:Math.max(0,Math.ceil(this.timeRemaining)),lavaHeight:this.lavaHeight,playerSafe:t.y>=this.lavaHeight,trophyPos:this.trophyBeacon.position}}triggerWin(){this.phase="victory",this.trophyBeacon.visible=!1,this.onVictory?.()}};var xh=[{id:"leeds-cup",name:"Leeds Trophy Cup",emoji:"\u{1F3C6}",description:"Build Harvey #9 a golden Leeds United cup!",steps:[{dx:0,dy:0,dz:0,block:31},{dx:-1,dy:0,dz:0,block:31},{dx:1,dy:0,dz:0,block:31},{dx:0,dy:1,dz:0,block:32},{dx:0,dy:2,dz:0,block:32},{dx:-1,dy:2,dz:0,block:32},{dx:1,dy:2,dz:0,block:32},{dx:-2,dy:3,dz:0,block:35},{dx:-1,dy:3,dz:0,block:13},{dx:0,dy:3,dz:0,block:29},{dx:1,dy:3,dz:0,block:13},{dx:2,dy:3,dz:0,block:35}]},{id:"lava-tower",name:"Lava Escape Tower",emoji:"\u{1F5FC}",description:"Climb above the lava and bounce at the top!",steps:[{dx:0,dy:0,dz:0,block:30},{dx:1,dy:0,dz:0,block:30},{dx:1,dy:1,dz:0,block:32},{dx:1,dy:1,dz:1,block:32},{dx:1,dy:2,dz:1,block:31},{dx:0,dy:2,dz:1,block:31},{dx:0,dy:3,dz:1,block:34},{dx:0,dy:3,dz:0,block:34},{dx:0,dy:4,dz:0,block:33},{dx:1,dy:4,dz:0,block:17}]},{id:"mini-goal",name:"Backyard Football Goal",emoji:"\u{1F945}",description:"Build a real working goal anywhere!",steps:[{dx:-2,dy:0,dz:0,block:35},{dx:-2,dy:1,dz:0,block:35},{dx:-2,dy:2,dz:0,block:35},{dx:2,dy:0,dz:0,block:35},{dx:2,dy:1,dz:0,block:35},{dx:2,dy:2,dz:0,block:35},{dx:-1,dy:2,dz:0,block:35},{dx:0,dy:2,dz:0,block:35},{dx:1,dy:2,dz:0,block:35},{dx:-1,dy:0,dz:-1,block:24},{dx:0,dy:0,dz:-1,block:24},{dx:1,dy:0,dz:-1,block:24},{dx:-1,dy:1,dz:-1,block:24},{dx:0,dy:1,dz:-1,block:24},{dx:1,dy:1,dz:-1,block:24}]},{id:"lego-rocket",name:"LEGO Space Rocket",emoji:"\u{1F680}",description:"Red, White and Orange LEGO Moon Rocket!",steps:[{dx:-1,dy:0,dz:0,block:30},{dx:1,dy:0,dz:0,block:30},{dx:0,dy:0,dz:-1,block:30},{dx:0,dy:0,dz:1,block:30},{dx:0,dy:0,dz:0,block:34},{dx:0,dy:1,dz:0,block:35},{dx:0,dy:2,dz:0,block:35},{dx:0,dy:3,dz:0,block:31},{dx:0,dy:4,dz:0,block:30},{dx:0,dy:5,dz:0,block:18}]},{id:"king-crown",name:"Harvey's King Crown",emoji:"\u{1F451}",description:"Giant Yellow LEGO & Diamond Crown!",steps:[{dx:-2,dy:0,dz:0,block:32},{dx:-1,dy:0,dz:0,block:32},{dx:0,dy:0,dz:0,block:32},{dx:1,dy:0,dz:0,block:32},{dx:2,dy:0,dz:0,block:32},{dx:-2,dy:1,dz:0,block:14},{dx:-1,dy:1,dz:0,block:32},{dx:0,dy:1,dz:0,block:14},{dx:1,dy:1,dz:0,block:32},{dx:2,dy:1,dz:0,block:14},{dx:-2,dy:2,dz:0,block:32},{dx:0,dy:2,dz:0,block:13},{dx:2,dy:2,dz:0,block:32}]}],Qr=class{constructor(){L(this,"group",new he);L(this,"activeBlueprint",null);L(this,"stepIndex",0);L(this,"origin",new P);L(this,"ghostMesh");L(this,"wireMesh");L(this,"onStepPlaced");L(this,"onBlueprintCompleted");let e=new U(1.03,1.03,1.03);this.ghostMesh=new D(e,new Be({color:5177233,transparent:!0,opacity:.45,depthWrite:!1})),this.wireMesh=new Yi(new Ki(e),new li({color:16777215})),this.ghostMesh.add(this.wireMesh),this.ghostMesh.visible=!1,this.group.add(this.ghostMesh)}startBlueprint(e,t,n,s){this.activeBlueprint=e,this.stepIndex=0;let r=Math.round(t.x-Math.sin(n)*3.4),o=Math.round(t.z-Math.cos(n)*3.4),a=s.getHighestSolidY(r,o);return this.origin.set(r,a,o),this.syncGhost(),e.steps[0].block}cancel(){this.activeBlueprint=null,this.ghostMesh.visible=!1}getCurrentTarget(){if(!this.activeBlueprint||this.stepIndex>=this.activeBlueprint.steps.length)return null;let e=this.activeBlueprint.steps[this.stepIndex];return{x:this.origin.x+e.dx,y:this.origin.y+e.dy,z:this.origin.z+e.dz,block:e.block}}snapNextStep(e){let t=this.getCurrentTarget();if(!t||!this.activeBlueprint)return null;e.setBlock(t.x,t.y,t.z,t.block,!0);let n=new P(t.x+.5,t.y+.5,t.z+.5);if(this.stepIndex++,this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,t.block,n),this.stepIndex>=this.activeBlueprint.steps.length){let s=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(s,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}checkManualPlacement(e,t,n){let s=this.getCurrentTarget();if(!s||!this.activeBlueprint)return null;if(s.x===e&&s.y===t&&s.z===n){this.stepIndex++;let r=new P(e+.5,t+.5,n+.5);if(this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,s.block,r),this.stepIndex>=this.activeBlueprint.steps.length){let o=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(o,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}return s.block}syncGhost(){let e=this.getCurrentTarget();if(!e){this.ghostMesh.visible=!1;return}this.ghostMesh.visible=!0,this.ghostMesh.position.set(e.x+.5,e.y+.5,e.z+.5)}update(){if(this.ghostMesh.visible){let e=this.ghostMesh.material;e.opacity=.34+Math.sin(performance.now()*.007)*.16}}};var to=[{id:"blaster",emoji:"\u{1F52B}",label:"LEGO BLASTER",color:"#e32619"},{id:"lightning",emoji:"\u26A1",label:"THOR HAMMER",color:"#f5b700"},{id:"jetpack",emoji:"\u{1F680}",label:"TURBO JETPACK",color:"#1d428a"},{id:"grapple",emoji:"\u{1F578}\uFE0F",label:"SLIME GRAPPLE",color:"#23d160"}];var eo=class{constructor(){L(this,"group",new he);L(this,"jetpackActive",!1);L(this,"iceBridgeActive",!1);L(this,"potionStage","normal");L(this,"petsActive",!1);L(this,"slimeWaveActive",!1);L(this,"slimes",[]);L(this,"slimesRemaining",0);L(this,"projectiles",[]);L(this,"beams",[]);L(this,"petMeshes",[]);L(this,"portalSignSprites",[]);L(this,"portalCooldown",.45);L(this,"nextSlimeId",1);L(this,"wandShotCounter",0);L(this,"onSpawnParticles");L(this,"onSlimePopped");L(this,"onSlimeWaveCleared");L(this,"onSlimeBoingPlayer");L(this,"onEnterPortal");L(this,"onBlockChanged");L(this,"onHitTntBlock");this.buildPetSquad()}syncPortalSignForWorld(e){for(let n of this.portalSignSprites)this.group.remove(n),n.material.map?.dispose(),n.material.dispose();this.portalSignSprites=[];let t=(n,s,r,o,a)=>{let l=document.createElement("canvas");l.width=512,l.height=128;let c=l.getContext("2d");c.fillStyle=s,c.strokeStyle="#FFD700",c.lineWidth=10,c.beginPath(),c.roundRect(12,12,488,104,24),c.fill(),c.stroke(),c.fillStyle="#FFFFFF",c.font='900 34px "Trebuchet MS", Arial, sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(n,256,64);let h=new Tt(l);h.colorSpace=tt;let u=new sn(new nn({map:h,transparent:!0}));u.scale.set(5.6,1.4,1),u.position.set(r,o,a),this.group.add(u),this.portalSignSprites.push(u)};if(e==="christmas")t("\u26BD HARVEY'S STADIUM PORTAL","rgba(29, 66, 138, 0.94)",50.5,17.2,65.5),t("\u{1F451} ROSIE'S CASTLE PORTAL","rgba(186, 38, 128, 0.94)",78.5,17.2,65.5);else{let n=e==="rosie"||e==="frozen"||e==="rainbow",s=n?fi:ui;t(s.label,n?"rgba(29, 66, 138, 0.92)":"rgba(186, 38, 128, 0.92)",s.x,17.2,s.z+.5),t(ns.label,"rgba(180, 22, 36, 0.95)",ns.x,-6.6,ns.z+.5)}this.portalCooldown=Math.max(this.portalCooldown,.45)}buildPetSquad(){let e=[{body:16761570,accent:16766720,ears:"unicorn"},{body:15247432,accent:7028249,ears:"puppy"},{body:16777215,accent:16752334,ears:"bunny"}];for(let t of e){let n=new he,s=new ae({color:t.body}),r=new ae({color:t.accent}),o=new Be({color:1973028}),a=new D(new U(.38,.32,.56),s);a.position.y=.32;let l=new D(new U(.32,.28,.32),s);l.position.set(0,.52,-.26);let c=new D(new U(.05,.05,.03),o);c.position.set(-.09,.54,-.43);let h=c.clone();if(h.position.x=.09,t.ears==="unicorn"){let p=new D(new U(.06,.2,.06),r);p.position.set(0,.72,-.32),n.add(p)}else if(t.ears==="bunny"){let p=new D(new U(.08,.24,.06),r);p.position.set(-.08,.74,-.24);let d=p.clone();d.position.x=.08,n.add(p,d)}else{let p=new D(new U(.08,.14,.1),r);p.position.set(-.16,.54,-.24);let d=p.clone();d.position.x=.16,n.add(p,d)}for(let[p,d]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]]){let x=new D(new U(.1,.2,.1),s);x.position.set(p,.1,d),n.add(x)}let u=new D(new U(.1,.14,.14),r);u.position.set(0,.42,.32),n.add(a,l,c,h,u),n.visible=!1,this.group.add(n),this.petMeshes.push(n)}}startSlimeWave(e,t){this.stopSlimeWave(),this.slimeWaveActive=!0;let n=[6871115,16735416,3716863,16764928,10639871,3073691,16743209,6087142];for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=6.5+s%2*3,a=Math.max(8,Math.min(120,e.x+Math.cos(r)*o)),l=Math.max(18,Math.min(116,e.z+Math.sin(r)*o)),c=t.getHighestSolidY(a,l)+.6,h=new he,u=n[s%n.length],p=new D(new U(1.05,1.05,1.05),new ae({color:u,transparent:!0,opacity:.82}));p.position.y=.52;let d=new D(new U(.62,.62,.62),new ae({color:u}));d.position.y=.52;let x=new Be({color:16777215}),g=new Be({color:1118481});for(let y of[-.22,.22]){let _=new D(new U(.22,.22,.06),x);_.position.set(y,.66,-.52);let v=new D(new U(.11,.11,.08),g);v.position.set(y,.65,-.53),h.add(_,v)}let f=new D(new U(.24,.09,.06),g);f.position.set(0,.36,-.52),h.add(p,d,f);let m=new D(new U(1.32,1.32,1.32),new ae({color:10217727,transparent:!0,opacity:.62,emissive:2254472}));m.position.y=.64,m.visible=!1,h.add(m),h.position.set(a,c,l),this.group.add(h),this.slimes.push({id:this.nextSlimeId++,group:h,iceShell:m,pos:new P(a,c,l),vel:new P,color:u,frozen:!1,hopTimer:.3+s%4*.25})}this.slimesRemaining=this.slimes.length}clearProjectiles(){for(let e of this.projectiles)this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.projectiles.length=0;for(let e of this.beams)this.group.remove(e.mesh);this.beams.length=0}stopSlimeWave(){this.slimeWaveActive=!1;for(let e of this.slimes)this.group.remove(e.group);this.slimes=[],this.slimesRemaining=0}usePower(e,t,n,s,r,o){switch(e){case"blaster":{let a=[[30,14886425],[32,16240919],[31,22440],[33,2664261],[34,16743168]],[l,c]=a[Math.floor(Math.random()*a.length)],h=new D(new U(.36,.36,.36),new ae({color:c})),u=t.clone().addScaledVector(n,.8);return h.position.copy(u),this.group.add(h),this.projectiles.push({kind:"lego",mesh:h,pos:u,vel:n.clone().normalize().multiplyScalar(29),life:1.6,blockId:l}),"\u{1F52B} LEGO BRICK BLASTER!"}case"lightning":{let a=o.raycast(t,n,22,!0),l=a?new P(a.x+.5,a.y+1,a.z+.5):t.clone().addScaledVector(n,8);this.spawnLightningBolt(l);for(let c=this.slimes.length-1;c>=0;c--)this.slimes[c].pos.distanceTo(l)<6.2&&this.popSlimeAtIndex(c,!1);if(a)for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=a.x+h,p=a.y,d=a.z+c,x=o.getBlock(u,p,d);p>1&&it[x]?.breakable&&!it[x]?.requiresDiamondPickaxe&&o.setBlock(u,p,d,0,!0)&&this.onBlockChanged?.(u,p,d,0)}return this.onSpawnParticles?.(l,[16771584,6551023,16777215,1917578],38,9.5),"\u26A1 THOR LIGHTNING SMASH!"}case"jetpack":return this.jetpackActive=!this.jetpackActive,this.jetpackActive&&(r.y=11.5),this.jetpackActive?"\u{1F680} TURBO JETPACK ON! HOLD JUMP TO ROCKET!":"\u{1F680} JETPACK OFF";case"grapple":{let a=o.raycast(t,n,32,!1);if(!a)return r.x=n.x*16,r.z=n.z*16,r.y=Math.max(10,n.y*16+7),"\u{1F578}\uFE0F SUPER LEAP!";let l=new P(a.x+.5,a.y+1.25,a.z+.5);return this.spawnBeamLine(t,l,3800938,.35),s.set(l.x,Math.max(l.y,o.getHighestSolidY(l.x,l.z)+.2),l.z),r.set(0,5.5,0),o.inBounds(a.x,a.y+1,a.z)&&o.getBlock(a.x,a.y+1,a.z)===0&&(o.setBlock(a.x,a.y+1,a.z,17,!0),this.onBlockChanged?.(a.x,a.y+1,a.z,17),s.y=a.y+2.2),this.onSpawnParticles?.(l,[6871115,16777215,16771584],22,6),"\u{1F578}\uFE0F SLIME GRAPPLE ZIP!"}case"starwand":{let a=new D(new ci(.32,0),new Be({color:16737996})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"star",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(27),life:1.7,blockId:41}),"\u{1FA84} RAINBOW STAR WAND! \u2728"}case"freezeray":{this.iceBridgeActive=!0;let a=new D(new ci(.3,0),new Be({color:7399679})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"freeze",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(28),life:1.6,blockId:50}),"\u2744\uFE0F ELSA FREEZE-RAY & ICE BRIDGE!"}case"potion":return this.potionStage=this.potionStage==="normal"?"giant":this.potionStage==="giant"?"fairy":"normal",this.onSpawnParticles?.(s,[16737971,12021503,16766720,6551023],28,6.5),this.potionStage==="giant"?"\u{1F9EA} GIANT PRINCESS POTION!":this.potionStage==="fairy"?"\u{1F9EA} SUPER FAIRY SPEED POTION!":"\u{1F9EA} NORMAL SIZE!";case"pets":{this.petsActive=!this.petsActive;for(let a of this.petMeshes)a.visible=this.petsActive,a.position.copy(s);return this.petsActive&&this.onSpawnParticles?.(s,[16745921,16766720,16777215],24,5.5),this.petsActive?"\u{1F43E} ROYAL PET PARADE HERE!":"\u{1F43E} PETS RESTING!"}}}spawnRemoteEffect(e,t,n){e==="lightning"?(this.spawnLightningBolt(n),this.onSpawnParticles?.(n,[16771584,6551023,16777215],24,7.5)):e==="grapple"?this.spawnBeamLine(t,n,3800938,.35):e==="freezeray"?(this.spawnBeamLine(t,n,7399679,.32),this.onSpawnParticles?.(n,[10217727,16777215],18,5)):(this.spawnBeamLine(t,n,16737996,.28),this.onSpawnParticles?.(n,[16737971,16766720,6551023],18,5))}spawnLightningBolt(e){let t=new he,n=new Be({color:16773197}),s=new Be({color:8451583});for(let r=0;r<7;r++){let o=new D(new U(.38,3.6,.38),r%2===0?n:s);o.position.set(e.x+(r%2===0?.25:-.25),e.y+r*3.2+1.5,e.z),o.rotation.z=r%2===0?.16:-.16,t.add(o)}this.group.add(t),this.beams.push({mesh:t,life:.32})}spawnBeamLine(e,t,n,s){let r=e.distanceTo(t),o=e.clone().add(t).multiplyScalar(.5),a=new D(new U(.14,.14,r),new Be({color:n}));a.position.copy(o),a.lookAt(t),this.group.add(a),this.beams.push({mesh:a,life:s})}popSlimeAtIndex(e,t){let n=this.slimes[e];if(!n)return;let s=n.pos.clone();this.group.remove(n.group),this.slimes.splice(e,1),this.slimesRemaining=this.slimes.length;let r=t?[10217727,16777215,5172697,16766720]:[n.color,16766720,16777215,16737971];this.onSpawnParticles?.(s.add(new P(0,.6,0)),r,34,8.2),this.onSlimePopped?.(this.slimesRemaining,8,s,t),this.slimeWaveActive&&this.slimes.length===0&&(this.slimeWaveActive=!1,this.onSlimeWaveCleared?.(s))}update(e,t,n,s,r,o){let a=Math.min(e,.05);if(this.portalCooldown>0)this.portalCooldown-=a;else{let l=null;for(let c of[.25,.9,1.5]){for(let h of[-.42,0,.42]){for(let u of[-.42,0,.42]){let p=t.getBlock(Math.floor(n.x+h),Math.floor(n.y+c),Math.floor(n.z+u));if(p===61){l="rosie";break}if(p===62){l="harvey";break}if(p===74){l="christmas";break}}if(l)break}if(l)break}if(l){this.portalCooldown=2.6,this.onEnterPortal?.(l);return}}if(this.jetpackActive&&o&&(s.y=Math.min(11.5,s.y+38*a),Math.random()<.65&&this.onSpawnParticles?.(n.clone().add(new P(0,.2,0)),[16737792,16764160,1917578],2,2.8)),this.iceBridgeActive){let l=Math.floor(n.x-Math.sin(r)*.85),c=Math.floor(n.z-Math.cos(r)*.85),h=Math.floor(n.y-.15);for(let[u,p]of[[Math.floor(n.x),Math.floor(n.z)],[l,c]])t.getBlock(u,h,p)===10&&(t.setBlock(u,h,p,50,!0),this.onBlockChanged?.(u,h,p,50))}for(let l=this.projectiles.length-1;l>=0;l--){let c=this.projectiles[l];if(c.life-=a,c.pos.addScaledVector(c.vel,a),c.mesh.position.copy(c.pos),c.mesh.rotation.x+=a*10,c.mesh.rotation.y+=a*12,Math.random()<.55){let f=c.kind==="freeze"?[10217727,16777215]:c.kind==="star"?[16737971,16766720,6551023]:[16766720,16777215];this.onSpawnParticles?.(c.pos,f,1,1.5)}let h=!1;for(let f=this.slimes.length-1;f>=0;f--){let m=this.slimes[f];if(c.pos.distanceTo(m.pos.clone().add(new P(0,.55,0)))<1.65){h=!0,c.kind==="freeze"&&!m.frozen?(m.frozen=!0,m.iceShell.visible=!0,m.vel.set(0,0,0),this.onSpawnParticles?.(m.pos,[10217727,16777215],20,5)):this.popSlimeAtIndex(f,m.frozen);break}}let u=Math.floor(c.pos.x),p=Math.floor(c.pos.y),d=Math.floor(c.pos.z),x=t.getBlock(u,p,d),g=!h&&t.inBounds(u,p,d)&&(it[x]?.solid||c.kind==="freeze"&&x===10);if(h||g||c.life<=0){if(g&&x===20)this.onHitTntBlock?.(u,p,d);else if(g){if(c.kind==="lego"){let f=c.pos.clone().addScaledVector(c.vel,-a*1.2),m=Math.floor(f.x),y=Math.floor(f.y),_=Math.floor(f.z);t.inBounds(m,y,_)&&t.getBlock(m,y,_)===0&&(t.setBlock(m,y,_,c.blockId,!0),this.onBlockChanged?.(m,y,_,c.blockId)),this.onSpawnParticles?.(c.pos,[14886425,16240919,22440],12,4.5)}else if(c.kind==="star"){if(this.wandShotCounter++,this.wandShotCounter%3===0&&(x===1||x===38)&&t.inBounds(u,p+5,d)){for(let f=1;f<=3;f++)t.setBlock(u,p+f,d,54,!0),this.onBlockChanged?.(u,p+f,d,54);for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++)t.setBlock(u+f,p+4,d+m,55,!0),this.onBlockChanged?.(u+f,p+4,d+m,55)}else if(it[x]?.breakable&&p>1){let f=this.wandShotCounter%2===0?13:41;t.setBlock(u,p,d,f,!0),this.onBlockChanged?.(u,p,d,f)}this.onSpawnParticles?.(c.pos,[16737971,16766720,6551023,16777215],18,5.5)}else if(c.kind==="freeze"){for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){let y=t.getBlock(u+m,p,d+f);if(y===10||y===1||y===38){let _=y===10?50:47;t.setBlock(u+m,p,d+f,_,!0),this.onBlockChanged?.(u+m,p,d+f,_)}}this.onSpawnParticles?.(c.pos,[10217727,16777215,5172697],18,5.5)}}this.group.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),this.projectiles.splice(l,1)}}for(let l=this.beams.length-1;l>=0;l--)this.beams[l].life-=a,this.beams[l].life<=0&&(this.group.remove(this.beams[l].mesh),this.beams.splice(l,1));for(let l of this.slimes){if(l.frozen){l.group.position.copy(l.pos);continue}l.vel.y-=20*a,l.hopTimer-=a;let c=t.getHighestSolidY(l.pos.x,l.pos.z);if(l.pos.y<=c+.02&&(l.pos.y=c,l.vel.y=0,l.vel.x*=.8,l.vel.z*=.8,l.hopTimer<=0)){l.hopTimer=.85+Math.random()*.7;let u=new P(n.x-l.pos.x,0,n.z-l.pos.z);u.lengthSq()>.1&&u.normalize(),l.vel.x=u.x*3.4,l.vel.z=u.z*3.4,l.vel.y=7.6,l.group.rotation.y=Math.atan2(-u.x,-u.z)}l.pos.x=Math.max(6,Math.min(122,l.pos.x+l.vel.x*a)),l.pos.z=Math.max(18,Math.min(118,l.pos.z+l.vel.z*a)),l.pos.y+=l.vel.y*a,l.pos.y<c&&(l.pos.y=c);let h=l.vel.y>1?1.18:l.pos.y<=c+.05?.86:1;if(l.group.scale.set(1/Math.sqrt(h),h,1/Math.sqrt(h)),l.group.position.copy(l.pos),l.pos.distanceTo(n)<1.25){let u=n.clone().sub(l.pos).setY(0).normalize();s.y=Math.max(s.y,9.5),l.vel.x=-u.x*5,l.vel.z=-u.z*5,l.vel.y=5,this.onSlimeBoingPlayer?.()}}if(this.petsActive){let l=performance.now()*.008;this.petMeshes.forEach((c,h)=>{c.visible=!0;let u=1.6+h*1.15,p=(h-1)*.75,d=n.x+Math.sin(r)*u+Math.cos(r)*p,x=n.z+Math.cos(r)*u-Math.sin(r)*p;c.position.x+=(d-c.position.x)*Math.min(1,a*5.5),c.position.z+=(x-c.position.z)*Math.min(1,a*5.5);let g=t.getHighestSolidY(c.position.x,c.position.z);c.position.y=g+Math.abs(Math.sin(l+h*1.5))*.16,c.rotation.y=r})}}};var Ms=typeof location<"u"&&location.origin==="https://schofield90.github.io"&&/^\/(harvey|rosie|daddy)craft\/(index\.html)?$/.test(location.pathname),Kt=Ms&&history.state?.familyPlay===!0;Kt&&history.replaceState(null,"");function Ts(){history.replaceState({familyPlay:!0},""),location.reload()}function Y0(i){let e=i.replace(/[\s-]/g,"");if(!/^\d{8,9}$/.test(e)&&!/^\d{18}$/.test(e))return;let t=e.slice(0,-6),n=t.length===12?t.match(/.{3}/g).map(Number):[192,168,1,Number(t)];if(n.some(o=>o>255)||n[3]===0||n[3]===255)return;let[s,r]=n;if(!(s!==10&&!(s===192&&r===168)&&!(s===172&&r>=16&&r<=31)))return{host:n.join(".")+":4177",pin:e.slice(-6)}}function Eh(i){if(!Ms)return;if(!Kt){let n=document.getElementById("btn-play-main"),s=document.createElement("div");s.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px;";let r=document.createElement("button");r.id="play-together",r.className="mc-btn mc-btn-green mc-btn-hero",r.textContent="\u{1F44B} PLAY TOGETHER",r.onclick=Ts,n.textContent="\u25B6 PLAY SOLO",n.before(s),s.append(n,r);return}let e=document.createElement("div");e.id="family-code",e.style.cssText="position:fixed;inset:0;z-index:99998;display:grid;place-items:center;background:#10253be8;overflow:auto;touch-action:pan-y;color:white;text-align:center;font:700 16px system-ui;padding:10px",e.innerHTML=`<form style="width:min(94vw,430px);display:grid;gap:12px;padding:16px">
    <label for="join-digits" style="font-size:24px;color:#ffda62;font-weight:900">Play together</label>
    <div id="join-message" role="status">Enter the Family Play code on the Mac. Allow local network access if asked.</div>
    <input id="join-digits" inputmode="numeric" autocomplete="off" type="text" aria-label="Family Play code" maxlength="21" required placeholder="Family Play code"
      style="width:100%;min-width:0;font:800 24px system-ui;text-align:center;padding:10px;border-radius:8px;border:3px solid #ffd700;color:#15294a;background:white;user-select:text;-webkit-user-select:text">
    <button class="mc-btn mc-btn-green" type="submit">JOIN GAME</button>
    <button class="mc-btn" id="cancel-join" type="button">Back to solo</button>
  </form>`,document.body.append(e);let t=e.querySelector("input");e.querySelector("#cancel-join").onclick=()=>location.reload(),e.querySelector("form").onsubmit=n=>{n.preventDefault();let s=Y0(t.value);if(!s){document.getElementById("join-message").textContent="Enter the whole Family Play code, including the first digits.";return}t.value="",t.blur(),e.remove(),i(s)}}var no=[{id:"first-goal",title:"First Goal!",emoji:"\u26BD",desc:"Score your first goal for Leeds!",check:i=>i.goalsScored>=1},{id:"hat-trick",title:"Hat-Trick Hero!",emoji:"\u{1F3A9}",desc:"Score 3 goals!",check:i=>i.goalsScored>=3},{id:"leeds-9",title:"Leeds #9 Legend!",emoji:"\u{1F3C6}",desc:"Score 10 goals!",check:i=>i.goalsScored>=10},{id:"lava-1",title:"Lava Survivor!",emoji:"\u{1F525}",desc:"Win a game of The Floor Is Lava!",check:i=>i.lavaWins>=1},{id:"lava-3",title:"Lava King!",emoji:"\u{1F30B}",desc:"Win 3 rounds of The Floor Is Lava!",check:i=>i.lavaWins>=3},{id:"lego-15",title:"LEGO Builder!",emoji:"\u{1F9F1}",desc:"Snap 15 LEGO bricks!",check:i=>i.legoPlaced>=15},{id:"lego-set",title:"Master LEGO Set!",emoji:"\u{1F680}",desc:"Finish a Guided LEGO Set!",check:i=>i.setsCompleted>=1},{id:"miner-20",title:"Master Miner!",emoji:"\u26CF\uFE0F",desc:"Smash 20 blocks!",check:i=>i.blocksBroken>=20},{id:"architect-50",title:"Architect Harvey!",emoji:"\u{1F3F0}",desc:"Build 50 blocks!",check:i=>i.blocksPlaced>=50},{id:"bouncer",title:"Super Slime Bouncer!",emoji:"\u{1F7E2}",desc:"Bounce 8 times on Slime Pads!",check:i=>i.slimeBounces>=8},{id:"sky-flyer",title:"Cloud Explorer!",emoji:"\u{1FABD}",desc:"Fly high up into the clouds!",check:i=>i.flewHigh},{id:"diamond-pickaxe",title:"Diamond Pickaxe Finder!",emoji:"\u{1F48E}",desc:"Finish the 4-Quest Chain and find the Diamond Pickaxe!",check:i=>i.pickaxeFound},{id:"deep-miner",title:"Deep Cave Explorer!",emoji:"\u{1F9B4}",desc:"Mine 5 Deep Ores or Dinosaur Fossils underground!",check:i=>i.oresMined>=5},{id:"king-harvey",title:"King of HarveyCraft!",emoji:"\u{1F451}",desc:"Win 6 Trophies to unlock the Golden Football!",check:i=>i.unlockedTrophies.length>=6}],yh=(Kt?"family:":"")+"harveycraft_stats_v1",yl=(Kt?"family:":"")+"harveycraft_world_v4_";function _h(){let i={goalsScored:0,lavaWins:0,legoPlaced:0,setsCompleted:0,blocksPlaced:0,blocksBroken:0,oresMined:0,slimeBounces:0,flewHigh:!1,questStars:0,pickaxeQuestStage:0,pickaxeFound:!1,pickaxeEquipped:!1,unlockedRewards:[],armourEquipped:!1,unlockedTrophies:[],goldenBallEnabled:!1,soundEnabled:!0,musicEnabled:!0,voiceEnabled:!0,sunsetMode:!1};try{let e=localStorage.getItem(yh);return e?{...i,...JSON.parse(e)}:i}catch{return i}}function Rt(i){try{localStorage.setItem(yh,JSON.stringify(i))}catch{}}function vh(i){let e=[];for(let t of no)!i.unlockedTrophies.includes(t.id)&&t.check(i)&&(i.unlockedTrophies.push(t.id),e.push(t),t.id==="king-harvey"&&(i.goldenBallEnabled=!0));return e.length>0&&Rt(i),e}function bh(i,e){try{let t=localStorage.getItem(yl+i);return t?JSON.parse(t):{preset:e,deltas:[]}}catch{return{preset:e,deltas:[]}}}function Sh(i,e){try{localStorage.setItem(yl+i,JSON.stringify(e))}catch{}}function Mh(i){try{localStorage.removeItem(yl+i)}catch{}}function _l(i){return i==="daddy"?"\u{1F451} Daddy's World":i==="lego"?"Brick Park":i==="stadium"?"Stadium":i==="frozen"?"Ice Palace":i==="rainbow"?"Rainbow World":i==="christmas"?"\u{1F384} Secret Xmas World":i==="rosie"?"\u{1F451} Rosie's Castle":"\u26BD Harvey's World"}function vl(i){return i==="daddy"?{emoji:"\u{1F9D4}\u200D\u2642\uFE0F",name:"Daddy"}:i==="rosie"?{emoji:"\u{1F451}",name:"Rosie"}:{emoji:"\u26BD",name:"Harvey"}}var io=class{constructor(e){L(this,"group",new he);L(this,"uid",`${Math.random().toString(36).slice(2,9)}`);L(this,"myIdentity");L(this,"connection");L(this,"connectedOnce",!1);L(this,"localFamily",Kt||!!document.querySelector('meta[name="family-host"]'));L(this,"socket");L(this,"ready",!1);L(this,"playing",!1);L(this,"stopped",!1);L(this,"retry");L(this,"lastReply",0);L(this,"pending",0);L(this,"interrupted",!1);L(this,"terrain",new Map);L(this,"changes",new Map);L(this,"onSnapshot");L(this,"onCells");L(this,"remotes",new Map);L(this,"seenEventKeys",new Set);L(this,"seenEventQueue",[]);L(this,"outSeq",0);L(this,"stateSendAccum",0);L(this,"lastPresenceKey","");L(this,"onRemoteTnt");L(this,"onRemoteBall");L(this,"onRemotePower");L(this,"onRemoteWave");L(this,"onPresenceChanged");this.myIdentity=e,Eh(t=>{this.connection=t,document.getElementById("btn-play-main").click()}),this.localFamily&&(window.addEventListener("pagehide",()=>this.disconnect()),window.addEventListener("pageshow",()=>this.connect()),document.addEventListener("visibilitychange",()=>{document.hidden?this.disconnect():this.connect()}),window.setInterval(()=>{this.socket&&performance.now()-this.lastReply>13e3&&(this.disconnect(),Kt&&!this.connectedOnce?(this.stopped=!0,this.showStatus("The Mac did not respond. Check Wi-Fi and local network access.")):this.connect())},3e3))}savingLabel(){let e=document.getElementById("family-saving")??document.createElement("div");e.id="family-saving",e.style.cssText="position:fixed;left:50%;top:16%;transform:translateX(-50%);pointer-events:none;z-index:9998;background:#10253b;color:white;border-radius:6px;padding:5px;font:bold 13px system-ui;",this.pending?(e.textContent="Saving\u2026",document.body.append(e)):e.remove()}setPlaying(e){this.playing=e,this.localFamily&&(e?this.connect():(this.disconnect(),Kt&&location.reload()))}showStatus(e){if(document.getElementById("family-status")?.remove(),!e)return;let t=document.createElement("div");t.id="family-status",t.style.cssText="position:fixed;inset:0;z-index:99999;background:#10253bef;color:white;display:grid;align-content:center;justify-items:center;text-align:center;padding:24px;font:bold 20px system-ui;",t.textContent=e;let n=document.createElement("a");if(n.href="/",n.style.cssText="margin-top:24px;padding:14px;background:white;color:#10253b;border-radius:8px;",n.textContent="Choose a player",Kt){if(n.href=location.pathname,n.textContent="Back to title",this.stopped){let s=document.createElement("button");s.className="mc-btn mc-btn-green",s.style.marginTop="18px",s.textContent="Enter code again",s.onclick=Ts,t.append(s)}if(this.stopped&&this.connection){let s=document.createElement("a");s.href="http://"+this.connection.host+"/",s.style.cssText="margin-top:20px;color:#ffdf6c;",s.textContent="Open the Mac on home Wi-Fi instead",s.referrerPolicy="no-referrer",t.append(s)}}t.append(n),document.body.append(t)}removePeer(e){let t=this.remotes.get(e);t&&(this.group.remove(t.root),this.remotes.delete(e),t.root.traverse(n=>{if(n instanceof D&&n.geometry.dispose(),n instanceof D||n instanceof sn)for(let s of[n.material].flat())"map"in s&&s.map instanceof Nt&&s.map.dispose(),s.dispose()}))}disconnect(){clearTimeout(this.retry),this.flush();let e=this.socket;this.socket=void 0,e?.close(),this.interrupted||(this.interrupted=this.pending>0),this.pending=0,this.savingLabel(),this.ready=!1;for(let t of this.remotes.keys())this.removePeer(t);this.stopped||this.showStatus()}connect(){if(this.socket||!this.playing||this.stopped||document.hidden)return;clearTimeout(this.retry),this.showStatus("Connecting to the family Mac\u2026 Keep it awake on the same Wi-Fi."),this.lastReply=performance.now();let e=this.connection;if(Kt&&!e){this.stopped=!0,this.showStatus("Enter a family code to connect.");return}let t;try{t=new WebSocket("ws://"+(e?.host??location.host)+(e?"/pages-v1/":"/family-v1/")+this.myIdentity)}catch{this.stopped=!0,this.showStatus("This browser cannot connect directly to the Mac. Check local network permissions with a parent.");return}e&&(t.onopen=()=>{t===this.socket&&t.send(JSON.stringify({pin:e.pin}))}),this.socket=t,t.onmessage=n=>{if(t!==this.socket)return;this.lastReply=performance.now();let s=JSON.parse(n.data);if(s.type==="snapshot"){this.terrain.clear();for(let[r,o]of Object.entries(s.worlds))this.terrain.set(r,new Map(o));if(this.onSnapshot?.(),this.ready=!0,this.connectedOnce=!0,this.showStatus(),this.interrupted){this.interrupted=!1;let r=document.createElement("div");r.style.cssText="position:fixed;left:10%;top:20%;width:80%;padding:14px;z-index:9999;pointer-events:none;background:#10253b;color:white;text-align:center;font:bold 16px system-ui;",r.textContent="Back online. Check your last blocks. They may not have saved.",document.body.append(r),window.setTimeout(()=>r.remove(),5e3)}}else if(s.type==="saved")this.pending=Math.max(0,this.pending-1),this.savingLabel();else if(s.type==="cells"){let r=this.terrain.get(s.worldId)??new Map;for(let[o,a]of s.cells)r.set(o,a);this.terrain.set(s.worldId,r),this.onCells?.(s.worldId,s.cells)}else s.type==="left"?this.removePeer(s.uid):s.type!=="pulse"&&this.handlePacket(s)},t.onclose=n=>{if(t===this.socket){if(this.disconnect(),Kt&&(n.code===4003||n.code===4008||!this.connectedOnce)){this.stopped=!0,this.showStatus(n.code===4003?"Check the Family Play code on the Mac.":n.code===4008?"Too many tries. Wait a minute before entering the code again.":"Cannot reach the Mac. Check the code, Wi-Fi and local network permission. Some browsers block this connection.");return}if(n.code===4009||n.code===4010){this.stopped=!0,this.showStatus(n.code===4009?"This player is on another screen.":"The Mac could not save. Check the Mac before playing again.");return}this.showStatus("Play paused. Reconnecting to the family Mac\u2026"),this.retry=window.setTimeout(()=>this.connect(),1500)}}}get paused(){return this.localFamily&&this.playing&&!this.ready}getDiagnostics(){return{anyConnected:this.ready,localFamily:this.localFamily}}savedCells(e){return Array.from(this.terrain.get(e)?.entries()??[])}recordCell(e,t,n){if(!this.ready)return;this.changes.size||queueMicrotask(()=>this.flush());let s=this.changes.get(e)??new Map;s.set(t,n),this.changes.set(e,s)}flush(){for(let[e,t]of this.changes){let n=Array.from(t);for(let s=0;s<n.length;s+=2048)this.pending++,this.savingLabel(),this.send({type:"cells",worldId:e,cells:n.slice(s,s+2048)})}this.changes.clear()}send(e){this.ready&&this.socket?.readyState===WebSocket.OPEN&&this.socket.send(JSON.stringify(e))}broadcast(e){e.seq=++this.outSeq,this.send(e)}sendTntExplosion(e,t,n,s,r=2.6){this.broadcast({type:"tnt",uid:this.uid,worldId:e,x:t,y:n,z:s,radius:r})}sendBallSync(e,t,n){this.broadcast({type:"ball",uid:this.uid,worldId:e,x:t.x,y:t.y,z:t.z,vx:n.x,vy:n.y,vz:n.z})}sendPowerEffect(e,t,n,s){this.broadcast({type:"power",uid:this.uid,worldId:e,power:t,ox:n.x,oy:n.y,oz:n.z,tx:s.x,ty:s.y,tz:s.z})}sendWave(e,t){this.broadcast({type:"wave",uid:this.uid,identity:this.myIdentity,worldId:e,x:t.x,y:t.y,z:t.z})}handlePacket(e){if(!(!e||e.uid===this.uid)){if(e.type==="state"){let t=this.remotes.get(e.uid);if(t||(t=this.createRemoteSiblingAvatar(e.uid,e.identity),this.remotes.set(e.uid,t),this.group.add(t.root)),e.seq&&e.seq<t.lastStateSeq)return;e.seq&&(t.lastStateSeq=e.seq),t.worldId=e.worldId,t.targetPos.set(e.x,e.y,e.z),t.root.position.lengthSq()<.01&&t.root.position.copy(t.targetPos),t.targetYaw=e.yaw,t.moving=e.moving,t.ridingUnicorn=e.ridingUnicorn,t.ridingLion=!!e.ridingLion,t.hasLionCompanion=!!e.hasLionCompanion,t.hasBunnyCompanion=!!e.hasBunnyCompanion,t.scale=e.scale||(e.identity==="daddy"?1.12:1),t.lastSeen=performance.now();return}if(e.seq){let t=`${e.uid}:${e.type}:${e.seq}`;if(this.seenEventKeys.has(t))return;if(this.seenEventKeys.add(t),this.seenEventQueue.push(t),this.seenEventQueue.length>220){let n=this.seenEventQueue.shift();n&&this.seenEventKeys.delete(n)}}e.type==="tnt"?this.onRemoteTnt?.(e.worldId,e.x,e.y,e.z,e.radius):e.type==="ball"?this.onRemoteBall?.(e.worldId,new P(e.x,e.y,e.z),new P(e.vx,e.vy,e.vz)):e.type==="power"?this.onRemotePower?.(e.worldId,e.power,new P(e.ox,e.oy,e.oz),new P(e.tx,e.ty,e.tz)):e.type==="wave"&&this.onRemoteWave?.(e.worldId,e.identity,new P(e.x,e.y,e.z))}}getAllOnlineFamily(){let e=new Map;for(let t of this.remotes.values()){let n=t.identity!==this.myIdentity?t.identity:t.uid,s=e.get(n);(!s||t.lastSeen>s.lastSeen)&&e.set(n,t)}return Array.from(e.values()).map(t=>{let n=vl(t.identity);return{uid:t.uid,identity:t.identity,displayName:n.name,emoji:n.emoji,worldId:t.worldId,worldLabel:_l(t.worldId),pos:t.targetPos.clone(),yaw:t.targetYaw}})}getPrimarySibling(){let e=this.getAllOnlineFamily();return e.length===0?null:e.find(t=>t.identity!==this.myIdentity)??e[0]}getMemberByIdentity(e){return this.getAllOnlineFamily().find(t=>t.identity===e)??null}update(e,t,n,s,r,o,a,l=1,c=!1,h=!1,u=!1){let p=Math.min(e,.05);this.stateSendAccum+=p,this.stateSendAccum>=.09&&(this.stateSendAccum=0,this.broadcast({type:"state",uid:this.uid,identity:this.myIdentity,worldId:t,x:Number(n.x.toFixed(2)),y:Number(n.y.toFixed(2)),z:Number(n.z.toFixed(2)),yaw:Number(s.toFixed(3)),pitch:Number(r.toFixed(3)),moving:o,ridingUnicorn:a,ridingLion:c,hasLionCompanion:h,hasBunnyCompanion:u,scale:l}));let d=performance.now(),x=new Map;for(let m of this.remotes.values()){if(m.identity===this.myIdentity)continue;let y=x.get(m.identity);(!y||m.lastSeen>y.lastSeen)&&x.set(m.identity,m)}for(let[m,y]of Array.from(this.remotes.entries())){if(d-y.lastSeen>7e3){this.removePeer(m);continue}let v=(y.identity===this.myIdentity||x.get(y.identity)===y)&&y.worldId===t;if(y.root.visible=v,!v)continue;y.root.position.distanceTo(y.targetPos)>30?y.root.position.copy(y.targetPos):y.root.position.lerp(y.targetPos,Math.min(1,p*14)),y.root.rotation.y=y.targetYaw,y.root.scale.setScalar(y.scale);let O=y.root.position.distanceTo(n),w=Math.min(5.4,Math.max(1.25,1.1+O*.15));y.tagSprite.scale.set(w,w*.25,1);let A=y.beaconBeam.material;if(A.opacity=O<5.5?.1:Math.min(.46,.15+(O-5.5)*.015),y.unicornMount.visible=y.ridingUnicorn,y.lionMount.visible=!y.ridingUnicorn&&y.ridingLion,y.companionLion.visible=!y.ridingLion&&y.hasLionCompanion&&O>3,y.companionBunny.visible=y.hasBunnyCompanion,y.companionBunny.position.y=y.hasBunnyCompanion?Math.abs(Math.sin(d*.009))*.32:0,y.bodyGroup.position.y=y.ridingUnicorn?.58:y.ridingLion?.62:0,y.ridingUnicorn){let C=Math.sin(d*.012)*.45;y.leftWing.rotation.z=C,y.rightWing.rotation.z=-C}if(y.moving&&!y.ridingUnicorn&&!y.ridingLion){y.walkPhase+=p*10;let C=Math.sin(y.walkPhase)*.7;y.leftLeg.rotation.x=C,y.rightLeg.rotation.x=-C,y.leftArm.rotation.x=-C*.8,y.rightArm.rotation.x=C*.8}else y.leftLeg.rotation.x*=.8,y.rightLeg.rotation.x*=.8,y.leftArm.rotation.x*=.8,y.rightArm.rotation.x*=.8}let g=this.getAllOnlineFamily(),f=g.length===0?`offline:${this.getDiagnostics().anyConnected?"ready":"wait"}`:g.map(m=>`${m.identity}:${m.worldId}`).sort().join("|");f!==this.lastPresenceKey&&(this.lastPresenceKey=f,this.onPresenceChanged?.(g))}createRemoteSiblingAvatar(e,t){let n=new he,s=new he,r=new he,o=t==="rosie",a=t==="daddy",l=new ae({color:16107168}),c=new ae({color:o?13208139:a?3876372:6044704}),h=new ae({color:o?16744121:a?1256540:16185596}),u=new ae({color:o?8378623:a?2242639:1917578}),p=new ae({color:16766720}),d=new D(new U(.46,.46,.46),l);d.position.set(0,1.48,0);let x=new D(new U(.48,.16,.48),c);x.position.set(0,1.66,0);let g=new Be({color:1917578}),f=new D(new U(.07,.07,.03),g);f.position.set(-.1,1.5,-.23);let m=f.clone();if(m.position.x=.1,s.add(d,x,f,m),o){let Le=new D(new U(.48,.52,.14),c);Le.position.set(0,1.4,.2);let He=new D(new U(.36,.12,.36),p);He.position.set(0,1.76,0);let B=new D(new U(.56,.38,.38),h);B.position.set(0,.56,0),s.add(Le,He,B)}else if(a){let Le=new D(new U(.47,.17,.47),c);Le.position.set(0,1.33,-.01);let He=new D(new U(.38,.11,.38),p);He.position.set(0,1.78,0);let B=new D(new U(.47,.1,.25),p);B.position.set(0,1.1,0),s.add(Le,He,B)}let y=new D(new U(.46,.6,.24),h);y.position.set(0,.96,0),s.add(y);let _=(Le,He)=>{let B=new he,_t=new D(new U(.2,.28,.2),Le);_t.position.y=-.14;let Ue=new D(new U(.19,.28,.19),He);return Ue.position.y=-.42,B.add(_t,Ue),B},v=_(o?u:h,l);v.position.set(-.33,1.24,0);let O=_(o?u:h,l);O.position.set(.33,1.24,0);let w=_(u,p);w.position.set(-.12,.62,0);let A=_(u,p);A.position.set(.12,.62,0),s.add(v,O,w,A);let C=o?16737996:a?5172697:16764160,S=new D(new U(.32,24,.32),new Be({color:C,transparent:!0,opacity:.32,depthWrite:!1}));S.position.set(0,14.5,0),n.add(S);let b=document.createElement("canvas");b.width=420,b.height=104;let I=b.getContext("2d");I.fillStyle=o?"rgba(196, 36, 130, 0.95)":a?"rgba(15, 92, 110, 0.95)":"rgba(29, 66, 138, 0.95)",I.strokeStyle="#FFD700",I.lineWidth=9,I.beginPath(),I.roundRect(8,8,404,88,22),I.fill(),I.stroke(),I.fillStyle="#FFFFFF",I.font='900 34px "Trebuchet MS", Arial, sans-serif',I.textAlign="center",I.textBaseline="middle";let V=o?"\u{1F451} PRINCESS ROSIE":a?"\u{1F9D4}\u200D\u2642\uFE0F DADDY #1":"\u26BD HARVEY #9";I.fillText(V,210,52);let F=new Tt(b);F.colorSpace=tt;let z=new nn({map:F,transparent:!0,depthTest:!1,depthWrite:!1}),J=new sn(z);J.renderOrder=12,J.scale.set(2.6,.65,1),J.position.set(0,2.38,0),s.add(J);let K=new ae({color:16777215}),se=new D(new U(.6,.54,1.18),K);se.position.set(0,.7,0);let Y=new D(new U(.36,.32,.46),K);Y.position.set(0,1.28,-.68);let le=new D(new U(.08,.34,.08),p);le.position.set(0,1.54,-.78);let de=new he,ve=new D(new U(.62,.09,.4),K);ve.position.x=-.31,de.add(ve),de.position.set(-.28,.94,0);let De=new he,Je=new D(new U(.62,.09,.4),K);Je.position.x=.31,De.add(Je),De.position.set(.28,.94,0),r.add(se,Y,le,de,De),r.visible=!1;let $=()=>{let Le=new he,He=new ae({color:14916644}),B=new ae({color:8206856}),_t=new ae({color:16244904}),Ue=new D(new U(.76,.66,1.44),He);Ue.position.set(0,.76,.05);let qe=new D(new U(1.04,1.02,.72),B);qe.position.set(0,1.12,-.64);let Ce=new D(new U(.6,.54,.6),He);Ce.position.set(0,1.14,-.96);let rt=new D(new U(.4,.22,.3),_t);rt.position.set(0,1.04,-1.32);for(let[Ie,R]of[[-.24,-.45],[.24,-.45],[-.24,.52],[.24,.52]]){let M=new D(new U(.22,.56,.22),He);M.position.set(Ie,.28,R),Le.add(M)}return Le.add(Ue,qe,Ce,rt),Le},ie=$();ie.visible=!1;let xe=$();xe.position.set(-1.55,0,1.65),xe.visible=!1;let ne=new he,Te=new ae({color:16754377}),Pe=new D(new U(.46,.4,.66),K);Pe.position.set(0,.34,0);let we=new D(new U(.42,.36,.4),K);we.position.set(0,.62,-.32);for(let Le of[-.12,.12]){let He=new D(new U(.12,.4,.08),K);He.position.set(Le,1,-.3);let B=new D(new U(.06,.3,.04),Te);B.position.set(Le,1,-.34),ne.add(He,B)}let st=new D(new U(.16,.09,.12),p);return st.position.set(0,.86,-.32),ne.add(Pe,we,st),ne.position.set(1.4,0,1.25),ne.visible=!1,n.add(r,ie,xe,ne,s),{uid:e,identity:t,worldId:"harvey",targetPos:new P,targetYaw:0,moving:!1,ridingUnicorn:!1,ridingLion:!1,hasLionCompanion:!1,hasBunnyCompanion:!1,scale:a?1.12:1,lastSeen:performance.now(),lastStateSeq:0,root:n,unicornMount:r,lionMount:ie,companionLion:xe,companionBunny:ne,beaconBeam:S,tagSprite:J,bodyGroup:s,leftLeg:w,rightLeg:A,leftArm:v,rightArm:O,leftWing:de,rightWing:De,walkPhase:0}}};function Th(i,e,t,n,s){i.innerHTML="";let r=e.getDiagnostics(),o=e.getAllOnlineFamily(),a=document.createElement("div"),l=r.anyConnected?"#165b33":r.localFamily?"#2c3e59":"#8a2520";if(a.style.cssText=`background:${l};color:#fff;border:2px solid #ffd700;padding:10px 14px;border-radius:8px;font-weight:900;font-size:14px;`,r.anyConnected)a.textContent=`\u{1F7E2} FAMILY CO-OP CONNECTED! (${o.length+1} Family Device${o.length===0?"":"s"} Active)`;else if(r.localFamily)a.textContent="\u23F3 Connecting to Family Co-Op over Wi-Fi...";else if(a.textContent=Ms?"You are playing solo. Save and join the family?":"Solo game. Open the family link shown on the Mac to play together.",Ms){let g=document.createElement("button");g.className="mc-btn mc-btn-green",g.textContent="Play together",g.onclick=Ts,a.append(g)}i.appendChild(a);let c=document.createElement("div");c.className="cards-grid",c.style.marginTop="10px";let h=["daddy","harvey","rosie"];for(let g of h){let f=vl(g),m=document.createElement("div");if(m.className="lego-card",g===e.myIdentity){m.innerHTML=`
        <div class="lego-card-title">${f.emoji} ${f.name} (YOU!)</div>
        <div class="lego-card-desc">\u{1F7E2} Playing in <strong>${_l(t)}</strong></div>
      `,c.appendChild(m);continue}let y=o.find(_=>_.identity===g);if(y){m.innerHTML=`
        <div class="lego-card-title">${f.emoji} ${f.name} &bull; <span style="color:#1b8a3d;">\u{1F7E2} ONLINE!</span></div>
        <div class="lego-card-desc">Currently in <strong>${y.worldLabel}</strong></div>
      `;let _=document.createElement("button");_.className="mc-btn mc-btn-green",_.textContent=`\u{1F300} WARP RIGHT TO ${f.name.toUpperCase()}! \u{1F44B}`,_.addEventListener("click",()=>{let v=e.getMemberByIdentity(g);v&&s.onJoinMember(v)}),m.appendChild(_)}else m.innerHTML=`
        <div class="lego-card-title">${f.emoji} ${f.name}</div>
        <div class="lego-card-desc">\u26AA Offline (tap Play on the family link)</div>
      `;c.appendChild(m)}i.appendChild(c);let u=t==="christmas"||o.some(g=>g.worldId==="christmas"),p=n||u,d=document.createElement("div");d.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;";let x=(g,f,m)=>{let y=document.createElement("button");y.className=`mc-btn ${m}`,y.style.flex="1",y.textContent=f,y.addEventListener("click",()=>s.onTravelWorld(g)),d.appendChild(y)};if(x("harvey","\u26BD Harvey's World","mc-btn-leeds"),x("rosie","\u{1F451} Rosie's Castle","mc-btn-portal"),x("daddy","\u{1F451} Daddy's World","mc-btn-leeds"),p)x("christmas","\u{1F384} Secret Christmas World!","mc-btn-green");else{let g=document.createElement("div");g.style.cssText="flex:1 1 100%;background:#1e293b;color:#ffd700;padding:8px 12px;border-radius:6px;font-weight:900;font-size:13px;text-align:center;",g.textContent="\u{1F384} SECRET MYSTERY: Dig deep down into the Underground Caves to discover a hidden Christmas Portal!",d.appendChild(g)}i.appendChild(d)}var Rh=["Made for Harvey!","Visit Rosie via the Portal!","LEGO Brick Blaster!","Thor Lightning Smash!","Marching On Together!","HARVEY #9!"],bl=class{constructor(){L(this,"renderer");L(this,"scene",new Es);L(this,"camera");L(this,"fpScene",new Es);L(this,"fpCamera",new Lt(65,1,.05,10));L(this,"world");L(this,"player");L(this,"football",new Xr);L(this,"mobs",new Yr);L(this,"lavaMode",new jr);L(this,"legoBuilder",new Qr);L(this,"powers",new eo);L(this,"npcs",new Kr);L(this,"multiplayer",new io("harvey"));L(this,"sound",new Br);L(this,"stats",_h());L(this,"hotbar",[...lh]);L(this,"selectedSlot",0);L(this,"activePower","blaster");L(this,"activeSlotId","harvey");L(this,"isPlaying",!1);L(this,"worldGeneration",0);L(this,"pickaxeQuestBarActive",!1);L(this,"currentHit",null);L(this,"fps",60);L(this,"iconUrls");L(this,"highlightBox");L(this,"skyDay",new Ve(7322367));L(this,"skyRosie",new Ve(8966911));L(this,"skySunset",new Ve(1780050));L(this,"ambientLight");L(this,"dirLight");L(this,"input",{moveX:0,moveZ:0,jump:!1,descend:!1});L(this,"keyState",new Set);L(this,"activeDpadDirs",new Map);L(this,"bannerTimeout",null);L(this,"autoSaveAccum",0);L(this,"fluidAccum",0);L(this,"panoramaAngle",0);L(this,"frameCounter",0);L(this,"fpsTimer",0);let e=document.getElementById("voxel-canvas");this.renderer=new Mr({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.autoClear=!1,this.renderer.outputColorSpace=tt,this.camera=new Lt(72,window.innerWidth/window.innerHeight,.1,190),this.fpCamera.aspect=window.innerWidth/window.innerHeight,this.fpCamera.updateProjectionMatrix(),this.scene.background=this.skyDay.clone(),this.scene.fog=new Wn(9160959,58,128),this.ambientLight=new _s(16777215,.88),this.dirLight=new ys(16774622,.85),this.dirLight.position.set(45,80,35),this.scene.add(this.ambientLight,this.dirLight),this.fpScene.add(new _s(16777215,.9));let t=new ys(16774880,.75);t.position.set(2,4,3),this.fpScene.add(t);let n=ch();this.iconUrls=n.iconDataUrls,this.world=new Fr(n.texture),this.player=new Jr(n.texture),this.fpScene.add(this.player.fpGroup),this.scene.add(this.world.group,this.player.avatarGroup,this.football.group,this.mobs.group,this.lavaMode.group,this.legoBuilder.group,this.powers.group,this.npcs.group,this.npcs.companionGroup,this.multiplayer.group);let s=new Ki(new U(1.015,1.015,1.015));this.highlightBox=new Yi(s,new li({color:1118481})),this.highlightBox.visible=!1,this.scene.add(this.highlightBox),this.applySavedAudioAndTheme(),this.loadSlot("harvey"),this.wireCallbacks(),this.setupUI(),this.setupControls(),this.multiplayer.localFamily&&(document.getElementById("btn-reset-world")?.remove(),this.world.simulateFluids=!1,this.world.onRecordedCell=(r,o)=>this.multiplayer.recordCell(this.activeSlotId,r,o),this.multiplayer.onSnapshot=()=>{this.beginWorldChange(),pl(this.world,this.activeSlotId),this.world.applyDeltas(this.multiplayer.savedCells(this.activeSlotId)),this.world.rebuildDirtyChunks(64);let r=this.player.position;this.player.collides(this.world,r.x,r.y,r.z)&&(r.y=this.world.getHighestSolidY(r.x,r.z)+.15,this.player.velocity.set(0,0,0))},this.multiplayer.onCells=(r,o)=>{if(r===this.activeSlotId)for(let[a,l]of o)this.world.setBlock(a%128,Math.floor(a/16384)-20,Math.floor(a/128)%128,l,!1),this.world.userDeltas.set(a,l)}),window.addEventListener("pagehide",()=>{this.isPlaying&&this.saveCurrentWorld()}),window.addEventListener("resize",()=>this.onResize())}applySavedAudioAndTheme(){this.sound.soundEnabled=this.stats.soundEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,this.football.setGoldenMode(this.stats.goldenBallEnabled),this.player.armourEquipped=!!this.stats.armourEquipped,this.player.pickaxeEquipped=!!(this.stats.pickaxeFound&&this.stats.pickaxeEquipped),this.npcs.petDinoActive=(this.stats.unlockedRewards||[]).includes("pet_dino"),this.npcs.pickaxeQuestStage=this.stats.pickaxeQuestStage||0,this.npcs.pickaxeFound=!!this.stats.pickaxeFound,this.pickaxeQuestBarActive=(this.stats.pickaxeQuestStage||0)>0&&!this.stats.pickaxeFound,this.applySkyTheme()}getForge(){return this.stats.forge?typeof this.stats.forge.ironBar!="number"&&Object.assign(this.stats.forge,xl(this.stats.forge)):this.stats.forge=xl(),this.stats.forge}applySkyTheme(){this.activeSlotId==="christmas"?(this.scene.background=new Ve(2308974),this.scene.fog=new Wn(3824540,55,130),this.ambientLight.intensity=.92):this.stats.sunsetMode?(this.scene.background=this.skySunset.clone(),this.scene.fog=new Wn(1780050,52,122),this.ambientLight.intensity=.7):this.activeSlotId==="rosie"?(this.scene.background=this.skyRosie.clone(),this.scene.fog=new Wn(10936831,58,128),this.ambientLight.intensity=.94):(this.scene.background=this.skyDay.clone(),this.scene.fog=new Wn(9160959,58,128),this.ambientLight.intensity=.92)}beginWorldChange(){this.worldGeneration++,this.powers.clearProjectiles(),this.currentHit=null,this.highlightBox.visible=!1}loadSlot(e,t){this.beginWorldChange(),this.player.velocity.set(0,0,0),this.activeSlotId=e,this.lavaMode.stopRound(),this.powers.stopSlimeWave(),document.getElementById("lava-hud")?.classList.add("hidden"),document.getElementById("slime-hud")?.classList.add("hidden"),this.legoBuilder.cancel(),pl(this.world,e);let n=bh(e,e);this.world.applyDeltas(this.multiplayer.localFamily?this.multiplayer.savedCells(e):n.deltas),!this.multiplayer.localFamily&&e==="harvey"&&(this.stats.pickaxeQuestStage||0)>=4&&ml(this.world,!1),this.world.rebuildDirtyChunks(64),this.powers.syncPortalSignForWorld(e),this.applySkyTheme(),this.renderWarpBar(),this.syncPickaxeQuestBar(),this.syncPickaxeActionButton();let s=document.getElementById("btn-portal-switch");if(s&&(s.textContent=e==="rosie"||e==="christmas"?"\u{1F300} Harvey's World":"\u{1F300} Rosie's Castle"),this.mobs.keeperEnabled=e==="harvey"||e==="daddy"||e==="stadium",this.npcs.setWorldVisibility(e==="harvey"),t){let o=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,o,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0)}else if(n.player)this.player.position.set(n.player.x,n.player.y,n.player.z),this.player.yaw=n.player.yaw,this.player.pitch=n.player.pitch;else{let r=e==="christmas"?Wr:e==="rosie"?qr:Vr;this.warpTo(r[0].id,!1)}e==="rosie"||e==="christmas"?this.football.summonInFrontOfPlayer(this.player.position,this.player.yaw,this.world):this.football.resetToCentreSpot(),this.syncCoopPillLabel()}computeFaceToFaceSpot(e){let n=["harvey","rosie","daddy"].filter(o=>o!==e.identity)[0]===this.multiplayer.myIdentity?-1:1,s=e.yaw+n*.29,r=[[-Math.sin(s)*4.1,-Math.cos(s)*4.1],[-Math.sin(e.yaw)*2.6,-Math.cos(e.yaw)*2.6],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]];for(let[o,a]of r){let l=Math.max(3,Math.min(124,e.pos.x+o)),c=Math.max(3,Math.min(124,e.pos.z+a));if(!this.player.collides(this.world,l,e.pos.y+.15,c))return{x:l,y:e.pos.y,z:c,yaw:Math.atan2(l-e.pos.x,c-e.pos.z)}}return{x:e.pos.x+2,y:e.pos.y,z:e.pos.z+2,yaw:Math.atan2(2,2)}}syncCoopPillLabel(e=!1){let t=document.getElementById("btn-coop-pill"),n=document.getElementById("coop-label");if(!t||!n)return;let s=this.multiplayer.getAllOnlineFamily();if(s.length===0){t.classList.remove("online"),n.textContent=this.multiplayer.getDiagnostics().anyConnected?"Family Co-Op":this.multiplayer.localFamily?"Connecting\u2026":"Solo play";return}if(t.classList.add("online"),s.length>=2)n.textContent=`Family (${s.length+1} Online!) \u{1F44B}`;else{let r=s[0];n.textContent=r.worldId===this.activeSlotId?`With ${r.displayName}! \u{1F44B}`:`Join ${r.displayName}! \u{1F300}`}if(e&&this.isPlaying){let r=s.map(o=>o.displayName.toUpperCase()).join(" & ");this.sound.playFanfare(),this.showBanner(`\u{1F46B} ${r} ONLINE! TAP FAMILY CO-OP TOP-LEFT!`,2800)}}warpFaceToFaceWithMember(e){e.worldId!==this.activeSlotId&&(e.worldId==="christmas"&&(this.stats.discoveredXmas=!0),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot(e.worldId));let t=this.computeFaceToFaceSpot(e),s=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,s,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0),this.syncCoopPillLabel(),this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.mobs.spawnGoalFireworks(this.player.position),this.showBanner(`\u{1F46B} RIGHT IN FRONT OF ${e.displayName.toUpperCase()}! \u{1F44B}`,2400)}openFamilyCoopModal(){let e=document.getElementById("coop-modal-body");e&&(Th(e,this.multiplayer,this.activeSlotId,!!this.stats.discoveredXmas,{onJoinMember:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.warpFaceToFaceWithMember(t)},onTravelWorld:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.travelThroughPortal(t)}}),document.getElementById("modal-coop")?.classList.remove("hidden"))}travelThroughPortal(e){if(e==="daddy"){let s=this.multiplayer.getAllOnlineFamily().find(r=>r.worldId==="daddy");s?this.warpFaceToFaceWithMember(s):(this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot("daddy"),this.showBanner("\u{1F451} WELCOME TO DADDY'S WORLD!",2200));return}this.activeSlotId==="daddy"?this.player.position.set(68.5,10.5,58.5):this.activeSlotId==="christmas"?this.player.position.set(64.5,9.2,61.5):this.player.position.y<0?this.player.position.set(80.5,-14.8,81.8):this.activeSlotId==="rosie"?this.player.position.set(fi.arrivalX,fi.arrivalY,fi.arrivalZ):this.player.position.set(ui.arrivalX,ui.arrivalY,ui.arrivalZ),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),e==="christmas"&&(this.stats.discoveredXmas=!0,Rt(this.stats));let t=this.multiplayer.getAllOnlineFamily().find(s=>s.worldId===e),n=e==="christmas"?ns:e==="rosie"?ui:fi;if(this.loadSlot(e,{x:n.arrivalX,y:n.arrivalY,z:n.arrivalZ,yaw:n.arrivalYaw}),t){let s=this.computeFaceToFaceSpot(t),r=!this.player.collides(this.world,s.x,s.y+.12,s.z);this.player.position.set(s.x,r?s.y+.12:this.world.getHighestSolidY(s.x,s.z)+.15,s.z),this.player.yaw=s.yaw,this.player.pitch=-.04,this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(`Whoosh! Look right ahead, there is ${t.displayName}!`),this.showBanner(`\u{1F46B} TELEPORTED RIGHT IN FRONT OF ${t.displayName.toUpperCase()}! \u{1F44B}`,2800);return}this.mobs.spawnGoalFireworks(this.player.position),e==="christmas"?(this.sound.playGoalCelebration(),this.sound.speak("Ho ho ho! Amazing discovery! Welcome to the Secret North Pole Christmas World!"),this.showBanner("\u{1F384}\u2728 SECRET NORTH POLE CHRISTMAS WORLD DISCOVERED! \u{1F381}",3600)):e==="rosie"?(this.sound.speak("Whoosh! Welcome to Princess Rosie's Castle, Harvey!"),this.showBanner("\u{1F451} WELCOME TO ROSIE'S KINGDOM!",2600)):(this.sound.speak("Whoosh! Back to Harvey's Elland Road World!"),this.showBanner("\u26BD WELCOME TO HARVEY'S WORLD!",2600))}renderWarpBar(){let e=document.getElementById("warp-bar");if(!e)return;e.innerHTML="";let t=this.activeSlotId==="christmas"?Wr:this.activeSlotId==="rosie"?qr:Vr;for(let n of t){let s=document.createElement("button");s.className="mc-chip",s.textContent=`${n.emoji} ${n.label}`,s.addEventListener("click",()=>this.warpTo(n.id,!0)),e.appendChild(s)}if(this.stats.discoveredXmas&&this.activeSlotId!=="christmas"){let n=document.createElement("button");n.className="mc-chip",n.textContent="\u{1F384} Xmas",n.addEventListener("click",()=>this.travelThroughPortal("christmas")),e.appendChild(n)}}saveCurrentWorld(){Sh(this.activeSlotId,{preset:this.activeSlotId,deltas:this.multiplayer.localFamily?[]:this.world.serializeDeltas(),player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch}}),Rt(this.stats)}warpTo(e,t=!0){let n=this.activeSlotId==="christmas"?Wr:this.activeSlotId==="rosie"?qr:Vr,s=n.find(o=>o.id===e)??n[0],r=Math.max(s.y,this.world.getHighestSolidY(s.x,s.z)+.15);this.player.position.set(s.x,r,s.z),this.player.velocity.set(0,0,0),this.player.yaw=s.yaw,this.player.pitch=s.pitch,e==="stadium"&&this.football.resetToCentreSpot(),t&&this.showBanner(`${s.emoji} ${s.label.toUpperCase()}!`,1600)}wireCallbacks(){this.player.onFootstep=e=>{let t=it[e]??it[1];this.sound.playBlockSound(t.sound,"step")},this.player.onSlimeBounce=()=>{this.sound.playBoing(.28),this.stats.slimeBounces++,this.checkTrophies()},this.football.onBallKick=e=>{this.sound.playKick(e),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)},this.football.onGoalScored=(e,t)=>{this.stats.goalsScored++,this.updateTopCounters(),this.mobs.spawnGoalFireworks(t),this.sound.playGoalCelebration(),this.sound.speak("Goal for Harvey! Marching on together!"),this.showBanner(`\u26BD GOALLLLL! HARVEY #9! (${this.stats.goalsScored})`,3e3),this.checkTrophies(),this.saveCurrentWorld();let n=this.worldGeneration;window.setTimeout(()=>{n===this.worldGeneration&&this.football.resetToCentreSpot()},1900)},this.npcs.onSpawnParticles=(e,t,n,s)=>{this.mobs.spawnParticles(e,t,n,s)},this.npcs.onVillainTaunt=e=>{this.showBanner(e,2200)},this.npcs.onVillainBumpedPlayer=(e,t,n)=>{e?(this.sound.playShieldClang(),this.mobs.spawnParticles(n,[5172697,16766720,16777215],22,6.5),this.showBanner(`\u{1F6E1}\uFE0F DIAMOND SHIELD BLOCKED ${t.toUpperCase()}!`,1800)):(this.sound.playBoing(.28),this.showBanner(`\u{1F608} ${t.toUpperCase()} BUMPED YOU! BLAST HIM!`,1800))},this.npcs.onVillainDefeated=(e,t)=>{this.stats.questStars=(this.stats.questStars||0)+1,Rt(this.stats),this.sound.playFanfare(),this.mobs.spawnGoalFireworks(t),this.showBanner(`\u2B50 BLASTED ${e.toUpperCase()}! +1 GOLD STAR!`,2200)},this.npcs.onPickaxeDiscoveredInShrine=e=>{this.claimDiamondPickaxeFromShrine(e)},this.powers.onSpawnParticles=(e,t,n,s)=>{this.mobs.spawnParticles(e,t,n,s)},this.powers.onEnterPortal=e=>{this.travelThroughPortal(e)},this.powers.onHitTntBlock=(e,t,n)=>{this.triggerTntFuse(e,t,n,250)},this.powers.onSlimeBoingPlayer=()=>{this.sound.playBoing(.2)},this.powers.onSlimePopped=(e,t,n,s)=>{s?this.sound.playBlockSound("crystal","break"):this.sound.playBoing(.32);let r=document.getElementById("slime-hud-text");r&&(r.textContent=`\u{1F47E} BLAST THE SLIMES: ${e} LEFT!`)},this.powers.onSlimeWaveCleared=e=>{this.sound.playFanfare(),this.sound.speak("Awesome shooting Harvey! You blasted all the cheeky slimes!"),this.mobs.spawnGoalFireworks(e),document.getElementById("slime-hud")?.classList.add("hidden"),this.showBanner("\u{1F3C6} SLIME BUSTER CHAMPION!",3e3)},this.multiplayer.onRemoteTnt=(e,t,n,s,r)=>{e===this.activeSlotId&&(this.sound.playThunderSmash(),this.mobs.spawnGoalFireworks(new P(t+.5,n+.5,s+.5)))},this.multiplayer.onRemoteBall=(e,t,n)=>{e===this.activeSlotId&&(this.football.position.copy(t),this.football.velocity.copy(n))},this.multiplayer.onRemotePower=(e,t,n,s)=>{e===this.activeSlotId&&this.powers.spawnRemoteEffect(t,n,s)},this.multiplayer.onRemoteWave=(e,t,n)=>{if(e!==this.activeSlotId)return;this.sound.playFanfare(),this.mobs.spawnGoalFireworks(n);let s=t==="rosie"?"PRINCESS ROSIE":t==="daddy"?"DADDY #1":"HARVEY #9";this.showBanner(`\u{1F44B} ${s} SAYS HI!`,2200)},this.multiplayer.onPresenceChanged=e=>{this.syncCoopPillLabel(e.length>0),document.getElementById("modal-coop")?.classList.contains("hidden")===!1&&this.openFamilyCoopModal()},this.lavaMode.onCountdownTick=e=>{this.sound.playCountdownBeep(e===1),e===5&&this.sound.speak("Five, four, three, two, one! Harvey, the floor is lava!"),this.showBanner(`\u{1F525} LAVA IN ${e}... CLIMB OR GRAPPLE!`,950)},this.lavaMode.onLavaStart=()=>{this.sound.playCountdownBeep(!0),this.showBanner("\u{1F30B} THE FLOOR IS LAVA! GO HIGH!",2e3),document.getElementById("lava-hud")?.classList.remove("hidden")},this.lavaMode.onHotToesBounce=()=>{this.sound.playBoing(.32),this.mobs.spawnParticles(this.player.position,[16737792,16768256,16777215],22,6.5),this.showBanner("\u{1F525} WHOOSH! HOT TOES BOUNCE!",1400)},this.lavaMode.onVictory=()=>{this.stats.lavaWins++,this.sound.playFanfare(),this.sound.speak("Amazing! Harvey survived the lava!"),this.mobs.spawnGoalFireworks(this.player.position),this.showBanner("\u{1F3C6} HARVEY BEAT THE LAVA!",3e3),document.getElementById("lava-hud")?.classList.add("hidden"),this.checkTrophies(),this.saveCurrentWorld()},this.legoBuilder.onStepPlaced=(e,t,n,s)=>{this.sound.playBlockSound("lego","place"),this.mobs.spawnParticles(s,[5177233,16771584,16777215],10,3.5),this.stats.blocksPlaced++,it[n]?.isLego&&this.stats.legoPlaced++,this.updateLegoGuideBar(e,t),this.checkTrophies()},this.legoBuilder.onBlueprintCompleted=(e,t)=>{this.stats.setsCompleted++,this.sound.playFanfare(),this.sound.speak(`Awesome! Harvey built the ${e.name}!`),this.mobs.spawnGoalFireworks(t),document.getElementById("lego-guide-bar")?.classList.add("hidden"),this.showBanner(`${e.emoji} ${e.name.toUpperCase()} COMPLETE!`,3e3),this.checkTrophies(),this.saveCurrentWorld()}}fireEquippedPower(){if(!this.isPlaying||this.multiplayer.paused)return;this.player.triggerSwing();let e=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight,this.player.position.z),t=new P;if(this.camera.getWorldDirection(t),this.player.activeMount==="trex"||this.player.activeMount==="lion"){this.player.triggerDinoRoarAnim(),this.player.activeMount==="lion"?this.sound.playLionRoar():this.sound.playDinoRoar(),this.npcs.hitVillainsNear(this.player.position,8.5);for(let r=this.powers.slimes.length-1;r>=0;r--)if(this.powers.slimes[r].pos.distanceTo(this.player.position)<7.5){this.powers.usePower("lightning",e,this.powers.slimes[r].pos.clone().sub(e).normalize(),this.player.position,this.player.velocity,this.world);break}}else this.player.activeMount==="car"&&this.sound.playCarHorn();let n=this.powers.usePower(this.activePower,e,t,this.player.position,this.player.velocity,this.world),s=this.currentHit?new P(this.currentHit.x+.5,this.currentHit.y+1,this.currentHit.z+.5):e.clone().addScaledVector(t,7);(this.activePower==="lightning"||this.activePower==="blaster")&&this.npcs.hitVillainsNear(s,this.activePower==="lightning"?6.5:3.6),this.player.speedMultiplier=this.powers.jetpackActive?1.85:1,this.activePower==="lightning"?this.sound.playThunderSmash():this.activePower==="blaster"?this.sound.playLaserBlaster():this.sound.playBoing(.25),this.multiplayer.sendPowerEffect(this.activeSlotId,this.activePower,e,s),this.renderPowerBelt(),this.showBanner(n,1300)}renderPowerBelt(){let e=document.getElementById("power-belt");if(e){e.innerHTML="";for(let t of to){let n=document.createElement("button"),s=t.id==="jetpack"&&this.powers.jetpackActive;n.className=`power-chip${this.activePower===t.id?" active":""}`,(this.activePower===t.id||s)&&(n.style.background=t.color),n.innerHTML=`<span>${t.emoji}</span><span>${t.label}${s?" ON":""}</span>`,n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),this.activePower=t.id,this.syncPowerActionButton(),this.fireEquippedPower()}),e.appendChild(n)}this.syncPowerActionButton()}}syncPowerActionButton(){let e=to.find(s=>s.id===this.activePower)??to[0],t=document.getElementById("power-fire-icon"),n=document.getElementById("power-fire-lbl");t&&(t.textContent=e.emoji),n&&(n.textContent=e.id==="blaster"?"BLAST!":e.id==="lightning"?"THOR!":e.id==="jetpack"?"BOOST!":"ZIP!")}checkTrophies(){let e=vh(this.stats);if(this.updateTopCounters(),e.length>0){let t=e[0];this.sound.playFanfare(),this.football.setGoldenMode(this.stats.goldenBallEnabled),window.setTimeout(()=>{this.showBanner(`\u{1F3C6} TROPHY UNLOCKED: ${t.emoji} ${t.title}`,2800)},900)}}placeBlockAction(){if(!this.isPlaying||this.multiplayer.paused)return!1;if(this.player.triggerSwing(),this.legoBuilder.activeBlueprint){let r=this.legoBuilder.getCurrentTarget();if(r&&this.player.position.distanceTo(new P(r.x+.5,r.y+.5,r.z+.5))<7.5&&(!this.currentHit||this.currentHit.placeX===r.x&&this.currentHit.placeY===r.y&&this.currentHit.placeZ===r.z)){let a=this.legoBuilder.snapNextStep(this.world);return a&&this.equipBlockInHotbar(a),!0}}if(!this.currentHit)return!1;let{placeX:e,placeY:t,placeZ:n}=this.currentHit;if(!this.world.inBounds(e,t,n))return!1;let s=this.hotbar[this.selectedSlot];if(this.player.overlapsBlock(e,t,n))if(t<=Math.floor(this.player.position.y+.35))this.player.position.y=t+1.02,this.player.velocity.y=Math.max(0,this.player.velocity.y);else return!1;if(this.world.setBlock(e,t,n,s,!0)){let r=it[s];this.sound.playBlockSound(r.sound,"place"),this.stats.blocksPlaced++,r.isLego&&this.stats.legoPlaced++,s===20&&(this.showBanner("\u{1F9E8} TNT FUSE LIT! STAND BACK! \u{1F4A5}",1150),this.sound.playCountdownBeep(!0),this.triggerTntFuse(e,t,n,1150));let o=this.legoBuilder.checkManualPlacement(e,t,n);return o&&this.equipBlockInHotbar(o),this.checkTrophies(),!0}return!1}triggerTntFuse(e,t,n,s=1150){let r=this.worldGeneration;window.setTimeout(()=>{if(r!==this.worldGeneration||!this.isPlaying||this.multiplayer.paused||this.world.getBlock(e,t,n)!==20&&s>300)return;let o=this.getForge(),a=0;this.world.detonateTNT(e,t,n,2.6,h=>{this.stats.blocksBroken++;let u=El(o,h,this.stats.blocksBroken);u&&(a++,u.stars>0&&(this.stats.oresMined=(this.stats.oresMined||0)+1,this.stats.questStars=(this.stats.questStars||0)+u.stars))},(h,u,p)=>{this.triggerTntFuse(h,u,p,220)}),this.multiplayer.sendTntExplosion(this.activeSlotId,e,t,n,2.6);let l=new P(e+.5,t+.5,n+.5);if(this.sound.playThunderSmash(),this.mobs.spawnGoalFireworks(l),this.mobs.spawnParticles(l,[16733440,16764928,5592405,16777215],42,9.5),this.npcs.hitVillainsNear(l,5.5),this.player.position.distanceTo(l)<5&&!this.player.isFlying){let h=this.player.position.clone().sub(l).setY(.4).normalize();this.player.velocity.x+=h.x*9,this.player.velocity.z+=h.z*9,this.player.velocity.y=Math.max(this.player.velocity.y,10.5)}this.updateTopCounters(),Rt(this.stats),a>0?this.showBanner(`\u{1F4A5} KABOOM! BLASTED +${a} ORES INTO FORGE!`,2400):this.showBanner("\u{1F4A5} KABOOM! CRATER BLASTED!",1600),this.checkTrophies()},s)}claimDiamondPickaxeFromShrine(e){this.stats.pickaxeFound||(this.stats.pickaxeFound=!0,this.stats.pickaxeEquipped=!0,this.stats.pickaxeQuestStage=Math.max(4,this.stats.pickaxeQuestStage||0),this.stats.questStars=(this.stats.questStars||0)+5,this.stats.unlockedRewards||(this.stats.unlockedRewards=[]),this.stats.unlockedRewards.includes("pickaxe")||this.stats.unlockedRewards.push("pickaxe"),this.npcs.pickaxeFound=!0,this.player.pickaxeEquipped=!0,this.player.triggerSwing(),this.pickaxeQuestBarActive=!1,this.syncPickaxeQuestBar(),this.syncPickaxeActionButton(),this.updateTopCounters(),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(e),this.mobs.spawnParticles(e,[5172697,16766720,16777215],46,9.2),this.sound.speak("Woohoo! Harvey found the Legendary Diamond Pickaxe! Smash through the dark Deep Slate floor right here to enter the Giant Diamond and Dinosaur Caves!"),this.showBanner("\u{1F48E} FOUND LEGENDARY DIAMOND PICKAXE! DIG DEEP! \u26CF\uFE0F",4e3),this.checkTrophies(),this.saveCurrentWorld())}syncPickaxeActionButton(){let e=document.getElementById("btn-break"),t=document.getElementById("break-btn-icon"),n=document.getElementById("break-btn-lbl"),s=!!(this.stats.pickaxeFound&&this.player.pickaxeEquipped);e?.classList.toggle("diamond-pickaxe",s),t&&(t.textContent=s?"\u{1F48E}":"\u26CF\uFE0F"),n&&(n.textContent=s?"MINE":"SMASH")}syncPickaxeQuestBar(){let e=document.getElementById("pickaxe-quest-bar"),t=document.getElementById("pickaxe-quest-label"),n=document.getElementById("btn-pickaxe-guide");if(!e||!t)return;if(!(this.isPlaying&&this.activeSlotId==="harvey"&&!this.stats.pickaxeFound&&(this.pickaxeQuestBarActive||(this.stats.pickaxeQuestStage||0)>0)&&this.lavaMode.phase==="idle"&&!this.legoBuilder.activeBlueprint)){e.classList.add("hidden");return}let r=this.stats.pickaxeQuestStage||0;if(r<4){let o=Yn[r];t.textContent=`\u{1F48E} PICKAXE QUEST ${r+1}/4: Talk to ${o.npcEmoji} ${o.npcName}!`,n&&(n.textContent="\u{1F9ED} GO!")}else t.textContent="\u{1F48E} MINE VAULT OPEN! Walk down into Miner Mack\u2019s Mine to find it!",n&&(n.textContent="\u{1F9ED} MINE!");e.classList.remove("hidden")}guideToCurrentPickaxeQuestStep(){this.activeSlotId!=="harvey"&&this.loadSlot("harvey");let e=this.stats.pickaxeQuestStage||0;if(e<4){let t=Yn[e],n=$r.find(s=>s.id===t.npcId);n&&(this.player.position.set(n.homeX,9.2,n.homeZ+2.6),this.player.yaw=0,this.player.pitch=-.05,this.player.velocity.set(0,0,0)),this.openNpcQuestModal(t.npcId)}else this.player.position.set(ts.x,8.5,77.2),this.player.yaw=Math.PI,this.player.pitch=-.14,this.player.velocity.set(0,0,0),this.sound.speak("Look ahead Harvey! Walk straight through the open Mine doorway and down the stairs to find your Diamond Pickaxe!"),this.showBanner("\u{1F48E} WALK DOWN THE MINE STAIRS TO FIND THE PICKAXE!",3200)}breakBlockAction(){if(!this.isPlaying||this.multiplayer.paused||(this.player.triggerSwing(),!this.currentHit))return!1;let{x:e,y:t,z:n,blockId:s}=this.currentHit,r=it[s];if(!r||!r.breakable)return!1;if(r.requiresDiamondPickaxe){if(!this.stats.pickaxeFound){this.sound.playShieldClang(),this.mobs.spawnParticles(new P(e+.5,t+.5,n+.5),[16755200,14212841,16777215],15,4.8),this.pickaxeQuestBarActive=!0,this.syncPickaxeQuestBar();let o=this.stats.pickaxeQuestStage||0;if(o<4){let a=Yn[o];this.sound.speak(`Clink! Too tough! Talk to ${a.npcName} for Quest ${o+1} of 4 to find the Diamond Pickaxe!`),this.showBanner(`\u26CF\uFE0F TOO HARD! QUEST ${o+1}/4: TALK TO ${a.npcName.toUpperCase()}!`,2800)}else this.sound.speak("The Mine Vault is open! Walk down into Miner Mack's Mine to grab the Diamond Pickaxe!"),this.showBanner("\u{1F48E} VAULT OPEN! WALK INTO THE MINE TO GRAB YOUR PICKAXE!",2800);return!1}this.player.pickaxeEquipped||(this.player.pickaxeEquipped=!0,this.stats.pickaxeEquipped=!0,this.syncPickaxeActionButton())}if(this.world.setBlock(e,t,n,0,!0)){this.sound.playBlockSound(r.sound,"break");let o=r.requiresDiamondPickaxe?[5172697,16766720,16777215]:[r.studColor??(r.category==="football"?1917578:7951674),16777215,5875772];this.mobs.spawnParticles(new P(e+.5,t+.5,n+.5),o,r.requiresDiamondPickaxe?22:14,r.requiresDiamondPickaxe?6:4.5),this.stats.blocksBroken++;let a=El(this.getForge(),s,this.stats.blocksBroken);return a&&(a.stars>0&&(this.stats.oresMined=(this.stats.oresMined||0)+1,this.stats.questStars=(this.stats.questStars||0)+a.stars,this.sound.playFanfare()),this.updateTopCounters(),this.showBanner(a.banner,2200),Rt(this.stats)),this.checkTrophies(),!0}return!1}kickOrSummonFootball(){this.player.triggerSwing();let e=this.player.position.distanceTo(this.football.position),t=new P(0,0,-1).applyEuler(this.camera.rotation);e<=4.3?(this.football.superKick(t,19.5),this.football.goldenMode&&this.mobs.spawnParticles(this.football.position,[16764160,1917578,16777215],14,4)):(this.football.summonInFrontOfPlayer(this.player.position,this.player.yaw,this.world),this.sound.playBoing(.18),this.showBanner("\u26BD BALL AT YOUR FEET! TAP KICK!",1400)),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)}toggleLionRide(){this.player.activeMount==="lion"?(this.player.activeMount="none",this.npcs.lionCompanionActive=!0,this.sound.playBoing(.24),this.showBanner("\u{1F981} KING LEO IS TROTTING BESIDE YOU!",1800)):(this.npcs.lionCompanionActive=!0,this.player.activeMount="lion",this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playLionRoar(),this.mobs.spawnParticles(this.player.position.clone().add(new P(0,1,0)),[16766720,14916644,1917578],30,7),this.sound.speak("Roar! Riding King Leo your mighty lion!"),this.showBanner("\u{1F981} RIDING KING LEO! TAP JUMP FOR LION POUNCE!",2600)),document.getElementById("btn-lion")?.classList.toggle("active",this.player.activeMount==="lion")}toggleFloorIsLava(){this.lavaMode.phase==="idle"?this.lavaMode.startRound(this.player.position):(this.lavaMode.stopRound(),document.getElementById("lava-hud")?.classList.add("hidden"),this.showBanner("Lava Drained! Safe to build!",1500))}toggleSlimeWave(){if(this.powers.slimeWaveActive)this.powers.stopSlimeWave(),document.getElementById("slime-hud")?.classList.add("hidden");else{this.powers.startSlimeWave(this.player.position,this.world),document.getElementById("slime-hud")?.classList.remove("hidden");let e=document.getElementById("slime-hud-text");e&&(e.textContent="\u{1F47E} BLAST THE SLIMES: 8 LEFT!"),this.sound.playBoing(.3),this.sound.speak("Cheeky slime attack! Blast them with your LEGO blaster or Thor hammer!"),this.showBanner("\u{1F47E} 8 CHEEKY SLIMES! TAP BLAST! \u{1F52B}",2400)}}equipBlockInHotbar(e){let t=this.hotbar.indexOf(e);t!==-1?this.selectHotbarSlot(t):(this.hotbar[this.selectedSlot]=e,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot))}selectHotbarSlot(e){this.selectedSlot=Math.max(0,Math.min(8,e));let t=this.hotbar[this.selectedSlot];this.player.setSelectedBlock(t);let n=document.getElementById("block-toast");n&&(n.textContent=it[t]?.name??"Block"),document.querySelectorAll(".hotbar-slot").forEach((s,r)=>{s.classList.toggle("selected",r===this.selectedSlot)})}setupUI(){let e=document.getElementById("splash-text"),t=0;window.setInterval(()=>{!this.isPlaying&&e&&(t=(t+1)%Rh.length,e.textContent=Rh[t])},3200);let n=()=>{try{let r=document.documentElement;document.fullscreenElement||(r.requestFullscreen?r.requestFullscreen().catch(()=>{}):r.webkitRequestFullscreen&&r.webkitRequestFullscreen()),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}},s=r=>{n(),this.sound.unlock(),this.isPlaying=!0,this.multiplayer.setPlaying(!0),document.getElementById("title-screen")?.classList.add("hidden"),document.getElementById("hud")?.classList.remove("hidden"),document.getElementById("crosshair")?.classList.remove("hidden"),r==="rosie"?this.travelThroughPortal("rosie"):r==="stadium"?(this.loadSlot("harvey"),this.warpTo("stadium",!1),this.sound.speak("Welcome to Elland Road, Harvey number nine!"),this.showBanner("\u26BD KICK OFF AT ELLAND ROAD!",2400)):r==="lava"?(this.loadSlot("harvey"),this.warpTo("lava",!1),this.lavaMode.startRound(this.player.position)):(this.activeSlotId!=="harvey"&&this.loadSlot("harvey"),this.sound.speak("Welcome to HarveyCraft!"),this.showBanner("\u{1F451} WELCOME TO HARVEYCRAFT!",2200)),this.syncPickaxeQuestBar(),this.syncPickaxeActionButton()};document.getElementById("btn-play-main")?.addEventListener("click",()=>s("main")),document.getElementById("btn-play-stadium")?.addEventListener("click",()=>s("stadium")),document.getElementById("btn-play-lava")?.addEventListener("click",()=>s("lava")),document.getElementById("btn-play-rosie")?.addEventListener("click",()=>s("rosie")),document.getElementById("btn-portal-switch")?.addEventListener("click",()=>{this.travelThroughPortal(this.activeSlotId==="rosie"?"harvey":"rosie")}),document.getElementById("btn-coop-pill")?.addEventListener("click",()=>{this.openFamilyCoopModal()}),document.getElementById("btn-lava-toggle")?.addEventListener("click",()=>this.toggleFloorIsLava()),document.getElementById("btn-lava-stop")?.addEventListener("click",()=>this.toggleFloorIsLava()),document.getElementById("btn-slimes-toggle")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-slime-stop")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-camera")?.addEventListener("click",()=>{this.player.thirdPerson=!this.player.thirdPerson,this.showBanner(this.player.thirdPerson?"\u{1F455} HARVEY #9 VIEW!":"\u{1F441}\uFE0F FIRST-PERSON VIEW!",1400)}),document.getElementById("btn-fullscreen")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):n()}),document.getElementById("btn-inventory")?.addEventListener("click",()=>{this.renderInventoryGrid("lego"),document.getElementById("modal-inventory")?.classList.remove("hidden")}),document.querySelectorAll(".mc-tab").forEach(r=>{r.addEventListener("click",()=>{document.querySelectorAll(".mc-tab").forEach(o=>o.classList.remove("active")),r.classList.add("active"),this.renderInventoryGrid(r.dataset.cat||"lego")})}),document.getElementById("btn-lego-sets")?.addEventListener("click",()=>{this.renderLegoSetsModal(),document.getElementById("modal-lego")?.classList.remove("hidden")}),document.getElementById("btn-lego-snap")?.addEventListener("click",()=>{let r=this.legoBuilder.snapNextStep(this.world);r&&this.equipBlockInHotbar(r)}),document.getElementById("btn-lego-cancel")?.addEventListener("click",()=>{this.legoBuilder.cancel(),document.getElementById("lego-guide-bar")?.classList.add("hidden")}),document.getElementById("btn-trophies")?.addEventListener("click",()=>{this.renderTrophiesModal(),document.getElementById("modal-trophies")?.classList.remove("hidden")}),document.getElementById("btn-lion")?.addEventListener("click",()=>{this.toggleLionRide()}),document.getElementById("btn-forge")?.addEventListener("click",()=>{this.openForgeModal()}),document.getElementById("btn-gear")?.addEventListener("click",()=>{this.renderGearModal(),document.getElementById("modal-gear")?.classList.remove("hidden")}),document.getElementById("btn-pickaxe-guide")?.addEventListener("click",()=>{this.guideToCurrentPickaxeQuestStep()}),document.getElementById("btn-talk-npc")?.addEventListener("click",()=>{if(this.npcs.nearShrinePickaxe&&!this.stats.pickaxeFound&&(this.stats.pickaxeQuestStage||0)>=4){this.claimDiamondPickaxeFromShrine(this.player.position.clone());return}this.npcs.nearestHelpfulNpc&&this.openNpcQuestModal(this.npcs.nearestHelpfulNpc.def.id)}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.syncSettingsLabels(),document.getElementById("modal-settings")?.classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(r=>{r.addEventListener("click",()=>{document.getElementById(r.dataset.close)?.classList.add("hidden")})}),this.setupSettingsButtons(),this.renderPowerBelt(),this.renderHotbar(),this.selectHotbarSlot(0),this.updateTopCounters()}setupSettingsButtons(){document.getElementById("tog-sound")?.addEventListener("click",()=>{this.stats.soundEnabled=!this.stats.soundEnabled,this.sound.soundEnabled=this.stats.soundEnabled,Rt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-music")?.addEventListener("click",()=>{this.stats.musicEnabled=!this.stats.musicEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.syncMusicLoop(),Rt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-voice")?.addEventListener("click",()=>{this.stats.voiceEnabled=!this.stats.voiceEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,Rt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-keeper")?.addEventListener("click",()=>{this.mobs.keeperEnabled=!this.mobs.keeperEnabled,this.syncSettingsLabels()}),document.getElementById("tog-sunset")?.addEventListener("click",()=>{this.stats.sunsetMode=!this.stats.sunsetMode,this.applySkyTheme(),Rt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-goldball")?.addEventListener("click",()=>{this.stats.goldenBallEnabled=!this.stats.goldenBallEnabled,this.football.setGoldenMode(this.stats.goldenBallEnabled),Rt(this.stats),this.syncSettingsLabels()}),document.querySelectorAll("[data-slot]").forEach(s=>{s.addEventListener("click",()=>{this.saveCurrentWorld();let r=s.dataset.slot;this.loadSlot(r),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner(`\u{1F30D} LOADED ${r.toUpperCase()} WORLD!`,1800)})}),document.getElementById("btn-home-title")?.addEventListener("click",()=>{this.saveCurrentWorld(),this.isPlaying=!1,this.multiplayer.setPlaying(!1),document.getElementById("modal-settings")?.classList.add("hidden"),document.getElementById("hud")?.classList.add("hidden"),document.getElementById("crosshair")?.classList.add("hidden"),document.getElementById("title-screen")?.classList.remove("hidden")});let e=null,t=document.getElementById("btn-reset-world"),n=()=>{e!==null&&(clearTimeout(e),e=null),t&&(t.textContent="\u{1F504} Hold 2s to Reset World")};t?.addEventListener("pointerdown",()=>{t.textContent="\u23F3 Keep Holding...",e=window.setTimeout(()=>{Mh(this.activeSlotId),this.loadSlot(this.activeSlotId),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner("\u2728 FRESH NEW WORLD READY!",2e3),n()},1800)}),t?.addEventListener("pointerup",n),t?.addEventListener("pointercancel",n),t?.addEventListener("pointerleave",n)}syncSettingsLabels(){let e=(t,n)=>{let s=document.getElementById(t);s&&(s.textContent=n)};e("tog-sound",`\u{1F50A} Sound: ${this.stats.soundEnabled?"ON":"OFF"}`),e("tog-music",`\u{1F3B5} Music: ${this.stats.musicEnabled?"ON":"OFF"}`),e("tog-voice",`\u{1F5E3}\uFE0F Voice: ${this.stats.voiceEnabled?"ON":"OFF"}`),e("tog-keeper",`\u{1F9E4} Goalie: ${this.mobs.keeperEnabled?"ON":"OFF"}`),e("tog-sunset",`\u{1F305} Stadium Sky: ${this.stats.sunsetMode?"FLOODLIGHTS":"SUNNY"}`),e("tog-goldball",`\u26BD Golden Ball: ${this.stats.goldenBallEnabled?"ON":"OFF"}`)}renderHotbar(){let e=document.getElementById("hotbar-slots");e&&(e.innerHTML="",this.hotbar.forEach((t,n)=>{let s=document.createElement("button");s.className=`hotbar-slot${n===this.selectedSlot?" selected":""}`,s.title=it[t]?.name??"";let r=document.createElement("img");r.src=this.iconUrls.get(t)??"",r.alt=it[t]?.name??"",s.appendChild(r),s.addEventListener("pointerdown",o=>{o.stopPropagation(),this.selectHotbarSlot(n)}),e.appendChild(s)}))}renderInventoryGrid(e){let t=document.getElementById("inventory-grid");if(!t)return;t.innerHTML="";let n=e==="castle"?[...Dr("castle"),...Dr("rainbow")]:Dr(e);for(let s of n){let r=document.createElement("button");r.className="inv-item";let o=document.createElement("img");o.src=this.iconUrls.get(s.id)??"",o.alt=s.name;let a=document.createElement("span");a.textContent=s.name,r.append(o,a),r.addEventListener("click",()=>{this.hotbar[this.selectedSlot]=s.id,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot),this.sound.playBlockSound(s.sound,"place"),document.getElementById("modal-inventory")?.classList.add("hidden")}),t.appendChild(r)}}renderLegoSetsModal(){let e=document.getElementById("lego-sets-grid");if(e){e.innerHTML="";for(let t of xh){let n=document.createElement("div");n.className="lego-card",n.innerHTML=`
        <div class="lego-card-title">${t.emoji} ${t.name}</div>
        <div class="lego-card-desc">${t.description} (${t.steps.length} bricks)</div>
      `;let s=document.createElement("button");s.className="mc-btn mc-btn-green",s.textContent="\u25B6 START LEGO BUILD",s.addEventListener("click",()=>{let r=this.legoBuilder.startBlueprint(t,this.player.position,this.player.yaw,this.world);this.equipBlockInHotbar(r),this.updateLegoGuideBar(0,t.steps.length),document.getElementById("lego-guide-bar")?.classList.remove("hidden"),document.getElementById("modal-lego")?.classList.add("hidden"),this.showBanner(`${t.emoji} FOLLOW THE GREEN LEGO GUIDE!`,2200)}),n.appendChild(s),e.appendChild(n)}}}updateLegoGuideBar(e,t){let n=document.getElementById("lego-guide-label");n&&this.legoBuilder.activeBlueprint&&(n.textContent=`${this.legoBuilder.activeBlueprint.emoji} ${this.legoBuilder.activeBlueprint.name}: ${e}/${t}`)}renderTrophiesModal(){let e=document.getElementById("trophies-grid");if(e){e.innerHTML="";for(let t of no){let n=this.stats.unlockedTrophies.includes(t.id),s=document.createElement("div");s.className=`trophy-card${n?" unlocked":""}`,s.innerHTML=`
        <div class="trophy-emoji">${n?t.emoji:"\u{1F512}"}</div>
        <div class="trophy-title">${t.title}</div>
        <div class="trophy-desc">${t.desc}</div>
      `,e.appendChild(s)}}}updateTopCounters(){let e=document.getElementById("goal-count");e&&(e.textContent=String(this.stats.goalsScored));let t=document.getElementById("trophy-count");t&&(t.textContent=`${this.stats.unlockedTrophies.length}/${no.length}`);let n=document.getElementById("star-count");n&&(n.textContent=String(this.stats.questStars||0));let s=document.getElementById("bar-count");s&&(s.textContent=String(mh(this.getForge())))}openForgeModal(){let e=document.getElementById("forge-body");if(!e)return;let t=this.getForge(),n=()=>{this.updateTopCounters(),Rt(this.stats),gh(e,t,{onSmelt:s=>{this.sound.playShieldClang(),this.showBanner(s,2200),n()},onCraft:(s,r)=>{this.handleForgeCraft(s,r.title),n()}})};n(),document.getElementById("modal-forge")?.classList.remove("hidden")}handleForgeCraft(e,t){this.stats.unlockedRewards||(this.stats.unlockedRewards=[]);let n=s=>{this.stats.unlockedRewards.includes(s)||this.stats.unlockedRewards.push(s)};e==="tnt_pack"?this.equipBlockInHotbar(20):e==="fluid_pack"?(this.hotbar[7]=10,this.hotbar[8]=16,this.renderHotbar(),this.equipBlockInHotbar(10)):e==="gold_blocks"?(this.hotbar[5]=13,this.hotbar[6]=71,this.renderHotbar(),this.equipBlockInHotbar(13)):e==="armour"?(n("armour"),this.equipRewardImmediately("armour")):e==="car"?(n("car"),this.equipRewardImmediately("car")):e==="trex"?(n("trex"),this.equipRewardImmediately("trex")):e==="pickaxe"&&(n("pickaxe"),this.stats.pickaxeFound=!0,this.npcs.pickaxeFound=!0,this.equipRewardImmediately("pickaxe"),this.syncPickaxeQuestBar()),Rt(this.stats),this.updateTopCounters(),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(this.player.position),document.getElementById("modal-forge")?.classList.add("hidden"),this.showBanner(`\u2692\uFE0F BUILT FROM BARS: ${t.toUpperCase()}!`,2800)}openNpcQuestModal(e){let t=document.getElementById("quest-npc-title"),n=document.getElementById("quest-reward-badge"),s=document.getElementById("quest-prompt"),r=document.getElementById("quest-choices"),o=document.getElementById("quest-feedback"),a=document.getElementById("btn-quest-speak"),l=this.stats.pickaxeQuestStage||0,c=!this.stats.pickaxeFound&&l<4?Yn[l]:null;if(c&&c.npcId===e){t&&(t.textContent=`${c.npcEmoji} ${c.npcName.toUpperCase()}`),n&&(n.textContent=c.badge),s&&(s.textContent=c.question.prompt),o&&(o.textContent=""),a&&(a.onclick=()=>this.sound.speak(c.question.spokenPrompt)),this.sound.speak(c.question.spokenPrompt),r&&(r.innerHTML="",c.question.choices.forEach((x,g)=>{let f=document.createElement("button");f.className="mc-btn mc-btn-green quest-choice-btn",f.textContent=x,f.addEventListener("click",()=>{if(g===c.question.correctIndex){let m=c.stage+1;this.stats.pickaxeQuestStage=m,this.npcs.pickaxeQuestStage=m,this.stats.questStars=(this.stats.questStars||0)+2,this.pickaxeQuestBarActive=!0,this.updateTopCounters(),this.syncPickaxeQuestBar(),m>=4?(ml(this.world,!0),this.world.rebuildDirtyChunks(16),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(c.question.praise),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner("\u{1F5DD}\uFE0F MINE VAULT UNSEALED! WALK INTO MINER MACK\u2019S MINE TO FIND YOUR PICKAXE! \u{1F48E}",4200)):(this.sound.playFanfare(),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(c.question.praise),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`\u{1F5FA}\uFE0F ${c.nextHint.toUpperCase()}`,3400)),this.saveCurrentWorld()}else this.sound.playBoing(.18),this.sound.speak("Nearly! Have another go, Harvey!"),o&&(o.textContent="\u{1F914} Nearly! Tap another answer!")}),r.appendChild(f)})),document.getElementById("modal-quest")?.classList.remove("hidden");return}if(e==="miner-mack"&&!this.stats.pickaxeFound){if(t&&(t.textContent="\u26CF\uFE0F MINER MACK"),o&&(o.textContent=""),r&&(r.innerHTML=""),c){n&&(n.textContent=`\u{1F5FA}\uFE0F PICKAXE QUEST IN PROGRESS (${l}/4 DONE)`);let x=`Clue ${l+1} of 4 is waiting with ${c.npcEmoji} ${c.npcName}! Follow the Golden Sky Beam!`;if(s&&(s.textContent=x),a&&(a.onclick=()=>this.sound.speak(x)),this.sound.speak(x),r){let g=document.createElement("button");g.className="mc-btn mc-btn-green quest-choice-btn",g.style.gridColumn="1 / -1",g.textContent=`\u{1F9ED} GO TO ${c.npcName.toUpperCase()}!`,g.addEventListener("click",()=>{document.getElementById("modal-quest")?.classList.add("hidden"),this.guideToCurrentPickaxeQuestStep()}),r.appendChild(g)}}else{n&&(n.textContent="\u{1F48E} SECRET MINE VAULT IS OPEN!");let x="The Obsidian Vault Door right behind me is OPEN! Walk down the torch-lit stairs inside the Mine to grab the Legendary Diamond Pickaxe!";if(s&&(s.textContent=x),a&&(a.onclick=()=>this.sound.speak(x)),this.sound.speak(x),r){let g=document.createElement("button");g.className="mc-btn mc-btn-green quest-choice-btn",g.style.gridColumn="1 / -1",g.textContent="\u{1F48E} LET\u2019S GO FIND IT!",g.addEventListener("click",()=>{document.getElementById("modal-quest")?.classList.add("hidden"),this.guideToCurrentPickaxeQuestStep()}),r.appendChild(g)}}document.getElementById("modal-quest")?.classList.remove("hidden");return}let h=this.npcs.getActiveQuestion(e);if(!h)return;let{npc:u,question:p}=h;t&&(t.textContent=`${u.def.emoji} ${u.def.name.toUpperCase()}`);let d=u.def.rewardId&&(this.stats.unlockedRewards||[]).includes(u.def.rewardId);n&&(n.textContent=u.def.rewardName?d?`\u2B50 BONUS QUEST FOR GOLD STARS! (${u.def.rewardEmoji} ${u.def.rewardName} Unlocked!)`:`\u{1F381} ANSWER TO UNLOCK: ${u.def.rewardEmoji} ${u.def.rewardName}!`:u.def.id==="trickster-terry"?"\u2B50 SOLVE TRICKSTER RIDDLE FOR +3 GOLD STARS!":"\u2B50 MINER BONUS QUEST FOR GOLD STARS!"),s&&(s.textContent=p.prompt),o&&(o.textContent=""),a&&(a.onclick=()=>this.sound.speak(p.spokenPrompt)),this.sound.speak(p.spokenPrompt),r&&(r.innerHTML="",p.choices.forEach((x,g)=>{let f=document.createElement("button");f.className="mc-btn mc-btn-green quest-choice-btn",f.textContent=x,f.addEventListener("click",()=>{if(g===p.correctIndex){this.npcs.advanceQuestion(e),this.stats.questStars=(this.stats.questStars||0)+(u.def.id==="trickster-terry"?3:1);let m=null;u.def.rewardId&&(this.stats.unlockedRewards||(this.stats.unlockedRewards=[]),this.stats.unlockedRewards.includes(u.def.rewardId)||(this.stats.unlockedRewards.push(u.def.rewardId),m=u.def.rewardId)),Rt(this.stats),this.updateTopCounters(),this.sound.playFanfare(),this.mobs.spawnGoalFireworks(this.player.position),m?(this.equipRewardImmediately(m),this.sound.speak(`${p.praise} You unlocked the ${u.def.rewardName}!`),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`\u{1F381} UNLOCKED: ${u.def.rewardEmoji} ${u.def.rewardName?.toUpperCase()}!`,3400)):(this.sound.speak(`${p.praise} Plus gold stars!`),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`\u2B50 ${p.praise.toUpperCase()}`,2800))}else this.sound.playBoing(.18),this.sound.speak("Nearly! Have another go, Harvey!"),o&&(o.textContent="\u{1F914} Nearly! Tap another answer!")}),r.appendChild(f)})),document.getElementById("modal-quest")?.classList.remove("hidden")}equipRewardImmediately(e){e==="pickaxe"?(this.player.pickaxeEquipped=!0,this.stats.pickaxeEquipped=!0,this.syncPickaxeActionButton()):e==="armour"?(this.player.armourEquipped=!0,this.stats.armourEquipped=!0,this.sound.playShieldClang()):e==="car"?(this.player.activeMount="car",this.player.thirdPerson=!0,this.sound.playCarHorn()):e==="trex"?(this.player.activeMount="trex",this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playDinoRoar()):e==="pet_dino"&&(this.npcs.petDinoActive=!0,this.sound.playDinoRoar()),Rt(this.stats)}renderGearModal(){this.updateTopCounters();let e=document.getElementById("gear-grid");if(!e)return;e.innerHTML="";let t=document.createElement("div");t.className="lego-card",t.innerHTML=`
      <div class="lego-card-title">\u{1F981} King Leo (Rideable Lion Companion)</div>
      <div class="lego-card-desc">Trots beside Harvey as his loyal protector, or hop on his back to gallop, pounce &amp; ROAR!</div>
    `;let n=document.createElement("button"),s=this.player.activeMount==="lion";n.className=`mc-btn ${s?"mc-btn-lava":"mc-btn-green"}`,n.textContent=s?"\u2713 RIDING KING LEO (TAP TO WALK BESIDE HIM)":"\u25B6 RIDE \u{1F981} KING LEO NOW!",n.addEventListener("click",()=>{this.toggleLionRide(),document.getElementById("modal-gear")?.classList.add("hidden")}),t.appendChild(n),e.appendChild(t);let r=this.stats.pickaxeQuestStage||0,o=r<4?Yn[r]:null,a=document.createElement("div");a.className="lego-card",a.innerHTML=`
      <div class="lego-card-title">\u{1F48E} Legendary Diamond Pickaxe</div>
      <div class="lego-card-desc">Dig deep through tough Deep Slate into the Giant Diamond &amp; Dinosaur Fossil Caverns!</div>
    `;let l=document.createElement("button");if(this.stats.pickaxeFound){let u=this.player.pickaxeEquipped;l.className=`mc-btn ${u?"mc-btn-lava":"mc-btn-green"}`,l.textContent=u?"\u2713 EQUIPPED IN HAND (TAP TO PUT AWAY)":"\u25B6 EQUIP \u{1F48E} PICKAXE!",l.addEventListener("click",()=>{this.player.pickaxeEquipped=!this.player.pickaxeEquipped,this.stats.pickaxeEquipped=this.player.pickaxeEquipped,this.syncPickaxeActionButton(),Rt(this.stats),document.getElementById("modal-gear")?.classList.add("hidden")})}else l.className="mc-btn mc-btn-leeds",l.textContent=o?`\u{1F5FA}\uFE0F QUEST ${r+1}/4: TALK TO ${o.npcName.toUpperCase()}!`:"\u{1F48E} VAULT OPEN! WALK INTO THE MINE TO FIND IT!",l.addEventListener("click",()=>{document.getElementById("modal-gear")?.classList.add("hidden"),this.pickaxeQuestBarActive=!0,this.syncPickaxeQuestBar(),this.guideToCurrentPickaxeQuestStep()});a.appendChild(l),e.appendChild(a);let c=[{id:"car",emoji:"\u{1F3CE}\uFE0F",title:"Leeds #9 Turbo Race Car",desc:"Super-fast car! Bowl over goblins and play Car Football!",npcId:"coach-billy",npcName:"Coach Billy (by Pitch)",isActive:()=>this.player.activeMount==="car",toggle:()=>{this.player.activeMount=this.player.activeMount==="car"?"none":"car",this.player.activeMount==="car"&&(this.player.thirdPerson=!0,this.sound.playCarHorn())}},{id:"trex",emoji:"\u{1F996}",title:"Roaring T-Rex Dinosaur",desc:"Ride a giant T-Rex! Tap Power to ROAR and scare bandits!",npcId:"prof-rex",npcName:"Professor Rex (by LEGO)",isActive:()=>this.player.activeMount==="trex",toggle:()=>{this.player.activeMount=this.player.activeMount==="trex"?"none":"trex",this.player.activeMount==="trex"&&(this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playDinoRoar())}},{id:"armour",emoji:"\u{1F6E1}\uFE0F",title:"Diamond Knight Armour",desc:"Full Diamond Helmet, Chestplate & Golden Shield!",npcId:"armourer-barnaby",npcName:"Knight Barnaby (by Home)",isActive:()=>this.player.armourEquipped,toggle:()=>{this.player.armourEquipped=!this.player.armourEquipped,this.stats.armourEquipped=this.player.armourEquipped,Rt(this.stats),this.sound.playShieldClang()}},{id:"pet_dino",emoji:"\u{1F995}",title:"Pet Baby Triceratops",desc:"Friendly baby dinosaur that follows Harvey everywhere!",npcId:"builder-leo",npcName:"Builder Leo (by Lava Arena)",isActive:()=>this.npcs.petDinoActive,toggle:()=>{this.npcs.petDinoActive=!this.npcs.petDinoActive,this.sound.playBoing(.25)}}],h=this.stats.unlockedRewards||[];for(let u of c){let p=h.includes(u.id),d=document.createElement("div");d.className="lego-card",d.innerHTML=`
        <div class="lego-card-title">${u.emoji} ${u.title}</div>
        <div class="lego-card-desc">${u.desc}</div>
      `;let x=document.createElement("button");if(p){let g=u.isActive();x.className=`mc-btn ${g?"mc-btn-lava":"mc-btn-green"}`,x.textContent=g?"\u2713 EQUIPPED (TAP TO TAKE OFF)":`\u25B6 USE ${u.emoji} NOW!`,x.addEventListener("click",()=>{u.toggle(),document.getElementById("modal-gear")?.classList.add("hidden")})}else x.className="mc-btn mc-btn-leeds",x.textContent=`\u{1F9ED} VISIT ${u.npcName.toUpperCase()} TO UNLOCK!`,x.addEventListener("click",()=>{let g=$r.find(f=>f.id===u.npcId);g&&(this.activeSlotId!=="harvey"&&this.loadSlot("harvey"),this.player.position.set(g.homeX,9.5,g.homeZ+2.6),this.player.yaw=0,this.player.pitch=-.04),document.getElementById("modal-gear")?.classList.add("hidden"),this.openNpcQuestModal(u.npcId)});d.appendChild(x),e.appendChild(d)}}showBanner(e,t=2e3){let n=document.getElementById("banner-toast");n&&(n.textContent=e,n.classList.remove("hidden"),this.bannerTimeout!==null&&clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{n.classList.add("hidden")},t))}setupControls(){let e=document.getElementById("left-dpad"),t=(f,m,y)=>{let _=e.getBoundingClientRect(),v=_.left+_.width/2,O=_.top+_.height/2,w=(m-v)/(_.width/2),A=(y-O)/(_.height/2),C="";(Math.abs(w)>.2||Math.abs(A)>.2)&&(Math.abs(A)>=Math.abs(w)*.7&&(C+=A<0?"up":"down"),Math.abs(w)>=Math.abs(A)*.7&&(C+=w<0?"left":"right")),this.activeDpadDirs.set(f,C),this.recomputeMoveInput()};e.addEventListener("pointerdown",f=>{f.preventDefault(),e.setPointerCapture(f.pointerId),t(f.pointerId,f.clientX,f.clientY)}),e.addEventListener("pointermove",f=>{this.activeDpadDirs.has(f.pointerId)&&t(f.pointerId,f.clientX,f.clientY)});let n=f=>{this.activeDpadDirs.delete(f.pointerId)&&this.recomputeMoveInput()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n);let s=document.getElementById("look-zone"),r=null,o=0,a=0,l=0,c=0;s.addEventListener("pointerdown",f=>{r===null&&(r=f.pointerId,o=f.clientX,a=f.clientY,l=0,c=performance.now(),s.setPointerCapture(f.pointerId))}),s.addEventListener("pointermove",f=>{if(f.pointerId!==r)return;let m=f.clientX-o,y=f.clientY-a;o=f.clientX,a=f.clientY,l+=Math.hypot(m,y),this.player.yaw-=m*.0052,this.player.pitch=Math.max(-Math.PI*.47,Math.min(Math.PI*.47,this.player.pitch-y*.0046))});let h=f=>{if(f.pointerId!==r)return;let m=performance.now()-c;r=null,f.type==="pointerup"&&l<10&&m<230&&this.placeBlockAction()};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h),document.getElementById("btn-power-fire")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.fireEquippedPower()}),document.getElementById("btn-build")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.placeBlockAction()}),document.getElementById("btn-break")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.breakBlockAction()}),document.getElementById("btn-kick")?.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.kickOrSummonFootball()});let u=document.getElementById("btn-fly"),p=document.getElementById("btn-down");u.addEventListener("pointerdown",f=>{if(f.preventDefault(),f.stopPropagation(),this.lavaMode.phase==="countdown"||this.lavaMode.phase==="rising"){this.showBanner("\u{1F525} USE SLIME GRAPPLE OR CLIMB DURING LAVA!",1400);return}this.player.isFlying=!this.player.isFlying,u.classList.toggle("active",this.player.isFlying),p.classList.toggle("hidden",!this.player.isFlying),this.player.isFlying&&(this.player.position.y+=.4,this.showBanner("\u{1FABD} FLYING ON! HOLD JUMP TO GO UP!",1500))});let d=document.getElementById("btn-jump");d.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),d.setPointerCapture(f.pointerId),this.input.jump=!0});let x=()=>{this.input.jump=!1};d.addEventListener("pointerup",x),d.addEventListener("pointercancel",x),p.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),p.setPointerCapture(f.pointerId),this.input.descend=!0});let g=()=>{this.input.descend=!1};p.addEventListener("pointerup",g),p.addEventListener("pointercancel",g),window.addEventListener("keydown",f=>{if(!(!this.isPlaying||this.multiplayer.paused)&&(this.keyState.add(f.code),this.recomputeMoveInput(),f.code==="Space"&&(this.input.jump=!0),f.code==="ShiftLeft"&&(this.input.descend=!0),f.code==="KeyK"&&this.kickOrSummonFootball(),f.code==="KeyR"&&this.fireEquippedPower(),f.code==="KeyE"&&this.placeBlockAction(),f.code==="KeyQ"&&this.breakBlockAction(),f.code==="KeyF"&&u.dispatchEvent(new PointerEvent("pointerdown")),f.code.startsWith("Digit"))){let m=Number(f.code.replace("Digit",""));m>=1&&m<=9&&this.selectHotbarSlot(m-1)}}),window.addEventListener("keyup",f=>{this.keyState.delete(f.code),this.recomputeMoveInput(),f.code==="Space"&&(this.input.jump=!1),f.code==="ShiftLeft"&&(this.input.descend=!1)})}recomputeMoveInput(){let e=0,t=0;for(let n of this.activeDpadDirs.values())n.includes("up")&&(t+=1),n.includes("down")&&(t-=1),n.includes("left")&&(e-=1),n.includes("right")&&(e+=1);(this.keyState.has("KeyW")||this.keyState.has("ArrowUp"))&&(t+=1),(this.keyState.has("KeyS")||this.keyState.has("ArrowDown"))&&(t-=1),(this.keyState.has("KeyA")||this.keyState.has("ArrowLeft"))&&(e-=1),(this.keyState.has("KeyD")||this.keyState.has("ArrowRight"))&&(e+=1),this.input.moveX=Math.max(-1,Math.min(1,e)),this.input.moveZ=Math.max(-1,Math.min(1,t)),document.querySelector(".dpad-up")?.classList.toggle("active",this.input.moveZ>0),document.querySelector(".dpad-down")?.classList.toggle("active",this.input.moveZ<0),document.querySelector(".dpad-left")?.classList.toggle("active",this.input.moveX<0),document.querySelector(".dpad-right")?.classList.toggle("active",this.input.moveX>0)}onResize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fpCamera.aspect=e/t,this.fpCamera.updateProjectionMatrix()}start(){let e=performance.now(),t=n=>{let s=(n-e)/1e3;e=n,this.update(s),this.render(),requestAnimationFrame(t)};requestAnimationFrame(t)}update(e){if(this.multiplayer.paused)return;this.frameCounter++,this.fpsTimer+=e,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCounter/this.fpsTimer),this.frameCounter=0,this.fpsTimer=0),this.world.rebuildDirtyChunks(8),this.fluidAccum+=e,!this.multiplayer.localFamily&&this.fluidAccum>=.2&&(this.fluidAccum=0,this.world.stepFluids()),this.mobs.update(e,this.world);let t=Math.hypot(this.player.velocity.x,this.player.velocity.z)>.35;if(this.multiplayer.update(e,this.activeSlotId,this.player.position,this.player.yaw,this.player.pitch,t,!1,1,this.player.activeMount==="lion",this.npcs.lionCompanionActive,!1),!this.isPlaying){this.panoramaAngle+=e*.14;let a=48+Math.cos(this.panoramaAngle)*18,l=46+Math.sin(this.panoramaAngle)*16;this.camera.position.set(a,20.5,l),this.camera.lookAt(52,12,26),this.highlightBox.visible=!1;return}this.player.update(e,this.input,this.world,this.camera),this.powers.update(e,this.world,this.player.position,this.player.velocity,this.player.yaw,this.input.jump),this.npcs.update(e,this.world,this.player.position,this.player.velocity,this.player.yaw,this.football.position,this.football.velocity,this.player.armourEquipped,this.player.activeMount);let n=document.getElementById("btn-talk-npc");if(n){let a=this.npcs.nearestHelpfulNpc,l=this.stats.pickaxeQuestStage||0,c=!this.stats.pickaxeFound&&l<4?Yn[l].npcId:null;this.activeSlotId==="harvey"&&this.npcs.nearShrinePickaxe&&!this.stats.pickaxeFound&&l>=4?(n.textContent="\u{1F48E} GRAB LEGENDARY DIAMOND PICKAXE! \u26CF\uFE0F",n.classList.remove("hidden")):a&&this.activeSlotId==="harvey"?(a.def.id===c?n.textContent=`\u{1F4AC} \u{1F48E} PICKAXE QUEST ${l+1}/4: TALK TO ${a.def.name.toUpperCase()}!`:n.textContent=`\u{1F4AC} ${a.def.emoji} TALK TO ${a.def.name.toUpperCase()}! \u2753`,n.classList.remove("hidden")):n.classList.add("hidden")}(this.player.isFlying||this.powers.jetpackActive)&&this.player.position.y>27&&!this.stats.flewHigh&&(this.stats.flewHigh=!0,this.checkTrophies()),this.football.update(e,this.world,this.player.position,this.player.velocity,this.mobs.keeperEnabled?this.mobs.keeperPos:void 0);let s=this.lavaMode.update(e,this.player.position,this.player.velocity,()=>{this.player.isFlying&&(this.player.isFlying=!1,document.getElementById("btn-fly")?.classList.remove("active"),document.getElementById("btn-down")?.classList.add("hidden"))});if(s.phase==="rising"){let a=document.getElementById("lava-hud-text");a&&(a.textContent=`\u{1F525} LAVA WAVE: ${s.timeRemaining}s | ${s.playerSafe?"\u2705 SAFE HIGH!":"\u{1F30B} JUMP!"}`)}this.legoBuilder.update();let r=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight,this.player.position.z),o=new P;this.camera.getWorldDirection(o),this.currentHit=this.world.raycast(r,o,7.2),this.currentHit?(this.highlightBox.visible=!0,this.highlightBox.position.set(this.currentHit.x+.5,this.currentHit.y+.5,this.currentHit.z+.5)):this.highlightBox.visible=!1,this.autoSaveAccum+=e,this.autoSaveAccum>5&&(this.autoSaveAccum=0,this.saveCurrentWorld())}render(){this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.isPlaying&&!this.player.thirdPerson&&(this.renderer.clearDepth(),this.renderer.render(this.fpScene,this.fpCamera))}},Sl=new bl;Sl.start();window.__HARVEYCRAFT__=Sl;!Sl.multiplayer.localFamily&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(i=>i.update()).catch(()=>{})});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
