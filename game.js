(()=>{var Ef=0,gh=1,wf=2;var ju=1,wl=2,$n=3,yi=0,He=1,Be=2,xi=0,Es=1,As=2,xh=3,_h=4,Tf=5,zi=100,Af=101,Rf=102,vh=103,yh=104,Cf=200,Pf=201,If=202,Lf=203,Dc=204,Nc=205,Uf=206,Df=207,Nf=208,Of=209,Ff=210,zf=211,Bf=212,kf=213,Hf=214,Vf=0,Gf=1,Wf=2,Uo=3,Xf=4,qf=5,Yf=6,Zf=7,Qu=0,Jf=1,$f=2,_i=0,Kf=1,jf=2,Qf=3,Tl=4,tp=5,ep=6,np=7;var td=300,Rs=301,Cs=302,Oc=303,Fc=304,ma=306,ti=1e3,xn=1001,zc=1002,Xe=1003,Mh=1004;var Ys=1005;var $e=1006,ja=1007;var jn=1008;var vi=1009,ip=1010,sp=1011,Al=1012,ed=1013,gi=1014,Bn=1015,lr=1016,nd=1017,id=1018,Hi=1020,rp=1021,_n=1023,op=1024,ap=1025,Vi=1026,Ps=1027,sd=1028,rd=1029,cp=1030,od=1031,ad=1033,Qa=33776,tc=33777,ec=33778,nc=33779,Sh=35840,bh=35841,Eh=35842,wh=35843,cd=36196,Th=37492,Ah=37496,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Uh=37813,Dh=37814,Nh=37815,Oh=37816,Fh=37817,zh=37818,Bh=37819,kh=37820,Hh=37821,ic=36492,Vh=36494,Gh=36495,lp=36283,Wh=36284,Xh=36285,qh=36286;var Do=2300,No=2301,sc=2302,Yh=2400,Zh=2401,Jh=2402;var hp=3200,up=3201,ld=0,dp=1,mi="",we="srgb",Ei="srgb-linear",Rl="display-p3",ga="display-p3-linear",Oo="linear",ye="srgb",Fo="rec709",zo="p3";var ts=7680;var $h=519,fp=512,pp=513,mp=514,hd=515,gp=516,xp=517,_p=518,vp=519,Bc=35044,xa=35048;var Kh="300 es",kc=1035,Qn=2e3,Bo=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,ir=Math.PI/180,hr=180/Math.PI;function kn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Cl(i,t){return(i%t+t)%t}function yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mp(i,t,e){return i!==t?(e-i)/(t-i):0}function sr(i,t,e){return(1-e)*i+e*t}function Sp(i,t,e,n){return sr(i,t,1-Math.exp(-e*n))}function bp(i,t=1){return t-Math.abs(Cl(i,t*2)-t)}function Ep(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ap(i,t){return i+Math.random()*(t-i)}function Rp(i){return i*(.5-Math.random())}function Cp(i){i!==void 0&&(jh=i);let t=jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pp(i){return i*ir}function Ip(i){return i*hr}function Hc(i){return(i&i-1)===0&&i!==0}function Lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ko(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Up(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ji={DEG2RAD:ir,RAD2DEG:hr,generateUUID:kn,clamp:qe,euclideanModulo:Cl,mapLinear:yp,inverseLerp:Mp,lerp:sr,damp:Sp,pingpong:bp,smoothstep:Ep,smootherstep:wp,randInt:Tp,randFloat:Ap,randFloatSpread:Rp,seededRandom:Cp,degToRad:Pp,radToDeg:Ip,isPowerOfTwo:Hc,ceilPowerOfTwo:Lp,floorPowerOfTwo:ko,setQuaternionFromProperEuler:Up,normalize:ue,denormalize:Ln},it=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],x=s[4],M=s[7],A=s[2],w=s[5],b=s[8];return r[0]=o*_+a*y+c*A,r[3]=o*p+a*x+c*w,r[6]=o*m+a*M+c*b,r[1]=l*_+h*y+u*A,r[4]=l*p+h*x+u*w,r[7]=l*m+h*M+u*b,r[2]=d*_+f*y+g*A,r[5]=d*p+f*x+g*w,r[8]=d*m+f*M+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new te;function ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){let i=Ho("canvas");return i.style.display="block",i}var Qh={};function dd(i){i in Qh||(Qh[i]=!0,console.warn(i))}var tu=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),eu=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[Ei]:{transfer:Oo,primaries:Fo,toReference:i=>i,fromReference:i=>i},[we]:{transfer:ye,primaries:Fo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ga]:{transfer:Oo,primaries:zo,toReference:i=>i.applyMatrix3(eu),fromReference:i=>i.applyMatrix3(tu)},[Rl]:{transfer:ye,primaries:zo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(eu),fromReference:i=>i.applyMatrix3(tu).convertLinearToSRGB()}},Np=new Set([Ei,ga]),pe={enabled:!0,_workingColorSpace:Ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Np.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=eo[t].toReference,s=eo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return eo[i].primaries},getTransfer:function(i){return i===mi?Oo:eo[i].transfer}};function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,Vo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=Ho("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ws(e[n]/255)*255):e[n]=ws(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ac(s[o].image)):r.push(ac(s[o]))}else r=ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fp=0,cn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xn,s=xn,r=$e,o=jn,a=_n,c=vi,l=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=kn(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=td;cn.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(f+1)/2,A=(m+1)/2,w=(h+d)/4,b=(u+_)/4,P=(g+p)/4;return x>M&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=b/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=b/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wo=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gc=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let p=1-a,m=c*d+l*f+h*g+u*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let A=Math.sqrt(x),w=Math.atan2(A,m*y);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}let M=a*y;if(c=c*p+d*M,l=l*p+f*M,h=h*p+g*M,u=u*p+_*M,p===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new C,nu=new En,ni=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),io.subVectors(this.max,Zs),ns.subVectors(t.a,Zs),is.subVectors(t.b,Zs),ss.subVectors(t.c,Zs),li.subVectors(is,ns),hi.subVectors(ss,is),Ii.subVectors(ns,ss);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,li.z,0,-li.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!lc(e,ns,is,ss,io)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,ns,is,ss,io))?!1:(so.crossVectors(li,hi),e=[so.x,so.y,so.z],lc(e,ns,is,ss,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new C,new C,new C,new C,new C,new C,new C,new C],Cn=new C,no=new ni,ns=new C,is=new C,ss=new C,li=new C,hi=new C,Ii=new C,Zs=new C,io=new C,so=new C,Li=new C;function lc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var zp=new ni,Js=new C,hc=new C,Si=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(hc)),this.expandByPoint(Js.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new C,uc=new C,ro=new C,ui=new C,dc=new C,oo=new C,fc=new C,ur=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=ui.dot(this.direction),c=-ui.dot(ro),l=ui.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uc).addScaledVector(ro,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){dc.subVectors(e,t),oo.subVectors(n,t),fc.crossVectors(dc,oo);let o=this.direction.dot(fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let c=a*this.direction.dot(oo.crossVectors(ui,oo));if(c<0)return null;let l=a*this.direction.dot(dc.cross(ui));if(l<0||c+l>o)return null;let h=-a*ui.dot(fc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,kp)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),di.crossVectors(n,mn),di.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),di.crossVectors(n,mn)),di.normalize(),ao.crossVectors(mn,di),s[0]=di.x,s[4]=ao.x,s[8]=mn.x,s[1]=di.y,s[5]=ao.y,s[9]=mn.y,s[2]=di.z,s[6]=ao.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],x=n[7],M=n[11],A=n[15],w=s[0],b=s[4],P=s[8],I=s[12],v=s[1],E=s[5],B=s[9],Z=s[13],U=s[2],X=s[6],F=s[10],J=s[14],H=s[3],$=s[7],at=s[11],ct=s[15];return r[0]=o*w+a*v+c*U+l*H,r[4]=o*b+a*E+c*X+l*$,r[8]=o*P+a*B+c*F+l*at,r[12]=o*I+a*Z+c*J+l*ct,r[1]=h*w+u*v+d*U+f*H,r[5]=h*b+u*E+d*X+f*$,r[9]=h*P+u*B+d*F+f*at,r[13]=h*I+u*Z+d*J+f*ct,r[2]=g*w+_*v+p*U+m*H,r[6]=g*b+_*E+p*X+m*$,r[10]=g*P+_*B+p*F+m*at,r[14]=g*I+_*Z+p*J+m*ct,r[3]=y*w+x*v+M*U+A*H,r[7]=y*b+x*E+M*X+A*$,r[11]=y*P+x*B+M*F+A*at,r[15]=y*I+x*Z+M*J+A*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+p*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=u*p*l-_*d*l+_*c*f-a*p*f-u*c*m+a*d*m,x=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,M=h*_*l-g*u*l+g*a*f-o*_*f-h*a*m+o*u*m,A=g*u*c-h*_*c-g*a*d+o*_*d+h*a*p-o*u*p,w=e*y+n*x+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return t[0]=y*b,t[1]=(_*d*r-u*p*r-_*s*f+n*p*f+u*s*m-n*d*m)*b,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*b,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*b,t[4]=x*b,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*b,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*b,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*b,t[8]=M*b,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*m-e*u*m)*b,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*b,t[12]=A*b,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*p+e*u*p)*b,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*b,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=c*l,x=c*h,M=c*u,A=n.x,w=n.y,b=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+M)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+x)*b,s[9]=(p-y)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let l=1/r,h=1/o,u=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Qn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Bo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,g,_;if(a===Qn)g=(o+r)*u,_=-2*u;else if(a===Bo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new C,Pn=new he,Bp=new C(0,0,0),kp=new C(1,1,1),di=new C,ao=new C,mn=new C,iu=new he,su=new En,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,ru=new C,os=new En,Yn=new he,co=new C,$s=new C,Vp=new C,Gp=new En,ou=new C(1,0,0),au=new C(0,1,0),cu=new C(0,0,1),Wp={type:"added"},Xp={type:"removed"},pc={type:"childadded",child:null},mc={type:"childremoved",child:null},Te=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new wn,n=new En,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new te}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt($s,co,this.up):Yn.lookAt(co,$s,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Yn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Wp),pc.child=t,this.dispatchEvent(pc),pc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Te.DEFAULT_UP=new C(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new C,Zn=new C,gc=new C,Jn=new C,as=new C,cs=new C,lu=new C,xc=new C,_c=new C,vc=new C,ki=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),Zn.subVectors(n,e),gc.subVectors(t,e);let o=In.dot(In),a=In.dot(Zn),c=In.dot(gc),l=Zn.dot(Zn),h=Zn.dot(gc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),Zn.subVectors(t,e),In.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),In.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),cs.subVectors(r,n),xc.subVectors(t,n);let c=as.dot(xc),l=cs.dot(xc);if(c<=0&&l<=0)return e.copy(n);_c.subVectors(t,s);let h=as.dot(_c),u=cs.dot(_c);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(as,o);vc.subVectors(t,r);let f=as.dot(vc),g=cs.dot(vc);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(cs,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return lu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(lu,a);let m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Cl(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yc(o,r,t+1/3),this.g=yc(o,r,t),this.b=yc(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=oc(t.r),this.g=oc(t.g),this.b=oc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return pe.fromWorkingColorSpace(Je.copy(this),t),Math.round(qe(Je.r*255,0,255))*65536+Math.round(qe(Je.g*255,0,255))*256+Math.round(qe(Je.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=we){pe.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(lo);let n=sr(fi.h,lo.h,e),s=sr(fi.s,lo.s,e),r=sr(fi.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ft;Ft.NAMES=fd;var qp=0,ii=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Es,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Nc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dc&&(n.blendSrc=this.blendSrc),this.blendDst!==Nc&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Uo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hn=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new C,ho=new it,Xt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dd("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}};var Xo=class extends Xt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qo=class extends Xt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Xt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=0,bn=new he,Mc=new Te,ls=new C,gn=new ni,Ks=new ni,ze=new C,me=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?qo:Xo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(gn.min,Ks.min),gn.expandByPoint(ze),ze.addVectors(gn.max,Ks.max),gn.expandByPoint(ze)):(gn.expandByPoint(Ks.min),gn.expandByPoint(Ks.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(t,l),ze.add(ls)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new C,c[P]=new C;let l=new C,h=new C,u=new C,d=new it,f=new it,g=new it,_=new C,p=new C;function m(P,I,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[P].add(_),a[I].add(_),a[v].add(_),c[P].add(p),c[I].add(p),c[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,I=y.length;P<I;++P){let v=y[P],E=v.start,B=v.count;for(let Z=E,U=E+B;Z<U;Z+=3)m(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let x=new C,M=new C,A=new C,w=new C;function b(P){A.fromBufferAttribute(s,P),w.copy(A);let I=a[P];x.copy(I),x.sub(A.multiplyScalar(A.dot(I))).normalize(),M.crossVectors(w,I);let E=M.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,E)}for(let P=0,I=y.length;P<I;++P){let v=y[P],E=v.start,B=v.count;for(let Z=E,U=E+B;Z<U;Z+=3)b(t.getX(Z+0)),b(t.getX(Z+1)),b(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new he,Ui=new ur,uo=new Si,uu=new C,hs=new C,us=new C,ds=new C,Sc=new C,fo=new C,po=new it,mo=new it,go=new it,du=new C,fu=new C,pu=new C,xo=new C,_o=new C,Jt=class extends Te{constructor(t=new me,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Sc.fromBufferAttribute(u,t),o?fo.addScaledVector(Sc,h):fo.addScaledVector(Sc.sub(e),h))}e.add(fo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(uo.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(uo,uu)===null||Ui.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=x;M<A;M+=3){let w=a.getX(M),b=a.getX(M+1),P=a.getX(M+2);s=vo(this,m,t,n,l,h,u,w,b,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);s=vo(this,o,t,n,l,h,u,y,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=x;M<A;M+=3){let w=M,b=M+1,P=M+2;s=vo(this,m,t,n,l,h,u,w,b,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,x=p+1,M=p+2;s=vo(this,o,t,n,l,h,u,y,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Zp(i,t,e,n,s,r,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===yi,a),c===null)return null;_o.copy(a),_o.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_o);return l<e.near||l>e.far?null:{distance:l,point:_o.clone(),object:i}}function vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,hs),i.getVertexPosition(c,us),i.getVertexPosition(l,ds);let h=Zp(i,t,e,n,hs,us,ds,xo);if(h){s&&(po.fromBufferAttribute(s,a),mo.fromBufferAttribute(s,c),go.fromBufferAttribute(s,l),h.uv=ki.getInterpolation(xo,hs,us,ds,po,mo,go,new it)),r&&(po.fromBufferAttribute(r,a),mo.fromBufferAttribute(r,c),go.fromBufferAttribute(r,l),h.uv1=ki.getInterpolation(xo,hs,us,ds,po,mo,go,new it)),o&&(du.fromBufferAttribute(o,a),fu.fromBufferAttribute(o,c),pu.fromBufferAttribute(o,l),h.normal=ki.getInterpolation(xo,hs,us,ds,du,fu,pu,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};ki.getNormal(hs,us,ds,u.normal),h.face=u}return h}var si=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(_,p,m,y,x,M,A,w,b,P,I){let v=M/b,E=A/P,B=M/2,Z=A/2,U=w/2,X=b+1,F=P+1,J=0,H=0,$=new C;for(let at=0;at<F;at++){let ct=at*E-Z;for(let St=0;St<X;St++){let Bt=St*v-B;$[_]=Bt*y,$[p]=ct*x,$[m]=U,l.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(St/b),u.push(1-at/P),J+=1}}for(let at=0;at<P;at++)for(let ct=0;ct<b;ct++){let St=d+ct+X*at,Bt=d+ct+X*(at+1),W=d+(ct+1)+X*(at+1),st=d+(ct+1)+X*at;c.push(St,Bt,st),c.push(Bt,W,st),H+=6}a.addGroup(f,H,I),f+=H,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pd(i){return i.getRenderTarget()===null?i.outputColorSpace:pe.workingColorSpace}var $p={clone:Is,merge:tn},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Yo=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new C,mu=new it,gu=new it,en=class extends Yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,ps=1,Wc=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(fs,ps,t,e);s.layers=this.layers,this.add(s);let r=new en(fs,ps,t,e);r.layers=this.layers,this.add(r);let o=new en(fs,ps,t,e);o.layers=this.layers,this.add(o);let a=new en(fs,ps,t,e);a.layers=this.layers,this.add(a);let c=new en(fs,ps,t,e);c.layers=this.layers,this.add(c);let l=new en(fs,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zo=class extends cn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xc=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:xi});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=$e),new Wc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bc=new C,Qp=new C,tm=new te,Kn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Si,yo=new C,fr=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],y=s[13],x=s[14],M=s[15];if(n[0].setComponents(c-r,d-l,p-f,M-m).normalize(),n[1].setComponents(c+r,d+l,p+f,M+m).normalize(),n[2].setComponents(c+o,d+h,p+g,M+y).normalize(),n[3].setComponents(c-o,d-h,p-g,M-y).normalize(),n[4].setComponents(c-a,d-u,p-_,M-x).normalize(),e===Qn)n[5].setComponents(c+a,d+u,p+_,M+x).normalize();else if(e===Bo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function md(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];e?i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Gi=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*d-o;for(let x=0;x<l;x++){let M=x*u-r;g.push(M,-y,0),_.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let x=y+l*m,M=y+l*(m+1),A=y+1+l*(m+1),w=y+1+l*m;f.push(x,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,wm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,n0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,c0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,_0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
	#endif
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:cm,aomap_pars_fragment:lm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:vm,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:bm,color_vertex:Em,common:wm,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Lm,colorspace_pars_fragment:Um,envmap_fragment:Dm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Om,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Jm,envmap_vertex:zm,fog_vertex:Bm,fog_pars_vertex:km,fog_fragment:Hm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:$m,lights_toon_pars_fragment:Km,lights_phong_fragment:jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:c0,map_fragment:l0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:x0,morphtarget_pars_vertex:_0,morphtarget_vertex:v0,normal_fragment_begin:y0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:b0,normal_vertex:E0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:L0,project_vertex:U0,dithering_fragment:D0,dithering_pars_fragment:N0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:B0,shadowmap_vertex:k0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:G0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:K0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:cg,depth_frag:lg,distanceRGBA_vert:hg,distanceRGBA_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:_g,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:bg,meshphong_vert:Eg,meshphong_frag:wg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Ig,shadow_vert:Lg,shadow_frag:Ug,sprite_vert:Dg,sprite_frag:Ng},mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},zn={basic:{uniforms:tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:tn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:tn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:tn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:tn([mt.points,mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:tn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:tn([mt.common,mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:tn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:tn([mt.sprite,mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:tn([mt.common,mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:tn([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};zn.physical={uniforms:tn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Mo={r:0,b:0,g:0},Ni=new wn,Og=new he;function Fg(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(p,m){let y=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ma)?(h===void 0&&(h=new Jt(new si(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Is(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(m.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ni)),h.material.toneMapped=pe.getTransfer(x.colorSpace)!==ye,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new Gi(2,2),new Ke({name:"BackgroundMaterial",uniforms:Is(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,m){p.getRGB(Mo,pd(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function zg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(U,X,F,J,H){let $=!1;if(o){let at=_(J,F,X);l!==at&&(l=at,f(l.object)),$=m(U,J,F,H),$&&y(U,J,F,H)}else{let at=X.wireframe===!0;(l.geometry!==J.id||l.program!==F.id||l.wireframe!==at)&&(l.geometry=J.id,l.program=F.id,l.wireframe=at,$=!0)}H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,P(U,X,F,J),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function _(U,X,F){let J=F.wireframe===!0,H=a[U.id];H===void 0&&(H={},a[U.id]=H);let $=H[X.id];$===void 0&&($={},H[X.id]=$);let at=$[J];return at===void 0&&(at=p(d()),$[J]=at),at}function p(U){let X=[],F=[],J=[];for(let H=0;H<s;H++)X[H]=0,F[H]=0,J[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:F,attributeDivisors:J,object:U,attributes:{},index:null}}function m(U,X,F,J){let H=l.attributes,$=X.attributes,at=0,ct=F.getAttributes();for(let St in ct)if(ct[St].location>=0){let W=H[St],st=$[St];if(st===void 0&&(St==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),St==="instanceColor"&&U.instanceColor&&(st=U.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;at++}return l.attributesNum!==at||l.index!==J}function y(U,X,F,J){let H={},$=X.attributes,at=0,ct=F.getAttributes();for(let St in ct)if(ct[St].location>=0){let W=$[St];W===void 0&&(St==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),St==="instanceColor"&&U.instanceColor&&(W=U.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),H[St]=st,at++}l.attributes=H,l.attributesNum=at,l.index=J}function x(){let U=l.newAttributes;for(let X=0,F=U.length;X<F;X++)U[X]=0}function M(U){A(U,0)}function A(U,X){let F=l.newAttributes,J=l.enabledAttributes,H=l.attributeDivisors;F[U]=1,J[U]===0&&(i.enableVertexAttribArray(U),J[U]=1),H[U]!==X&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,X),H[U]=X)}function w(){let U=l.newAttributes,X=l.enabledAttributes;for(let F=0,J=X.length;F<J;F++)X[F]!==U[F]&&(i.disableVertexAttribArray(F),X[F]=0)}function b(U,X,F,J,H,$,at){at===!0?i.vertexAttribIPointer(U,X,F,H,$):i.vertexAttribPointer(U,X,F,J,H,$)}function P(U,X,F,J){if(n.isWebGL2===!1&&(U.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let H=J.attributes,$=F.getAttributes(),at=X.defaultAttributeValues;for(let ct in $){let St=$[ct];if(St.location>=0){let Bt=H[ct];if(Bt===void 0&&(ct==="instanceMatrix"&&U.instanceMatrix&&(Bt=U.instanceMatrix),ct==="instanceColor"&&U.instanceColor&&(Bt=U.instanceColor)),Bt!==void 0){let W=Bt.normalized,st=Bt.itemSize,Mt=e.get(Bt);if(Mt===void 0)continue;let Ct=Mt.buffer,tt=Mt.type,et=Mt.bytesPerElement,Rt=n.isWebGL2===!0&&(tt===i.INT||tt===i.UNSIGNED_INT||Bt.gpuType===ed);if(Bt.isInterleavedBufferAttribute){let Tt=Bt.data,L=Tt.stride,ut=Bt.offset;if(Tt.isInstancedInterleavedBuffer){for(let K=0;K<St.locationSize;K++)A(St.location+K,Tt.meshPerAttribute);U.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let K=0;K<St.locationSize;K++)M(St.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let K=0;K<St.locationSize;K++)b(St.location+K,st/St.locationSize,tt,W,L*et,(ut+st/St.locationSize*K)*et,Rt)}else{if(Bt.isInstancedBufferAttribute){for(let Tt=0;Tt<St.locationSize;Tt++)A(St.location+Tt,Bt.meshPerAttribute);U.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let Tt=0;Tt<St.locationSize;Tt++)M(St.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let Tt=0;Tt<St.locationSize;Tt++)b(St.location+Tt,st/St.locationSize,tt,W,st*et,st/St.locationSize*Tt*et,Rt)}}else if(at!==void 0){let W=at[ct];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(St.location,W);break;case 3:i.vertexAttrib3fv(St.location,W);break;case 4:i.vertexAttrib4fv(St.location,W);break;default:i.vertexAttrib1fv(St.location,W)}}}}w()}function I(){B();for(let U in a){let X=a[U];for(let F in X){let J=X[F];for(let H in J)g(J[H].object),delete J[H];delete X[F]}delete a[U]}}function v(U){if(a[U.id]===void 0)return;let X=a[U.id];for(let F in X){let J=X[F];for(let H in J)g(J[H].object),delete J[H];delete X[F]}delete a[U.id]}function E(U){for(let X in a){let F=a[X];if(F[U.id]===void 0)continue;let J=F[U.id];for(let H in J)g(J[H].object),delete J[H];delete F[U.id]}}function B(){Z(),h=!0,l!==c&&(l=c,f(l.object))}function Z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:B,resetDefaultState:Z,dispose:I,releaseStatesOfGeometry:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:M,disableUnusedAttributes:w}}function Bg(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function kg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,M=o||t.has("OES_texture_float"),A=x&&M,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:w}}function Hg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,x=y*4,M=m.clippingState||null;c.value=M,M=h(g,d,x,f);for(let A=0;A!==x;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=f;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Vg(i){let t=new WeakMap;function e(o,a){return a===Oc?o.mapping=Rs:a===Fc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oc||a===Fc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jo=class extends Yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ms=4,xu=[.125,.215,.35,.446,.526,.582],Bi=20,Ec=new Jo,_u=new Ft,wc=null,Tc=0,Ac=0,Fi=(1+Math.sqrt(5))/2,ms=1/Fi,vu=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Fi,ms),new C(0,Fi,-ms),new C(ms,0,Fi),new C(-ms,0,Fi),new C(Fi,ms,0),new C(-Fi,ms,0)],Ls=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){wc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wc,Tc,Ac),t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:lr,format:_n,colorSpace:Ei,depthBuffer:!1},s=yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Wg(r,t,e)}return s}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Ec)}_sceneToCubeUV(t,e,n,s){let a=new en(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_u),h.toneMapping=_i,h.autoClear=!1;let f=new Hn({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Jt(new si,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(_u),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let x=this._cubeSize;So(s,y*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;So(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vu[(s-1)%vu.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Jt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Bi;p>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Bi}`);let m=[],y=0;for(let b=0;b<Bi;++b){let P=b/_,I=Math.exp(-P*P/2);m.push(I),b===0?y+=I:b<p&&(y+=2*I)}for(let b=0;b<m.length;b++)m[b]=m[b]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let M=this._sizeLods[s],A=3*M*(s>x-Ms?s-x+Ms:0),w=4*(this._cubeSize-M);So(e,A,w,3*M,2*M),c.setRenderTarget(e),c.render(u,Ec)}};function Gg(i){let t=[],e=[],n=[],s=i,r=i-Ms+1+xu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ms?c=xu[o-i+Ms-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),x=new Float32Array(p*g*f),M=new Float32Array(m*g*f);for(let w=0;w<f;w++){let b=w%3*2/3-1,P=w>2?0:-1,I=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];y.set(I,_*g*w),x.set(d,p*g*w);let v=[w,w,w,w,w,w];M.set(v,m*g*w)}let A=new me;A.setAttribute("position",new Xt(y,_)),A.setAttribute("uv",new Xt(x,p)),A.setAttribute("faceIndex",new Xt(M,m)),t.push(A),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yu(i,t,e){let n=new ei(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wg(i,t,e){let n=new Float32Array(Bi),s=new C(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Mu(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Su(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function Xg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oc||c===Fc,h=c===Rs||c===Cs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ls(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ls(i));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,M=y.length;x<M;x+=3){let A=y[x+0],w=y[x+1],b=y[x+2];d.push(A,w,w,b,b,A)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){let A=x+0,w=x+1,b=x+2;d.push(A,w,w,b,b,A)}}else return;let p=new(ud(d)?qo:Xo)(d,1);p.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zg(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*c),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,f*c,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(f[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let m=0;for(let y=0;y<_;y++)m+=g[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $g(i,t){return i[0]-t[0]}function Kg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function jg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ke,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let B=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",B)};_!==void 0&&_.texture.dispose();let p=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],w=0;p===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let b=h.attributes.position.count*w,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let I=new Float32Array(b*P*4*g),v=new Wo(I,b,P,g);v.type=Bn,v.needsUpdate=!0;let E=w*4;for(let Z=0;Z<g;Z++){let U=x[Z],X=M[Z],F=A[Z],J=b*P*4*Z;for(let H=0;H<U.count;H++){let $=H*E;p===!0&&(o.fromBufferAttribute(U,H),I[J+$+0]=o.x,I[J+$+1]=o.y,I[J+$+2]=o.z,I[J+$+3]=0),m===!0&&(o.fromBufferAttribute(X,H),I[J+$+4]=o.x,I[J+$+5]=o.y,I[J+$+6]=o.z,I[J+$+7]=0),y===!0&&(o.fromBufferAttribute(F,H),I[J+$+8]=o.x,I[J+$+9]=o.y,I[J+$+10]=o.z,I[J+$+11]=F.itemSize===4?o.w:1)}}_={count:g,texture:v,size:new it(b,P)},r.set(h,_),h.addEventListener("dispose",B)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let p=0;for(let y=0;y<d.length;y++)p+=d[y];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let M=g[x];M[0]=x,M[1]=d[x]}g.sort(Kg);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort($g);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let M=a[x],A=M[0],w=M[1];A!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+x)!==_[A]&&h.setAttribute("morphTarget"+x,_[A]),p&&h.getAttribute("morphNormal"+x)!==p[A]&&h.setAttribute("morphNormal"+x,p[A]),s[x]=w,m+=w):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Qg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $o=class extends cn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Vi,h!==Vi&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=gi),n===void 0&&h===Ps&&(n=Hi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xe,this.minFilter=c!==void 0?c:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gd=new cn,xd=new $o(1,1);xd.compareFunction=hd;var _d=new Wo,vd=new Gc,yd=new Zo,bu=[],Eu=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Ne(e,n)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Ne(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Ne(e,n)}}function ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?xd:gd;e.setTexture2D(t||r,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vd,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yd,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_d,s)}function vx(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function yx(i,t){i.uniform1fv(this.addr,t)}function Mx(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Sx(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function bx(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Ex(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wx(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tx(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ax(i,t){i.uniform1iv(this.addr,t)}function Rx(i,t){i.uniform2iv(this.addr,t)}function Cx(i,t){i.uniform3iv(this.addr,t)}function Px(i,t){i.uniform4iv(this.addr,t)}function Ix(i,t){i.uniform1uiv(this.addr,t)}function Lx(i,t){i.uniform2uiv(this.addr,t)}function Ux(i,t){i.uniform3uiv(this.addr,t)}function Dx(i,t){i.uniform4uiv(this.addr,t)}function Nx(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gd,r[o])}function Ox(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vd,r[o])}function Fx(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yd,r[o])}function zx(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function Bx(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return Sx;case 35666:return bx;case 35674:return Ex;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Lx;case 36295:return Ux;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return zx}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vx(e.type)}},Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}},Zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function kx(i,t,e){let n=i.name,s=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),o=Rc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ru(e,l===void 0?new qc(a,i,t):new Yc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Zc(a),Ru(e,u)),e=u}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hx=37297,Vx=0;function Gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Wx(i){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(i),n;switch(t===e?n="":t===zo&&e===Fo?n="LinearDisplayP3ToLinearSRGB":t===Fo&&e===zo&&(n="LinearSRGBToLinearDisplayP3"),i){case Ei:case ga:return[n,"LinearTransferOETF"];case we:case Rl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gx(i.getShaderSource(t),o)}else return s}function Xx(i,t){let e=Wx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function qx(i,t){let e;switch(t){case Kf:e="Linear";break;case jf:e="Reinhard";break;case Qf:e="OptimizedCineon";break;case Tl:e="ACESFilmic";break;case ep:e="AgX";break;case np:e="Neutral";break;case tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Yx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ss).join(`
`)}function Zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ss(i){return i!==""}function Iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(Kx,Qx)}var jx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Qx(i,t){let e=Qt[t];if(e===void 0){let n=jx.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jc(e)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(t_,e_)}function e_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Du(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function i_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function r_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qu:t="ENVMAP_BLENDING_MULTIPLY";break;case Jf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function o_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function a_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=n_(e),l=i_(e),h=s_(e),u=r_(e),d=o_(e),f=e.isWebGL2?"":Yx(e),g=Zx(e),_=Jx(r),p=s.createProgram(),m,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ss).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ss).join(`
`),y.length>0&&(y+=`
`)):(m=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),y=[f,Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Qt.tonemapping_pars_fragment:"",e.toneMapping!==_i?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Xx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Jc(o),o=Iu(o,e),o=Lu(o,e),a=Jc(a),a=Iu(a,e),a=Lu(a,e),o=Uu(o),a=Uu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=x+m+o,A=x+y+a,w=Cu(s,s.VERTEX_SHADER,M),b=Cu(s,s.FRAGMENT_SHADER,A);s.attachShader(p,w),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function P(B){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(w).trim(),X=s.getShaderInfoLog(b).trim(),F=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,b);else{let H=Pu(s,w,"vertex"),$=Pu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Z+`
`+H+`
`+$)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(U===""||X==="")&&(J=!1);J&&(B.diagnostics={runnable:F,programLog:Z,vertexShader:{log:U,prefix:m},fragmentShader:{log:X,prefix:y}})}s.deleteShader(w),s.deleteShader(b),I=new Ts(s,p),v=$x(s,p)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,Hx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=b,this}var c_=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}};function l_(i,t,e,n,s,r,o){let a=new dr,c=new $c,l=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,E,B,Z,U){let X=Z.fog,F=U.geometry,J=v.isMeshStandardMaterial?Z.environment:null,H=(v.isMeshStandardMaterial?e:t).get(v.envMap||J),$=H&&H.mapping===ma?H.image.height:null,at=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,St=ct!==void 0?ct.length:0,Bt=0;F.morphAttributes.position!==void 0&&(Bt=1),F.morphAttributes.normal!==void 0&&(Bt=2),F.morphAttributes.color!==void 0&&(Bt=3);let W,st,Mt,Ct;if(at){let xe=zn[at];W=xe.vertexShader,st=xe.fragmentShader}else W=v.vertexShader,st=v.fragmentShader,c.update(v),Mt=c.getVertexShaderID(v),Ct=c.getFragmentShaderID(v);let tt=i.getRenderTarget(),et=U.isInstancedMesh===!0,Rt=U.isBatchedMesh===!0,Tt=!!v.map,L=!!v.matcap,ut=!!H,K=!!v.aoMap,lt=!!v.lightMap,Q=!!v.bumpMap,Et=!!v.normalMap,vt=!!v.displacementMap,bt=!!v.emissiveMap,Gt=!!v.metalnessMap,R=!!v.roughnessMap,S=v.anisotropy>0,Y=v.clearcoat>0,j=v.iridescence>0,rt=v.sheen>0,nt=v.transmission>0,qt=S&&!!v.anisotropyMap,kt=Y&&!!v.clearcoatMap,pt=Y&&!!v.clearcoatNormalMap,gt=Y&&!!v.clearcoatRoughnessMap,Yt=j&&!!v.iridescenceMap,dt=j&&!!v.iridescenceThicknessMap,Ie=rt&&!!v.sheenColorMap,ie=rt&&!!v.sheenRoughnessMap,Ot=!!v.specularMap,Pt=!!v.specularColorMap,It=!!v.specularIntensityMap,ae=nt&&!!v.transmissionMap,$t=nt&&!!v.thicknessMap,Se=!!v.gradientMap,N=!!v.alphaMap,xt=v.alphaTest>0,V=!!v.alphaHash,ft=!!v.extensions,yt=_i;v.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let oe={isWebGL2:u,shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:st,defines:v.defines,customVertexShaderID:Mt,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Rt,instancing:et,instancingColor:et&&U.instanceColor!==null,instancingMorph:et&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ei,alphaToCoverage:!!v.alphaToCoverage,map:Tt,matcap:L,envMap:ut,envMapMode:ut&&H.mapping,envMapCubeUVHeight:$,aoMap:K,lightMap:lt,bumpMap:Q,normalMap:Et,displacementMap:f&&vt,emissiveMap:bt,normalMapObjectSpace:Et&&v.normalMapType===dp,normalMapTangentSpace:Et&&v.normalMapType===ld,metalnessMap:Gt,roughnessMap:R,anisotropy:S,anisotropyMap:qt,clearcoat:Y,clearcoatMap:kt,clearcoatNormalMap:pt,clearcoatRoughnessMap:gt,iridescence:j,iridescenceMap:Yt,iridescenceThicknessMap:dt,sheen:rt,sheenColorMap:Ie,sheenRoughnessMap:ie,specularMap:Ot,specularColorMap:Pt,specularIntensityMap:It,transmission:nt,transmissionMap:ae,thicknessMap:$t,gradientMap:Se,opaque:v.transparent===!1&&v.blending===Es&&v.alphaToCoverage===!1,alphaMap:N,alphaTest:xt,alphaHash:V,combine:v.combine,mapUv:Tt&&p(v.map.channel),aoMapUv:K&&p(v.aoMap.channel),lightMapUv:lt&&p(v.lightMap.channel),bumpMapUv:Q&&p(v.bumpMap.channel),normalMapUv:Et&&p(v.normalMap.channel),displacementMapUv:vt&&p(v.displacementMap.channel),emissiveMapUv:bt&&p(v.emissiveMap.channel),metalnessMapUv:Gt&&p(v.metalnessMap.channel),roughnessMapUv:R&&p(v.roughnessMap.channel),anisotropyMapUv:qt&&p(v.anisotropyMap.channel),clearcoatMapUv:kt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:pt&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(v.sheenRoughnessMap.channel),specularMapUv:Ot&&p(v.specularMap.channel),specularColorMapUv:Pt&&p(v.specularColorMap.channel),specularIntensityMapUv:It&&p(v.specularIntensityMap.channel),transmissionMapUv:ae&&p(v.transmissionMap.channel),thicknessMapUv:$t&&p(v.thicknessMap.channel),alphaMapUv:N&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Et||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Tt||N),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Tt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Be,flipSided:v.side===He,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ft&&v.extensions.derivatives===!0,extensionFragDepth:ft&&v.extensions.fragDepth===!0,extensionDrawBuffers:ft&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ft&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ft&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)E.push(B),E.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(E,v),M(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function M(v,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.instancingMorph&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.normalMapObjectSpace&&a.enable(7),E.normalMapTangentSpace&&a.enable(8),E.clearcoat&&a.enable(9),E.iridescence&&a.enable(10),E.alphaTest&&a.enable(11),E.vertexColors&&a.enable(12),E.vertexAlphas&&a.enable(13),E.vertexUv1s&&a.enable(14),E.vertexUv2s&&a.enable(15),E.vertexUv3s&&a.enable(16),E.vertexTangents&&a.enable(17),E.anisotropy&&a.enable(18),E.alphaHash&&a.enable(19),E.batching&&a.enable(20),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),v.push(a.mask)}function A(v){let E=_[v.type],B;if(E){let Z=zn[E];B=$p.clone(Z.uniforms)}else B=v.uniforms;return B}function w(v,E){let B;for(let Z=0,U=h.length;Z<U;Z++){let X=h[Z];if(X.cacheKey===E){B=X,++B.usedTimes;break}}return B===void 0&&(B=new a_(i,E,v,r),h.push(B)),B}function b(v){if(--v.usedTimes===0){let E=h.indexOf(v);h[E]=h[h.length-1],h.pop(),v.destroy()}}function P(v){c.remove(v)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:A,acquireProgram:w,releaseProgram:b,releaseShaderCache:P,programs:h,dispose:I}}function h_(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function u_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||u_),n.length>1&&n.sort(d||Nu),s.length>1&&s.sort(d||Nu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function d_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Ft};break;case"SpotLight":e={position:new C,direction:new C,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m_=0;function g_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x_(i,t){let e=new f_,n=p_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,o=new he,a=new he;function c(h,u){let d=0,f=0,g=0;for(let B=0;B<9;B++)s.probe[B].set(0,0,0);let _=0,p=0,m=0,y=0,x=0,M=0,A=0,w=0,b=0,P=0,I=0;h.sort(g_);let v=u===!0?Math.PI:1;for(let B=0,Z=h.length;B<Z;B++){let U=h[B],X=U.color,F=U.intensity,J=U.distance,H=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=X.r*F*v,f+=X.g*F*v,g+=X.b*F*v;else if(U.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(U.sh.coefficients[$],F);I++}else if(U.isDirectionalLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity*v),U.castShadow){let at=U.shadow,ct=n.get(U);ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,s.directionalShadow[_]=ct,s.directionalShadowMap[_]=H,s.directionalShadowMatrix[_]=U.shadow.matrix,M++}s.directional[_]=$,_++}else if(U.isSpotLight){let $=e.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(X).multiplyScalar(F*v),$.distance=J,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,s.spot[m]=$;let at=U.shadow;if(U.map&&(s.spotLightMap[b]=U.map,b++,at.updateMatrices(U),U.castShadow&&P++),s.spotLightMatrix[m]=at.matrix,U.castShadow){let ct=n.get(U);ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,s.spotShadow[m]=ct,s.spotShadowMap[m]=H,w++}m++}else if(U.isRectAreaLight){let $=e.get(U);$.color.copy(X).multiplyScalar(F),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=$,y++}else if(U.isPointLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity*v),$.distance=U.distance,$.decay=U.decay,U.castShadow){let at=U.shadow,ct=n.get(U);ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,ct.shadowCameraNear=at.camera.near,ct.shadowCameraFar=at.camera.far,s.pointShadow[p]=ct,s.pointShadowMap[p]=H,s.pointShadowMatrix[p]=U.shadow.matrix,A++}s.point[p]=$,p++}else if(U.isHemisphereLight){let $=e.get(U);$.skyColor.copy(U.color).multiplyScalar(F*v),$.groundColor.copy(U.groundColor).multiplyScalar(F*v),s.hemi[x]=$,x++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let E=s.hash;(E.directionalLength!==_||E.pointLength!==p||E.spotLength!==m||E.rectAreaLength!==y||E.hemiLength!==x||E.numDirectionalShadows!==M||E.numPointShadows!==A||E.numSpotShadows!==w||E.numSpotMaps!==b||E.numLightProbes!==I)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=y,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=w+b-P,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=I,E.directionalLength=_,E.pointLength=p,E.spotLength=m,E.rectAreaLength=y,E.hemiLength=x,E.numDirectionalShadows=M,E.numPointShadows=A,E.numSpotShadows=w,E.numSpotMaps=b,E.numLightProbes=I,s.version=m_++)}function l(h,u){let d=0,f=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let M=h[y];if(M.isDirectionalLight){let A=s.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=s.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function Fu(i,t){let e=new x_(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function __(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Fu(i,t),e.set(r,[c])):o>=a.length?(c=new Fu(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var jc=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qc=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;function M_(i,t,e){let n=new fr,s=new it,r=new it,o=new ke,a=new jc({depthPacking:up}),c=new Qc,l={},h=e.maxTextureSize,u={[yi]:He,[He]:yi,[Be]:Be},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:v_,fragmentShader:y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Jt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let m=this.type;this.render=function(w,b,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let I=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),B=i.state;B.setBlending(xi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Z=m!==$n&&this.type===$n,U=m===$n&&this.type!==$n;for(let X=0,F=w.length;X<F;X++){let J=w[X],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();if(s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y)),H.map===null||Z===!0||U===!0){let ct=this.type!==$n?{minFilter:Xe,magFilter:Xe}:{};H.map!==null&&H.map.dispose(),H.map=new ei(s.x,s.y,ct),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let at=H.getViewportCount();for(let ct=0;ct<at;ct++){let St=H.getViewport(ct);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),B.viewport(o),H.updateMatrices(J,ct),n=H.getFrustum(),M(b,P,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===$n&&y(H,P),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,v,E)};function y(w,b){let P=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ei(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,P,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,P,f,_,null)}function x(w,b,P,I){let v=null,E=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)v=E;else if(v=P.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let B=v.uuid,Z=b.uuid,U=l[B];U===void 0&&(U={},l[B]=U);let X=U[Z];X===void 0&&(X=v.clone(),U[Z]=X,b.addEventListener("dispose",A)),v=X}if(v.visible=b.visible,v.wireframe=b.wireframe,I===$n?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:u[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=P}return v}function M(w,b,P,I,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===$n)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let Z=t.update(w),U=w.material;if(Array.isArray(U)){let X=Z.groups;for(let F=0,J=X.length;F<J;F++){let H=X[F],$=U[H.materialIndex];if($&&$.visible){let at=x(w,$,I,v);w.onBeforeShadow(i,w,b,P,Z,at,H),i.renderBufferDirect(P,null,Z,at,w,H),w.onAfterShadow(i,w,b,P,Z,at,H)}}}else if(U.visible){let X=x(w,U,I,v);w.onBeforeShadow(i,w,b,P,Z,X,null),i.renderBufferDirect(P,null,Z,X,w,null),w.onAfterShadow(i,w,b,P,Z,X,null)}}let B=w.children;for(let Z=0,U=B.length;Z<U;Z++)M(B[Z],b,P,I,v)}function A(w){w.target.removeEventListener("dispose",A);for(let P in l){let I=l[P],v=w.target.uuid;v in I&&(I[v].dispose(),delete I[v])}}}function S_(i,t,e){let n=e.isWebGL2;function s(){let N=!1,xt=new ke,V=null,ft=new ke(0,0,0,0);return{setMask:function(yt){V!==yt&&!N&&(i.colorMask(yt,yt,yt,yt),V=yt)},setLocked:function(yt){N=yt},setClear:function(yt,oe,xe,We,Mn){Mn===!0&&(yt*=We,oe*=We,xe*=We),xt.set(yt,oe,xe,We),ft.equals(xt)===!1&&(i.clearColor(yt,oe,xe,We),ft.copy(xt))},reset:function(){N=!1,V=null,ft.set(-1,0,0,0)}}}function r(){let N=!1,xt=null,V=null,ft=null;return{setTest:function(yt){yt?et(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(yt){xt!==yt&&!N&&(i.depthMask(yt),xt=yt)},setFunc:function(yt){if(V!==yt){switch(yt){case Vf:i.depthFunc(i.NEVER);break;case Gf:i.depthFunc(i.ALWAYS);break;case Wf:i.depthFunc(i.LESS);break;case Uo:i.depthFunc(i.LEQUAL);break;case Xf:i.depthFunc(i.EQUAL);break;case qf:i.depthFunc(i.GEQUAL);break;case Yf:i.depthFunc(i.GREATER);break;case Zf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=yt}},setLocked:function(yt){N=yt},setClear:function(yt){ft!==yt&&(i.clearDepth(yt),ft=yt)},reset:function(){N=!1,xt=null,V=null,ft=null}}}function o(){let N=!1,xt=null,V=null,ft=null,yt=null,oe=null,xe=null,We=null,Mn=null;return{setTest:function(_e){N||(_e?et(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(_e){xt!==_e&&!N&&(i.stencilMask(_e),xt=_e)},setFunc:function(_e,je,Fn){(V!==_e||ft!==je||yt!==Fn)&&(i.stencilFunc(_e,je,Fn),V=_e,ft=je,yt=Fn)},setOp:function(_e,je,Fn){(oe!==_e||xe!==je||We!==Fn)&&(i.stencilOp(_e,je,Fn),oe=_e,xe=je,We=Fn)},setLocked:function(_e){N=_e},setClear:function(_e){Mn!==_e&&(i.clearStencil(_e),Mn=_e)},reset:function(){N=!1,xt=null,V=null,ft=null,yt=null,oe=null,xe=null,We=null,Mn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],p=null,m=!1,y=null,x=null,M=null,A=null,w=null,b=null,P=null,I=new Ft(0,0,0),v=0,E=!1,B=null,Z=null,U=null,X=null,F=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(at)[1]),H=$>=1):at.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),H=$>=2);let ct=null,St={},Bt=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),st=new ke().fromArray(Bt),Mt=new ke().fromArray(W);function Ct(N,xt,V,ft){let yt=new Uint8Array(4),oe=i.createTexture();i.bindTexture(N,oe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<V;xe++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(xt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(xt+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return oe}let tt={};tt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(tt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),et(i.DEPTH_TEST),c.setFunc(Uo),vt(!1),bt(gh),et(i.CULL_FACE),Q(xi);function et(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function Rt(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Tt(N,xt){return f[N]!==xt?(i.bindFramebuffer(N,xt),f[N]=xt,n&&(N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xt)),!0):!1}function L(N,xt){let V=_,ft=!1;if(N){V=g.get(xt),V===void 0&&(V=[],g.set(xt,V));let yt=N.textures;if(V.length!==yt.length||V[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,xe=yt.length;oe<xe;oe++)V[oe]=i.COLOR_ATTACHMENT0+oe;V.length=yt.length,ft=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,ft=!0);if(ft)if(e.isWebGL2)i.drawBuffers(V);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(V);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ut(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let K={[zi]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};if(n)K[vh]=i.MIN,K[yh]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(K[vh]=N.MIN_EXT,K[yh]=N.MAX_EXT)}let lt={[Cf]:i.ZERO,[Pf]:i.ONE,[If]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[Nc]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(N,xt,V,ft,yt,oe,xe,We,Mn,_e){if(N===xi){m===!0&&(Rt(i.BLEND),m=!1);return}if(m===!1&&(et(i.BLEND),m=!0),N!==Tf){if(N!==y||_e!==E){if((x!==zi||w!==zi)&&(i.blendEquation(i.FUNC_ADD),x=zi,w=zi),_e)switch(N){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,A=null,b=null,P=null,I.set(0,0,0),v=0,y=N,E=_e}return}yt=yt||xt,oe=oe||V,xe=xe||ft,(xt!==x||yt!==w)&&(i.blendEquationSeparate(K[xt],K[yt]),x=xt,w=yt),(V!==M||ft!==A||oe!==b||xe!==P)&&(i.blendFuncSeparate(lt[V],lt[ft],lt[oe],lt[xe]),M=V,A=ft,b=oe,P=xe),(We.equals(I)===!1||Mn!==v)&&(i.blendColor(We.r,We.g,We.b,Mn),I.copy(We),v=Mn),y=N,E=!1}function Et(N,xt){N.side===Be?Rt(i.CULL_FACE):et(i.CULL_FACE);let V=N.side===He;xt&&(V=!V),vt(V),N.blending===Es&&N.transparent===!1?Q(xi):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);let ft=N.stencilWrite;l.setTest(ft),ft&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),R(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function bt(N){N!==Ef?(et(i.CULL_FACE),N!==Z&&(N===gh?i.cullFace(i.BACK):N===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),Z=N}function Gt(N){N!==U&&(H&&i.lineWidth(N),U=N)}function R(N,xt,V){N?(et(i.POLYGON_OFFSET_FILL),(X!==xt||F!==V)&&(i.polygonOffset(xt,V),X=xt,F=V)):Rt(i.POLYGON_OFFSET_FILL)}function S(N){N?et(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Y(N){N===void 0&&(N=i.TEXTURE0+J-1),ct!==N&&(i.activeTexture(N),ct=N)}function j(N,xt,V){V===void 0&&(ct===null?V=i.TEXTURE0+J-1:V=ct);let ft=St[V];ft===void 0&&(ft={type:void 0,texture:void 0},St[V]=ft),(ft.type!==N||ft.texture!==xt)&&(ct!==V&&(i.activeTexture(V),ct=V),i.bindTexture(N,xt||tt[N]),ft.type=N,ft.texture=xt)}function rt(){let N=St[ct];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(N){st.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),st.copy(N))}function It(N){Mt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Mt.copy(N))}function ae(N,xt){let V=u.get(xt);V===void 0&&(V=new WeakMap,u.set(xt,V));let ft=V.get(N);ft===void 0&&(ft=i.getUniformBlockIndex(xt,N.name),V.set(N,ft))}function $t(N,xt){let ft=u.get(xt).get(N);h.get(xt)!==ft&&(i.uniformBlockBinding(xt,ft,N.__bindingPointIndex),h.set(xt,ft))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ct=null,St={},f={},g=new WeakMap,_=[],p=null,m=!1,y=null,x=null,M=null,A=null,w=null,b=null,P=null,I=new Ft(0,0,0),v=0,E=!1,B=null,Z=null,U=null,X=null,F=null,st.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:et,disable:Rt,bindFramebuffer:Tt,drawBuffers:L,useProgram:ut,setBlending:Q,setMaterial:Et,setFlipSided:vt,setCullFace:bt,setLineWidth:Gt,setPolygonOffset:R,setScissorTest:S,activeTexture:Y,bindTexture:j,unbindTexture:rt,compressedTexImage2D:nt,compressedTexImage3D:qt,texImage2D:ie,texImage3D:Ot,updateUBOMapping:ae,uniformBlockBinding:$t,texStorage2D:dt,texStorage3D:Ie,texSubImage2D:kt,texSubImage3D:pt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Yt,scissor:Pt,viewport:It,reset:Se}}function b_(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,u=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return g?new OffscreenCanvas(R,S):Ho("canvas")}function p(R,S,Y,j){let rt=1,nt=Gt(R);if((nt.width>j||nt.height>j)&&(rt=j/Math.max(nt.width,nt.height)),rt<1||S===!0)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let qt=S?ko:Math.floor,kt=qt(rt*nt.width),pt=qt(rt*nt.height);d===void 0&&(d=_(kt,pt));let gt=Y?_(kt,pt):d;return gt.width=kt,gt.height=pt,gt.getContext("2d").drawImage(R,0,0,kt,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+kt+"x"+pt+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function m(R){let S=Gt(R);return Hc(S.width)&&Hc(S.height)}function y(R){return a?!1:R.wrapS!==xn||R.wrapT!==xn||R.minFilter!==Xe&&R.minFilter!==$e}function x(R,S){return R.generateMipmaps&&S&&R.minFilter!==Xe&&R.minFilter!==$e}function M(R){i.generateMipmap(R)}function A(R,S,Y,j,rt=!1){if(a===!1)return S;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let nt=S;if(S===i.RED&&(Y===i.FLOAT&&(nt=i.R32F),Y===i.HALF_FLOAT&&(nt=i.R16F),Y===i.UNSIGNED_BYTE&&(nt=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.R8UI),Y===i.UNSIGNED_SHORT&&(nt=i.R16UI),Y===i.UNSIGNED_INT&&(nt=i.R32UI),Y===i.BYTE&&(nt=i.R8I),Y===i.SHORT&&(nt=i.R16I),Y===i.INT&&(nt=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(nt=i.RG32F),Y===i.HALF_FLOAT&&(nt=i.RG16F),Y===i.UNSIGNED_BYTE&&(nt=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Y===i.UNSIGNED_INT&&(nt=i.RG32UI),Y===i.BYTE&&(nt=i.RG8I),Y===i.SHORT&&(nt=i.RG16I),Y===i.INT&&(nt=i.RG32I)),S===i.RGBA){let qt=rt?Oo:pe.getTransfer(j);Y===i.FLOAT&&(nt=i.RGBA32F),Y===i.HALF_FLOAT&&(nt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(nt=qt===ye?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function w(R,S,Y){return x(R,Y)===!0||R.isFramebufferTexture&&R.minFilter!==Xe&&R.minFilter!==$e?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function b(R){return R===Xe||R===Mh||R===Ys?i.NEAREST:i.LINEAR}function P(R){let S=R.target;S.removeEventListener("dispose",P),v(S),S.isVideoTexture&&u.delete(S)}function I(R){let S=R.target;S.removeEventListener("dispose",I),B(S)}function v(R){let S=n.get(R);if(S.__webglInit===void 0)return;let Y=R.source,j=f.get(Y);if(j){let rt=j[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&E(R),Object.keys(j).length===0&&f.delete(Y)}n.remove(R)}function E(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let Y=R.source,j=f.get(Y);delete j[S.__cacheKey],o.memory.textures--}function B(R){let S=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let rt=0;rt<S.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=R.textures;for(let j=0,rt=Y.length;j<rt;j++){let nt=n.get(Y[j]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(Y[j])}n.remove(R)}let Z=0;function U(){Z=0}function X(){let R=Z;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function F(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function J(R,S){let Y=n.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Y,R,S);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function H(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Mt(Y,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function $(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Mt(Y,R,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function at(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Ct(Y,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let ct={[ti]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},St={[Xe]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Bt={[fp]:i.NEVER,[vp]:i.ALWAYS,[pp]:i.LESS,[hd]:i.LEQUAL,[mp]:i.EQUAL,[_p]:i.GEQUAL,[gp]:i.GREATER,[xp]:i.NOTEQUAL};function W(R,S,Y){if(S.type===Bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===$e||S.magFilter===ja||S.magFilter===Ys||S.magFilter===jn||S.minFilter===$e||S.minFilter===ja||S.minFilter===Ys||S.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Y?(i.texParameteri(R,i.TEXTURE_WRAP_S,ct[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ct[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ct[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,St[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,St[S.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==xn||S.wrapT!==xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,b(S.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,b(S.minFilter)),S.minFilter!==Xe&&S.minFilter!==$e&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xe||S.minFilter!==Ys&&S.minFilter!==jn||S.type===Bn&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===lr&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function st(R,S){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P));let j=S.source,rt=f.get(j);rt===void 0&&(rt={},f.set(j,rt));let nt=F(S);if(nt!==R.__cacheKey){rt[nt]===void 0&&(rt[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[nt].usedTimes++;let qt=rt[R.__cacheKey];qt!==void 0&&(rt[R.__cacheKey].usedTimes--,qt.usedTimes===0&&E(S)),R.__cacheKey=nt,R.__webglTexture=rt[nt].texture}return Y}function Mt(R,S,Y){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let rt=st(R,S),nt=S.source;e.bindTexture(j,R.__webglTexture,i.TEXTURE0+Y);let qt=n.get(nt);if(nt.version!==qt.__version||rt===!0){e.activeTexture(i.TEXTURE0+Y);let kt=pe.getPrimaries(pe.workingColorSpace),pt=S.colorSpace===mi?null:pe.getPrimaries(S.colorSpace),gt=S.colorSpace===mi||kt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Yt=y(S)&&m(S.image)===!1,dt=p(S.image,Yt,!1,s.maxTextureSize);dt=bt(S,dt);let Ie=m(dt)||a,ie=r.convert(S.format,S.colorSpace),Ot=r.convert(S.type),Pt=A(S.internalFormat,ie,Ot,S.colorSpace,S.isVideoTexture);W(j,S,Ie);let It,ae=S.mipmaps,$t=a&&S.isVideoTexture!==!0&&Pt!==cd,Se=qt.__version===void 0||rt===!0,N=nt.dataReady,xt=w(S,dt,Ie);if(S.isDepthTexture)Pt=i.DEPTH_COMPONENT,a?S.type===Bn?Pt=i.DEPTH_COMPONENT32F:S.type===gi?Pt=i.DEPTH_COMPONENT24:S.type===Hi?Pt=i.DEPTH24_STENCIL8:Pt=i.DEPTH_COMPONENT16:S.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Vi&&Pt===i.DEPTH_COMPONENT&&S.type!==Al&&S.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=gi,Ot=r.convert(S.type)),S.format===Ps&&Pt===i.DEPTH_COMPONENT&&(Pt=i.DEPTH_STENCIL,S.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Hi,Ot=r.convert(S.type))),Se&&($t?e.texStorage2D(i.TEXTURE_2D,1,Pt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,dt.width,dt.height,0,ie,Ot,null));else if(S.isDataTexture)if(ae.length>0&&Ie){$t&&Se&&e.texStorage2D(i.TEXTURE_2D,xt,Pt,ae[0].width,ae[0].height);for(let V=0,ft=ae.length;V<ft;V++)It=ae[V],$t?N&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,It.width,It.height,ie,Ot,It.data):e.texImage2D(i.TEXTURE_2D,V,Pt,It.width,It.height,0,ie,Ot,It.data);S.generateMipmaps=!1}else $t?(Se&&e.texStorage2D(i.TEXTURE_2D,xt,Pt,dt.width,dt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,ie,Ot,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,dt.width,dt.height,0,ie,Ot,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$t&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Pt,ae[0].width,ae[0].height,dt.depth);for(let V=0,ft=ae.length;V<ft;V++)It=ae[V],S.format!==_n?ie!==null?$t?N&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,It.width,It.height,dt.depth,ie,It.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Pt,It.width,It.height,dt.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,It.width,It.height,dt.depth,ie,Ot,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,Pt,It.width,It.height,dt.depth,0,ie,Ot,It.data)}else{$t&&Se&&e.texStorage2D(i.TEXTURE_2D,xt,Pt,ae[0].width,ae[0].height);for(let V=0,ft=ae.length;V<ft;V++)It=ae[V],S.format!==_n?ie!==null?$t?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,It.width,It.height,ie,It.data):e.compressedTexImage2D(i.TEXTURE_2D,V,Pt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?N&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,It.width,It.height,ie,Ot,It.data):e.texImage2D(i.TEXTURE_2D,V,Pt,It.width,It.height,0,ie,Ot,It.data)}else if(S.isDataArrayTexture)$t?(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Pt,dt.width,dt.height,dt.depth),N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,ie,Ot,dt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,dt.width,dt.height,dt.depth,0,ie,Ot,dt.data);else if(S.isData3DTexture)$t?(Se&&e.texStorage3D(i.TEXTURE_3D,xt,Pt,dt.width,dt.height,dt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,ie,Ot,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,dt.width,dt.height,dt.depth,0,ie,Ot,dt.data);else if(S.isFramebufferTexture){if(Se)if($t)e.texStorage2D(i.TEXTURE_2D,xt,Pt,dt.width,dt.height);else{let V=dt.width,ft=dt.height;for(let yt=0;yt<xt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Pt,V,ft,0,ie,Ot,null),V>>=1,ft>>=1}}else if(ae.length>0&&Ie){if($t&&Se){let V=Gt(ae[0]);e.texStorage2D(i.TEXTURE_2D,xt,Pt,V.width,V.height)}for(let V=0,ft=ae.length;V<ft;V++)It=ae[V],$t?N&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,ie,Ot,It):e.texImage2D(i.TEXTURE_2D,V,Pt,ie,Ot,It);S.generateMipmaps=!1}else if($t){if(Se){let V=Gt(dt);e.texStorage2D(i.TEXTURE_2D,xt,Pt,V.width,V.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,Ot,dt)}else e.texImage2D(i.TEXTURE_2D,0,Pt,ie,Ot,dt);x(S,Ie)&&M(j),qt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ct(R,S,Y){if(S.image.length!==6)return;let j=st(R,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let nt=n.get(rt);if(rt.version!==nt.__version||j===!0){e.activeTexture(i.TEXTURE0+Y);let qt=pe.getPrimaries(pe.workingColorSpace),kt=S.colorSpace===mi?null:pe.getPrimaries(S.colorSpace),pt=S.colorSpace===mi||qt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,Yt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let V=0;V<6;V++)!gt&&!Yt?dt[V]=p(S.image[V],!1,!0,s.maxCubemapSize):dt[V]=Yt?S.image[V].image:S.image[V],dt[V]=bt(S,dt[V]);let Ie=dt[0],ie=m(Ie)||a,Ot=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),It=A(S.internalFormat,Ot,Pt,S.colorSpace),ae=a&&S.isVideoTexture!==!0,$t=nt.__version===void 0||j===!0,Se=rt.dataReady,N=w(S,Ie,ie);W(i.TEXTURE_CUBE_MAP,S,ie);let xt;if(gt){ae&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,N,It,Ie.width,Ie.height);for(let V=0;V<6;V++){xt=dt[V].mipmaps;for(let ft=0;ft<xt.length;ft++){let yt=xt[ft];S.format!==_n?Ot!==null?ae?Se&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft,0,0,yt.width,yt.height,Ot,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft,It,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Se&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft,0,0,yt.width,yt.height,Ot,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft,It,yt.width,yt.height,0,Ot,Pt,yt.data)}}}else{if(xt=S.mipmaps,ae&&$t){xt.length>0&&N++;let V=Gt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,N,It,V.width,V.height)}for(let V=0;V<6;V++)if(Yt){ae?Se&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,dt[V].width,dt[V].height,Ot,Pt,dt[V].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,It,dt[V].width,dt[V].height,0,Ot,Pt,dt[V].data);for(let ft=0;ft<xt.length;ft++){let oe=xt[ft].image[V].image;ae?Se&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft+1,0,0,oe.width,oe.height,Ot,Pt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft+1,It,oe.width,oe.height,0,Ot,Pt,oe.data)}}else{ae?Se&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Ot,Pt,dt[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,It,Ot,Pt,dt[V]);for(let ft=0;ft<xt.length;ft++){let yt=xt[ft];ae?Se&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft+1,0,0,Ot,Pt,yt.image[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ft+1,It,Ot,Pt,yt.image[V])}}}x(S,ie)&&M(i.TEXTURE_CUBE_MAP),nt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function tt(R,S,Y,j,rt,nt){let qt=r.convert(Y.format,Y.colorSpace),kt=r.convert(Y.type),pt=A(Y.internalFormat,qt,kt,Y.colorSpace);if(!n.get(S).__hasExternalTextures){let Yt=Math.max(1,S.width>>nt),dt=Math.max(1,S.height>>nt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,nt,pt,Yt,dt,S.depth,0,qt,kt,null):e.texImage2D(rt,nt,pt,Yt,dt,0,qt,kt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Et(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,rt,n.get(Y).__webglTexture,0,Q(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,rt,n.get(Y).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(R,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer&&!S.stencilBuffer){let j=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||Et(S)){let rt=S.depthTexture;rt&&rt.isDepthTexture&&(rt.type===Bn?j=i.DEPTH_COMPONENT32F:rt.type===gi&&(j=i.DEPTH_COMPONENT24));let nt=Q(S);Et(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,j,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,j,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(S.depthBuffer&&S.stencilBuffer){let j=Q(S);Y&&Et(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,S.width,S.height):Et(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let j=S.textures;for(let rt=0;rt<j.length;rt++){let nt=j[rt],qt=r.convert(nt.format,nt.colorSpace),kt=r.convert(nt.type),pt=A(nt.internalFormat,qt,kt,nt.colorSpace),gt=Q(S);Y&&Et(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,pt,S.width,S.height):Et(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let j=n.get(S.depthTexture).__webglTexture,rt=Q(S);if(S.depthTexture.format===Vi)Et(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Ps)Et(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Tt(R){let S=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Rt(S.__webglFramebuffer,R)}else if(Y){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]=i.createRenderbuffer(),et(S.__webglDepthbuffer[j],R,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),et(S.__webglDepthbuffer,R,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(R,S,Y){let j=n.get(R);S!==void 0&&tt(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Tt(R)}function ut(R){let S=R.texture,Y=n.get(R),j=n.get(S);R.addEventListener("dispose",I);let rt=R.textures,nt=R.isWebGLCubeRenderTarget===!0,qt=rt.length>1,kt=m(R)||a;if(qt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++),nt){Y.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(a&&S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[pt]=[];for(let gt=0;gt<S.mipmaps.length;gt++)Y.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else Y.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)Y.__webglFramebuffer[pt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(qt)if(s.drawBuffers)for(let pt=0,gt=rt.length;pt<gt;pt++){let Yt=n.get(rt[pt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&Et(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let gt=rt[pt];Y.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);let Yt=r.convert(gt.format,gt.colorSpace),dt=r.convert(gt.type),Ie=A(gt.internalFormat,Yt,dt,gt.colorSpace,R.isXRRenderTarget===!0),ie=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Ie,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),et(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),W(i.TEXTURE_CUBE_MAP,S,kt);for(let pt=0;pt<6;pt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)tt(Y.__webglFramebuffer[pt][gt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else tt(Y.__webglFramebuffer[pt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);x(S,kt)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let pt=0,gt=rt.length;pt<gt;pt++){let Yt=rt[pt],dt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),W(i.TEXTURE_2D,Yt,kt),tt(Y.__webglFramebuffer,R,Yt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),x(Yt,kt)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,j.__webglTexture),W(pt,S,kt),a&&S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)tt(Y.__webglFramebuffer[gt],R,S,i.COLOR_ATTACHMENT0,pt,gt);else tt(Y.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,pt,0);x(S,kt)&&M(pt),e.unbindTexture()}R.depthBuffer&&Tt(R)}function K(R){let S=m(R)||a,Y=R.textures;for(let j=0,rt=Y.length;j<rt;j++){let nt=Y[j];if(x(nt,S)){let qt=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,kt=n.get(nt).__webglTexture;e.bindTexture(qt,kt),M(qt),e.unbindTexture()}}}function lt(R){if(a&&R.samples>0&&Et(R)===!1){let S=R.textures,Y=R.width,j=R.height,rt=i.COLOR_BUFFER_BIT,nt=[],qt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(R),pt=S.length>1;if(pt)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){nt.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&nt.push(qt);let Yt=kt.__ignoreDepthValues!==void 0?kt.__ignoreDepthValues:!1;if(Yt===!1&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[gt]),Yt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[qt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[qt])),pt){let dt=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,Y,j,0,0,Y,j,rt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[gt]);let Yt=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}}function Q(R){return Math.min(s.maxSamples,R.samples)}function Et(R){let S=n.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(R){let S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function bt(R,S){let Y=R.colorSpace,j=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===kc||Y!==Ei&&Y!==mi&&(pe.getTransfer(Y)===ye?a===!1?t.has("EXT_sRGB")===!0&&j===_n?(R.format=kc,R.minFilter=$e,R.generateMipmaps=!1):S=Vo.sRGBToLinear(S):(j!==_n||rt!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Gt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=at,this.rebindTextures=L,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Et}function E_(i,t,e){let n=e.isWebGL2;function s(r,o=mi){let a,c=pe.getTransfer(o);if(r===vi)return i.UNSIGNED_BYTE;if(r===nd)return i.UNSIGNED_SHORT_4_4_4_4;if(r===id)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ip)return i.BYTE;if(r===sp)return i.SHORT;if(r===Al)return i.UNSIGNED_SHORT;if(r===ed)return i.INT;if(r===gi)return i.UNSIGNED_INT;if(r===Bn)return i.FLOAT;if(r===lr)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===rp)return i.ALPHA;if(r===_n)return i.RGBA;if(r===op)return i.LUMINANCE;if(r===ap)return i.LUMINANCE_ALPHA;if(r===Vi)return i.DEPTH_COMPONENT;if(r===Ps)return i.DEPTH_STENCIL;if(r===kc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===sd)return i.RED;if(r===rd)return i.RED_INTEGER;if(r===cp)return i.RG;if(r===od)return i.RG_INTEGER;if(r===ad)return i.RGBA_INTEGER;if(r===Qa||r===tc||r===ec||r===nc)if(c===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Qa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Qa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===tc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===nc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sh||r===bh||r===Eh||r===wh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Sh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Eh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Th||r===Ah)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Th)return c===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ah)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rh||r===Ch||r===Ph||r===Ih||r===Lh||r===Uh||r===Dh||r===Nh||r===Oh||r===Fh||r===zh||r===Bh||r===kh||r===Hh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Rh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ch)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ph)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ih)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Uh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Oh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hh)return c===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ic||r===Vh||r===Gh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ic)return c===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lp||r===Wh||r===Xh||r===qh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ic)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Wh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hi?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var tl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},se=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},w_={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,el=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new Ke({extensions:{fragDepth:!0},vertexShader:T_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Jt(new Gi(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},nl=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new el,p=e.getContextAttributes(),m=null,y=null,x=[],M=[],A=new it,w=null,b=new en;b.layers.enable(1),b.viewport=new ke;let P=new en;P.layers.enable(2),P.viewport=new ke;let I=[b,P],v=new tl;v.layers.enable(1),v.layers.enable(2);let E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=x[W];return st===void 0&&(st=new rr,x[W]=st),st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=x[W];return st===void 0&&(st=new rr,x[W]=st),st.getGripSpace()},this.getHand=function(W){let st=x[W];return st===void 0&&(st=new rr,x[W]=st),st.getHandSpace()};function Z(W){let st=M.indexOf(W.inputSource);if(st===-1)return;let Mt=x[st];Mt!==void 0&&(Mt.update(W.inputSource,W.frame,l||o),Mt.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let W=0;W<x.length;W++){let st=M[W];st!==null&&(M[W]=null,x[W].disconnect(st))}E=null,B=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,y=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:s.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ei(f.framebufferWidth,f.framebufferHeight,{format:_n,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,Mt=null,Ct=null;p.depth&&(Ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?Ps:Vi,Mt=p.stencil?Hi:gi);let tt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ei(d.textureWidth,d.textureHeight,{format:_n,type:vi,depthTexture:new $o(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let et=t.properties.get(y);et.__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function X(W){for(let st=0;st<W.removed.length;st++){let Mt=W.removed[st],Ct=M.indexOf(Mt);Ct>=0&&(M[Ct]=null,x[Ct].disconnect(Mt))}for(let st=0;st<W.added.length;st++){let Mt=W.added[st],Ct=M.indexOf(Mt);if(Ct===-1){for(let et=0;et<x.length;et++)if(et>=M.length){M.push(Mt),Ct=et;break}else if(M[et]===null){M[et]=Mt,Ct=et;break}if(Ct===-1)break}let tt=x[Ct];tt&&tt.connect(Mt)}}let F=new C,J=new C;function H(W,st,Mt){F.setFromMatrixPosition(st.matrixWorld),J.setFromMatrixPosition(Mt.matrixWorld);let Ct=F.distanceTo(J),tt=st.projectionMatrix.elements,et=Mt.projectionMatrix.elements,Rt=tt[14]/(tt[10]-1),Tt=tt[14]/(tt[10]+1),L=(tt[9]+1)/tt[5],ut=(tt[9]-1)/tt[5],K=(tt[8]-1)/tt[0],lt=(et[8]+1)/et[0],Q=Rt*K,Et=Rt*lt,vt=Ct/(-K+lt),bt=vt*-K;st.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(bt),W.translateZ(vt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let Gt=Rt+vt,R=Tt+vt,S=Q-bt,Y=Et+(Ct-bt),j=L*Tt/R*Gt,rt=ut*Tt/R*Gt;W.projectionMatrix.makePerspective(S,Y,j,rt,Gt,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function $(W,st){st===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;_.texture!==null&&(W.near=_.depthNear,W.far=_.depthFar),v.near=P.near=b.near=W.near,v.far=P.far=b.far=W.far,(E!==v.near||B!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,B=v.far,b.near=E,b.far=B,P.near=E,P.far=B,b.updateProjectionMatrix(),P.updateProjectionMatrix(),W.updateProjectionMatrix());let st=W.parent,Mt=v.cameras;$(v,st);for(let Ct=0;Ct<Mt.length;Ct++)$(Mt[Ct],st);Mt.length===2?H(v,b,P):v.projectionMatrix.copy(b.projectionMatrix),at(W,v,st)};function at(W,st,Mt){Mt===null?W.matrix.copy(st.matrixWorld):(W.matrix.copy(Mt.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=hr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null};let ct=null;function St(W,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ct=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,Ct=!0);for(let et=0;et<Mt.length;et++){let Rt=Mt[et],Tt=null;if(f!==null)Tt=f.getViewport(Rt);else{let ut=u.getViewSubImage(d,Rt);Tt=ut.viewport,et===0&&(t.setRenderTargetTextures(y,ut.colorTexture,d.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(y))}let L=I[et];L===void 0&&(L=new en,L.layers.enable(et),L.viewport=new ke,I[et]=L),L.matrix.fromArray(Rt.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(Rt.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),et===0&&(v.matrix.copy(L.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Ct===!0&&v.cameras.push(L)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")){let et=u.getDepthInformation(Mt[0]);et&&et.isValid&&et.texture&&_.init(t,et,s.renderState)}}for(let Mt=0;Mt<x.length;Mt++){let Ct=M[Mt],tt=x[Mt];Ct!==null&&tt!==void 0&&tt.update(Ct,st,l||o)}_.render(t,v),ct&&ct(W,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Bt=new md;Bt.setAnimationLoop(St),this.setAnimationLoop=function(W){ct=W},this.dispose=function(){}}},Oi=new wn,R_=new he;function C_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,pd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===He&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===He&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),x=y.envMap,M=y.envMapRotation;if(x&&(p.envMap.value=x,Oi.copy(M),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),p.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(Oi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let A=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*A,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P_(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let M=x.program;n.uniformBlockBinding(y,M)}function l(y,x){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",p));let A=x.program;n.updateUBOMapping(y,A);let w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let x=u();y.__bindingPointIndex=x;let M=i.createBuffer(),A=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,b=M.length;w<b;w++){let P=Array.isArray(M[w])?M[w]:[M[w]];for(let I=0,v=P.length;I<v;I++){let E=P[I];if(f(E,w,I,A)===!0){let B=E.__offset,Z=Array.isArray(E.value)?E.value:[E.value],U=0;for(let X=0;X<Z.length;X++){let F=Z[X],J=_(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,B+U,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,U),U+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,M,A){let w=y.value,b=x+"_"+M;if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:A[b]=w.clone(),!0;{let P=A[b];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[b]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(y){let x=y.uniforms,M=0,A=16;for(let b=0,P=x.length;b<P;b++){let I=Array.isArray(x[b])?x[b]:[x[b]];for(let v=0,E=I.length;v<E;v++){let B=I[v],Z=Array.isArray(B.value)?B.value:[B.value];for(let U=0,X=Z.length;U<X;U++){let F=Z[U],J=_(F),H=M%A;H!==0&&A-H<J.boundary&&(M+=A-H),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=J.storage}}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){let x=y.target;x.removeEventListener("dispose",p);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var pr=class{constructor(t={}){let{canvas:e=Dp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this._useLegacyLights=!1,this.toneMapping=_i,this.toneMappingExposure=1;let x=this,M=!1,A=0,w=0,b=null,P=-1,I=null,v=new ke,E=new ke,B=null,Z=new Ft(0),U=0,X=e.width,F=e.height,J=1,H=null,$=null,at=new ke(0,0,X,F),ct=new ke(0,0,X,F),St=!1,Bt=new fr,W=!1,st=!1,Mt=null,Ct=new he,tt=new it,et=new C,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Tt(){return b===null?J:1}let L=n;function ut(T,O){for(let G=0;G<T.length;G++){let q=T[G],k=e.getContext(q,O);if(k!==null)return k}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){let O=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&O.shift(),L=ut(O,T),L===null)throw ut(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let K,lt,Q,Et,vt,bt,Gt,R,S,Y,j,rt,nt,qt,kt,pt,gt,Yt,dt,Ie,ie,Ot,Pt,It;function ae(){K=new qg(L),lt=new kg(L,K,t),K.init(lt),Ot=new E_(L,K,lt),Q=new S_(L,K,lt),Et=new Jg(L),vt=new h_,bt=new b_(L,K,Q,vt,lt,Ot,Et),Gt=new Vg(x),R=new Xg(x),S=new em(L,lt),Pt=new zg(L,K,S,lt),Y=new Yg(L,S,Et,Pt),j=new Qg(L,Y,S,Et),dt=new jg(L,lt,bt),pt=new Hg(vt),rt=new l_(x,Gt,R,K,lt,Pt,pt),nt=new C_(x,vt),qt=new d_,kt=new __(K,lt),Yt=new Fg(x,Gt,R,Q,j,d,c),gt=new M_(x,j,lt),It=new P_(L,Et,lt,Q),Ie=new Bg(L,K,Et,lt),ie=new Zg(L,K,Et,lt),Et.programs=rt.programs,x.capabilities=lt,x.extensions=K,x.properties=vt,x.renderLists=qt,x.shadowMap=gt,x.state=Q,x.info=Et}ae();let $t=new nl(x,L);this.xr=$t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=K.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=K.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(X,F,!1))},this.getSize=function(T){return T.set(X,F)},this.setSize=function(T,O,G=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,F=O,e.width=Math.floor(T*J),e.height=Math.floor(O*J),G===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(X*J,F*J).floor()},this.setDrawingBufferSize=function(T,O,G){X=T,F=O,J=G,e.width=Math.floor(T*G),e.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(v)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,O,G,q){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,O,G,q),Q.viewport(v.copy(at).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(ct)},this.setScissor=function(T,O,G,q){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,O,G,q),Q.scissor(E.copy(ct).multiplyScalar(J).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){Q.setScissorTest(St=T)},this.setOpaqueSort=function(T){H=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(T=!0,O=!0,G=!0){let q=0;if(T){let k=!1;if(b!==null){let wt=b.texture.format;k=wt===ad||wt===od||wt===rd}if(k){let wt=b.texture.type,Lt=wt===vi||wt===gi||wt===Al||wt===Hi||wt===nd||wt===id,Ht=Yt.getClearColor(),Wt=Yt.getClearAlpha(),ne=Ht.r,Zt=Ht.g,Kt=Ht.b;Lt?(f[0]=ne,f[1]=Zt,f[2]=Kt,f[3]=Wt,L.clearBufferuiv(L.COLOR,0,f)):(g[0]=ne,g[1]=Zt,g[2]=Kt,g[3]=Wt,L.clearBufferiv(L.COLOR,0,g))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),G&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),qt.dispose(),kt.dispose(),vt.dispose(),Gt.dispose(),R.dispose(),j.dispose(),Pt.dispose(),It.dispose(),rt.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",Mn),$t.removeEventListener("sessionend",_e),Mt&&(Mt.dispose(),Mt=null),je.stop()};function Se(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=Et.autoReset,O=gt.enabled,G=gt.autoUpdate,q=gt.needsUpdate,k=gt.type;ae(),Et.autoReset=T,gt.enabled=O,gt.autoUpdate=G,gt.needsUpdate=q,gt.type=k}function xt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function V(T){let O=T.target;O.removeEventListener("dispose",V),ft(O)}function ft(T){yt(T),vt.remove(T)}function yt(T){let O=vt.get(T).programs;O!==void 0&&(O.forEach(function(G){rt.releaseProgram(G)}),T.isShaderMaterial&&rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,q,k,wt){O===null&&(O=Rt);let Lt=k.isMesh&&k.matrixWorld.determinant()<0,Ht=yf(T,O,G,q,k);Q.setMaterial(q,Lt);let Wt=G.index,ne=1;if(q.wireframe===!0){if(Wt=Y.getWireframeAttribute(G),Wt===void 0)return;ne=2}let Zt=G.drawRange,Kt=G.attributes.position,Ce=Zt.start*ne,pn=(Zt.start+Zt.count)*ne;wt!==null&&(Ce=Math.max(Ce,wt.start*ne),pn=Math.min(pn,(wt.start+wt.count)*ne)),Wt!==null?(Ce=Math.max(Ce,0),pn=Math.min(pn,Wt.count)):Kt!=null&&(Ce=Math.max(Ce,0),pn=Math.min(pn,Kt.count));let Fe=pn-Ce;if(Fe<0||Fe===1/0)return;Pt.setup(k,q,Ht,G,Wt);let Wn,Ae=Ie;if(Wt!==null&&(Wn=S.get(Wt),Ae=ie,Ae.setIndex(Wn)),k.isMesh)q.wireframe===!0?(Q.setLineWidth(q.wireframeLinewidth*Tt()),Ae.setMode(L.LINES)):Ae.setMode(L.TRIANGLES);else if(k.isLine){let jt=q.linewidth;jt===void 0&&(jt=1),Q.setLineWidth(jt*Tt()),k.isLineSegments?Ae.setMode(L.LINES):k.isLineLoop?Ae.setMode(L.LINE_LOOP):Ae.setMode(L.LINE_STRIP)}else k.isPoints?Ae.setMode(L.POINTS):k.isSprite&&Ae.setMode(L.TRIANGLES);if(k.isBatchedMesh)Ae.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)Ae.renderInstances(Ce,Fe,k.count);else if(G.isInstancedBufferGeometry){let jt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Za=Math.min(G.instanceCount,jt);Ae.renderInstances(Ce,Fe,Za)}else Ae.render(Ce,Fe)};function oe(T,O,G){T.transparent===!0&&T.side===Be&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,to(T,O,G),T.side=yi,T.needsUpdate=!0,to(T,O,G),T.side=Be):to(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=kt.get(G),p.init(),y.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(x._useLegacyLights);let q=new Set;return T.traverse(function(k){let wt=k.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let Ht=wt[Lt];oe(Ht,G,k),q.add(Ht)}else oe(wt,G,k),q.add(wt)}),y.pop(),p=null,q},this.compileAsync=function(T,O,G=null){let q=this.compile(T,O,G);return new Promise(k=>{function wt(){if(q.forEach(function(Lt){vt.get(Lt).currentProgram.isReady()&&q.delete(Lt)}),q.size===0){k(T);return}setTimeout(wt,10)}K.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let xe=null;function We(T){xe&&xe(T)}function Mn(){je.stop()}function _e(){je.start()}let je=new md;je.setAnimationLoop(We),typeof self!="undefined"&&je.setContext(self),this.setAnimationLoop=function(T){xe=T,$t.setAnimationLoop(T),T===null?je.stop():je.start()},$t.addEventListener("sessionstart",Mn),$t.addEventListener("sessionend",_e),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(O),O=$t.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,b),p=kt.get(T,y.length),p.init(),y.push(p),Ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Bt.setFromProjectionMatrix(Ct),st=this.localClippingEnabled,W=pt.init(this.clippingPlanes,st),_=qt.get(T,m.length),_.init(),m.push(_),Fn(T,O,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(H,$),this.info.render.frame++,W===!0&&pt.beginShadows();let G=p.state.shadowsArray;if(gt.render(G,T,O),W===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),($t.enabled===!1||$t.isPresenting===!1||$t.hasDepthSensing()===!1)&&Yt.render(_,T),p.setupLights(x._useLegacyLights),O.isArrayCamera){let q=O.cameras;for(let k=0,wt=q.length;k<wt;k++){let Lt=q[k];hh(_,T,Lt,Lt.viewport)}}else hh(_,T,O);b!==null&&(bt.updateMultisampleRenderTarget(b),bt.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(x,T,O),Pt.resetDefaultState(),P=-1,I=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Fn(T,O,G,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Bt.intersectsSprite(T)){q&&et.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let Lt=j.update(T),Ht=T.material;Ht.visible&&_.push(T,Lt,Ht,G,et.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Bt.intersectsObject(T))){let Lt=j.update(T),Ht=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),et.copy(T.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),et.copy(Lt.boundingSphere.center)),et.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ht)){let Wt=Lt.groups;for(let ne=0,Zt=Wt.length;ne<Zt;ne++){let Kt=Wt[ne],Ce=Ht[Kt.materialIndex];Ce&&Ce.visible&&_.push(T,Lt,Ce,G,et.z,Kt)}}else Ht.visible&&_.push(T,Lt,Ht,G,et.z,null)}}let wt=T.children;for(let Lt=0,Ht=wt.length;Lt<Ht;Lt++)Fn(wt[Lt],O,G,q)}function hh(T,O,G,q){let k=T.opaque,wt=T.transmissive,Lt=T.transparent;p.setupLightsView(G),W===!0&&pt.setGlobalState(x.clippingPlanes,G),wt.length>0&&vf(k,wt,O,G),q&&Q.viewport(v.copy(q)),k.length>0&&Qr(k,O,G),wt.length>0&&Qr(wt,O,G),Lt.length>0&&Qr(Lt,O,G),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function vf(T,O,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let wt=lt.isWebGL2;Mt===null&&(Mt=new ei(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?lr:vi,minFilter:jn,samples:wt?4:0})),x.getDrawingBufferSize(tt),wt?Mt.setSize(tt.x,tt.y):Mt.setSize(ko(tt.x),ko(tt.y));let Lt=x.getRenderTarget();x.setRenderTarget(Mt),x.getClearColor(Z),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let Ht=x.toneMapping;x.toneMapping=_i,Qr(T,G,q),bt.updateMultisampleRenderTarget(Mt),bt.updateRenderTargetMipmap(Mt);let Wt=!1;for(let ne=0,Zt=O.length;ne<Zt;ne++){let Kt=O[ne],Ce=Kt.object,pn=Kt.geometry,Fe=Kt.material,Wn=Kt.group;if(Fe.side===Be&&Ce.layers.test(q.layers)){let Ae=Fe.side;Fe.side=He,Fe.needsUpdate=!0,uh(Ce,G,q,pn,Fe,Wn),Fe.side=Ae,Fe.needsUpdate=!0,Wt=!0}}Wt===!0&&(bt.updateMultisampleRenderTarget(Mt),bt.updateRenderTargetMipmap(Mt)),x.setRenderTarget(Lt),x.setClearColor(Z,U),x.toneMapping=Ht}function Qr(T,O,G){let q=O.isScene===!0?O.overrideMaterial:null;for(let k=0,wt=T.length;k<wt;k++){let Lt=T[k],Ht=Lt.object,Wt=Lt.geometry,ne=q===null?Lt.material:q,Zt=Lt.group;Ht.layers.test(G.layers)&&uh(Ht,O,G,Wt,ne,Zt)}}function uh(T,O,G,q,k,wt){T.onBeforeRender(x,O,G,q,k,wt),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(x,O,G,q,T,wt),k.transparent===!0&&k.side===Be&&k.forceSinglePass===!1?(k.side=He,k.needsUpdate=!0,x.renderBufferDirect(G,O,q,k,T,wt),k.side=yi,k.needsUpdate=!0,x.renderBufferDirect(G,O,q,k,T,wt),k.side=Be):x.renderBufferDirect(G,O,q,k,T,wt),T.onAfterRender(x,O,G,q,k,wt)}function to(T,O,G){O.isScene!==!0&&(O=Rt);let q=vt.get(T),k=p.state.lights,wt=p.state.shadowsArray,Lt=k.state.version,Ht=rt.getParameters(T,k.state,wt,O,G),Wt=rt.getProgramCacheKey(Ht),ne=q.programs;q.environment=T.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(T.isMeshStandardMaterial?R:Gt).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,ne===void 0&&(T.addEventListener("dispose",V),ne=new Map,q.programs=ne);let Zt=ne.get(Wt);if(Zt!==void 0){if(q.currentProgram===Zt&&q.lightsStateVersion===Lt)return fh(T,Ht),Zt}else Ht.uniforms=rt.getUniforms(T),T.onBuild(G,Ht,x),T.onBeforeCompile(Ht,x),Zt=rt.acquireProgram(Ht,Wt),ne.set(Wt,Zt),q.uniforms=Ht.uniforms;let Kt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Kt.clippingPlanes=pt.uniform),fh(T,Ht),q.needsLights=Sf(T),q.lightsStateVersion=Lt,q.needsLights&&(Kt.ambientLightColor.value=k.state.ambient,Kt.lightProbe.value=k.state.probe,Kt.directionalLights.value=k.state.directional,Kt.directionalLightShadows.value=k.state.directionalShadow,Kt.spotLights.value=k.state.spot,Kt.spotLightShadows.value=k.state.spotShadow,Kt.rectAreaLights.value=k.state.rectArea,Kt.ltc_1.value=k.state.rectAreaLTC1,Kt.ltc_2.value=k.state.rectAreaLTC2,Kt.pointLights.value=k.state.point,Kt.pointLightShadows.value=k.state.pointShadow,Kt.hemisphereLights.value=k.state.hemi,Kt.directionalShadowMap.value=k.state.directionalShadowMap,Kt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Kt.spotShadowMap.value=k.state.spotShadowMap,Kt.spotLightMatrix.value=k.state.spotLightMatrix,Kt.spotLightMap.value=k.state.spotLightMap,Kt.pointShadowMap.value=k.state.pointShadowMap,Kt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Zt,q.uniformsList=null,Zt}function dh(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ts.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function fh(T,O){let G=vt.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function yf(T,O,G,q,k){O.isScene!==!0&&(O=Rt),bt.resetTextureUnits();let wt=O.fog,Lt=q.isMeshStandardMaterial?O.environment:null,Ht=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ei,Wt=(q.isMeshStandardMaterial?R:Gt).get(q.envMap||Lt),ne=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Zt=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Kt=!!G.morphAttributes.position,Ce=!!G.morphAttributes.normal,pn=!!G.morphAttributes.color,Fe=_i;q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Fe=x.toneMapping);let Wn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ae=Wn!==void 0?Wn.length:0,jt=vt.get(q),Za=p.state.lights;if(W===!0&&(st===!0||T!==I)){let Sn=T===I&&q.id===P;pt.setState(q,T,Sn)}let be=!1;q.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Za.state.version||jt.outputColorSpace!==Ht||k.isBatchedMesh&&jt.batching===!1||!k.isBatchedMesh&&jt.batching===!0||k.isInstancedMesh&&jt.instancing===!1||!k.isInstancedMesh&&jt.instancing===!0||k.isSkinnedMesh&&jt.skinning===!1||!k.isSkinnedMesh&&jt.skinning===!0||k.isInstancedMesh&&jt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&jt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&jt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&jt.instancingMorph===!1&&k.morphTexture!==null||jt.envMap!==Wt||q.fog===!0&&jt.fog!==wt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==pt.numPlanes||jt.numIntersection!==pt.numIntersection)||jt.vertexAlphas!==ne||jt.vertexTangents!==Zt||jt.morphTargets!==Kt||jt.morphNormals!==Ce||jt.morphColors!==pn||jt.toneMapping!==Fe||lt.isWebGL2===!0&&jt.morphTargetsCount!==Ae)&&(be=!0):(be=!0,jt.__version=q.version);let Ci=jt.currentProgram;be===!0&&(Ci=to(q,O,k));let ph=!1,qs=!1,Ja=!1,Ye=Ci.getUniforms(),Pi=jt.uniforms;if(Q.useProgram(Ci.program)&&(ph=!0,qs=!0,Ja=!0),q.id!==P&&(P=q.id,qs=!0),ph||I!==T){Ye.setValue(L,"projectionMatrix",T.projectionMatrix),Ye.setValue(L,"viewMatrix",T.matrixWorldInverse);let Sn=Ye.map.cameraPosition;Sn!==void 0&&Sn.setValue(L,et.setFromMatrixPosition(T.matrixWorld)),lt.logarithmicDepthBuffer&&Ye.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ye.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,qs=!0,Ja=!0)}if(k.isSkinnedMesh){Ye.setOptional(L,k,"bindMatrix"),Ye.setOptional(L,k,"bindMatrixInverse");let Sn=k.skeleton;Sn&&(lt.floatVertexTextures?(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ye.setValue(L,"boneTexture",Sn.boneTexture,bt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(Ye.setOptional(L,k,"batchingTexture"),Ye.setValue(L,"batchingTexture",k._matricesTexture,bt));let $a=G.morphAttributes;if(($a.position!==void 0||$a.normal!==void 0||$a.color!==void 0&&lt.isWebGL2===!0)&&dt.update(k,G,Ci),(qs||jt.receiveShadow!==k.receiveShadow)&&(jt.receiveShadow=k.receiveShadow,Ye.setValue(L,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Pi.envMap.value=Wt,Pi.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),qs&&(Ye.setValue(L,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&Mf(Pi,Ja),wt&&q.fog===!0&&nt.refreshFogUniforms(Pi,wt),nt.refreshMaterialUniforms(Pi,q,J,F,Mt),Ts.upload(L,dh(jt),Pi,bt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ts.upload(L,dh(jt),Pi,bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ye.setValue(L,"center",k.center),Ye.setValue(L,"modelViewMatrix",k.modelViewMatrix),Ye.setValue(L,"normalMatrix",k.normalMatrix),Ye.setValue(L,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Sn=q.uniformsGroups;for(let Ka=0,bf=Sn.length;Ka<bf;Ka++)if(lt.isWebGL2){let mh=Sn[Ka];It.update(mh,Ci),It.bind(mh,Ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ci}function Mf(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Sf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,O,G){vt.get(T.texture).__webglTexture=O,vt.get(T.depthTexture).__webglTexture=G;let q=vt.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let G=vt.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,G=0){b=T,A=O,w=G;let q=!0,k=null,wt=!1,Lt=!1;if(T){let Wt=vt.get(T);Wt.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(L.FRAMEBUFFER,null),q=!1):Wt.__webglFramebuffer===void 0?bt.setupRenderTarget(T):Wt.__hasExternalTextures&&bt.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);let ne=T.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Lt=!0);let Zt=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?k=Zt[O][G]:k=Zt[O],wt=!0):lt.isWebGL2&&T.samples>0&&bt.useMultisampledRTT(T)===!1?k=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?k=Zt[G]:k=Zt,v.copy(T.viewport),E.copy(T.scissor),B=T.scissorTest}else v.copy(at).multiplyScalar(J).floor(),E.copy(ct).multiplyScalar(J).floor(),B=St;if(Q.bindFramebuffer(L.FRAMEBUFFER,k)&&lt.drawBuffers&&q&&Q.drawBuffers(T,k),Q.viewport(v),Q.scissor(E),Q.setScissorTest(B),wt){let Wt=vt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Wt.__webglTexture,G)}else if(Lt){let Wt=vt.get(T.texture),ne=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,G||0,ne)}P=-1},this.readRenderTargetPixels=function(T,O,G,q,k,wt,Lt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht){Q.bindFramebuffer(L.FRAMEBUFFER,Ht);try{let Wt=T.texture,ne=Wt.format,Zt=Wt.type;if(ne!==_n&&Ot.convert(ne)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=Zt===lr&&(K.has("EXT_color_buffer_half_float")||lt.isWebGL2&&K.has("EXT_color_buffer_float"));if(Zt!==vi&&Ot.convert(Zt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===Bn&&(lt.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&G>=0&&G<=T.height-k&&L.readPixels(O,G,q,k,Ot.convert(ne),Ot.convert(Zt),wt)}finally{let Wt=b!==null?vt.get(b).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(T,O,G=0){let q=Math.pow(2,-G),k=Math.floor(O.image.width*q),wt=Math.floor(O.image.height*q);bt.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,T.x,T.y,k,wt),Q.unbindTexture()},this.copyTextureToTexture=function(T,O,G,q=0){let k=O.image.width,wt=O.image.height,Lt=Ot.convert(G.format),Ht=Ot.convert(G.type);bt.setTexture2D(G,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment),O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,q,T.x,T.y,k,wt,Lt,Ht,O.image.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,q,T.x,T.y,O.mipmaps[0].width,O.mipmaps[0].height,Lt,O.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,q,T.x,T.y,Lt,Ht,O.image),q===0&&G.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(T,O,G,q,k=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let wt=Math.round(T.max.x-T.min.x),Lt=Math.round(T.max.y-T.min.y),Ht=T.max.z-T.min.z+1,Wt=Ot.convert(q.format),ne=Ot.convert(q.type),Zt;if(q.isData3DTexture)bt.setTexture3D(q,0),Zt=L.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)bt.setTexture2DArray(q,0),Zt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);let Kt=L.getParameter(L.UNPACK_ROW_LENGTH),Ce=L.getParameter(L.UNPACK_IMAGE_HEIGHT),pn=L.getParameter(L.UNPACK_SKIP_PIXELS),Fe=L.getParameter(L.UNPACK_SKIP_ROWS),Wn=L.getParameter(L.UNPACK_SKIP_IMAGES),Ae=G.isCompressedTexture?G.mipmaps[k]:G.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,T.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,T.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,T.min.z),G.isDataTexture||G.isData3DTexture?L.texSubImage3D(Zt,k,O.x,O.y,O.z,wt,Lt,Ht,Wt,ne,Ae.data):q.isCompressedArrayTexture?L.compressedTexSubImage3D(Zt,k,O.x,O.y,O.z,wt,Lt,Ht,Wt,Ae.data):L.texSubImage3D(Zt,k,O.x,O.y,O.z,wt,Lt,Ht,Wt,ne,Ae),L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ce),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wn),k===0&&q.generateMipmaps&&L.generateMipmap(Zt),Q.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?bt.setTextureCube(T,0):T.isData3DTexture?bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?bt.setTexture2DArray(T,0):bt.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){A=0,w=0,b=null,Q.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Rl?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===ga?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},il=class extends pr{};il.prototype.isWebGL1Renderer=!0;var Ko=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mr=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dd("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qe=new C,gr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bi=class extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gs,js=new C,xs=new C,_s=new C,vs=new it,Qs=new it,Md=new he,bo=new C,tr=new C,Eo=new C,zu=new it,Cc=new it,Bu=new it,Wi=class extends Te{constructor(t=new bi){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jo(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new gr(n,3,0,!1)),gs.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=gs,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wo(bo.set(-.5,-.5,0),_s,o,xs,s,r),wo(tr.set(.5,-.5,0),_s,o,xs,s,r),wo(Eo.set(.5,.5,0),_s,o,xs,s,r),zu.set(0,0),Cc.set(1,0),Bu.set(1,1);let a=t.ray.intersectTriangle(bo,tr,Eo,!1,js);if(a===null&&(wo(tr.set(-.5,.5,0),_s,o,xs,s,r),Cc.set(0,1),a=t.ray.intersectTriangle(bo,Eo,tr,!1,js),a===null))return;let c=t.ray.origin.distanceTo(js);c<t.near||c>t.far||e.push({distance:c,point:js.clone(),uv:ki.getInterpolation(js,bo,tr,Eo,zu,Cc,Bu,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function wo(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qs.x=r*vs.x-s*vs.y,Qs.y=s*vs.x+r*vs.y):Qs.copy(vs),i.copy(t),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(Md)}var xr=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Xe,h=Xe,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Xt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new he,ku=new he,To=[],Hu=new ni,I_=new he,er=new Jt,nr=new Si,vr=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Hu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),nr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),ku.multiplyMatrices(n,ys),er.matrixWorld=ku,er.raycast(t,To);for(let o=0,a=To.length;o<a;o++){let c=To[o];c.instanceId=r,c.object=this,e.push(c)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,sd,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var yr=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new he,sl=new ur,Ao=new Si,Ro=new C,Xi=class extends Te{constructor(t=new me,e=new yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Vu.copy(s).invert(),sl.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let p=l.getX(g);Ro.fromBufferAttribute(u,p),Gu(Ro,p,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Ro.fromBufferAttribute(u,g),Gu(Ro,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gu(i,t,e,n,s,r,o){let a=sl.distanceSqToPoint(i);if(a<e){let c=new C;sl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var vn=class extends cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new it:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new he;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(qe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends Mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Il(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Co=new C,Pc=new Il,Ic=new Il,Lc=new Il,Sr=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Co.subVectors(s[0],s[1]).add(s[0]),l=Co);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Co.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Pc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,p),Ic.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,p),Lc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ic.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Lc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Pc.calc(c),Ic.calc(c),Lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function L_(i,t){let e=1-i;return e*e*t}function U_(i,t){return 2*(1-i)*i*t}function D_(i,t){return i*i*t}function or(i,t,e,n){return L_(i,t)+U_(i,e)+D_(i,n)}function N_(i,t){let e=1-i;return e*e*e*t}function O_(i,t){let e=1-i;return 3*e*e*i*t}function F_(i,t){return 3*(1-i)*i*i*t}function z_(i,t){return i*i*i*t}function ar(i,t,e,n,s){return N_(i,t)+O_(i,e)+F_(i,n)+z_(i,s)}var Qo=class extends Tn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Tn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Tn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends Tn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Tn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Tn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Wu(a,c.x,l.x,h.x,u.x),Wu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},sa=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:Sr,CubicBezierCurve:Qo,CubicBezierCurve3:ol,EllipseCurve:Mr,LineCurve:ta,LineCurve3:al,QuadraticBezierCurve:ea,QuadraticBezierCurve3:na,SplineCurve:ia}),cl=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sa[s.type]().fromJSON(s))}return this}},ra=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Mr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var oa=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new C,h=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ln=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function y(){let M=new C,A=new C,w=0,b=(e-t)/n;for(let P=0;P<=r;P++){let I=[],v=P/r,E=v*(e-t)+t;for(let B=0;B<=s;B++){let Z=B/s,U=Z*c+a,X=Math.sin(U),F=Math.cos(U);A.x=E*X,A.y=-v*n+p,A.z=E*F,u.push(A.x,A.y,A.z),M.set(X,b,F).normalize(),d.push(M.x,M.y,M.z),f.push(Z,1-v),I.push(g++)}_.push(I)}for(let P=0;P<s;P++)for(let I=0;I<r;I++){let v=_[I][P],E=_[I+1][P],B=_[I+1][P+1],Z=_[I][P+1];h.push(v,E,Z),h.push(E,B,Z),w+=6}l.addGroup(m,w,0),m+=w}function x(M){let A=g,w=new it,b=new C,P=0,I=M===!0?t:e,v=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;let E=g;for(let B=0;B<=s;B++){let U=B/s*c+a,X=Math.cos(U),F=Math.sin(U);b.x=I*F,b.y=p*v,b.z=I*X,u.push(b.x,b.y,b.z),d.push(0,v,0),w.x=X*.5+.5,w.y=F*.5*v+.5,f.push(w.x,w.y),g++}for(let B=0;B<s;B++){let Z=A+B,U=E+B;M===!0?h.push(U,U+1,Z):h.push(U+1,U,Z),P+=3}l.addGroup(m,P,M===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new C,M=new C,A=new C;for(let w=0;w<e.length;w+=3)f(e[w+0],x),f(e[w+1],M),f(e[w+2],A),c(x,M,A,y)}function c(y,x,M,A){let w=A+1,b=[];for(let P=0;P<=w;P++){b[P]=[];let I=y.clone().lerp(M,P/w),v=x.clone().lerp(M,P/w),E=w-P;for(let B=0;B<=E;B++)B===0&&P===w?b[P][B]=I:b[P][B]=I.clone().lerp(v,B/E)}for(let P=0;P<w;P++)for(let I=0;I<2*(w-P)-1;I++){let v=Math.floor(I/2);I%2===0?(d(b[P][v+1]),d(b[P+1][v]),d(b[P][v])):(d(b[P][v+1]),d(b[P+1][v+1]),d(b[P+1][v]))}}function l(y){let x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(y),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let y=new C;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let M=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],M=o[y+2],A=o[y+4],w=Math.max(x,M,A),b=Math.min(x,M,A);w>.9&&b<.1&&(x<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){let y=new C,x=new C,M=new C,A=new C,w=new it,b=new it,P=new it;for(let I=0,v=0;I<r.length;I+=9,v+=6){y.set(r[I+0],r[I+1],r[I+2]),x.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),w.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),A.copy(y).add(x).add(M).divideScalar(3);let E=p(A);_(w,v+0,y,E),_(b,v+2,x,E),_(P,v+4,M,E)}}function _(y,x,M,A){A<0&&y.x===1&&(o[x]=y.x-1),M.x===0&&M.z===0&&(o[x]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var br=class extends ra{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}},B_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=W_(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Er(r,o,e,a,c,f,0),o}};function Sd(i,t,e,n,s){let r,o;if(s===ev(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Xu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Xu(r,i[r],i[r+1],o);return o&&va(o,o.next)&&(Tr(o),o=o.next),o}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(va(e,e.next)||Re(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,o){if(!i)return;!o&&r&&J_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?H_(i,n,s,r):k_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Tr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=V_(qi(i),t,e),Er(i,t,e,n,s,r,2)):o===2&&G_(i,t,e,n,s,r):Er(qi(i),t,e,n,s,r,1);break}}}function k_(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&bs(s,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function H_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=hl(f,g,t,e,n),y=hl(_,p,t,e,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=m&&M&&M.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&bs(a,h,c,u,l,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&bs(a,h,c,u,l,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&bs(a,h,c,u,l,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&bs(a,h,c,u,l,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function V_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!va(s,r)&&bd(s,n,n.next,r)&&wr(s,r)&&wr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Tr(n),Tr(n.next),n=i=r),n=n.next}while(n!==i);return qi(n)}function G_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j_(o,a)){let c=Ed(o,a);o=qi(o,o.next),c=qi(c,c.next),Er(o,t,e,n,s,r,0),Er(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function W_(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Sd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(K_(l));for(s.sort(X_),r=0;r<s.length;r++)e=q_(s[r],e);return e}function X_(i,t){return i.x-t.x}function q_(i,t){let e=Y_(i,t);if(!e)return t;let n=Ed(e,i);return qi(n,n.next),qi(e,e.next)}function Y_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&bs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),wr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Z_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Z_(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function J_(i,t,e,n){let s=i;do s.z===0&&(s.z=hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$_(s)}function $_(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function K_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function j_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Q_(i,t)&&(wr(i,t)&&wr(t,i)&&tv(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||va(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function va(i,t){return i.x===t.x&&i.y===t.y}function bd(i,t,e,n){let s=Io(Re(i,t,e)),r=Io(Re(i,t,n)),o=Io(Re(e,n,i)),a=Io(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&Po(i,e,t)||r===0&&Po(i,n,t)||o===0&&Po(e,i,n)||a===0&&Po(e,t,n))}function Po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function Q_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function tv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ed(i,t){let e=new ul(i.i,i.x,i.y),n=new ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xu(i,t,e,n){let s=new ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ul(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ev(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];qu(t),Yu(n,t);let o=t.length;e.forEach(qu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Yu(n,e[c]);let a=B_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function qu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ca=class i extends me{constructor(t=new br([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:nv,x,M=!1,A,w,b,P;m&&(x=m.getSpacedPoints(h),M=!0,d=!1,A=m.computeFrenetFrames(h,!1),w=new C,b=new C,P=new C),d||(p=0,f=0,g=0,_=0);let I=a.extractPoints(l),v=I.shape,E=I.holes;if(!cr.isClockWise(v)){v=v.reverse();for(let L=0,ut=E.length;L<ut;L++){let K=E[L];cr.isClockWise(K)&&(E[L]=K.reverse())}}let Z=cr.triangulateShape(v,E),U=v;for(let L=0,ut=E.length;L<ut;L++){let K=E[L];v=v.concat(K)}function X(L,ut,K){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(ut,K)}let F=v.length,J=Z.length;function H(L,ut,K){let lt,Q,Et,vt=L.x-ut.x,bt=L.y-ut.y,Gt=K.x-L.x,R=K.y-L.y,S=vt*vt+bt*bt,Y=vt*R-bt*Gt;if(Math.abs(Y)>Number.EPSILON){let j=Math.sqrt(S),rt=Math.sqrt(Gt*Gt+R*R),nt=ut.x-bt/j,qt=ut.y+vt/j,kt=K.x-R/rt,pt=K.y+Gt/rt,gt=((kt-nt)*R-(pt-qt)*Gt)/(vt*R-bt*Gt);lt=nt+vt*gt-L.x,Q=qt+bt*gt-L.y;let Yt=lt*lt+Q*Q;if(Yt<=2)return new it(lt,Q);Et=Math.sqrt(Yt/2)}else{let j=!1;vt>Number.EPSILON?Gt>Number.EPSILON&&(j=!0):vt<-Number.EPSILON?Gt<-Number.EPSILON&&(j=!0):Math.sign(bt)===Math.sign(R)&&(j=!0),j?(lt=-bt,Q=vt,Et=Math.sqrt(S)):(lt=vt,Q=bt,Et=Math.sqrt(S/2))}return new it(lt/Et,Q/Et)}let $=[];for(let L=0,ut=U.length,K=ut-1,lt=L+1;L<ut;L++,K++,lt++)K===ut&&(K=0),lt===ut&&(lt=0),$[L]=H(U[L],U[K],U[lt]);let at=[],ct,St=$.concat();for(let L=0,ut=E.length;L<ut;L++){let K=E[L];ct=[];for(let lt=0,Q=K.length,Et=Q-1,vt=lt+1;lt<Q;lt++,Et++,vt++)Et===Q&&(Et=0),vt===Q&&(vt=0),ct[lt]=H(K[lt],K[Et],K[vt]);at.push(ct),St=St.concat(ct)}for(let L=0;L<p;L++){let ut=L/p,K=f*Math.cos(ut*Math.PI/2),lt=g*Math.sin(ut*Math.PI/2)+_;for(let Q=0,Et=U.length;Q<Et;Q++){let vt=X(U[Q],$[Q],lt);Ct(vt.x,vt.y,-K)}for(let Q=0,Et=E.length;Q<Et;Q++){let vt=E[Q];ct=at[Q];for(let bt=0,Gt=vt.length;bt<Gt;bt++){let R=X(vt[bt],ct[bt],lt);Ct(R.x,R.y,-K)}}}let Bt=g+_;for(let L=0;L<F;L++){let ut=d?X(v[L],St[L],Bt):v[L];M?(b.copy(A.normals[0]).multiplyScalar(ut.x),w.copy(A.binormals[0]).multiplyScalar(ut.y),P.copy(x[0]).add(b).add(w),Ct(P.x,P.y,P.z)):Ct(ut.x,ut.y,0)}for(let L=1;L<=h;L++)for(let ut=0;ut<F;ut++){let K=d?X(v[ut],St[ut],Bt):v[ut];M?(b.copy(A.normals[L]).multiplyScalar(K.x),w.copy(A.binormals[L]).multiplyScalar(K.y),P.copy(x[L]).add(b).add(w),Ct(P.x,P.y,P.z)):Ct(K.x,K.y,u/h*L)}for(let L=p-1;L>=0;L--){let ut=L/p,K=f*Math.cos(ut*Math.PI/2),lt=g*Math.sin(ut*Math.PI/2)+_;for(let Q=0,Et=U.length;Q<Et;Q++){let vt=X(U[Q],$[Q],lt);Ct(vt.x,vt.y,u+K)}for(let Q=0,Et=E.length;Q<Et;Q++){let vt=E[Q];ct=at[Q];for(let bt=0,Gt=vt.length;bt<Gt;bt++){let R=X(vt[bt],ct[bt],lt);M?Ct(R.x,R.y+x[h-1].y,x[h-1].x+K):Ct(R.x,R.y,u+K)}}}W(),st();function W(){let L=s.length/3;if(d){let ut=0,K=F*ut;for(let lt=0;lt<J;lt++){let Q=Z[lt];tt(Q[2]+K,Q[1]+K,Q[0]+K)}ut=h+p*2,K=F*ut;for(let lt=0;lt<J;lt++){let Q=Z[lt];tt(Q[0]+K,Q[1]+K,Q[2]+K)}}else{for(let ut=0;ut<J;ut++){let K=Z[ut];tt(K[2],K[1],K[0])}for(let ut=0;ut<J;ut++){let K=Z[ut];tt(K[0]+F*h,K[1]+F*h,K[2]+F*h)}}n.addGroup(L,s.length/3-L,0)}function st(){let L=s.length/3,ut=0;Mt(U,ut),ut+=U.length;for(let K=0,lt=E.length;K<lt;K++){let Q=E[K];Mt(Q,ut),ut+=Q.length}n.addGroup(L,s.length/3-L,1)}function Mt(L,ut){let K=L.length;for(;--K>=0;){let lt=K,Q=K-1;Q<0&&(Q=L.length-1);for(let Et=0,vt=h+p*2;Et<vt;Et++){let bt=F*Et,Gt=F*(Et+1),R=ut+lt+bt,S=ut+Q+bt,Y=ut+Q+Gt,j=ut+lt+Gt;et(R,S,Y,j)}}}function Ct(L,ut,K){c.push(L),c.push(ut),c.push(K)}function tt(L,ut,K){Rt(L),Rt(ut),Rt(K);let lt=s.length/3,Q=y.generateTopUV(n,s,lt-3,lt-2,lt-1);Tt(Q[0]),Tt(Q[1]),Tt(Q[2])}function et(L,ut,K,lt){Rt(L),Rt(ut),Rt(lt),Rt(ut),Rt(K),Rt(lt);let Q=s.length/3,Et=y.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Tt(Et[0]),Tt(Et[1]),Tt(Et[3]),Tt(Et[1]),Tt(Et[2]),Tt(Et[3])}function Rt(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function Tt(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sa[s.type]().fromJSON(s)),new i(n,t.options)}},nv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,c),new it(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new it(o,1-c),new it(l,1-u),new it(d,1-g),new it(_,1-m)]:[new it(a,1-c),new it(h,1-u),new it(f,1-g),new it(p,1-m)]}};function iv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Us=class i extends ll{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var la=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new C,g=new it;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let y=m+p,x=y,M=y+n+1,A=y+n+2,w=y+1;a.push(x,M,w),a.push(M,A,w)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ri=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],x=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let w=A/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(w+M,1-x),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let x=h[m][y+1],M=h[m][y],A=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&f.push(x,M,w),(m!==n-1||c<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ar=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ha=class i extends me{constructor(t=new na(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new it,h=new C,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),y(),m()}function p(x){h=t.getPointAt(x/e,h);let M=o.normals[x],A=o.binormals[x];for(let w=0;w<=s;w++){let b=w/s*Math.PI*2,P=Math.sin(b),I=-Math.cos(b);c.x=I*M.x+P*A.x,c.y=I*M.y+P*A.y,c.z=I*M.z+P*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let A=(s+1)*(x-1)+(M-1),w=(s+1)*x+(M-1),b=(s+1)*x+M,P=(s+1)*(x-1)+M;g.push(A,w,P),g.push(w,b,P)}}function y(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)l.x=x/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ce=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ld,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Lo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-n;break;case Jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,c=2*n-e;break;case Jh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*p+(1.5+f)*_+.5*g,M=f*p-f*_;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+y*o[l+A]+x*o[c+A]+M*o[u+A];return r}},fl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},pl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lo(e,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lo(t.times,Array),values:Lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case sc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=No;var Yi=class extends Un{};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Do;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Un{};ml.prototype.ValueTypeName="color";var gl=class extends Un{};gl.prototype.ValueTypeName="number";var xl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)En.slerpFlat(r,0,o,l-a,o,l,c);return r}},Rr=class extends Un{InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.DefaultInterpolation=No;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Un{};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Do;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Un{};_l.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},rv=new vl,yl=class{constructor(t){this.manager=t!==void 0?t:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},da=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uc=new he,Zu=new C,Ju=new C,Ml=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Sl=class extends Ml{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ll="\\[\\]\\.:\\/",ov=new RegExp("["+Ll+"]","g"),Ul="[^"+Ll+"]",av="[^"+Ll.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",Ul),lv=/(WCOD+)?/.source.replace("WCOD",av),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),dv=new RegExp("^"+cv+lv+hv+uv+"$"),fv=["material","materials","bones","map"],bl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(t){let e=dv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=bl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var $u=new he,pa=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(t,e=!0,n=[]){return El(t,this,n,e),n.sort(Ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)El(t[s],this,n,e);return n.sort(Ku),n}};function Ku(i,t){return i.distance-t.distance}function El(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)El(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function pv(i){return function(){i|=0,i=i+1831565813|0;var t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var mv=.5*(Math.sqrt(3)-1),Cr=(3-Math.sqrt(3))/6,Dl=new Float32Array([1,-1,1,-1,1,-1,0,0,.7071,-.7071,.7071,-.7071]),Nl=new Float32Array([1,1,-1,-1,0,0,1,-1,.7071,.7071,-.7071,-.7071]);function nn(i){let t=pv(i),e=new Uint8Array(256);for(let r=0;r<256;r++)e[r]=r;for(let r=255;r>0;r--){let o=t()*(r+1)|0,a=e[r];e[r]=e[o],e[o]=a}let n=new Uint8Array(512),s=new Uint8Array(512);for(let r=0;r<512;r++)n[r]=e[r&255],s[r]=n[r]%12;return function(r,o){let a=0,c=0,l=0,h=(r+o)*mv,u=Math.floor(r+h),d=Math.floor(o+h),f=(u+d)*Cr,g=r-(u-f),_=o-(d-f),p,m;g>_?(p=1,m=0):(p=0,m=1);let y=g-p+Cr,x=_-m+Cr,M=g-1+2*Cr,A=_-1+2*Cr,w=u&255,b=d&255,P=.5-g*g-_*_;if(P>0){let E=s[w+n[b]];P*=P,a=P*P*(Dl[E]*g+Nl[E]*_)}let I=.5-y*y-x*x;if(I>0){let E=s[w+p+n[b+m]];I*=I,c=I*I*(Dl[E]*y+Nl[E]*x)}let v=.5-M*M-A*A;if(v>0){let E=s[w+1+n[b+1]];v*=v,l=v*v*(Dl[E]*M+Nl[E]*A)}return 70*(a+c+l)}}function Ue(i,t,e){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,2147483647)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Ve(i,t,e){let n=(e-i)/(t-i);return n=n<0?0:n>1?1:n,n*n*(3-2*n)}function de(i,t,e){return i<t?t:i>e?e:i}function Ge(i,t,e){return i+(t-i)*e}var Vl=nn(2021),Fs=nn(218),Ir=nn(419),ya=nn(72),Pr=nn(43),fe={x:-190,z:270,r:230},An={x:-260,z:-470,r:70,h:32},wi={x:-820,z:230,r:140},Gl=40;function Lr(i,t,e,n,s,r){let o=1,a=1,c=0,l=0;for(let h=0;h<n;h++)c+=o*i(t*a,e*a),l+=o,o*=r,a*=s;return c/l}function zs(i,t){return i+390+Lr(Fs,t/330,i/330,3,2,.5)*95+Ir(t/90,3.1)*18}function Os(i,t){return t<=0?1:Ve(1.5,4,i/t)}function wd(i,t){let e=i/t;return e<1?(e*e-1)*.2*t+.045*t*Math.pow(e,6):.045*t*Math.exp(-(e-1)*3.2)}function gv(i,t,e){let s=Math.floor(i/96),r=Math.floor(t/96),o=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=s+a,h=r+c;if(Ue(l,h,7)>.38)continue;let d=3+Math.pow(Ue(l,h,8),3)*34,f=Os(d*1.5,e);if(f<=0)continue;let g=(l+Ue(l,h,9))*96,_=(h+Ue(l,h,10))*96,p=i-g,m=t-_,y=Math.sqrt(p*p+m*m);if(y>d*2.6)continue;let x=Ue(l,h,11);o+=wd(y,d)*(.35+.65*(1-x))*f}return o}function re(i,t,e){e=e||0;let n=Lr(Vl,i/1300,t/1300,3,2,.5)*16+Lr(ya,i/260,t/260,2,2,.5)*2.2,s=zs(i,t),r=Math.exp(-Math.pow((t-Gl)/70,2)),o=55+40*(.5+.5*Fs(t/140,9.3))+r*170,a=Ve(o*.45,-o*.55,s),c=a*38,l=3.2,h=c/l,u=h-Math.floor(h),d=(Math.floor(h)+Ve(.35,.65,u))*l,f=4*a*(1-a);if(c=Ge(c,d,de(f*1.6,0,.8)*(1-r*.8)),n+=c,a>.01){let x=1-Math.abs(Pr(i/210,t/210));n+=a*Math.pow(x,6)*4.5;let M=Math.abs(t+330+Ir(i/260,1.7)*60+(i+700)*.12);n-=a*Ve(1,0,M/28)*3.2}{let x=i-An.x,M=t-An.z,A=Math.sqrt(x*x+M*M)+Ir(x/40,M/40)*14,w=Ve(An.r*1.25,An.r*.55,A),b=w*An.h,P=b/2.6,I=P-Math.floor(P);n+=Ge(b,(Math.floor(P)+Ve(.3,.7,I))*2.6,.7*4*w*(1-w))}{let x=i-wi.x,M=t-wi.z,A=Math.sqrt(x*x+M*M)*(1+Fs(x/60,M/60)*.06);A<wi.r*3&&(n+=wd(A,wi.r)*.55)}let g=i-fe.x,_=t-fe.z,p=Math.sqrt(g*g+_*_)+ya(i/120,t/120)*60,m=Ve(fe.r,fe.r*.45,p)*(1-a);if(m>.001){let x=(i*.62+t*.78)/9+Fs(i/50,t/50)*1.6,M=x-Math.floor(x),A=M<.7?Ve(0,.7,M):1-Ve(.7,1,M);n+=m*(A*1.6+Lr(Vl,i/70,t/70,2,2,.5)*1.5);let w=Os(4.5,e);if(w>0){let b=(i*.9-t*.44)/4.5+Pr(i/20,t/20)*.9;n+=m*(1-Math.abs(Math.sin(b*Math.PI)))*.12*w}}n+=gv(i,t,e),n+=(Math.abs(Ir(i/34,t/34))*.6*(1-a)-.3)*Os(34,e);let y=Os(11,e);return y>0&&(n+=Pr(i/11,t/11)*.3*y),y=Os(5.2,e),y>0&&(n+=Pr(i/5.2+7,t/5.2)*.15*y),y=Os(3.1,e),y>0&&(n+=ya(i/3.1,t/3.1)*.1*y),n}function Wl(i,t){let e=zs(i,t),n=Math.exp(-Math.pow(e/60,2)),s=.35+.35*ya(i/160+4,t/160),r=i-fe.x,o=t-fe.z,a=Ve(fe.r,fe.r*.5,Math.sqrt(r*r+o*o));return de(s+n*.6-a*.35,0,1)}function Td(i,t){let e=zs(i,t),n=i-fe.x,s=t-fe.z;if(Math.sqrt(n*n+s*s)<fe.r*.8&&e>0)return"S\xE9\xEDtah \u6C99\u4E18\u5340";let r=i-An.x,o=t-An.z;return Math.sqrt(r*r+o*o)<An.r*1.4?"Kodiak \u5B64\u4E18":e<-60?"\u897F\u4E09\u89D2\u6D32\u9802\u90E8":e<60?"\u4E09\u89D2\u6D32\u524D\u7DE3":"M\xE1az \u9695\u77F3\u5751\u5E95"}var Ol=[.69,.45,.29],Fl=[.78,.55,.37],zl=[.4,.29,.23],Bl=[.33,.24,.2],kl=[.76,.58,.42],Hl=[.62,.45,.33];function Ur(i,t,e,n,s){let r=zs(i,t),o=Ve(40,-80,r),a=Pr(i/23,t/23)*.5+.5,c=Fs(i/4.7,t/4.7)*.5+.5,l=Ge(Ol[0],Fl[0],a),h=Ge(Ol[1],Fl[1],a),u=Ge(Ol[2],Fl[2],a);if(o>.01){let m=.5+.5*Math.sin(e*1.9+Ir(i/80,t/80)*2),y=Ge(Hl[0],kl[0],m),x=Ge(Hl[1],kl[1],m),M=Ge(Hl[2],kl[2],m);l=Ge(l,y,o*.75),h=Ge(h,x,o*.75),u=Ge(u,M,o*.75)}let d=i-fe.x,f=t-fe.z,g=Ve(fe.r,fe.r*.4,Math.sqrt(d*d+f*f))*(1-o);if(g>0){let m=g*(.55+.25*c);l=Ge(l,Bl[0],m),h=Ge(h,Bl[1],m),u=Ge(u,Bl[2],m)}let _=de(Ve(.18,.55,n)+(Wl(i,t)-.5)*.5*c,0,1);l=Ge(l,zl[0],_*.8),h=Ge(h,zl[1],_*.8),u=Ge(u,zl[2],_*.8);let p=.92+.16*c;return s[0]=l*p,s[1]=h*p,s[2]=u*p,s}function Xl(i,t){let e=Math.atan2(t,i),n=9e3,s=1500,r=i-n,o=t-s,a=Math.sqrt(r*r+o*o),c=22500,l=Ve(c-9e3,c-1500,a)*(1-Ve(c+1500,c+9e3,a)),h=Lr(Vl,i/5e3,t/5e3,5,2.1,.5)*.5+.5;return l*(380+520*h)+Math.abs(Fs(e*3,a/3e3))*60*l}var ge=32,Bs=8192,xv=32;function ks(i){return i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)}function _v(i){let e=nn(5),n=nn(6),s=new Float32Array(512*512),r=(l,h,u,d)=>{let f=h/512,g=u/512,_=l(f*d,g*d),p=l((f-1)*d,g*d),m=l(f*d,(g-1)*d),y=l((f-1)*d,(g-1)*d);return(_*(1-f)+p*f)*(1-g)+(m*(1-f)+y*f)*g};for(let l=0;l<512;l++)for(let h=0;h<512;h++){let u=0,d=1,f=8;for(let _=0;_<5;_++)u+=d*r(_&1?e:n,h,l,f),d*=.55,f*=2;let g=Math.max(0,r(e,(h+77)%512,(l+31)%512,96));u+=g*g*1.4,s[l*512+h]=u}let o=new Uint8Array(512*512*4),a=new Uint8Array(512*512*4);for(let l=0;l<512;l++)for(let h=0;h<512;h++){let u=l*512+h,d=Math.max(0,Math.min(255,214+s[u]*46));o[u*4]=d,o[u*4+1]=d*.985,o[u*4+2]=d*.97,o[u*4+3]=255;let f=s[l*512+(h+1)%512]-s[l*512+(h-1+512)%512],g=s[(l+1)%512*512+h]-s[(l-1+512)%512*512+h],_=-f*2.2,p=-g*2.2,m=1,y=Math.sqrt(_*_+p*p+m*m);_/=y,p/=y,m/=y,a[u*4]=(_*.5+.5)*255,a[u*4+1]=(p*.5+.5)*255,a[u*4+2]=(m*.5+.5)*255,a[u*4+3]=255}let c=(l,h)=>{let u=new xr(l,512,512,_n);return u.wrapS=u.wrapT=ti,u.magFilter=$e,u.minFilter=jn,u.generateMipmaps=!0,u.anisotropy=i,h&&(u.colorSpace=we),u.needsUpdate=!0,u};return{albedo:c(o,!0),normal:c(a,!1)}}var Ma=class{constructor(t,e){this.scene=t;let n=e.capabilities.getMaxAnisotropy(),s=_v(Math.min(8,n));s.albedo.repeat.set(1,1),s.normal.repeat.set(5,5),this.material=new ce({vertexColors:!0,map:s.albedo,normalMap:s.normal,normalScale:new it(.9,.9),roughness:.96,metalness:0}),this.group=new se,t.add(this.group),this.cache=new Map,this.frame=0,this.queue=[],this.focus=new C,this.camY=0,this.buildRim()}key(t,e,n){return t+"_"+e+"_"+n}buildChunk(t,e,n){let s=t/ge,r=ge+3,o=new Float32Array(r*r);for(let b=0;b<r;b++)for(let P=0;P<r;P++)o[b*r+P]=re(e+(P-1)*s,n+(b-1)*s,s);let a=s*2,c=(b,P)=>{let I=e+b*s,v=n+P*s,E=P===0||P===ge,B=b===0||b===ge;return E&&b&1?(re(I-s,v,a)+re(I+s,v,a))/2:B&&P&1?(re(I,v-s,a)+re(I,v+s,a))/2:re(I,v,a)};for(let b=0;b<=ge;b++)o[1*r+(b+1)]=c(b,0),o[(ge+1)*r+(b+1)]=c(b,ge),o[(b+1)*r+1]=c(0,b),o[(b+1)*r+(ge+1)]=c(ge,b);let l=(ge+1)*(ge+1),h=4*ge,u=new Float32Array((l+h+4)*3),d=new Float32Array((l+h+4)*3),f=new Float32Array((l+h+4)*3),g=new Float32Array((l+h+4)*2),_=[0,0,0],p=0;for(let b=0;b<=ge;b++)for(let P=0;P<=ge;P++){let I=(b+1)*r+(P+1),v=e+P*s,E=n+b*s,B=o[I],Z=(o[I+1]-o[I-1])/(2*s),U=(o[I+r]-o[I-r])/(2*s),X=-Z,F=1,J=-U,H=Math.sqrt(X*X+1+J*J);X/=H,F/=H,J/=H,u[p*3]=v-this.ox,u[p*3+1]=B,u[p*3+2]=E-this.oz,d[p*3]=X,d[p*3+1]=F,d[p*3+2]=J,Ur(v,E,B,1-F,_),f[p*3]=ks(_[0]),f[p*3+1]=ks(_[1]),f[p*3+2]=ks(_[2]),g[p*2]=v/16,g[p*2+1]=E/16,p++}let m=[];for(let b=0;b<ge;b++)for(let P=0;P<ge;P++){let I=b*(ge+1)+P,v=I+1,E=I+ge+1,B=E+1;m.push(I,E,v,v,E,B)}let y=Math.max(.6,s*1.5),x=[];for(let b=0;b<ge;b++)x.push(b);for(let b=0;b<ge;b++)x.push(b*(ge+1)+ge);for(let b=ge;b>0;b--)x.push(ge*(ge+1)+b);for(let b=ge;b>0;b--)x.push(b*(ge+1));let M=p;for(let b=0;b<x.length;b++){let P=x[b];u[p*3]=u[P*3],u[p*3+1]=u[P*3+1]-y,u[p*3+2]=u[P*3+2],d[p*3]=d[P*3],d[p*3+1]=d[P*3+1],d[p*3+2]=d[P*3+2],f[p*3]=f[P*3]*.8,f[p*3+1]=f[P*3+1]*.8,f[p*3+2]=f[P*3+2]*.8,g[p*2]=g[P*2],g[p*2+1]=g[P*2+1],p++}for(let b=0;b<x.length;b++){let P=x[b],I=x[(b+1)%x.length],v=M+b,E=M+(b+1)%x.length;m.push(P,I,v,I,E,v,P,v,I,I,v,E)}let A=new me;A.setAttribute("position",new Xt(u.subarray(0,p*3),3)),A.setAttribute("normal",new Xt(d.subarray(0,p*3),3)),A.setAttribute("color",new Xt(f.subarray(0,p*3),3)),A.setAttribute("uv",new Xt(g.subarray(0,p*2),2)),A.setIndex(m),A.computeBoundingSphere();let w=new Jt(A,this.material);return w.receiveShadow=!0,w.castShadow=!0,w.matrixAutoUpdate=!1,w.position.set(this.ox,0,this.oz),w.updateMatrix(),w.frustumCulled=!0,w}ensure(t,e,n){let s=this.key(t,e,n),r=this.cache.get(s);return r||(r={mesh:null,level:t,ix:e,iz:n,used:0,queued:!1},this.cache.set(s,r)),r.used=this.frame,r}shouldSplit(t,e,n){if(t<=xv)return!1;let s=e-this.focus.x,r=n-this.focus.z,o=Math.max(0,this.camY-30);return Math.sqrt(s*s+r*r+o*o)-t*.7071<t*1.25}select(t,e,n,s){let r=Bs/Math.pow(2,t),o=-Bs/2+e*r,a=-Bs/2+n*r,c=this.ensure(t,e,n);if(!c.mesh)return this.request(c,r),!1;if(this.shouldSplit(r,o+r/2,a+r/2)){let l=[[0,0],[1,0],[0,1],[1,1]],h=!0;for(let[u,d]of l){let f=this.ensure(t+1,e*2+u,n*2+d);f.mesh||(this.request(f,r/2),h=!1)}if(h){for(let[u,d]of l)this.select(t+1,e*2+u,n*2+d,s);return!0}}return s.push(c),!0}request(t,e){t.queued||(t.queued=!0,t.size=e,this.queue.push(t))}update(t,e,n){this.frame++,this.focus.copy(t),this.camY=e;let s=[];this.queue.length=0;for(let a of this.cache.values())a.queued=!1;this.select(0,0,0,s),this.queue.sort((a,c)=>a.size-c.size);let r=performance.now(),o=0;for(let a of this.queue){if(o>0&&performance.now()-r>n)break;let c=a.size,l=-Bs/2+a.ix*c,h=-Bs/2+a.iz*c;a.mesh=this.buildChunk(c,l,h),o++}for(;this.group.children.length;)this.group.remove(this.group.children[0]);for(let a of s)this.group.add(a.mesh);if(this.cache.size>700){let a=[...this.cache.values()].filter(c=>c.mesh&&c.used<this.frame-60).sort((c,l)=>c.used-l.used);for(let c=0;c<a.length&&this.cache.size>500;c++)a[c].mesh.geometry.dispose(),this.cache.delete(this.key(a[c].level,a[c].ix,a[c].iz))}return this.queue.length-o}buildRim(){this.ox=0,this.oz=0;let t=96,e=192,n=4e3,s=42e3,r=[],o=[],a=[],c=[0,0,0];for(let u=0;u<=t;u++){let d=u/t,f=n+(s-n)*Math.pow(d,2.2);for(let g=0;g<=e;g++){let _=g/e*Math.PI*2,p=Math.cos(_)*f,m=Math.sin(_)*f,y=Math.max(Math.abs(p),Math.abs(m))<Bs/2,x=Xl(p,m)+re(p,m,200)*.6;y&&(x-=6),r.push(p,x,m),Ur(p,m,x,.05+Math.min(.5,Xl(p,m)/1500),c),o.push(ks(c[0])*.95,ks(c[1])*.95,ks(c[2])*.95)}}for(let u=0;u<t;u++)for(let d=0;d<e;d++){let f=u*(e+1)+d,g=f+1,_=f+e+1,p=_+1;a.push(f,g,_,g,p,_)}let l=new me;l.setAttribute("position",new ee(r,3)),l.setAttribute("color",new ee(o,3)),l.setIndex(a),l.computeVertexNormals();let h=new Jt(l,new ce({vertexColors:!0,roughness:1,metalness:0}));h.receiveShadow=!1,this.scene.add(h),this.rim=h}};function Rd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new me,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ad(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=Ad(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ad(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xt(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Sa(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){let M=a[y],A=i.attributes[M];c[M]=new Xt(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized);let w=i.morphAttributes[M];w&&(l[M]=new Xt(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized))}let f=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),p=f*_;for(let y=0;y<r;y++){let x=n?n.getX(y):y,M="";for(let A=0,w=a.length;A<w;A++){let b=a[A],P=i.getAttribute(b),I=P.itemSize;for(let v=0;v<I;v++)M+=`${~~(P[u[v]](x)*_+p)},`}if(M in e)h.push(e[M]);else{for(let A=0,w=a.length;A<w;A++){let b=a[A],P=i.getAttribute(b),I=i.morphAttributes[b],v=P.itemSize,E=c[b],B=l[b];for(let Z=0;Z<v;Z++){let U=u[Z],X=d[Z];if(E[X](o,P[U](x)),I)for(let F=0,J=I.length;F<J;F++)B[F][X](o,I[F][U](x))}}e[M]=o,h.push(o),o++}}let m=i.clone();for(let y in i.attributes){let x=c[y];if(m.setAttribute(y,new Xt(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),y in l)for(let M=0;M<l[y].length;M++){let A=l[y][M];m.morphAttributes[y][M]=new Xt(A.array.slice(0,o*A.itemSize),A.itemSize,A.normalized)}}return m.setIndex(h),m}var hn=16;function ql(i){return Math.pow(i,2.2)}function Dr(i,t,e,n,s){let r=nn(i),o=nn(i+9),a=new Us(1,t);a.deleteAttribute("uv"),a.deleteAttribute("normal"),a=Sa(a);let c=a.attributes.position,l=new C;for(let g=0;g<c.count;g++){l.fromBufferAttribute(c,g);let _=1+r(l.x*1.1+l.z*.3,l.y*1.1-l.z)*s+o(l.x*3.1,l.z*3.1+l.y)*s*.35;l.multiplyScalar(_),l.y*=n,l.y<-.15*n&&(l.y=-.15*n-(l.y+.15*n)*.25),c.setXYZ(g,l.x,l.y,l.z)}e&&(a=a.toNonIndexed()),a.computeVertexNormals();let h=a.attributes.normal,u=a.attributes.position,d=new Float32Array(u.count*3),f=nn(i+3);for(let g=0;g<u.count;g++){let _=h.getY(g),p=u.getX(g),m=u.getY(g),y=u.getZ(g),x=Math.max(0,Math.min(1,(_-.25)*1.6+f(p*4,y*4+m)*.25)),M=.32+f(p*7,m*7)*.05,A=M*(1-x)+.66*x,w=M*.78*(1-x)+.44*x,b=M*.65*(1-x)+.29*x;d[g*3]=ql(A),d[g*3+1]=ql(w),d[g*3+2]=ql(b)}return a.setAttribute("color",new Xt(d,3)),a.computeBoundingSphere(),a}var ba=class{constructor(t,e){this.scene=t;let n=new ce({vertexColors:!0,roughness:.88,metalness:0});this.types=[Dr(11,1,!0,.62,.32),Dr(23,2,!1,.7,.22),Dr(37,1,!0,.34,.25),Dr(51,2,!0,.8,.38)],this.cap=e?900:1800,this.meshes=this.types.map(r=>{let o=new vr(r,n,this.cap);return o.castShadow=!0,o.receiveShadow=!0,o.count=0,o.frustumCulled=!1,t.add(o),o});let s=Dr(77,1,!0,.6,.3);this.pebbles=new vr(s,n,e?1500:3e3),this.pebbles.receiveShadow=!0,this.pebbles.count=0,this.pebbles.frustumCulled=!1,t.add(this.pebbles),this.cells=new Map,this.last=new it(1e9,1e9),this.range=e?110:150}cell(t,e){let n=t+","+e,s=this.cells.get(n);if(s)return s;s={rocks:[],pebbles:[]};let r=t*hn,o=e*hn,a=Wl(r+8,o+8),c=r-fe.x,l=o-fe.z,h=Math.sqrt(c*c+l*l)<fe.r*.6,u=Math.floor(a*a*16*(.4+Ue(t,e,1))*(h?.35:1));for(let f=0;f<u;f++){let g=r+Ue(t,e,100+f)*hn,_=o+Ue(t,e,200+f)*hn,p=Ue(t,e,300+f),m=.06+Math.pow(Ue(t,e,400+f),2.2)*.32;p>.965&&(m=.45+Ue(t,e,500+f)*(a>.6?1.1:.6));let y=Math.floor(Ue(t,e,600+f)*4)%4,x=this.types[y]?[.62,.7,.34,.8][y]:.6;s.rocks.push({x:g,z:_,y:re(g,_,1)-m*.12,r:m,sy:x,type:y,rot:Ue(t,e,700+f)*6.283,tilt:(Ue(t,e,800+f)-.5)*.5})}let d=Math.floor((10+a*40)*(h?.3:1));for(let f=0;f<d;f++){let g=r+Ue(t,e,1e3+f)*hn,_=o+Ue(t,e,2e3+f)*hn,p=.015+Math.pow(Ue(t,e,3e3+f),2)*.05;s.pebbles.push({x:g,z:_,y:re(g,_,1)-p*.2,r:p,rot:Ue(t,e,4e3+f)*6.28})}if(this.cells.set(n,s),this.cells.size>1600){let f=this.cells.keys();for(let g=0;g<300;g++)this.cells.delete(f.next().value)}return s}update(t){if(Math.abs(t.x-this.last.x)<6&&Math.abs(t.z-this.last.y)<6)return;this.last.set(t.x,t.z);let e=this.range,n=e*e,s=1764,r=[0,0,0,0],o=0,a=new he,c=new En,l=new wn,h=new C,u=new C,d=Math.floor((t.x-e)/hn),f=Math.floor((t.x+e)/hn),g=Math.floor((t.z-e)/hn),_=Math.floor((t.z+e)/hn);for(let p=g;p<=_;p++)for(let m=d;m<=f;m++){let y=this.cell(m,p);for(let x of y.rocks){let M=x.x-t.x,A=x.z-t.z,w=M*M+A*A;if(w>n||x.r<.12&&w>n*.3)continue;let b=this.meshes[x.type];r[x.type]>=this.cap||(l.set(x.tilt,x.rot,x.tilt*.5),c.setFromEuler(l),h.set(x.r,x.r,x.r*(.8+x.rot%.4)),u.set(x.x,x.y,x.z),a.compose(u,c,h),b.setMatrixAt(r[x.type]++,a))}for(let x of y.pebbles){let M=x.x-t.x,A=x.z-t.z;M*M+A*A>s||o>=this.pebbles.instanceMatrix.count||(l.set(0,x.rot,0),c.setFromEuler(l),h.set(x.r,x.r,x.r),u.set(x.x,x.y,x.z),a.compose(u,c,h),this.pebbles.setMatrixAt(o++,a))}}this.meshes.forEach((p,m)=>{p.count=r[m],p.instanceMatrix.needsUpdate=!0}),this.pebbles.count=o,this.pebbles.instanceMatrix.needsUpdate=!0}near(t,e,n,s){s.length=0;let r=Math.floor((t-n-2)/hn),o=Math.floor((t+n+2)/hn),a=Math.floor((e-n-2)/hn),c=Math.floor((e+n+2)/hn);for(let l=a;l<=c;l++)for(let h=r;h<=o;h++){let u=this.cell(h,l);for(let d of u.rocks){let f=d.x-t,g=d.z-e;f*f+g*g<(d.r+n)*(d.r+n)&&s.push(d)}}return s}surface(t,e,n){let s=this.near(t,e,0,this._tmp||(this._tmp=[])),r=n;for(let o of s){let a=(o.x-t)/o.r,c=(o.z-e)/o.r,l=a*a+c*c;l<1&&(r=Math.max(r,o.y+Math.sqrt(1-l)*o.r*o.sy*.95))}return r}};var Nr=18.44*Math.PI/180;var vv=`
varying vec3 vDir;
void main(){
  vDir = normalize((modelMatrix * vec4(position,0.0)).xyz);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  gl_Position = p.xyww;
}`,yv=`
uniform vec3 sunDir;
uniform float dust;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float y = d.y;
  float sy = sunDir.y;
  float mu = dot(d, sunDir);
  float day = smoothstep(-0.18, 0.22, sy);
  float lowSun = 1.0 - smoothstep(0.05, 0.45, sy);
  float hz = pow(1.0 - max(y, 0.0), 3.0);
  vec3 zen = vec3(0.30, 0.17, 0.09);
  vec3 hor = vec3(0.78, 0.52, 0.33);
  vec3 col = mix(zen, hor, hz);
  // forward scattering by fine dust: brighter near the sun
  col += vec3(0.55, 0.42, 0.30) * pow(max(mu, 0.0), 5.0) * 0.6;
  // blue aureole around the sun (strongest at dusk)
  float aur = pow(max(mu, 0.0), mix(40.0, 16.0, lowSun));
  col = mix(col, vec3(0.45, 0.60, 0.85), clamp(aur * (0.25 + lowSun * 0.75), 0.0, 0.8));
  // dusk darkening away from the sun
  col *= mix(1.0, 0.35 + 0.65 * smoothstep(-0.6, 1.0, mu), lowSun);
  col *= day;
  // twilight glow lingers
  float tw = smoothstep(-0.32, -0.02, sy) * (1.0 - day);
  col += vec3(0.20, 0.30, 0.50) * pow(max(mu, 0.0), 6.0) * tw * 0.5;
  // sun disc (about 2/3 of the size seen from Earth)
  float disc = smoothstep(0.99985, 0.99993, mu);
  col += vec3(1.25, 1.22, 1.15) * disc * 18.0 * smoothstep(-0.05, 0.02, sy);
  col += vec3(1.0, 0.95, 0.9) * pow(max(mu, 0.0), 900.0) * 3.0 * day;
  // below horizon: ground haze
  col = mix(col, hor * 0.6 * day, smoothstep(0.0, -0.08, y));
  gl_FragColor = vec4(col * (1.0 + dust * 0.2), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Yl(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");if(i==="star"){let s=e.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.15,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,64,64)}else{e.fillStyle="rgba(0,0,0,0)",e.fillRect(0,0,64,64),e.beginPath(),e.ellipse(32,32,26,20,.4,0,Math.PI*2);let s=e.createRadialGradient(22,26,2,32,32,30);s.addColorStop(0,"#b9aea4"),s.addColorStop(.7,"#6e655e"),s.addColorStop(1,"#2a2522"),e.fillStyle=s,e.fill(),e.fillStyle="rgba(40,35,32,0.6)",e.beginPath(),e.arc(40,36,6,0,Math.PI*2),e.fill()}let n=new vn(t);return n.colorSpace=we,n}var Ea=class{constructor(t,e){this.scene=t,this.uniforms={sunDir:{value:new C(0,1,0)},dust:{value:0}};let n=new Jt(new ri(1e3,48,24),new Ke({vertexShader:vv,fragmentShader:yv,uniforms:this.uniforms,side:He,depthWrite:!1}));n.renderOrder=-10,n.frustumCulled=!1,t.add(n),this.dome=n;let s=e?1500:3e3,r=new Float32Array(s*3),o=new Float32Array(s*3),a=1,c=()=>(a=a*16807%2147483647,a/2147483647);for(let d=0;d<s;d++){let f=c()*2-1,g=c()*Math.PI*2,_=Math.sqrt(1-f*f);r[d*3]=Math.cos(g)*_*900,r[d*3+1]=f*900,r[d*3+2]=Math.sin(g)*_*900;let p=Math.pow(c(),3)*1.4+.15,m=c();o[d*3]=p*(.85+m*.15),o[d*3+1]=p*.92,o[d*3+2]=p*(1-m*.15)}let l=new me;l.setAttribute("position",new Xt(r,3)),l.setAttribute("color",new Xt(o,3)),this.starMat=new yr({size:e?2.2:1.8,sizeAttenuation:!1,vertexColors:!0,map:Yl("star"),transparent:!0,depthWrite:!1,opacity:0,blending:As}),this.stars=new Xi(l,this.starMat),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,this.starPivot=new se,this.starPivot.add(this.stars),t.add(this.starPivot),this.phobos=new Wi(new bi({map:Yl("moon"),transparent:!0,depthWrite:!1,fog:!1})),this.phobos.scale.set(9,9,1),this.deimos=new Wi(new bi({map:Yl("star"),transparent:!0,depthWrite:!1,fog:!1,color:14538444})),this.deimos.scale.set(2.6,2.6,1),this.phobos.renderOrder=this.deimos.renderOrder=-8,t.add(this.phobos,this.deimos),this.sun=new fa(16773600,3),this.sun.castShadow=!0;let h=e?1024:2048;this.sun.shadow.mapSize.set(h,h);let u=this.sun.shadow.camera;u.left=-36,u.right=36,u.top=36,u.bottom=-36,u.near=1,u.far=400,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.06,t.add(this.sun,this.sun.target),this.hemi=new da(13212274,5913128,.9),t.add(this.hemi),t.fog=new Ko(12618338,7e-5),this.sunDir=new C,this.fogCol=new Ft}update(t,e,n,s){let r=(t-.5)*Math.PI*2,o=-.12,a=-Math.cos(o)*Math.sin(r),c=Math.cos(Nr)*Math.sin(o)-Math.sin(Nr)*Math.cos(o)*Math.cos(r),l=Math.sin(Nr)*Math.sin(o)+Math.cos(Nr)*Math.cos(o)*Math.cos(r),h=Math.asin(l),u=this.sunDir.set(a,l,-c).normalize();this.uniforms.sunDir.value.copy(u),this.dome.position.copy(n.position),this.starPivot.position.copy(n.position),this.starPivot.rotation.set(Nr-Math.PI/2,0,0),this.stars.rotation.y=-t*Math.PI*2*1.0027;let d=Ji.smoothstep(u.y,-.15,.2),f=1-Ji.smoothstep(u.y,.03,.4);this.starMat.opacity=1-Ji.smoothstep(u.y,-.2,.02);let g=Ji.smoothstep(u.y,-.03,.06);this.sun.intensity=g*(.6+2.5*Ji.smoothstep(u.y,0,.5)),this.sun.color.setRGB(1,.93-f*.12,.86-f*.25),this.sun.shadow.normalBias=.05+f*.3,this.sun.position.copy(e).addScaledVector(u,180),this.sun.target.position.copy(e),this.hemi.intensity=.32+d*.7,this.hemi.color.setRGB(.8*d+.16,.58*d+.17,.42*d+.26),this.hemi.groundColor.setRGB(.36*d+.03,.22*d+.03,.15*d+.04),this.fogCol.setRGB(.63*d*(1-f*.45)+.02,.43*d*(1-f*.5)+.025,.29*d*(1-f*.45)+.04),this.scene.fog.color.copy(this.fogCol);let _=1-Ji.smoothstep(u.y,-.25,-.04);s.toneMappingExposure=.95+_*1.4;let p=t*24.66/11.1*Math.PI*2,m=Math.sin(p)*1.05-.15,y=Math.cos(p);this.phobos.position.set(n.position.x-y*700,n.position.y+Math.sin(m)*700,n.position.z-120),this.phobos.visible=m>-.05;let x=-(t*24.66/131)*Math.PI*2+1.3;this.deimos.position.set(n.position.x+Math.cos(x)*700,n.position.y+Math.sin(x)*600,n.position.z+150),this.deimos.visible=Math.sin(x)>0;let M=.25+.75*(1-d);return this.phobos.material.opacity=M,this.deimos.material.opacity=M*.9,{day:d,el:h}}};function Zl(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new vn(n);return r.colorSpace=we,r.wrapS=r.wrapT=ti,r}var wa=null;function Ti(){if(wa)return wa;let i=Zl(256,256,(n,s,r)=>{n.fillStyle="#e9e5dc",n.fillRect(0,0,s,r);for(let o=0;o<2600;o++){let a=Math.random()*.08;n.fillStyle=`rgba(${150+Math.random()*40},${95+Math.random()*30},${60+Math.random()*20},${a})`;let c=Math.random()*6+1;n.fillRect(Math.random()*s,Math.random()*r,c,c)}}),t=Zl(128,128,(n,s,r)=>{let o=n.createLinearGradient(0,0,s,r);o.addColorStop(0,"#d8ae55"),o.addColorStop(.5,"#a97a2a"),o.addColorStop(1,"#e2bc68"),n.fillStyle=o,n.fillRect(0,0,s,r);for(let a=0;a<60;a++)n.strokeStyle=`rgba(${Math.random()>.5?255:80},${Math.random()>.5?220:60},120,0.25)`,n.beginPath(),n.moveTo(Math.random()*s,Math.random()*r),n.lineTo(Math.random()*s,Math.random()*r),n.stroke()}),e=Zl(128,64,(n,s,r)=>{n.fillStyle="#0d1428",n.fillRect(0,0,s,r),n.strokeStyle="#3c4a6c",n.lineWidth=1;for(let o=0;o<=s;o+=8)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.stroke();for(let o=0;o<=r;o+=8)n.beginPath(),n.moveTo(0,o),n.lineTo(s,o),n.stroke()});return wa={white:new ce({color:16777215,map:i,roughness:.55,metalness:.05}),offwhite:new ce({color:14275527,roughness:.6,metalness:.05}),alu:new ce({color:11117723,roughness:.4,metalness:.85}),wheel:new ce({color:7170662,roughness:.42,metalness:.8,side:Be}),titan:new ce({color:13223098,roughness:.38,metalness:.85}),gray:new ce({color:7828333,roughness:.5,metalness:.6}),rtgFin:new ce({color:4868166,roughness:.45,metalness:.7}),dark:new ce({color:2894376,roughness:.55,metalness:.3}),black:new ce({color:921104,roughness:.4,metalness:.2}),gold:new ce({color:16777215,map:t,roughness:.28,metalness:1}),copper:new ce({color:11561532,roughness:.35,metalness:.9}),glass:new ce({color:725536,roughness:.05,metalness:.6}),carbon:new ce({color:1776413,roughness:.45,metalness:.25}),solar:new ce({map:e,roughness:.25,metalness:.5}),rtg:new ce({color:6117975,roughness:.4,metalness:.75}),blue:new ce({color:3104156,roughness:.5,metalness:.2}),red:new ce({color:12076074,roughness:.5,metalness:.2})},wa}function Ut(i,t,e,n,s,r,o,a){let c=new Jt(new si(i,t,e),n);return c.position.set(s||0,r||0,o||0),c.castShadow=!0,c.receiveShadow=!0,a&&a.add(c),c}function zt(i,t,e,n,s,r){let o=new Jt(new ln(i,t,e,s||16),n);return o.castShadow=!0,o.receiveShadow=!0,r&&r.add(o),o}function un(i,t,e,n,s){let r=new C().subVectors(t,i),o=new Jt(new ln(e,e,r.length(),10),n);return o.position.copy(i).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(new C(0,1,0),r.normalize()),o.castShadow=!0,s&&s.add(o),o}var dn=.2625,$i=1.12,Ai=.95,Ki=1.2,Or=0,Fr=-1.12,rn={z:-.56,y:.555},sn={z:.3,y:.78},Mv=Math.atan2(rn.y-dn,rn.z-Ki),Ta={z:sn.z-Ki,y:sn.y-dn},Cd=rn.y-dn,ai=.4;function Sv(){let i=h=>h.index?h.toNonIndexed():h,t=h=>(h.attributes.uv||h.setAttribute("uv",new ee(new Float32Array(h.attributes.position.count*2),2)),h),e=h=>{let u=Rd(h.map(d=>t(i(d))),!1);return u.rotateZ(Math.PI/2),u.computeVertexNormals(),u},n=[];n.push(new ln(dn-.012,dn-.012,ai,56,1,!0));let s=new oa(dn-.012,40);s.rotateX(Math.PI/2),s.translate(0,-ai/2+.01,0),n.push(s);let r=new Ar(dn-.012,.012,6,56);r.rotateX(Math.PI/2),r.translate(0,ai/2-.006,0),n.push(r);let o=r.clone();o.translate(0,-ai+.012,0),n.push(o);for(let h=0;h<48;h++){let u=h/48*Math.PI*2,d=3,f=ai/d;for(let g=0;g<d;g++){let _=new si(.014,f*1.04,.014);_.rotateX((g%2?-1:1)*.28),_.translate(dn,-ai/2+f*(g+.5),0),_.rotateY(u),n.push(_)}}let a=[];for(let h=0;h<6;h++){let u=h/6*Math.PI*2,d=[];for(let f=0;f<=10;f++){let g=f/10,_=.075+g*(dn-.09),p=u+Math.sin(g*Math.PI)*.55;d.push(new C(Math.cos(p)*_,ai/2-.04-Math.sin(g*Math.PI)*.03,Math.sin(p)*_))}a.push(new ha(new Sr(d),14,.011,6,!1))}let c=new ln(.075,.085,ai*.9,20);a.push(c);let l=new ln(.045,.06,.04,16);return l.translate(0,ai*.45+.01,0),a.push(l),{drum:e(n),spokes:e(a)}}var Aa=class{constructor(t,e){this.ground=e;let n=Ti();this.root=new se,this.body=new se,this.root.add(this.body),t.add(this.root);let s=this.body,r=n.titan,o=n.gray,a=n.white,c=n.offwhite;Ut(1.16,.42,1.72,a,0,.87,.02,s);for(let tt of[-1,1])Ut(.02,.26,1.3,o,tt*.585,.86,0,s),Ut(.025,.08,.5,n.alu,tt*.59,.98,-.45,s);Ut(1.32,.045,1.92,c,0,1.1,0,s),Ut(1.1,.05,.5,n.gold,0,.66,.4,s),Ut(1.18,.3,.04,o,0,.82,.88,s);for(let tt of[-.36,.36])for(let et of[-.06,.06]){let Rt=Ut(.07,.07,.07,n.black,tt+et,.72,.92,s),Tt=zt(.022,.026,.03,n.glass,12,Rt);Tt.rotation.x=Math.PI/2,Tt.position.z=.04}for(let tt of[-.07,.07])Ut(.06,.06,.06,n.black,tt,.74,-.86,s);let l=new se;l.position.set(.3,.98,.9),s.add(l);let h=zt(.17,.17,.09,o,24,l);h.rotation.x=Math.PI/2;let u=zt(.12,.12,.1,n.alu,9,l);u.rotation.x=Math.PI/2,Ut(.24,.22,.24,n.gold,-.32,.88,.62,s),Ut(.36,.07,.22,n.dark,0,.6,-.78,s),Ut(.46,.12,.36,n.gold,.18,1.18,.1,s),Ut(.3,.1,.26,c,-.18,1.17,.22,s),Ut(.22,.14,.2,n.dark,-.32,1.19,-.15,s),Ut(.3,.08,.28,n.alu,.38,1.16,-.62,s),Ut(.5,.05,.3,o,-.1,1.15,-.55,s);for(let tt of[-.3,.05,.42])un(new C(-.58,1.13,tt),new C(.58,1.13,tt+.08),.012,n.gold,s);let d=Ut(1.66,.05,.07,r,0,1.2,.36,s);zt(.05,.05,.12,o,12,s).position.set(0,1.18,.36);for(let tt of[-1,1])un(new C(tt*.82,1.2,.36),new C(tt*.92,.86,.36),.018,r,s);zt(.075,.075,.14,c,16,s).position.set(-.26,1.2,-.62);let f=new Jt(new ri(.075,12,6,0,Math.PI*2,0,Math.PI/2),c);f.position.set(-.26,1.27,-.62),s.add(f);let g=new se;g.position.set(.42,1.16,-.25),s.add(g),zt(.035,.045,.24,o,10,g).position.y=.12,Ut(.1,.08,.1,n.dark,0,.24,0,g);let _=zt(.3,.3,.035,c,6,g);_.position.y=.3,_.rotation.set(-.95,.4,0);let p=zt(.27,.27,.04,n.gold,6,g);p.position.y=.29,p.rotation.copy(_.rotation),this.hga=_;let m=zt(.012,.012,.36,n.alu,6,s);m.position.set(.05,1.28,-.78),zt(.03,.02,.05,c,10,m).position.y=.2;let y=new se;y.position.set(0,1.02,-.92),y.rotation.x=.82,s.add(y);let x=zt(.15,.15,.66,n.rtg,20,y);x.rotation.x=Math.PI/2,x.position.z=-.38;for(let tt=0;tt<8;tt++){let et=tt/8*Math.PI*2+Math.PI/8,Rt=Ut(.014,.17,.6,n.rtgFin,0,0,-.38,y);Rt.position.x=Math.cos(et)*.235,Rt.position.y=Math.sin(et)*.235,Rt.rotation.z=et-Math.PI/2}let M=zt(.2,.2,.03,n.alu,20,y);M.rotation.x=Math.PI/2,M.position.z=-.06;let A=zt(.17,.17,.03,n.rtg,20,y);A.rotation.x=Math.PI/2,A.position.z=-.71,Ut(.36,.08,.14,o,0,-.14,.02,y);for(let tt of[-1,1])un(new C(tt*.14,-.1,.02),new C(tt*.18,.1,-.2),.015,r,y);let w=new se;w.position.set(-.46,1.12,.68),s.add(w),Ut(.14,.1,.14,o,0,.03,0,w),zt(.05,.06,.9,c,14,w).position.y=.48,zt(.058,.058,.08,n.dark,14,w).position.y=.62;for(let tt of[.6,.6+Math.PI*.8]){let et=new se;et.position.y=.55,et.rotation.y=tt,w.add(et),un(new C(0,0,0),new C(.2,0,0),.008,n.alu,et),Ut(.05,.03,.03,c,.21,0,0,et)}this.mastPan=new se,this.mastPan.position.y=.94,w.add(this.mastPan),zt(.07,.07,.07,o,14,this.mastPan).position.y=0;let b=zt(.05,.05,.46,n.dark,14,this.mastPan);b.rotation.z=Math.PI/2,b.position.y=.08,this.mastTilt=new se,this.mastTilt.position.y=.08,this.mastPan.add(this.mastTilt);let P=new se;P.position.y=.08,this.mastTilt.add(P),Ut(.4,.2,.26,a,0,.02,0,P),Ut(.24,.1,.2,c,0,.16,-.02,P);let I=zt(.075,.075,.05,n.dark,24,P);I.rotation.x=Math.PI/2,I.position.set(.02,.06,.14);let v=zt(.058,.058,.02,n.glass,24,P);v.rotation.x=Math.PI/2,v.position.set(.02,.06,.166);for(let tt of[-1,1]){let et=new se;et.position.set(tt*.13,-.07,.04),P.add(et),Ut(.1,.09,.2,c,0,0,0,et);let Rt=zt(.033,.036,.06,n.dark,16,et);Rt.rotation.x=Math.PI/2,Rt.position.z=.12;let Tt=zt(.026,.026,.01,n.glass,16,et);Tt.rotation.x=Math.PI/2,Tt.position.z=.152}for(let tt of[-1,1]){let et=Ut(.06,.05,.08,n.black,tt*.23,.04,.06,P),Rt=zt(.014,.014,.01,n.glass,10,et);Rt.rotation.x=Math.PI/2,Rt.position.z=.045}Ut(.05,.04,.04,n.red,-.15,.12,.1,P),this.eye=new Te,this.eye.position.set(0,0,.2),P.add(this.eye),this.laserOrigin=new Te,this.laserOrigin.position.set(.02,.06,.17),P.add(this.laserOrigin),this.hazcam=new Te,this.hazcam.position.set(0,.74,.97),s.add(this.hazcam);let E=new se;E.position.set(.3,.9,.98),s.add(E),zt(.075,.075,.14,o,16,E);let B=new se;B.position.y=.05,E.add(B);let Z=zt(.07,.07,.18,n.dark,16,B);Z.rotation.z=Math.PI/2,Ut(.075,.09,.86,c,0,0,.43,B),Ut(.08,.095,.1,o,0,0,.12,B);let U=new se;U.position.z=.86,B.add(U);let X=zt(.065,.065,.17,n.dark,16,U);X.rotation.z=Math.PI/2,Ut(.07,.08,.82,c,0,0,.41,U),Ut(.075,.085,.1,o,0,0,.72,U),un(new C(.05,.03,.05),new C(.05,.03,.78),.008,n.gold,U);let F=new se;F.position.z=.82,U.add(F);let J=zt(.06,.06,.15,n.dark,16,F);J.rotation.z=Math.PI/2;let H=new se;H.position.z=.1,F.add(H),zt(.11,.11,.2,o,20,H).position.set(0,-.08,.06),zt(.065,.065,.3,n.alu,16,H).position.set(0,-.3,.06),Ut(.16,.12,.16,n.dark,0,-.2,.06,H),zt(.03,.03,.08,o,12,H).position.set(0,-.48,.06);let St=zt(.013,.02,.09,n.dark,12,H);St.position.set(0,-.56,.06);for(let tt=0;tt<3;tt++){let et=zt(.008,.008,.12,n.alu,6,H),Rt=tt*2.1;et.position.set(Math.cos(Rt)*.07,-.5,.06+Math.sin(Rt)*.07)}let Bt=new se;Bt.position.set(.2,-.12,.06),H.add(Bt),Ut(.13,.16,.13,n.gold,0,-.05,0,Bt);for(let tt=0;tt<6;tt++){let et=tt*1.047;un(new C(Math.cos(et)*.05,.08,Math.sin(et)*.05),new C(Math.cos(et+.5)*.06,.03,Math.sin(et+.5)*.06),.006,n.alu,Bt)}let W=new se;W.position.set(-.2,-.1,.06),H.add(W),Ut(.12,.22,.12,n.dark,0,-.04,0,W),Ut(.1,.05,.1,n.red,0,.09,0,W),zt(.025,.025,.05,n.black,10,W).position.set(.04,-.17,.04);let Mt=zt(.025,.025,.14,n.alu,10,H);Mt.position.set(0,-.12,.2),Mt.rotation.x=.4,Ut(.06,.05,.05,n.red,.08,.02,.17,H),Ut(.05,.04,.05,n.red,-.09,.03,-.06,H);for(let tt of[.3,1.9,3.6]){let et=new Jt(new Ar(.14,.008,5,16,2.2),n.gold);et.position.set(0,-.06,.06),et.rotation.set(Math.PI/2,0,tt),H.add(et)}this.arm={az:E,sh:B,el:U,wr:F,tur:H,bit:St},this.armT=0,this.armTarget=new C(0,0,2),this.drillSpin=0;let Ct=Sv();this.wheels=[],this.rockers=[],this.bogies=[];for(let tt of[1,-1]){let et=new se;et.position.set(tt*Ai,sn.y,sn.z),s.add(et);let Rt=new C(0,0,0),Tt=new C(tt*($i-Ai),.62-sn.y,Ki-sn.z),L=new C(0,rn.y-sn.y,rn.z-sn.z);un(Rt,Tt,.045,r,et),un(Rt,L,.05,r,et);let ut=zt(.09,.09,.16,o,18,et);ut.rotation.z=Math.PI/2,Ut(.1,.16,.26,r,0,-.02,.06,et);let K=new se;K.position.copy(L),et.add(K);let lt=new C(tt*($i-Ai),.5-rn.y,Or-rn.z),Q=new C(tt*($i-Ai),.6-rn.y,Fr-rn.z);un(new C,lt,.04,r,K),un(new C,Q,.04,r,K);let Et=zt(.07,.07,.13,o,16,K);Et.rotation.z=Math.PI/2,this.rockers.push(et),this.bogies.push(K);let vt=[{parent:et,p:new C(tt*($i-Ai),dn-sn.y,Ki-sn.z),steer:!0,z:Ki,top:.62-sn.y},{parent:K,p:new C(tt*($i-Ai),dn-rn.y,Or-rn.z),steer:!1,z:Or,top:.5-rn.y},{parent:K,p:new C(tt*($i-Ai),dn-rn.y,Fr-rn.z),steer:!0,z:Fr,top:.6-rn.y}];for(let bt of vt){let Gt=new se;Gt.position.copy(bt.p),bt.parent.add(Gt);let R=bt.top-bt.p.y;if(bt.steer){let rt=zt(.065,.065,.15,o,16,Gt);rt.position.y=R,zt(.05,.05,.04,n.dark,14,Gt).position.y=R-.09}Ut(.035,R+.02,.09,r,-tt*.235,R/2,0,Gt),Ut(.06,.035,.09,r,-tt*.13,R,0,Gt);let S=new se;Gt.add(S);let Y=new Jt(Ct.drum,n.wheel);Y.castShadow=Y.receiveShadow=!0;let j=new Jt(Ct.spokes,r);j.castShadow=!0,tt>0&&(Y.rotation.y=Math.PI,j.rotation.y=Math.PI),S.add(Y,j),this.wheels.push({st:Gt,spin:S,x:tt*$i,z:bt.z,steer:bt.steer,angle:0,target:0,sign:1,side:tt,spinA:0})}}this.pos=new C(0,0,0),this.heading=0,this.v=0,this.omega=0,this.pitch=0,this.roll=0,this.bodyY=0,this.pitchV=0,this.rollV=0,this.odo=0,this.slip=0,this.warn="",this.mode="idle",this.realSpeed=!1,this.mastYaw=0,this.mastPitch=0,this.tmp=[],this.contacts=this.wheels.map(()=>new C),this.place(0,0,0)}place(t,e,n){this.pos.set(t,0,e),this.heading=n,this.v=0,this.solve(1,!0)}groundAt(t,e){return this.ground.surface(t,e)}update(t,e,n,s){let r=this.realSpeed?.042:1.5,o=this.realSpeed?.035:.42;s&&(e=0,n=0);let a="hold";Math.abs(e)>.05?a="arc":Math.abs(n)>.05&&(a="spin"),this.mode=a;let c=n*.38;for(let I of this.wheels){if(!I.steer){I.target=0;continue}let v;if(a==="spin")v=Math.atan2(I.z,-I.x);else if(a==="arc"&&Math.abs(c)>.01){let E=1/c;v=Math.atan2(I.z*Math.sign(E),(E-I.x)*Math.sign(E))}else a==="arc"?v=0:v=I.target;I.sign=1,v>Math.PI/2?(v-=Math.PI,I.sign=-1):v<-Math.PI/2&&(v+=Math.PI,I.sign=-1),I.target=v}let l=0,h=this.realSpeed?.5:2.2;for(let I of this.wheels){let v=I.target-I.angle,E=de(v,-h*t,h*t);I.angle+=E,I.st.rotation.y=I.angle,l=Math.max(l,Math.abs(I.target-I.angle))}let u=de(1-(l-.04)/.12,0,1);this.align=u;let d=Math.sin(this.pitch)*Math.sign(e||1),f=a==="arc"?e*r*u:0;this.warn="";let g=Math.abs(this.pitch)*57.3,_=Math.abs(this.roll)*57.3;f!==0&&this.pitch*Math.sign(f)>.52&&(f=0,this.warn="\u5761\u5EA6\u8D85\u904E 30\xB0\uFF0C\u6BC5\u529B\u865F\u722C\u4E0D\u4E0A\u53BB"),_>28&&(this.warn="\u5074\u50BE "+_.toFixed(0)+"\xB0\uFF0C\u6709\u7FFB\u8986\u5371\u96AA\uFF01");let p=this.realSpeed?.05:.9;this.v+=de(f-this.v,-p*t,p*t);let m=a==="spin"?n*o*u:this.v*c;a==="spin"&&(this.v=0),this.omega=m;let y=this.ground.sand(this.pos.x,this.pos.z);this.slip=de(y*(.08+Math.max(0,d)*1.6),0,.92)*(Math.abs(this.v)>.01?1:0);let x=this.v*(1-this.slip),M=this.heading+m*t,A=Math.sin(M),w=Math.cos(M),b=this.pos.x+A*x*t,P=this.pos.z+w*x*t;if(x!==0||m!==0){let I=this.ground.rocks.near(b,P,1.6,this.tmp),v=!1;for(let B of I){if(B.r*B.sy<.38)continue;let Z=B.x-b,U=B.z-P,X=Z*Math.cos(M)-U*Math.sin(M),F=Z*Math.sin(M)+U*Math.cos(M);if(Math.abs(X)<1.35+B.r*.8&&Math.abs(F)<1.5+B.r*.8){let J=B.x-this.pos.x,H=B.z-this.pos.z;(Z*Z+U*U<J*J+H*H+1e-4||m!==0)&&(v=!0)}}this.ground.obstacle(b,P,1.6)&&(v=!0),v?(this.v=0,this.warn="\u524D\u65B9\u6709\u592A\u5927\u7684\u5CA9\u77F3\u6216\u969C\u7919\u7269\uFF0C\u8ACB\u7E5E\u8DEF"):(this.pos.x=b,this.pos.z=P,this.heading=M,this.odo+=Math.abs(x*t))}this.solve(t,!1);for(let I of this.wheels){let v=I.x,E=I.z,B=m*E,U=(this.v-m*v)*Math.cos(I.angle)+B*Math.sin(I.angle);I.spinA+=U/dn*t*(1+this.slip*.8),I.spin.rotation.x=I.spinA}this.updateArm(t)}solve(t,e){let n=Math.cos(this.heading),s=Math.sin(this.heading),r=[];for(let f=0;f<6;f++){let g=this.wheels[f],_=this.pos.x+g.x*n+g.z*s,p=this.pos.z-g.x*s+g.z*n,m=this.groundAt(_,p);this.contacts[f].set(_,m,p),r.push(m+dn)}let o=[];for(let f=0;f<2;f++){let g=r[f*3],_=r[f*3+1],p=r[f*3+2],m=Math.atan2(_-p,Or-Fr),y=(Or+Fr)/2,x=(_+p)/2,M=y-Cd*Math.sin(m),A=x+Cd*Math.cos(m),b=Math.atan2(A-g,M-Ki)-Mv;b=Math.atan2(Math.sin(b),Math.cos(b));let P=Ki+Ta.z*Math.cos(b)-Ta.y*Math.sin(b),I=g+Ta.z*Math.sin(b)+Ta.y*Math.cos(b);o.push({beta:m,rho:b,pz:P,py:I})}let a=(o[0].rho+o[1].rho)/2,c=Math.atan2(o[0].py-o[1].py,2*Ai),l=(o[0].pz+o[1].pz)/2,u=(o[0].py+o[1].py)/2-(sn.z*Math.sin(a)+sn.y*Math.cos(a)),d=l-(sn.z*Math.cos(a)-sn.y*Math.sin(a));if(e)this.pitch=a,this.roll=c,this.bodyY=u,this.bodyZ=d;else{let f=Math.min(1,t*14);this.pitch+=(a-this.pitch)*f,this.roll+=(c-this.roll)*f,this.bodyY+=(u-this.bodyY)*f,this.bodyZ=(this.bodyZ||0)+(d-(this.bodyZ||0))*f}this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.set(0,this.heading,0),this.body.position.set(0,this.bodyY,this.bodyZ),this.body.rotation.set(-this.pitch,0,this.roll,"YXZ"),this.body.rotation.order="YXZ";for(let f=0;f<2;f++){let g=f===0?1:-1;this.rockers[f].rotation.x=-(o[f].rho-a),this.bogies[f].rotation.x=-(o[f].beta-o[f].rho)}this.pos.y=this.bodyY}updateArm(t){let e=this.realSpeed?.15:.6;this.armT+=de((this.armWant?1:0)-this.armT,-e*t,e*t);let n=this.armT,s=n*n*(3-2*n),r=this.arm,o={az:1.45,sh:-.05,el:-2.95,wr:1.4},a=this.armTarget,c=a.x-r.az.position.x,l=a.z-r.az.position.z,h=a.y-r.az.position.y,u=Math.atan2(c,l),d=Math.sqrt(c*c+l*l),f=.86,g=.82+.08,_=d-.16,p=h+.64,m=Math.sqrt(_*_+p*p);m=Math.min(m,f+g-.01);let y=(m*m-f*f-g*g)/(2*f*g),x=Math.acos(de(y,-1,1)),A=Math.atan2(p,_)+Math.atan2(g*Math.sin(x),f+g*Math.cos(x)),w={az:u,sh:-A,el:x,wr:A-x};r.az.rotation.y=o.az+(w.az-o.az)*s,r.sh.rotation.x=o.sh+(w.sh-o.sh)*s,r.el.rotation.x=o.el+(w.el-o.el)*s,r.wr.rotation.x=o.wr+(w.wr-o.wr)*s,this.drilling&&(this.drillSpin+=t*30),r.bit.rotation.y=this.drillSpin}aimMast(t,e,n){let s=Math.min(1,n*4);this.mastYaw+=(t-this.mastYaw)*s,this.mastPitch+=(e-this.mastPitch)*s,this.mastPan.rotation.y=this.mastYaw+Math.PI*0,this.mastTilt.rotation.x=-this.mastPitch}autonavInput(t,e){let n=t.x-this.pos.x,s=t.z-this.pos.z,r=Math.hypot(n,s);if(r<2.2)return{done:!0,fwd:0,side:0};let o=Math.atan2(n,s),a=l=>{let h=0,u=this.ground.base(this.pos.x,this.pos.z);for(let d=1;d<=4;d++){let f=d*1.6,g=this.pos.x+Math.sin(l)*f,_=this.pos.z+Math.cos(l)*f,p=this.ground.rocks.near(g,_,1.3,this.tmp);for(let y of p)y.r*y.sy>.36&&(h+=3/d);this.ground.obstacle(g,_,1.4)&&(h+=4/d),Math.abs(this.ground.base(g,_)-u)/f>.45&&(h+=3)}return h};if(!this.navT||this.navT<=0){this.navT=.6;let l=[0,.35,-.35,.7,-.7,1.1,-1.1],h=0,u=1e9;for(let d of l){let f=a(o+d)+Math.abs(d)*.8;f<u&&(u=f,h=d)}this.navOffset=h,this.navBlocked=u>8}this.navT-=e,o+=this.navOffset||0;let c=o-this.heading;return c=Math.atan2(Math.sin(c),Math.cos(c)),this.navBlocked?{done:!1,blocked:!0,fwd:0,side:0}:Math.abs(c)>.6?{fwd:0,side:Math.sign(c)}:{fwd:r<6?.55:1,side:de(c*2.2,-1,1)}}snap(){let t=this.wheels;return{x:this.pos.x,z:this.pos.z,h:this.heading,by:this.bodyY,bz:this.bodyZ||0,p:this.pitch,r:this.roll,rk:[this.rockers[0].rotation.x,this.rockers[1].rotation.x],bg:[this.bogies[0].rotation.x,this.bogies[1].rotation.x],wa:t.map(e=>e.angle),ws:t.map(e=>e.spinA),mp:this.mastPan.rotation.y,mt:this.mastTilt.rotation.x,arm:[this.arm.az.rotation.y,this.arm.sh.rotation.x,this.arm.el.rotation.x,this.arm.wr.rotation.x,this.arm.bit.rotation.y],c:this.contacts.map(e=>[e.x,e.y,e.z]),v:this.v,om:this.omega,slip:this.slip,mode:this.mode,armT:this.armT}}applySnap(t){this.root.position.set(t.x,0,t.z),this.root.rotation.set(0,t.h,0),this.body.position.set(0,t.by,t.bz),this.body.rotation.set(-t.p,0,t.r,"YXZ");for(let n=0;n<2;n++)this.rockers[n].rotation.x=t.rk[n],this.bogies[n].rotation.x=t.bg[n];this.wheels.forEach((n,s)=>{n.st.rotation.y=t.wa[s],n.spin.rotation.x=t.ws[s]}),this.mastPan.rotation.y=t.mp,this.mastTilt.rotation.x=t.mt;let e=this.arm;e.az.rotation.y=t.arm[0],e.sh.rotation.x=t.arm[1],e.el.rotation.x=t.arm[2],e.wr.rotation.x=t.arm[3],e.bit.rotation.y=t.arm[4]}worldToBody(t,e){return this.body.updateWorldMatrix(!0,!1),e.copy(t).applyMatrix4(new he().copy(this.body.matrixWorld).invert())}};var zr=3.71,Pd=2537;function bv(){let i=new br;i.moveTo(.04,-.01),i.bezierCurveTo(.18,-.03,.36,-.055,.5,-.05),i.bezierCurveTo(.58,-.045,.605,-.02,.605,0),i.bezierCurveTo(.605,.02,.58,.03,.5,.03),i.bezierCurveTo(.36,.035,.18,.02,.04,.01),i.lineTo(.04,-.01);let t=new ca(i,{depth:.006,bevelEnabled:!1,steps:1});return t.rotateX(Math.PI/2),t}var Ra=class{constructor(t,e){this.ground=e;let n=Ti();this.root=new se,t.add(this.root),this.tilt=new se,this.root.add(this.tilt);let s=this.tilt;Ut(.136,.163,.195,n.copper,0,.19,0,s),Ut(.14,.012,.2,n.gold,0,.275,0,s),Ut(.14,.012,.2,n.gold,0,.105,0,s),Ut(.03,.02,.03,n.black,0,.098,.03,s);let r=Ut(.035,.03,.03,n.black,.04,.11,.095,s);r.rotation.x=.4,zt(.004,.004,.1,n.alu,6,s).position.set(-.05,.33,-.08);for(let u=0;u<4;u++){let d=Math.PI/4+u*Math.PI/2,f=new C(Math.cos(d)*.075,.15,Math.sin(d)*.075),g=new C(Math.cos(d)*.2,.11,Math.sin(d)*.2),_=new C(Math.cos(d)*.33,.014,Math.sin(d)*.33);un(f,g,.0075,n.carbon,s),un(g,_,.0065,n.carbon,s),zt(.022,.026,.014,n.carbon,10,s).position.copy(_),Ut(.012,.03,.012,n.alu,f.x,f.y,f.z,s)}zt(.014,.016,.24,n.alu,10,s).position.y=.38;for(let[u,d]of[[.305,.05],[.415,.04]]){let f=zt(d,d,.012,n.alu,16,s);f.position.y=u;for(let g=0;g<3;g++){let _=g*2.094,p=Ut(.02,.03,.026,n.black,Math.cos(_)*(d+.012),u-.02,Math.sin(_)*(d+.012),s);p.rotation.y=-_}}let a=zt(.03,.03,.03,n.dark,12,s);a.position.y=.33;let c=zt(.028,.028,.03,n.dark,12,s);c.position.y=.44;let l=bv();this.rotors=[];for(let[u,d]of[[.33,1],[.44,-1]]){let f=new se;f.position.y=u,s.add(f);for(let g=0;g<2;g++){let _=new Jt(l,n.carbon);_.castShadow=!0,_.rotation.y=g*Math.PI,_.rotation.x=d*.06,f.add(_);let p=Ut(.06,.012,.03,n.alu,0,0,0,f);p.rotation.y=g*Math.PI,p.position.x=(g?-1:1)*.04}this.rotors.push({g:f,dir:d})}let h=new Hn({color:3814964,transparent:!0,opacity:0,depthWrite:!1,side:Be});this.discs=[.33,.44].map(u=>{let d=new Jt(new la(.05,.605,48),h);return d.rotation.x=-Math.PI/2,d.position.y=u,s.add(d),d}),this.discMat=h,Ut(.425,.01,.165,n.solar,0,.5,0,s),Ut(.435,.008,.175,n.alu,0,.493,0,s),Ut(.03,.02,.03,n.dark,0,.48,0,s),this.eyeRTE=new Te,this.eyeRTE.position.set(0,.12,.1),s.add(this.eyeRTE),this.eyeNav=new Te,this.eyeNav.position.set(0,.1,0),s.add(this.eyeNav),this.pos=new C,this.vel=new C,this.yaw=0,this.pitch=0,this.roll=0,this.rpm=0,this.battery=1,this.landed=!0,this.armed=!1,this.flightTime=0,this.flights=0,this.maxAlt=0,this.wind=new C,this.windT=0,this.warn="",this.event="",this.damaged=!1,this.agl=0}place(t,e,n){this.pos.set(t,this.ground.surface(t,e),e),this.vel.set(0,0,0),this.yaw=n,this.landed=!0,this.rpm=0,this.armed=!1,this.pitch=this.roll=0,this.damaged=!1,this.sync()}update(t,e,n,s,r,o,a){this.event="",this.warn="";let c=this.ground.surface(this.pos.x,this.pos.z);this.agl=this.pos.y-c,this.windT-=t,this.windT<0&&(this.windT=2+Math.random()*4,this.windTarget=new C((Math.random()-.5)*2.4,0,(Math.random()-.5)*2.4)),this.windTarget&&this.wind.lerp(this.windTarget,t*.4);let l=s>.2&&!this.damaged&&this.battery>.02;if(this.landed)l&&(this.armed=!0),this.armed&&(this.rpm=Math.min(1,this.rpm+t/4.5),this.rpm<.98&&l&&(this.warn="\u65CB\u7FFC\u52A0\u901F\u4E2D "+Math.round(this.rpm*Pd)+" rpm")),!l&&this.armed?(this.idle=(this.idle||0)+t,this.idle>2.5&&(this.armed=!1)):this.idle=0,this.armed||(this.rpm=Math.max(0,this.rpm-t/6)),this.armed||(this.battery=Math.min(1,this.battery+t*a/120)),this.armed&&this.rpm>=.98&&l&&(this.landed=!1,this.vel.y=.4,this.flights++,this.flightTime=0,this.maxAlt=0,this.event="takeoff"),this.pos.y=c,this.vel.set(0,0,0);else{this.flightTime+=t,this.battery=Math.max(0,this.battery-t/160);let d=s;this.battery<.12&&(this.warn="\u96FB\u91CF\u4E0D\u8DB3\uFF0C\u8ACB\u76E1\u5FEB\u964D\u843D\uFF01"),this.battery<=.02&&(d=-1,this.warn="\u96FB\u91CF\u8017\u76E1\uFF0C\u81EA\u52D5\u964D\u843D\u4E2D"),o>1e3&&(this.warn="\u96E2\u6BC5\u529B\u865F\u592A\u9060\uFF0C\u7121\u7DDA\u96FB\u8A0A\u865F\u5FAE\u5F31\uFF08"+Math.round(o)+" m\uFF09"),this.agl>24&&d>0&&(this.warn=this.warn||"\u5DF2\u8D85\u904E\u771F\u5BE6\u7D00\u9304\u9AD8\u5EA6 24 m"),this.agl>50&&(d=Math.min(d,0));let f=d*(d>0?1.6:1.2),g=de((f-this.vel.y)*1.6,-1.4,1.4);this.agl<.6&&(g+=(.6-this.agl)*.6),this.vel.y+=g*t;let _=8,p=e*_-this.vel.x,m=n*_-this.vel.z,y=zr*Math.tan(.35),x=de(p*.7,-y,y),M=de(m*.7,-y,y);this.agl<.3&&(x*=.2,M*=.2);let A=Math.cos(this.yaw),w=Math.sin(this.yaw),b=x*w+M*A,P=x*A-M*w,I=Math.atan(b/zr),v=Math.atan(P/zr);this.pitch+=(I-this.pitch)*Math.min(1,t*3),this.roll+=(v-this.roll)*Math.min(1,t*3);let E=zr*Math.tan(this.pitch),B=zr*Math.tan(this.roll),Z=E*w+B*A,U=E*A-B*w,X=.12;this.vel.x+=(Z+(this.wind.x-this.vel.x)*X)*t,this.vel.z+=(U+(this.wind.z-this.vel.z)*X)*t;let F=Math.hypot(this.vel.x,this.vel.z);if(Math.abs(r)>.05)this.yaw+=r*1.2*t;else if(F>.8&&Math.abs(e)+Math.abs(n)>.1){let $=Math.atan2(this.vel.x,this.vel.z)-this.yaw;$=Math.atan2(Math.sin($),Math.cos($)),this.yaw+=de($,-1*t,1*t)}this.pos.addScaledVector(this.vel,t);let J=this.ground.surface(this.pos.x,this.pos.z);if(this.agl=this.pos.y-J,this.maxAlt=Math.max(this.maxAlt,this.agl),this.agl<=0){let H=-this.vel.y,$=Math.hypot(this.vel.x,this.vel.z),at=this.ground.slope(this.pos.x,this.pos.z);this.pos.y=J,this.landed=!0,this.armed=s>.2,this.idle=0,H>2.2||$>2.5||at>.36?(this.damaged=!0,this.event="crash"):H>1.2||$>1.2||at>.18?this.event="hard":this.event="land",this.vel.set(0,0,0),this.pitch=0,this.roll=0,this.armed=!1}}this.damaged&&(this.warn="\u65CB\u7FFC\u8449\u7247\u53D7\u640D\uFF0C\u6A5F\u667A\u865F\u7121\u6CD5\u518D\u98DB\uFF08\u53EF\u6309\u300C\u91CD\u65B0\u90E8\u7F72\u300D\uFF09");let h=this.rpm*Pd/60*Math.PI*2,u=Math.min(h*t,.75);this.rotors.forEach(d=>{d.g.rotation.y+=u*d.dir,d.g.visible=this.rpm<.85}),this.discMat.opacity=de((this.rpm-.3)*.5,0,.22),this.sync()}snap(){return{x:this.pos.x,y:this.pos.y,z:this.pos.z,yaw:this.yaw,tx:this.tilt.rotation.x,tz:this.tilt.rotation.z,r0:this.rotors[0].g.rotation.y,r1:this.rotors[1].g.rotation.y,vis:this.rotors[0].g.visible,disc:this.discMat.opacity,rpm:this.rpm,agl:this.agl,landed:this.landed}}applySnap(t){this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(0,t.yaw,0),this.tilt.rotation.set(t.tx,0,t.tz,"YXZ"),this.rotors[0].g.rotation.y=t.r0,this.rotors[1].g.rotation.y=t.r1,this.rotors.forEach(e=>{e.g.visible=t.vis}),this.discMat.opacity=t.disc}sync(){if(this.root.position.copy(this.pos),this.root.rotation.set(0,this.yaw,0),this.tilt.rotation.set(this.pitch,0,-this.roll,"YXZ"),this.landed){let e=Math.cos(this.yaw),n=Math.sin(this.yaw),s=this.ground.surface(this.pos.x+n*.3,this.pos.z+e*.3),r=this.ground.surface(this.pos.x-n*.3,this.pos.z-e*.3),o=this.ground.surface(this.pos.x+e*.3,this.pos.z-n*.3),a=this.ground.surface(this.pos.x-e*.3,this.pos.z+n*.3);this.tilt.rotation.set(-Math.atan2(s-r,2*.3),0,Math.atan2(o-a,2*.3),"YXZ")}}};var Id=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
varying float vAlpha; varying vec3 vColor; uniform float uScale;
void main(){
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  vAlpha = aAlpha; vColor = aColor;
  float d = -mv.z; vAlpha *= 1.0 - smoothstep(150.0, 400.0, d);
}`,Ld=`
varying float vAlpha; varying vec3 vColor;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = dot(c,c)*4.0;
  float a = (1.0 - r) * vAlpha;
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vColor, a*a);
  #include <colorspace_fragment>
}`,Ca=class{constructor(t,e){let n=this.N=e?900:1800;this.p=new Float32Array(n*3),this.v=new Float32Array(n*3),this.life=new Float32Array(n),this.max=new Float32Array(n),this.size0=new Float32Array(n),this.size=new Float32Array(n),this.alpha=new Float32Array(n),this.col=new Float32Array(n*3),this.a0=new Float32Array(n);let s=new me;s.setAttribute("position",new Xt(this.p,3).setUsage(xa)),s.setAttribute("aSize",new Xt(this.size,1).setUsage(xa)),s.setAttribute("aAlpha",new Xt(this.alpha,1).setUsage(xa)),s.setAttribute("aColor",new Xt(this.col,3)),this.geo=s,this.mat=new Ke({vertexShader:Id,fragmentShader:Ld,uniforms:{uScale:{value:600}},transparent:!0,depthWrite:!1}),this.points=new Xi(s,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.i=0;for(let r=0;r<n;r++)this.p[r*3+1]=-9999}setScale(t){this.mat.uniforms.uScale.value=t*.8}emit(t,e,n,s,r,o,a,c,l,h){let u=this.i;this.i=(this.i+1)%this.N,this.p[u*3]=t,this.p[u*3+1]=e,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o,this.life[u]=0,this.max[u]=c,this.size0[u]=a,this.a0[u]=l;let d=h||1;this.col[u*3]=.62*d,this.col[u*3+1]=.42*d,this.col[u*3+2]=.28*d,this.colDirty=!0}update(t,e){let n=this.N;for(let s=0;s<n;s++){if(this.life[s]>=this.max[s]){this.alpha[s]=0;continue}this.life[s]+=t;let r=this.life[s]/this.max[s],o=Math.exp(-t*1.2),a=s*3;this.v[a]=(this.v[a]-e.x)*o+e.x,this.v[a+2]=(this.v[a+2]-e.z)*o+e.z,this.v[a+1]=this.v[a+1]*o-3.71*.06*t,this.p[a]+=this.v[a]*t,this.p[a+1]+=this.v[a+1]*t,this.p[a+2]+=this.v[a+2]*t,this.size[s]=this.size0[s]*(.5+r*2.2),this.alpha[s]=this.a0[s]*Math.min(1,r*6)*(1-r)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.colDirty&&(this.geo.attributes.aColor.needsUpdate=!0,this.colDirty=!1)}},Pa=class{constructor(t,e){let n=e?250:500;this.N=n,this.B=30;let s=new Float32Array(n*3),r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n*3);for(let l=0;l<n;l++)s[l*3]=(Math.random()-.5)*this.B*2,s[l*3+1]=Math.random()*12,s[l*3+2]=(Math.random()-.5)*this.B*2,r[l]=.03+Math.random()*.05,o[l]=.15+Math.random()*.25,a[l*3]=.9,a[l*3+1]=.72,a[l*3+2]=.55;this.base=s.slice();let c=new me;c.setAttribute("position",new Xt(s,3)),c.setAttribute("aSize",new Xt(r,1)),c.setAttribute("aAlpha",new Xt(o,1)),c.setAttribute("aColor",new Xt(a,3)),this.geo=c,this.off=new C,this.mat=new Ke({vertexShader:Id,fragmentShader:Ld,uniforms:{uScale:{value:600}},transparent:!0,depthWrite:!1}),this.points=new Xi(c,this.mat),this.points.frustumCulled=!1,t.add(this.points)}update(t,e,n,s){this.off.addScaledVector(n,t*.6);let r=this.geo.attributes.position.array,o=this.B;for(let a=0;a<this.N;a++){let c=this.base[a*3]+this.off.x-e.x,l=this.base[a*3+2]+this.off.z-e.z;c=(c%(2*o)+3*o)%(2*o)-o,l=(l%(2*o)+3*o)%(2*o)-o,r[a*3]=e.x+c,r[a*3+2]=e.z+l,r[a*3+1]=s+this.base[a*3+1]+Math.sin(performance.now()*3e-4+a)*.4}this.geo.attributes.position.needsUpdate=!0}},Ev="varying vec2 vUv; varying float vY; void main(){ vUv = uv; vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",wv=`
uniform float uTime; uniform float uDay; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 uv = vec2(vUv.x*6.0 + uTime*1.6 - vUv.y*3.0, vUv.y*5.0 - uTime*0.5);
  float s = n(uv*2.0)*0.6 + n(uv*5.0)*0.4;
  float edge = sin(vUv.x*3.14159*2.0)*0.5+0.5;
  float a = s * (1.0 - smoothstep(0.55, 1.0, vUv.y)) * smoothstep(0.0, 0.06, vUv.y) * 0.32 * uDay;
  gl_FragColor = vec4(vec3(0.72,0.52,0.36)*uDay, a);
  #include <colorspace_fragment>
}`,Ia=class{constructor(t){this.u={uTime:{value:0},uDay:{value:1}};let e=new Ke({vertexShader:Ev,fragmentShader:wv,uniforms:this.u,transparent:!0,depthWrite:!1,side:Be});this.list=[];for(let n=0;n<4;n++){let s=80+Math.random()*220,r=6+Math.random()*14,o=new ln(r*1.8,r*.5,s,24,6,!0);o.translate(0,s/2,0);let a=new Jt(o,e),c=Math.random()*Math.PI*2,l=500+Math.random()*1400;a.position.set(Math.cos(c)*l,0,Math.sin(c)*l),a.userData={vx:(Math.random()-.5)*6,vz:(Math.random()-.5)*6,life:30+Math.random()*120},t.add(a),this.list.push(a)}}update(t,e,n,s,r){this.u.uTime.value=e,this.u.uDay.value=r;for(let o of this.list){let a=o.userData;o.position.x+=a.vx*t,o.position.z+=a.vz*t,o.position.y=s(o.position.x,o.position.z)-1,o.rotation.y+=t*1.5,a.life-=t;let c=o.position.x-n.x,l=o.position.z-n.z,h=Math.hypot(c,l);if(a.life<0||h>2600||h<120){let u=Math.random()*Math.PI*2,d=600+Math.random()*1500;o.position.set(n.x+Math.cos(u)*d,0,n.z+Math.sin(u)*d),a.vx=(Math.random()-.5)*7,a.vz=(Math.random()-.5)*7,a.life=40+Math.random()*120}o.visible=r>.4}}};function Tv(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d");t.clearRect(0,0,64,128),t.fillStyle="rgba(40,22,12,0.30)",t.fillRect(4,0,56,128);for(let n=0;n<128;n+=8)t.fillStyle="rgba(25,12,6,0.55)",t.beginPath(),t.moveTo(6,n),t.quadraticCurveTo(32,n+3,58,n),t.lineTo(58,n+3),t.quadraticCurveTo(32,n+6,6,n+3),t.fill();t.fillStyle="rgba(255,220,180,0.12)",t.fillRect(0,0,4,128),t.fillRect(60,0,4,128);let e=new vn(i);return e.wrapT=ti,e.colorSpace=we,e}var La=class{constructor(t,e){this.N=e||1600,this.tracks=[];let n=Tv();this.mat=new ce({map:n,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});for(let s=0;s<2;s++){let r=new Float32Array(this.N*4*3),o=new Float32Array(this.N*4*2),a=new Float32Array(this.N*4*3),c=new Uint16Array(this.N*6);for(let u=0;u<this.N;u++){c.set([u*4,u*4+2,u*4+1,u*4+1,u*4+2,u*4+3],u*6);for(let d=0;d<4;d++)r[(u*4+d)*3+1]=-9999,a[(u*4+d)*3+1]=1}let l=new me;l.setAttribute("position",new Xt(r,3)),l.setAttribute("normal",new Xt(a,3)),l.setAttribute("uv",new Xt(o,2)),l.setIndex(new Xt(c,1));let h=new Jt(l,this.mat);h.frustumCulled=!1,h.receiveShadow=!0,h.renderOrder=1,t.add(h),this.tracks.push({g:l,m:h,last:null,i:0,v:0})}}add(t,e,n,s,r){let o=this.tracks[t],a=s/2,c=new C(e.x+n.x*a,0,e.z+n.z*a),l=new C(e.x-n.x*a,0,e.z-n.z*a);if(c.y=r(c.x,c.z)+.01,l.y=r(l.x,l.z)+.01,!o.last){o.last={L:c,R:l,p:e.clone()};return}let h=o.last.p.distanceTo(e);if(h<.25)return;if(h>3){o.last={L:c,R:l,p:e.clone()};return}let u=o.g.attributes.position.array,d=o.g.attributes.uv.array,f=o.i,g=o.v,_=o.v+h/.45,p=[o.last.L,o.last.R,c,l],m=[0,g,1,g,0,_,1,_];for(let y=0;y<4;y++)u[(f*4+y)*3]=p[y].x,u[(f*4+y)*3+1]=p[y].y,u[(f*4+y)*3+2]=p[y].z,d[(f*4+y)*2]=m[y*2],d[(f*4+y)*2+1]=m[y*2+1];o.v=_%1e3,o.i=(o.i+1)%this.N,o.g.attributes.position.needsUpdate=!0,o.g.attributes.uv.needsUpdate=!0,o.last={L:c,R:l,p:e.clone()}}},Ua=class{constructor(t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.2,"rgba(255,210,170,0.9)"),s.addColorStop(1,"rgba(255,120,60,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new vn(e);this.s=new Wi(new bi({map:r,blending:As,transparent:!0,depthWrite:!1,depthTest:!1})),this.s.visible=!1,this.s.renderOrder=5,t.add(this.s),this.t=0}flash(t){this.s.position.copy(t),this.t=.06,this.s.visible=!0;let e=.08+Math.random()*.12;this.s.scale.set(e,e,1)}update(t){this.t-=t,this.t<=0&&(this.s.visible=!1)}};function Ud(i){let t=-1200,e=400;for(let n=0;n<40;n++){let s=(t+e)/2;zs(s,i)<0?t=s:e=s}return(t+e)/2}var Av=[{id:"landing",kind:"landmark",name:"\u5967\u514B\u5854\u7DAD\u5A6D\xB7E\xB7\u5DF4\u7279\u52D2\u8457\u9678\u9EDE",en:"Octavia E. Butler Landing",x:0,z:10,known:!0,info:"2021 \u5E74 2 \u6708 18 \u65E5\uFF0C\u6BC5\u529B\u865F\u7D93\u904E\u300C\u6050\u6016\u4E03\u5206\u9418\u300D\uFF0C\u7531\u7A7A\u4E2D\u540A\u8ECA\u7528\u7E69\u7D22\u5782\u964D\u5230\u9019\u88E1\u3002NASA \u4EE5\u7F8E\u570B\u79D1\u5E7B\u4F5C\u5BB6\u5967\u514B\u5854\u7DAD\u5A6D\xB7E\xB7\u5DF4\u7279\u52D2\u70BA\u9019\u500B\u5730\u9EDE\u547D\u540D\u3002\u5730\u4E0A\u7684\u6DF1\u8272\u75D5\u8DE1\u662F\u964D\u843D\u706B\u7BAD\u5439\u8D70\u8868\u9762\u7070\u5875\u7559\u4E0B\u7684\u3002"},{id:"wright",kind:"landmark",name:"\u840A\u7279\u5144\u5F1F\u6A5F\u5834",en:"Wright Brothers Field",x:42,z:-48,known:!0,info:"2021 \u5E74 4 \u6708 19 \u65E5\uFF0C\u6A5F\u667A\u865F\u5728\u9019\u88E1\u5347\u7A7A\u5230 3 \u516C\u5C3A\u9AD8\u3001\u61F8\u505C\u7D04 30 \u79D2\u5F8C\u964D\u843D\uFF0C\u9019\u662F\u4EBA\u985E\u7B2C\u4E00\u6B21\u5728\u53E6\u4E00\u9846\u884C\u661F\u4E0A\u5B8C\u6210\u52D5\u529B\u63A7\u5236\u98DB\u884C\u3002\u6A5F\u667A\u865F\u7684\u592A\u967D\u80FD\u677F\u4E0B\u9762\uFF0C\u9084\u5E36\u8457\u4E00\u5C0F\u584A 1903 \u5E74\u840A\u7279\u98DB\u884C\u8005\u865F\u7684\u6A5F\u7FFC\u5E03\u6599\u3002"},{id:"maaz",kind:"rock",name:"M\xE1az \u706B\u6210\u5CA9",en:"M\xE1az formation",x:95,z:-130,r:.7,tint:6968390,info:"\u300CM\xE1az\u300D\u662F\u7D0D\u74E6\u970D\u8A9E\u7684\u300C\u706B\u661F\u300D\u3002\u9695\u77F3\u5751\u5E95\u7684\u9019\u5C64\u5CA9\u77F3\u662F\u706B\u6210\u5CA9\uFF0C\u7531\u7194\u5CA9\u6216\u5CA9\u6F3F\u51B7\u537B\u5F62\u6210\uFF0C\u800C\u4E0D\u662F\u539F\u672C\u4EE5\u70BA\u7684\u6E56\u5E95\u6C89\u7A4D\u5CA9\u3002\u5CA9\u77F3\u8868\u9762\u88AB\u98A8\u5439\u5F97\u5751\u5751\u6D1E\u6D1E\u3002",spec:{SiO2:48,FeO:19,MgO:6,CaO:7,Al2O3:11,Na2O:3.2,TiO2:1.1},sample:"Montdenier \u578B\u7384\u6B66\u5CA9\u6A23\u672C"},{id:"rochette",kind:"rock",name:"Rochette\uFF08\u7F85\u6B47\u7279\uFF09",en:"Rochette",x:150,z:190,r:.9,tint:5588541,info:"2021 \u5E74 9 \u6708\uFF0C\u6BC5\u529B\u865F\u5F9E\u9019\u584A\u5CA9\u77F3\u947D\u51FA\u7B2C\u4E00\u6279\u5CA9\u82AF\u300CMontdenier\u300D\u548C\u300CMontagnac\u300D\u30028 \u6708\u7B2C\u4E00\u6B21\u5728\u5225\u7684\u5CA9\u77F3\u53D6\u6A23\u6642\uFF0C\u5CA9\u77F3\u592A\u9B06\u788E\u8B8A\u6210\u7C89\u672B\uFF0C\u6A23\u672C\u7BA1\u662F\u7A7A\u7684\u3002Rochette \u662F\u7384\u6B66\u8CEA\u706B\u6210\u5CA9\uFF0C\u88C2\u7E2B\u4E2D\u6709\u9E7D\u985E\u7926\u7269\uFF0C\u8868\u793A\u5B83\u66FE\u9577\u671F\u548C\u5730\u4E0B\u6C34\u63A5\u89F8\u3002",spec:{SiO2:45,FeO:21,MgO:7,CaO:8,Al2O3:9,Na2O:2.8,TiO2:1.3},sample:"Montdenier"},{id:"seitah",kind:"landmark",name:"S\xE9\xEDtah\uFF08\u8CFD\u5854\uFF09",en:"S\xE9\xEDtah",x:fe.x,z:fe.z+20,info:"\u300CS\xE9\xEDtah\u300D\u5728\u7D0D\u74E6\u970D\u8A9E\u4E2D\u610F\u601D\u662F\u300C\u5728\u6C99\u4E2D\u300D\u3002\u9019\u88E1\u6709\u4E00\u5217\u5217\u6DF1\u8272\u6C99\u6CE2\uFF0C\u5E95\u4E0B\u7684\u5CA9\u77F3\u5BCC\u542B\u6A44\u6B16\u77F3\uFF0C\u662F\u5CA9\u6F3F\u6162\u6162\u51B7\u537B\u3001\u7926\u7269\u6C89\u6FB1\u5806\u7A4D\u800C\u6210\u7684\u3002\u6C99\u5730\u9B06\u8EDF\uFF0C\u8ECA\u8F2A\u5BB9\u6613\u6253\u6ED1\uFF0C\u6BC5\u529B\u865F\u958B\u9032\u4F86\u8981\u5C0F\u5FC3\u3002"},{id:"brac",kind:"rock",name:"Brac\uFF08\u5E03\u62C9\u514B\uFF09",en:"Brac",x:fe.x+60,z:fe.z-50,r:.75,tint:5196350,info:"\u4F4D\u5728 S\xE9\xEDtah \u7684\u5CA9\u77F3\uFF0C\u542B\u6709\u5927\u91CF\u7DA0\u8272\u7684\u6A44\u6B16\u77F3\u6676\u9AD4\u3002\u6BC5\u529B\u865F\u5728\u9019\u88E1\u5148\u7528\u947D\u982D\u78E8\u6389\u8868\u9762\uFF0C\u518D\u7528 PIXL \u548C SHERLOC \u8FD1\u8DDD\u96E2\u5206\u6790\uFF0C\u4E26\u53D6\u5F97\u5CA9\u82AF\u6A23\u672C\u3002",spec:{SiO2:41,FeO:22,MgO:24,CaO:3,Al2O3:4,Na2O:.8,TiO2:.4},sample:"Salette"},{id:"threeforks",kind:"landmark",name:"\u4E09\u5C94\u53E3\u6A23\u672C\u5EAB",en:"Three Forks Sample Depot",z:-40,info:"2022 \u5E74 12 \u6708\u5230 2023 \u5E74 1 \u6708\uFF0C\u6BC5\u529B\u865F\u5728\u9019\u7247\u5E73\u5730\u4E0A\u4E00\u652F\u4E00\u652F\u653E\u4E0B 10 \u652F\u5BC6\u5C01\u6A23\u672C\u7BA1\uFF0C\u6392\u6210\u4E4B\u5B57\u5F62\uFF0C\u4F5C\u70BA\u672A\u4F86\u300C\u706B\u661F\u6A23\u672C\u8FD4\u56DE\u300D\u4EFB\u52D9\u7684\u5099\u4EFD\u3002\u5730\u4E0A\u90A3\u4E9B\u5C0F\u5C0F\u7684\u9280\u8272\u7BA1\u5B50\u5C31\u662F\u3002"},{id:"wildcat",kind:"rock",name:"\u91CE\u8C93\u5DBA Wildcat Ridge",en:"Wildcat Ridge",z:-150,onFront:28,r:.85,tint:10255452,layered:!0,info:"\u4E09\u89D2\u6D32\u524D\u7DE3\u4E00\u584A\u7D30\u7C92\u6C89\u7A4D\u5CA9\uFF0C\u5F62\u6210\u65BC\u6578\u5341\u5104\u5E74\u524D\u6E56\u6C34\u84B8\u767C\u3001\u6CE5\u6C99\u548C\u9E7D\u985E\u6C89\u7A4D\u7684\u74B0\u5883\u30022022 \u5E74 7 \u6708\u53D6\u6A23\uFF0CSHERLOC \u5728\u9019\u88E1\u5075\u6E2C\u5230\u7576\u6642\u4EFB\u52D9\u4E2D\u6700\u8C50\u5BCC\u7684\u6709\u6A5F\u5206\u5B50\u8A0A\u865F\u3002\u6709\u6A5F\u5206\u5B50\u4E0D\u4E00\u5B9A\u4EE3\u8868\u751F\u547D\uFF0C\u4F46\u9019\u6B63\u662F\u5C0B\u627E\u53E4\u4EE3\u751F\u547D\u8DE1\u8C61\u7684\u597D\u5730\u65B9\u3002",spec:{SiO2:38,FeO:14,MgO:9,CaO:6,Al2O3:7,SO3:14,Na2O:2.1},sample:"Wildcat Ridge \u5CA9\u82AF"},{id:"hawksbill",kind:"landmark",name:"\u970D\u514B\u65AF\u6BD4\u723E\u7F3A\u53E3",en:"Hawksbill Gap",z:Gl,onFront:0,info:"\u4E09\u89D2\u6D32\u524D\u7DE3\u6BD4\u8F03\u5E73\u7DE9\u7684\u4E00\u6BB5\u659C\u5761\uFF0C\u6BC5\u529B\u865F\u5C31\u662F\u5F9E\u9019\u985E\u7F3A\u53E3\u722C\u4E0A\u4E09\u89D2\u6D32\u3002\u5169\u908A\u7684\u5CA9\u58C1\u50CF\u66F8\u9801\u4E00\u6A23\u4E00\u5C64\u5C64\u758A\u8D77\u4F86\uFF0C\u8A18\u9304\u4E86\u4E09\u5341\u591A\u5104\u5E74\u524D\u6CB3\u6C34\u628A\u6CE5\u6C99\u5E36\u9032\u6E56\u88E1\u7684\u904E\u7A0B\u3002\u9019\u88E1\u5761\u5EA6\u8F03\u7DE9\uFF0C\u662F\u958B\u4E0A\u4E09\u89D2\u6D32\u9802\u90E8\u7684\u597D\u8DEF\u7DDA\u3002"},{id:"kodiak",kind:"landmark",name:"Kodiak \u5B64\u4E18",en:"Kodiak",x:An.x+An.r*1.3,z:An.z+20,info:"\u4E09\u89D2\u6D32\u88AB\u4FB5\u8755\u5F8C\u6B98\u7559\u4E0B\u4F86\u7684\u5B64\u7ACB\u5C0F\u5C71\u3002\u6BC5\u529B\u865F\u964D\u843D\u5F8C\u4E0D\u4E45\u5C31\u5F9E\u5169\u516C\u91CC\u5916\u62CD\u5230\u5B83\u7684\u5C64\u72C0\u659C\u5761\uFF0C\u5CA9\u5C64\u7684\u50BE\u659C\u65B9\u5F0F\u548C\u5730\u7403\u4E0A\u6CB3\u6D41\u6CE8\u5165\u6E56\u6CCA\u5F62\u6210\u7684\u4E09\u89D2\u6D32\u4E00\u6A21\u4E00\u6A23\uFF0C\u8B49\u5BE6\u5091\u6FA4\u7F85\u9695\u77F3\u5751\u66FE\u7D93\u662F\u4E00\u5EA7\u6E56\u3002"},{id:"cheyava",kind:"rock",name:"\u5207\u4E9E\u74E6\u7011\u5E03 Cheyava Falls",en:"Cheyava Falls",x:-700,z:-330,channel:!0,r:1,tint:9062963,spots:!0,info:"2024 \u5E74 7 \u6708\u5728\u6D85\u96F7\u7279\u74E6\u6CB3\u8C37\uFF08Neretva Vallis\uFF09\u53E4\u6CB3\u9053\u767C\u73FE\u7684\u7BAD\u982D\u5F62\u7D05\u8272\u5CA9\u77F3\uFF0C\u4E0A\u9762\u6709\u50CF\u8C79\u7D0B\u7684\u5C0F\u6591\u9EDE\u3002\u53D6\u5F97\u7684\u6A23\u672C\u53EB\u300C\u85CD\u5BF6\u77F3\u5CFD\u8C37\u300D\u30022025 \u5E74 9 \u6708\uFF0CNASA \u5BA3\u5E03\u9019\u500B\u6A23\u672C\u5177\u6709\u300C\u53EF\u80FD\u7684\u751F\u7269\u8DE1\u8C61\u300D\uFF0C\u4F46\u9084\u9700\u8981\u628A\u6A23\u672C\u9001\u56DE\u5730\u7403\uFF0C\u624D\u80FD\u78BA\u8A8D\u662F\u4E0D\u662F\u53E4\u4EE3\u5FAE\u751F\u7269\u9020\u6210\u7684\u3002",spec:{SiO2:42,FeO:18,MgO:6,CaO:9,Al2O3:8,SO3:6,P2O5:1.4},sample:"Sapphire Canyon\uFF08\u85CD\u5BF6\u77F3\u5CFD\u8C37\uFF09"},{id:"belva",kind:"landmark",name:"Belva \u9695\u77F3\u5751",en:"Belva crater",x:wi.x+wi.r*1.15,z:wi.z,info:"\u4E09\u89D2\u6D32\u9802\u90E8\u4E00\u500B\u7D04 0.9 \u516C\u91CC\u5BEC\u7684\u9695\u77F3\u5751\uFF08\u9019\u88E1\u7E2E\u5C0F\u4E86\uFF09\u3002\u649E\u64CA\u628A\u5730\u5E95\u7684\u5CA9\u5C64\u6316\u958B\uFF0C\u8B93\u6BC5\u529B\u865F\u4E0D\u7528\u947D\u63A2\uFF0C\u5C31\u80FD\u5F9E\u5751\u58C1\u770B\u5230\u4E09\u89D2\u6D32\u5167\u90E8\u7684\u6C89\u7A4D\u5C64\u3002"},{id:"backshell",kind:"landmark",name:"\u80CC\u6BBC\u8207\u964D\u843D\u5098",en:"Backshell & parachute",x:560,z:-520,info:"2022 \u5E74 4 \u6708\uFF0C\u6A5F\u667A\u865F\u7B2C 26 \u6B21\u98DB\u884C\u6642\u5F9E\u7A7A\u4E2D\u62CD\u4E0B\u9019\u7D44\u6B98\u9AB8\u300221.5 \u516C\u5C3A\u5BEC\u7684\u964D\u843D\u5098\u4E0A\u6709\u7D05\u767D\u5716\u6848\uFF0C\u5176\u5BE6\u662F\u7528\u4E8C\u9032\u4F4D\u5BEB\u6210\u7684\u300CDare Mighty Things\uFF08\u52C7\u65BC\u6311\u6230\u5049\u5927\u7684\u4E8B\uFF09\u300D\u4EE5\u53CA JPL \u7684\u5EA7\u6A19\u3002"},{id:"skycrane",kind:"landmark",name:"\u7A7A\u4E2D\u540A\u8ECA\u649E\u64CA\u9EDE",en:"Descent stage crash site",x:760,z:300,info:"\u7A7A\u4E2D\u540A\u8ECA\u628A\u6BC5\u529B\u865F\u653E\u5230\u5730\u9762\u3001\u526A\u65B7\u7E69\u7D22\u5F8C\uFF0C\u7ACB\u523B\u5168\u901F\u98DB\u96E2\uFF0C\u6700\u5F8C\u649E\u64CA\u5728\u6578\u767E\u516C\u5C3A\u5916\uFF0C\u907F\u514D\u50B7\u5230\u63A2\u6E2C\u8ECA\u3002\u5730\u4E0A\u7684\u6DF1\u8272\u653E\u5C04\u72C0\u75D5\u8DE1\u5C31\u662F\u649E\u64CA\u7559\u4E0B\u7684\u3002"}];function Rv(i,t){let e=nn(i),n=new Us(1,3);n.deleteAttribute("normal"),n.deleteAttribute("uv"),n=Sa(n);let s=n.attributes.position,r=new C;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a);let c=1+e(r.x*1.3,r.z*1.3+r.y)*.25+e(r.x*4,r.y*4+r.z)*.06;r.multiplyScalar(c),r.y*=t,r.y<-.2*t&&(r.y=-.2*t),s.setXYZ(a,r.x,r.y,r.z)}n.computeVertexNormals();let o=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)r.fromBufferAttribute(s,a).normalize(),o[a*2]=.5+Math.atan2(r.z,r.x)/(2*Math.PI),o[a*2+1]=.5+r.y*.5;return n.setAttribute("uv",new Xt(o,2)),n}function Cv(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=new Ft(i.tint);e.fillStyle="#"+n.getHexString(),e.fillRect(0,0,256,256);for(let o=0;o<1500;o++){let a=Math.random()*.25;e.fillStyle=Math.random()>.5?`rgba(255,230,200,${a*.4})`:`rgba(20,10,5,${a*.5})`,e.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*3,1+Math.random()*3)}if(i.layered)for(let o=0;o<256;o+=6+Math.random()*8)e.fillStyle=`rgba(${Math.random()>.5?"230,200,160":"80,55,40"},0.35)`,e.fillRect(0,o,256,2+Math.random()*3);if(i.spots){for(let o=0;o<60;o++){let a=Math.random()*256,c=Math.random()*256,l=2+Math.random()*4;e.fillStyle="rgba(25,20,18,0.85)",e.beginPath(),e.arc(a,c,l,0,6.3),e.fill(),e.strokeStyle="rgba(235,215,180,0.8)",e.lineWidth=1.5,e.beginPath(),e.arc(a,c,l+1.5,0,6.3),e.stroke()}for(let o=0;o<6;o++)e.strokeStyle="rgba(240,235,220,0.7)",e.lineWidth=3,e.beginPath(),e.moveTo(Math.random()*256,0),e.lineTo(Math.random()*256,256),e.stroke()}let s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.7,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(190,120,75,0.55)"),e.fillStyle=s,e.fillRect(0,0,256,256);let r=new vn(t);return r.colorSpace=we,r}function Jl(i,t,e,n,s,r){let a=new Gi(n*2,n*2,40,40);a.rotateX(-Math.PI/2);let c=a.attributes.position;for(let g=0;g<c.count;g++)c.setY(g,re(t+c.getX(g),e+c.getZ(g),1)+.03);a.computeVertexNormals();let l=document.createElement("canvas");l.width=l.height=256;let h=l.getContext("2d"),u=h.createRadialGradient(128,128,10,128,128,128);if(u.addColorStop(0,`rgba(30,18,12,${s})`),u.addColorStop(.6,`rgba(40,25,15,${s*.5})`),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,256,256),r){h.globalCompositeOperation="destination-in",h.translate(128,128);for(let g=0;g<40;g++)h.rotate(Math.PI*2/40),h.fillStyle="rgba(0,0,0,"+(.4+Math.random()*.6)+")",h.fillRect(0,-6,128,6+Math.random()*6)}else for(let g=0;g<4;g++)h.fillStyle=`rgba(20,12,8,${s*.6})`,h.beginPath(),h.ellipse(128+(g-1.5)*50,128+g%2*30-15,30,55,g,0,6.3),h.fill();let d=new vn(l);d.colorSpace=we;let f=new Jt(a,new ce({map:d,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));f.position.set(t,0,e),f.receiveShadow=!0,i.add(f)}function Pv(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.translate(256,256);let e="DARE MIGHTY THINGS",n=(o,a,c)=>{for(let h=0;h<80;h++)t.fillStyle=c[h%c.length]?"#b8331f":"#efe9dd",t.beginPath(),t.arc(0,0,a,h/80*6.283,(h+1)/80*6.283),t.arc(0,0,o,(h+1)/80*6.283,h/80*6.283,!0),t.fill()},s=[];for(let o of e){let a=o===" "?0:o.charCodeAt(0)-64;for(let c=9;c>=0;c--)s.push(a>>c&1?1:0)}n(30,110,s.slice(0,80)),n(110,180,s.slice(40,120)),n(180,240,s.slice(80,160)),t.fillStyle="#efe9dd",t.beginPath(),t.arc(0,0,30,0,6.3),t.fill();let r=new vn(i);return r.colorSpace=we,r}var Da=class{constructor(t){this.scene=t,this.list=Av.map(n=>Object.assign({discovered:!!n.known,scanned:!1,sampled:!1,visited:!1},n)),this.obstacles=[],this.solids=[];let e=Ti();for(let n of this.list){if(n.onFront!==void 0&&(n.x=Ud(n.z)+n.onFront),n.id==="threeforks"&&(n.x=Ud(n.z)+90),n.channel){let s=n.z,r=1e9;for(let o=-90;o<=90;o+=3){let a=re(n.x,n.z+o,1);a<r&&(r=a,s=n.z+o)}n.z=s}if(n.y=re(n.x,n.z,1),n.kind==="rock"){let s=Rv(n.id.length*7+3,n.layered?.5:n.spots?.75:.62),r=new Jt(s,new ce({map:Cv(n),roughness:.85}));r.scale.set(n.r*1.1,n.r,n.r*.9),r.position.set(n.x,n.y-n.r*.12,n.z),r.rotation.y=n.x*.1,r.castShadow=r.receiveShadow=!0,t.add(r),n.mesh=r,n.top=n.y+n.r*(n.layered?.5:n.spots?.75:.62)*.85,this.solids.push({x:n.x,z:n.z,r:n.r*.95,top:n.top-n.y,y:n.y}),this.obstacles.push({x:n.x,z:n.z,r:n.r*.9})}}this.buildLandmarks(e)}get(t){return this.list.find(e=>e.id===t)}buildLandmarks(t){let e=this.get("landing");Jl(this.scene,e.x,e.z-4,9,.38,!0);let n=this.get("wright");Jl(this.scene,n.x,n.z,2.5,.25,!0);let s=this.get("threeforks"),r=new ce({color:14474460,metalness:.9,roughness:.25});for(let y=0;y<10;y++){let x=s.x+(y%2?4:-4),M=s.z-20+y*4.5,A=zt(.016,.016,.2,r,10,this.scene);A.rotation.z=Math.PI/2,A.rotation.y=y*.7,A.position.set(x,re(x,M,1)+.02,M);let w=zt(.02,.02,.04,t.dark,10,A);w.position.y=.1}let o=this.get("backshell"),a=new Jt(new aa(2.25,1.8,32,1,!0),new ce({color:13616824,roughness:.6,metalness:.3,side:Be}));a.position.set(o.x,re(o.x,o.z,1)+.7,o.z),a.rotation.set(1.9,.4,.3),a.castShadow=a.receiveShadow=!0,this.scene.add(a);let c=new Gi(21.5,21.5,30,30);c.rotateX(-Math.PI/2);let l=o.x+16,h=o.z+6,u=c.attributes.position,d=c.attributes.uv;for(let y=0;y<u.count;y++){let x=u.getX(y),M=u.getZ(y),A=Math.hypot(x,M)/10.75;u.setY(y,re(l+x,h+M,.5)+.12+Math.max(0,Math.sin(x*.7)*Math.cos(M*.5))*.25*(1-Math.min(1,A)))}c.computeVertexNormals();let f=new Jt(c,new ce({map:Pv(),transparent:!0,alphaTest:.5,roughness:.9,side:Be,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));f.material.map.wrapS=f.material.map.wrapT=xn,f.position.set(l,0,h),f.receiveShadow=!0,this.scene.add(f),this.obstacles.push({x:o.x,z:o.z,r:2.6}),this.solids.push({x:o.x,z:o.z,r:2.3,top:1.6,y:re(o.x,o.z,1)});let g=this.get("skycrane");Jl(this.scene,g.x,g.z,26,.7,!0);for(let y=0;y<14;y++){let x=y*2.4,M=1+y%5*2.2,A=g.x+Math.cos(x)*M,w=g.z+Math.sin(x)*M;Ut(.3+y%3*.5,.06+y%2*.2,.2+y%4*.3,y%3?t.alu:t.gold,A,re(A,w,1)+.05,w,this.scene).rotation.set(y,y*1.3,y*.7)}let _=zt(.35,.35,.9,t.alu,16,this.scene),p=g.x+2,m=g.z-1.5;_.position.set(p,re(p,m,1)+.3,m),_.rotation.set(1.4,.2,.6),this.obstacles.push({x:p,z:m,r:.7})}surface(t,e,n){for(let s of this.solids){let r=(t-s.x)/s.r,o=(e-s.z)/s.r,a=r*r+o*o;a<1&&(n=Math.max(n,s.y+Math.sqrt(1-a)*s.top))}return n}obstacle(t,e,n){for(let s of this.obstacles){let r=t-s.x,o=e-s.z;if(r*r+o*o<(s.r+n)*(s.r+n))return s}return null}};function Dd(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=0,c=0,l=0,h=0,u=0,d=0,f=0;for(let g=0;g<n;g++){let _=Math.random()*2-1;e?(a=.99886*a+_*.0555179,c=.99332*c+_*.0750759,l=.969*l+_*.153852,h=.8665*h+_*.3104856,u=.55*u+_*.5329522,d=-.7616*d-_*.016898,o[g]=(a+c+l+h+u+d+f+_*.5362)*.11,f=_*.115926):o[g]=_}}return s}function Iv(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r);for(let a=0;a<n;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/n,e)}return s}function Lv(){let t=new ArrayBuffer(8044),e=new DataView(t),n=(s,r)=>{for(let o=0;o<r.length;o++)e.setUint8(s+o,r.charCodeAt(o))};return n(0,"RIFF"),e.setUint32(4,36+4e3*2,!0),n(8,"WAVE"),n(12,"fmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,16e3,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),n(36,"data"),e.setUint32(40,4e3*2,!0),URL.createObjectURL(new Blob([t],{type:"audio/wav"}))}var Na=i=>440*Math.pow(2,(i-69)/12),Oa=class{constructor(){this.ready=!1,this.musicOn=!0,this.sfxOn=!0,this.musicVol=.55,this.sfxVol=.8}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}try{let o=document.createElement("audio");o.setAttribute("x-webkit-airplay","deny"),o.preload="auto",o.loop=!0,o.src=Lv(),o.play().catch(()=>{}),this.unmute=o}catch{}let t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createDynamicsCompressor(),this.master.threshold.value=-14,this.master.ratio.value=3,this.master.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicOn?this.musicVol:0,this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxOn?this.sfxVol:0,this.musicBus.connect(this.master),this.sfxBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=Iv(e,5.5,2.6),this.revGain=e.createGain(),this.revGain.gain.value=.9,this.reverb.connect(this.revGain),this.revGain.connect(this.musicBus),this.dry=e.createGain(),this.dry.gain.value=.5,this.dry.connect(this.musicBus),this.dl=e.createDelay(2),this.dr=e.createDelay(2),this.dl.delayTime.value=.62,this.dr.delayTime.value=.93,this.fb=e.createGain(),this.fb.gain.value=.38;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=2600;let s=e.createChannelMerger(2);this.delayIn=e.createGain(),this.delayIn.connect(this.dl),this.dl.connect(n),n.connect(this.dr),this.dr.connect(this.fb),this.fb.connect(this.dl),this.dl.connect(s,0,0),this.dr.connect(s,0,1);let r=e.createGain();r.gain.value=.35,s.connect(r),r.connect(this.reverb),r.connect(this.musicBus),this.noise=Dd(e,4,!1),this.pink=Dd(e,6,!0),this.initWind(),this.initRover(),this.initHeli(),this.ready=!0,this.nextChord=e.currentTime+.3,this.nextBell=e.currentTime+3,this.chordI=0,this.droneStart()}setMusic(t,e){this.musicOn=t,e!==void 0&&(this.musicVol=e),this.ctx&&this.musicBus.gain.setTargetAtTime(t?this.musicVol:0,this.ctx.currentTime,.3)}setSfx(t,e){this.sfxOn=t,e!==void 0&&(this.sfxVol=e),this.ctx&&this.sfxBus.gain.setTargetAtTime(t?this.sfxVol:0,this.ctx.currentTime,.1)}droneStart(){let t=this.ctx,e=t.createGain();e.gain.value=0,e.gain.setTargetAtTime(.11,t.currentTime,4);let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=220;for(let[o,a]of[[38,-4],[38,5],[45,0]]){let c=t.createOscillator();c.type="sawtooth",c.frequency.value=Na(o),c.detune.value=a,c.connect(n),c.start()}let s=t.createOscillator();s.frequency.value=.05;let r=t.createGain();r.gain.value=90,s.connect(r),r.connect(n.frequency),s.start(),n.connect(e),e.connect(this.dry),e.connect(this.reverb),this.drone=e}chord(t,e,n){let s=this.ctx;for(let r of t){let o=s.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.035,e+n*.35),o.gain.setTargetAtTime(0,e+n*.62,n*.18);let a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(400,e),a.frequency.linearRampToValueAtTime(1400+Math.random()*900,e+n*.5),a.frequency.linearRampToValueAtTime(500,e+n),a.Q.value=.7;for(let l of[-9,7]){let h=s.createOscillator();h.type="sawtooth",h.frequency.value=Na(r),h.detune.value=l+(Math.random()-.5)*4,h.connect(a),h.start(e),h.stop(e+n*1.4)}let c=s.createStereoPanner?s.createStereoPanner():null;c?(c.pan.value=(Math.random()-.5)*.8,a.connect(o),o.connect(c),c.connect(this.dry),c.connect(this.reverb)):(a.connect(o),o.connect(this.dry),o.connect(this.reverb))}}bell(t,e,n){let s=this.ctx,r=s.createGain();r.gain.value=n;for(let[o,a,c]of[[1,1,2.6],[2.76,.35,1.2],[5.4,.12,.6],[2,.25,1.8]]){let l=s.createOscillator();l.type="sine",l.frequency.value=Na(t)*o;let h=s.createGain();h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(a*.09,e+.008),h.gain.exponentialRampToValueAtTime(1e-4,e+c*1.6),l.connect(h),h.connect(r),l.start(e),l.stop(e+c*1.7)}r.connect(this.dry),r.connect(this.delayIn),r.connect(this.reverb)}musicTick(t){let e=this.ctx,n=e.currentTime,s=t==="night"?[[50,57,60,64,69],[46,53,57,62,65],[48,55,59,62,67],[45,52,57,60,64]]:[[50,57,62,64,69],[46,53,58,62,69],[53,60,64,67,72],[48,55,62,64,67]];for(;this.nextChord<n+.5;){let r=9+Math.random()*3;this.chord(s[this.chordI%s.length],this.nextChord,r),this.curChord=s[this.chordI%s.length],this.chordI++,this.nextChord+=r*.78}for(;this.nextBell<n+.5;){let r=[62,64,66,69,71,74,76,78,81],o=r[Math.floor(Math.random()*r.length)];this.bell(o,this.nextBell,.5+Math.random()*.5),Math.random()<.35&&this.bell(o+(Math.random()<.5?7:12),this.nextBell+.42,.35),this.nextBell+=2.2+Math.random()*5.5}}loopNoise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(),e}initWind(){let t=this.ctx,e=this.loopNoise(this.pink),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=320,n.Q.value=.6;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=900;let r=t.createGain();r.gain.value=.25,e.connect(n),n.connect(s),s.connect(r),r.connect(this.sfxBus),this.wind={bp:n,g:r,lvl:.3,tgt:.3,t:0}}initRover(){let t=this.ctx,e=t.createOscillator();e.type="sawtooth",e.frequency.value=140;let n=t.createOscillator();n.type="square",n.frequency.value=280;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=t.createGain();r.gain.value=0;let o=t.createGain();o.gain.value=.25,e.connect(s),n.connect(o),o.connect(s),s.connect(r),r.connect(this.sfxBus),e.start(),n.start();let a=this.loopNoise(this.noise),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=900,c.Q.value=1.2;let l=t.createGain();l.gain.value=0,a.connect(c),c.connect(l),l.connect(this.sfxBus),this.rov={o:e,o2:n,mg:r,ng:l,nf:c,crunchT:0}}initHeli(){let t=this.ctx,e=t.createOscillator();e.type="sawtooth",e.frequency.value=84.6;let n=t.createOscillator();n.type="triangle",n.frequency.value=169;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=600;let r=t.createGain();r.gain.value=0,e.connect(s),n.connect(s),s.connect(r);let o=t.createStereoPanner?t.createStereoPanner():null;o?(r.connect(o),o.connect(this.sfxBus)):r.connect(this.sfxBus),e.start(),n.start();let a=this.loopNoise(this.noise),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=420,c.Q.value=.8;let l=t.createGain();l.gain.value=0,a.connect(c),c.connect(l),o?l.connect(o):l.connect(this.sfxBus),this.heli={o:e,o2:n,am:r,ng:l,pan:o}}update(t,e){if(!this.ready)return;let n=this.ctx,s=n.currentTime;this.musicOn&&this.musicTick(e.night?"night":"day");let r=this.wind;r.t-=t,r.t<0&&(r.t=1.5+Math.random()*4,r.tgt=.12+Math.random()*.4),r.lvl+=(r.tgt-r.lvl)*t*.5,r.g.gain.setTargetAtTime(r.lvl*(e.heliNear?.6:1),s,.3),r.bp.frequency.setTargetAtTime(220+r.lvl*500,s,.5);let o=this.rov,a=Math.min(1,e.roverSpeed),c=e.roverAudible;o.o.frequency.setTargetAtTime(110+a*160+e.steerMotor*60,s,.1),o.o2.frequency.setTargetAtTime(220+a*330+e.steerMotor*90,s,.1),o.mg.gain.setTargetAtTime((a*.05+e.steerMotor*.035)*c,s,.08),o.ng.gain.setTargetAtTime(a*.12*c*(1+e.slip),s,.05),o.nf.frequency.setTargetAtTime(600+Math.random()*900,s,.02);let l=this.heli,h=e.heliRpm;l.o.frequency.setTargetAtTime(84.6*Math.max(.05,h),s,.1),l.o2.frequency.setTargetAtTime(169.2*Math.max(.05,h),s,.1);let u=h*e.heliGain;l.am.gain.setTargetAtTime(u*.16,s,.1),l.ng.gain.setTargetAtTime(u*.08,s,.1),l.pan&&l.pan.pan.setTargetAtTime(e.heliPan,s,.1)}laserClick(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;let s=t.createBiquadFilter();s.type="highpass",s.frequency.value=1200;let r=t.createGain();r.gain.setValueAtTime(.5,e),r.gain.exponentialRampToValueAtTime(.001,e+.03),n.connect(s),s.connect(r),r.connect(this.sfxBus),n.start(e,Math.random()*3,.04)}drill(t){if(!this.ready)return;let e=this.ctx,n=e.currentTime;if(t&&!this.drillN){let s=e.createOscillator();s.type="square",s.frequency.value=55;let r=e.createOscillator();r.frequency.value=28;let o=e.createGain();o.gain.value=.5;let a=e.createGain();a.gain.value=0,r.connect(o),o.connect(a.gain);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=500;let l=e.createBufferSource();l.buffer=this.noise,l.loop=!0;let h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=1400;let u=e.createGain();u.gain.value=.06,s.connect(c),c.connect(a),l.connect(h),h.connect(u),u.connect(a);let d=e.createGain();d.gain.value=0,d.gain.setTargetAtTime(.5,n,.1),a.connect(d),d.connect(this.sfxBus),s.start(),r.start(),l.start(),this.drillN={o:s,lfo:r,n:l,out:d}}else if(!t&&this.drillN){let s=this.drillN;this.drillN=null,s.out.gain.setTargetAtTime(0,n,.08),setTimeout(()=>{try{s.o.stop(),s.lfo.stop(),s.n.stop()}catch{}},600)}}chime(t){if(!this.ready)return;let e=this.ctx.currentTime+.02,n={discover:[74,78,81],scan:[69,74],sample:[62,69,74,78],warn:[57,56],land:[74,69],ui:[81]};(n[t]||n.ui).forEach((r,o)=>{let a=this.ctx.createOscillator();a.type=t==="warn"?"square":"sine",a.frequency.value=Na(r);let c=this.ctx.createGain();c.gain.setValueAtTime(0,e+o*.11),c.gain.linearRampToValueAtTime(t==="warn"?.04:.12,e+o*.11+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+o*.11+.5),a.connect(c),c.connect(this.sfxBus),a.start(e+o*.11),a.stop(e+o*.11+.6)})}thump(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createOscillator();n.frequency.setValueAtTime(90,e),n.frequency.exponentialRampToValueAtTime(35,e+.25);let s=t.createGain();s.gain.setValueAtTime(.4,e),s.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(s),s.connect(this.sfxBus),n.start(e),n.stop(e+.35)}};var Nd=Math.PI/180,Uv=1495978707e-1,Dv=299792.458,Od={earth:{a:1.00000261,e:.01671123,L:100.46457166,Ld:35999.37244981,w:102.93768193,wd:.32327364},mars:{a:1.52371034,e:.0933941,L:-4.55343205,Ld:19140.30268499,w:-23.94362959,wd:.44441088}};function Fd(i,t){let e=(i.L+i.Ld*t)*Nd,n=(i.w+i.wd*t)*Nd,s=e-n;s=Math.atan2(Math.sin(s),Math.cos(s));let r=s;for(let h=0;h<8;h++)r=r-(r-i.e*Math.sin(r)-s)/(1-i.e*Math.cos(r));let o=i.a*(Math.cos(r)-i.e),a=i.a*Math.sqrt(1-i.e*i.e)*Math.sin(r),c=Math.cos(n),l=Math.sin(n);return[o*c-a*l,o*l+a*c]}function kd(i){let e=(i.getTime()/864e5+24405875e-1-2451545)/36525,n=Fd(Od.earth,e),s=Fd(Od.mars,e),r=Math.hypot(s[0]-n[0],s[1]-n[1]),o=r*Uv;return{au:r,km:o,owlt:o/Dv}}var zd=77.45,Nv=Date.UTC(2021,1,18,20,55,0);function Bd(i){return(i/864e5+24405875e-1+69.184/86400-24055220028779e-7)/1.0274912517}function za(i){let t=i.getTime(),e=Bd(t)+zd/360,n=Bd(Nv)+zd/360,s=Math.floor(e)-Math.floor(n),r=e-Math.floor(e);return{sol:s,frac:r}}function $l(i){let t=Math.floor(i*86400),e=Math.floor(t/3600);t-=e*3600;let n=Math.floor(t/60);return t-=n*60,(e<10?"0":"")+e+":"+(n<10?"0":"")+n+":"+(t<10?"0":"")+t}function fn(i){if(i<60)return i.toFixed(1)+" \u79D2";let t=Math.floor(i/60),e=Math.round(i-t*60);return t+" \u5206 "+e+" \u79D2"}function Hd(i){let t=i.getUTCHours()+i.getUTCMinutes()/60;return t>=22||t<6?"\u574E\u57F9\u62C9 Canberra\uFF08\u6FB3\u6D32\uFF09":t<14?"\u99AC\u5FB7\u91CC Madrid\uFF08\u897F\u73ED\u7259\uFF09":"\u91D1\u77F3 Goldstone\uFF08\u7F8E\u570B\u52A0\u5DDE\uFF09"}var Fa=["MRO \u706B\u661F\u5075\u5BDF\u8ECC\u9053\u885B\u661F","MAVEN","TGO \u5FAE\u91CF\u6C23\u9AD4\u8ECC\u9053\u885B\u661F","Mars Express"];function Vd(i){let n=Math.floor(i/110),s=i-n*110,r=Fa[n%Fa.length];return s<25?{active:!0,name:r,left:25-s}:{active:!1,name:Fa[(n+1)%Fa.length],next:110-s}}function Gd(i){return-50+34*Math.cos((i-.58)*Math.PI*2)-6*Math.cos((i-.58)*Math.PI*4)}function Wd(i,t){return 7+.25*Math.cos((i-.3)*Math.PI*2)+.15*Math.sin(t*.7)}var ht=i=>document.getElementById(i),Zr="ontouchstart"in window||navigator.maxTouchPoints>0,Xd=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform);Zr&&document.body.classList.add("touch");fetch("version.txt",{cache:"no-store"}).then(i=>i.text()).then(i=>{i=i.trim();let t=localStorage.getItem("mr.ver");localStorage.setItem("mr.ver",i),t&&t!==i&&!sessionStorage.getItem("mr.reloaded")&&(sessionStorage.setItem("mr.reloaded","1"),window.caches?caches.keys().then(e=>Promise.all(e.map(n=>caches.delete(n)))).then(()=>location.reload()):location.reload())}).catch(()=>{});var At=Object.assign({q:Xd?"mid":"high",music:!0,musicV:.55,sfx:!0,sfxV:.8,speed:"game",time:"1",link:"comp",tele:!Xd},JSON.parse(localStorage.getItem("mr.settings")||"{}")),Nn=()=>localStorage.setItem("mr.settings",JSON.stringify(At)),Rn=ht("c"),on;try{on=new pr({canvas:Rn,antialias:At.q!=="low",powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch(i){throw ht("loadtxt").textContent="\u7121\u6CD5\u555F\u52D5 3D \u7E6A\u5716\uFF08WebGL\uFF09\u3002\u8ACB\u66F4\u65B0\u700F\u89BD\u5668\u6216\u6539\u7528\u5176\u4ED6\u700F\u89BD\u5668\u3002",i}window.APP_READY=!0;var Ov={low:1,mid:1.5,high:2}[At.q]||1.5;on.setPixelRatio(Math.min(window.devicePixelRatio||1,Ov));on.outputColorSpace=we;on.toneMapping=Tl;on.shadowMap.enabled=At.q!=="low";on.shadowMap.type=wl;var an=new mr,Nt=new en(60,1,.05,6e4);function ih(){let i=window.innerWidth,t=window.innerHeight;on.setSize(i,t,!1),Nt.aspect=i/t,Nt.updateProjectionMatrix(),Vs&&(Vs.setScale(t*on.getPixelRatio()),Qd.mat.uniforms.uScale.value=t*on.getPixelRatio()*.8)}var Fv=new Ea(an,At.q!=="high"),Hr=new Ma(an,on),Qi=new ba(an,At.q!=="high"),yn=new Da(an),Ga={rocks:Qi,base:(i,t)=>re(i,t,1),surface(i,t){let e=re(i,t,1);return e=Qi.surface(i,t,e),yn.surface(i,t,e)},sand(i,t){let e=i-fe.x,n=t-fe.z;return Ve(fe.r*.85,fe.r*.35,Math.sqrt(e*e+n*n))},slope(i,t){let n=re(i+.4,t,1)-re(i-.4,t,1),s=re(i,t+.4,1)-re(i,t-.4,1);return Math.atan(Math.hypot(n,s)/(2*.4))},obstacle:(i,t,e)=>yn.obstacle(i,t,e)},ot=new Aa(an,Ga),jd=[];(function(){let t=new mr,e=new ri(10,32,16),n=[],s=e.attributes.position;for(let l=0;l<s.count;l++){let h=s.getY(l)/10,u;h>0?u=new Ft().lerpColors(new Ft(.85,.6,.42),new Ft(.45,.28,.17),Math.pow(h,.6)):u=new Ft().lerpColors(new Ft(.55,.36,.24),new Ft(.3,.18,.11),Math.min(1,-h*3)),n.push(u.r,u.g,u.b)}e.setAttribute("color",new ee(n,3)),t.add(new Jt(e,new Hn({vertexColors:!0,side:He})));let r=new Jt(new ri(.6,8,8),new Hn({color:new Ft(6,5.6,5)}));r.position.set(4,7,-3),t.add(r);let a=new Ls(on).fromScene(t,.02).texture,c=Ti();for(let l in c)c[l].envMap=a,jd.push(c[l])})();var _t=new Ra(an,Ga),Vs=new Ca(an,At.q!=="high"),Qd=new Pa(an,At.q!=="high"),zv=new Ia(an),qd=new La(an,At.q==="low"?800:1600),tf=new Ua(an),Me=new Oa;ih();window.addEventListener("resize",ih);var Gs=new Jt(new ln(.15,.15,60,8,1,!0),new Hn({color:8257418,transparent:!0,opacity:.35,depthWrite:!1,fog:!1}));Gs.geometry.translate(0,30,0);Gs.visible=!1;an.add(Gs);var D={active:"rover",camMode:0,solT:.42,sol:1,score:0,tubes:0,path:[],waypoint:null,scan:null,core:null,started:!1,timeScale:+At.time,clock:0,targetMode:!1,downMb:0},sh=38,ef=["\u8FFD\u8E64\u93E1\u982D","\u5C0E\u822A\u76F8\u6A5F Navcam\uFF08\u6845\u6746\uFF0C\u5EE3\u89D2\uFF09","Mastcam-Z\uFF08\u8B8A\u7126\uFF0C\u53EF\u7528\u6EFE\u8F2A\u6216\u634F\u5408\uFF09","\u524D\u907F\u969C\u76F8\u6A5F Front Hazcam","\u5F8C\u907F\u969C\u76F8\u6A5F Rear Hazcam","\u96FB\u5F71\u93E1\u982D"],nf=["\u8FFD\u8E64\u93E1\u982D","RTE \u5F69\u8272\u76F8\u6A5F\uFF08\u524D\u659C\u4E0B\uFF09","\u5C0E\u822A\u76F8\u6A5F\uFF08\u4E0B\u8996\u9ED1\u767D\uFF09","\u96FB\u5F71\u93E1\u982D"],Bv={r1:"NAVCAM_LEFT",r2:"MCZ_LEFT",r3:"FRONT_HAZCAM_LEFT_A",r4:"REAR_HAZCAM_LEFT",h1:"HELI_RTE",h2:"HELI_NAV"},Yd=()=>D.active==="rover"?5:3,Dt={yaw:0,pitch:.28,dist:10,tYaw:0,tPitch:.28,tDist:10,lookYaw:0,lookPitch:-.05,fov:45,lastUser:-10,cine:0};function kv(){ot.place(0,22,Math.PI);let i=yn.get("wright");_t.place(i.x,i.z,.6)}kv();function rh(){if(!D.started)return;let i={v:1,rover:[ot.pos.x,ot.pos.z,ot.heading,ot.odo],heli:[_t.pos.x,_t.pos.z,_t.yaw,_t.battery,_t.flights,_t.damaged?1:0],solT:D.solT,sol:D.sol,score:D.score,tubes:D.tubes,path:D.path.slice(-3e3),t:yn.list.map(t=>[t.id,t.discovered?1:0,t.scanned?1:0,t.sampled?1:0,t.visited?1:0]),active:D.active,wp:D.waypoint};try{localStorage.setItem("mr.save",JSON.stringify(i))}catch{}}function Hv(){let i=JSON.parse(localStorage.getItem("mr.save")||"null");if(!i)return!1;ot.place(i.rover[0],i.rover[1],i.rover[2]),ot.odo=i.rover[3]||0,_t.place(i.heli[0],i.heli[1],i.heli[2]),_t.battery=i.heli[3],_t.flights=i.heli[4],_t.damaged=!!i.heli[5],D.solT=i.solT,D.sol=i.sol,D.score=i.score,D.tubes=i.tubes,D.path=i.path||[],D.waypoint=i.wp||null;for(let[t,e,n,s,r]of i.t){let o=yn.get(t);o&&(o.discovered=!!e,o.scanned=!!n,o.sampled=!!s,o.visited=!!r)}return i.active==="heli"&&(D.active="heli"),!0}setInterval(rh,8e3);window.addEventListener("pagehide",rh);function Pe(i,t){let e=document.createElement("div");for(e.className="toast",e.textContent=i,ht("toasts").appendChild(e),setTimeout(()=>{e.style.opacity="0"},t||4200),setTimeout(()=>e.remove(),(t||4200)+700);ht("toasts").children.length>(Zr?2:4);)ht("toasts").firstChild.remove()}var Vt={owlt:456,up:[],down:[],hist:[],cur:{fwd:0,side:0,hx:0,hz:0,up:0,yaw:0,act:"rover"},lastSent:"",log:[]};function Dn(){return At.link==="direct"?0:At.link==="comp"?Vt.owlt/120:Vt.owlt}function sf(){let i=kd(new Date);Vt.owlt=i.owlt,Vt.au=i.au,Vt.km=i.km}sf();setInterval(sf,6e4);function Ha(i,t){let e=Dn();if(e<=.01){t();return}Vt.up.push({t:D.clock+e,fn:t,label:i}),Vt.log.unshift({label:i,t:D.clock+e}),Vt.log.length=Math.min(Vt.log.length,6),Me.chime("ui"),Pe("\u{1F4E1} \u6307\u4EE4\u5DF2\u4E0A\u50B3\uFF1A"+i+"\uFF08"+fn(e)+"\u5F8C\u62B5\u9054\u706B\u661F\uFF09",3500)}function Ws(i){let t=Dn();if(t<=.01){i();return}Vt.down.push({t:D.clock+t,fn:i})}var ve=(i,t)=>Ws(()=>Pe(i,t));function ci(i){document.querySelectorAll(".modal").forEach(t=>t.classList.add("hidden")),ht(i).classList.remove("hidden"),D.modal=i}function Vr(){document.querySelectorAll(".modal").forEach(i=>i.classList.add("hidden")),D.modal=null}document.querySelectorAll("[data-close]").forEach(i=>i.addEventListener("click",Vr));document.querySelectorAll(".modal").forEach(i=>i.addEventListener("click",t=>{t.target===i&&Vr()}));function Gr(i,t){ht("cTitle").textContent=i.name,ht("cEn").textContent=i.en||"",ht("cInfo").textContent=i.info;let e=ht("cSpec");i.spec&&i.scanned?(e.classList.remove("hidden"),Vv(e,i.spec)):e.classList.add("hidden");let n="";i.kind==="rock"&&(n=i.scanned?"\u2713 \u5DF2\u5B8C\u6210 SuperCam \u5149\u8B5C\u5206\u6790":"\u5C1A\u672A\u5206\u6790\uFF1A\u9760\u8FD1\u5230 10 m \u5167\u6309 F\uFF08\u6216\u300C\u96F7\u5C04\u300D\uFF09",n+=i.sampled?"\u3000\u2713 \u5DF2\u53D6\u5F97\u5CA9\u82AF\u6A23\u672C\u300C"+i.sample+"\u300D":"\u3000\u5C1A\u672A\u53D6\u6A23\uFF1A\u8CBC\u8FD1\u4E26\u505C\u8ECA\u5F8C\u6309 G\uFF08\u6216\u300C\u53D6\u6A23\u300D\uFF09"),t&&(n=t+(n?"\u3000"+n:"")),ht("cFoot").textContent=n,ci("card")}function Vv(i,t){let e=i.getContext("2d"),n=i.width,s=i.height;e.clearRect(0,0,n,s),e.fillStyle="rgba(255,255,255,0.04)",e.fillRect(0,0,n,s);let r={SiO2:[[288,1],[251,.6]],FeO:[[259,.7],[273,.5],[404,.4],[438,.35]],MgO:[[280,.9],[285,.8],[518,.3]],CaO:[[393,.9],[397,.8],[422,.5]],Al2O3:[[309,.6],[394,.5],[396,.6]],Na2O:[[589,1],[590,.9]],TiO2:[[334,.5],[336,.6]],SO3:[[545,.3],[921,.4]],P2O5:[[253,.3],[255,.4]],K2O:[[766,.7],[770,.6]]},o=240,a=860,c=d=>40+(d-o)/(a-o)*(n-60);e.strokeStyle="rgba(255,210,170,0.35)",e.lineWidth=1,e.beginPath(),e.moveTo(40,s-28),e.lineTo(n-20,s-28),e.stroke(),e.fillStyle="#d8b896",e.font="12px sans-serif";for(let d=300;d<=800;d+=100)e.fillText(d+" nm",c(d)-16,s-10);e.fillText("SuperCam \u96F7\u5C04\u8A98\u5C0E\u64CA\u7A7F\u5149\u8B5C\uFF08\u793A\u610F\uFF09",44,16);let l=new Float32Array(n);for(let d in t){let f=t[d]/50;for(let[g,_]of r[d]||[]){let p=c(g);for(let m=Math.max(0,Math.floor(p-20));m<Math.min(n,p+20);m++)l[m]+=_*f*Math.exp(-Math.pow((m-p)/2.2,2))}}e.strokeStyle="#ffb36b",e.lineWidth=1.5,e.beginPath();for(let d=40;d<n-20;d++){let f=s-30-Math.min(1.2,l[d]+Math.random()*.01)*(s-70);d===40?e.moveTo(d,f):e.lineTo(d,f)}e.stroke();let h=n-175,u=24;e.fillStyle="rgba(20,10,6,0.6)",e.fillRect(h-8,u-14,170,18*Object.keys(t).length+10);for(let d in t)e.fillStyle="#ecd8c4",e.fillText(d,h,u+3),e.fillStyle="#c2672f",e.fillRect(h+48,u-6,t[d]*1.6,9),e.fillStyle="#ecd8c4",e.fillText(t[d]+"%",h+52+t[d]*1.6,u+3),u+=18}var le={x0:-1300,z0:-1050,size:2400,px:300},Wr=document.createElement("canvas");Wr.width=Wr.height=le.px;(function(){let t=Wr.getContext("2d"),e=t.createImageData(le.px,le.px),n=le.size/le.px,s=[0,0,0],r=new Float32Array((le.px+1)*(le.px+1));for(let o=0;o<=le.px;o++)for(let a=0;a<=le.px;a++)r[o*(le.px+1)+a]=re(le.x0+a*n,le.z0+o*n,n);for(let o=0;o<le.px;o++)for(let a=0;a<le.px;a++){let c=r[o*(le.px+1)+a],l=r[o*(le.px+1)+a+1]-c,h=r[(o+1)*(le.px+1)+a]-c,u=de(.8-(l+h)*.18,.35,1.3);Ur(le.x0+a*n,le.z0+o*n,c,Math.min(1,Math.hypot(l,h)/n),s);let d=(o*le.px+a)*4;e.data[d]=s[0]*255*u,e.data[d+1]=s[1]*255*u,e.data[d+2]=s[2]*255*u,e.data[d+3]=255}t.putImageData(e,0,0)})();var rf=(i,t,e)=>[(i-le.x0)/le.size*e,(t-le.z0)/le.size*e];function Gv(){let i=ht("mini"),t=i.getContext("2d"),e=i.width,n=D.active==="rover"?{x:z.rx,z:z.rz}:{x:z.hx,z:z.hz},s=700,r=e/s;t.save(),t.fillStyle="#2a170d",t.fillRect(0,0,e,e);let[o,a]=rf(n.x,n.z,le.px),c=s/le.size*le.px;t.imageSmoothingEnabled=!0,t.drawImage(Wr,o-c/2,a-c/2,c,c,0,0,e,e);let l=(h,u)=>[e/2+(h-n.x)*r,e/2+(u-n.z)*r];t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=2,t.beginPath(),D.path.forEach((h,u)=>{let[d,f]=l(h[0],h[1]);u?t.lineTo(d,f):t.moveTo(d,f)}),t.stroke(),of(t,l,e,!1),t.restore()}function of(i,t,e,n){for(let r of yn.list){if(!r.discovered)continue;let[o,a]=t(r.x,r.z);o<-10||a<-10||o>e+10||a>e+10||(i.fillStyle=r.kind==="rock"?r.sampled?"#8fe08a":"#ffe066":r.visited?"#8fe08a":"#ff9a4a",i.strokeStyle="#1a0d06",i.lineWidth=2,i.beginPath(),r.kind==="rock"?i.arc(o,a,n?6:5,0,6.3):i.rect(o-5,a-5,10,10),i.fill(),i.stroke(),n&&(i.fillStyle="#fff3e4",i.font="13px sans-serif",i.fillText(r.name,o+9,a+4)))}if(D.waypoint){let[r,o]=t(D.waypoint[0],D.waypoint[1]);i.strokeStyle="#7dff8a",i.lineWidth=2.5,i.beginPath(),i.arc(r,o,8,0,6.3),i.stroke(),i.beginPath(),i.moveTo(r-12,o),i.lineTo(r+12,o),i.moveTo(r,o-12),i.lineTo(r,o+12),i.stroke()}let s=(r,o,a,c)=>{let[l,h]=t(r.x,r.z);i.save(),i.translate(l,h),i.rotate(-o+Math.PI),i.fillStyle=a,i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-c),i.lineTo(c*.7,c*.8),i.lineTo(-c*.7,c*.8),i.closePath(),i.fill(),i.stroke(),i.restore()};if(s({x:z.rx,z:z.rz},z.rh,"#ffffff",n?9:8),s({x:z.hx,z:z.hz},z.hyaw,"#6fd3ff",n?7:6),D.started&&(ot.goal||_t.plan)){let r=ot.goal||_t.plan,[o,a]=t(D.active==="rover"?z.rx:z.hx,D.active==="rover"?z.rz:z.hz),[c,l]=t(r.x,r.z);i.setLineDash([4,4]),i.strokeStyle="#7dff8a",i.lineWidth=2,i.beginPath(),i.moveTo(o,a),i.lineTo(c,l),i.stroke(),i.setLineDash([])}}function Jr(){let i=ht("bigmap"),t=i.getContext("2d"),e=i.width;t.drawImage(Wr,0,0,e,e);let n=(o,a)=>rf(o,a,e);t.strokeStyle="rgba(255,255,255,0.85)",t.lineWidth=2,t.beginPath(),D.path.forEach((o,a)=>{let[c,l]=n(o[0],o[1]);a?t.lineTo(c,l):t.moveTo(c,l)}),t.stroke(),t.fillStyle="#fff",t.fillRect(20,e-26,200/le.size*e,4),t.font="12px sans-serif",t.fillText("200 m",20,e-32),t.fillText("N \u2191",e-40,24),of(t,n,e,!0);let s=ht("maplist"),r=yn.list.filter(o=>o.discovered);s.innerHTML="<b>\u5DF2\u767C\u73FE "+r.length+" / "+yn.list.length+"</b>";for(let o of r){let a=document.createElement("div");a.className="it"+((o.kind==="rock"?o.sampled:o.visited)?" done":"");let c=Math.round(Math.hypot(o.x-ot.pos.x,o.z-ot.pos.z));a.textContent=(o.kind==="rock"?"\u25CF ":"\u25A0 ")+o.name+"\u3000"+c+" m",a.addEventListener("click",()=>Gr(o)),s.appendChild(a)}}ht("bigmap").addEventListener("click",i=>{let t=i.target.getBoundingClientRect(),e=le.x0+(i.clientX-t.left)/t.width*le.size,n=le.z0+(i.clientY-t.top)/t.height*le.size;D.waypoint&&Math.hypot(D.waypoint[0]-e,D.waypoint[1]-n)<30?D.waypoint=null:D.waypoint=[e,n],Jr()});var Oe={},Gn={x:0,y:0,id:null},Va={up:!1,down:!1};window.addEventListener("keydown",i=>{if(i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="SELECT"))return;let t=i.key.toLowerCase();if(t==="tab"){i.preventDefault(),eh();return}(t===" "||t.startsWith("arrow"))&&i.preventDefault(),!Oe[t]&&(Oe[t]=!0,D.started&&(t==="escape"&&(D.modal?Vr():ci("menu")),!(D.modal&&t!=="m")&&(t==="h"&&eh(),t==="c"&&ff(),t==="f"&&oh(),t==="g"&&ah(),t==="t"&&Kr(),t==="n"&&mf(),t==="l"&&(At.tele=!At.tele,Nn(),lh()),t==="m"&&(D.modal==="map"?Vr():(ci("map"),Jr())),t==="p"&&pf(),t==="i"&&ch())))});window.addEventListener("keyup",i=>{Oe[i.key.toLowerCase()]=!1});window.addEventListener("blur",()=>{for(let i in Oe)Oe[i]=!1});var Ri=new Map,kr=0;Rn.addEventListener("pointerdown",i=>{if(Rn.setPointerCapture(i.pointerId),Ri.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ri.size===2){let[t,e]=[...Ri.values()];kr=Math.hypot(t.x-e.x,t.y-e.y)}Xa()});Rn.addEventListener("pointermove",i=>{let t=Ri.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,Ri.size===2){let[s,r]=[...Ri.values()],o=Math.hypot(s.x-r.x,s.y-r.y);kr&&cf((kr-o)*.01),kr=o;return}Wv(e,n)});var Zd=new pa,Jd=new it;Rn.addEventListener("pointerdown",i=>{D.downAt=[i.clientX,i.clientY]});Rn.addEventListener("pointerup",i=>{if(!D.targetMode||!D.downAt||Math.hypot(i.clientX-D.downAt[0],i.clientY-D.downAt[1])>8)return;let t=Rn.getBoundingClientRect();Jd.set((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1),Zd.setFromCamera(Jd,Nt);let e=Zd.intersectObjects(Hr.group.children,!1)[0];if(!e){Pe("\u6C92\u6709\u9EDE\u5230\u5730\u9762\uFF0C\u518D\u8A66\u4E00\u6B21");return}D.waypoint=[e.point.x,e.point.z],Kr();let n=D.active==="rover"?{x:z.rx,z:z.rz}:{x:z.hx,z:z.hz};Pe("\u{1F3AF} \u5C0E\u822A\u76EE\u6A19\u5DF2\u8A2D\u5B9A\uFF0C\u8DDD\u96E2 "+Math.round(Math.hypot(e.point.x-n.x,e.point.z-n.z))+" m\u3002"+Hs("N",D.active==="rover"?"AutoNav":"\u81EA\u52D5\u98DB\u884C")+"\u51FA\u767C",4500)});var af=i=>{Ri.delete(i.pointerId),Ri.size<2&&(kr=0)};Rn.addEventListener("pointerup",af);Rn.addEventListener("pointercancel",af);Rn.addEventListener("wheel",i=>{i.preventDefault(),cf(i.deltaY*.0015)},{passive:!1});function Wv(i,t){Dt.lastUser=performance.now()/1e3;let e=Wa(),n=e?.0035*(Dt.fov/50):.005;e?(Dt.lookYaw-=i*n,Dt.lookPitch=de(Dt.lookPitch-t*n,-1.3,.9)):(Dt.tYaw-=i*n,Dt.tPitch=de(Dt.tPitch+t*n,-.15,1.45))}function cf(i){Wa()?D.active==="rover"&&D.camMode===2&&(Dt.fov=de(Dt.fov*(1+i*2),4.5,19)):Dt.tDist=de(Dt.tDist*(1+i*2),D.active==="heli"?1.5:4,80)}function Wa(){return D.active==="rover"?D.camMode>=1&&D.camMode<=4:D.camMode===1||D.camMode===2}var $r=ht("joy"),lf=ht("knob");$r.addEventListener("touchstart",i=>{i.preventDefault();let t=i.changedTouches[0];Gn.id=t.identifier,uf(t),Xa()},{passive:!1});$r.addEventListener("touchmove",i=>{i.preventDefault();for(let t of i.changedTouches)t.identifier===Gn.id&&uf(t)},{passive:!1});var hf=i=>{for(let t of i.changedTouches)t.identifier===Gn.id&&(Gn.id=null,Gn.x=Gn.y=0,lf.style.transform="")};$r.addEventListener("touchend",hf);$r.addEventListener("touchcancel",hf);function uf(i){let t=$r.getBoundingClientRect(),e=(i.clientX-(t.left+t.width/2))/(t.width/2),n=(i.clientY-(t.top+t.height/2))/(t.height/2),s=Math.hypot(e,n);s>1&&(e/=s,n/=s),Gn.x=e,Gn.y=n,lf.style.transform="translate("+e*40+"px,"+n*40+"px)"}function df(i,t){let e=s=>{s.preventDefault(),Va[t]=!0,Xa()},n=s=>{s.preventDefault(),Va[t]=!1};i.addEventListener("touchstart",e,{passive:!1}),i.addEventListener("touchend",n),i.addEventListener("touchcancel",n),i.addEventListener("mousedown",e),i.addEventListener("mouseup",n),i.addEventListener("mouseleave",n)}df(ht("bUp"),"up");df(ht("bDown"),"down");var On=(i,t)=>{i.addEventListener("touchend",e=>{e.preventDefault(),Xa(),t()}),i.addEventListener("click",e=>{(!e.sourceCapabilities||!e.sourceCapabilities.firesTouchEvents)&&t()})};On(ht("bScan"),()=>oh());On(ht("bCore"),()=>ah());On(ht("bNav"),()=>mf());On(ht("bTarget"),()=>Kr());On(ht("bTele"),()=>{At.tele=!At.tele,Nn(),lh()});On(ht("bInfo"),()=>ch());On(ht("bSwitch"),()=>eh());On(ht("bCam"),()=>ff());On(ht("bMap"),()=>{ci("map"),Jr()});On(ht("bPhoto"),()=>pf());On(ht("bMenu"),()=>ci("menu"));ht("mini").addEventListener("click",()=>{ci("map"),Jr()});ht("prompt").addEventListener("click",()=>{D.promptAction&&D.promptAction()});function Xa(){D.started&&Me.start()}function Xv(){ht("sMusic").checked=At.music,ht("sMusicV").value=At.musicV,ht("sSfx").checked=At.sfx,ht("sSfxV").value=At.sfxV,ht("sQ").value=At.q,ht("sSpeed").value=At.speed,ht("sTime").value=At.time,ht("sLink").value=At.link,ot.realSpeed=At.speed==="real",D.timeScale=At.time==="real"?0:+At.time}Xv();ht("sMusic").addEventListener("change",i=>{At.music=i.target.checked,Me.setMusic(At.music),Nn()});ht("sMusicV").addEventListener("input",i=>{At.musicV=+i.target.value,Me.setMusic(At.music,At.musicV),Nn()});ht("sSfx").addEventListener("change",i=>{At.sfx=i.target.checked,Me.setSfx(At.sfx),Nn()});ht("sSfxV").addEventListener("input",i=>{At.sfxV=+i.target.value,Me.setSfx(At.sfx,At.sfxV),Nn()});ht("sQ").addEventListener("change",i=>{At.q=i.target.value,Nn(),rh(),Pe("\u756B\u8CEA\u8A2D\u5B9A\u6703\u5728\u91CD\u65B0\u8F09\u5165\u5F8C\u5957\u7528"),setTimeout(()=>location.reload(),600)});ht("sSpeed").addEventListener("change",i=>{At.speed=i.target.value,ot.realSpeed=At.speed==="real",Nn(),Pe(ot.realSpeed?"\u771F\u5BE6\u901F\u5EA6\uFF1A\u6BC5\u529B\u865F\u6700\u5FEB\u6BCF\u79D2 4.2 \u516C\u5206\uFF0C\u6BCF\u5C0F\u6642\u7D04 152 \u516C\u5C3A":"\u904A\u6232\u901F\u5EA6\uFF1A\u6BCF\u79D2 1.5 \u516C\u5C3A")});ht("sTime").addEventListener("change",i=>{At.time=i.target.value,D.timeScale=At.time==="real"?0:+At.time,Nn(),At.time==="real"&&Pe("\u73FE\u5728\u986F\u793A\u5091\u6FA4\u7F85\u9695\u77F3\u5751\u7684\u771F\u5BE6\u7576\u5730\u6642\u9593\uFF08Sol "+za(new Date).sol+"\uFF09")});ht("sLink").addEventListener("change",i=>{At.link=i.target.value,Nn(),Vt.hist.length=0,Pe(At.link==="direct"?"\u76F4\u63A5\u9059\u63A7\uFF1A\u6C92\u6709\u901A\u8A0A\u5EF6\u9072\uFF08\u73FE\u5BE6\u4E2D\u505A\u4E0D\u5230\uFF09":At.link==="comp"?"\u58D3\u7E2E\u5EF6\u9072\uFF1A"+fn(Dn())+"\u3002\u6307\u4EE4\u548C\u756B\u9762\u90FD\u6703\u665A\u5230":"\u771F\u5BE6\u5EF6\u9072\uFF1A"+fn(Vt.owlt)+"\u3002\u8ACB\u7528 AutoNav \u548C\u98DB\u884C\u8A08\u756B\uFF0C\u50CF JPL \u5718\u968A\u4E00\u6A23\u898F\u5283",6e3)});document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{At.time==="real"&&(At.time="1",ht("sTime").value="1",D.timeScale=1,Nn()),D.solT=+i.dataset.t}));ht("bRedeploy").addEventListener("click",()=>{let i=Math.cos(ot.heading),t=Math.sin(ot.heading);_t.place(ot.pos.x+i*4-t*2,ot.pos.z-t*4-i*2,ot.heading),_t.battery=1,Vr(),Pe("\u6A5F\u667A\u865F\u5DF2\u91CD\u65B0\u90E8\u7F72\u5728\u6BC5\u529B\u865F\u65C1\u908A")});ht("bHelp").addEventListener("click",()=>ci("help"));ht("bAbout").addEventListener("click",()=>ci("about"));ht("bReset").addEventListener("click",()=>{confirm("\u78BA\u5B9A\u8981\u6E05\u9664\u9032\u5EA6\uFF0C\u91CD\u65B0\u958B\u59CB\u4EFB\u52D9\u55CE\uFF1F")&&(localStorage.removeItem("mr.save"),location.reload())});function eh(){D.scan||D.core||(D.targetMode&&Kr(),D.active=D.active==="rover"?"heli":"rover",D.camMode=0,Dt.tDist=D.active==="heli"?6:10,Dt.tPitch=.3,qa(),ht("bSwitch").textContent=D.active==="rover"?"\u{1F681}":"\u{1F699}",Pe(D.active==="heli"?"\u5207\u63DB\u5230\u6A5F\u667A\u865F\u76F4\u5347\u6A5F\u3002\u6309\u4F4F\u7A7A\u767D\u9375\uFF08\u6216\u300C\u4E0A\u5347\u300D\uFF09\u8D77\u98DB":"\u5207\u63DB\u5230\u6BC5\u529B\u865F\u63A2\u6E2C\u8ECA"),Me.chime("ui"))}function ff(){D.camMode=(D.camMode+1)%(D.active==="rover"?ef.length:nf.length),Dt.fov=19,Dt.lookYaw=0,Dt.lookPitch=-.08,qa()}function qa(){ht("camlabel").textContent=(D.active==="rover"?ef:nf)[D.camMode],Rn.style.filter=D.active==="heli"&&D.camMode===2?"grayscale(1) contrast(1.15)":"",ht("reticle").style.display=D.active==="rover"&&(D.camMode===1||D.camMode===2)?"block":"none";let i=Bv[(D.active==="rover"?"r":"h")+D.camMode];document.body.classList.toggle("feed",!!i),document.body.classList.toggle("fisheye",D.active==="rover"&&(D.camMode===3||D.camMode===4)),ht("feedId").textContent=i||""}function pf(){on.render(an,Nt),Rn.toBlob(t=>{if(!t)return;let e=document.createElement("a"),n=new Date;e.download="mars-sol"+D.sol+"-"+n.getHours()+n.getMinutes()+n.getSeconds()+".png",e.href=URL.createObjectURL(t),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)});let i=ht("flash")||(()=>{let t=document.createElement("div");return t.id="flash",document.body.appendChild(t),t})();i.style.transition="none",i.style.opacity="0.7",requestAnimationFrame(()=>{i.style.transition="opacity .4s",i.style.opacity="0"}),Pe("\u5DF2\u62CD\u7167\u5B58\u6A94")}function Xr(i,t,e){let n=null,s=i,r=e||ot.pos;for(let o of yn.list){if(t&&o.kind!==t)continue;let a=Math.hypot(o.x-r.x,o.z-r.z);a<s&&(s=a,n=o)}return n?{t:n,d:s}:null}function qr(i,t,e){let s=Math.atan2(i-ot.pos.x,t-ot.pos.z)-ot.heading;return s=Math.atan2(Math.sin(s),Math.cos(s)),Math.abs(s)<e}var $d=["Bellegarde","Quartier","Issole","Coulettes","Robine","Malay","Hahonih","Atsah","Swift Run","Skyland","Berea","Amalik","Lefroy Bay","Pilot Mountain","Pelican Point","Mageik","Shuyak","Kukaklek","Silver Mountain","Bunsen Peak"];function qv(){if(!D.started||D.scan||D.core)return;if(D.active!=="rover"){ve("\u96F7\u5C04\u5149\u8B5C\u5100 SuperCam \u88DD\u5728\u6BC5\u529B\u865F\u7684\u6845\u6746\u4E0A\uFF0C\u8ACB\u5148\u5207\u63DB\u5230\u6BC5\u529B\u865F");return}let i=null,t=null,e=Xr(11,"rock");if(e&&qr(e.t.x,e.t.z,1.2))i=e.t,t=new C(e.t.x,e.t.top-.1,e.t.z);else{let n=Qi.near(ot.pos.x,ot.pos.z,9,[]),s=null,r=1e9;for(let l of n){if(l.r<.12)continue;let h=Math.hypot(l.x-ot.pos.x,l.z-ot.pos.z);h>2.2&&h<r&&qr(l.x,l.z,1)&&(r=h,s=l)}if(!s){ve("\u524D\u65B9 10 m \u5167\u6C92\u6709\u9069\u5408\u5206\u6790\u7684\u5CA9\u77F3"),Me.chime("warn");return}if(s.scanned){ve("\u9019\u584A\u5CA9\u77F3\u5DF2\u7D93\u5206\u6790\u904E\u4E86");return}t=new C(s.x,s.y+s.r*s.sy*.7,s.z),s.scanned=!0;let o=$d[Math.floor(Math.abs(s.x*7+s.z*13)%$d.length)],a=Ga.sand(s.x,s.z)>.3?"ol":s.type===2?"sed":"bas",c={bas:{name:"\u7384\u6B66\u5CA9",spec:{SiO2:47,FeO:18,MgO:8,CaO:8,Al2O3:10,Na2O:3},info:"\u6697\u8272\u3001\u7D30\u7C92\u7684\u706B\u6210\u5CA9\uFF0C\u7531\u7194\u5CA9\u51B7\u537B\u5F62\u6210\uFF0C\u662F\u706B\u661F\u8868\u9762\u6700\u5E38\u898B\u7684\u5CA9\u77F3\u3002"},ol:{name:"\u6A44\u6B16\u77F3\u5CA9",spec:{SiO2:41,FeO:21,MgO:22,CaO:4,Al2O3:5,Na2O:1},info:"\u5BCC\u542B\u7DA0\u8272\u6A44\u6B16\u77F3\u7684\u5CA9\u77F3\u3002\u6A44\u6B16\u77F3\u9047\u6C34\u6703\u8B8A\u8CEA\uFF0C\u7559\u5B58\u4E0B\u4F86\u4EE3\u8868\u9019\u88E1\u5F8C\u4F86\u6C92\u6709\u9577\u671F\u6D78\u6C34\u3002"},sed:{name:"\u6C89\u7A4D\u5CA9",spec:{SiO2:40,FeO:15,MgO:10,CaO:6,Al2O3:8,SO3:11},info:"\u4E00\u5C64\u5C64\u7684\u7D30\u7C92\u6C89\u7A4D\u5CA9\uFF0C\u542B\u786B\u9178\u9E7D\uFF0C\u53EF\u80FD\u662F\u53E4\u4EE3\u6E56\u6C34\u84B8\u767C\u5F8C\u7559\u4E0B\u7684\u3002"}}[a];i={generic:!0,kind:"rock",name:o+"\uFF08"+c.name+"\uFF09",en:"unnamed target",info:c.info,spec:c.spec,scanned:!1}}D.scan={t:0,target:i,point:t,shots:0},ve("SuperCam \u96F7\u5C04\u958B\u59CB\u5206\u6790\uFF1A"+i.name.split("\uFF08")[0])}function Yv(){if(!D.started||D.scan||D.core)return;if(D.active!=="rover"){ve("\u947D\u53D6\u5CA9\u82AF\u8981\u7528\u6BC5\u529B\u865F\u7684\u6A5F\u68B0\u624B\u81C2\uFF0C\u8ACB\u5148\u5207\u63DB\u5230\u6BC5\u529B\u865F");return}if(D.tubes>=sh){ve("\u6A23\u672C\u7BA1\u5DF2\u7D93\u7528\u5B8C\u4E86");return}let i=Xr(3.6,"rock");if(!i||!qr(i.t.x,i.t.z,.75)){ve("\u8981\u53D6\u6A23\u8ACB\u628A\u8ECA\u982D\u5C0D\u6E96\u76EE\u6A19\u5CA9\u77F3\uFF0C\u958B\u5230 3 \u516C\u5C3A\u5167\uFF08\u904A\u6232\u4E2D\u53EA\u6709\u547D\u540D\u5CA9\u77F3\u53EF\u4EE5\u53D6\u6A23\uFF09"),Me.chime("warn");return}if(Math.abs(ot.v)>.02){ve("\u53D6\u6A23\u524D\u8981\u5148\u505C\u8ECA");return}if(i.t.sampled){ve("\u9019\u584A\u5CA9\u77F3\u5DF2\u7D93\u53D6\u904E\u6A23\u672C\u4E86");return}D.core={t:0,target:i.t,phase:"deploy"};let t=new C(i.t.x,i.t.top,i.t.z);ot.worldToBody(t,ot.armTarget),ot.armWant=!0,ve("\u6A5F\u68B0\u624B\u81C2\u5C55\u958B\uFF0C\u6E96\u5099\u947D\u53D6\u5CA9\u82AF")}function oh(){if(!(!D.started||D.scan||D.core)){if(D.active!=="rover"){Pe("\u96F7\u5C04\u5149\u8B5C\u5100 SuperCam \u88DD\u5728\u6BC5\u529B\u865F\u7684\u6845\u6746\u4E0A\uFF0C\u8ACB\u5148\u5207\u63DB\u5230\u6BC5\u529B\u865F");return}Ha("SuperCam \u96F7\u5C04\u5149\u8B5C\u5206\u6790",qv)}}function ah(){if(!(!D.started||D.scan||D.core)){if(D.active!=="rover"){Pe("\u947D\u53D6\u5CA9\u82AF\u8981\u7528\u6BC5\u529B\u865F\u7684\u6A5F\u68B0\u624B\u81C2\uFF0C\u8ACB\u5148\u5207\u63DB\u5230\u6BC5\u529B\u865F");return}Ha("\u6A5F\u68B0\u624B\u81C2\u947D\u53D6\u5CA9\u82AF",Yv)}}function Kr(){D.targetMode=!D.targetMode,document.body.classList.toggle("targeting",D.targetMode),Pe(D.targetMode?"\u{1F3AF} \u9EDE\u756B\u9762\u4E0A\u7684\u5730\u9762\uFF0C\u8A2D\u5B9A\u5C0E\u822A\u76EE\u6A19\uFF08\u4E5F\u53EF\u4EE5\u5728\u5730\u5716\u4E0A\u9EDE\uFF09":"\u5DF2\u53D6\u6D88\u9078\u76EE\u6A19",3e3)}function mf(){if(!D.started)return;if(!D.waypoint){Pe("\u5148\u8A2D\u5B9A\u5C0E\u822A\u76EE\u6A19\uFF1A\u9EDE\u300C\u76EE\u6A19\u300D\u518D\u9EDE\u5730\u9762\uFF0C\u6216\u5728\u5730\u5716\u4E0A\u9EDE\u4E00\u4E0B"),D.targetMode||Kr();return}let i={x:D.waypoint[0],z:D.waypoint[1]};if(D.active==="rover"){let t=Math.hypot(i.x-ot.pos.x,i.z-ot.pos.z);Ha("AutoNav \u81EA\u4E3B\u5C0E\u822A "+Math.round(t)+" m",()=>{ot.goal=i,ot.navStuck=0,ve("\u{1F9ED} \u6BC5\u529B\u865F\u958B\u59CB AutoNav\uFF1A\u81EA\u5DF1\u770B\u8DEF\u3001\u907F\u958B\u5CA9\u77F3\uFF0C\u524D\u5F80\u76EE\u6A19")})}else{if(_t.damaged){Pe("\u6A5F\u667A\u865F\u65CB\u7FFC\u53D7\u640D\uFF0C\u7121\u6CD5\u98DB\u884C");return}let t=Math.hypot(i.x-_t.pos.x,i.z-_t.pos.z),e=Math.min(24,10+t/40);Ha("\u6A5F\u667A\u865F\u98DB\u884C\u8A08\u756B "+Math.round(t)+" m\u3001\u9AD8\u5EA6 "+Math.round(e)+" m",()=>{_t.plan={x:i.x,z:i.z,alt:e,phase:"up"},ve("\u{1F681} \u6A5F\u667A\u865F\u4F9D\u98DB\u884C\u8A08\u756B\u81EA\u4E3B\u98DB\u884C")})}}function ch(){let i=Xr(D.active==="heli"?40:30,null,D.active==="heli"?_t.pos:ot.pos);i?(i.t.discovered=!0,Gr(i.t)):(ci("map"),Jr())}function Zv(i){if(D.scan){let t=D.scan;t.t+=i;let e=new C;ot.eye.getWorldPosition(e);let n=t.point.clone().sub(e),s=Math.atan2(n.x,n.z)-ot.heading;s=Math.atan2(Math.sin(s),Math.cos(s));let r=Math.atan2(n.y,Math.hypot(n.x,n.z));if(ot.aimMast(s,r,i),t.t>1&&t.t<3.6&&(t.next=(t.next||0)-i,t.next<=0&&(t.next=.1,tf.flash(t.point.clone().add(new C((Math.random()-.5)*.04,0,(Math.random()-.5)*.04))),Me.laserClick())),Ba(Math.min(1,t.t/4),"SuperCam \u96F7\u5C04\u5206\u6790\u4E2D\u2026"),t.t>4){Ba(0);let o=t.target;D.scan=null,o.scanned||(o.scanned=!0,D.score+=o.generic?5:30),Me.chime("scan"),Ws(()=>Gr(o,"\u5206\u6790\u5B8C\u6210\uFF01"))}}if(D.core){let t=D.core;if(t.t+=i,t.phase==="deploy"&&ot.armT>.99&&(t.phase="drill",t.t=0,ot.drilling=!0,Me.drill(!0)),t.phase==="drill"){if(Ba(Math.min(1,t.t/6),t.t<2.5?"\u7814\u78E8\u5CA9\u77F3\u8868\u9762\u2026":"\u947D\u53D6\u5CA9\u82AF\u4E2D\u2026"),Math.random()<i*20){let e=new C;ot.arm.bit.getWorldPosition(e),Vs.emit(e.x,e.y-.05,e.z,(Math.random()-.5)*.4,.2+Math.random()*.3,(Math.random()-.5)*.4,.12,1.5,.6,1.2)}t.t>6&&(t.phase="stow",ot.drilling=!1,Me.drill(!1),ot.armWant=!1,Ba(0))}if(t.phase==="stow"&&ot.armT<.01){let e=t.target;D.core=null,e.sampled=!0,D.tubes++,D.score+=60,Me.chime("sample"),ve("\u53D6\u5F97\u6A23\u672C\u300C"+e.sample+"\u300D\uFF01\u6A23\u672C\u7BA1 "+D.tubes+" / "+sh,6e3),Ws(()=>Gr(e,"\u5CA9\u82AF\u5DF2\u5BC6\u5C01\u4FDD\u5B58\u3002"))}}else D.scan||(ot.armWant=!1)}function Ba(i,t){let e=ht("progress");if(i<=0){e.style.display="none";return}e.style.display="block",ht("progbar").style.width=i*100+"%",ht("progtxt").textContent=t}function Jv(){for(let i of yn.list){let t=Math.hypot(i.x-ot.pos.x,i.z-ot.pos.z),e=Math.hypot(i.x-_t.pos.x,i.z-_t.pos.z),n=_t.landed?20:Math.max(30,_t.agl*3);!i.discovered&&(t<55||e<n)&&(i.discovered=!0,D.score+=10,ve("\u767C\u73FE\u65B0\u5730\u9EDE\uFF1A"+i.name+(e<n&&t>=55?"\uFF08\u6A5F\u667A\u865F\u7A7A\u4E2D\u5075\u5BDF\uFF09":""),5e3),Me.chime("discover")),i.discovered&&!i.visited&&i.kind==="landmark"&&(t<22||e<30&&!_t.landed&&_t.agl<40)&&(i.visited=!0,D.score+=20,ve("\u62B5\u9054\u300C"+i.name+"\u300D\uFF0C\u9EDE\u4E0B\u65B9\u63D0\u793A\u67E5\u770B\u8CC7\u6599",5e3))}}var $v=new C,ji=new C,Br=new En;function gf(i,t){let e=D.active==="rover",n=$v.set(e?z.rx:z.hx,e?z.rby+1.2:z.hy+.3,e?z.rz:z.hz),s=D.camMode,r=60;if(Nt.up.set(0,1,0),s===0||s===Yd()){let o=e?z.rh:z.hyaw,a=t-Dt.lastUser>2.5;if(s===Yd())Dt.cine+=i*.08,Dt.tYaw=o+Math.PI+Math.sin(Dt.cine)*1.6,Dt.tPitch=.15+Math.sin(Dt.cine*.7)*.12,Dt.tDist=(e?9:5)+Math.sin(Dt.cine*.5)*3;else if(a&&(e?Math.abs(z.rv)>.03||Math.abs(z.rom)>.02:Math.hypot(z.hvx,z.hvz)>.8)){let u=o+Math.PI-Dt.tYaw;u=Math.atan2(Math.sin(u),Math.cos(u)),Dt.tYaw+=u*Math.min(1,i*.8)}let c=Dt.tYaw-Dt.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),Dt.yaw+=c*Math.min(1,i*6),Dt.pitch+=(Dt.tPitch-Dt.pitch)*Math.min(1,i*6),Dt.dist+=(Dt.tDist-Dt.dist)*Math.min(1,i*5);let l=Math.cos(Dt.pitch);Nt.position.set(n.x+Math.sin(Dt.yaw)*l*Dt.dist,n.y+Math.sin(Dt.pitch)*Dt.dist,n.z+Math.cos(Dt.yaw)*l*Dt.dist);let h=re(Nt.position.x,Nt.position.z,1)+.35;Nt.position.y<h&&(Nt.position.y=h),Nt.lookAt(n),e&&!D.scan&&ot.aimMast(0,-.1,i)}else if(e)if(s===1||s===2)D.scan||ot.aimMast(Dt.lookYaw,Dt.lookPitch,i),ot.eye.getWorldPosition(Nt.position),ji.set(0,0,1).applyQuaternion(ot.eye.getWorldQuaternion(Br)),Nt.lookAt(ji.add(Nt.position)),r=s===1?72:Dt.fov;else{ot.aimMast(0,-.1,i);let o=s===4;ot.hazcam.getWorldPosition(Nt.position),o&&Nt.position.copy(ot.body.localToWorld(ji.set(0,.76,-.95))),ot.body.getWorldQuaternion(Br),ji.set(Math.sin(Dt.lookYaw)*(o?-1:1),-.42+Dt.lookPitch,Math.cos(Dt.lookYaw)*(o?-1:1)).applyQuaternion(Br),Nt.lookAt(ji.add(Nt.position)),r=104}else(s===1?_t.eyeRTE:_t.eyeNav).getWorldPosition(Nt.position),s===1?(_t.tilt.getWorldQuaternion(Br),ji.set(Math.sin(Dt.lookYaw)*.9,-.42+Dt.lookPitch,Math.cos(Dt.lookYaw)*.9).applyQuaternion(Br),Nt.lookAt(ji.add(Nt.position)),r=50):(r=90,Nt.up.set(Math.sin(z.hyaw),0,Math.cos(z.hyaw)),Nt.lookAt(Nt.position.x,Nt.position.y-10,Nt.position.z));Nt.fov+=(r-Nt.fov)*Math.min(1,i*6),Math.abs(r-Nt.fov)<.05&&(Nt.fov=r),Nt.near=Wa()?.03:.08,Nt.updateProjectionMatrix()}var Vn=(i,t)=>i.toFixed(t===void 0?1:t),Hs=(i,t)=>Zr?"\u9EDE\u300C"+t+"\u300D":"\u6309 "+i+"\uFF08"+t+"\uFF09";function Kv(i,t){return'<span class="bar"><i style="width:'+Math.round(de(i,0,1)*100)+"%;background:"+t+'"></i></span>'}function jv(i){let t=Math.floor(i*24),e=Math.floor((i*24-t)*60);return(t<10?"0":"")+t+":"+(e<10?"0":"")+e}function Qv(){let i=D.active==="rover";document.body.classList.toggle("veh-rover",i),document.body.classList.toggle("veh-heli",!i),ht("vname").textContent=i?"PERSEVERANCE \u6BC5\u529B\u865F":"INGENUITY \u6A5F\u667A\u865F";let t=Dn(),e="";if(i){let l=Math.abs(z.rv*(1-z.rslip)),h=ot.goal?"AutoNav \u81EA\u4E3B\u5C0E\u822A":z.rmode==="spin"?"\u539F\u5730\u8F49\u5411":z.rmode==="arc"?z.align<.99?"\u8ECA\u8F2A\u8F49\u5411\u4E2D":z.rv>=0?"\u524D\u9032":"\u5012\u8ECA":"\u5F85\u547D";e+='<div><span class="k">\u6A21\u5F0F</span>'+h+"</div>",e+='<div><span class="k">\u901F\u5EA6</span>'+(ot.realSpeed?Vn(l*100,1)+" cm/s":Vn(l,2)+" m/s")+"</div>",e+='<div class="opt"><span class="k">\u91CC\u7A0B</span>'+(ot.odo>1e3?Vn(ot.odo/1e3,2)+" km":Vn(ot.odo,0)+" m")+"</div>",e+='<div><span class="k">\u4FEF\u4EF0/\u5074\u50BE</span>'+Vn(z.rp*57.3,0)+"\xB0 / "+Vn(z.rr*57.3,0)+"\xB0</div>",e+='<div class="opt"><span class="k">\u822A\u5411</span>'+Math.round(((Math.PI-z.rh)*57.3%360+360)%360)+"\xB0</div>",z.rslip>.03&&(e+='<div><span class="k">\u6253\u6ED1</span>'+Vn(z.rslip*100,0)+"%</div>"),e+='<div><span class="k">\u6A23\u672C\u7BA1</span>'+D.tubes+" / "+sh+"</div>"}else{let l=Math.hypot(z.hx-z.rx,z.hz-z.rz);e+='<div><span class="k">\u72C0\u614B</span>'+(z.hdamaged?"\u53D7\u640D":_t.plan?"\u57F7\u884C\u98DB\u884C\u8A08\u756B":z.hland?z.harmed?"\u65CB\u7FFC\u52A0\u901F":"\u5DF2\u964D\u843D":"\u98DB\u884C\u4E2D")+"</div>",e+='<div><span class="k">\u9AD8\u5EA6</span>'+Vn(Math.max(0,z.hagl),1)+" m</div>",e+='<div><span class="k">\u6C34\u5E73\u901F\u5EA6</span>'+Vn(Math.hypot(z.hvx,z.hvz),1)+" m/s</div>",e+='<div><span class="k">\u65CB\u7FFC</span>'+Math.round(z.hrpm*2537)+" rpm</div>",e+='<div><span class="k">\u96FB\u91CF</span>'+Math.round(z.hbat*100)+"%"+Kv(z.hbat,z.hbat<.2?"#ff7a5a":"#5fd0a0")+"</div>",e+='<div><span class="k">\u57FA\u5730\u53F0</span>'+(l<600?"\u25AE\u25AE\u25AE":l<1e3?"\u25AE\u25AE\u25AF":"\u25AE\u25AF\u25AF")+" "+Math.round(l)+" m</div>",e+='<div class="opt"><span class="k">\u98DB\u884C</span>\u7B2C '+z.hflights+" \u6B21 "+(z.hland?"":Vn(z.hft,0)+" s")+"</div>"}ht("stats").innerHTML=e,ht("clock").textContent="SOL "+D.sol+"\u3000"+jv(D.solT)+" LMST";let n=i?z.rx:z.hx,s=i?z.rz:z.hz;ht("region").textContent=Td(n,s);let r=Vt.up.length,o;if(t<=.01)o="\u76F4\u63A5\u9059\u63A7\uFF08\u7121\u901A\u8A0A\u5EF6\u9072\uFF09";else{let l=Vt.up.find(h=>h.label);o="\u25B2 \u4E0A\u884C "+(r?r+" \u7B46\u50B3\u9001\u4E2D"+(l?"\uFF1A"+l.label+" "+fn(Math.max(0,l.t-D.clock)):Vt.up[0]?" "+fn(Math.max(0,Vt.up[0].t-D.clock)):""):"\u5F85\u547D")+"\u3000\u25BC \u4E0B\u884C\u5EF6\u9072 "+fn(t)}ht("linkline").textContent=o;let a=yn.list.filter(l=>l.discovered).length;ht("score").textContent="\u79D1\u5B78\u9EDE\u6578 "+D.score+"\u3000\xB7\u3000\u5DF2\u767C\u73FE "+a+"/"+yn.list.length+"\u3000\xB7\u3000\u6A23\u672C "+D.tubes,ht("warn").textContent=(i?z.rwarn:z.hwarn)||"",D.promptAction=null;let c="";if(!D.scan&&!D.core&&!D.modal){if(D.targetMode)c="\u{1F3AF} \u9EDE\u5730\u9762\u8A2D\u5B9A\u5C0E\u822A\u76EE\u6A19";else if(i){let l=Xr(11,"rock",{x:z.rx,z:z.rz});l&&qr(l.t.x,l.t.z,1.2)&&(l.d<3.6&&!l.t.sampled&&qr(l.t.x,l.t.z,.75)?(c=Hs("G","\u53D6\u6A23")+"\uFF1A\u947D\u53D6\u300C"+l.t.name+"\u300D\u7684\u5CA9\u82AF",D.promptAction=ah):l.t.scanned?(c=Hs("I","\u8CC7\u6599")+"\uFF1A\u67E5\u770B\u300C"+l.t.name+"\u300D\u8CC7\u6599",D.promptAction=ch):(c=Hs("F","\u96F7\u5C04")+"\uFF1A\u5206\u6790\u300C"+l.t.name+"\u300D",D.promptAction=oh))}if(!c){let l=Xr(i?26:35,"landmark",{x:n,z:s});l&&(c=Hs("I","\u8CC7\u6599")+"\uFF1A\u67E5\u770B\u300C"+l.t.name+"\u300D",D.promptAction=()=>Gr(l.t))}!c&&!i&&z.hland&&!z.hdamaged&&!_t.plan&&(c=(z.hbat<.98?"\u5145\u96FB\u4E2D "+Math.round(z.hbat*100)+"%\u3000\xB7\u3000":"")+(Zr?"\u6309\u4F4F\u300C\u4E0A\u5347\u300D\u8D77\u98DB\uFF0C\u6216\u7528\u300C\u81EA\u52D5\u98DB\u884C\u300D":"\u6309\u4F4F\u7A7A\u767D\u9375\u8D77\u98DB\uFF0C\u6216\u6309 N \u57F7\u884C\u98DB\u884C\u8A08\u756B")),!c&&D.waypoint&&!ot.goal&&!_t.plan&&(c=Hs("N",i?"AutoNav":"\u81EA\u52D5\u98DB\u884C")+"\uFF1A\u524D\u5F80\u5C0E\u822A\u76EE\u6A19")}if(ht("prompt").textContent=c,ht("bNav").innerHTML=i?"\u{1F9ED}<small>AutoNav</small>":"\u2708\uFE0E<small>\u81EA\u52D5\u98DB\u884C</small>",D.waypoint){let l=D.waypoint[0]-n,h=D.waypoint[1]-s,u=Math.hypot(l,h),d=Math.atan2(l,h)-Math.atan2(Nt.position.x-n,Nt.position.z-s)-Math.PI;d=Math.atan2(Math.sin(d),Math.cos(d));let f=["\u2B06","\u2B08","\u27A1","\u2B0A","\u2B07","\u2B0B","\u2B05","\u2B09"],g=(Math.round(-d/(Math.PI/4))%8+8)%8;ht("waypt").textContent="\u5C0E\u822A\u76EE\u6A19 "+f[g]+" "+Math.round(u)+" m",u<3&&!ot.goal&&!_t.plan&&(D.waypoint=null,Pe("\u5DF2\u62B5\u9054\u5C0E\u822A\u76EE\u6A19"))}else ht("waypt").textContent="";At.tele&&ty(),document.body.classList.contains("feed")&&(ht("feedInfo").textContent="SOL "+String(D.sol).padStart(4,"0")+"  LMST "+$l(D.solT)+(t>.01?"  \u5EF6\u9072 "+fn(t):"")+"  "+(D.camMode===2&&i?"f="+Math.round(494/Dt.fov)+"mm":""))}function ty(){let i=new Date,t=new Date(i.getTime()+8*36e5),e=o=>(o<10?"0":"")+o,n=za(i),s=Vd(D.clock),r=[["\u5730\u7403\u6642\u9593",t.getUTCFullYear()+"-"+e(t.getUTCMonth()+1)+"-"+e(t.getUTCDate())+" "+e(t.getUTCHours())+":"+e(t.getUTCMinutes())+":"+e(t.getUTCSeconds())+" \u53F0\u7063"],["\u771F\u5BE6\u4EFB\u52D9\u65E5","Sol "+n.sol+"\u3000\u5091\u6FA4\u7F85 "+$l(n.frac).slice(0,5)+" LMST"],["\u5730\u706B\u8DDD\u96E2",(Vt.km/1e8).toFixed(3)+" \u5104 km\uFF08"+Vt.au.toFixed(3)+" AU\uFF09"],["\u55AE\u7A0B\u5149\u884C\u6642\u9593",fn(Vt.owlt)],["\u9059\u63A7\u5EF6\u9072",At.link==="direct"?"\u95DC\u9589":At.link==="comp"?fn(Dn())+"\uFF08\u771F\u5BE6\u7684 1/120\uFF09":fn(Vt.owlt)+"\uFF08\u771F\u5BE6\uFF09"],["\u6DF1\u7A7A\u7DB2\u8DEF",Hd(i)+" 70 m \u5929\u7DDA*"],["\u4E2D\u7E7C\u885B\u661F",s.active?s.name+" \u904E\u9802\u4E2D\uFF0C\u5269 "+Math.round(s.left)+" s*":"\u4E0B\u4E00\u6B21\uFF1A"+s.name+" "+Math.round(s.next)+" s \u5F8C*"],["\u5927\u6C23\u6EAB\u5EA6",Gd(D.solT).toFixed(0)+" \xB0C\u3000\u6C23\u58D3 "+Wd(D.solT,D.sol).toFixed(2)+" hPa*"],["\u98A8",Math.hypot(Yr.x,Yr.z).toFixed(1)+" m/s"],["MMRTG","\u7D04 110 W\uFF08\u923D-238 \u8870\u8B8A\u71B1\uFF09"],["\u5DF2\u4E0B\u50B3\u8CC7\u6599",D.downMb.toFixed(1)+" Mb"]];ht("tele").innerHTML='<div class="th">\u5730\u9762\u4EFB\u52D9\u63A7\u5236 \xB7 \u9059\u6E2C</div>'+r.map(([o,a])=>'<div><span class="k">'+o+'</span><span class="v">'+a+"</span></div>").join("")+(Vt.log.length&&Dn()>.01?'<div class="th">\u6307\u4EE4\u4F47\u5217</div>'+Vt.log.map(o=>'<div class="q'+(o.t<=D.clock?" done":"")+'">'+(o.t<=D.clock?"\u2713 ":"\u25B2 ")+o.label+(o.t>D.clock?"\u3000"+fn(o.t-D.clock):"")+"</div>").join(""):"")+'<div class="note">* \u793A\u610F\u6578\u503C</div>'}function lh(){ht("tele").classList.toggle("hidden",!At.tele),ht("bTele").classList.toggle("on",!!At.tele)}var Kd=performance.now()/1e3,Kl=0,jl=0,Ql=0,th=0,Yr=new C,ka=new C,z={rx:0,rz:0,rh:0,rby:0,rv:0,rom:0,rslip:0,rmode:"hold",rp:0,rr:0,rwarn:"",c:null,armT:0,hx:0,hy:0,hz:0,hyaw:0,hvx:0,hvz:0,hrpm:0,hagl:0,hland:!0,hbat:1,hwarn:"",hdamaged:!1,harmed:!1,hflights:0,hft:0};function jr(){return{t:D.clock,r:ot.snap(),h:_t.snap(),rw:ot.warn,hw:_t.warn,hv:[_t.vel.x,_t.vel.z],hb:_t.battery,hd:_t.damaged,ha:_t.armed,hf:_t.flights,hft:_t.flightTime,al:ot.align}}function Ya(i){let t=i.r,e=i.h;z.rx=t.x,z.rz=t.z,z.rh=t.h,z.rby=t.by,z.rv=t.v,z.rom=t.om,z.rslip=t.slip,z.rmode=t.mode,z.rp=t.p,z.rr=t.r,z.rwarn=i.rw,z.c=t.c,z.armT=t.armT,z.align=i.al,z.hx=e.x,z.hy=e.y,z.hz=e.z,z.hyaw=e.yaw,z.hvx=i.hv[0],z.hvz=i.hv[1],z.hrpm=e.rpm,z.hagl=e.agl,z.hland=e.landed,z.hbat=i.hb,z.hwarn=i.hw,z.hdamaged=i.hd,z.harmed=i.ha,z.hflights=i.hf,z.hft=i.hft}var Xs=null;function ey(){let i=Dn(),t=Vt.hist;if(i<=.01||!t.length)return t.length?t[t.length-1]:jr();let e=D.clock-i,n=i>20?3:0;if(n&&Xs&&e-Xs.t<n)return Xs;for(;t.length>1&&t[1].t<=e;)t.shift();return t[0].t<=e,t[0]}function xf(){requestAnimationFrame(xf);let i=performance.now()/1e3,t=Math.min(.05,i-Kd);if(Kd=i,document.hidden)return;if(D.started&&!D.modal&&nh(t,i),D.started){let s=ey();s!==Xs&&(Xs=s,ot.applySnap(s.r),_t.applySnap(s.h),Ya(s),Dn()>.01&&(D.downMb+=.02)),D.modal||ny(t,i),gf(t,i)}let e=D.active==="rover";ka.set(e?z.rx:z.hx,e?z.rby:z.hy,e?z.rz:z.hz),D.started||ka.copy(ot.pos);let n=Fv.update(D.solT,ka,Nt,on);D.day=n.day;for(let s of jd)s.envMapIntensity=.08+n.day*.75;Hr.update(Nt.position,Nt.position.y-re(Nt.position.x,Nt.position.z,8),D.started?4:30),Qi.update(ka),on.render(an,Nt)}function nh(i,t){if(D.clock+=i,At.time==="real"){let I=za(new Date);D.solT=I.frac,D.sol=I.sol}else D.solT+=i*D.timeScale/2400,D.solT>=1&&(D.solT-=1,D.sol++,ve("\u65B0\u7684\u4E00\u500B\u706B\u661F\u65E5\u958B\u59CB\u4E86\uFF1ASol "+D.sol));let e=D.active==="rover",n=(Oe.w||Oe.arrowup?1:0)-(Oe.s||Oe.arrowdown?1:0),s=(Oe.a||Oe.arrowleft?1:0)-(Oe.d||Oe.arrowright?1:0),r=n-Gn.y*1.05,o=s-Gn.x*1.05;r=de(r,-1,1),o=de(o,-1,1),Math.abs(r)<.12&&(r=0),Math.abs(o)<.12&&(o=0);let a=0,c=0,l=0,h=0;if(!e){l=(Oe[" "]||Va.up?1:0)-(Oe.shift||Oe.control||Va.down?1:0),h=(Oe.q?1:0)-(Oe.e?1:0);let I=Math.atan2(Nt.position.x-z.hx,Nt.position.z-z.hz)+Math.PI,v=Wa()?z.hyaw:I;a=Math.sin(v)*r+Math.cos(v)*o,c=Math.cos(v)*r-Math.sin(v)*o}let u={fwd:e?r:0,side:e?o:0,hx:a,hz:c,up:l,yaw:h,act:D.active},d=[u.fwd,u.side,a.toFixed(2),c.toFixed(2),l,h,u.act].join(","),f=Dn();for(d!==Vt.lastSent&&(Vt.lastSent=d,f<=.01?Vt.cur=u:Vt.up.push({t:D.clock+f,inp:u}),f>.01&&(u.fwd||u.side||l||a||c)&&(Vt.sending=D.clock+f));Vt.up.length&&Vt.up[0].t<=D.clock;){let I=Vt.up.shift();I.inp?Vt.cur=I.inp:I.fn()}Vt.up.sort((I,v)=>I.t-v.t);let g=Vt.cur,_=!!(D.scan||D.core),p=g.act==="rover"?g.fwd:0,m=g.act==="rover"?g.side:0;if(ot.goal)if(p||m)ot.goal=null,ve("AutoNav \u5DF2\u88AB\u624B\u52D5\u6307\u4EE4\u53D6\u6D88");else{let I=ot.autonavInput(ot.goal,i);I.done?(ot.goal=null,ve("\u{1F9ED} AutoNav \u62B5\u9054\u76EE\u6A19"),Me.chime("land")):I.blocked?(ot.navStuck=(ot.navStuck||0)+i,ot.navStuck>6&&(ot.goal=null,ve("AutoNav \u505C\u6B62\uFF1A\u524D\u65B9\u627E\u4E0D\u5230\u5B89\u5168\u8DEF\u5F91\uFF0C\u8ACB\u91CD\u65B0\u898F\u5283",6e3))):(p=I.fwd,m=I.side,ot.navStuck=0)}ot.update(i,p,m,_);let y=g.act==="heli"?g.hx:0,x=g.act==="heli"?g.hz:0,M=g.act==="heli"?g.up:0,A=g.act==="heli"?g.yaw:0;if(_t.plan){let I=_t.plan;if(y||x||M)_t.plan=null,ve("\u98DB\u884C\u8A08\u756B\u5DF2\u88AB\u624B\u52D5\u6307\u4EE4\u53D6\u6D88");else{let v=I.x-_t.pos.x,E=I.z-_t.pos.z,B=Math.hypot(v,E);if(I.phase==="up"&&(M=1,!_t.landed&&_t.agl>I.alt-1&&(I.phase="cruise")),I.phase==="cruise"){M=de((I.alt-_t.agl)*.5,-1,1);let Z=Math.min(.62,B/10);y=v/(B||1)*Z,x=E/(B||1)*Z,B<1.2&&Math.hypot(_t.vel.x,_t.vel.z)<.6&&(I.phase="down")}I.phase==="down"&&(M=_t.agl>2?-1:-.5,y=v*.1,x=E*.1,_t.landed&&(_t.plan=null,ve("\u{1F681} \u98DB\u884C\u8A08\u756B\u5B8C\u6210\uFF0C\u6A5F\u667A\u865F\u5DF2\u964D\u843D"))),_t.battery<.1&&I.phase!=="down"&&(I.phase="down",ve("\u96FB\u91CF\u4E0D\u8DB3\uFF0C\u6A5F\u667A\u865F\u63D0\u524D\u964D\u843D")),_t.damaged&&(_t.plan=null)}}let w=Math.hypot(_t.pos.x-ot.pos.x,_t.pos.z-ot.pos.z);if(_t.update(i,y,x,M,A,w,D.day||0),_t.event==="takeoff"&&ve("\u6A5F\u667A\u865F\u8D77\u98DB\uFF01\u9019\u662F\u7B2C "+_t.flights+" \u6B21\u98DB\u884C"),_t.event==="land"&&(ve("\u5E73\u7A69\u964D\u843D\u3002\u9019\u6B21\u98DB\u884C "+_t.flightTime.toFixed(0)+" \u79D2\uFF0C\u6700\u9AD8 "+_t.maxAlt.toFixed(1)+" m"),Ws(()=>Me.chime("land"))),_t.event==="hard"&&(ve("\u964D\u843D\u6709\u9EDE\u91CD\uFF0C\u6A5F\u8EAB\u6643\u4E86\u4E00\u4E0B"),Ws(()=>Me.thump())),_t.event==="crash"&&(ve("\u964D\u843D\u592A\u5FEB\u6216\u5730\u9762\u592A\u659C\uFF0C\u65CB\u7FFC\u8449\u7247\u649E\u5230\u5730\u9762\u53D7\u640D\uFF01\uFF08\u771F\u5BE6\u7684\u6A5F\u667A\u865F\u5728\u7B2C 72 \u6B21\u98DB\u884C\u5F8C\u4E5F\u56E0\u8449\u7247\u53D7\u640D\u7D50\u675F\u4EFB\u52D9\uFF09",9e3),Ws(()=>{Me.thump(),Me.chime("warn")})),Yr.copy(_t.wind),Zv(i),Jv(),Ql+=i,Ql>.5){Ql=0;let I=D.path[D.path.length-1];(!I||Math.hypot(I[0]-ot.pos.x,I[1]-ot.pos.z)>2)&&D.path.push([Math.round(ot.pos.x*10)/10,Math.round(ot.pos.z*10)/10]),D.path.length>5e3&&D.path.splice(0,1e3)}Math.hypot(ot.pos.x,ot.pos.z)>2600&&(ot.warn="\u5DF2\u5230\u4EFB\u52D9\u898F\u5283\u7BC4\u570D\u7684\u908A\u7DE3"),th-=i;let b=Dn();th<=0&&(th=b>20?.5:0,Vt.hist.push(jr()));let P=b+2;for(;Vt.hist.length>2&&Vt.hist[1].t<D.clock-P;)Vt.hist.shift()}function ny(i,t){for(D.eclock=(D.eclock||0)+i;Vt.down.length&&Vt.down[0].t<=D.clock;)Vt.down.shift().fn();Vt.down.sort((l,h)=>l.t-h.t);let e=D.active==="rover";if(z.c&&(Math.abs(z.rv)>.03||z.rmode==="spin"&&Math.abs(z.rom)>.01)){let l=Ga.sand(z.rx,z.rz),h=(Math.abs(z.rv)*6+Math.abs(z.rom)*6)*(.6+l*1.5+z.rslip*3);z.c.forEach(d=>{Math.random()<h*i&&Vs.emit(d[0]+(Math.random()-.5)*.3,d[1]+.05,d[2]+(Math.random()-.5)*.3,(Math.random()-.5)*.3,.15+Math.random()*.25,(Math.random()-.5)*.3,.25+Math.random()*.2,2+Math.random()*2,.35,1)});let u=new C(Math.cos(z.rh),0,-Math.sin(z.rh));qd.add(0,new C(z.c[1][0],z.c[1][1],z.c[1][2]),u,.4,(d,f)=>re(d,f,1)),qd.add(1,new C(z.c[4][0],z.c[4][1],z.c[4][2]),u,.4,(d,f)=>re(d,f,1))}if(z.hrpm>.6&&z.hagl<5){let l=(5-z.hagl)/5*z.hrpm;for(let h=0;h<3;h++)if(Math.random()<l){let u=Math.random()*6.283,d=.4+Math.random()*1.2,f=z.hx+Math.cos(u)*d,g=z.hz+Math.sin(u)*d;Vs.emit(f,re(f,g,1)+.05,g,Math.cos(u)*(1.5+Math.random()*2),.1+Math.random()*.4,Math.sin(u)*(1.5+Math.random()*2),.35,1.5+Math.random(),.3,1.05)}}Vs.update(i,Yr),tf.update(i),Qd.update(i,Nt.position,Yr,re(Nt.position.x,Nt.position.z,4)),zv.update(i,t,e?ot.pos:_t.pos,(l,h)=>re(l,h,8),D.day||0),D.waypoint?(Gs.visible=!0,Gs.position.set(D.waypoint[0],re(D.waypoint[0],D.waypoint[1],2),D.waypoint[1])):Gs.visible=!1;let n=new C(z.rx,z.rby,z.rz),s=new C(z.hx,z.hy,z.hz),r=Nt.position.distanceTo(n),o=Nt.position.distanceTo(s),a=s.sub(Nt.position),c=new C().setFromMatrixColumn(Nt.matrixWorld,0);Me.update(i,{night:(D.day||0)<.3,roverSpeed:Math.abs(z.rv)/(ot.realSpeed?.042:1.5),steerMotor:(z.align!==void 0&&z.align<.98?.8:0)+(z.rmode==="spin"&&Math.abs(z.rom)>.01?.5:0)+(z.armT>.01&&z.armT<.99?.6:0),roverAudible:1/(1+r/6),slip:z.rslip,heliRpm:z.hrpm,heliGain:1/(1+o/4),heliNear:o<15&&z.hrpm>.3,heliPan:de(a.normalize().dot(c),-1,1)*.8}),Kl+=i,jl+=i,Kl>.12&&(Kl=0,Qv()),jl>.25&&(jl=0,Gv())}function iy(){let i=new C,t=0;Ya(jr()),gf(.016,0);let e=()=>{let n=Hr.update(Nt.position,12,60);Qi.update(ot.pos),t++,ht("loadtxt").textContent="\u8F09\u5165\u5730\u5F62\u4E2D\u2026 "+Math.min(99,Math.round(t*4))+"%",n>0&&t<60?setTimeout(e,0):(ht("loadtxt").textContent="\u5091\u6FA4\u7F85\u9695\u77F3\u5751\u5DF2\u5C31\u7DD2",ht("startbtns").classList.remove("hidden"),localStorage.getItem("mr.save")&&ht("bContinue").classList.remove("hidden"))};e()}function _f(i){Me.start(),Me.setMusic(At.music,At.musicV),Me.setSfx(At.sfx,At.sfxV),i?Hv():localStorage.removeItem("mr.save"),Vt.hist.length=0,Ya(jr()),lh(),D.started=!0,ht("start").classList.add("hidden"),ht("hud").classList.remove("hidden"),ht("bSwitch").textContent=D.active==="rover"?"\u{1F681}":"\u{1F699}",qa(),ih(),i?Pe("\u6B61\u8FCE\u56DE\u4F86\uFF0CSol "+D.sol):(Pe("\u6B61\u8FCE\u4F86\u5230\u5730\u9762\u4EFB\u52D9\u63A7\u5236\u5BA4\u3002\u6BC5\u529B\u865F\u5728 "+(Vt.km/1e8).toFixed(2)+" \u5104\u516C\u91CC\u5916\u7684\u5091\u6FA4\u7F85\u9695\u77F3\u5751",6500),setTimeout(()=>Pe("\u7121\u7DDA\u96FB\u55AE\u7A0B\u8981\u8D70 "+fn(Vt.owlt)+"\u3002\u904A\u6232\u5148\u628A\u5EF6\u9072\u58D3\u7E2E\u6210 "+fn(Dn())+"\uFF1A\u4F60\u7684\u6307\u4EE4\u548C\u770B\u5230\u7684\u756B\u9762\u90FD\u6703\u665A\u5230",8e3),1800),setTimeout(()=>Pe(Zr?"\u5DE6\u4E0B\u6416\u687F\u76F4\u63A5\u99D5\u99DB\uFF0C\u6216\u9EDE\u300C\u76EE\u6A19\u300D\u518D\u9EDE\u5730\u9762\u3001\u6309\u300CAutoNav\u300D\u8B93\u5B83\u81EA\u5DF1\u958B\u904E\u53BB":"W A S D \u76F4\u63A5\u99D5\u99DB\uFF0C\u6216\u6309 T \u9EDE\u5730\u9762\u8A2D\u76EE\u6A19\u3001\u6309 N \u8B93 AutoNav \u81EA\u5DF1\u958B\u904E\u53BB\u3002Tab \u5207\u63DB\u6A5F\u667A\u865F\uFF0CC \u63DB\u76F8\u6A5F",8e3),4500))}ht("bStart").addEventListener("click",()=>_f(!1));ht("bContinue").addEventListener("click",()=>_f(!0));xf();setTimeout(iy,30);window.__game={LINK:Vt,V:z,S:At,tp(i,t,e){ot.place(i,t,e||0),Vt.hist.length=0;for(let n=0;n<30;n++)nh(.016,n);Ya(jr()),Xs=null,Hr.update(Nt.position,10,3e3),Qi.last.set(1e9,1e9),Qi.update(ot.pos)},G:D,rover:ot,heli:_t,terrain:Hr,camera:Nt,targets:yn,sound:Me,keys:Oe,step:nh,renderer:on,scene:an,cam:Dt,showCamLabel:qa};})();
