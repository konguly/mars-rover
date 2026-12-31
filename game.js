(()=>{var Nd=0,Jl=1,Od=2;var Cu=1,il=2,Hn=3,hi=0,Fe=1,Ye=2,ai=0,xs=1,ys=2,$l=3,Kl=4,Fd=5,Ci=100,zd=101,Bd=102,Ql=103,jl=104,kd=200,Hd=201,Vd=202,Gd=203,fc=204,pc=205,Wd=206,Xd=207,qd=208,Yd=209,Zd=210,Jd=211,$d=212,Kd=213,Qd=214,jd=0,tf=1,ef=2,xo=3,nf=4,sf=5,rf=6,of=7,Pu=0,af=1,cf=2,ci=0,lf=1,hf=2,uf=3,sl=4,df=5,ff=6,pf=7;var Iu=300,Ms=301,Ss=302,mc=303,gc=304,jo=306,Xn=1e3,dn=1001,xc=1002,He=1003,th=1004;var Bs=1005;var qe=1006,Ia=1007;var Gn=1008;var li=1009,mf=1010,gf=1011,rl=1012,Lu=1013,oi=1014,Pn=1015,er=1016,Uu=1017,Du=1018,Li=1020,xf=1021,fn=1023,_f=1024,vf=1025,Ui=1026,bs=1027,Nu=1028,Ou=1029,yf=1030,Fu=1031,zu=1033,La=33776,Ua=33777,Da=33778,Na=33779,eh=35840,nh=35841,ih=35842,sh=35843,Bu=36196,rh=37492,oh=37496,ah=37808,ch=37809,lh=37810,hh=37811,uh=37812,dh=37813,fh=37814,ph=37815,mh=37816,gh=37817,xh=37818,_h=37819,vh=37820,yh=37821,Oa=36492,Mh=36494,Sh=36495,Mf=36283,bh=36284,Eh=36285,wh=36286;var _o=2300,vo=2301,Fa=2302,Th=2400,Ah=2401,Rh=2402;var Sf=3200,bf=3201,ku=0,Ef=1,ri="",Me="srgb",pi="srgb-linear",ol="display-p3",ta="display-p3-linear",yo="linear",xe="srgb",Mo="rec709",So="p3";var Yi=7680;var Ch=519,wf=512,Tf=513,Af=514,Hu=515,Rf=516,Cf=517,Pf=518,If=519,_c=35044,ea=35048;var Ph="300 es",vc=1035,Wn=2e3,bo=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=1234567,Js=Math.PI/180,nr=180/Math.PI;function In(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function al(i,t){return(i%t+t)%t}function Lf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Uf(i,t,e){return i!==t?(e-i)/(t-i):0}function $s(i,t,e){return(1-e)*i+e*t}function Df(i,t,e,n){return $s(i,t,1-Math.exp(-e*n))}function Nf(i,t=1){return t-Math.abs(al(i,t*2)-t)}function Of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bf(i,t){return i+Math.random()*(t-i)}function kf(i){return i*(.5-Math.random())}function Hf(i){i!==void 0&&(Ih=i);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vf(i){return i*Js}function Gf(i){return i*nr}function yc(i){return(i&i-1)===0&&i!==0}function Wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Hi={DEG2RAD:Js,RAD2DEG:nr,generateUUID:In,clamp:Ve,euclideanModulo:al,mapLinear:Lf,inverseLerp:Uf,lerp:$s,damp:Df,pingpong:Nf,smoothstep:Of,smootherstep:Ff,randInt:zf,randFloat:Bf,randFloatSpread:kf,seededRandom:Hf,degToRad:Vf,radToDeg:Gf,isPowerOfTwo:yc,ceilPowerOfTwo:Wf,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:Xf,normalize:ce,denormalize:Tn},it=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],M=s[7],E=s[2],b=s[5],w=s[8];return r[0]=o*_+a*v+c*E,r[3]=o*m+a*x+c*b,r[6]=o*p+a*M+c*w,r[1]=l*_+h*v+u*E,r[4]=l*m+h*x+u*b,r[7]=l*p+h*M+u*w,r[2]=d*_+f*v+g*E,r[5]=d*m+f*x+g*b,r[8]=d*p+f*M+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new qt;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qf(){let i=wo("canvas");return i.style.display="block",i}var Lh={};function Gu(i){i in Lh||(Lh[i]=!0,console.warn(i))}var Uh=new qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dh=new qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Br={[pi]:{transfer:yo,primaries:Mo,toReference:i=>i,fromReference:i=>i},[Me]:{transfer:xe,primaries:Mo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ta]:{transfer:yo,primaries:So,toReference:i=>i.applyMatrix3(Dh),fromReference:i=>i.applyMatrix3(Uh)},[ol]:{transfer:xe,primaries:So,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Dh),fromReference:i=>i.applyMatrix3(Uh).convertLinearToSRGB()}},Yf=new Set([pi,ta]),he={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Yf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Br[t].toReference,s=Br[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Br[i].primaries},getTransfer:function(i){return i===ri?yo:Br[i].transfer}};function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,To=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=wo("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_s(e[n]/255)*255):e[n]=_s(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zf=0,Ao=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jf=0,sn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=dn,s=dn,r=qe,o=Gn,a=fn,c=li,l=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=In(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Iu;sn.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(f+1)/2,E=(p+1)/2,b=(h+d)/4,w=(u+_)/4,I=(g+m)/4;return x>M&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=w/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ao(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ro=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sc=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),b=Math.atan2(E,p*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}let M=a*v;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new C,Nh=new rn,Yn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Hr.subVectors(this.max,ks),Ji.subVectors(t.a,ks),$i.subVectors(t.b,ks),Ki.subVectors(t.c,ks),jn.subVectors($i,Ji),ti.subVectors(Ki,$i),Si.subVectors(Ji,Ki);let e=[0,-jn.z,jn.y,0,-ti.z,ti.y,0,-Si.z,Si.y,jn.z,0,-jn.x,ti.z,0,-ti.x,Si.z,0,-Si.x,-jn.y,jn.x,0,-ti.y,ti.x,0,-Si.y,Si.x,0];return!Va(e,Ji,$i,Ki,Hr)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,Ji,$i,Ki,Hr))?!1:(Vr.crossVectors(jn,ti),e=[Vr.x,Vr.y,Vr.z],Va(e,Ji,$i,Ki,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new C,new C,new C,new C,new C,new C,new C,new C],bn=new C,kr=new Yn,Ji=new C,$i=new C,Ki=new C,jn=new C,ti=new C,Si=new C,ks=new C,Hr=new C,Vr=new C,bi=new C;function Va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bi.fromArray(i,r);let a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=t.dot(bi),l=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $f=new Yn,Hs=new C,Ga=new C,di=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$f.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Ga)),this.expandByPoint(Hs.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new C,Wa=new C,Gr=new C,ei=new C,Xa=new C,Wr=new C,qa=new C,Co=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gr),a=ei.dot(this.direction),c=-ei.dot(Gr),l=ei.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wa).addScaledVector(Gr,d),f}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){Xa.subVectors(e,t),Wr.subVectors(n,t),qa.crossVectors(Xa,Wr);let o=this.direction.dot(qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);let c=a*this.direction.dot(Wr.crossVectors(ei,Wr));if(c<0)return null;let l=a*this.direction.dot(Xa.cross(ei));if(l<0||c+l>o)return null;let h=-a*ei.dot(qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,Qf)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ni.crossVectors(n,hn),ni.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ni.crossVectors(n,hn)),ni.normalize(),Xr.crossVectors(hn,ni),s[0]=ni.x,s[4]=Xr.x,s[8]=hn.x,s[1]=ni.y,s[5]=Xr.y,s[9]=hn.y,s[2]=ni.z,s[6]=Xr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],M=n[11],E=n[15],b=s[0],w=s[4],I=s[8],U=s[12],y=s[1],A=s[5],X=s[9],q=s[13],L=s[2],z=s[6],O=s[10],Z=s[14],Y=s[3],J=s[7],st=s[11],rt=s[15];return r[0]=o*b+a*y+c*L+l*Y,r[4]=o*w+a*A+c*z+l*J,r[8]=o*I+a*X+c*O+l*st,r[12]=o*U+a*q+c*Z+l*rt,r[1]=h*b+u*y+d*L+f*Y,r[5]=h*w+u*A+d*z+f*J,r[9]=h*I+u*X+d*O+f*st,r[13]=h*U+u*q+d*Z+f*rt,r[2]=g*b+_*y+m*L+p*Y,r[6]=g*w+_*A+m*z+p*J,r[10]=g*I+_*X+m*O+p*st,r[14]=g*U+_*q+m*Z+p*rt,r[3]=v*b+x*y+M*L+E*Y,r[7]=v*w+x*A+M*z+E*J,r[11]=v*I+x*X+M*O+E*st,r[15]=v*U+x*q+M*Z+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,M=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,E=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,b=e*v+n*x+s*M+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=v*w,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*w,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*w,t[4]=x*w,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*w,t[8]=M*w,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*w,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*w,t[12]=E*w,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=c*l,x=c*h,M=c*u,E=n.x,b=n.y,w=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+M)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+x)*w,s[9]=(m-v)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let l=1/r,h=1/o,u=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Wn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===bo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,g,_;if(a===Wn)g=(o+r)*u,_=-2*u;else if(a===bo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qi=new C,En=new oe,Kf=new C(0,0,0),Qf=new C(1,1,1),ni=new C,Xr=new C,hn=new C,Oh=new oe,Fh=new rn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jf=0,zh=new C,ji=new rn,zn=new oe,qr=new C,Vs=new C,tp=new C,ep=new rn,Bh=new C(1,0,0),kh=new C(0,1,0),Hh=new C(0,0,1),np={type:"added"},ip={type:"removed"},Ya={type:"childadded",child:null},Za={type:"childremoved",child:null},Se=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new yn,n=new rn,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new qt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Vs,qr,this.up):zn.lookAt(qr,Vs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(zn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(np),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new C(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new C,Bn=new C,Ja=new C,kn=new C,ts=new C,es=new C,Vh=new C,$a=new C,Ka=new C,Qa=new C,Ii=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Bn.subVectors(n,e),Ja.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Bn),c=wn.dot(Ja),l=Bn.dot(Bn),h=Bn.dot(Ja),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Bn.subVectors(t,e),wn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),wn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ts.subVectors(s,n),es.subVectors(r,n),$a.subVectors(t,n);let c=ts.dot($a),l=es.dot($a);if(c<=0&&l<=0)return e.copy(n);Ka.subVectors(t,s);let h=ts.dot(Ka),u=es.dot(Ka);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ts,o);Qa.subVectors(t,r);let f=ts.dot(Qa),g=es.dot(Qa);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(es,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Vh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Vh,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(ts,o).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=al(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ja(o,r,t+1/3),this.g=ja(o,r,t),this.b=ja(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=Ba(t.r),this.g=Ba(t.g),this.b=Ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return he.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ve(Xe.r*255,0,255))*65536+Math.round(Ve(Xe.g*255,0,255))*256+Math.round(Ve(Xe.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Me){he.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Yr);let n=$s(ii.h,Yr.h,e),s=$s(ii.s,Yr.s,e),r=$s(ii.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Ut;Ut.NAMES=Wu;var sp=0,Zn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=In(),this.name="",this.type="Material",this.blending=xs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ln=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new C,Zr=new it,Ft=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Gu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}};var Io=class extends Ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends Ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=0,vn=new oe,tc=new Se,ns=new C,un=new Yn,Gs=new Yn,Ne=new C,me=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?Lo:Io)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(un.min,Gs.min),un.expandByPoint(Ne),Ne.addVectors(un.max,Gs.max),un.expandByPoint(Ne)):(un.expandByPoint(Gs.min),un.expandByPoint(Gs.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(ns.fromBufferAttribute(t,l),Ne.add(ns)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new C,c[I]=new C;let l=new C,h=new C,u=new C,d=new it,f=new it,g=new it,_=new C,m=new C;function p(I,U,y){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,U),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[I].add(_),a[U].add(_),a[y].add(_),c[I].add(m),c[U].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,U=v.length;I<U;++I){let y=v[I],A=y.start,X=y.count;for(let q=A,L=A+X;q<L;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let x=new C,M=new C,E=new C,b=new C;function w(I){E.fromBufferAttribute(s,I),b.copy(E);let U=a[I];x.copy(U),x.sub(E.multiplyScalar(E.dot(U))).normalize(),M.crossVectors(b,U);let A=M.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,A)}for(let I=0,U=v.length;I<U;++I){let y=v[I],A=y.start,X=y.count;for(let q=A,L=A+X;q<L;q+=3)w(t.getX(q+0)),w(t.getX(q+1)),w(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=new oe,Ei=new Co,Jr=new di,Wh=new C,is=new C,ss=new C,rs=new C,ec=new C,$r=new C,Kr=new it,Qr=new it,jr=new it,Xh=new C,qh=new C,Yh=new C,to=new C,eo=new C,Jt=class extends Se{constructor(t=new me,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ec.fromBufferAttribute(u,t),o?$r.addScaledVector(ec,h):$r.addScaledVector(ec.sub(e),h))}e.add($r)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Jr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Jr,Wh)===null||Ei.origin.distanceToSquared(Wh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=x;M<E;M+=3){let b=a.getX(M),w=a.getX(M+1),I=a.getX(M+2);s=no(this,p,t,n,l,h,u,b,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);s=no(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=x;M<E;M+=3){let b=M,w=M+1,I=M+2;s=no(this,p,t,n,l,h,u,b,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,x=m+1,M=m+2;s=no(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function op(i,t,e,n,s,r,o,a){let c;if(t.side===Fe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===hi,a),c===null)return null;eo.copy(a),eo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eo);return l<e.near||l>e.far?null:{distance:l,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,is),i.getVertexPosition(c,ss),i.getVertexPosition(l,rs);let h=op(i,t,e,n,is,ss,rs,to);if(h){s&&(Kr.fromBufferAttribute(s,a),Qr.fromBufferAttribute(s,c),jr.fromBufferAttribute(s,l),h.uv=Ii.getInterpolation(to,is,ss,rs,Kr,Qr,jr,new it)),r&&(Kr.fromBufferAttribute(r,a),Qr.fromBufferAttribute(r,c),jr.fromBufferAttribute(r,l),h.uv1=Ii.getInterpolation(to,is,ss,rs,Kr,Qr,jr,new it)),o&&(Xh.fromBufferAttribute(o,a),qh.fromBufferAttribute(o,c),Yh.fromBufferAttribute(o,l),h.normal=Ii.getInterpolation(to,is,ss,rs,Xh,qh,Yh,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};Ii.getNormal(is,ss,rs,u.normal),h.face=u}return h}var Jn=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(_,m,p,v,x,M,E,b,w,I,U){let y=M/w,A=E/I,X=M/2,q=E/2,L=b/2,z=w+1,O=I+1,Z=0,Y=0,J=new C;for(let st=0;st<O;st++){let rt=st*A-q;for(let yt=0;yt<z;yt++){let zt=yt*y-X;J[_]=zt*v,J[m]=rt*x,J[p]=L,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=b>0?1:-1,h.push(J.x,J.y,J.z),u.push(yt/w),u.push(1-st/I),Z+=1}}for(let st=0;st<I;st++)for(let rt=0;rt<w;rt++){let yt=d+rt+z*st,zt=d+rt+z*(st+1),G=d+(rt+1)+z*(st+1),et=d+(rt+1)+z*st;c.push(yt,zt,et),c.push(zt,G,et),Y+=6}a.addGroup(f,Y,U),f+=Y,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){return i.getRenderTarget()===null?i.outputColorSpace:he.workingColorSpace}var cp={clone:Es,merge:Ke},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Uo=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new C,Zh=new it,Jh=new it,Qe=class extends Uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,bc=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(os,as,t,e);s.layers=this.layers,this.add(s);let r=new Qe(os,as,t,e);r.layers=this.layers,this.add(r);let o=new Qe(os,as,t,e);o.layers=this.layers,this.add(o);let a=new Qe(os,as,t,e);a.layers=this.layers,this.add(a);let c=new Qe(os,as,t,e);c.layers=this.layers,this.add(c);let l=new Qe(os,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Do=class extends sn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ec=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:ai});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=qe),new bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nc=new C,up=new C,dp=new qt,Vn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nc.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(nc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new di,io=new C,ir=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],M=s[15];if(n[0].setComponents(c-r,d-l,m-f,M-p).normalize(),n[1].setComponents(c+r,d+l,m+f,M+p).normalize(),n[2].setComponents(c+o,d+h,m+g,M+v).normalize(),n[3].setComponents(c-o,d-h,m-g,M-v).normalize(),n[4].setComponents(c-a,d-u,m-_,M-x).normalize(),e===Wn)n[5].setComponents(c+a,d+u,m+_,M+x).normalize();else if(e===bo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fp(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Di=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let x=0;x<l;x++){let M=x*u-r;g.push(M,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let x=v+l*p,M=v+l*(p+1),E=v+1+l*(p+1),b=v+1+l*p;f.push(x,M,b),f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`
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
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:yp,aomap_pars_fragment:Mp,batching_pars_vertex:Sp,batching_vertex:bp,begin_vertex:Ep,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Lp,color_fragment:Up,color_pars_fragment:Dp,color_pars_vertex:Np,color_vertex:Op,common:Fp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:Hp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Gp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:am,envmap_vertex:$p,fog_vertex:Kp,fog_pars_vertex:Qp,fog_fragment:jp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:lm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:bm,map_particle_pars_fragment:Em,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Um,normal_pars_fragment:Dm,normal_pars_vertex:Nm,normal_vertex:Om,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Km,shadowmap_vertex:Qm,shadowmask_pars_fragment:jm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:o0,tonemapping_pars_fragment:a0,transmission_fragment:c0,transmission_pars_fragment:l0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:f0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:_0,cube_frag:v0,depth_vert:y0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:b0,equirect_vert:E0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:L0,meshmatcap_frag:U0,meshnormal_vert:D0,meshnormal_frag:N0,meshphong_vert:O0,meshphong_frag:F0,meshphysical_vert:z0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},dt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ke([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ke([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ke([dt.points,dt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ke([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ke([dt.common,dt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ke([dt.sprite,dt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ke([dt.common,dt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ke([dt.lights,dt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Cn.physical={uniforms:Ke([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var so={r:0,b:0,g:0},Ti=new yn,Z0=new oe;function J0(i,t,e,n,s,r,o){let a=new Ut(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===jo)?(h===void 0&&(h=new Jt(new Jn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Es(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(p.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(Ti)),h.material.toneMapped=he.getTransfer(x.colorSpace)!==xe,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new Di(2,2),new Ze({name:"BackgroundMaterial",uniforms:Es(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(so,Xu(i)),n.buffers.color.setClear(so.r,so.g,so.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:g}}function $0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(L,z,O,Z,Y){let J=!1;if(o){let st=_(Z,O,z);l!==st&&(l=st,f(l.object)),J=p(L,Z,O,Y),J&&v(L,Z,O,Y)}else{let st=z.wireframe===!0;(l.geometry!==Z.id||l.program!==O.id||l.wireframe!==st)&&(l.geometry=Z.id,l.program=O.id,l.wireframe=st,J=!0)}Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,I(L,z,O,Z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,z,O){let Z=O.wireframe===!0,Y=a[L.id];Y===void 0&&(Y={},a[L.id]=Y);let J=Y[z.id];J===void 0&&(J={},Y[z.id]=J);let st=J[Z];return st===void 0&&(st=m(d()),J[Z]=st),st}function m(L){let z=[],O=[],Z=[];for(let Y=0;Y<s;Y++)z[Y]=0,O[Y]=0,Z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:Z,object:L,attributes:{},index:null}}function p(L,z,O,Z){let Y=l.attributes,J=z.attributes,st=0,rt=O.getAttributes();for(let yt in rt)if(rt[yt].location>=0){let G=Y[yt],et=J[yt];if(et===void 0&&(yt==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),yt==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),G===void 0||G.attribute!==et||et&&G.data!==et.data)return!0;st++}return l.attributesNum!==st||l.index!==Z}function v(L,z,O,Z){let Y={},J=z.attributes,st=0,rt=O.getAttributes();for(let yt in rt)if(rt[yt].location>=0){let G=J[yt];G===void 0&&(yt==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),yt==="instanceColor"&&L.instanceColor&&(G=L.instanceColor));let et={};et.attribute=G,G&&G.data&&(et.data=G.data),Y[yt]=et,st++}l.attributes=Y,l.attributesNum=st,l.index=Z}function x(){let L=l.newAttributes;for(let z=0,O=L.length;z<O;z++)L[z]=0}function M(L){E(L,0)}function E(L,z){let O=l.newAttributes,Z=l.enabledAttributes,Y=l.attributeDivisors;O[L]=1,Z[L]===0&&(i.enableVertexAttribArray(L),Z[L]=1),Y[L]!==z&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,z),Y[L]=z)}function b(){let L=l.newAttributes,z=l.enabledAttributes;for(let O=0,Z=z.length;O<Z;O++)z[O]!==L[O]&&(i.disableVertexAttribArray(O),z[O]=0)}function w(L,z,O,Z,Y,J,st){st===!0?i.vertexAttribIPointer(L,z,O,Y,J):i.vertexAttribPointer(L,z,O,Z,Y,J)}function I(L,z,O,Z){if(n.isWebGL2===!1&&(L.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Y=Z.attributes,J=O.getAttributes(),st=z.defaultAttributeValues;for(let rt in J){let yt=J[rt];if(yt.location>=0){let zt=Y[rt];if(zt===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(zt=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(zt=L.instanceColor)),zt!==void 0){let G=zt.normalized,et=zt.itemSize,_t=e.get(zt);if(_t===void 0)continue;let Rt=_t.buffer,Et=_t.type,St=_t.bytesPerElement,Yt=n.isWebGL2===!0&&(Et===i.INT||Et===i.UNSIGNED_INT||zt.gpuType===Lu);if(zt.isInterleavedBufferAttribute){let Ct=zt.data,P=Ct.stride,lt=zt.offset;if(Ct.isInstancedInterleavedBuffer){for(let Q=0;Q<yt.locationSize;Q++)E(yt.location+Q,Ct.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Q=0;Q<yt.locationSize;Q++)M(yt.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Q=0;Q<yt.locationSize;Q++)w(yt.location+Q,et/yt.locationSize,Et,G,P*St,(lt+et/yt.locationSize*Q)*St,Yt)}else{if(zt.isInstancedBufferAttribute){for(let Ct=0;Ct<yt.locationSize;Ct++)E(yt.location+Ct,zt.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let Ct=0;Ct<yt.locationSize;Ct++)M(yt.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Ct=0;Ct<yt.locationSize;Ct++)w(yt.location+Ct,et/yt.locationSize,Et,G,et*St,et/yt.locationSize*Ct*St,Yt)}}else if(st!==void 0){let G=st[rt];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(yt.location,G);break;case 3:i.vertexAttrib3fv(yt.location,G);break;case 4:i.vertexAttrib4fv(yt.location,G);break;default:i.vertexAttrib1fv(yt.location,G)}}}}b()}function U(){X();for(let L in a){let z=a[L];for(let O in z){let Z=z[O];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete z[O]}delete a[L]}}function y(L){if(a[L.id]===void 0)return;let z=a[L.id];for(let O in z){let Z=z[O];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete z[O]}delete a[L.id]}function A(L){for(let z in a){let O=a[z];if(O[L.id]===void 0)continue;let Z=O[L.id];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete O[L.id]}}function X(){q(),h=!0,l!==c&&(l=c,f(l.object))}function q(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:X,resetDefaultState:q,dispose:U,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:M,disableUnusedAttributes:b}}function K0(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Q0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,M=o||t.has("OES_texture_float"),E=x&&M,b=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:b}}function j0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,x=v*4,M=p.clippingState||null;c.value=M,M=h(g,d,x,f);for(let E=0;E!==x;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function tg(i){let t=new WeakMap;function e(o,a){return a===mc?o.mapping=Ms:a===gc&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mc||a===gc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ec(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var No=class extends Uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,$h=[.125,.215,.35,.446,.526,.582],Pi=20,ic=new No,Kh=new Ut,sc=null,rc=0,oc=0,Ri=(1+Math.sqrt(5))/2,cs=1/Ri,Qh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Ri,cs),new C(0,Ri,-cs),new C(cs,0,Ri),new C(-cs,0,Ri),new C(Ri,cs,0),new C(-Ri,cs,0)],ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sc,rc,oc),t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:er,format:fn,colorSpace:pi,depthBuffer:!1},s=jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=ng(r,t,e)}return s}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,ic)}_sceneToCubeUV(t,e,n,s){let a=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kh),h.toneMapping=ci,h.autoClear=!1;let f=new Ln({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new Jt(new Jn,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Kh),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;ro(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ic)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Qh[(s-1)%Qh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Jt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let p=[],v=0;for(let w=0;w<Pi;++w){let I=w/_,U=Math.exp(-I*I/2);p.push(U),w===0?v+=U:w<m&&(v+=2*U)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let M=this._sizeLods[s],E=3*M*(s>x-ps?s-x+ps:0),b=4*(this._cubeSize-M);ro(e,E,b,3*M,2*M),c.setRenderTarget(e),c.render(u,ic)}};function eg(i){let t=[],e=[],n=[],s=i,r=i-ps+1+$h.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ps?c=$h[o-i+ps-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,I=b>2?0:-1,U=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];v.set(U,_*g*b),x.set(d,m*g*b);let y=[b,b,b,b,b,b];M.set(y,p*g*b)}let E=new me;E.setAttribute("position",new Ft(v,_)),E.setAttribute("uv",new Ft(x,m)),E.setAttribute("faceIndex",new Ft(M,p)),t.push(E),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jh(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ng(i,t,e){let n=new Float32Array(Pi),s=new C(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function tu(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function eu(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mc||c===gc,h=c===Ms||c===Ss;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new ws(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ws(i));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,M=v.length;x<M;x+=3){let E=v[x+0],b=v[x+1],w=v[x+2];d.push(E,b,b,w,w,E)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){let E=x+0,b=x+1,w=x+2;d.push(E,b,b,w,w,E)}}else return;let m=new(Vu(d)?Lo:Io)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function og(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*c),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*c,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let v=0;v<_;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,t){return i[0]-t[0]}function lg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function hg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Oe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let X=function(){y.dispose(),r.delete(h),h.removeEventListener("dispose",X)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],b=0;m===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let w=h.attributes.position.count*b,I=1;w>t.maxTextureSize&&(I=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let U=new Float32Array(w*I*4*g),y=new Ro(U,w,I,g);y.type=Pn,y.needsUpdate=!0;let A=b*4;for(let q=0;q<g;q++){let L=x[q],z=M[q],O=E[q],Z=w*I*4*q;for(let Y=0;Y<L.count;Y++){let J=Y*A;m===!0&&(o.fromBufferAttribute(L,Y),U[Z+J+0]=o.x,U[Z+J+1]=o.y,U[Z+J+2]=o.z,U[Z+J+3]=0),p===!0&&(o.fromBufferAttribute(z,Y),U[Z+J+4]=o.x,U[Z+J+5]=o.y,U[Z+J+6]=o.z,U[Z+J+7]=0),v===!0&&(o.fromBufferAttribute(O,Y),U[Z+J+8]=o.x,U[Z+J+9]=o.y,U[Z+J+10]=o.z,U[Z+J+11]=O.itemSize===4?o.w:1)}}_={count:g,texture:y,size:new it(w,I)},r.set(h,_),h.addEventListener("dispose",X)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let M=g[x];M[0]=x,M[1]=d[x]}g.sort(lg);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(cg);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let M=a[x],E=M[0],b=M[1];E!==Number.MAX_SAFE_INTEGER&&b?(_&&h.getAttribute("morphTarget"+x)!==_[E]&&h.setAttribute("morphTarget"+x,_[E]),m&&h.getAttribute("morphNormal"+x)!==m[E]&&h.setAttribute("morphNormal"+x,m[E]),s[x]=b,p+=b):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function ug(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Oo=class extends sn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ui,h!==Ui&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=oi),n===void 0&&h===bs&&(n=Li),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=c!==void 0?c:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yu=new sn,Zu=new Oo(1,1);Zu.compareFunction=Hu;var Ju=new Ro,$u=new Sc,Ku=new Do,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;ou.set(n),i.uniformMatrix2fv(this.addr,!1,ou),Le(e,n)}}function xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),Le(e,n)}}function _g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),Le(e,n)}}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Zu:Yu;e.setTexture2D(t||r,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$u,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ku,s)}function Pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ju,s)}function Ig(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Eg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Ug(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ng(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zg(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bg(i,t){i.uniform1iv(this.addr,t)}function kg(i,t){i.uniform2iv(this.addr,t)}function Hg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Gg(i,t){i.uniform1uiv(this.addr,t)}function Wg(i,t){i.uniform2uiv(this.addr,t)}function Xg(i,t){i.uniform3uiv(this.addr,t)}function qg(i,t){i.uniform4uiv(this.addr,t)}function Yg(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yu,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$u,r[o])}function Jg(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ku,r[o])}function $g(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ju,r[o])}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Ug;case 35665:return Dg;case 35666:return Ng;case 35674:return Og;case 35675:return Fg;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return $g}}var wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},Ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function au(i,t){i.seq.push(t),i.map[t.id]=t}function Qg(i,t,e){let n=i.name,s=n.length;for(ac.lastIndex=0;;){let r=ac.exec(n),o=ac.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){au(e,l===void 0?new wc(a,i,t):new Tc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ac(a),au(e,u)),e=u}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jg=37297,tx=0;function ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function nx(i){let t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(i),n;switch(t===e?n="":t===So&&e===Mo?n="LinearDisplayP3ToLinearSRGB":t===Mo&&e===So&&(n="LinearSRGBToLinearDisplayP3"),i){case pi:case ta:return[n,"LinearTransferOETF"];case Me:case ol:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ex(i.getShaderSource(t),o)}else return s}function ix(i,t){let e=nx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sx(i,t){let e;switch(t){case lf:e="Linear";break;case hf:e="Reinhard";break;case uf:e="OptimizedCineon";break;case sl:e="ACESFilmic";break;case ff:e="AgX";break;case pf:e="Neutral";break;case df:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function rx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ms).join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ms(i){return i!==""}function hu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(lx,ux)}var hx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ux(i,t){let e=Xt[t];if(e===void 0){let n=hx.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(dx,fx)}function fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function px(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function xx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pu:t="ENVMAP_BLENDING_MULTIPLY";break;case af:t="ENVMAP_BLENDING_MIX";break;case cf:t="ENVMAP_BLENDING_ADD";break}return t}function _x(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=px(e),l=mx(e),h=gx(e),u=xx(e),d=_x(e),f=e.isWebGL2?"":rx(e),g=ox(e),_=ax(r),m=s.createProgram(),p,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ms).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ms).join(`
`),v.length>0&&(v+=`
`)):(p=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),v=[f,fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Xt.tonemapping_pars_fragment:"",e.toneMapping!==ci?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),o=Rc(o),o=hu(o,e),o=uu(o,e),a=Rc(a),a=hu(a,e),a=uu(a,e),o=du(o),a=du(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+p+o,E=x+v+a,b=cu(s,s.VERTEX_SHADER,M),w=cu(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function I(X){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(b).trim(),z=s.getShaderInfoLog(w).trim(),O=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,w);else{let Y=lu(s,b,"vertex"),J=lu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+q+`
`+Y+`
`+J)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(L===""||z==="")&&(Z=!1);Z&&(X.diagnostics={runnable:O,programLog:q,vertexShader:{log:L,prefix:p},fragmentShader:{log:z,prefix:v}})}s.deleteShader(b),s.deleteShader(w),U=new vs(s,m),y=cx(s,m)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,jg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}var yx=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}};function Mx(i,t,e,n,s,r,o){let a=new Po,c=new Cc,l=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,A,X,q,L){let z=q.fog,O=L.geometry,Z=y.isMeshStandardMaterial?q.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||Z),J=Y&&Y.mapping===jo?Y.image.height:null,st=_[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,yt=rt!==void 0?rt.length:0,zt=0;O.morphAttributes.position!==void 0&&(zt=1),O.morphAttributes.normal!==void 0&&(zt=2),O.morphAttributes.color!==void 0&&(zt=3);let G,et,_t,Rt;if(st){let fe=Cn[st];G=fe.vertexShader,et=fe.fragmentShader}else G=y.vertexShader,et=y.fragmentShader,c.update(y),_t=c.getVertexShaderID(y),Rt=c.getFragmentShaderID(y);let Et=i.getRenderTarget(),St=L.isInstancedMesh===!0,Yt=L.isBatchedMesh===!0,Ct=!!y.map,P=!!y.matcap,lt=!!Y,Q=!!y.aoMap,ot=!!y.lightMap,j=!!y.bumpMap,Mt=!!y.normalMap,xt=!!y.displacementMap,bt=!!y.emissiveMap,Kt=!!y.metalnessMap,R=!!y.roughnessMap,S=y.anisotropy>0,W=y.clearcoat>0,$=y.iridescence>0,nt=y.sheen>0,tt=y.transmission>0,Bt=S&&!!y.anisotropyMap,Dt=W&&!!y.clearcoatMap,ut=W&&!!y.clearcoatNormalMap,ft=W&&!!y.clearcoatRoughnessMap,kt=$&&!!y.iridescenceMap,at=$&&!!y.iridescenceThicknessMap,Ae=nt&&!!y.sheenColorMap,Qt=nt&&!!y.sheenRoughnessMap,It=!!y.specularMap,wt=!!y.specularColorMap,Tt=!!y.specularIntensityMap,te=tt&&!!y.transmissionMap,Vt=tt&&!!y.thicknessMap,_e=!!y.gradientMap,D=!!y.alphaMap,pt=y.alphaTest>0,k=!!y.alphaHash,ht=!!y.extensions,gt=ci;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(gt=i.toneMapping);let jt={isWebGL2:u,shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:et,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:Rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Yt,instancing:St,instancingColor:St&&L.instanceColor!==null,instancingMorph:St&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:pi,alphaToCoverage:!!y.alphaToCoverage,map:Ct,matcap:P,envMap:lt,envMapMode:lt&&Y.mapping,envMapCubeUVHeight:J,aoMap:Q,lightMap:ot,bumpMap:j,normalMap:Mt,displacementMap:f&&xt,emissiveMap:bt,normalMapObjectSpace:Mt&&y.normalMapType===Ef,normalMapTangentSpace:Mt&&y.normalMapType===ku,metalnessMap:Kt,roughnessMap:R,anisotropy:S,anisotropyMap:Bt,clearcoat:W,clearcoatMap:Dt,clearcoatNormalMap:ut,clearcoatRoughnessMap:ft,iridescence:$,iridescenceMap:kt,iridescenceThicknessMap:at,sheen:nt,sheenColorMap:Ae,sheenRoughnessMap:Qt,specularMap:It,specularColorMap:wt,specularIntensityMap:Tt,transmission:tt,transmissionMap:te,thicknessMap:Vt,gradientMap:_e,opaque:y.transparent===!1&&y.blending===xs&&y.alphaToCoverage===!1,alphaMap:D,alphaTest:pt,alphaHash:k,combine:y.combine,mapUv:Ct&&m(y.map.channel),aoMapUv:Q&&m(y.aoMap.channel),lightMapUv:ot&&m(y.lightMap.channel),bumpMapUv:j&&m(y.bumpMap.channel),normalMapUv:Mt&&m(y.normalMap.channel),displacementMapUv:xt&&m(y.displacementMap.channel),emissiveMapUv:bt&&m(y.emissiveMap.channel),metalnessMapUv:Kt&&m(y.metalnessMap.channel),roughnessMapUv:R&&m(y.roughnessMap.channel),anisotropyMapUv:Bt&&m(y.anisotropyMap.channel),clearcoatMapUv:Dt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&m(y.sheenRoughnessMap.channel),specularMapUv:It&&m(y.specularMap.channel),specularColorMapUv:wt&&m(y.specularColorMap.channel),specularIntensityMapUv:Tt&&m(y.specularIntensityMap.channel),transmissionMapUv:te&&m(y.transmissionMap.channel),thicknessMapUv:Vt&&m(y.thicknessMap.channel),alphaMapUv:D&&m(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Mt||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ct||D),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:zt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ct&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ye,flipSided:y.side===Fe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ht&&y.extensions.derivatives===!0,extensionFragDepth:ht&&y.extensions.fragDepth===!0,extensionDrawBuffers:ht&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ht&&y.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function v(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let X in y.defines)A.push(X),A.push(y.defines[X]);return y.isRawShaderMaterial===!1&&(x(A,y),M(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function x(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function M(y,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.instancingMorph&&a.enable(4),A.matcap&&a.enable(5),A.envMap&&a.enable(6),A.normalMapObjectSpace&&a.enable(7),A.normalMapTangentSpace&&a.enable(8),A.clearcoat&&a.enable(9),A.iridescence&&a.enable(10),A.alphaTest&&a.enable(11),A.vertexColors&&a.enable(12),A.vertexAlphas&&a.enable(13),A.vertexUv1s&&a.enable(14),A.vertexUv2s&&a.enable(15),A.vertexUv3s&&a.enable(16),A.vertexTangents&&a.enable(17),A.anisotropy&&a.enable(18),A.alphaHash&&a.enable(19),A.batching&&a.enable(20),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),y.push(a.mask)}function E(y){let A=_[y.type],X;if(A){let q=Cn[A];X=cp.clone(q.uniforms)}else X=y.uniforms;return X}function b(y,A){let X;for(let q=0,L=h.length;q<L;q++){let z=h[q];if(z.cacheKey===A){X=z,++X.usedTimes;break}}return X===void 0&&(X=new vx(i,A,y,r),h.push(X)),X}function w(y){if(--y.usedTimes===0){let A=h.indexOf(y);h[A]=h[h.length-1],h.pop(),y.destroy()}}function I(y){c.remove(y)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:E,acquireProgram:b,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:U}}function Sx(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||bx),n.length>1&&n.sort(d||pu),s.length>1&&s.sort(d||pu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ex(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mu,i.set(n,[o])):s>=r.length?(o=new mu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Ut};break;case"SpotLight":e={position:new C,direction:new C,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ax=0;function Rx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cx(i,t){let e=new wx,n=Tx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,o=new oe,a=new oe;function c(h,u){let d=0,f=0,g=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let _=0,m=0,p=0,v=0,x=0,M=0,E=0,b=0,w=0,I=0,U=0;h.sort(Rx);let y=u===!0?Math.PI:1;for(let X=0,q=h.length;X<q;X++){let L=h[X],z=L.color,O=L.intensity,Z=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=z.r*O*y,f+=z.g*O*y,g+=z.b*O*y;else if(L.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(L.sh.coefficients[J],O);U++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity*y),L.castShadow){let st=L.shadow,rt=n.get(L);rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,s.directionalShadow[_]=rt,s.directionalShadowMap[_]=Y,s.directionalShadowMatrix[_]=L.shadow.matrix,M++}s.directional[_]=J,_++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(z).multiplyScalar(O*y),J.distance=Z,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,s.spot[p]=J;let st=L.shadow;if(L.map&&(s.spotLightMap[w]=L.map,w++,st.updateMatrices(L),L.castShadow&&I++),s.spotLightMatrix[p]=st.matrix,L.castShadow){let rt=n.get(L);rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,s.spotShadow[p]=rt,s.spotShadowMap[p]=Y,b++}p++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(z).multiplyScalar(O),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),s.rectArea[v]=J,v++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity*y),J.distance=L.distance,J.decay=L.decay,L.castShadow){let st=L.shadow,rt=n.get(L);rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,rt.shadowCameraNear=st.camera.near,rt.shadowCameraFar=st.camera.far,s.pointShadow[m]=rt,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=L.shadow.matrix,E++}s.point[m]=J,m++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(O*y),J.groundColor.copy(L.groundColor).multiplyScalar(O*y),s.hemi[x]=J,x++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_FLOAT_1,s.rectAreaLTC2=dt.LTC_FLOAT_2):(s.rectAreaLTC1=dt.LTC_HALF_1,s.rectAreaLTC2=dt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_FLOAT_1,s.rectAreaLTC2=dt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_HALF_1,s.rectAreaLTC2=dt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let A=s.hash;(A.directionalLength!==_||A.pointLength!==m||A.spotLength!==p||A.rectAreaLength!==v||A.hemiLength!==x||A.numDirectionalShadows!==M||A.numPointShadows!==E||A.numSpotShadows!==b||A.numSpotMaps!==w||A.numLightProbes!==U)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=b+w-I,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=U,A.directionalLength=_,A.pointLength=m,A.spotLength=p,A.rectAreaLength=v,A.hemiLength=x,A.numDirectionalShadows=M,A.numPointShadows=E,A.numSpotShadows=b,A.numSpotMaps=w,A.numLightProbes=U,s.version=Ax++)}function l(h,u){let d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let M=h[v];if(M.isDirectionalLight){let E=s.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(M.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=s.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=s.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function gu(i,t){let e=new Cx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Px(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new gu(i,t),e.set(r,[c])):o>=a.length?(c=new gu(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ic=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lc=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Ux(i,t,e){let n=new ir,s=new it,r=new it,o=new Oe,a=new Ic({depthPacking:bf}),c=new Lc,l={},h=e.maxTextureSize,u={[hi]:Fe,[Fe]:hi,[Ye]:Ye},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Ix,fragmentShader:Lx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let p=this.type;this.render=function(b,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let U=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ai),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let q=p!==Hn&&this.type===Hn,L=p===Hn&&this.type!==Hn;for(let z=0,O=b.length;z<O;z++){let Z=b[z],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let J=Y.getFrameExtents();if(s.multiply(J),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,Y.mapSize.y=r.y)),Y.map===null||q===!0||L===!0){let rt=this.type!==Hn?{minFilter:He,magFilter:He}:{};Y.map!==null&&Y.map.dispose(),Y.map=new qn(s.x,s.y,rt),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let st=Y.getViewportCount();for(let rt=0;rt<st;rt++){let yt=Y.getViewport(rt);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),X.viewport(o),Y.updateMatrices(Z,rt),n=Y.getFrustum(),M(w,I,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===Hn&&v(Y,I),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,y,A)};function v(b,w){let I=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,I,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,I,f,_,null)}function x(b,w,I,U){let y=null,A=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)y=A;else if(y=I.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let X=y.uuid,q=w.uuid,L=l[X];L===void 0&&(L={},l[X]=L);let z=L[q];z===void 0&&(z=y.clone(),L[q]=z,w.addEventListener("dispose",E)),y=z}if(y.visible=w.visible,y.wireframe=w.wireframe,U===Hn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=i.properties.get(y);X.light=I}return y}function M(b,w,I,U,y){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Hn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let q=t.update(b),L=b.material;if(Array.isArray(L)){let z=q.groups;for(let O=0,Z=z.length;O<Z;O++){let Y=z[O],J=L[Y.materialIndex];if(J&&J.visible){let st=x(b,J,U,y);b.onBeforeShadow(i,b,w,I,q,st,Y),i.renderBufferDirect(I,null,q,st,b,Y),b.onAfterShadow(i,b,w,I,q,st,Y)}}}else if(L.visible){let z=x(b,L,U,y);b.onBeforeShadow(i,b,w,I,q,z,null),i.renderBufferDirect(I,null,q,z,b,null),b.onAfterShadow(i,b,w,I,q,z,null)}}let X=b.children;for(let q=0,L=X.length;q<L;q++)M(X[q],w,I,U,y)}function E(b){b.target.removeEventListener("dispose",E);for(let I in l){let U=l[I],y=b.target.uuid;y in U&&(U[y].dispose(),delete U[y])}}}function Dx(i,t,e){let n=e.isWebGL2;function s(){let D=!1,pt=new Oe,k=null,ht=new Oe(0,0,0,0);return{setMask:function(gt){k!==gt&&!D&&(i.colorMask(gt,gt,gt,gt),k=gt)},setLocked:function(gt){D=gt},setClear:function(gt,jt,fe,ke,xn){xn===!0&&(gt*=ke,jt*=ke,fe*=ke),pt.set(gt,jt,fe,ke),ht.equals(pt)===!1&&(i.clearColor(gt,jt,fe,ke),ht.copy(pt))},reset:function(){D=!1,k=null,ht.set(-1,0,0,0)}}}function r(){let D=!1,pt=null,k=null,ht=null;return{setTest:function(gt){gt?St(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(gt){pt!==gt&&!D&&(i.depthMask(gt),pt=gt)},setFunc:function(gt){if(k!==gt){switch(gt){case jd:i.depthFunc(i.NEVER);break;case tf:i.depthFunc(i.ALWAYS);break;case ef:i.depthFunc(i.LESS);break;case xo:i.depthFunc(i.LEQUAL);break;case nf:i.depthFunc(i.EQUAL);break;case sf:i.depthFunc(i.GEQUAL);break;case rf:i.depthFunc(i.GREATER);break;case of:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}k=gt}},setLocked:function(gt){D=gt},setClear:function(gt){ht!==gt&&(i.clearDepth(gt),ht=gt)},reset:function(){D=!1,pt=null,k=null,ht=null}}}function o(){let D=!1,pt=null,k=null,ht=null,gt=null,jt=null,fe=null,ke=null,xn=null;return{setTest:function(pe){D||(pe?St(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(pe){pt!==pe&&!D&&(i.stencilMask(pe),pt=pe)},setFunc:function(pe,Je,Rn){(k!==pe||ht!==Je||gt!==Rn)&&(i.stencilFunc(pe,Je,Rn),k=pe,ht=Je,gt=Rn)},setOp:function(pe,Je,Rn){(jt!==pe||fe!==Je||ke!==Rn)&&(i.stencilOp(pe,Je,Rn),jt=pe,fe=Je,ke=Rn)},setLocked:function(pe){D=pe},setClear:function(pe){xn!==pe&&(i.clearStencil(pe),xn=pe)},reset:function(){D=!1,pt=null,k=null,ht=null,gt=null,jt=null,fe=null,ke=null,xn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,M=null,E=null,b=null,w=null,I=null,U=new Ut(0,0,0),y=0,A=!1,X=null,q=null,L=null,z=null,O=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,J=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(st)[1]),Y=J>=1):st.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Y=J>=2);let rt=null,yt={},zt=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),et=new Oe().fromArray(zt),_t=new Oe().fromArray(G);function Rt(D,pt,k,ht){let gt=new Uint8Array(4),jt=i.createTexture();i.bindTexture(D,jt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<k;fe++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(pt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(pt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return jt}let Et={};Et[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Et[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),St(i.DEPTH_TEST),c.setFunc(xo),xt(!1),bt(Jl),St(i.CULL_FACE),j(ai);function St(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function Yt(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function Ct(D,pt){return f[D]!==pt?(i.bindFramebuffer(D,pt),f[D]=pt,n&&(D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt)),!0):!1}function P(D,pt){let k=_,ht=!1;if(D){k=g.get(pt),k===void 0&&(k=[],g.set(pt,k));let gt=D.textures;if(k.length!==gt.length||k[0]!==i.COLOR_ATTACHMENT0){for(let jt=0,fe=gt.length;jt<fe;jt++)k[jt]=i.COLOR_ATTACHMENT0+jt;k.length=gt.length,ht=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,ht=!0);if(ht)if(e.isWebGL2)i.drawBuffers(k);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(k);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function lt(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Q={[Ci]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};if(n)Q[Ql]=i.MIN,Q[jl]=i.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(Q[Ql]=D.MIN_EXT,Q[jl]=D.MAX_EXT)}let ot={[kd]:i.ZERO,[Hd]:i.ONE,[Vd]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function j(D,pt,k,ht,gt,jt,fe,ke,xn,pe){if(D===ai){p===!0&&(Yt(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),D!==Fd){if(D!==v||pe!==A){if((x!==Ci||b!==Ci)&&(i.blendEquation(i.FUNC_ADD),x=Ci,b=Ci),pe)switch(D){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,E=null,w=null,I=null,U.set(0,0,0),y=0,v=D,A=pe}return}gt=gt||pt,jt=jt||k,fe=fe||ht,(pt!==x||gt!==b)&&(i.blendEquationSeparate(Q[pt],Q[gt]),x=pt,b=gt),(k!==M||ht!==E||jt!==w||fe!==I)&&(i.blendFuncSeparate(ot[k],ot[ht],ot[jt],ot[fe]),M=k,E=ht,w=jt,I=fe),(ke.equals(U)===!1||xn!==y)&&(i.blendColor(ke.r,ke.g,ke.b,xn),U.copy(ke),y=xn),v=D,A=!1}function Mt(D,pt){D.side===Ye?Yt(i.CULL_FACE):St(i.CULL_FACE);let k=D.side===Fe;pt&&(k=!k),xt(k),D.blending===xs&&D.transparent===!1?j(ai):j(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),a.setMask(D.colorWrite);let ht=D.stencilWrite;l.setTest(ht),ht&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),R(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(D){X!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),X=D)}function bt(D){D!==Nd?(St(i.CULL_FACE),D!==q&&(D===Jl?i.cullFace(i.BACK):D===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),q=D}function Kt(D){D!==L&&(Y&&i.lineWidth(D),L=D)}function R(D,pt,k){D?(St(i.POLYGON_OFFSET_FILL),(z!==pt||O!==k)&&(i.polygonOffset(pt,k),z=pt,O=k)):Yt(i.POLYGON_OFFSET_FILL)}function S(D){D?St(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function W(D){D===void 0&&(D=i.TEXTURE0+Z-1),rt!==D&&(i.activeTexture(D),rt=D)}function $(D,pt,k){k===void 0&&(rt===null?k=i.TEXTURE0+Z-1:k=rt);let ht=yt[k];ht===void 0&&(ht={type:void 0,texture:void 0},yt[k]=ht),(ht.type!==D||ht.texture!==pt)&&(rt!==k&&(i.activeTexture(k),rt=k),i.bindTexture(D,pt||Et[D]),ht.type=D,ht.texture=pt)}function nt(){let D=yt[rt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(D){et.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function Tt(D){_t.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),_t.copy(D))}function te(D,pt){let k=u.get(pt);k===void 0&&(k=new WeakMap,u.set(pt,k));let ht=k.get(D);ht===void 0&&(ht=i.getUniformBlockIndex(pt,D.name),k.set(D,ht))}function Vt(D,pt){let ht=u.get(pt).get(D);h.get(pt)!==ht&&(i.uniformBlockBinding(pt,ht,D.__bindingPointIndex),h.set(pt,ht))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},rt=null,yt={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,M=null,E=null,b=null,w=null,I=null,U=new Ut(0,0,0),y=0,A=!1,X=null,q=null,L=null,z=null,O=null,et.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:St,disable:Yt,bindFramebuffer:Ct,drawBuffers:P,useProgram:lt,setBlending:j,setMaterial:Mt,setFlipSided:xt,setCullFace:bt,setLineWidth:Kt,setPolygonOffset:R,setScissorTest:S,activeTexture:W,bindTexture:$,unbindTexture:nt,compressedTexImage2D:tt,compressedTexImage3D:Bt,texImage2D:Qt,texImage3D:It,updateUBOMapping:te,uniformBlockBinding:Vt,texStorage2D:at,texStorage3D:Ae,texSubImage2D:Dt,texSubImage3D:ut,compressedTexSubImage2D:ft,compressedTexSubImage3D:kt,scissor:wt,viewport:Tt,reset:_e}}function Nx(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,u=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return g?new OffscreenCanvas(R,S):wo("canvas")}function m(R,S,W,$){let nt=1,tt=Kt(R);if((tt.width>$||tt.height>$)&&(nt=$/Math.max(tt.width,tt.height)),nt<1||S===!0)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let Bt=S?Eo:Math.floor,Dt=Bt(nt*tt.width),ut=Bt(nt*tt.height);d===void 0&&(d=_(Dt,ut));let ft=W?_(Dt,ut):d;return ft.width=Dt,ft.height=ut,ft.getContext("2d").drawImage(R,0,0,Dt,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Dt+"x"+ut+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function p(R){let S=Kt(R);return yc(S.width)&&yc(S.height)}function v(R){return a?!1:R.wrapS!==dn||R.wrapT!==dn||R.minFilter!==He&&R.minFilter!==qe}function x(R,S){return R.generateMipmaps&&S&&R.minFilter!==He&&R.minFilter!==qe}function M(R){i.generateMipmap(R)}function E(R,S,W,$,nt=!1){if(a===!1)return S;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=S;if(S===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),S===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),S===i.RGBA){let Bt=nt?yo:he.getTransfer($);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=Bt===xe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function b(R,S,W){return x(R,W)===!0||R.isFramebufferTexture&&R.minFilter!==He&&R.minFilter!==qe?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){return R===He||R===th||R===Bs?i.NEAREST:i.LINEAR}function I(R){let S=R.target;S.removeEventListener("dispose",I),y(S),S.isVideoTexture&&u.delete(S)}function U(R){let S=R.target;S.removeEventListener("dispose",U),X(S)}function y(R){let S=n.get(R);if(S.__webglInit===void 0)return;let W=R.source,$=f.get(W);if($){let nt=$[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&A(R),Object.keys($).length===0&&f.delete(W)}n.remove(R)}function A(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let W=R.source,$=f.get(W);delete $[S.__cacheKey],o.memory.textures--}function X(R){let S=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let nt=0;nt<S.__webglFramebuffer[$].length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[$][nt]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=R.textures;for(let $=0,nt=W.length;$<nt;$++){let tt=n.get(W[$]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(R)}let q=0;function L(){q=0}function z(){let R=q;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function O(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Z(R,S){let W=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_t(W,R,S);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function Y(R,S){let W=n.get(R);if(R.version>0&&W.__version!==R.version){_t(W,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function J(R,S){let W=n.get(R);if(R.version>0&&W.__version!==R.version){_t(W,R,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function st(R,S){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Rt(W,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let rt={[Xn]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},yt={[He]:i.NEAREST,[th]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},zt={[wf]:i.NEVER,[If]:i.ALWAYS,[Tf]:i.LESS,[Hu]:i.LEQUAL,[Af]:i.EQUAL,[Pf]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function G(R,S,W){if(S.type===Pn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===qe||S.magFilter===Ia||S.magFilter===Bs||S.magFilter===Gn||S.minFilter===qe||S.minFilter===Ia||S.minFilter===Bs||S.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),W?(i.texParameteri(R,i.TEXTURE_WRAP_S,rt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,rt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,rt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,yt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,yt[S.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==dn||S.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,w(S.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==He&&S.minFilter!==qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===He||S.minFilter!==Bs&&S.minFilter!==Gn||S.type===Pn&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===er&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function et(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",I));let $=S.source,nt=f.get($);nt===void 0&&(nt={},f.set($,nt));let tt=O(S);if(tt!==R.__cacheKey){nt[tt]===void 0&&(nt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[tt].usedTimes++;let Bt=nt[R.__cacheKey];Bt!==void 0&&(nt[R.__cacheKey].usedTimes--,Bt.usedTimes===0&&A(S)),R.__cacheKey=tt,R.__webglTexture=nt[tt].texture}return W}function _t(R,S,W){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let nt=et(R,S),tt=S.source;e.bindTexture($,R.__webglTexture,i.TEXTURE0+W);let Bt=n.get(tt);if(tt.version!==Bt.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let Dt=he.getPrimaries(he.workingColorSpace),ut=S.colorSpace===ri?null:he.getPrimaries(S.colorSpace),ft=S.colorSpace===ri||Dt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let kt=v(S)&&p(S.image)===!1,at=m(S.image,kt,!1,s.maxTextureSize);at=bt(S,at);let Ae=p(at)||a,Qt=r.convert(S.format,S.colorSpace),It=r.convert(S.type),wt=E(S.internalFormat,Qt,It,S.colorSpace,S.isVideoTexture);G($,S,Ae);let Tt,te=S.mipmaps,Vt=a&&S.isVideoTexture!==!0&&wt!==Bu,_e=Bt.__version===void 0||nt===!0,D=tt.dataReady,pt=b(S,at,Ae);if(S.isDepthTexture)wt=i.DEPTH_COMPONENT,a?S.type===Pn?wt=i.DEPTH_COMPONENT32F:S.type===oi?wt=i.DEPTH_COMPONENT24:S.type===Li?wt=i.DEPTH24_STENCIL8:wt=i.DEPTH_COMPONENT16:S.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Ui&&wt===i.DEPTH_COMPONENT&&S.type!==rl&&S.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=oi,It=r.convert(S.type)),S.format===bs&&wt===i.DEPTH_COMPONENT&&(wt=i.DEPTH_STENCIL,S.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Li,It=r.convert(S.type))),_e&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,wt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,wt,at.width,at.height,0,Qt,It,null));else if(S.isDataTexture)if(te.length>0&&Ae){Vt&&_e&&e.texStorage2D(i.TEXTURE_2D,pt,wt,te[0].width,te[0].height);for(let k=0,ht=te.length;k<ht;k++)Tt=te[k],Vt?D&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Tt.width,Tt.height,Qt,It,Tt.data):e.texImage2D(i.TEXTURE_2D,k,wt,Tt.width,Tt.height,0,Qt,It,Tt.data);S.generateMipmaps=!1}else Vt?(_e&&e.texStorage2D(i.TEXTURE_2D,pt,wt,at.width,at.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Qt,It,at.data)):e.texImage2D(i.TEXTURE_2D,0,wt,at.width,at.height,0,Qt,It,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,wt,te[0].width,te[0].height,at.depth);for(let k=0,ht=te.length;k<ht;k++)Tt=te[k],S.format!==fn?Qt!==null?Vt?D&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,Tt.width,Tt.height,at.depth,Qt,Tt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,wt,Tt.width,Tt.height,at.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,Tt.width,Tt.height,at.depth,Qt,It,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,wt,Tt.width,Tt.height,at.depth,0,Qt,It,Tt.data)}else{Vt&&_e&&e.texStorage2D(i.TEXTURE_2D,pt,wt,te[0].width,te[0].height);for(let k=0,ht=te.length;k<ht;k++)Tt=te[k],S.format!==fn?Qt!==null?Vt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,Tt.width,Tt.height,Qt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,k,wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?D&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Tt.width,Tt.height,Qt,It,Tt.data):e.texImage2D(i.TEXTURE_2D,k,wt,Tt.width,Tt.height,0,Qt,It,Tt.data)}else if(S.isDataArrayTexture)Vt?(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,wt,at.width,at.height,at.depth),D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Qt,It,at.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,at.width,at.height,at.depth,0,Qt,It,at.data);else if(S.isData3DTexture)Vt?(_e&&e.texStorage3D(i.TEXTURE_3D,pt,wt,at.width,at.height,at.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Qt,It,at.data)):e.texImage3D(i.TEXTURE_3D,0,wt,at.width,at.height,at.depth,0,Qt,It,at.data);else if(S.isFramebufferTexture){if(_e)if(Vt)e.texStorage2D(i.TEXTURE_2D,pt,wt,at.width,at.height);else{let k=at.width,ht=at.height;for(let gt=0;gt<pt;gt++)e.texImage2D(i.TEXTURE_2D,gt,wt,k,ht,0,Qt,It,null),k>>=1,ht>>=1}}else if(te.length>0&&Ae){if(Vt&&_e){let k=Kt(te[0]);e.texStorage2D(i.TEXTURE_2D,pt,wt,k.width,k.height)}for(let k=0,ht=te.length;k<ht;k++)Tt=te[k],Vt?D&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Qt,It,Tt):e.texImage2D(i.TEXTURE_2D,k,wt,Qt,It,Tt);S.generateMipmaps=!1}else if(Vt){if(_e){let k=Kt(at);e.texStorage2D(i.TEXTURE_2D,pt,wt,k.width,k.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,It,at)}else e.texImage2D(i.TEXTURE_2D,0,wt,Qt,It,at);x(S,Ae)&&M($),Bt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Rt(R,S,W){if(S.image.length!==6)return;let $=et(R,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let tt=n.get(nt);if(nt.version!==tt.__version||$===!0){e.activeTexture(i.TEXTURE0+W);let Bt=he.getPrimaries(he.workingColorSpace),Dt=S.colorSpace===ri?null:he.getPrimaries(S.colorSpace),ut=S.colorSpace===ri||Bt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,kt=S.image[0]&&S.image[0].isDataTexture,at=[];for(let k=0;k<6;k++)!ft&&!kt?at[k]=m(S.image[k],!1,!0,s.maxCubemapSize):at[k]=kt?S.image[k].image:S.image[k],at[k]=bt(S,at[k]);let Ae=at[0],Qt=p(Ae)||a,It=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Tt=E(S.internalFormat,It,wt,S.colorSpace),te=a&&S.isVideoTexture!==!0,Vt=tt.__version===void 0||$===!0,_e=nt.dataReady,D=b(S,Ae,Qt);G(i.TEXTURE_CUBE_MAP,S,Qt);let pt;if(ft){te&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,D,Tt,Ae.width,Ae.height);for(let k=0;k<6;k++){pt=at[k].mipmaps;for(let ht=0;ht<pt.length;ht++){let gt=pt[ht];S.format!==fn?It!==null?te?_e&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht,0,0,gt.width,gt.height,It,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht,Tt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?_e&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht,0,0,gt.width,gt.height,It,wt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht,Tt,gt.width,gt.height,0,It,wt,gt.data)}}}else{if(pt=S.mipmaps,te&&Vt){pt.length>0&&D++;let k=Kt(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,D,Tt,k.width,k.height)}for(let k=0;k<6;k++)if(kt){te?_e&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,at[k].width,at[k].height,It,wt,at[k].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Tt,at[k].width,at[k].height,0,It,wt,at[k].data);for(let ht=0;ht<pt.length;ht++){let jt=pt[ht].image[k].image;te?_e&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht+1,0,0,jt.width,jt.height,It,wt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht+1,Tt,jt.width,jt.height,0,It,wt,jt.data)}}else{te?_e&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,It,wt,at[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Tt,It,wt,at[k]);for(let ht=0;ht<pt.length;ht++){let gt=pt[ht];te?_e&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht+1,0,0,It,wt,gt.image[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht+1,Tt,It,wt,gt.image[k])}}}x(S,Qt)&&M(i.TEXTURE_CUBE_MAP),tt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Et(R,S,W,$,nt,tt){let Bt=r.convert(W.format,W.colorSpace),Dt=r.convert(W.type),ut=E(W.internalFormat,Bt,Dt,W.colorSpace);if(!n.get(S).__hasExternalTextures){let kt=Math.max(1,S.width>>tt),at=Math.max(1,S.height>>tt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,tt,ut,kt,at,S.depth,0,Bt,Dt,null):e.texImage2D(nt,tt,ut,kt,at,0,Bt,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Mt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,nt,n.get(W).__webglTexture,0,j(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,nt,n.get(W).__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(R,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer&&!S.stencilBuffer){let $=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(W||Mt(S)){let nt=S.depthTexture;nt&&nt.isDepthTexture&&(nt.type===Pn?$=i.DEPTH_COMPONENT32F:nt.type===oi&&($=i.DEPTH_COMPONENT24));let tt=j(S);Mt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,$,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,$,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(S.depthBuffer&&S.stencilBuffer){let $=j(S);W&&Mt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,i.DEPTH24_STENCIL8,S.width,S.height):Mt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let $=S.textures;for(let nt=0;nt<$.length;nt++){let tt=$[nt],Bt=r.convert(tt.format,tt.colorSpace),Dt=r.convert(tt.type),ut=E(tt.internalFormat,Bt,Dt,tt.colorSpace),ft=j(S);W&&Mt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,ut,S.width,S.height):Mt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let $=n.get(S.depthTexture).__webglTexture,nt=j(S);if(S.depthTexture.format===Ui)Mt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(S.depthTexture.format===bs)Mt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ct(R){let S=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Yt(S.__webglFramebuffer,R)}else if(W){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]=i.createRenderbuffer(),St(S.__webglDepthbuffer[$],R,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),St(S.__webglDepthbuffer,R,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function P(R,S,W){let $=n.get(R);S!==void 0&&Et($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ct(R)}function lt(R){let S=R.texture,W=n.get(R),$=n.get(S);R.addEventListener("dispose",U);let nt=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Bt=nt.length>1,Dt=p(R)||a;if(Bt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),tt){W.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(a&&S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[ut]=[];for(let ft=0;ft<S.mipmaps.length;ft++)W.__webglFramebuffer[ut][ft]=i.createFramebuffer()}else W.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)W.__webglFramebuffer[ut]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Bt)if(s.drawBuffers)for(let ut=0,ft=nt.length;ut<ft;ut++){let kt=n.get(nt[ut]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&Mt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){let ft=nt[ut];W.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ut]);let kt=r.convert(ft.format,ft.colorSpace),at=r.convert(ft.type),Ae=E(ft.internalFormat,kt,at,ft.colorSpace,R.isXRRenderTarget===!0),Qt=j(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,W.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),St(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),G(i.TEXTURE_CUBE_MAP,S,Dt);for(let ut=0;ut<6;ut++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Et(W.__webglFramebuffer[ut][ft],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft);else Et(W.__webglFramebuffer[ut],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(S,Dt)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let ut=0,ft=nt.length;ut<ft;ut++){let kt=nt[ut],at=n.get(kt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),G(i.TEXTURE_2D,kt,Dt),Et(W.__webglFramebuffer,R,kt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),x(kt,Dt)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ut,$.__webglTexture),G(ut,S,Dt),a&&S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Et(W.__webglFramebuffer[ft],R,S,i.COLOR_ATTACHMENT0,ut,ft);else Et(W.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ut,0);x(S,Dt)&&M(ut),e.unbindTexture()}R.depthBuffer&&Ct(R)}function Q(R){let S=p(R)||a,W=R.textures;for(let $=0,nt=W.length;$<nt;$++){let tt=W[$];if(x(tt,S)){let Bt=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Dt=n.get(tt).__webglTexture;e.bindTexture(Bt,Dt),M(Bt),e.unbindTexture()}}}function ot(R){if(a&&R.samples>0&&Mt(R)===!1){let S=R.textures,W=R.width,$=R.height,nt=i.COLOR_BUFFER_BIT,tt=[],Bt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(R),ut=S.length>1;if(ut)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){tt.push(i.COLOR_ATTACHMENT0+ft),R.depthBuffer&&tt.push(Bt);let kt=Dt.__ignoreDepthValues!==void 0?Dt.__ignoreDepthValues:!1;if(kt===!1&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ut&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[ft]),kt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Bt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Bt])),ut){let at=n.get(S[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,nt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[ft]);let kt=n.get(S[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}}function j(R){return Math.min(s.maxSamples,R.samples)}function Mt(R){let S=n.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(R){let S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function bt(R,S){let W=R.colorSpace,$=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===vc||W!==pi&&W!==ri&&(he.getTransfer(W)===xe?a===!1?t.has("EXT_sRGB")===!0&&$===fn?(R.format=vc,R.minFilter=qe,R.generateMipmaps=!1):S=To.sRGBToLinear(S):($!==fn||nt!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Kt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=st,this.rebindTextures=P,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Mt}function Ox(i,t,e){let n=e.isWebGL2;function s(r,o=ri){let a,c=he.getTransfer(o);if(r===li)return i.UNSIGNED_BYTE;if(r===Uu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Du)return i.UNSIGNED_SHORT_5_5_5_1;if(r===mf)return i.BYTE;if(r===gf)return i.SHORT;if(r===rl)return i.UNSIGNED_SHORT;if(r===Lu)return i.INT;if(r===oi)return i.UNSIGNED_INT;if(r===Pn)return i.FLOAT;if(r===er)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===xf)return i.ALPHA;if(r===fn)return i.RGBA;if(r===_f)return i.LUMINANCE;if(r===vf)return i.LUMINANCE_ALPHA;if(r===Ui)return i.DEPTH_COMPONENT;if(r===bs)return i.DEPTH_STENCIL;if(r===vc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Nu)return i.RED;if(r===Ou)return i.RED_INTEGER;if(r===yf)return i.RG;if(r===Fu)return i.RG_INTEGER;if(r===zu)return i.RGBA_INTEGER;if(r===La||r===Ua||r===Da||r===Na)if(c===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===La)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===La)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Na)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===eh||r===nh||r===ih||r===sh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===eh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ih)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===rh||r===oh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===rh)return c===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===oh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ah||r===ch||r===lh||r===hh||r===uh||r===dh||r===fh||r===ph||r===mh||r===gh||r===xh||r===_h||r===vh||r===yh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ah)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ch)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===lh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ph)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===mh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_h)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Oa||r===Mh||r===Sh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Oa)return c===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mf||r===bh||r===Eh||r===wh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Oa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===bh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Eh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Li?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Uc=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new Ze({extensions:{fragDepth:!0},vertexShader:zx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Jt(new Di(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Nc=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new Dc,m=e.getContextAttributes(),p=null,v=null,x=[],M=[],E=new it,b=null,w=new Qe;w.layers.enable(1),w.viewport=new Oe;let I=new Qe;I.layers.enable(2),I.viewport=new Oe;let U=[w,I],y=new Uc;y.layers.enable(1),y.layers.enable(2);let A=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let et=x[G];return et===void 0&&(et=new Ks,x[G]=et),et.getTargetRaySpace()},this.getControllerGrip=function(G){let et=x[G];return et===void 0&&(et=new Ks,x[G]=et),et.getGripSpace()},this.getHand=function(G){let et=x[G];return et===void 0&&(et=new Ks,x[G]=et),et.getHandSpace()};function q(G){let et=M.indexOf(G.inputSource);if(et===-1)return;let _t=x[et];_t!==void 0&&(_t.update(G.inputSource,G.frame,l||o),_t.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let G=0;G<x.length;G++){let et=M[G];et!==null&&(M[G]=null,x[G].disconnect(et))}A=null,X=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let et={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new qn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,_t=null,Rt=null;m.depth&&(Rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?bs:Ui,_t=m.stencil?Li:oi);let Et={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new qn(d.textureWidth,d.textureHeight,{format:fn,type:li,depthTexture:new Oo(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let St=t.properties.get(v);St.__ignoreDepthValues=d.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function z(G){for(let et=0;et<G.removed.length;et++){let _t=G.removed[et],Rt=M.indexOf(_t);Rt>=0&&(M[Rt]=null,x[Rt].disconnect(_t))}for(let et=0;et<G.added.length;et++){let _t=G.added[et],Rt=M.indexOf(_t);if(Rt===-1){for(let St=0;St<x.length;St++)if(St>=M.length){M.push(_t),Rt=St;break}else if(M[St]===null){M[St]=_t,Rt=St;break}if(Rt===-1)break}let Et=x[Rt];Et&&Et.connect(_t)}}let O=new C,Z=new C;function Y(G,et,_t){O.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(_t.matrixWorld);let Rt=O.distanceTo(Z),Et=et.projectionMatrix.elements,St=_t.projectionMatrix.elements,Yt=Et[14]/(Et[10]-1),Ct=Et[14]/(Et[10]+1),P=(Et[9]+1)/Et[5],lt=(Et[9]-1)/Et[5],Q=(Et[8]-1)/Et[0],ot=(St[8]+1)/St[0],j=Yt*Q,Mt=Yt*ot,xt=Rt/(-Q+ot),bt=xt*-Q;et.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(bt),G.translateZ(xt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let Kt=Yt+xt,R=Ct+xt,S=j-bt,W=Mt+(Rt-bt),$=P*Ct/R*Kt,nt=lt*Ct/R*Kt;G.projectionMatrix.makePerspective(S,W,$,nt,Kt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function J(G,et){et===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(et.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;_.texture!==null&&(G.near=_.depthNear,G.far=_.depthFar),y.near=I.near=w.near=G.near,y.far=I.far=w.far=G.far,(A!==y.near||X!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,X=y.far,w.near=A,w.far=X,I.near=A,I.far=X,w.updateProjectionMatrix(),I.updateProjectionMatrix(),G.updateProjectionMatrix());let et=G.parent,_t=y.cameras;J(y,et);for(let Rt=0;Rt<_t.length;Rt++)J(_t[Rt],et);_t.length===2?Y(y,w,I):y.projectionMatrix.copy(w.projectionMatrix),st(G,y,et)};function st(G,et,_t){_t===null?G.matrix.copy(et.matrixWorld):(G.matrix.copy(_t.matrixWorld),G.matrix.invert(),G.matrix.multiply(et.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=nr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null};let rt=null;function yt(G,et){if(h=et.getViewerPose(l||o),g=et,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Rt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,Rt=!0);for(let St=0;St<_t.length;St++){let Yt=_t[St],Ct=null;if(f!==null)Ct=f.getViewport(Yt);else{let lt=u.getViewSubImage(d,Yt);Ct=lt.viewport,St===0&&(t.setRenderTargetTextures(v,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(v))}let P=U[St];P===void 0&&(P=new Qe,P.layers.enable(St),P.viewport=new Oe,U[St]=P),P.matrix.fromArray(Yt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Yt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),St===0&&(y.matrix.copy(P.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Rt===!0&&y.cameras.push(P)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let St=u.getDepthInformation(_t[0]);St&&St.isValid&&St.texture&&_.init(t,St,s.renderState)}}for(let _t=0;_t<x.length;_t++){let Rt=M[_t],Et=x[_t];Rt!==null&&Et!==void 0&&Et.update(Rt,et,l||o)}_.render(t,y),rt&&rt(G,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let zt=new qu;zt.setAnimationLoop(yt),this.setAnimationLoop=function(G){rt=G},this.dispose=function(){}}},Ai=new yn,kx=new oe;function Hx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),x=v.envMap,M=v.envMapRotation;if(x&&(m.envMap.value=x,Ai.copy(M),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(Ai)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let E=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*E,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vx(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(v,E);let b=t.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function h(v){let x=u();v.__bindingPointIndex=x;let M=i.createBuffer(),E=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,w=M.length;b<w;b++){let I=Array.isArray(M[b])?M[b]:[M[b]];for(let U=0,y=I.length;U<y;U++){let A=I[U];if(f(A,b,U,E)===!0){let X=A.__offset,q=Array.isArray(A.value)?A.value:[A.value],L=0;for(let z=0;z<q.length;z++){let O=q[z],Z=_(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,X+L,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,L),L+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,M,E){let b=v.value,w=x+"_"+M;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let I=E[w];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return E[w]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function g(v){let x=v.uniforms,M=0,E=16;for(let w=0,I=x.length;w<I;w++){let U=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,A=U.length;y<A;y++){let X=U[y],q=Array.isArray(X.value)?X.value:[X.value];for(let L=0,z=q.length;L<z;L++){let O=q[L],Z=_(O),Y=M%E;Y!==0&&E-Y<Z.boundary&&(M+=E-Y),X.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=Z.storage}}}let b=M%E;return b>0&&(M+=E-b),v.__size=M,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var sr=class{constructor(t={}){let{canvas:e=qf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this._useLegacyLights=!1,this.toneMapping=ci,this.toneMappingExposure=1;let x=this,M=!1,E=0,b=0,w=null,I=-1,U=null,y=new Oe,A=new Oe,X=null,q=new Ut(0),L=0,z=e.width,O=e.height,Z=1,Y=null,J=null,st=new Oe(0,0,z,O),rt=new Oe(0,0,z,O),yt=!1,zt=new ir,G=!1,et=!1,_t=null,Rt=new oe,Et=new it,St=new C,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ct(){return w===null?Z:1}let P=n;function lt(T,N){for(let H=0;H<T.length;H++){let V=T[H],B=e.getContext(V,N);if(B!==null)return B}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",pt,!1),P===null){let N=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&N.shift(),P=lt(N,T),P===null)throw lt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,ot,j,Mt,xt,bt,Kt,R,S,W,$,nt,tt,Bt,Dt,ut,ft,kt,at,Ae,Qt,It,wt,Tt;function te(){Q=new sg(P),ot=new Q0(P,Q,t),Q.init(ot),It=new Ox(P,Q,ot),j=new Dx(P,Q,ot),Mt=new ag(P),xt=new Sx,bt=new Nx(P,Q,j,xt,ot,It,Mt),Kt=new tg(x),R=new ig(x),S=new fp(P,ot),wt=new $0(P,Q,S,ot),W=new rg(P,S,Mt,wt),$=new ug(P,W,S,Mt),at=new hg(P,ot,bt),ut=new j0(xt),nt=new Mx(x,Kt,R,Q,ot,wt,ut),tt=new Hx(x,xt),Bt=new Ex,Dt=new Px(Q,ot),kt=new J0(x,Kt,R,j,$,d,c),ft=new Ux(x,$,ot),Tt=new Vx(P,Mt,ot,j),Ae=new K0(P,Q,Mt,ot),Qt=new og(P,Q,Mt,ot),Mt.programs=nt.programs,x.capabilities=ot,x.extensions=Q,x.properties=xt,x.renderLists=Bt,x.shadowMap=ft,x.state=j,x.info=Mt}te();let Vt=new Nc(x,P);this.xr=Vt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(z,O,!1))},this.getSize=function(T){return T.set(z,O)},this.setSize=function(T,N,H=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,O=N,e.width=Math.floor(T*Z),e.height=Math.floor(N*Z),H===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(z*Z,O*Z).floor()},this.setDrawingBufferSize=function(T,N,H){z=T,O=N,Z=H,e.width=Math.floor(T*H),e.height=Math.floor(N*H),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(y)},this.getViewport=function(T){return T.copy(st)},this.setViewport=function(T,N,H,V){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,N,H,V),j.viewport(y.copy(st).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,N,H,V){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,N,H,V),j.scissor(A.copy(rt).multiplyScalar(Z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(T){j.setScissorTest(yt=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(T=!0,N=!0,H=!0){let V=0;if(T){let B=!1;if(w!==null){let vt=w.texture.format;B=vt===zu||vt===Fu||vt===Ou}if(B){let vt=w.texture.type,At=vt===li||vt===oi||vt===rl||vt===Li||vt===Uu||vt===Du,Nt=kt.getClearColor(),Ot=kt.getClearAlpha(),Zt=Nt.r,Ht=Nt.g,Gt=Nt.b;At?(f[0]=Zt,f[1]=Ht,f[2]=Gt,f[3]=Ot,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=Zt,g[1]=Ht,g[2]=Gt,g[3]=Ot,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}N&&(V|=P.DEPTH_BUFFER_BIT),H&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Bt.dispose(),Dt.dispose(),xt.dispose(),Kt.dispose(),R.dispose(),$.dispose(),wt.dispose(),Tt.dispose(),nt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",xn),Vt.removeEventListener("sessionend",pe),_t&&(_t.dispose(),_t=null),Je.stop()};function _e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=Mt.autoReset,N=ft.enabled,H=ft.autoUpdate,V=ft.needsUpdate,B=ft.type;te(),Mt.autoReset=T,ft.enabled=N,ft.autoUpdate=H,ft.needsUpdate=V,ft.type=B}function pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function k(T){let N=T.target;N.removeEventListener("dispose",k),ht(N)}function ht(T){gt(T),xt.remove(T)}function gt(T){let N=xt.get(T).programs;N!==void 0&&(N.forEach(function(H){nt.releaseProgram(H)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,H,V,B,vt){N===null&&(N=Yt);let At=B.isMesh&&B.matrixWorld.determinant()<0,Nt=Id(T,N,H,V,B);j.setMaterial(V,At);let Ot=H.index,Zt=1;if(V.wireframe===!0){if(Ot=W.getWireframeAttribute(H),Ot===void 0)return;Zt=2}let Ht=H.drawRange,Gt=H.attributes.position,Te=Ht.start*Zt,ln=(Ht.start+Ht.count)*Zt;vt!==null&&(Te=Math.max(Te,vt.start*Zt),ln=Math.min(ln,(vt.start+vt.count)*Zt)),Ot!==null?(Te=Math.max(Te,0),ln=Math.min(ln,Ot.count)):Gt!=null&&(Te=Math.max(Te,0),ln=Math.min(ln,Gt.count));let De=ln-Te;if(De<0||De===1/0)return;wt.setup(B,V,Nt,H,Ot);let Nn,be=Ae;if(Ot!==null&&(Nn=S.get(Ot),be=Qt,be.setIndex(Nn)),B.isMesh)V.wireframe===!0?(j.setLineWidth(V.wireframeLinewidth*Ct()),be.setMode(P.LINES)):be.setMode(P.TRIANGLES);else if(B.isLine){let Wt=V.linewidth;Wt===void 0&&(Wt=1),j.setLineWidth(Wt*Ct()),B.isLineSegments?be.setMode(P.LINES):B.isLineLoop?be.setMode(P.LINE_LOOP):be.setMode(P.LINE_STRIP)}else B.isPoints?be.setMode(P.POINTS):B.isSprite&&be.setMode(P.TRIANGLES);if(B.isBatchedMesh)be.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)be.renderInstances(Te,De,B.count);else if(H.isInstancedBufferGeometry){let Wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Aa=Math.min(H.instanceCount,Wt);be.renderInstances(Te,De,Aa)}else be.render(Te,De)};function jt(T,N,H){T.transparent===!0&&T.side===Ye&&T.forceSinglePass===!1?(T.side=Fe,T.needsUpdate=!0,zr(T,N,H),T.side=hi,T.needsUpdate=!0,zr(T,N,H),T.side=Ye):zr(T,N,H)}this.compile=function(T,N,H=null){H===null&&(H=T),m=Dt.get(H),m.init(),v.push(m),H.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==H&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights(x._useLegacyLights);let V=new Set;return T.traverse(function(B){let vt=B.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){let Nt=vt[At];jt(Nt,H,B),V.add(Nt)}else jt(vt,H,B),V.add(vt)}),v.pop(),m=null,V},this.compileAsync=function(T,N,H=null){let V=this.compile(T,N,H);return new Promise(B=>{function vt(){if(V.forEach(function(At){xt.get(At).currentProgram.isReady()&&V.delete(At)}),V.size===0){B(T);return}setTimeout(vt,10)}Q.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let fe=null;function ke(T){fe&&fe(T)}function xn(){Je.stop()}function pe(){Je.start()}let Je=new qu;Je.setAnimationLoop(ke),typeof self!="undefined"&&Je.setContext(self),this.setAnimationLoop=function(T){fe=T,Vt.setAnimationLoop(T),T===null?Je.stop():Je.start()},Vt.addEventListener("sessionstart",xn),Vt.addEventListener("sessionend",pe),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(N),N=Vt.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,N,w),m=Dt.get(T,v.length),m.init(),v.push(m),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),zt.setFromProjectionMatrix(Rt),et=this.localClippingEnabled,G=ut.init(this.clippingPlanes,et),_=Bt.get(T,p.length),_.init(),p.push(_),Rn(T,N,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Y,J),this.info.render.frame++,G===!0&&ut.beginShadows();let H=m.state.shadowsArray;if(ft.render(H,T,N),G===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1)&&kt.render(_,T),m.setupLights(x._useLegacyLights),N.isArrayCamera){let V=N.cameras;for(let B=0,vt=V.length;B<vt;B++){let At=V[B];Gl(_,T,At,At.viewport)}}else Gl(_,T,N);w!==null&&(bt.updateMultisampleRenderTarget(w),bt.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(x,T,N),wt.resetDefaultState(),I=-1,U=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Rn(T,N,H,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||zt.intersectsSprite(T)){V&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Rt);let At=$.update(T),Nt=T.material;Nt.visible&&_.push(T,At,Nt,H,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||zt.intersectsObject(T))){let At=$.update(T),Nt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),St.copy(At.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(Rt)),Array.isArray(Nt)){let Ot=At.groups;for(let Zt=0,Ht=Ot.length;Zt<Ht;Zt++){let Gt=Ot[Zt],Te=Nt[Gt.materialIndex];Te&&Te.visible&&_.push(T,At,Te,H,St.z,Gt)}}else Nt.visible&&_.push(T,At,Nt,H,St.z,null)}}let vt=T.children;for(let At=0,Nt=vt.length;At<Nt;At++)Rn(vt[At],N,H,V)}function Gl(T,N,H,V){let B=T.opaque,vt=T.transmissive,At=T.transparent;m.setupLightsView(H),G===!0&&ut.setGlobalState(x.clippingPlanes,H),vt.length>0&&Pd(B,vt,N,H),V&&j.viewport(y.copy(V)),B.length>0&&Fr(B,N,H),vt.length>0&&Fr(vt,N,H),At.length>0&&Fr(At,N,H),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Pd(T,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let vt=ot.isWebGL2;_t===null&&(_t=new qn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?er:li,minFilter:Gn,samples:vt?4:0})),x.getDrawingBufferSize(Et),vt?_t.setSize(Et.x,Et.y):_t.setSize(Eo(Et.x),Eo(Et.y));let At=x.getRenderTarget();x.setRenderTarget(_t),x.getClearColor(q),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let Nt=x.toneMapping;x.toneMapping=ci,Fr(T,H,V),bt.updateMultisampleRenderTarget(_t),bt.updateRenderTargetMipmap(_t);let Ot=!1;for(let Zt=0,Ht=N.length;Zt<Ht;Zt++){let Gt=N[Zt],Te=Gt.object,ln=Gt.geometry,De=Gt.material,Nn=Gt.group;if(De.side===Ye&&Te.layers.test(V.layers)){let be=De.side;De.side=Fe,De.needsUpdate=!0,Wl(Te,H,V,ln,De,Nn),De.side=be,De.needsUpdate=!0,Ot=!0}}Ot===!0&&(bt.updateMultisampleRenderTarget(_t),bt.updateRenderTargetMipmap(_t)),x.setRenderTarget(At),x.setClearColor(q,L),x.toneMapping=Nt}function Fr(T,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let B=0,vt=T.length;B<vt;B++){let At=T[B],Nt=At.object,Ot=At.geometry,Zt=V===null?At.material:V,Ht=At.group;Nt.layers.test(H.layers)&&Wl(Nt,N,H,Ot,Zt,Ht)}}function Wl(T,N,H,V,B,vt){T.onBeforeRender(x,N,H,V,B,vt),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(x,N,H,V,T,vt),B.transparent===!0&&B.side===Ye&&B.forceSinglePass===!1?(B.side=Fe,B.needsUpdate=!0,x.renderBufferDirect(H,N,V,B,T,vt),B.side=hi,B.needsUpdate=!0,x.renderBufferDirect(H,N,V,B,T,vt),B.side=Ye):x.renderBufferDirect(H,N,V,B,T,vt),T.onAfterRender(x,N,H,V,B,vt)}function zr(T,N,H){N.isScene!==!0&&(N=Yt);let V=xt.get(T),B=m.state.lights,vt=m.state.shadowsArray,At=B.state.version,Nt=nt.getParameters(T,B.state,vt,N,H),Ot=nt.getProgramCacheKey(Nt),Zt=V.programs;V.environment=T.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(T.isMeshStandardMaterial?R:Kt).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",k),Zt=new Map,V.programs=Zt);let Ht=Zt.get(Ot);if(Ht!==void 0){if(V.currentProgram===Ht&&V.lightsStateVersion===At)return ql(T,Nt),Ht}else Nt.uniforms=nt.getUniforms(T),T.onBuild(H,Nt,x),T.onBeforeCompile(Nt,x),Ht=nt.acquireProgram(Nt,Ot),Zt.set(Ot,Ht),V.uniforms=Nt.uniforms;let Gt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=ut.uniform),ql(T,Nt),V.needsLights=Ud(T),V.lightsStateVersion=At,V.needsLights&&(Gt.ambientLightColor.value=B.state.ambient,Gt.lightProbe.value=B.state.probe,Gt.directionalLights.value=B.state.directional,Gt.directionalLightShadows.value=B.state.directionalShadow,Gt.spotLights.value=B.state.spot,Gt.spotLightShadows.value=B.state.spotShadow,Gt.rectAreaLights.value=B.state.rectArea,Gt.ltc_1.value=B.state.rectAreaLTC1,Gt.ltc_2.value=B.state.rectAreaLTC2,Gt.pointLights.value=B.state.point,Gt.pointLightShadows.value=B.state.pointShadow,Gt.hemisphereLights.value=B.state.hemi,Gt.directionalShadowMap.value=B.state.directionalShadowMap,Gt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Gt.spotShadowMap.value=B.state.spotShadowMap,Gt.spotLightMatrix.value=B.state.spotLightMatrix,Gt.spotLightMap.value=B.state.spotLightMap,Gt.pointShadowMap.value=B.state.pointShadowMap,Gt.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Ht,V.uniformsList=null,Ht}function Xl(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=vs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function ql(T,N){let H=xt.get(T);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Id(T,N,H,V,B){N.isScene!==!0&&(N=Yt),bt.resetTextureUnits();let vt=N.fog,At=V.isMeshStandardMaterial?N.environment:null,Nt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:pi,Ot=(V.isMeshStandardMaterial?R:Kt).get(V.envMap||At),Zt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ht=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Gt=!!H.morphAttributes.position,Te=!!H.morphAttributes.normal,ln=!!H.morphAttributes.color,De=ci;V.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(De=x.toneMapping);let Nn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,be=Nn!==void 0?Nn.length:0,Wt=xt.get(V),Aa=m.state.lights;if(G===!0&&(et===!0||T!==U)){let _n=T===U&&V.id===I;ut.setState(V,T,_n)}let ve=!1;V.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Aa.state.version||Wt.outputColorSpace!==Nt||B.isBatchedMesh&&Wt.batching===!1||!B.isBatchedMesh&&Wt.batching===!0||B.isInstancedMesh&&Wt.instancing===!1||!B.isInstancedMesh&&Wt.instancing===!0||B.isSkinnedMesh&&Wt.skinning===!1||!B.isSkinnedMesh&&Wt.skinning===!0||B.isInstancedMesh&&Wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Wt.instancingMorph===!1&&B.morphTexture!==null||Wt.envMap!==Ot||V.fog===!0&&Wt.fog!==vt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ut.numPlanes||Wt.numIntersection!==ut.numIntersection)||Wt.vertexAlphas!==Zt||Wt.vertexTangents!==Ht||Wt.morphTargets!==Gt||Wt.morphNormals!==Te||Wt.morphColors!==ln||Wt.toneMapping!==De||ot.isWebGL2===!0&&Wt.morphTargetsCount!==be)&&(ve=!0):(ve=!0,Wt.__version=V.version);let yi=Wt.currentProgram;ve===!0&&(yi=zr(V,N,B));let Yl=!1,zs=!1,Ra=!1,Ge=yi.getUniforms(),Mi=Wt.uniforms;if(j.useProgram(yi.program)&&(Yl=!0,zs=!0,Ra=!0),V.id!==I&&(I=V.id,zs=!0),Yl||U!==T){Ge.setValue(P,"projectionMatrix",T.projectionMatrix),Ge.setValue(P,"viewMatrix",T.matrixWorldInverse);let _n=Ge.map.cameraPosition;_n!==void 0&&_n.setValue(P,St.setFromMatrixPosition(T.matrixWorld)),ot.logarithmicDepthBuffer&&Ge.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ge.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),U!==T&&(U=T,zs=!0,Ra=!0)}if(B.isSkinnedMesh){Ge.setOptional(P,B,"bindMatrix"),Ge.setOptional(P,B,"bindMatrixInverse");let _n=B.skeleton;_n&&(ot.floatVertexTextures?(_n.boneTexture===null&&_n.computeBoneTexture(),Ge.setValue(P,"boneTexture",_n.boneTexture,bt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Ge.setOptional(P,B,"batchingTexture"),Ge.setValue(P,"batchingTexture",B._matricesTexture,bt));let Ca=H.morphAttributes;if((Ca.position!==void 0||Ca.normal!==void 0||Ca.color!==void 0&&ot.isWebGL2===!0)&&at.update(B,H,yi),(zs||Wt.receiveShadow!==B.receiveShadow)&&(Wt.receiveShadow=B.receiveShadow,Ge.setValue(P,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Mi.envMap.value=Ot,Mi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),zs&&(Ge.setValue(P,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Ld(Mi,Ra),vt&&V.fog===!0&&tt.refreshFogUniforms(Mi,vt),tt.refreshMaterialUniforms(Mi,V,Z,O,_t),vs.upload(P,Xl(Wt),Mi,bt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vs.upload(P,Xl(Wt),Mi,bt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ge.setValue(P,"center",B.center),Ge.setValue(P,"modelViewMatrix",B.modelViewMatrix),Ge.setValue(P,"normalMatrix",B.normalMatrix),Ge.setValue(P,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let _n=V.uniformsGroups;for(let Pa=0,Dd=_n.length;Pa<Dd;Pa++)if(ot.isWebGL2){let Zl=_n[Pa];Tt.update(Zl,yi),Tt.bind(Zl,yi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return yi}function Ld(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Ud(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,N,H){xt.get(T.texture).__webglTexture=N,xt.get(T.depthTexture).__webglTexture=H;let V=xt.get(T);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let H=xt.get(T);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,H=0){w=T,E=N,b=H;let V=!0,B=null,vt=!1,At=!1;if(T){let Ot=xt.get(T);Ot.__useDefaultFramebuffer!==void 0?(j.bindFramebuffer(P.FRAMEBUFFER,null),V=!1):Ot.__webglFramebuffer===void 0?bt.setupRenderTarget(T):Ot.__hasExternalTextures&&bt.rebindTextures(T,xt.get(T.texture).__webglTexture,xt.get(T.depthTexture).__webglTexture);let Zt=T.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);let Ht=xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?B=Ht[N][H]:B=Ht[N],vt=!0):ot.isWebGL2&&T.samples>0&&bt.useMultisampledRTT(T)===!1?B=xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[H]:B=Ht,y.copy(T.viewport),A.copy(T.scissor),X=T.scissorTest}else y.copy(st).multiplyScalar(Z).floor(),A.copy(rt).multiplyScalar(Z).floor(),X=yt;if(j.bindFramebuffer(P.FRAMEBUFFER,B)&&ot.drawBuffers&&V&&j.drawBuffers(T,B),j.viewport(y),j.scissor(A),j.setScissorTest(X),vt){let Ot=xt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ot.__webglTexture,H)}else if(At){let Ot=xt.get(T.texture),Zt=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,H||0,Zt)}I=-1},this.readRenderTargetPixels=function(T,N,H,V,B,vt,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){j.bindFramebuffer(P.FRAMEBUFFER,Nt);try{let Ot=T.texture,Zt=Ot.format,Ht=Ot.type;if(Zt!==fn&&It.convert(Zt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=Ht===er&&(Q.has("EXT_color_buffer_half_float")||ot.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Ht!==li&&It.convert(Ht)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ht===Pn&&(ot.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&H>=0&&H<=T.height-B&&P.readPixels(N,H,V,B,It.convert(Zt),It.convert(Ht),vt)}finally{let Ot=w!==null?xt.get(w).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(T,N,H=0){let V=Math.pow(2,-H),B=Math.floor(N.image.width*V),vt=Math.floor(N.image.height*V);bt.setTexture2D(N,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,T.x,T.y,B,vt),j.unbindTexture()},this.copyTextureToTexture=function(T,N,H,V=0){let B=N.image.width,vt=N.image.height,At=It.convert(H.format),Nt=It.convert(H.type);bt.setTexture2D(H,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment),N.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,V,T.x,T.y,B,vt,At,Nt,N.image.data):N.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,V,T.x,T.y,N.mipmaps[0].width,N.mipmaps[0].height,At,N.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,V,T.x,T.y,At,Nt,N.image),V===0&&H.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(T,N,H,V,B=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let vt=Math.round(T.max.x-T.min.x),At=Math.round(T.max.y-T.min.y),Nt=T.max.z-T.min.z+1,Ot=It.convert(V.format),Zt=It.convert(V.type),Ht;if(V.isData3DTexture)bt.setTexture3D(V,0),Ht=P.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)bt.setTexture2DArray(V,0),Ht=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let Gt=P.getParameter(P.UNPACK_ROW_LENGTH),Te=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ln=P.getParameter(P.UNPACK_SKIP_PIXELS),De=P.getParameter(P.UNPACK_SKIP_ROWS),Nn=P.getParameter(P.UNPACK_SKIP_IMAGES),be=H.isCompressedTexture?H.mipmaps[B]:H.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,T.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,T.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,T.min.z),H.isDataTexture||H.isData3DTexture?P.texSubImage3D(Ht,B,N.x,N.y,N.z,vt,At,Nt,Ot,Zt,be.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,B,N.x,N.y,N.z,vt,At,Nt,Ot,be.data):P.texSubImage3D(Ht,B,N.x,N.y,N.z,vt,At,Nt,Ot,Zt,be),P.pixelStorei(P.UNPACK_ROW_LENGTH,Gt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Te),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ln),P.pixelStorei(P.UNPACK_SKIP_ROWS,De),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nn),B===0&&V.generateMipmaps&&P.generateMipmap(Ht),j.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?bt.setTextureCube(T,0):T.isData3DTexture?bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?bt.setTexture2DArray(T,0):bt.setTexture2D(T,0),j.unbindTexture()},this.resetState=function(){E=0,b=0,w=null,j.reset(),wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ol?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===ta?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Oc=class extends sr{};Oc.prototype.isWebGL1Renderer=!0;var Fo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rr=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_c,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Gu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new C,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ft(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fi=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ls,Ws=new C,hs=new C,us=new C,ds=new it,Xs=new it,Qu=new oe,oo=new C,qs=new C,ao=new C,xu=new it,cc=new it,_u=new it,Ni=class extends Se{constructor(t=new fi){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zo(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new or(n,3,0,!1)),ls.setAttribute("uv",new or(n,2,3,!1))}this.geometry=ls,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),Qu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-us.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;co(oo.set(-.5,-.5,0),us,o,hs,s,r),co(qs.set(.5,-.5,0),us,o,hs,s,r),co(ao.set(.5,.5,0),us,o,hs,s,r),xu.set(0,0),cc.set(1,0),_u.set(1,1);let a=t.ray.intersectTriangle(oo,qs,ao,!1,Ws);if(a===null&&(co(qs.set(-.5,.5,0),us,o,hs,s,r),cc.set(0,1),a=t.ray.intersectTriangle(oo,ao,qs,!1,Ws),a===null))return;let c=t.ray.origin.distanceTo(Ws);c<t.near||c>t.far||e.push({distance:c,point:Ws.clone(),uv:Ii.getInterpolation(Ws,oo,qs,ao,xu,cc,_u,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function co(i,t,e,n,s,r){ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xs.x=r*ds.x-s*ds.y,Xs.y=s*ds.x+r*ds.y):Xs.copy(ds),i.copy(t),i.x+=Xs.x,i.y+=Xs.y,i.applyMatrix4(Qu)}var ar=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=He,h=He,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Ft{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new oe,vu=new oe,lo=[],yu=new Yn,Gx=new oe,Ys=new Jt,Zs=new di,lr=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),yu.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Zs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),vu.multiplyMatrices(n,fs),Ys.matrixWorld=vu,Ys.raycast(t,lo);for(let o=0,a=lo.length;o<a;o++){let c=lo[o];c.instanceId=r,c.object=this,e.push(c)}lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,Nu,Pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var hr=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mu=new oe,Fc=new Co,ho=new di,uo=new C,Oi=class extends Se{constructor(t=new me,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;Mu.copy(s).invert(),Fc.copy(t.ray).applyMatrix4(Mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);uo.fromBufferAttribute(u,m),Su(uo,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)uo.fromBufferAttribute(u,g),Su(uo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Su(i,t,e,n,s,r,o){let a=Fc.distanceSqToPoint(i);if(a<e){let c=new C;Fc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var pn=class extends sn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new it:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new oe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zc=class extends ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ll(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fo=new C,lc=new ll,hc=new ll,uc=new ll,dr=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(fo.subVectors(s[0],s[1]).add(s[0]),l=fo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),lc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),hc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),uc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),hc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),uc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(lc.calc(c),hc.calc(c),uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Wx(i,t){let e=1-i;return e*e*t}function Xx(i,t){return 2*(1-i)*i*t}function qx(i,t){return i*i*t}function Qs(i,t,e,n){return Wx(i,t)+Xx(i,e)+qx(i,n)}function Yx(i,t){let e=1-i;return e*e*e*t}function Zx(i,t){let e=1-i;return 3*e*e*i*t}function Jx(i,t){return 3*(1-i)*i*i*t}function $x(i,t){return i*i*i*t}function js(i,t,e,n,s){return Yx(i,t)+Zx(i,e)+Jx(i,n)+$x(i,s)}var Bo=class extends Mn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends Mn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y),js(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends Mn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends Mn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Mn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Mn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(bu(a,c.x,l.x,h.x,u.x),bu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Wo=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:dr,CubicBezierCurve:Bo,CubicBezierCurve3:Bc,EllipseCurve:ur,LineCurve:ko,LineCurve3:kc,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:Vo,SplineCurve:Go}),Hc=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wo[s.type]().fromJSON(s))}return this}},Xo=class extends Hc{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ko(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ho(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Bo(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ur(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var mn=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function v(){let M=new C,E=new C,b=0,w=(e-t)/n;for(let I=0;I<=r;I++){let U=[],y=I/r,A=y*(e-t)+t;for(let X=0;X<=s;X++){let q=X/s,L=q*c+a,z=Math.sin(L),O=Math.cos(L);E.x=A*z,E.y=-y*n+m,E.z=A*O,u.push(E.x,E.y,E.z),M.set(z,w,O).normalize(),d.push(M.x,M.y,M.z),f.push(q,1-y),U.push(g++)}_.push(U)}for(let I=0;I<s;I++)for(let U=0;U<r;U++){let y=_[U][I],A=_[U+1][I],X=_[U+1][I+1],q=_[U][I+1];h.push(y,A,q),h.push(A,X,q),b+=6}l.addGroup(p,b,0),p+=b}function x(M){let E=g,b=new it,w=new C,I=0,U=M===!0?t:e,y=M===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let A=g;for(let X=0;X<=s;X++){let L=X/s*c+a,z=Math.cos(L),O=Math.sin(L);w.x=U*O,w.y=m*y,w.z=U*z,u.push(w.x,w.y,w.z),d.push(0,y,0),b.x=z*.5+.5,b.y=O*.5*y+.5,f.push(b.x,b.y),g++}for(let X=0;X<s;X++){let q=E+X,L=A+X;M===!0?h.push(L,L+1,q):h.push(L+1,L,q),I+=3}l.addGroup(p,I,M===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vc=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new C,M=new C,E=new C;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],M),f(e[b+2],E),c(x,M,E,v)}function c(v,x,M,E){let b=E+1,w=[];for(let I=0;I<=b;I++){w[I]=[];let U=v.clone().lerp(M,I/b),y=x.clone().lerp(M,I/b),A=b-I;for(let X=0;X<=A;X++)X===0&&I===b?w[I][X]=U:w[I][X]=U.clone().lerp(y,X/A)}for(let I=0;I<b;I++)for(let U=0;U<2*(b-I)-1;U++){let y=Math.floor(U/2);U%2===0?(d(w[I][y+1]),d(w[I+1][y]),d(w[I][y])):(d(w[I][y+1]),d(w[I+1][y+1]),d(w[I+1][y]))}}function l(v){let x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let v=new C;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let M=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(M,1-E)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],M=o[v+2],E=o[v+4],b=Math.max(x,M,E),w=Math.min(x,M,E);b>.9&&w<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){let v=new C,x=new C,M=new C,E=new C,b=new it,w=new it,I=new it;for(let U=0,y=0;U<r.length;U+=9,y+=6){v.set(r[U+0],r[U+1],r[U+2]),x.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),b.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),E.copy(v).add(x).add(M).divideScalar(3);let A=m(E);_(b,y+0,v,A),_(w,y+2,x,A),_(I,y+4,M,A)}}function _(v,x,M,E){E<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fr=class extends Xo{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}},Kx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ju(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=n_(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return pr(r,o,e,a,c,f,0),o}};function ju(i,t,e,n,s){let r,o;if(s===f_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Eu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Eu(r,i[r],i[r+1],o);return o&&ia(o,o.next)&&(gr(o),o=o.next),o}function Fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ia(e,e.next)||Ee(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&a_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?jx(i,n,s,r):Qx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),gr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=t_(Fi(i),t,e),pr(i,t,e,n,s,r,2)):o===2&&e_(i,t,e,n,s,r):pr(Fi(i),t,e,n,s,r,1);break}}}function Qx(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&gs(s,a,r,c,o,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Gc(f,g,t,e,n),v=Gc(_,m,t,e,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=p&&M&&M.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&gs(a,h,c,u,l,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&gs(a,h,c,u,l,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&gs(a,h,c,u,l,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&gs(a,h,c,u,l,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function t_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ia(s,r)&&td(s,n,n.next,r)&&mr(s,r)&&mr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),gr(n),gr(n.next),n=i=r),n=n.next}while(n!==i);return Fi(n)}function e_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h_(o,a)){let c=ed(o,a);o=Fi(o,o.next),c=Fi(c,c.next),pr(o,t,e,n,s,r,0),pr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function n_(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ju(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(l_(l));for(s.sort(i_),r=0;r<s.length;r++)e=s_(s[r],e);return e}function i_(i,t){return i.x-t.x}function s_(i,t){let e=r_(i,t);if(!e)return t;let n=ed(e,i);return Fi(n,n.next),Fi(e,e.next)}function r_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&gs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),mr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&o_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function o_(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function a_(i,t,e,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,c_(s)}function c_(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function l_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function h_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!u_(i,t)&&(mr(i,t)&&mr(t,i)&&d_(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||ia(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ia(i,t){return i.x===t.x&&i.y===t.y}function td(i,t,e,n){let s=mo(Ee(i,t,e)),r=mo(Ee(i,t,n)),o=mo(Ee(e,n,i)),a=mo(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&po(i,e,t)||r===0&&po(i,n,t)||o===0&&po(e,i,n)||a===0&&po(e,t,n))}function po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mo(i){return i>0?1:i<0?-1:0}function u_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function d_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ed(i,t){let e=new Wc(i.i,i.x,i.y),n=new Wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(i,t,e,n){let s=new Wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function f_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wu(t),Tu(n,t);let o=t.length;e.forEach(wu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Tu(n,e[c]);let a=Kx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Yo=class i extends me{constructor(t=new fr([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:p_,x,M=!1,E,b,w,I;p&&(x=p.getSpacedPoints(h),M=!0,d=!1,E=p.computeFrenetFrames(h,!1),b=new C,w=new C,I=new C),d||(m=0,f=0,g=0,_=0);let U=a.extractPoints(l),y=U.shape,A=U.holes;if(!tr.isClockWise(y)){y=y.reverse();for(let P=0,lt=A.length;P<lt;P++){let Q=A[P];tr.isClockWise(Q)&&(A[P]=Q.reverse())}}let q=tr.triangulateShape(y,A),L=y;for(let P=0,lt=A.length;P<lt;P++){let Q=A[P];y=y.concat(Q)}function z(P,lt,Q){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(lt,Q)}let O=y.length,Z=q.length;function Y(P,lt,Q){let ot,j,Mt,xt=P.x-lt.x,bt=P.y-lt.y,Kt=Q.x-P.x,R=Q.y-P.y,S=xt*xt+bt*bt,W=xt*R-bt*Kt;if(Math.abs(W)>Number.EPSILON){let $=Math.sqrt(S),nt=Math.sqrt(Kt*Kt+R*R),tt=lt.x-bt/$,Bt=lt.y+xt/$,Dt=Q.x-R/nt,ut=Q.y+Kt/nt,ft=((Dt-tt)*R-(ut-Bt)*Kt)/(xt*R-bt*Kt);ot=tt+xt*ft-P.x,j=Bt+bt*ft-P.y;let kt=ot*ot+j*j;if(kt<=2)return new it(ot,j);Mt=Math.sqrt(kt/2)}else{let $=!1;xt>Number.EPSILON?Kt>Number.EPSILON&&($=!0):xt<-Number.EPSILON?Kt<-Number.EPSILON&&($=!0):Math.sign(bt)===Math.sign(R)&&($=!0),$?(ot=-bt,j=xt,Mt=Math.sqrt(S)):(ot=xt,j=bt,Mt=Math.sqrt(S/2))}return new it(ot/Mt,j/Mt)}let J=[];for(let P=0,lt=L.length,Q=lt-1,ot=P+1;P<lt;P++,Q++,ot++)Q===lt&&(Q=0),ot===lt&&(ot=0),J[P]=Y(L[P],L[Q],L[ot]);let st=[],rt,yt=J.concat();for(let P=0,lt=A.length;P<lt;P++){let Q=A[P];rt=[];for(let ot=0,j=Q.length,Mt=j-1,xt=ot+1;ot<j;ot++,Mt++,xt++)Mt===j&&(Mt=0),xt===j&&(xt=0),rt[ot]=Y(Q[ot],Q[Mt],Q[xt]);st.push(rt),yt=yt.concat(rt)}for(let P=0;P<m;P++){let lt=P/m,Q=f*Math.cos(lt*Math.PI/2),ot=g*Math.sin(lt*Math.PI/2)+_;for(let j=0,Mt=L.length;j<Mt;j++){let xt=z(L[j],J[j],ot);Rt(xt.x,xt.y,-Q)}for(let j=0,Mt=A.length;j<Mt;j++){let xt=A[j];rt=st[j];for(let bt=0,Kt=xt.length;bt<Kt;bt++){let R=z(xt[bt],rt[bt],ot);Rt(R.x,R.y,-Q)}}}let zt=g+_;for(let P=0;P<O;P++){let lt=d?z(y[P],yt[P],zt):y[P];M?(w.copy(E.normals[0]).multiplyScalar(lt.x),b.copy(E.binormals[0]).multiplyScalar(lt.y),I.copy(x[0]).add(w).add(b),Rt(I.x,I.y,I.z)):Rt(lt.x,lt.y,0)}for(let P=1;P<=h;P++)for(let lt=0;lt<O;lt++){let Q=d?z(y[lt],yt[lt],zt):y[lt];M?(w.copy(E.normals[P]).multiplyScalar(Q.x),b.copy(E.binormals[P]).multiplyScalar(Q.y),I.copy(x[P]).add(w).add(b),Rt(I.x,I.y,I.z)):Rt(Q.x,Q.y,u/h*P)}for(let P=m-1;P>=0;P--){let lt=P/m,Q=f*Math.cos(lt*Math.PI/2),ot=g*Math.sin(lt*Math.PI/2)+_;for(let j=0,Mt=L.length;j<Mt;j++){let xt=z(L[j],J[j],ot);Rt(xt.x,xt.y,u+Q)}for(let j=0,Mt=A.length;j<Mt;j++){let xt=A[j];rt=st[j];for(let bt=0,Kt=xt.length;bt<Kt;bt++){let R=z(xt[bt],rt[bt],ot);M?Rt(R.x,R.y+x[h-1].y,x[h-1].x+Q):Rt(R.x,R.y,u+Q)}}}G(),et();function G(){let P=s.length/3;if(d){let lt=0,Q=O*lt;for(let ot=0;ot<Z;ot++){let j=q[ot];Et(j[2]+Q,j[1]+Q,j[0]+Q)}lt=h+m*2,Q=O*lt;for(let ot=0;ot<Z;ot++){let j=q[ot];Et(j[0]+Q,j[1]+Q,j[2]+Q)}}else{for(let lt=0;lt<Z;lt++){let Q=q[lt];Et(Q[2],Q[1],Q[0])}for(let lt=0;lt<Z;lt++){let Q=q[lt];Et(Q[0]+O*h,Q[1]+O*h,Q[2]+O*h)}}n.addGroup(P,s.length/3-P,0)}function et(){let P=s.length/3,lt=0;_t(L,lt),lt+=L.length;for(let Q=0,ot=A.length;Q<ot;Q++){let j=A[Q];_t(j,lt),lt+=j.length}n.addGroup(P,s.length/3-P,1)}function _t(P,lt){let Q=P.length;for(;--Q>=0;){let ot=Q,j=Q-1;j<0&&(j=P.length-1);for(let Mt=0,xt=h+m*2;Mt<xt;Mt++){let bt=O*Mt,Kt=O*(Mt+1),R=lt+ot+bt,S=lt+j+bt,W=lt+j+Kt,$=lt+ot+Kt;St(R,S,W,$)}}}function Rt(P,lt,Q){c.push(P),c.push(lt),c.push(Q)}function Et(P,lt,Q){Yt(P),Yt(lt),Yt(Q);let ot=s.length/3,j=v.generateTopUV(n,s,ot-3,ot-2,ot-1);Ct(j[0]),Ct(j[1]),Ct(j[2])}function St(P,lt,Q,ot){Yt(P),Yt(lt),Yt(ot),Yt(lt),Yt(Q),Yt(ot);let j=s.length/3,Mt=v.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);Ct(Mt[0]),Ct(Mt[1]),Ct(Mt[3]),Ct(Mt[1]),Ct(Mt[2]),Ct(Mt[3])}function Yt(P){s.push(c[P*3+0]),s.push(c[P*3+1]),s.push(c[P*3+2])}function Ct(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return m_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wo[s.type]().fromJSON(s)),new i(n,t.options)}},p_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,c),new it(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new it(o,1-c),new it(l,1-u),new it(d,1-g),new it(_,1-p)]:[new it(a,1-c),new it(h,1-u),new it(f,1-g),new it(m,1-p)]}};function m_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ts=class i extends Vc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Zo=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new C,g=new it;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let v=p+m,x=v,M=v+n+1,E=v+n+2,b=v+1;a.push(x,M,b),a.push(M,E,b)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var zi=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],x=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let b=E/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(b+M,1-x),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let x=h[p][v+1],M=h[p][v],E=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&f.push(x,M,b),(p!==n-1||c<Math.PI)&&f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jo=class i extends me{constructor(t=new Vo(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new it,h=new C,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),p()}function m(x){h=t.getPointAt(x/e,h);let M=o.normals[x],E=o.binormals[x];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,I=Math.sin(w),U=-Math.cos(w);c.x=U*M.x+I*E.x,c.y=U*M.y+I*E.y,c.z=U*M.z+I*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let E=(s+1)*(x-1)+(M-1),b=(s+1)*x+(M-1),w=(s+1)*x+M,I=(s+1)*(x-1)+M;g.push(E,b,I),g.push(b,w,I)}}function v(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)l.x=x/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ae=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ku,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function go(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function g_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,a=2*e-n;break;case Rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ah:o=t,c=2*n-e;break;case Rh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[l+E]+x*o[c+E]+M*o[u+E];return r}},qc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Yc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=go(e,this.TimeBufferType),this.values=go(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:go(t.times,Array),values:go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&g_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=vo;var Bi=class extends An{};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=_o;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends An{};Zc.prototype.ValueTypeName="color";var Jc=class extends An{};Jc.prototype.ValueTypeName="number";var $c=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},xr=class extends An{InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.DefaultInterpolation=vo;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends An{};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=_o;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends An{};Kc.prototype.ValueTypeName="vector";var Qc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},x_=new Qc,jc=class{constructor(t){this.manager=t!==void 0?t:x_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ko=class extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dc=new oe,Au=new C,Ru=new C,tl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Au.setFromMatrixPosition(t.matrixWorld),e.position.copy(Au),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var el=class extends tl{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qo=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new el}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hl="\\[\\]\\.:\\/",__=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",v_="[^"+hl.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",ul),M_=/(WCOD+)?/.source.replace("WCOD",v_),S_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),E_=new RegExp("^"+y_+M_+S_+b_+"$"),w_=["material","materials","bones","map"],nl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(__,"")}static parseTrackName(t){let e=E_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=nl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function T_(i){return function(){i|=0,i=i+1831565813|0;var t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var A_=.5*(Math.sqrt(3)-1),_r=(3-Math.sqrt(3))/6,dl=new Float32Array([1,-1,1,-1,1,-1,0,0,.7071,-.7071,.7071,-.7071]),fl=new Float32Array([1,1,-1,-1,0,0,1,-1,.7071,.7071,-.7071,-.7071]);function je(i){let t=T_(i),e=new Uint8Array(256);for(let r=0;r<256;r++)e[r]=r;for(let r=255;r>0;r--){let o=t()*(r+1)|0,a=e[r];e[r]=e[o],e[o]=a}let n=new Uint8Array(512),s=new Uint8Array(512);for(let r=0;r<512;r++)n[r]=e[r&255],s[r]=n[r]%12;return function(r,o){let a=0,c=0,l=0,h=(r+o)*A_,u=Math.floor(r+h),d=Math.floor(o+h),f=(u+d)*_r,g=r-(u-f),_=o-(d-f),m,p;g>_?(m=1,p=0):(m=0,p=1);let v=g-m+_r,x=_-p+_r,M=g-1+2*_r,E=_-1+2*_r,b=u&255,w=d&255,I=.5-g*g-_*_;if(I>0){let A=s[b+n[w]];I*=I,a=I*I*(dl[A]*g+fl[A]*_)}let U=.5-v*v-x*x;if(U>0){let A=s[b+m+n[w+p]];U*=U,c=U*U*(dl[A]*v+fl[A]*x)}let y=.5-M*M-E*E;if(y>0){let A=s[b+1+n[w+1]];y*=y,l=y*y*(dl[A]*M+fl[A]*E)}return 70*(a+c+l)}}function Ce(i,t,e){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,2147483647)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function ze(i,t,e){let n=(e-i)/(t-i);return n=n<0?0:n>1?1:n,n*n*(3-2*n)}function de(i,t,e){return i<t?t:i>e?e:i}function Be(i,t,e){return i+(t-i)*e}var yl=je(2021),Ps=je(218),yr=je(419),sa=je(72),vr=je(43),le={x:-190,z:270,r:230},Sn={x:-260,z:-470,r:70,h:32},mi={x:-820,z:230,r:140},Ml=40;function Mr(i,t,e,n,s,r){let o=1,a=1,c=0,l=0;for(let h=0;h<n;h++)c+=o*i(t*a,e*a),l+=o,o*=r,a*=s;return c/l}function Is(i,t){return i+390+Mr(Ps,t/330,i/330,3,2,.5)*95+yr(t/90,3.1)*18}function Cs(i,t){return t<=0?1:ze(1.5,4,i/t)}function nd(i,t){let e=i/t;return e<1?(e*e-1)*.2*t+.045*t*Math.pow(e,6):.045*t*Math.exp(-(e-1)*3.2)}function R_(i,t,e){let s=Math.floor(i/96),r=Math.floor(t/96),o=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=s+a,h=r+c;if(Ce(l,h,7)>.38)continue;let d=3+Math.pow(Ce(l,h,8),3)*34,f=Cs(d*1.5,e);if(f<=0)continue;let g=(l+Ce(l,h,9))*96,_=(h+Ce(l,h,10))*96,m=i-g,p=t-_,v=Math.sqrt(m*m+p*p);if(v>d*2.6)continue;let x=Ce(l,h,11);o+=nd(v,d)*(.35+.65*(1-x))*f}return o}function ie(i,t,e){e=e||0;let n=Mr(yl,i/1300,t/1300,3,2,.5)*16+Mr(sa,i/260,t/260,2,2,.5)*2.2,s=Is(i,t),r=Math.exp(-Math.pow((t-Ml)/70,2)),o=55+40*(.5+.5*Ps(t/140,9.3))+r*170,a=ze(o*.45,-o*.55,s),c=a*38,l=3.2,h=c/l,u=h-Math.floor(h),d=(Math.floor(h)+ze(.35,.65,u))*l,f=4*a*(1-a);if(c=Be(c,d,de(f*1.6,0,.8)*(1-r*.8)),n+=c,a>.01){let x=1-Math.abs(vr(i/210,t/210));n+=a*Math.pow(x,6)*4.5;let M=Math.abs(t+330+yr(i/260,1.7)*60+(i+700)*.12);n-=a*ze(1,0,M/28)*3.2}{let x=i-Sn.x,M=t-Sn.z,E=Math.sqrt(x*x+M*M)+yr(x/40,M/40)*14,b=ze(Sn.r*1.25,Sn.r*.55,E),w=b*Sn.h,I=w/2.6,U=I-Math.floor(I);n+=Be(w,(Math.floor(I)+ze(.3,.7,U))*2.6,.7*4*b*(1-b))}{let x=i-mi.x,M=t-mi.z,E=Math.sqrt(x*x+M*M)*(1+Ps(x/60,M/60)*.06);E<mi.r*3&&(n+=nd(E,mi.r)*.55)}let g=i-le.x,_=t-le.z,m=Math.sqrt(g*g+_*_)+sa(i/120,t/120)*60,p=ze(le.r,le.r*.45,m)*(1-a);if(p>.001){let x=(i*.62+t*.78)/9+Ps(i/50,t/50)*1.6,M=x-Math.floor(x),E=M<.7?ze(0,.7,M):1-ze(.7,1,M);n+=p*(E*1.6+Mr(yl,i/70,t/70,2,2,.5)*1.5);let b=Cs(4.5,e);if(b>0){let w=(i*.9-t*.44)/4.5+vr(i/20,t/20)*.9;n+=p*(1-Math.abs(Math.sin(w*Math.PI)))*.12*b}}n+=R_(i,t,e),n+=(Math.abs(yr(i/34,t/34))*.6*(1-a)-.3)*Cs(34,e);let v=Cs(11,e);return v>0&&(n+=vr(i/11,t/11)*.3*v),v=Cs(5.2,e),v>0&&(n+=vr(i/5.2+7,t/5.2)*.15*v),v=Cs(3.1,e),v>0&&(n+=sa(i/3.1,t/3.1)*.1*v),n}function Sl(i,t){let e=Is(i,t),n=Math.exp(-Math.pow(e/60,2)),s=.35+.35*sa(i/160+4,t/160),r=i-le.x,o=t-le.z,a=ze(le.r,le.r*.5,Math.sqrt(r*r+o*o));return de(s+n*.6-a*.35,0,1)}function id(i,t){let e=Is(i,t),n=i-le.x,s=t-le.z;if(Math.sqrt(n*n+s*s)<le.r*.8&&e>0)return"S\xE9\xEDtah \u6C99\u4E18\u5340";let r=i-Sn.x,o=t-Sn.z;return Math.sqrt(r*r+o*o)<Sn.r*1.4?"Kodiak \u5B64\u4E18":e<-60?"\u897F\u4E09\u89D2\u6D32\u9802\u90E8":e<60?"\u4E09\u89D2\u6D32\u524D\u7DE3":"M\xE1az \u9695\u77F3\u5751\u5E95"}var pl=[.69,.45,.29],ml=[.78,.55,.37],gl=[.4,.29,.23],xl=[.33,.24,.2],_l=[.76,.58,.42],vl=[.62,.45,.33];function Sr(i,t,e,n,s){let r=Is(i,t),o=ze(40,-80,r),a=vr(i/23,t/23)*.5+.5,c=Ps(i/4.7,t/4.7)*.5+.5,l=Be(pl[0],ml[0],a),h=Be(pl[1],ml[1],a),u=Be(pl[2],ml[2],a);if(o>.01){let p=.5+.5*Math.sin(e*1.9+yr(i/80,t/80)*2),v=Be(vl[0],_l[0],p),x=Be(vl[1],_l[1],p),M=Be(vl[2],_l[2],p);l=Be(l,v,o*.75),h=Be(h,x,o*.75),u=Be(u,M,o*.75)}let d=i-le.x,f=t-le.z,g=ze(le.r,le.r*.4,Math.sqrt(d*d+f*f))*(1-o);if(g>0){let p=g*(.55+.25*c);l=Be(l,xl[0],p),h=Be(h,xl[1],p),u=Be(u,xl[2],p)}let _=de(ze(.18,.55,n)+(Sl(i,t)-.5)*.5*c,0,1);l=Be(l,gl[0],_*.8),h=Be(h,gl[1],_*.8),u=Be(u,gl[2],_*.8);let m=.92+.16*c;return s[0]=l*m,s[1]=h*m,s[2]=u*m,s}function bl(i,t){let e=Math.atan2(t,i),n=9e3,s=1500,r=i-n,o=t-s,a=Math.sqrt(r*r+o*o),c=22500,l=ze(c-9e3,c-1500,a)*(1-ze(c+1500,c+9e3,a)),h=Mr(yl,i/5e3,t/5e3,5,2.1,.5)*.5+.5;return l*(380+520*h)+Math.abs(Ps(e*3,a/3e3))*60*l}var Pe=32,Ls=8192,C_=32;function Us(i){return i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)}function P_(i){let e=je(5),n=je(6),s=new Float32Array(512*512),r=(l,h,u,d)=>{let f=h/512,g=u/512,_=l(f*d,g*d),m=l((f-1)*d,g*d),p=l(f*d,(g-1)*d),v=l((f-1)*d,(g-1)*d);return(_*(1-f)+m*f)*(1-g)+(p*(1-f)+v*f)*g};for(let l=0;l<512;l++)for(let h=0;h<512;h++){let u=0,d=1,f=8;for(let _=0;_<5;_++)u+=d*r(_&1?e:n,h,l,f),d*=.55,f*=2;let g=Math.max(0,r(e,(h+77)%512,(l+31)%512,96));u+=g*g*1.4,s[l*512+h]=u}let o=new Uint8Array(512*512*4),a=new Uint8Array(512*512*4);for(let l=0;l<512;l++)for(let h=0;h<512;h++){let u=l*512+h,d=Math.max(0,Math.min(255,214+s[u]*46));o[u*4]=d,o[u*4+1]=d*.985,o[u*4+2]=d*.97,o[u*4+3]=255;let f=s[l*512+(h+1)%512]-s[l*512+(h-1+512)%512],g=s[(l+1)%512*512+h]-s[(l-1+512)%512*512+h],_=-f*2.2,m=-g*2.2,p=1,v=Math.sqrt(_*_+m*m+p*p);_/=v,m/=v,p/=v,a[u*4]=(_*.5+.5)*255,a[u*4+1]=(m*.5+.5)*255,a[u*4+2]=(p*.5+.5)*255,a[u*4+3]=255}let c=(l,h)=>{let u=new ar(l,512,512,fn);return u.wrapS=u.wrapT=Xn,u.magFilter=qe,u.minFilter=Gn,u.generateMipmaps=!0,u.anisotropy=i,h&&(u.colorSpace=Me),u.needsUpdate=!0,u};return{albedo:c(o,!0),normal:c(a,!1)}}var ra=class{constructor(t,e){this.scene=t;let n=e.capabilities.getMaxAnisotropy(),s=P_(Math.min(8,n));s.albedo.repeat.set(1,1),s.normal.repeat.set(5,5),this.material=new ae({vertexColors:!0,map:s.albedo,normalMap:s.normal,normalScale:new it(.9,.9),roughness:.96,metalness:0}),this.group=new re,t.add(this.group),this.cache=new Map,this.frame=0,this.queue=[],this.focus=new C,this.camY=0,this.buildRim()}key(t,e,n){return t+"_"+e+"_"+n}buildChunk(t,e,n){let s=t/Pe,r=Pe+3,o=new Float32Array(r*r);for(let E=0;E<r;E++)for(let b=0;b<r;b++)o[E*r+b]=ie(e+(b-1)*s,n+(E-1)*s,s);let a=(Pe+1)*(Pe+1),c=4*Pe,l=new Float32Array((a+c+4)*3),h=new Float32Array((a+c+4)*3),u=new Float32Array((a+c+4)*3),d=new Float32Array((a+c+4)*2),f=[0,0,0],g=0;for(let E=0;E<=Pe;E++)for(let b=0;b<=Pe;b++){let w=(E+1)*r+(b+1),I=e+b*s,U=n+E*s,y=o[w],A=(o[w+1]-o[w-1])/(2*s),X=(o[w+r]-o[w-r])/(2*s),q=-A,L=1,z=-X,O=Math.sqrt(q*q+1+z*z);q/=O,L/=O,z/=O,l[g*3]=I-this.ox,l[g*3+1]=y,l[g*3+2]=U-this.oz,h[g*3]=q,h[g*3+1]=L,h[g*3+2]=z,Sr(I,U,y,1-L,f),u[g*3]=Us(f[0]),u[g*3+1]=Us(f[1]),u[g*3+2]=Us(f[2]),d[g*2]=I/16,d[g*2+1]=U/16,g++}let _=[];for(let E=0;E<Pe;E++)for(let b=0;b<Pe;b++){let w=E*(Pe+1)+b,I=w+1,U=w+Pe+1,y=U+1;_.push(w,U,I,I,U,y)}let m=Math.max(.6,s*1.5),p=[];for(let E=0;E<Pe;E++)p.push(E);for(let E=0;E<Pe;E++)p.push(E*(Pe+1)+Pe);for(let E=Pe;E>0;E--)p.push(Pe*(Pe+1)+E);for(let E=Pe;E>0;E--)p.push(E*(Pe+1));let v=g;for(let E=0;E<p.length;E++){let b=p[E];l[g*3]=l[b*3],l[g*3+1]=l[b*3+1]-m,l[g*3+2]=l[b*3+2],h[g*3]=h[b*3],h[g*3+1]=h[b*3+1],h[g*3+2]=h[b*3+2],u[g*3]=u[b*3]*.8,u[g*3+1]=u[b*3+1]*.8,u[g*3+2]=u[b*3+2]*.8,d[g*2]=d[b*2],d[g*2+1]=d[b*2+1],g++}for(let E=0;E<p.length;E++){let b=p[E],w=p[(E+1)%p.length],I=v+E,U=v+(E+1)%p.length;_.push(b,w,I,w,U,I,b,I,w,w,I,U)}let x=new me;x.setAttribute("position",new Ft(l.subarray(0,g*3),3)),x.setAttribute("normal",new Ft(h.subarray(0,g*3),3)),x.setAttribute("color",new Ft(u.subarray(0,g*3),3)),x.setAttribute("uv",new Ft(d.subarray(0,g*2),2)),x.setIndex(_),x.computeBoundingSphere();let M=new Jt(x,this.material);return M.receiveShadow=!0,M.castShadow=!0,M.matrixAutoUpdate=!1,M.position.set(this.ox,0,this.oz),M.updateMatrix(),M.frustumCulled=!0,M}ensure(t,e,n){let s=this.key(t,e,n),r=this.cache.get(s);return r||(r={mesh:null,level:t,ix:e,iz:n,used:0,queued:!1},this.cache.set(s,r)),r.used=this.frame,r}shouldSplit(t,e,n){if(t<=C_)return!1;let s=e-this.focus.x,r=n-this.focus.z,o=Math.max(0,this.camY-30);return Math.sqrt(s*s+r*r+o*o)-t*.7071<t*1.25}select(t,e,n,s){let r=Ls/Math.pow(2,t),o=-Ls/2+e*r,a=-Ls/2+n*r,c=this.ensure(t,e,n);if(!c.mesh)return this.request(c,r),!1;if(this.shouldSplit(r,o+r/2,a+r/2)){let l=[[0,0],[1,0],[0,1],[1,1]],h=!0;for(let[u,d]of l){let f=this.ensure(t+1,e*2+u,n*2+d);f.mesh||(this.request(f,r/2),h=!1)}if(h){for(let[u,d]of l)this.select(t+1,e*2+u,n*2+d,s);return!0}}return s.push(c),!0}request(t,e){t.queued||(t.queued=!0,t.size=e,this.queue.push(t))}update(t,e,n){this.frame++,this.focus.copy(t),this.camY=e;let s=[];this.queue.length=0;for(let a of this.cache.values())a.queued=!1;this.select(0,0,0,s),this.queue.sort((a,c)=>a.size-c.size);let r=performance.now(),o=0;for(let a of this.queue){if(o>0&&performance.now()-r>n)break;let c=a.size,l=-Ls/2+a.ix*c,h=-Ls/2+a.iz*c;a.mesh=this.buildChunk(c,l,h),o++}for(;this.group.children.length;)this.group.remove(this.group.children[0]);for(let a of s)this.group.add(a.mesh);if(this.cache.size>700){let a=[...this.cache.values()].filter(c=>c.mesh&&c.used<this.frame-60).sort((c,l)=>c.used-l.used);for(let c=0;c<a.length&&this.cache.size>500;c++)a[c].mesh.geometry.dispose(),this.cache.delete(this.key(a[c].level,a[c].ix,a[c].iz))}return this.queue.length-o}buildRim(){this.ox=0,this.oz=0;let t=96,e=192,n=4e3,s=42e3,r=[],o=[],a=[],c=[0,0,0];for(let u=0;u<=t;u++){let d=u/t,f=n+(s-n)*Math.pow(d,2.2);for(let g=0;g<=e;g++){let _=g/e*Math.PI*2,m=Math.cos(_)*f,p=Math.sin(_)*f,v=Math.max(Math.abs(m),Math.abs(p))<Ls/2,x=bl(m,p)+ie(m,p,200)*.6;v&&(x-=6),r.push(m,x,p),Sr(m,p,x,.05+Math.min(.5,bl(m,p)/1500),c),o.push(Us(c[0])*.95,Us(c[1])*.95,Us(c[2])*.95)}}for(let u=0;u<t;u++)for(let d=0;d<e;d++){let f=u*(e+1)+d,g=f+1,_=f+e+1,m=_+1;a.push(f,g,_,g,m,_)}let l=new me;l.setAttribute("position",new ee(r,3)),l.setAttribute("color",new ee(o,3)),l.setIndex(a),l.computeVertexNormals();let h=new Jt(l,new ae({vertexColors:!0,roughness:1,metalness:0}));h.receiveShadow=!1,this.scene.add(h),this.rim=h}};function rd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new me,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=sd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=sd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function sd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ft(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function oa(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,x=a.length;v<x;v++){let M=a[v],E=i.attributes[M];c[M]=new Ft(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let b=i.morphAttributes[M];b&&(l[M]=new Ft(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized))}let f=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=f*_;for(let v=0;v<r;v++){let x=n?n.getX(v):v,M="";for(let E=0,b=a.length;E<b;E++){let w=a[E],I=i.getAttribute(w),U=I.itemSize;for(let y=0;y<U;y++)M+=`${~~(I[u[y]](x)*_+m)},`}if(M in e)h.push(e[M]);else{for(let E=0,b=a.length;E<b;E++){let w=a[E],I=i.getAttribute(w),U=i.morphAttributes[w],y=I.itemSize,A=c[w],X=l[w];for(let q=0;q<y;q++){let L=u[q],z=d[q];if(A[z](o,I[L](x)),U)for(let O=0,Z=U.length;O<Z;O++)X[O][z](o,U[O][L](x))}}e[M]=o,h.push(o),o++}}let p=i.clone();for(let v in i.attributes){let x=c[v];if(p.setAttribute(v,new Ft(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),v in l)for(let M=0;M<l[v].length;M++){let E=l[v][M];p.morphAttributes[v][M]=new Ft(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(h),p}var on=16;function El(i){return Math.pow(i,2.2)}function br(i,t,e,n,s){let r=je(i),o=je(i+9),a=new Ts(1,t);a.deleteAttribute("uv"),a.deleteAttribute("normal"),a=oa(a);let c=a.attributes.position,l=new C;for(let g=0;g<c.count;g++){l.fromBufferAttribute(c,g);let _=1+r(l.x*1.1+l.z*.3,l.y*1.1-l.z)*s+o(l.x*3.1,l.z*3.1+l.y)*s*.35;l.multiplyScalar(_),l.y*=n,l.y<-.15*n&&(l.y=-.15*n-(l.y+.15*n)*.25),c.setXYZ(g,l.x,l.y,l.z)}e&&(a=a.toNonIndexed()),a.computeVertexNormals();let h=a.attributes.normal,u=a.attributes.position,d=new Float32Array(u.count*3),f=je(i+3);for(let g=0;g<u.count;g++){let _=h.getY(g),m=u.getX(g),p=u.getY(g),v=u.getZ(g),x=Math.max(0,Math.min(1,(_-.25)*1.6+f(m*4,v*4+p)*.25)),M=.32+f(m*7,p*7)*.05,E=M*(1-x)+.66*x,b=M*.78*(1-x)+.44*x,w=M*.65*(1-x)+.29*x;d[g*3]=El(E),d[g*3+1]=El(b),d[g*3+2]=El(w)}return a.setAttribute("color",new Ft(d,3)),a.computeBoundingSphere(),a}var aa=class{constructor(t,e){this.scene=t;let n=new ae({vertexColors:!0,roughness:.88,metalness:0});this.types=[br(11,1,!0,.62,.32),br(23,2,!1,.7,.22),br(37,1,!0,.34,.25),br(51,2,!0,.8,.38)],this.cap=e?900:1800,this.meshes=this.types.map(r=>{let o=new lr(r,n,this.cap);return o.castShadow=!0,o.receiveShadow=!0,o.count=0,o.frustumCulled=!1,t.add(o),o});let s=br(77,1,!0,.6,.3);this.pebbles=new lr(s,n,e?1500:3e3),this.pebbles.receiveShadow=!0,this.pebbles.count=0,this.pebbles.frustumCulled=!1,t.add(this.pebbles),this.cells=new Map,this.last=new it(1e9,1e9),this.range=e?110:150}cell(t,e){let n=t+","+e,s=this.cells.get(n);if(s)return s;s={rocks:[],pebbles:[]};let r=t*on,o=e*on,a=Sl(r+8,o+8),c=r-le.x,l=o-le.z,h=Math.sqrt(c*c+l*l)<le.r*.6,u=Math.floor(a*a*16*(.4+Ce(t,e,1))*(h?.35:1));for(let f=0;f<u;f++){let g=r+Ce(t,e,100+f)*on,_=o+Ce(t,e,200+f)*on,m=Ce(t,e,300+f),p=.06+Math.pow(Ce(t,e,400+f),2.2)*.32;m>.965&&(p=.45+Ce(t,e,500+f)*(a>.6?1.1:.6));let v=Math.floor(Ce(t,e,600+f)*4)%4,x=this.types[v]?[.62,.7,.34,.8][v]:.6;s.rocks.push({x:g,z:_,y:ie(g,_,1)-p*.12,r:p,sy:x,type:v,rot:Ce(t,e,700+f)*6.283,tilt:(Ce(t,e,800+f)-.5)*.5})}let d=Math.floor((10+a*40)*(h?.3:1));for(let f=0;f<d;f++){let g=r+Ce(t,e,1e3+f)*on,_=o+Ce(t,e,2e3+f)*on,m=.015+Math.pow(Ce(t,e,3e3+f),2)*.05;s.pebbles.push({x:g,z:_,y:ie(g,_,1)-m*.2,r:m,rot:Ce(t,e,4e3+f)*6.28})}if(this.cells.set(n,s),this.cells.size>1600){let f=this.cells.keys();for(let g=0;g<300;g++)this.cells.delete(f.next().value)}return s}update(t){if(Math.abs(t.x-this.last.x)<6&&Math.abs(t.z-this.last.y)<6)return;this.last.set(t.x,t.z);let e=this.range,n=e*e,s=1764,r=[0,0,0,0],o=0,a=new oe,c=new rn,l=new yn,h=new C,u=new C,d=Math.floor((t.x-e)/on),f=Math.floor((t.x+e)/on),g=Math.floor((t.z-e)/on),_=Math.floor((t.z+e)/on);for(let m=g;m<=_;m++)for(let p=d;p<=f;p++){let v=this.cell(p,m);for(let x of v.rocks){let M=x.x-t.x,E=x.z-t.z,b=M*M+E*E;if(b>n||x.r<.12&&b>n*.3)continue;let w=this.meshes[x.type];r[x.type]>=this.cap||(l.set(x.tilt,x.rot,x.tilt*.5),c.setFromEuler(l),h.set(x.r,x.r,x.r*(.8+x.rot%.4)),u.set(x.x,x.y,x.z),a.compose(u,c,h),w.setMatrixAt(r[x.type]++,a))}for(let x of v.pebbles){let M=x.x-t.x,E=x.z-t.z;M*M+E*E>s||o>=this.pebbles.instanceMatrix.count||(l.set(0,x.rot,0),c.setFromEuler(l),h.set(x.r,x.r,x.r),u.set(x.x,x.y,x.z),a.compose(u,c,h),this.pebbles.setMatrixAt(o++,a))}}this.meshes.forEach((m,p)=>{m.count=r[p],m.instanceMatrix.needsUpdate=!0}),this.pebbles.count=o,this.pebbles.instanceMatrix.needsUpdate=!0}near(t,e,n,s){s.length=0;let r=Math.floor((t-n-2)/on),o=Math.floor((t+n+2)/on),a=Math.floor((e-n-2)/on),c=Math.floor((e+n+2)/on);for(let l=a;l<=c;l++)for(let h=r;h<=o;h++){let u=this.cell(h,l);for(let d of u.rocks){let f=d.x-t,g=d.z-e;f*f+g*g<(d.r+n)*(d.r+n)&&s.push(d)}}return s}surface(t,e,n){let s=this.near(t,e,0,this._tmp||(this._tmp=[])),r=n;for(let o of s){let a=(o.x-t)/o.r,c=(o.z-e)/o.r,l=a*a+c*c;l<1&&(r=Math.max(r,o.y+Math.sqrt(1-l)*o.r*o.sy*.95))}return r}};var Er=18.44*Math.PI/180;var I_=`
varying vec3 vDir;
void main(){
  vDir = normalize((modelMatrix * vec4(position,0.0)).xyz);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  gl_Position = p.xyww;
}`,L_=`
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
}`;function wl(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");if(i==="star"){let s=e.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.15,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,64,64)}else{e.fillStyle="rgba(0,0,0,0)",e.fillRect(0,0,64,64),e.beginPath(),e.ellipse(32,32,26,20,.4,0,Math.PI*2);let s=e.createRadialGradient(22,26,2,32,32,30);s.addColorStop(0,"#b9aea4"),s.addColorStop(.7,"#6e655e"),s.addColorStop(1,"#2a2522"),e.fillStyle=s,e.fill(),e.fillStyle="rgba(40,35,32,0.6)",e.beginPath(),e.arc(40,36,6,0,Math.PI*2),e.fill()}let n=new pn(t);return n.colorSpace=Me,n}var ca=class{constructor(t,e){this.scene=t,this.uniforms={sunDir:{value:new C(0,1,0)},dust:{value:0}};let n=new Jt(new zi(1e3,48,24),new Ze({vertexShader:I_,fragmentShader:L_,uniforms:this.uniforms,side:Fe,depthWrite:!1}));n.renderOrder=-10,n.frustumCulled=!1,t.add(n),this.dome=n;let s=e?1500:3e3,r=new Float32Array(s*3),o=new Float32Array(s*3),a=1,c=()=>(a=a*16807%2147483647,a/2147483647);for(let d=0;d<s;d++){let f=c()*2-1,g=c()*Math.PI*2,_=Math.sqrt(1-f*f);r[d*3]=Math.cos(g)*_*900,r[d*3+1]=f*900,r[d*3+2]=Math.sin(g)*_*900;let m=Math.pow(c(),3)*1.4+.15,p=c();o[d*3]=m*(.85+p*.15),o[d*3+1]=m*.92,o[d*3+2]=m*(1-p*.15)}let l=new me;l.setAttribute("position",new Ft(r,3)),l.setAttribute("color",new Ft(o,3)),this.starMat=new hr({size:e?2.2:1.8,sizeAttenuation:!1,vertexColors:!0,map:wl("star"),transparent:!0,depthWrite:!1,opacity:0,blending:ys}),this.stars=new Oi(l,this.starMat),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,this.starPivot=new re,this.starPivot.add(this.stars),t.add(this.starPivot),this.phobos=new Ni(new fi({map:wl("moon"),transparent:!0,depthWrite:!1,fog:!1})),this.phobos.scale.set(9,9,1),this.deimos=new Ni(new fi({map:wl("star"),transparent:!0,depthWrite:!1,fog:!1,color:14538444})),this.deimos.scale.set(2.6,2.6,1),this.phobos.renderOrder=this.deimos.renderOrder=-8,t.add(this.phobos,this.deimos),this.sun=new Qo(16773600,3),this.sun.castShadow=!0;let h=e?1024:2048;this.sun.shadow.mapSize.set(h,h);let u=this.sun.shadow.camera;u.left=-36,u.right=36,u.top=36,u.bottom=-36,u.near=1,u.far=400,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.06,t.add(this.sun,this.sun.target),this.hemi=new Ko(13212274,5913128,.9),t.add(this.hemi),t.fog=new Fo(12618338,7e-5),this.sunDir=new C,this.fogCol=new Ut}update(t,e,n,s){let r=(t-.5)*Math.PI*2,o=-.12,a=-Math.cos(o)*Math.sin(r),c=Math.cos(Er)*Math.sin(o)-Math.sin(Er)*Math.cos(o)*Math.cos(r),l=Math.sin(Er)*Math.sin(o)+Math.cos(Er)*Math.cos(o)*Math.cos(r),h=Math.asin(l),u=this.sunDir.set(a,l,-c).normalize();this.uniforms.sunDir.value.copy(u),this.dome.position.copy(n.position),this.starPivot.position.copy(n.position),this.starPivot.rotation.set(Er-Math.PI/2,0,0),this.stars.rotation.y=-t*Math.PI*2*1.0027;let d=Hi.smoothstep(u.y,-.15,.2),f=1-Hi.smoothstep(u.y,.03,.4);this.starMat.opacity=1-Hi.smoothstep(u.y,-.2,.02);let g=Hi.smoothstep(u.y,-.03,.06);this.sun.intensity=g*(.6+2.5*Hi.smoothstep(u.y,0,.5)),this.sun.color.setRGB(1,.93-f*.12,.86-f*.25),this.sun.shadow.normalBias=.05+f*.3,this.sun.position.copy(e).addScaledVector(u,180),this.sun.target.position.copy(e),this.hemi.intensity=.32+d*.7,this.hemi.color.setRGB(.8*d+.16,.58*d+.17,.42*d+.26),this.hemi.groundColor.setRGB(.36*d+.03,.22*d+.03,.15*d+.04),this.fogCol.setRGB(.63*d*(1-f*.45)+.02,.43*d*(1-f*.5)+.025,.29*d*(1-f*.45)+.04),this.scene.fog.color.copy(this.fogCol);let _=1-Hi.smoothstep(u.y,-.25,-.04);s.toneMappingExposure=.95+_*1.4;let m=t*24.66/11.1*Math.PI*2,p=Math.sin(m)*1.05-.15,v=Math.cos(m);this.phobos.position.set(n.position.x-v*700,n.position.y+Math.sin(p)*700,n.position.z-120),this.phobos.visible=p>-.05;let x=-(t*24.66/131)*Math.PI*2+1.3;this.deimos.position.set(n.position.x+Math.cos(x)*700,n.position.y+Math.sin(x)*600,n.position.z+150),this.deimos.visible=Math.sin(x)>0;let M=.25+.75*(1-d);return this.phobos.material.opacity=M,this.deimos.material.opacity=M*.9,{day:d,el:h}}};function Tl(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new pn(n);return r.colorSpace=Me,r.wrapS=r.wrapT=Xn,r}var la=null;function gi(){if(la)return la;let i=Tl(256,256,(n,s,r)=>{n.fillStyle="#e9e5dc",n.fillRect(0,0,s,r);for(let o=0;o<2600;o++){let a=Math.random()*.08;n.fillStyle=`rgba(${150+Math.random()*40},${95+Math.random()*30},${60+Math.random()*20},${a})`;let c=Math.random()*6+1;n.fillRect(Math.random()*s,Math.random()*r,c,c)}}),t=Tl(128,128,(n,s,r)=>{let o=n.createLinearGradient(0,0,s,r);o.addColorStop(0,"#d8ae55"),o.addColorStop(.5,"#a97a2a"),o.addColorStop(1,"#e2bc68"),n.fillStyle=o,n.fillRect(0,0,s,r);for(let a=0;a<60;a++)n.strokeStyle=`rgba(${Math.random()>.5?255:80},${Math.random()>.5?220:60},120,0.25)`,n.beginPath(),n.moveTo(Math.random()*s,Math.random()*r),n.lineTo(Math.random()*s,Math.random()*r),n.stroke()}),e=Tl(128,64,(n,s,r)=>{n.fillStyle="#0d1428",n.fillRect(0,0,s,r),n.strokeStyle="#3c4a6c",n.lineWidth=1;for(let o=0;o<=s;o+=8)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.stroke();for(let o=0;o<=r;o+=8)n.beginPath(),n.moveTo(0,o),n.lineTo(s,o),n.stroke()});return la={white:new ae({color:16777215,map:i,roughness:.55,metalness:.05}),offwhite:new ae({color:14275527,roughness:.6,metalness:.05}),alu:new ae({color:11117723,roughness:.4,metalness:.85}),wheel:new ae({color:12893876,roughness:.45,metalness:.8}),dark:new ae({color:2894376,roughness:.55,metalness:.3}),black:new ae({color:921104,roughness:.4,metalness:.2}),gold:new ae({color:16777215,map:t,roughness:.28,metalness:1}),copper:new ae({color:11561532,roughness:.35,metalness:.9}),glass:new ae({color:725536,roughness:.05,metalness:.6}),carbon:new ae({color:1776413,roughness:.45,metalness:.25}),solar:new ae({map:e,roughness:.25,metalness:.5}),rtg:new ae({color:3815478,roughness:.5,metalness:.6}),blue:new ae({color:3104156,roughness:.5,metalness:.2}),red:new ae({color:10103328,roughness:.5,metalness:.2})},la}function ne(i,t,e,n,s,r,o,a){let c=new Jt(new Jn(i,t,e),n);return c.position.set(s||0,r||0,o||0),c.castShadow=!0,c.receiveShadow=!0,a&&a.add(c),c}function ge(i,t,e,n,s,r){let o=new Jt(new mn(i,t,e,s||16),n);return o.castShadow=!0,o.receiveShadow=!0,r&&r.add(o),o}function Vi(i,t,e,n,s){let r=new C().subVectors(t,i),o=new Jt(new mn(e,e,r.length(),10),n);return o.position.copy(i).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(new C(0,1,0),r.normalize()),o.castShadow=!0,s&&s.add(o),o}var cn=.2625,Gi=1.12,xi=.95,Wi=1.2,wr=0,Tr=-1.12,an={z:-.56,y:.555},tn={z:.3,y:.78},U_=Math.atan2(an.y-cn,an.z-Wi),ha={z:tn.z-Wi,y:tn.y-cn},od=an.y-cn;function D_(){let i=[],t=new mn(cn-.008,cn-.008,.38,40,1,!1);i.push(t);for(let r=0;r<48;r++){let o=new Jn(.014,.38,.016),a=r/48*Math.PI*2;o.rotateY(-a),o.translate(Math.cos(a)*cn,0,Math.sin(a)*cn),i.push(o)}for(let r=0;r<6;r++){let o=r/6*Math.PI*2,a=[];for(let c=0;c<=8;c++){let l=c/8,h=.05+l*(cn-.06),u=o+Math.sin(l*Math.PI)*.5+l*.4;a.push(new C(Math.cos(u)*h,.17-Math.sin(l*Math.PI)*.05,Math.sin(u)*h))}i.push(new Jo(new dr(a),10,.009,5,!1))}let e=new mn(.06,.07,.42,16);i.push(e);let n=i.map(r=>r.index?r.toNonIndexed():r);n.forEach(r=>{r.attributes.uv||r.setAttribute("uv",new ee(new Float32Array(r.attributes.position.count*2),2))});let s=rd(n,!1);return s.rotateZ(Math.PI/2),s.computeVertexNormals(),s}var ua=class{constructor(t,e){this.ground=e;let n=gi();this.root=new re,this.body=new re,this.root.add(this.body),t.add(this.root);let s=this.body;ne(1.16,.42,1.72,n.white,0,.86,.02,s),ne(1.32,.05,1.9,n.offwhite,0,1.095,0,s),ne(1.18,.06,.5,n.gold,0,.66,.45,s),ne(.5,.12,.42,n.offwhite,.25,1.18,.15,s),ne(.36,.16,.3,n.gold,-.28,1.2,-.25,s),ne(.28,.1,.36,n.alu,.42,1.17,-.55,s),ne(.08,.36,.08,n.alu,-.6,1,.86,s);for(let b of[-.18,.18])for(let w of[0,0]){let I=ne(.1,.07,.07,n.black,b,.74,.92+w,s),U=ge(.022,.022,.03,n.glass,12,I);U.rotation.x=Math.PI/2,U.position.z=.04}let r=new re;r.position.set(0,1.1,-1.02),r.rotation.x=-.55,s.add(r);let o=ge(.17,.17,.66,n.rtg,18,r);o.rotation.x=Math.PI/2,o.position.z=-.2;for(let b=0;b<8;b++){let w=ne(.02,.16,.62,n.rtg,0,0,-.2,r),I=b/8*Math.PI*2;w.position.x=Math.cos(I)*.24,w.position.y=Math.sin(I)*.24,w.rotation.z=I+Math.PI/2}ne(.3,.3,.06,n.alu,0,0,.12,r);let a=new re;a.position.set(.42,1.2,-.25),s.add(a),ge(.03,.03,.22,n.alu,8,a).position.y=.1;let c=ge(.3,.3,.035,n.offwhite,6,a);c.position.y=.26,c.rotation.x=-.9,c.rotation.y=.3,this.hga=c,ge(.07,.07,.12,n.offwhite,12,s).position.set(-.2,1.19,-.6),ge(.015,.015,.32,n.alu,6,s).position.set(0,1.27,-.75);let l=new re;l.position.set(-.46,1.1,.68),s.add(l),ge(.055,.065,.95,n.offwhite,12,l).position.y=.47,this.mastPan=new re,this.mastPan.position.y=.97,l.add(this.mastPan),this.mastTilt=new re,this.mastTilt.position.y=.06,this.mastPan.add(this.mastTilt);let h=ne(.46,.2,.24,n.offwhite,0,.04,.02,this.mastTilt);ne(.2,.16,.1,n.white,0,.04,.18,this.mastTilt);let u=ge(.075,.075,.06,n.dark,20,this.mastTilt);u.rotation.x=Math.PI/2,u.position.set(0,.04,.235);let d=ge(.05,.05,.02,n.glass,20,this.mastTilt);d.rotation.x=Math.PI/2,d.position.set(0,.04,.265);for(let b of[-.17,.17]){let w=ge(.035,.035,.12,n.dark,14,this.mastTilt);w.rotation.x=Math.PI/2,w.position.set(b,.02,.17);let I=ge(.025,.025,.01,n.glass,14,this.mastTilt);I.rotation.x=Math.PI/2,I.position.set(b,.02,.235)}for(let b of[-.09,.09]){let w=ne(.05,.04,.05,n.black,b,.13,.15,this.mastTilt)}this.eye=new Se,this.eye.position.set(0,.04,.3),this.mastTilt.add(this.eye),this.laserOrigin=new Se,this.laserOrigin.position.set(0,.04,.27),this.mastTilt.add(this.laserOrigin),this.hazcam=new Se,this.hazcam.position.set(0,.76,1),s.add(this.hazcam),this.arm={};let f=new re;f.position.set(.32,.88,.98),s.add(f),ne(.16,.16,.16,n.alu,0,0,0,f);let g=new re;f.add(g);let _=ne(.08,.08,.86,n.offwhite,0,0,.43,g),m=new re;m.position.z=.86,g.add(m),ne(.12,.12,.12,n.alu,0,0,0,m),ne(.075,.075,.82,n.offwhite,0,0,.41,m);let p=new re;p.position.z=.82,m.add(p),ne(.1,.1,.1,n.alu,0,0,0,p);let v=new re;v.position.z=.08,p.add(v),ne(.24,.22,.2,n.offwhite,0,-.06,.06,v),ge(.03,.03,.34,n.alu,10,v).position.set(0,-.26,.06);let M=ge(.015,.025,.08,n.dark,10,v);M.position.set(0,-.47,.06),ne(.12,.14,.12,n.gold,.15,-.08,.06,v),ne(.1,.12,.12,n.dark,-.15,-.08,.06,v),this.arm={az:f,sh:g,el:m,wr:p,tur:v,bit:M},this.armT=0,this.armTarget=new C(0,0,2),this.drillSpin=0;let E=D_();this.wheels=[],this.rockers=[],this.bogies=[];for(let b of[1,-1]){let w=new re;w.position.set(b*xi,tn.y,tn.z),s.add(w);let I=new C(0,0,0),U=new C(b*(Gi-xi),.62-tn.y,Wi-tn.z),y=new C(0,an.y-tn.y,an.z-tn.z);Vi(I,U,.04,n.offwhite,w),Vi(I,y,.045,n.offwhite,w),ge(.08,.08,.12,n.alu,14,w).rotation.z=Math.PI/2;let A=new re;A.position.copy(y),w.add(A);let X=new C(b*(Gi-xi),cn-an.y+0,wr-an.z),q=new C(b*(Gi-xi),.6-an.y,Tr-an.z);Vi(new C,X,.035,n.offwhite,A),Vi(new C,q,.035,n.offwhite,A),ge(.06,.06,.1,n.alu,12,A).rotation.z=Math.PI/2,this.rockers.push(w),this.bogies.push(A);let L=[{parent:w,p:new C(b*(Gi-xi),cn-tn.y,Wi-tn.z),steer:!0,z:Wi,top:.62-tn.y},{parent:A,p:new C(b*(Gi-xi),cn-an.y,wr-an.z),steer:!1,z:wr},{parent:A,p:new C(b*(Gi-xi),cn-an.y,Tr-an.z),steer:!0,z:Tr,top:.6-an.y}];for(let z of L){let O=new re;if(O.position.copy(z.p),z.parent.add(O),z.steer){ge(.05,.05,z.top-z.p.y+.02,n.alu,10,O).position.set(-b*0,(z.top-z.p.y)/2,0),ne(.12,.1,.12,n.offwhite,0,z.top-z.p.y,0,O);let J=ne(.04,.26,.08,n.alu,-b*.22,.12,0,O)}else ne(.04,.2,.08,n.alu,-b*.22,.1,0,O);let Z=new re;O.add(Z);let Y=new Jt(E,n.wheel);Y.castShadow=!0,Y.receiveShadow=!0,b>0&&(Y.rotation.y=Math.PI),Z.add(Y),this.wheels.push({st:O,spin:Z,x:b*Gi,z:z.z,steer:z.steer,angle:0,target:0,sign:1,side:b,spinA:0})}}this.pos=new C(0,0,0),this.heading=0,this.v=0,this.omega=0,this.pitch=0,this.roll=0,this.bodyY=0,this.pitchV=0,this.rollV=0,this.odo=0,this.slip=0,this.warn="",this.mode="idle",this.realSpeed=!1,this.mastYaw=0,this.mastPitch=0,this.tmp=[],this.contacts=this.wheels.map(()=>new C),this.place(0,0,0)}place(t,e,n){this.pos.set(t,0,e),this.heading=n,this.v=0,this.solve(1,!0)}groundAt(t,e){return this.ground.surface(t,e)}update(t,e,n,s){let r=this.realSpeed?.042:1.5,o=this.realSpeed?.035:.42;s&&(e=0,n=0);let a="hold";Math.abs(e)>.05?a="arc":Math.abs(n)>.05&&(a="spin"),this.mode=a;let c=n*.38;for(let U of this.wheels){if(!U.steer){U.target=0;continue}let y;if(a==="spin")y=Math.atan2(U.z,-U.x);else if(a==="arc"&&Math.abs(c)>.01){let A=1/c;y=Math.atan2(U.z*Math.sign(A),(A-U.x)*Math.sign(A))}else a==="arc"?y=0:y=U.target;U.sign=1,y>Math.PI/2?(y-=Math.PI,U.sign=-1):y<-Math.PI/2&&(y+=Math.PI,U.sign=-1),U.target=y}let l=0,h=this.realSpeed?.5:2.2;for(let U of this.wheels){let y=U.target-U.angle,A=de(y,-h*t,h*t);U.angle+=A,U.st.rotation.y=U.angle,l=Math.max(l,Math.abs(U.target-U.angle))}let u=de(1-(l-.04)/.12,0,1);this.align=u;let d=Math.sin(this.pitch)*Math.sign(e||1),f=a==="arc"?e*r*u:0;this.warn="";let g=Math.abs(this.pitch)*57.3,_=Math.abs(this.roll)*57.3;f!==0&&this.pitch*Math.sign(f)>.52&&(f=0,this.warn="\u5761\u5EA6\u8D85\u904E 30\xB0\uFF0C\u6BC5\u529B\u865F\u722C\u4E0D\u4E0A\u53BB"),_>28&&(this.warn="\u5074\u50BE "+_.toFixed(0)+"\xB0\uFF0C\u6709\u7FFB\u8986\u5371\u96AA\uFF01");let m=this.realSpeed?.05:.9;this.v+=de(f-this.v,-m*t,m*t);let p=a==="spin"?n*o*u:this.v*c;a==="spin"&&(this.v=0),this.omega=p;let v=this.ground.sand(this.pos.x,this.pos.z);this.slip=de(v*(.08+Math.max(0,d)*1.6),0,.92)*(Math.abs(this.v)>.01?1:0);let x=this.v*(1-this.slip),M=this.heading+p*t,E=Math.sin(M),b=Math.cos(M),w=this.pos.x+E*x*t,I=this.pos.z+b*x*t;if(x!==0||p!==0){let U=this.ground.rocks.near(w,I,1.6,this.tmp),y=!1;for(let X of U){if(X.r*X.sy<.38)continue;let q=X.x-w,L=X.z-I,z=q*Math.cos(M)-L*Math.sin(M),O=q*Math.sin(M)+L*Math.cos(M);if(Math.abs(z)<1.35+X.r*.8&&Math.abs(O)<1.5+X.r*.8){let Z=X.x-this.pos.x,Y=X.z-this.pos.z;(q*q+L*L<Z*Z+Y*Y+1e-4||p!==0)&&(y=!0)}}this.ground.obstacle(w,I,1.6)&&(y=!0),y?(this.v=0,this.warn="\u524D\u65B9\u6709\u592A\u5927\u7684\u5CA9\u77F3\u6216\u969C\u7919\u7269\uFF0C\u8ACB\u7E5E\u8DEF"):(this.pos.x=w,this.pos.z=I,this.heading=M,this.odo+=Math.abs(x*t))}this.solve(t,!1);for(let U of this.wheels){let y=U.x,A=U.z,X=p*A,L=(this.v-p*y)*Math.cos(U.angle)+X*Math.sin(U.angle);U.spinA+=L/cn*t*(1+this.slip*.8),U.spin.rotation.x=U.spinA}this.updateArm(t)}solve(t,e){let n=Math.cos(this.heading),s=Math.sin(this.heading),r=[];for(let f=0;f<6;f++){let g=this.wheels[f],_=this.pos.x+g.x*n+g.z*s,m=this.pos.z-g.x*s+g.z*n,p=this.groundAt(_,m);this.contacts[f].set(_,p,m),r.push(p+cn)}let o=[];for(let f=0;f<2;f++){let g=r[f*3],_=r[f*3+1],m=r[f*3+2],p=Math.atan2(_-m,wr-Tr),v=(wr+Tr)/2,x=(_+m)/2,M=v-od*Math.sin(p),E=x+od*Math.cos(p),w=Math.atan2(E-g,M-Wi)-U_;w=Math.atan2(Math.sin(w),Math.cos(w));let I=Wi+ha.z*Math.cos(w)-ha.y*Math.sin(w),U=g+ha.z*Math.sin(w)+ha.y*Math.cos(w);o.push({beta:p,rho:w,pz:I,py:U})}let a=(o[0].rho+o[1].rho)/2,c=Math.atan2(o[0].py-o[1].py,2*xi),l=(o[0].pz+o[1].pz)/2,u=(o[0].py+o[1].py)/2-(tn.z*Math.sin(a)+tn.y*Math.cos(a)),d=l-(tn.z*Math.cos(a)-tn.y*Math.sin(a));if(e)this.pitch=a,this.roll=c,this.bodyY=u,this.bodyZ=d;else{let f=Math.min(1,t*14);this.pitch+=(a-this.pitch)*f,this.roll+=(c-this.roll)*f,this.bodyY+=(u-this.bodyY)*f,this.bodyZ=(this.bodyZ||0)+(d-(this.bodyZ||0))*f}this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.set(0,this.heading,0),this.body.position.set(0,this.bodyY,this.bodyZ),this.body.rotation.set(-this.pitch,0,this.roll,"YXZ"),this.body.rotation.order="YXZ";for(let f=0;f<2;f++){let g=f===0?1:-1;this.rockers[f].rotation.x=-(o[f].rho-a),this.bogies[f].rotation.x=-(o[f].beta-o[f].rho)}this.pos.y=this.bodyY}updateArm(t){let e=this.realSpeed?.15:.6;this.armT+=de((this.armWant?1:0)-this.armT,-e*t,e*t);let n=this.armT,s=n*n*(3-2*n),r=this.arm,o={az:1.45,sh:-.05,el:-2.95,wr:1.4},a=this.armTarget,c=a.x-r.az.position.x,l=a.z-r.az.position.z,h=a.y-r.az.position.y,u=Math.atan2(c,l),d=Math.sqrt(c*c+l*l),f=.86,g=.82+.08,_=d,m=h+.55,p=Math.sqrt(_*_+m*m);p=Math.min(p,f+g-.01);let v=(p*p-f*f-g*g)/(2*f*g),x=Math.acos(de(v,-1,1)),E=Math.atan2(m,_)+Math.atan2(g*Math.sin(x),f+g*Math.cos(x)),b={az:u,sh:-E,el:x,wr:E-x};r.az.rotation.y=o.az+(b.az-o.az)*s,r.sh.rotation.x=o.sh+(b.sh-o.sh)*s,r.el.rotation.x=o.el+(b.el-o.el)*s,r.wr.rotation.x=o.wr+(b.wr-o.wr)*s,this.drilling&&(this.drillSpin+=t*30),r.bit.rotation.y=this.drillSpin}aimMast(t,e,n){let s=Math.min(1,n*4);this.mastYaw+=(t-this.mastYaw)*s,this.mastPitch+=(e-this.mastPitch)*s,this.mastPan.rotation.y=this.mastYaw+Math.PI*0,this.mastTilt.rotation.x=-this.mastPitch}worldToBody(t,e){return this.body.updateWorldMatrix(!0,!1),e.copy(t).applyMatrix4(new oe().copy(this.body.matrixWorld).invert())}};var Ar=3.71,ad=2537;function N_(){let i=new fr;i.moveTo(.05,-.012),i.bezierCurveTo(.2,-.05,.42,-.045,.6,-.012),i.lineTo(.6,.012),i.bezierCurveTo(.42,.035,.2,.03,.05,.012),i.lineTo(.05,-.012);let t=new Yo(i,{depth:.006,bevelEnabled:!1,steps:1});return t.rotateX(Math.PI/2),t}var da=class{constructor(t,e){this.ground=e;let n=gi();this.root=new re,t.add(this.root),this.tilt=new re,this.root.add(this.tilt);let s=this.tilt;ne(.14,.15,.19,n.copper,0,.19,0,s),ne(.145,.02,.195,n.gold,0,.27,0,s),ne(.03,.02,.03,n.black,0,.107,.03,s),ne(.03,.03,.03,n.black,.04,.12,.09,s);for(let l=0;l<4;l++){let h=Math.PI/4+l*Math.PI/2,u=new C(Math.cos(h)*.08,.16,Math.sin(h)*.08),d=new C(Math.cos(h)*.34,.012,Math.sin(h)*.34);Vi(u,d,.007,n.carbon,s),ge(.025,.025,.012,n.carbon,10,s).position.copy(d)}ge(.012,.012,.28,n.alu,8,s).position.y=.38;let r=ge(.05,.05,.05,n.dark,12,s);r.position.y=.3;let o=ge(.04,.04,.04,n.dark,12,s);o.position.y=.42;let a=N_();this.rotors=[];for(let[l,h]of[[.33,1],[.44,-1]]){let u=new re;u.position.y=l,s.add(u);for(let d=0;d<2;d++){let f=new Jt(a,n.carbon);f.castShadow=!0,f.rotation.y=d*Math.PI,f.rotation.x=h*.08,u.add(f)}this.rotors.push({g:u,dir:h})}let c=new Ln({color:3814964,transparent:!0,opacity:0,depthWrite:!1,side:Ye});this.discs=[.33,.44].map(l=>{let h=new Jt(new Zo(.05,.6,40),c);return h.rotation.x=-Math.PI/2,h.position.y=l,s.add(h),h}),this.discMat=c,ne(.42,.012,.165,n.solar,0,.49,0,s),ne(.43,.006,.17,n.alu,0,.483,0,s),this.eyeRTE=new Se,this.eyeRTE.position.set(0,.12,.1),s.add(this.eyeRTE),this.eyeNav=new Se,this.eyeNav.position.set(0,.1,0),s.add(this.eyeNav),this.pos=new C,this.vel=new C,this.yaw=0,this.pitch=0,this.roll=0,this.rpm=0,this.battery=1,this.landed=!0,this.armed=!1,this.flightTime=0,this.flights=0,this.maxAlt=0,this.wind=new C,this.windT=0,this.warn="",this.event="",this.damaged=!1,this.agl=0}place(t,e,n){this.pos.set(t,this.ground.surface(t,e),e),this.vel.set(0,0,0),this.yaw=n,this.landed=!0,this.rpm=0,this.armed=!1,this.pitch=this.roll=0,this.damaged=!1,this.sync()}update(t,e,n,s,r,o,a){this.event="",this.warn="";let c=this.ground.surface(this.pos.x,this.pos.z);this.agl=this.pos.y-c,this.windT-=t,this.windT<0&&(this.windT=2+Math.random()*4,this.windTarget=new C((Math.random()-.5)*2.4,0,(Math.random()-.5)*2.4)),this.windTarget&&this.wind.lerp(this.windTarget,t*.4);let l=s>.2&&!this.damaged&&this.battery>.02;if(this.landed)l&&(this.armed=!0),this.armed&&(this.rpm=Math.min(1,this.rpm+t/4.5),this.rpm<.98&&l&&(this.warn="\u65CB\u7FFC\u52A0\u901F\u4E2D "+Math.round(this.rpm*ad)+" rpm")),!l&&this.armed?(this.idle=(this.idle||0)+t,this.idle>2.5&&(this.armed=!1)):this.idle=0,this.armed||(this.rpm=Math.max(0,this.rpm-t/6)),this.armed||(this.battery=Math.min(1,this.battery+t*a/120)),this.armed&&this.rpm>=.98&&l&&(this.landed=!1,this.vel.y=.4,this.flights++,this.flightTime=0,this.maxAlt=0,this.event="takeoff"),this.pos.y=c,this.vel.set(0,0,0);else{this.flightTime+=t,this.battery=Math.max(0,this.battery-t/160);let d=s;this.battery<.12&&(this.warn="\u96FB\u91CF\u4E0D\u8DB3\uFF0C\u8ACB\u76E1\u5FEB\u964D\u843D\uFF01"),this.battery<=.02&&(d=-1,this.warn="\u96FB\u91CF\u8017\u76E1\uFF0C\u81EA\u52D5\u964D\u843D\u4E2D"),o>1e3&&(this.warn="\u96E2\u6BC5\u529B\u865F\u592A\u9060\uFF0C\u7121\u7DDA\u96FB\u8A0A\u865F\u5FAE\u5F31\uFF08"+Math.round(o)+" m\uFF09"),this.agl>24&&d>0&&(this.warn=this.warn||"\u5DF2\u8D85\u904E\u771F\u5BE6\u7D00\u9304\u9AD8\u5EA6 24 m"),this.agl>50&&(d=Math.min(d,0));let f=d*(d>0?1.6:1.2),g=de((f-this.vel.y)*1.6,-1.4,1.4);this.agl<.6&&(g+=(.6-this.agl)*.6),this.vel.y+=g*t;let _=8,m=e*_-this.vel.x,p=n*_-this.vel.z,v=Ar*Math.tan(.35),x=de(m*.7,-v,v),M=de(p*.7,-v,v);this.agl<.3&&(x*=.2,M*=.2);let E=Math.cos(this.yaw),b=Math.sin(this.yaw),w=x*b+M*E,I=x*E-M*b,U=Math.atan(w/Ar),y=Math.atan(I/Ar);this.pitch+=(U-this.pitch)*Math.min(1,t*3),this.roll+=(y-this.roll)*Math.min(1,t*3);let A=Ar*Math.tan(this.pitch),X=Ar*Math.tan(this.roll),q=A*b+X*E,L=A*E-X*b,z=.12;this.vel.x+=(q+(this.wind.x-this.vel.x)*z)*t,this.vel.z+=(L+(this.wind.z-this.vel.z)*z)*t;let O=Math.hypot(this.vel.x,this.vel.z);if(Math.abs(r)>.05)this.yaw+=r*1.2*t;else if(O>.8&&Math.abs(e)+Math.abs(n)>.1){let J=Math.atan2(this.vel.x,this.vel.z)-this.yaw;J=Math.atan2(Math.sin(J),Math.cos(J)),this.yaw+=de(J,-1*t,1*t)}this.pos.addScaledVector(this.vel,t);let Z=this.ground.surface(this.pos.x,this.pos.z);if(this.agl=this.pos.y-Z,this.maxAlt=Math.max(this.maxAlt,this.agl),this.agl<=0){let Y=-this.vel.y,J=Math.hypot(this.vel.x,this.vel.z),st=this.ground.slope(this.pos.x,this.pos.z);this.pos.y=Z,this.landed=!0,this.armed=s>.2,this.idle=0,Y>2.2||J>2.5||st>.36?(this.damaged=!0,this.event="crash"):Y>1.2||J>1.2||st>.18?this.event="hard":this.event="land",this.vel.set(0,0,0),this.pitch=0,this.roll=0,this.armed=!1}}this.damaged&&(this.warn="\u65CB\u7FFC\u8449\u7247\u53D7\u640D\uFF0C\u6A5F\u667A\u865F\u7121\u6CD5\u518D\u98DB\uFF08\u53EF\u6309\u300C\u91CD\u65B0\u90E8\u7F72\u300D\uFF09");let h=this.rpm*ad/60*Math.PI*2,u=Math.min(h*t,.75);this.rotors.forEach(d=>{d.g.rotation.y+=u*d.dir,d.g.visible=this.rpm<.85}),this.discMat.opacity=de((this.rpm-.3)*.5,0,.22),this.sync()}sync(){if(this.root.position.copy(this.pos),this.root.rotation.set(0,this.yaw,0),this.tilt.rotation.set(this.pitch,0,-this.roll,"YXZ"),this.landed){let e=Math.cos(this.yaw),n=Math.sin(this.yaw),s=this.ground.surface(this.pos.x+n*.3,this.pos.z+e*.3),r=this.ground.surface(this.pos.x-n*.3,this.pos.z-e*.3),o=this.ground.surface(this.pos.x+e*.3,this.pos.z-n*.3),a=this.ground.surface(this.pos.x-e*.3,this.pos.z+n*.3);this.tilt.rotation.set(-Math.atan2(s-r,2*.3),0,Math.atan2(o-a,2*.3),"YXZ")}}};var cd=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
varying float vAlpha; varying vec3 vColor; uniform float uScale;
void main(){
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  vAlpha = aAlpha; vColor = aColor;
  float d = -mv.z; vAlpha *= 1.0 - smoothstep(150.0, 400.0, d);
}`,ld=`
varying float vAlpha; varying vec3 vColor;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = dot(c,c)*4.0;
  float a = (1.0 - r) * vAlpha;
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vColor, a*a);
  #include <colorspace_fragment>
}`,fa=class{constructor(t,e){let n=this.N=e?900:1800;this.p=new Float32Array(n*3),this.v=new Float32Array(n*3),this.life=new Float32Array(n),this.max=new Float32Array(n),this.size0=new Float32Array(n),this.size=new Float32Array(n),this.alpha=new Float32Array(n),this.col=new Float32Array(n*3),this.a0=new Float32Array(n);let s=new me;s.setAttribute("position",new Ft(this.p,3).setUsage(ea)),s.setAttribute("aSize",new Ft(this.size,1).setUsage(ea)),s.setAttribute("aAlpha",new Ft(this.alpha,1).setUsage(ea)),s.setAttribute("aColor",new Ft(this.col,3)),this.geo=s,this.mat=new Ze({vertexShader:cd,fragmentShader:ld,uniforms:{uScale:{value:600}},transparent:!0,depthWrite:!1}),this.points=new Oi(s,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.i=0;for(let r=0;r<n;r++)this.p[r*3+1]=-9999}setScale(t){this.mat.uniforms.uScale.value=t*.8}emit(t,e,n,s,r,o,a,c,l,h){let u=this.i;this.i=(this.i+1)%this.N,this.p[u*3]=t,this.p[u*3+1]=e,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o,this.life[u]=0,this.max[u]=c,this.size0[u]=a,this.a0[u]=l;let d=h||1;this.col[u*3]=.62*d,this.col[u*3+1]=.42*d,this.col[u*3+2]=.28*d,this.colDirty=!0}update(t,e){let n=this.N;for(let s=0;s<n;s++){if(this.life[s]>=this.max[s]){this.alpha[s]=0;continue}this.life[s]+=t;let r=this.life[s]/this.max[s],o=Math.exp(-t*1.2),a=s*3;this.v[a]=(this.v[a]-e.x)*o+e.x,this.v[a+2]=(this.v[a+2]-e.z)*o+e.z,this.v[a+1]=this.v[a+1]*o-3.71*.06*t,this.p[a]+=this.v[a]*t,this.p[a+1]+=this.v[a+1]*t,this.p[a+2]+=this.v[a+2]*t,this.size[s]=this.size0[s]*(.5+r*2.2),this.alpha[s]=this.a0[s]*Math.min(1,r*6)*(1-r)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.colDirty&&(this.geo.attributes.aColor.needsUpdate=!0,this.colDirty=!1)}},pa=class{constructor(t,e){let n=e?250:500;this.N=n,this.B=30;let s=new Float32Array(n*3),r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n*3);for(let l=0;l<n;l++)s[l*3]=(Math.random()-.5)*this.B*2,s[l*3+1]=Math.random()*12,s[l*3+2]=(Math.random()-.5)*this.B*2,r[l]=.03+Math.random()*.05,o[l]=.15+Math.random()*.25,a[l*3]=.9,a[l*3+1]=.72,a[l*3+2]=.55;this.base=s.slice();let c=new me;c.setAttribute("position",new Ft(s,3)),c.setAttribute("aSize",new Ft(r,1)),c.setAttribute("aAlpha",new Ft(o,1)),c.setAttribute("aColor",new Ft(a,3)),this.geo=c,this.off=new C,this.mat=new Ze({vertexShader:cd,fragmentShader:ld,uniforms:{uScale:{value:600}},transparent:!0,depthWrite:!1}),this.points=new Oi(c,this.mat),this.points.frustumCulled=!1,t.add(this.points)}update(t,e,n,s){this.off.addScaledVector(n,t*.6);let r=this.geo.attributes.position.array,o=this.B;for(let a=0;a<this.N;a++){let c=this.base[a*3]+this.off.x-e.x,l=this.base[a*3+2]+this.off.z-e.z;c=(c%(2*o)+3*o)%(2*o)-o,l=(l%(2*o)+3*o)%(2*o)-o,r[a*3]=e.x+c,r[a*3+2]=e.z+l,r[a*3+1]=s+this.base[a*3+1]+Math.sin(performance.now()*3e-4+a)*.4}this.geo.attributes.position.needsUpdate=!0}},O_="varying vec2 vUv; varying float vY; void main(){ vUv = uv; vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",F_=`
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
}`,ma=class{constructor(t){this.u={uTime:{value:0},uDay:{value:1}};let e=new Ze({vertexShader:O_,fragmentShader:F_,uniforms:this.u,transparent:!0,depthWrite:!1,side:Ye});this.list=[];for(let n=0;n<4;n++){let s=80+Math.random()*220,r=6+Math.random()*14,o=new mn(r*1.8,r*.5,s,24,6,!0);o.translate(0,s/2,0);let a=new Jt(o,e),c=Math.random()*Math.PI*2,l=500+Math.random()*1400;a.position.set(Math.cos(c)*l,0,Math.sin(c)*l),a.userData={vx:(Math.random()-.5)*6,vz:(Math.random()-.5)*6,life:30+Math.random()*120},t.add(a),this.list.push(a)}}update(t,e,n,s,r){this.u.uTime.value=e,this.u.uDay.value=r;for(let o of this.list){let a=o.userData;o.position.x+=a.vx*t,o.position.z+=a.vz*t,o.position.y=s(o.position.x,o.position.z)-1,o.rotation.y+=t*1.5,a.life-=t;let c=o.position.x-n.x,l=o.position.z-n.z,h=Math.hypot(c,l);if(a.life<0||h>2600||h<120){let u=Math.random()*Math.PI*2,d=600+Math.random()*1500;o.position.set(n.x+Math.cos(u)*d,0,n.z+Math.sin(u)*d),a.vx=(Math.random()-.5)*7,a.vz=(Math.random()-.5)*7,a.life=40+Math.random()*120}o.visible=r>.4}}};function z_(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d");t.clearRect(0,0,64,128),t.fillStyle="rgba(40,22,12,0.30)",t.fillRect(4,0,56,128);for(let n=0;n<128;n+=8)t.fillStyle="rgba(25,12,6,0.55)",t.beginPath(),t.moveTo(6,n),t.quadraticCurveTo(32,n+3,58,n),t.lineTo(58,n+3),t.quadraticCurveTo(32,n+6,6,n+3),t.fill();t.fillStyle="rgba(255,220,180,0.12)",t.fillRect(0,0,4,128),t.fillRect(60,0,4,128);let e=new pn(i);return e.wrapT=Xn,e.colorSpace=Me,e}var ga=class{constructor(t,e){this.N=e||1600,this.tracks=[];let n=z_();this.mat=new ae({map:n,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});for(let s=0;s<2;s++){let r=new Float32Array(this.N*4*3),o=new Float32Array(this.N*4*2),a=new Float32Array(this.N*4*3),c=new Uint16Array(this.N*6);for(let u=0;u<this.N;u++){c.set([u*4,u*4+2,u*4+1,u*4+1,u*4+2,u*4+3],u*6);for(let d=0;d<4;d++)r[(u*4+d)*3+1]=-9999,a[(u*4+d)*3+1]=1}let l=new me;l.setAttribute("position",new Ft(r,3)),l.setAttribute("normal",new Ft(a,3)),l.setAttribute("uv",new Ft(o,2)),l.setIndex(new Ft(c,1));let h=new Jt(l,this.mat);h.frustumCulled=!1,h.receiveShadow=!0,h.renderOrder=1,t.add(h),this.tracks.push({g:l,m:h,last:null,i:0,v:0})}}add(t,e,n,s,r){let o=this.tracks[t],a=s/2,c=new C(e.x+n.x*a,0,e.z+n.z*a),l=new C(e.x-n.x*a,0,e.z-n.z*a);if(c.y=r(c.x,c.z)+.01,l.y=r(l.x,l.z)+.01,!o.last){o.last={L:c,R:l,p:e.clone()};return}let h=o.last.p.distanceTo(e);if(h<.25)return;if(h>3){o.last={L:c,R:l,p:e.clone()};return}let u=o.g.attributes.position.array,d=o.g.attributes.uv.array,f=o.i,g=o.v,_=o.v+h/.45,m=[o.last.L,o.last.R,c,l],p=[0,g,1,g,0,_,1,_];for(let v=0;v<4;v++)u[(f*4+v)*3]=m[v].x,u[(f*4+v)*3+1]=m[v].y,u[(f*4+v)*3+2]=m[v].z,d[(f*4+v)*2]=p[v*2],d[(f*4+v)*2+1]=p[v*2+1];o.v=_%1e3,o.i=(o.i+1)%this.N,o.g.attributes.position.needsUpdate=!0,o.g.attributes.uv.needsUpdate=!0,o.last={L:c,R:l,p:e.clone()}}},xa=class{constructor(t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.2,"rgba(255,210,170,0.9)"),s.addColorStop(1,"rgba(255,120,60,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new pn(e);this.s=new Ni(new fi({map:r,blending:ys,transparent:!0,depthWrite:!1,depthTest:!1})),this.s.visible=!1,this.s.renderOrder=5,t.add(this.s),this.t=0}flash(t){this.s.position.copy(t),this.t=.06,this.s.visible=!0;let e=.08+Math.random()*.12;this.s.scale.set(e,e,1)}update(t){this.t-=t,this.t<=0&&(this.s.visible=!1)}};function hd(i){let t=-1200,e=400;for(let n=0;n<40;n++){let s=(t+e)/2;Is(s,i)<0?t=s:e=s}return(t+e)/2}var B_=[{id:"landing",kind:"landmark",name:"\u5967\u514B\u5854\u7DAD\u5A6D\xB7E\xB7\u5DF4\u7279\u52D2\u8457\u9678\u9EDE",en:"Octavia E. Butler Landing",x:0,z:10,known:!0,info:"2021 \u5E74 2 \u6708 18 \u65E5\uFF0C\u6BC5\u529B\u865F\u7D93\u904E\u300C\u6050\u6016\u4E03\u5206\u9418\u300D\uFF0C\u7531\u7A7A\u4E2D\u540A\u8ECA\u7528\u7E69\u7D22\u5782\u964D\u5230\u9019\u88E1\u3002NASA \u4EE5\u7F8E\u570B\u79D1\u5E7B\u4F5C\u5BB6\u5967\u514B\u5854\u7DAD\u5A6D\xB7E\xB7\u5DF4\u7279\u52D2\u70BA\u9019\u500B\u5730\u9EDE\u547D\u540D\u3002\u5730\u4E0A\u7684\u6DF1\u8272\u75D5\u8DE1\u662F\u964D\u843D\u706B\u7BAD\u5439\u8D70\u8868\u9762\u7070\u5875\u7559\u4E0B\u7684\u3002"},{id:"wright",kind:"landmark",name:"\u840A\u7279\u5144\u5F1F\u6A5F\u5834",en:"Wright Brothers Field",x:42,z:-48,known:!0,info:"2021 \u5E74 4 \u6708 19 \u65E5\uFF0C\u6A5F\u667A\u865F\u5728\u9019\u88E1\u5347\u7A7A\u5230 3 \u516C\u5C3A\u9AD8\u3001\u61F8\u505C\u7D04 30 \u79D2\u5F8C\u964D\u843D\uFF0C\u9019\u662F\u4EBA\u985E\u7B2C\u4E00\u6B21\u5728\u53E6\u4E00\u9846\u884C\u661F\u4E0A\u5B8C\u6210\u52D5\u529B\u63A7\u5236\u98DB\u884C\u3002\u6A5F\u667A\u865F\u7684\u592A\u967D\u80FD\u677F\u4E0B\u9762\uFF0C\u9084\u5E36\u8457\u4E00\u5C0F\u584A 1903 \u5E74\u840A\u7279\u98DB\u884C\u8005\u865F\u7684\u6A5F\u7FFC\u5E03\u6599\u3002"},{id:"maaz",kind:"rock",name:"M\xE1az \u706B\u6210\u5CA9",en:"M\xE1az formation",x:95,z:-130,r:.7,tint:6968390,info:"\u300CM\xE1az\u300D\u662F\u7D0D\u74E6\u970D\u8A9E\u7684\u300C\u706B\u661F\u300D\u3002\u9695\u77F3\u5751\u5E95\u7684\u9019\u5C64\u5CA9\u77F3\u662F\u706B\u6210\u5CA9\uFF0C\u7531\u7194\u5CA9\u6216\u5CA9\u6F3F\u51B7\u537B\u5F62\u6210\uFF0C\u800C\u4E0D\u662F\u539F\u672C\u4EE5\u70BA\u7684\u6E56\u5E95\u6C89\u7A4D\u5CA9\u3002\u5CA9\u77F3\u8868\u9762\u88AB\u98A8\u5439\u5F97\u5751\u5751\u6D1E\u6D1E\u3002",spec:{SiO2:48,FeO:19,MgO:6,CaO:7,Al2O3:11,Na2O:3.2,TiO2:1.1},sample:"Montdenier \u578B\u7384\u6B66\u5CA9\u6A23\u672C"},{id:"rochette",kind:"rock",name:"Rochette\uFF08\u7F85\u6B47\u7279\uFF09",en:"Rochette",x:150,z:190,r:.9,tint:5588541,info:"2021 \u5E74 9 \u6708\uFF0C\u6BC5\u529B\u865F\u5F9E\u9019\u584A\u5CA9\u77F3\u947D\u51FA\u7B2C\u4E00\u6279\u5CA9\u82AF\u300CMontdenier\u300D\u548C\u300CMontagnac\u300D\u30028 \u6708\u7B2C\u4E00\u6B21\u5728\u5225\u7684\u5CA9\u77F3\u53D6\u6A23\u6642\uFF0C\u5CA9\u77F3\u592A\u9B06\u788E\u8B8A\u6210\u7C89\u672B\uFF0C\u6A23\u672C\u7BA1\u662F\u7A7A\u7684\u3002Rochette \u662F\u7384\u6B66\u8CEA\u706B\u6210\u5CA9\uFF0C\u88C2\u7E2B\u4E2D\u6709\u9E7D\u985E\u7926\u7269\uFF0C\u8868\u793A\u5B83\u66FE\u9577\u671F\u548C\u5730\u4E0B\u6C34\u63A5\u89F8\u3002",spec:{SiO2:45,FeO:21,MgO:7,CaO:8,Al2O3:9,Na2O:2.8,TiO2:1.3},sample:"Montdenier"},{id:"seitah",kind:"landmark",name:"S\xE9\xEDtah\uFF08\u8CFD\u5854\uFF09",en:"S\xE9\xEDtah",x:le.x,z:le.z+20,info:"\u300CS\xE9\xEDtah\u300D\u5728\u7D0D\u74E6\u970D\u8A9E\u4E2D\u610F\u601D\u662F\u300C\u5728\u6C99\u4E2D\u300D\u3002\u9019\u88E1\u6709\u4E00\u5217\u5217\u6DF1\u8272\u6C99\u6CE2\uFF0C\u5E95\u4E0B\u7684\u5CA9\u77F3\u5BCC\u542B\u6A44\u6B16\u77F3\uFF0C\u662F\u5CA9\u6F3F\u6162\u6162\u51B7\u537B\u3001\u7926\u7269\u6C89\u6FB1\u5806\u7A4D\u800C\u6210\u7684\u3002\u6C99\u5730\u9B06\u8EDF\uFF0C\u8ECA\u8F2A\u5BB9\u6613\u6253\u6ED1\uFF0C\u6BC5\u529B\u865F\u958B\u9032\u4F86\u8981\u5C0F\u5FC3\u3002"},{id:"brac",kind:"rock",name:"Brac\uFF08\u5E03\u62C9\u514B\uFF09",en:"Brac",x:le.x+60,z:le.z-50,r:.75,tint:5196350,info:"\u4F4D\u5728 S\xE9\xEDtah \u7684\u5CA9\u77F3\uFF0C\u542B\u6709\u5927\u91CF\u7DA0\u8272\u7684\u6A44\u6B16\u77F3\u6676\u9AD4\u3002\u6BC5\u529B\u865F\u5728\u9019\u88E1\u5148\u7528\u947D\u982D\u78E8\u6389\u8868\u9762\uFF0C\u518D\u7528 PIXL \u548C SHERLOC \u8FD1\u8DDD\u96E2\u5206\u6790\uFF0C\u4E26\u53D6\u5F97\u5CA9\u82AF\u6A23\u672C\u3002",spec:{SiO2:41,FeO:22,MgO:24,CaO:3,Al2O3:4,Na2O:.8,TiO2:.4},sample:"Salette"},{id:"threeforks",kind:"landmark",name:"\u4E09\u5C94\u53E3\u6A23\u672C\u5EAB",en:"Three Forks Sample Depot",z:-40,info:"2022 \u5E74 12 \u6708\u5230 2023 \u5E74 1 \u6708\uFF0C\u6BC5\u529B\u865F\u5728\u9019\u7247\u5E73\u5730\u4E0A\u4E00\u652F\u4E00\u652F\u653E\u4E0B 10 \u652F\u5BC6\u5C01\u6A23\u672C\u7BA1\uFF0C\u6392\u6210\u4E4B\u5B57\u5F62\uFF0C\u4F5C\u70BA\u672A\u4F86\u300C\u706B\u661F\u6A23\u672C\u8FD4\u56DE\u300D\u4EFB\u52D9\u7684\u5099\u4EFD\u3002\u5730\u4E0A\u90A3\u4E9B\u5C0F\u5C0F\u7684\u9280\u8272\u7BA1\u5B50\u5C31\u662F\u3002"},{id:"wildcat",kind:"rock",name:"\u91CE\u8C93\u5DBA Wildcat Ridge",en:"Wildcat Ridge",z:-150,onFront:28,r:.85,tint:10255452,layered:!0,info:"\u4E09\u89D2\u6D32\u524D\u7DE3\u4E00\u584A\u7D30\u7C92\u6C89\u7A4D\u5CA9\uFF0C\u5F62\u6210\u65BC\u6578\u5341\u5104\u5E74\u524D\u6E56\u6C34\u84B8\u767C\u3001\u6CE5\u6C99\u548C\u9E7D\u985E\u6C89\u7A4D\u7684\u74B0\u5883\u30022022 \u5E74 7 \u6708\u53D6\u6A23\uFF0CSHERLOC \u5728\u9019\u88E1\u5075\u6E2C\u5230\u7576\u6642\u4EFB\u52D9\u4E2D\u6700\u8C50\u5BCC\u7684\u6709\u6A5F\u5206\u5B50\u8A0A\u865F\u3002\u6709\u6A5F\u5206\u5B50\u4E0D\u4E00\u5B9A\u4EE3\u8868\u751F\u547D\uFF0C\u4F46\u9019\u6B63\u662F\u5C0B\u627E\u53E4\u4EE3\u751F\u547D\u8DE1\u8C61\u7684\u597D\u5730\u65B9\u3002",spec:{SiO2:38,FeO:14,MgO:9,CaO:6,Al2O3:7,SO3:14,Na2O:2.1},sample:"Wildcat Ridge \u5CA9\u82AF"},{id:"hawksbill",kind:"landmark",name:"\u970D\u514B\u65AF\u6BD4\u723E\u7F3A\u53E3",en:"Hawksbill Gap",z:Ml,onFront:0,info:"\u4E09\u89D2\u6D32\u524D\u7DE3\u6BD4\u8F03\u5E73\u7DE9\u7684\u4E00\u6BB5\u659C\u5761\uFF0C\u6BC5\u529B\u865F\u5C31\u662F\u5F9E\u9019\u985E\u7F3A\u53E3\u722C\u4E0A\u4E09\u89D2\u6D32\u3002\u5169\u908A\u7684\u5CA9\u58C1\u50CF\u66F8\u9801\u4E00\u6A23\u4E00\u5C64\u5C64\u758A\u8D77\u4F86\uFF0C\u8A18\u9304\u4E86\u4E09\u5341\u591A\u5104\u5E74\u524D\u6CB3\u6C34\u628A\u6CE5\u6C99\u5E36\u9032\u6E56\u88E1\u7684\u904E\u7A0B\u3002\u9019\u88E1\u5761\u5EA6\u8F03\u7DE9\uFF0C\u662F\u958B\u4E0A\u4E09\u89D2\u6D32\u9802\u90E8\u7684\u597D\u8DEF\u7DDA\u3002"},{id:"kodiak",kind:"landmark",name:"Kodiak \u5B64\u4E18",en:"Kodiak",x:Sn.x+Sn.r*1.3,z:Sn.z+20,info:"\u4E09\u89D2\u6D32\u88AB\u4FB5\u8755\u5F8C\u6B98\u7559\u4E0B\u4F86\u7684\u5B64\u7ACB\u5C0F\u5C71\u3002\u6BC5\u529B\u865F\u964D\u843D\u5F8C\u4E0D\u4E45\u5C31\u5F9E\u5169\u516C\u91CC\u5916\u62CD\u5230\u5B83\u7684\u5C64\u72C0\u659C\u5761\uFF0C\u5CA9\u5C64\u7684\u50BE\u659C\u65B9\u5F0F\u548C\u5730\u7403\u4E0A\u6CB3\u6D41\u6CE8\u5165\u6E56\u6CCA\u5F62\u6210\u7684\u4E09\u89D2\u6D32\u4E00\u6A21\u4E00\u6A23\uFF0C\u8B49\u5BE6\u5091\u6FA4\u7F85\u9695\u77F3\u5751\u66FE\u7D93\u662F\u4E00\u5EA7\u6E56\u3002"},{id:"cheyava",kind:"rock",name:"\u5207\u4E9E\u74E6\u7011\u5E03 Cheyava Falls",en:"Cheyava Falls",x:-700,z:-330,channel:!0,r:1,tint:9062963,spots:!0,info:"2024 \u5E74 7 \u6708\u5728\u6D85\u96F7\u7279\u74E6\u6CB3\u8C37\uFF08Neretva Vallis\uFF09\u53E4\u6CB3\u9053\u767C\u73FE\u7684\u7BAD\u982D\u5F62\u7D05\u8272\u5CA9\u77F3\uFF0C\u4E0A\u9762\u6709\u50CF\u8C79\u7D0B\u7684\u5C0F\u6591\u9EDE\u3002\u53D6\u5F97\u7684\u6A23\u672C\u53EB\u300C\u85CD\u5BF6\u77F3\u5CFD\u8C37\u300D\u30022025 \u5E74 9 \u6708\uFF0CNASA \u5BA3\u5E03\u9019\u500B\u6A23\u672C\u5177\u6709\u300C\u53EF\u80FD\u7684\u751F\u7269\u8DE1\u8C61\u300D\uFF0C\u4F46\u9084\u9700\u8981\u628A\u6A23\u672C\u9001\u56DE\u5730\u7403\uFF0C\u624D\u80FD\u78BA\u8A8D\u662F\u4E0D\u662F\u53E4\u4EE3\u5FAE\u751F\u7269\u9020\u6210\u7684\u3002",spec:{SiO2:42,FeO:18,MgO:6,CaO:9,Al2O3:8,SO3:6,P2O5:1.4},sample:"Sapphire Canyon\uFF08\u85CD\u5BF6\u77F3\u5CFD\u8C37\uFF09"},{id:"belva",kind:"landmark",name:"Belva \u9695\u77F3\u5751",en:"Belva crater",x:mi.x+mi.r*1.15,z:mi.z,info:"\u4E09\u89D2\u6D32\u9802\u90E8\u4E00\u500B\u7D04 0.9 \u516C\u91CC\u5BEC\u7684\u9695\u77F3\u5751\uFF08\u9019\u88E1\u7E2E\u5C0F\u4E86\uFF09\u3002\u649E\u64CA\u628A\u5730\u5E95\u7684\u5CA9\u5C64\u6316\u958B\uFF0C\u8B93\u6BC5\u529B\u865F\u4E0D\u7528\u947D\u63A2\uFF0C\u5C31\u80FD\u5F9E\u5751\u58C1\u770B\u5230\u4E09\u89D2\u6D32\u5167\u90E8\u7684\u6C89\u7A4D\u5C64\u3002"},{id:"backshell",kind:"landmark",name:"\u80CC\u6BBC\u8207\u964D\u843D\u5098",en:"Backshell & parachute",x:560,z:-520,info:"2022 \u5E74 4 \u6708\uFF0C\u6A5F\u667A\u865F\u7B2C 26 \u6B21\u98DB\u884C\u6642\u5F9E\u7A7A\u4E2D\u62CD\u4E0B\u9019\u7D44\u6B98\u9AB8\u300221.5 \u516C\u5C3A\u5BEC\u7684\u964D\u843D\u5098\u4E0A\u6709\u7D05\u767D\u5716\u6848\uFF0C\u5176\u5BE6\u662F\u7528\u4E8C\u9032\u4F4D\u5BEB\u6210\u7684\u300CDare Mighty Things\uFF08\u52C7\u65BC\u6311\u6230\u5049\u5927\u7684\u4E8B\uFF09\u300D\u4EE5\u53CA JPL \u7684\u5EA7\u6A19\u3002"},{id:"skycrane",kind:"landmark",name:"\u7A7A\u4E2D\u540A\u8ECA\u649E\u64CA\u9EDE",en:"Descent stage crash site",x:760,z:300,info:"\u7A7A\u4E2D\u540A\u8ECA\u628A\u6BC5\u529B\u865F\u653E\u5230\u5730\u9762\u3001\u526A\u65B7\u7E69\u7D22\u5F8C\uFF0C\u7ACB\u523B\u5168\u901F\u98DB\u96E2\uFF0C\u6700\u5F8C\u649E\u64CA\u5728\u6578\u767E\u516C\u5C3A\u5916\uFF0C\u907F\u514D\u50B7\u5230\u63A2\u6E2C\u8ECA\u3002\u5730\u4E0A\u7684\u6DF1\u8272\u653E\u5C04\u72C0\u75D5\u8DE1\u5C31\u662F\u649E\u64CA\u7559\u4E0B\u7684\u3002"}];function k_(i,t){let e=je(i),n=new Ts(1,3);n.deleteAttribute("normal"),n.deleteAttribute("uv"),n=oa(n);let s=n.attributes.position,r=new C;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a);let c=1+e(r.x*1.3,r.z*1.3+r.y)*.25+e(r.x*4,r.y*4+r.z)*.06;r.multiplyScalar(c),r.y*=t,r.y<-.2*t&&(r.y=-.2*t),s.setXYZ(a,r.x,r.y,r.z)}n.computeVertexNormals();let o=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)r.fromBufferAttribute(s,a).normalize(),o[a*2]=.5+Math.atan2(r.z,r.x)/(2*Math.PI),o[a*2+1]=.5+r.y*.5;return n.setAttribute("uv",new Ft(o,2)),n}function H_(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=new Ut(i.tint);e.fillStyle="#"+n.getHexString(),e.fillRect(0,0,256,256);for(let o=0;o<1500;o++){let a=Math.random()*.25;e.fillStyle=Math.random()>.5?`rgba(255,230,200,${a*.4})`:`rgba(20,10,5,${a*.5})`,e.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*3,1+Math.random()*3)}if(i.layered)for(let o=0;o<256;o+=6+Math.random()*8)e.fillStyle=`rgba(${Math.random()>.5?"230,200,160":"80,55,40"},0.35)`,e.fillRect(0,o,256,2+Math.random()*3);if(i.spots){for(let o=0;o<60;o++){let a=Math.random()*256,c=Math.random()*256,l=2+Math.random()*4;e.fillStyle="rgba(25,20,18,0.85)",e.beginPath(),e.arc(a,c,l,0,6.3),e.fill(),e.strokeStyle="rgba(235,215,180,0.8)",e.lineWidth=1.5,e.beginPath(),e.arc(a,c,l+1.5,0,6.3),e.stroke()}for(let o=0;o<6;o++)e.strokeStyle="rgba(240,235,220,0.7)",e.lineWidth=3,e.beginPath(),e.moveTo(Math.random()*256,0),e.lineTo(Math.random()*256,256),e.stroke()}let s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.7,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(190,120,75,0.55)"),e.fillStyle=s,e.fillRect(0,0,256,256);let r=new pn(t);return r.colorSpace=Me,r}function Al(i,t,e,n,s,r){let a=new Di(n*2,n*2,40,40);a.rotateX(-Math.PI/2);let c=a.attributes.position;for(let g=0;g<c.count;g++)c.setY(g,ie(t+c.getX(g),e+c.getZ(g),1)+.03);a.computeVertexNormals();let l=document.createElement("canvas");l.width=l.height=256;let h=l.getContext("2d"),u=h.createRadialGradient(128,128,10,128,128,128);if(u.addColorStop(0,`rgba(30,18,12,${s})`),u.addColorStop(.6,`rgba(40,25,15,${s*.5})`),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,256,256),r){h.globalCompositeOperation="destination-in",h.translate(128,128);for(let g=0;g<40;g++)h.rotate(Math.PI*2/40),h.fillStyle="rgba(0,0,0,"+(.4+Math.random()*.6)+")",h.fillRect(0,-6,128,6+Math.random()*6)}else for(let g=0;g<4;g++)h.fillStyle=`rgba(20,12,8,${s*.6})`,h.beginPath(),h.ellipse(128+(g-1.5)*50,128+g%2*30-15,30,55,g,0,6.3),h.fill();let d=new pn(l);d.colorSpace=Me;let f=new Jt(a,new ae({map:d,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));f.position.set(t,0,e),f.receiveShadow=!0,i.add(f)}function V_(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.translate(256,256);let e="DARE MIGHTY THINGS",n=(o,a,c)=>{for(let h=0;h<80;h++)t.fillStyle=c[h%c.length]?"#b8331f":"#efe9dd",t.beginPath(),t.arc(0,0,a,h/80*6.283,(h+1)/80*6.283),t.arc(0,0,o,(h+1)/80*6.283,h/80*6.283,!0),t.fill()},s=[];for(let o of e){let a=o===" "?0:o.charCodeAt(0)-64;for(let c=9;c>=0;c--)s.push(a>>c&1?1:0)}n(30,110,s.slice(0,80)),n(110,180,s.slice(40,120)),n(180,240,s.slice(80,160)),t.fillStyle="#efe9dd",t.beginPath(),t.arc(0,0,30,0,6.3),t.fill();let r=new pn(i);return r.colorSpace=Me,r}var _a=class{constructor(t){this.scene=t,this.list=B_.map(n=>Object.assign({discovered:!!n.known,scanned:!1,sampled:!1,visited:!1},n)),this.obstacles=[],this.solids=[];let e=gi();for(let n of this.list){if(n.onFront!==void 0&&(n.x=hd(n.z)+n.onFront),n.id==="threeforks"&&(n.x=hd(n.z)+90),n.channel){let s=n.z,r=1e9;for(let o=-90;o<=90;o+=3){let a=ie(n.x,n.z+o,1);a<r&&(r=a,s=n.z+o)}n.z=s}if(n.y=ie(n.x,n.z,1),n.kind==="rock"){let s=k_(n.id.length*7+3,n.layered?.5:n.spots?.75:.62),r=new Jt(s,new ae({map:H_(n),roughness:.85}));r.scale.set(n.r*1.1,n.r,n.r*.9),r.position.set(n.x,n.y-n.r*.12,n.z),r.rotation.y=n.x*.1,r.castShadow=r.receiveShadow=!0,t.add(r),n.mesh=r,n.top=n.y+n.r*(n.layered?.5:n.spots?.75:.62)*.85,this.solids.push({x:n.x,z:n.z,r:n.r*.95,top:n.top-n.y,y:n.y}),this.obstacles.push({x:n.x,z:n.z,r:n.r*.9})}}this.buildLandmarks(e)}get(t){return this.list.find(e=>e.id===t)}buildLandmarks(t){let e=this.get("landing");Al(this.scene,e.x,e.z-4,9,.38,!0);let n=this.get("wright");Al(this.scene,n.x,n.z,2.5,.25,!0);let s=this.get("threeforks"),r=new ae({color:14474460,metalness:.9,roughness:.25});for(let v=0;v<10;v++){let x=s.x+(v%2?4:-4),M=s.z-20+v*4.5,E=ge(.016,.016,.2,r,10,this.scene);E.rotation.z=Math.PI/2,E.rotation.y=v*.7,E.position.set(x,ie(x,M,1)+.02,M);let b=ge(.02,.02,.04,t.dark,10,E);b.position.y=.1}let o=this.get("backshell"),a=new Jt(new qo(2.25,1.8,32,1,!0),new ae({color:13616824,roughness:.6,metalness:.3,side:Ye}));a.position.set(o.x,ie(o.x,o.z,1)+.7,o.z),a.rotation.set(1.9,.4,.3),a.castShadow=a.receiveShadow=!0,this.scene.add(a);let c=new Di(21.5,21.5,30,30);c.rotateX(-Math.PI/2);let l=o.x+16,h=o.z+6,u=c.attributes.position,d=c.attributes.uv;for(let v=0;v<u.count;v++){let x=u.getX(v),M=u.getZ(v),E=Math.hypot(x,M)/10.75;u.setY(v,ie(l+x,h+M,.5)+.12+Math.max(0,Math.sin(x*.7)*Math.cos(M*.5))*.25*(1-Math.min(1,E)))}c.computeVertexNormals();let f=new Jt(c,new ae({map:V_(),transparent:!0,alphaTest:.5,roughness:.9,side:Ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));f.material.map.wrapS=f.material.map.wrapT=dn,f.position.set(l,0,h),f.receiveShadow=!0,this.scene.add(f),this.obstacles.push({x:o.x,z:o.z,r:2.6}),this.solids.push({x:o.x,z:o.z,r:2.3,top:1.6,y:ie(o.x,o.z,1)});let g=this.get("skycrane");Al(this.scene,g.x,g.z,26,.7,!0);for(let v=0;v<14;v++){let x=v*2.4,M=1+v%5*2.2,E=g.x+Math.cos(x)*M,b=g.z+Math.sin(x)*M;ne(.3+v%3*.5,.06+v%2*.2,.2+v%4*.3,v%3?t.alu:t.gold,E,ie(E,b,1)+.05,b,this.scene).rotation.set(v,v*1.3,v*.7)}let _=ge(.35,.35,.9,t.alu,16,this.scene),m=g.x+2,p=g.z-1.5;_.position.set(m,ie(m,p,1)+.3,p),_.rotation.set(1.4,.2,.6),this.obstacles.push({x:m,z:p,r:.7})}surface(t,e,n){for(let s of this.solids){let r=(t-s.x)/s.r,o=(e-s.z)/s.r,a=r*r+o*o;a<1&&(n=Math.max(n,s.y+Math.sqrt(1-a)*s.top))}return n}obstacle(t,e,n){for(let s of this.obstacles){let r=t-s.x,o=e-s.z;if(r*r+o*o<(s.r+n)*(s.r+n))return s}return null}};function ud(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=0,c=0,l=0,h=0,u=0,d=0,f=0;for(let g=0;g<n;g++){let _=Math.random()*2-1;e?(a=.99886*a+_*.0555179,c=.99332*c+_*.0750759,l=.969*l+_*.153852,h=.8665*h+_*.3104856,u=.55*u+_*.5329522,d=-.7616*d-_*.016898,o[g]=(a+c+l+h+u+d+f+_*.5362)*.11,f=_*.115926):o[g]=_}}return s}function G_(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r);for(let a=0;a<n;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/n,e)}return s}function W_(){let t=new ArrayBuffer(8044),e=new DataView(t),n=(s,r)=>{for(let o=0;o<r.length;o++)e.setUint8(s+o,r.charCodeAt(o))};return n(0,"RIFF"),e.setUint32(4,36+4e3*2,!0),n(8,"WAVE"),n(12,"fmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,16e3,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),n(36,"data"),e.setUint32(40,4e3*2,!0),URL.createObjectURL(new Blob([t],{type:"audio/wav"}))}var va=i=>440*Math.pow(2,(i-69)/12),ya=class{constructor(){this.ready=!1,this.musicOn=!0,this.sfxOn=!0,this.musicVol=.55,this.sfxVol=.8}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}try{let o=document.createElement("audio");o.setAttribute("x-webkit-airplay","deny"),o.preload="auto",o.loop=!0,o.src=W_(),o.play().catch(()=>{}),this.unmute=o}catch{}let t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createDynamicsCompressor(),this.master.threshold.value=-14,this.master.ratio.value=3,this.master.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicOn?this.musicVol:0,this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxOn?this.sfxVol:0,this.musicBus.connect(this.master),this.sfxBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=G_(e,5.5,2.6),this.revGain=e.createGain(),this.revGain.gain.value=.9,this.reverb.connect(this.revGain),this.revGain.connect(this.musicBus),this.dry=e.createGain(),this.dry.gain.value=.5,this.dry.connect(this.musicBus),this.dl=e.createDelay(2),this.dr=e.createDelay(2),this.dl.delayTime.value=.62,this.dr.delayTime.value=.93,this.fb=e.createGain(),this.fb.gain.value=.38;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=2600;let s=e.createChannelMerger(2);this.delayIn=e.createGain(),this.delayIn.connect(this.dl),this.dl.connect(n),n.connect(this.dr),this.dr.connect(this.fb),this.fb.connect(this.dl),this.dl.connect(s,0,0),this.dr.connect(s,0,1);let r=e.createGain();r.gain.value=.35,s.connect(r),r.connect(this.reverb),r.connect(this.musicBus),this.noise=ud(e,4,!1),this.pink=ud(e,6,!0),this.initWind(),this.initRover(),this.initHeli(),this.ready=!0,this.nextChord=e.currentTime+.3,this.nextBell=e.currentTime+3,this.chordI=0,this.droneStart()}setMusic(t,e){this.musicOn=t,e!==void 0&&(this.musicVol=e),this.ctx&&this.musicBus.gain.setTargetAtTime(t?this.musicVol:0,this.ctx.currentTime,.3)}setSfx(t,e){this.sfxOn=t,e!==void 0&&(this.sfxVol=e),this.ctx&&this.sfxBus.gain.setTargetAtTime(t?this.sfxVol:0,this.ctx.currentTime,.1)}droneStart(){let t=this.ctx,e=t.createGain();e.gain.value=0,e.gain.setTargetAtTime(.11,t.currentTime,4);let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=220;for(let[o,a]of[[38,-4],[38,5],[45,0]]){let c=t.createOscillator();c.type="sawtooth",c.frequency.value=va(o),c.detune.value=a,c.connect(n),c.start()}let s=t.createOscillator();s.frequency.value=.05;let r=t.createGain();r.gain.value=90,s.connect(r),r.connect(n.frequency),s.start(),n.connect(e),e.connect(this.dry),e.connect(this.reverb),this.drone=e}chord(t,e,n){let s=this.ctx;for(let r of t){let o=s.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.035,e+n*.35),o.gain.setTargetAtTime(0,e+n*.62,n*.18);let a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(400,e),a.frequency.linearRampToValueAtTime(1400+Math.random()*900,e+n*.5),a.frequency.linearRampToValueAtTime(500,e+n),a.Q.value=.7;for(let l of[-9,7]){let h=s.createOscillator();h.type="sawtooth",h.frequency.value=va(r),h.detune.value=l+(Math.random()-.5)*4,h.connect(a),h.start(e),h.stop(e+n*1.4)}let c=s.createStereoPanner?s.createStereoPanner():null;c?(c.pan.value=(Math.random()-.5)*.8,a.connect(o),o.connect(c),c.connect(this.dry),c.connect(this.reverb)):(a.connect(o),o.connect(this.dry),o.connect(this.reverb))}}bell(t,e,n){let s=this.ctx,r=s.createGain();r.gain.value=n;for(let[o,a,c]of[[1,1,2.6],[2.76,.35,1.2],[5.4,.12,.6],[2,.25,1.8]]){let l=s.createOscillator();l.type="sine",l.frequency.value=va(t)*o;let h=s.createGain();h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(a*.09,e+.008),h.gain.exponentialRampToValueAtTime(1e-4,e+c*1.6),l.connect(h),h.connect(r),l.start(e),l.stop(e+c*1.7)}r.connect(this.dry),r.connect(this.delayIn),r.connect(this.reverb)}musicTick(t){let e=this.ctx,n=e.currentTime,s=t==="night"?[[50,57,60,64,69],[46,53,57,62,65],[48,55,59,62,67],[45,52,57,60,64]]:[[50,57,62,64,69],[46,53,58,62,69],[53,60,64,67,72],[48,55,62,64,67]];for(;this.nextChord<n+.5;){let r=9+Math.random()*3;this.chord(s[this.chordI%s.length],this.nextChord,r),this.curChord=s[this.chordI%s.length],this.chordI++,this.nextChord+=r*.78}for(;this.nextBell<n+.5;){let r=[62,64,66,69,71,74,76,78,81],o=r[Math.floor(Math.random()*r.length)];this.bell(o,this.nextBell,.5+Math.random()*.5),Math.random()<.35&&this.bell(o+(Math.random()<.5?7:12),this.nextBell+.42,.35),this.nextBell+=2.2+Math.random()*5.5}}loopNoise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(),e}initWind(){let t=this.ctx,e=this.loopNoise(this.pink),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=320,n.Q.value=.6;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=900;let r=t.createGain();r.gain.value=.25,e.connect(n),n.connect(s),s.connect(r),r.connect(this.sfxBus),this.wind={bp:n,g:r,lvl:.3,tgt:.3,t:0}}initRover(){let t=this.ctx,e=t.createOscillator();e.type="sawtooth",e.frequency.value=140;let n=t.createOscillator();n.type="square",n.frequency.value=280;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=t.createGain();r.gain.value=0;let o=t.createGain();o.gain.value=.25,e.connect(s),n.connect(o),o.connect(s),s.connect(r),r.connect(this.sfxBus),e.start(),n.start();let a=this.loopNoise(this.noise),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=900,c.Q.value=1.2;let l=t.createGain();l.gain.value=0,a.connect(c),c.connect(l),l.connect(this.sfxBus),this.rov={o:e,o2:n,mg:r,ng:l,nf:c,crunchT:0}}initHeli(){let t=this.ctx,e=t.createOscillator();e.type="sawtooth",e.frequency.value=84.6;let n=t.createOscillator();n.type="triangle",n.frequency.value=169;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=600;let r=t.createGain();r.gain.value=0,e.connect(s),n.connect(s),s.connect(r);let o=t.createStereoPanner?t.createStereoPanner():null;o?(r.connect(o),o.connect(this.sfxBus)):r.connect(this.sfxBus),e.start(),n.start();let a=this.loopNoise(this.noise),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=420,c.Q.value=.8;let l=t.createGain();l.gain.value=0,a.connect(c),c.connect(l),o?l.connect(o):l.connect(this.sfxBus),this.heli={o:e,o2:n,am:r,ng:l,pan:o}}update(t,e){if(!this.ready)return;let n=this.ctx,s=n.currentTime;this.musicOn&&this.musicTick(e.night?"night":"day");let r=this.wind;r.t-=t,r.t<0&&(r.t=1.5+Math.random()*4,r.tgt=.12+Math.random()*.4),r.lvl+=(r.tgt-r.lvl)*t*.5,r.g.gain.setTargetAtTime(r.lvl*(e.heliNear?.6:1),s,.3),r.bp.frequency.setTargetAtTime(220+r.lvl*500,s,.5);let o=this.rov,a=Math.min(1,e.roverSpeed),c=e.roverAudible;o.o.frequency.setTargetAtTime(110+a*160+e.steerMotor*60,s,.1),o.o2.frequency.setTargetAtTime(220+a*330+e.steerMotor*90,s,.1),o.mg.gain.setTargetAtTime((a*.05+e.steerMotor*.035)*c,s,.08),o.ng.gain.setTargetAtTime(a*.12*c*(1+e.slip),s,.05),o.nf.frequency.setTargetAtTime(600+Math.random()*900,s,.02);let l=this.heli,h=e.heliRpm;l.o.frequency.setTargetAtTime(84.6*Math.max(.05,h),s,.1),l.o2.frequency.setTargetAtTime(169.2*Math.max(.05,h),s,.1);let u=h*e.heliGain;l.am.gain.setTargetAtTime(u*.16,s,.1),l.ng.gain.setTargetAtTime(u*.08,s,.1),l.pan&&l.pan.pan.setTargetAtTime(e.heliPan,s,.1)}laserClick(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;let s=t.createBiquadFilter();s.type="highpass",s.frequency.value=1200;let r=t.createGain();r.gain.setValueAtTime(.5,e),r.gain.exponentialRampToValueAtTime(.001,e+.03),n.connect(s),s.connect(r),r.connect(this.sfxBus),n.start(e,Math.random()*3,.04)}drill(t){if(!this.ready)return;let e=this.ctx,n=e.currentTime;if(t&&!this.drillN){let s=e.createOscillator();s.type="square",s.frequency.value=55;let r=e.createOscillator();r.frequency.value=28;let o=e.createGain();o.gain.value=.5;let a=e.createGain();a.gain.value=0,r.connect(o),o.connect(a.gain);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=500;let l=e.createBufferSource();l.buffer=this.noise,l.loop=!0;let h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=1400;let u=e.createGain();u.gain.value=.06,s.connect(c),c.connect(a),l.connect(h),h.connect(u),u.connect(a);let d=e.createGain();d.gain.value=0,d.gain.setTargetAtTime(.5,n,.1),a.connect(d),d.connect(this.sfxBus),s.start(),r.start(),l.start(),this.drillN={o:s,lfo:r,n:l,out:d}}else if(!t&&this.drillN){let s=this.drillN;this.drillN=null,s.out.gain.setTargetAtTime(0,n,.08),setTimeout(()=>{try{s.o.stop(),s.lfo.stop(),s.n.stop()}catch{}},600)}}chime(t){if(!this.ready)return;let e=this.ctx.currentTime+.02,n={discover:[74,78,81],scan:[69,74],sample:[62,69,74,78],warn:[57,56],land:[74,69],ui:[81]};(n[t]||n.ui).forEach((r,o)=>{let a=this.ctx.createOscillator();a.type=t==="warn"?"square":"sine",a.frequency.value=va(r);let c=this.ctx.createGain();c.gain.setValueAtTime(0,e+o*.11),c.gain.linearRampToValueAtTime(t==="warn"?.04:.12,e+o*.11+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+o*.11+.5),a.connect(c),c.connect(this.sfxBus),a.start(e+o*.11),a.stop(e+o*.11+.6)})}thump(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createOscillator();n.frequency.setValueAtTime(90,e),n.frequency.exponentialRampToValueAtTime(35,e+.25);let s=t.createGain();s.gain.setValueAtTime(.4,e),s.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(s),s.connect(this.sfxBus),n.start(e),n.stop(e+.35)}};var mt=i=>document.getElementById(i),Fs="ontouchstart"in window||navigator.maxTouchPoints>0,X_=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform);Fs&&document.body.classList.add("touch");fetch("version.txt",{cache:"no-store"}).then(i=>i.text()).then(i=>{i=i.trim();let t=localStorage.getItem("mr.ver");localStorage.setItem("mr.ver",i),t&&t!==i&&!sessionStorage.getItem("mr.reloaded")&&(sessionStorage.setItem("mr.reloaded","1"),window.caches?caches.keys().then(e=>Promise.all(e.map(n=>caches.delete(n)))).then(()=>location.reload()):location.reload())}).catch(()=>{});var $t=Object.assign({q:X_?"mid":"high",music:!0,musicV:.55,sfx:!0,sfxV:.8,speed:"game",time:"1"},JSON.parse(localStorage.getItem("mr.settings")||"{}")),qi=()=>localStorage.setItem("mr.settings",JSON.stringify($t)),Kn=mt("c"),en;try{en=new sr({canvas:Kn,antialias:$t.q!=="low",powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch(i){throw mt("loadtxt").textContent="\u7121\u6CD5\u555F\u52D5 3D \u7E6A\u5716\uFF08WebGL\uFF09\u3002\u8ACB\u66F4\u65B0\u700F\u89BD\u5668\u6216\u6539\u7528\u5176\u4ED6\u700F\u89BD\u5668\u3002",i}window.APP_READY=!0;var q_={low:1,mid:1.5,high:2}[$t.q]||1.5;en.setPixelRatio(Math.min(window.devicePixelRatio||1,q_));en.outputColorSpace=Me;en.toneMapping=sl;en.shadowMap.enabled=$t.q!=="low";en.shadowMap.type=il;var nn=new rr,Lt=new Qe(60,1,.05,6e4);function Nl(){let i=window.innerWidth,t=window.innerHeight;en.setSize(i,t,!1),Lt.aspect=i/t,Lt.updateProjectionMatrix(),Ns&&(Ns.setScale(t*en.getPixelRatio()),gd.mat.uniforms.uScale.value=t*en.getPixelRatio()*.8)}var Y_=new ca(nn,$t.q!=="high"),ba=new ra(nn,en),Xi=new aa(nn,$t.q!=="high"),gn=new _a(nn),wa={rocks:Xi,base:(i,t)=>ie(i,t,1),surface(i,t){let e=ie(i,t,1);return e=Xi.surface(i,t,e),gn.surface(i,t,e)},sand(i,t){let e=i-le.x,n=t-le.z;return ze(le.r*.85,le.r*.35,Math.sqrt(e*e+n*n))},slope(i,t){let n=ie(i+.4,t,1)-ie(i-.4,t,1),s=ie(i,t+.4,1)-ie(i,t-.4,1);return Math.atan(Math.hypot(n,s)/(2*.4))},obstacle:(i,t,e)=>gn.obstacle(i,t,e)},K=new ua(nn,wa),md=[];(function(){let t=new rr,e=new zi(10,32,16),n=[],s=e.attributes.position;for(let l=0;l<s.count;l++){let h=s.getY(l)/10,u;h>0?u=new Ut().lerpColors(new Ut(.85,.6,.42),new Ut(.45,.28,.17),Math.pow(h,.6)):u=new Ut().lerpColors(new Ut(.55,.36,.24),new Ut(.3,.18,.11),Math.min(1,-h*3)),n.push(u.r,u.g,u.b)}e.setAttribute("color",new ee(n,3)),t.add(new Jt(e,new Ln({vertexColors:!0,side:Fe})));let r=new Jt(new zi(.6,8,8),new Ln({color:new Ut(6,5.6,5)}));r.position.set(4,7,-3),t.add(r);let a=new ws(en).fromScene(t,.02).texture,c=gi();for(let l in c)c[l].envMap=a,md.push(c[l])})();var ct=new da(nn,wa),Ns=new fa(nn,$t.q!=="high"),gd=new pa(nn,$t.q!=="high"),Z_=new ma(nn),dd=new ga(nn,$t.q==="low"?800:1600),xd=new xa(nn),we=new ya;Nl();window.addEventListener("resize",Nl);var Os=new Jt(new mn(.15,.15,60,8,1,!0),new Ln({color:8257418,transparent:!0,opacity:.35,depthWrite:!1,fog:!1}));Os.geometry.translate(0,30,0);Os.visible=!1;nn.add(Os);var F={active:"rover",camMode:0,solT:.42,sol:1,score:0,tubes:0,path:[],waypoint:null,scan:null,core:null,started:!1,timeScale:+$t.time},Ol=38,J_=["\u8FFD\u8E64\u93E1\u982D","Mastcam-Z \u6845\u6746\u76F8\u6A5F","\u524D\u65B9\u907F\u969C\u76F8\u6A5F Hazcam","\u96FB\u5F71\u93E1\u982D"],$_=["\u8FFD\u8E64\u93E1\u982D","RTE \u5F69\u8272\u76F8\u6A5F","\u5C0E\u822A\u76F8\u6A5F\uFF08\u4E0B\u8996\u9ED1\u767D\uFF09","\u96FB\u5F71\u93E1\u982D"],Pt={yaw:0,pitch:.28,dist:10,tYaw:0,tPitch:.28,tDist:10,lookYaw:0,lookPitch:-.05,fov:45,lastUser:-10,cine:0};function K_(){K.place(0,22,Math.PI);let i=gn.get("wright");ct.place(i.x,i.z,.6)}K_();function Fl(){if(!F.started)return;let i={v:1,rover:[K.pos.x,K.pos.z,K.heading,K.odo],heli:[ct.pos.x,ct.pos.z,ct.yaw,ct.battery,ct.flights,ct.damaged?1:0],solT:F.solT,sol:F.sol,score:F.score,tubes:F.tubes,path:F.path.slice(-3e3),t:gn.list.map(t=>[t.id,t.discovered?1:0,t.scanned?1:0,t.sampled?1:0,t.visited?1:0]),active:F.active,wp:F.waypoint};try{localStorage.setItem("mr.save",JSON.stringify(i))}catch{}}function Q_(){let i=JSON.parse(localStorage.getItem("mr.save")||"null");if(!i)return!1;K.place(i.rover[0],i.rover[1],i.rover[2]),K.odo=i.rover[3]||0,ct.place(i.heli[0],i.heli[1],i.heli[2]),ct.battery=i.heli[3],ct.flights=i.heli[4],ct.damaged=!!i.heli[5],F.solT=i.solT,F.sol=i.sol,F.score=i.score,F.tubes=i.tubes,F.path=i.path||[],F.waypoint=i.wp||null;for(let[t,e,n,s,r]of i.t){let o=gn.get(t);o&&(o.discovered=!!e,o.scanned=!!n,o.sampled=!!s,o.visited=!!r)}return i.active==="heli"&&(F.active="heli"),!0}setInterval(Fl,8e3);window.addEventListener("pagehide",Fl);function ue(i,t){let e=document.createElement("div");for(e.className="toast",e.textContent=i,mt("toasts").appendChild(e),setTimeout(()=>{e.style.opacity="0"},t||4200),setTimeout(()=>e.remove(),(t||4200)+700);mt("toasts").children.length>(Fs?2:4);)mt("toasts").firstChild.remove()}function Qn(i){document.querySelectorAll(".modal").forEach(t=>t.classList.add("hidden")),mt(i).classList.remove("hidden"),F.modal=i}function Cr(){document.querySelectorAll(".modal").forEach(i=>i.classList.add("hidden")),F.modal=null}document.querySelectorAll("[data-close]").forEach(i=>i.addEventListener("click",Cr));document.querySelectorAll(".modal").forEach(i=>i.addEventListener("click",t=>{t.target===i&&Cr()}));function Pr(i,t){mt("cTitle").textContent=i.name,mt("cEn").textContent=i.en||"",mt("cInfo").textContent=i.info;let e=mt("cSpec");i.spec&&i.scanned?(e.classList.remove("hidden"),j_(e,i.spec)):e.classList.add("hidden");let n="";i.kind==="rock"&&(n=i.scanned?"\u2713 \u5DF2\u5B8C\u6210 SuperCam \u5149\u8B5C\u5206\u6790":"\u5C1A\u672A\u5206\u6790\uFF1A\u9760\u8FD1\u5230 10 m \u5167\u6309 F\uFF08\u6216\u300C\u96F7\u5C04\u300D\uFF09",n+=i.sampled?"\u3000\u2713 \u5DF2\u53D6\u5F97\u5CA9\u82AF\u6A23\u672C\u300C"+i.sample+"\u300D":"\u3000\u5C1A\u672A\u53D6\u6A23\uFF1A\u8CBC\u8FD1\u4E26\u505C\u8ECA\u5F8C\u6309 G\uFF08\u6216\u300C\u53D6\u6A23\u300D\uFF09"),t&&(n=t+(n?"\u3000"+n:"")),mt("cFoot").textContent=n,Qn("card")}function j_(i,t){let e=i.getContext("2d"),n=i.width,s=i.height;e.clearRect(0,0,n,s),e.fillStyle="rgba(255,255,255,0.04)",e.fillRect(0,0,n,s);let r={SiO2:[[288,1],[251,.6]],FeO:[[259,.7],[273,.5],[404,.4],[438,.35]],MgO:[[280,.9],[285,.8],[518,.3]],CaO:[[393,.9],[397,.8],[422,.5]],Al2O3:[[309,.6],[394,.5],[396,.6]],Na2O:[[589,1],[590,.9]],TiO2:[[334,.5],[336,.6]],SO3:[[545,.3],[921,.4]],P2O5:[[253,.3],[255,.4]],K2O:[[766,.7],[770,.6]]},o=240,a=860,c=d=>40+(d-o)/(a-o)*(n-60);e.strokeStyle="rgba(255,210,170,0.35)",e.lineWidth=1,e.beginPath(),e.moveTo(40,s-28),e.lineTo(n-20,s-28),e.stroke(),e.fillStyle="#d8b896",e.font="12px sans-serif";for(let d=300;d<=800;d+=100)e.fillText(d+" nm",c(d)-16,s-10);e.fillText("SuperCam \u96F7\u5C04\u8A98\u5C0E\u64CA\u7A7F\u5149\u8B5C\uFF08\u793A\u610F\uFF09",44,16);let l=new Float32Array(n);for(let d in t){let f=t[d]/50;for(let[g,_]of r[d]||[]){let m=c(g);for(let p=Math.max(0,Math.floor(m-20));p<Math.min(n,m+20);p++)l[p]+=_*f*Math.exp(-Math.pow((p-m)/2.2,2))}}e.strokeStyle="#ffb36b",e.lineWidth=1.5,e.beginPath();for(let d=40;d<n-20;d++){let f=s-30-Math.min(1.2,l[d]+Math.random()*.01)*(s-70);d===40?e.moveTo(d,f):e.lineTo(d,f)}e.stroke();let h=n-175,u=24;e.fillStyle="rgba(20,10,6,0.6)",e.fillRect(h-8,u-14,170,18*Object.keys(t).length+10);for(let d in t)e.fillStyle="#ecd8c4",e.fillText(d,h,u+3),e.fillStyle="#c2672f",e.fillRect(h+48,u-6,t[d]*1.6,9),e.fillStyle="#ecd8c4",e.fillText(t[d]+"%",h+52+t[d]*1.6,u+3),u+=18}var se={x0:-1300,z0:-1050,size:2400,px:300},Ir=document.createElement("canvas");Ir.width=Ir.height=se.px;(function(){let t=Ir.getContext("2d"),e=t.createImageData(se.px,se.px),n=se.size/se.px,s=[0,0,0],r=new Float32Array((se.px+1)*(se.px+1));for(let o=0;o<=se.px;o++)for(let a=0;a<=se.px;a++)r[o*(se.px+1)+a]=ie(se.x0+a*n,se.z0+o*n,n);for(let o=0;o<se.px;o++)for(let a=0;a<se.px;a++){let c=r[o*(se.px+1)+a],l=r[o*(se.px+1)+a+1]-c,h=r[(o+1)*(se.px+1)+a]-c,u=de(.8-(l+h)*.18,.35,1.3);Sr(se.x0+a*n,se.z0+o*n,c,Math.min(1,Math.hypot(l,h)/n),s);let d=(o*se.px+a)*4;e.data[d]=s[0]*255*u,e.data[d+1]=s[1]*255*u,e.data[d+2]=s[2]*255*u,e.data[d+3]=255}t.putImageData(e,0,0)})();var _d=(i,t,e)=>[(i-se.x0)/se.size*e,(t-se.z0)/se.size*e];function tv(){let i=mt("mini"),t=i.getContext("2d"),e=i.width,n=F.active==="rover"?K.pos:ct.pos,s=700,r=e/s;t.save(),t.fillStyle="#2a170d",t.fillRect(0,0,e,e);let[o,a]=_d(n.x,n.z,se.px),c=s/se.size*se.px;t.imageSmoothingEnabled=!0,t.drawImage(Ir,o-c/2,a-c/2,c,c,0,0,e,e);let l=(h,u)=>[e/2+(h-n.x)*r,e/2+(u-n.z)*r];t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=2,t.beginPath(),F.path.forEach((h,u)=>{let[d,f]=l(h[0],h[1]);u?t.lineTo(d,f):t.moveTo(d,f)}),t.stroke(),vd(t,l,e,!1),t.restore()}function vd(i,t,e,n){for(let r of gn.list){if(!r.discovered)continue;let[o,a]=t(r.x,r.z);o<-10||a<-10||o>e+10||a>e+10||(i.fillStyle=r.kind==="rock"?r.sampled?"#8fe08a":"#ffe066":r.visited?"#8fe08a":"#ff9a4a",i.strokeStyle="#1a0d06",i.lineWidth=2,i.beginPath(),r.kind==="rock"?i.arc(o,a,n?6:5,0,6.3):i.rect(o-5,a-5,10,10),i.fill(),i.stroke(),n&&(i.fillStyle="#fff3e4",i.font="13px sans-serif",i.fillText(r.name,o+9,a+4)))}if(F.waypoint){let[r,o]=t(F.waypoint[0],F.waypoint[1]);i.strokeStyle="#7dff8a",i.lineWidth=2.5,i.beginPath(),i.arc(r,o,8,0,6.3),i.stroke(),i.beginPath(),i.moveTo(r-12,o),i.lineTo(r+12,o),i.moveTo(r,o-12),i.lineTo(r,o+12),i.stroke()}let s=(r,o,a,c)=>{let[l,h]=t(r.x,r.z);i.save(),i.translate(l,h),i.rotate(-o+Math.PI),i.fillStyle=a,i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-c),i.lineTo(c*.7,c*.8),i.lineTo(-c*.7,c*.8),i.closePath(),i.fill(),i.stroke(),i.restore()};s(K.pos,K.heading,"#ffffff",n?9:8),s(ct.pos,ct.yaw,"#6fd3ff",n?7:6)}function Nr(){let i=mt("bigmap"),t=i.getContext("2d"),e=i.width;t.drawImage(Ir,0,0,e,e);let n=(o,a)=>_d(o,a,e);t.strokeStyle="rgba(255,255,255,0.85)",t.lineWidth=2,t.beginPath(),F.path.forEach((o,a)=>{let[c,l]=n(o[0],o[1]);a?t.lineTo(c,l):t.moveTo(c,l)}),t.stroke(),t.fillStyle="#fff",t.fillRect(20,e-26,200/se.size*e,4),t.font="12px sans-serif",t.fillText("200 m",20,e-32),t.fillText("N \u2191",e-40,24),vd(t,n,e,!0);let s=mt("maplist"),r=gn.list.filter(o=>o.discovered);s.innerHTML="<b>\u5DF2\u767C\u73FE "+r.length+" / "+gn.list.length+"</b>";for(let o of r){let a=document.createElement("div");a.className="it"+((o.kind==="rock"?o.sampled:o.visited)?" done":"");let c=Math.round(Math.hypot(o.x-K.pos.x,o.z-K.pos.z));a.textContent=(o.kind==="rock"?"\u25CF ":"\u25A0 ")+o.name+"\u3000"+c+" m",a.addEventListener("click",()=>Pr(o)),s.appendChild(a)}}mt("bigmap").addEventListener("click",i=>{let t=i.target.getBoundingClientRect(),e=se.x0+(i.clientX-t.left)/t.width*se.size,n=se.z0+(i.clientY-t.top)/t.height*se.size;F.waypoint&&Math.hypot(F.waypoint[0]-e,F.waypoint[1]-n)<30?F.waypoint=null:F.waypoint=[e,n],Nr()});var Ue={},Dn={x:0,y:0,id:null},Ea={up:!1,down:!1};window.addEventListener("keydown",i=>{if(i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="SELECT"))return;let t=i.key.toLowerCase();if(t==="tab"){i.preventDefault(),Ul();return}(t===" "||t.startsWith("arrow"))&&i.preventDefault(),!Ue[t]&&(Ue[t]=!0,F.started&&(t==="escape"&&(F.modal?Cr():Qn("menu")),!(F.modal&&t!=="m")&&(t==="h"&&Ul(),t==="c"&&Td(),t==="f"&&Bl(),t==="g"&&kl(),t==="m"&&(F.modal==="map"?Cr():(Qn("map"),Nr())),t==="p"&&Ad(),t==="i"&&Hl())))});window.addEventListener("keyup",i=>{Ue[i.key.toLowerCase()]=!1});window.addEventListener("blur",()=>{for(let i in Ue)Ue[i]=!1});var _i=new Map,Rr=0;Kn.addEventListener("pointerdown",i=>{if(Kn.setPointerCapture(i.pointerId),_i.set(i.pointerId,{x:i.clientX,y:i.clientY}),_i.size===2){let[t,e]=[..._i.values()];Rr=Math.hypot(t.x-e.x,t.y-e.y)}Ta()});Kn.addEventListener("pointermove",i=>{let t=_i.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,_i.size===2){let[s,r]=[..._i.values()],o=Math.hypot(s.x-r.x,s.y-r.y);Rr&&Md((Rr-o)*.01),Rr=o;return}ev(e,n)});var yd=i=>{_i.delete(i.pointerId),_i.size<2&&(Rr=0)};Kn.addEventListener("pointerup",yd);Kn.addEventListener("pointercancel",yd);Kn.addEventListener("wheel",i=>{i.preventDefault(),Md(i.deltaY*.0015)},{passive:!1});function ev(i,t){Pt.lastUser=performance.now()/1e3;let e=Lr(),n=e?.0035*(Pt.fov/50):.005;e?(Pt.lookYaw-=i*n,Pt.lookPitch=de(Pt.lookPitch-t*n,-1.3,.9)):(Pt.tYaw-=i*n,Pt.tPitch=de(Pt.tPitch+t*n,-.15,1.45))}function Md(i){Lr()?F.active==="rover"&&F.camMode===1&&(Pt.fov=de(Pt.fov*(1+i*2),6,48)):Pt.tDist=de(Pt.tDist*(1+i*2),F.active==="heli"?1.5:4,80)}function Lr(){return F.camMode===1||F.camMode===2}var Or=mt("joy"),Sd=mt("knob");Or.addEventListener("touchstart",i=>{i.preventDefault();let t=i.changedTouches[0];Dn.id=t.identifier,Ed(t),Ta()},{passive:!1});Or.addEventListener("touchmove",i=>{i.preventDefault();for(let t of i.changedTouches)t.identifier===Dn.id&&Ed(t)},{passive:!1});var bd=i=>{for(let t of i.changedTouches)t.identifier===Dn.id&&(Dn.id=null,Dn.x=Dn.y=0,Sd.style.transform="")};Or.addEventListener("touchend",bd);Or.addEventListener("touchcancel",bd);function Ed(i){let t=Or.getBoundingClientRect(),e=(i.clientX-(t.left+t.width/2))/(t.width/2),n=(i.clientY-(t.top+t.height/2))/(t.height/2),s=Math.hypot(e,n);s>1&&(e/=s,n/=s),Dn.x=e,Dn.y=n,Sd.style.transform="translate("+e*40+"px,"+n*40+"px)"}function wd(i,t){let e=s=>{s.preventDefault(),Ea[t]=!0,Ta()},n=s=>{s.preventDefault(),Ea[t]=!1};i.addEventListener("touchstart",e,{passive:!1}),i.addEventListener("touchend",n),i.addEventListener("touchcancel",n),i.addEventListener("mousedown",e),i.addEventListener("mouseup",n),i.addEventListener("mouseleave",n)}wd(mt("bUp"),"up");wd(mt("bDown"),"down");var vi=(i,t)=>{i.addEventListener("touchend",e=>{e.preventDefault(),Ta(),t()}),i.addEventListener("click",e=>{(!e.sourceCapabilities||!e.sourceCapabilities.firesTouchEvents)&&t()})};vi(mt("bScan"),()=>Bl());vi(mt("bCore"),()=>kl());vi(mt("bInfo"),()=>Hl());vi(mt("bSwitch"),()=>Ul());vi(mt("bCam"),()=>Td());vi(mt("bMap"),()=>{Qn("map"),Nr()});vi(mt("bPhoto"),()=>Ad());vi(mt("bMenu"),()=>Qn("menu"));mt("mini").addEventListener("click",()=>{Qn("map"),Nr()});mt("prompt").addEventListener("click",()=>{F.promptAction&&F.promptAction()});function Ta(){F.started&&we.start()}function nv(){mt("sMusic").checked=$t.music,mt("sMusicV").value=$t.musicV,mt("sSfx").checked=$t.sfx,mt("sSfxV").value=$t.sfxV,mt("sQ").value=$t.q,mt("sSpeed").value=$t.speed,mt("sTime").value=$t.time,K.realSpeed=$t.speed==="real",F.timeScale=+$t.time}nv();mt("sMusic").addEventListener("change",i=>{$t.music=i.target.checked,we.setMusic($t.music),qi()});mt("sMusicV").addEventListener("input",i=>{$t.musicV=+i.target.value,we.setMusic($t.music,$t.musicV),qi()});mt("sSfx").addEventListener("change",i=>{$t.sfx=i.target.checked,we.setSfx($t.sfx),qi()});mt("sSfxV").addEventListener("input",i=>{$t.sfxV=+i.target.value,we.setSfx($t.sfx,$t.sfxV),qi()});mt("sQ").addEventListener("change",i=>{$t.q=i.target.value,qi(),Fl(),ue("\u756B\u8CEA\u8A2D\u5B9A\u6703\u5728\u91CD\u65B0\u8F09\u5165\u5F8C\u5957\u7528"),setTimeout(()=>location.reload(),600)});mt("sSpeed").addEventListener("change",i=>{$t.speed=i.target.value,K.realSpeed=$t.speed==="real",qi(),ue(K.realSpeed?"\u771F\u5BE6\u901F\u5EA6\uFF1A\u6BC5\u529B\u865F\u6700\u5FEB\u6BCF\u79D2 4.2 \u516C\u5206\uFF0C\u6BCF\u5C0F\u6642\u7D04 152 \u516C\u5C3A":"\u904A\u6232\u901F\u5EA6\uFF1A\u6BCF\u79D2 1.5 \u516C\u5C3A")});mt("sTime").addEventListener("change",i=>{$t.time=i.target.value,F.timeScale=+$t.time,qi()});document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{F.solT=+i.dataset.t}));mt("bRedeploy").addEventListener("click",()=>{let i=Math.cos(K.heading),t=Math.sin(K.heading);ct.place(K.pos.x+i*4-t*2,K.pos.z-t*4-i*2,K.heading),ct.battery=1,Cr(),ue("\u6A5F\u667A\u865F\u5DF2\u91CD\u65B0\u90E8\u7F72\u5728\u6BC5\u529B\u865F\u65C1\u908A")});mt("bHelp").addEventListener("click",()=>Qn("help"));mt("bAbout").addEventListener("click",()=>Qn("about"));mt("bReset").addEventListener("click",()=>{confirm("\u78BA\u5B9A\u8981\u6E05\u9664\u9032\u5EA6\uFF0C\u91CD\u65B0\u958B\u59CB\u4EFB\u52D9\u55CE\uFF1F")&&(localStorage.removeItem("mr.save"),location.reload())});function Ul(){F.scan||F.core||(F.active=F.active==="rover"?"heli":"rover",F.camMode=0,Pt.tDist=F.active==="heli"?6:10,Pt.tPitch=.3,mt("bSwitch").textContent=F.active==="rover"?"\u{1F681}":"\u{1F699}",ue(F.active==="heli"?"\u5207\u63DB\u5230\u6A5F\u667A\u865F\u76F4\u5347\u6A5F\u3002\u6309\u4F4F\u7A7A\u767D\u9375\uFF08\u6216\u300C\u4E0A\u5347\u300D\uFF09\u8D77\u98DB":"\u5207\u63DB\u5230\u6BC5\u529B\u865F\u63A2\u6E2C\u8ECA"),we.chime("ui"))}function Td(){F.camMode=(F.camMode+1)%4,Pt.fov=45,Pt.lookYaw=0,Pt.lookPitch=F.active==="heli"&&F.camMode===1?-.35:-.08,zl()}function zl(){mt("camlabel").textContent=(F.active==="rover"?J_:$_)[F.camMode],Kn.style.filter=F.active==="heli"&&F.camMode===2?"grayscale(1) contrast(1.15)":"",mt("reticle").style.display=F.active==="rover"&&F.camMode===1?"block":"none"}function Ad(){en.render(nn,Lt),Kn.toBlob(t=>{if(!t)return;let e=document.createElement("a"),n=new Date;e.download="mars-sol"+F.sol+"-"+n.getHours()+n.getMinutes()+n.getSeconds()+".png",e.href=URL.createObjectURL(t),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)});let i=mt("flash")||(()=>{let t=document.createElement("div");return t.id="flash",document.body.appendChild(t),t})();i.style.transition="none",i.style.opacity="0.7",requestAnimationFrame(()=>{i.style.transition="opacity .4s",i.style.opacity="0"}),ue("\u5DF2\u62CD\u7167\u5B58\u6A94")}function Ur(i,t,e){let n=null,s=i,r=e||K.pos;for(let o of gn.list){if(t&&o.kind!==t)continue;let a=Math.hypot(o.x-r.x,o.z-r.z);a<s&&(s=a,n=o)}return n?{t:n,d:s}:null}function Dr(i,t,e){let s=Math.atan2(i-K.pos.x,t-K.pos.z)-K.heading;return s=Math.atan2(Math.sin(s),Math.cos(s)),Math.abs(s)<e}var fd=["Bellegarde","Quartier","Issole","Coulettes","Robine","Malay","Hahonih","Atsah","Swift Run","Skyland","Berea","Amalik","Lefroy Bay","Pilot Mountain","Pelican Point","Mageik","Shuyak","Kukaklek","Silver Mountain","Bunsen Peak"];function Bl(){if(!F.started||F.scan||F.core)return;if(F.active!=="rover"){ue("\u96F7\u5C04\u5149\u8B5C\u5100 SuperCam \u88DD\u5728\u6BC5\u529B\u865F\u7684\u6845\u6746\u4E0A\uFF0C\u8ACB\u5148\u5207\u63DB\u5230\u6BC5\u529B\u865F");return}let i=null,t=null,e=Ur(11,"rock");if(e&&Dr(e.t.x,e.t.z,1.2))i=e.t,t=new C(e.t.x,e.t.top-.1,e.t.z);else{let n=Xi.near(K.pos.x,K.pos.z,9,[]),s=null,r=1e9;for(let l of n){if(l.r<.12)continue;let h=Math.hypot(l.x-K.pos.x,l.z-K.pos.z);h>2.2&&h<r&&Dr(l.x,l.z,1)&&(r=h,s=l)}if(!s){ue("\u524D\u65B9 10 m \u5167\u6C92\u6709\u9069\u5408\u5206\u6790\u7684\u5CA9\u77F3"),we.chime("warn");return}if(s.scanned){ue("\u9019\u584A\u5CA9\u77F3\u5DF2\u7D93\u5206\u6790\u904E\u4E86");return}t=new C(s.x,s.y+s.r*s.sy*.7,s.z),s.scanned=!0;let o=fd[Math.floor(Math.abs(s.x*7+s.z*13)%fd.length)],a=wa.sand(s.x,s.z)>.3?"ol":s.type===2?"sed":"bas",c={bas:{name:"\u7384\u6B66\u5CA9",spec:{SiO2:47,FeO:18,MgO:8,CaO:8,Al2O3:10,Na2O:3},info:"\u6697\u8272\u3001\u7D30\u7C92\u7684\u706B\u6210\u5CA9\uFF0C\u7531\u7194\u5CA9\u51B7\u537B\u5F62\u6210\uFF0C\u662F\u706B\u661F\u8868\u9762\u6700\u5E38\u898B\u7684\u5CA9\u77F3\u3002"},ol:{name:"\u6A44\u6B16\u77F3\u5CA9",spec:{SiO2:41,FeO:21,MgO:22,CaO:4,Al2O3:5,Na2O:1},info:"\u5BCC\u542B\u7DA0\u8272\u6A44\u6B16\u77F3\u7684\u5CA9\u77F3\u3002\u6A44\u6B16\u77F3\u9047\u6C34\u6703\u8B8A\u8CEA\uFF0C\u7559\u5B58\u4E0B\u4F86\u4EE3\u8868\u9019\u88E1\u5F8C\u4F86\u6C92\u6709\u9577\u671F\u6D78\u6C34\u3002"},sed:{name:"\u6C89\u7A4D\u5CA9",spec:{SiO2:40,FeO:15,MgO:10,CaO:6,Al2O3:8,SO3:11},info:"\u4E00\u5C64\u5C64\u7684\u7D30\u7C92\u6C89\u7A4D\u5CA9\uFF0C\u542B\u786B\u9178\u9E7D\uFF0C\u53EF\u80FD\u662F\u53E4\u4EE3\u6E56\u6C34\u84B8\u767C\u5F8C\u7559\u4E0B\u7684\u3002"}}[a];i={generic:!0,kind:"rock",name:o+"\uFF08"+c.name+"\uFF09",en:"unnamed target",info:c.info,spec:c.spec,scanned:!1}}F.scan={t:0,target:i,point:t,shots:0},ue("SuperCam \u96F7\u5C04\u958B\u59CB\u5206\u6790\uFF1A"+i.name.split("\uFF08")[0])}function kl(){if(!F.started||F.scan||F.core)return;if(F.active!=="rover"){ue("\u947D\u53D6\u5CA9\u82AF\u8981\u7528\u6BC5\u529B\u865F\u7684\u6A5F\u68B0\u624B\u81C2\uFF0C\u8ACB\u5148\u5207\u63DB\u5230\u6BC5\u529B\u865F");return}if(F.tubes>=Ol){ue("\u6A23\u672C\u7BA1\u5DF2\u7D93\u7528\u5B8C\u4E86");return}let i=Ur(3.6,"rock");if(!i||!Dr(i.t.x,i.t.z,.75)){ue("\u8981\u53D6\u6A23\u8ACB\u628A\u8ECA\u982D\u5C0D\u6E96\u76EE\u6A19\u5CA9\u77F3\uFF0C\u958B\u5230 3 \u516C\u5C3A\u5167\uFF08\u904A\u6232\u4E2D\u53EA\u6709\u547D\u540D\u5CA9\u77F3\u53EF\u4EE5\u53D6\u6A23\uFF09"),we.chime("warn");return}if(Math.abs(K.v)>.02){ue("\u53D6\u6A23\u524D\u8981\u5148\u505C\u8ECA");return}if(i.t.sampled){ue("\u9019\u584A\u5CA9\u77F3\u5DF2\u7D93\u53D6\u904E\u6A23\u672C\u4E86");return}F.core={t:0,target:i.t,phase:"deploy"};let t=new C(i.t.x,i.t.top,i.t.z);K.worldToBody(t,K.armTarget),K.armWant=!0,ue("\u6A5F\u68B0\u624B\u81C2\u5C55\u958B\uFF0C\u6E96\u5099\u947D\u53D6\u5CA9\u82AF")}function Hl(){let i=Ur(F.active==="heli"?40:30,null,F.active==="heli"?ct.pos:K.pos);i?(i.t.discovered=!0,Pr(i.t)):(Qn("map"),Nr())}function iv(i){if(F.scan){let t=F.scan;t.t+=i;let e=new C;K.eye.getWorldPosition(e);let n=t.point.clone().sub(e),s=Math.atan2(n.x,n.z)-K.heading;s=Math.atan2(Math.sin(s),Math.cos(s));let r=Math.atan2(n.y,Math.hypot(n.x,n.z));if(K.aimMast(s,r,i),t.t>1&&t.t<3.6&&(t.next=(t.next||0)-i,t.next<=0&&(t.next=.1,xd.flash(t.point.clone().add(new C((Math.random()-.5)*.04,0,(Math.random()-.5)*.04))),we.laserClick())),Ma(Math.min(1,t.t/4),"SuperCam \u96F7\u5C04\u5206\u6790\u4E2D\u2026"),t.t>4){Ma(0);let o=t.target;F.scan=null,o.scanned||(o.scanned=!0,F.score+=o.generic?5:30),we.chime("scan"),Pr(o,"\u5206\u6790\u5B8C\u6210\uFF01")}}if(F.core){let t=F.core;if(t.t+=i,t.phase==="deploy"&&K.armT>.99&&(t.phase="drill",t.t=0,K.drilling=!0,we.drill(!0)),t.phase==="drill"){if(Ma(Math.min(1,t.t/6),t.t<2.5?"\u7814\u78E8\u5CA9\u77F3\u8868\u9762\u2026":"\u947D\u53D6\u5CA9\u82AF\u4E2D\u2026"),Math.random()<i*20){let e=new C;K.arm.bit.getWorldPosition(e),Ns.emit(e.x,e.y-.05,e.z,(Math.random()-.5)*.4,.2+Math.random()*.3,(Math.random()-.5)*.4,.12,1.5,.6,1.2)}t.t>6&&(t.phase="stow",K.drilling=!1,we.drill(!1),K.armWant=!1,Ma(0))}if(t.phase==="stow"&&K.armT<.01){let e=t.target;F.core=null,e.sampled=!0,F.tubes++,F.score+=60,we.chime("sample"),ue("\u53D6\u5F97\u6A23\u672C\u300C"+e.sample+"\u300D\uFF01\u6A23\u672C\u7BA1 "+F.tubes+" / "+Ol,6e3),Pr(e,"\u5CA9\u82AF\u5DF2\u5BC6\u5C01\u4FDD\u5B58\u3002")}}else F.scan||(K.armWant=!1)}function Ma(i,t){let e=mt("progress");if(i<=0){e.style.display="none";return}e.style.display="block",mt("progbar").style.width=i*100+"%",mt("progtxt").textContent=t}function sv(){for(let i of gn.list){let t=Math.hypot(i.x-K.pos.x,i.z-K.pos.z),e=Math.hypot(i.x-ct.pos.x,i.z-ct.pos.z),n=ct.landed?20:Math.max(30,ct.agl*3);!i.discovered&&(t<55||e<n)&&(i.discovered=!0,F.score+=10,ue("\u767C\u73FE\u65B0\u5730\u9EDE\uFF1A"+i.name+(e<n&&t>=55?"\uFF08\u6A5F\u667A\u865F\u7A7A\u4E2D\u5075\u5BDF\uFF09":""),5e3),we.chime("discover")),i.discovered&&!i.visited&&i.kind==="landmark"&&(t<22||e<30&&!ct.landed&&ct.agl<40)&&(i.visited=!0,F.score+=20,ue("\u62B5\u9054\u300C"+i.name+"\u300D\uFF0C\u9EDE\u4E0B\u65B9\u63D0\u793A\u67E5\u770B\u8CC7\u6599",5e3))}}var rv=new C,Ds=new C;function Vl(i,t){let e=F.active==="rover",n=e?K:ct,s=rv.copy(e?K.root.position:ct.pos);if(s.y=e?K.bodyY+1.2:ct.pos.y+.3,Lt.fov+=((Lr()?Pt.fov:60)-Lt.fov)*Math.min(1,i*6),F.camMode===0||F.camMode===3){let r=e?K.heading:ct.yaw,o=t-Pt.lastUser>2.5;if(F.camMode===3)Pt.cine+=i*.08,Pt.tYaw=r+Math.PI+Math.sin(Pt.cine)*1.6,Pt.tPitch=.15+Math.sin(Pt.cine*.7)*.12,Pt.tDist=(e?9:5)+Math.sin(Pt.cine*.5)*3;else if(o&&(e?Math.abs(K.v)>.05||Math.abs(K.omega)>.02:Math.hypot(ct.vel.x,ct.vel.z)>.8)){let h=r+Math.PI-Pt.tYaw;h=Math.atan2(Math.sin(h),Math.cos(h)),Pt.tYaw+=h*Math.min(1,i*.8)}let a=Pt.tYaw-Pt.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),Pt.yaw+=a*Math.min(1,i*6),Pt.pitch+=(Pt.tPitch-Pt.pitch)*Math.min(1,i*6),Pt.dist+=(Pt.tDist-Pt.dist)*Math.min(1,i*5);let c=Math.cos(Pt.pitch);Lt.position.set(s.x+Math.sin(Pt.yaw)*c*Pt.dist,s.y+Math.sin(Pt.pitch)*Pt.dist,s.z+Math.cos(Pt.yaw)*c*Pt.dist);let l=ie(Lt.position.x,Lt.position.z,1)+.35;Lt.position.y<l&&(Lt.position.y=l),Lt.lookAt(s),e&&!F.scan&&K.aimMast(0,-.1,i)}else if(e)if(F.camMode===1)F.scan||K.aimMast(Pt.lookYaw,Pt.lookPitch,i),K.eye.getWorldPosition(Lt.position),Ds.set(0,0,1).applyQuaternion(K.eye.getWorldQuaternion(new rn)),Lt.lookAt(Ds.add(Lt.position));else{K.aimMast(0,-.1,i),K.hazcam.getWorldPosition(Lt.position);let r=K.body.getWorldQuaternion(new rn);Ds.set(Math.sin(Pt.lookYaw),-.35+Pt.lookPitch,Math.cos(Pt.lookYaw)).applyQuaternion(r),Lt.lookAt(Ds.add(Lt.position)),Lt.fov=100}else if((F.camMode===1?ct.eyeRTE:ct.eyeNav).getWorldPosition(Lt.position),F.camMode===1){let o=ct.tilt.getWorldQuaternion(new rn);Ds.set(Math.sin(Pt.lookYaw)*.9,-.42+Pt.lookPitch,Math.cos(Pt.lookYaw)*.9).applyQuaternion(o),Lt.up.set(0,1,0),Lt.lookAt(Ds.add(Lt.position))}else Lt.fov=60,Lt.up.set(Math.sin(ct.yaw),0,Math.cos(ct.yaw)),Lt.lookAt(Lt.position.x,Lt.position.y-10,Lt.position.z);F.active==="heli"&&F.camMode===2||Lt.up.set(0,1,0),Lt.near=Lr()?.03:.08,Lt.updateProjectionMatrix()}var Un=(i,t)=>i.toFixed(t===void 0?1:t),Sa=(i,t)=>Fs?"\u9EDE\u300C"+t+"\u300D":"\u6309 "+i+"\uFF08"+t+"\uFF09";function ov(i,t){return'<span class="bar"><i style="width:'+Math.round(de(i,0,1)*100)+"%;background:"+t+'"></i></span>'}function av(i){let t=Math.floor(i*24),e=Math.floor((i*24-t)*60);return(t<10?"0":"")+t+":"+(e<10?"0":"")+e}function cv(){let i=F.active==="rover";document.body.classList.toggle("veh-rover",i),document.body.classList.toggle("veh-heli",!i),mt("vname").textContent=i?"\u{1F699} \u6BC5\u529B\u865F Perseverance":"\u{1F681} \u6A5F\u667A\u865F Ingenuity";let t="";if(i){let o=Math.abs(K.v*(1-K.slip)),a=K.mode==="spin"?"\u539F\u5730\u8F49\u5411":K.mode==="arc"?K.align<.99?"\u8ECA\u8F2A\u8F49\u5411\u4E2D":K.v>=0?"\u524D\u9032":"\u5012\u8ECA":"\u505C\u8ECA";t+='<div><span class="k">\u72C0\u614B</span>'+a+"</div>",t+='<div><span class="k">\u901F\u5EA6</span>'+(K.realSpeed?Un(o*100,1)+" cm/s":Un(o,2)+" m/s")+"</div>",t+='<div class="opt"><span class="k">\u91CC\u7A0B</span>'+(K.odo>1e3?Un(K.odo/1e3,2)+" km":Un(K.odo,0)+" m")+"</div>",t+='<div><span class="k">\u4FEF\u4EF0/\u5074\u50BE</span>'+Un(K.pitch*57.3,0)+"\xB0 / "+Un(K.roll*57.3,0)+"\xB0</div>",K.slip>.03&&(t+='<div><span class="k">\u6253\u6ED1</span>'+Un(K.slip*100,0)+"%</div>"),t+='<div><span class="k">\u6A23\u672C\u7BA1</span>'+F.tubes+" / "+Ol+"</div>",t+='<div class="opt"><span class="k">\u96FB\u529B</span>MMRTG \u7D04 110 W</div>'}else{let o=Math.hypot(ct.pos.x-K.pos.x,ct.pos.z-K.pos.z);t+='<div><span class="k">\u72C0\u614B</span>'+(ct.damaged?"\u53D7\u640D":ct.landed?ct.armed?"\u65CB\u7FFC\u52A0\u901F":"\u5DF2\u964D\u843D":"\u98DB\u884C\u4E2D")+"</div>",t+='<div><span class="k">\u9AD8\u5EA6</span>'+Un(Math.max(0,ct.agl),1)+" m</div>",t+='<div><span class="k">\u6C34\u5E73\u901F\u5EA6</span>'+Un(Math.hypot(ct.vel.x,ct.vel.z),1)+" m/s</div>",t+='<div><span class="k">\u65CB\u7FFC</span>'+Math.round(ct.rpm*2537)+" rpm</div>",t+='<div><span class="k">\u96FB\u91CF</span>'+Math.round(ct.battery*100)+"%"+ov(ct.battery,ct.battery<.2?"#ff7a5a":"#7fd07a")+"</div>",t+='<div><span class="k">\u8A0A\u865F</span>'+(o<600?"\u25AE\u25AE\u25AE":o<1e3?"\u25AE\u25AE\u25AF":"\u25AE\u25AF\u25AF")+" "+Math.round(o)+" m</div>",t+='<div class="opt"><span class="k">\u98DB\u884C</span>\u7B2C '+ct.flights+" \u6B21 "+(ct.landed?"":Un(ct.flightTime,0)+" s")+"</div>"}mt("stats").innerHTML=t,mt("clock").textContent="Sol "+F.sol+"\u3000"+av(F.solT)+" LMST";let e=i?K.pos:ct.pos;mt("region").textContent=id(e.x,e.z)+"\u3000";let n=gn.list.filter(o=>o.discovered).length;mt("score").textContent="\u79D1\u5B78\u9EDE\u6578 "+F.score+"\u3000\xB7\u3000\u5DF2\u767C\u73FE "+n+"/"+gn.list.length+"\u3000\xB7\u3000\u6A23\u672C "+F.tubes;let s=i?K.warn:ct.warn;mt("warn").textContent=s||"",F.promptAction=null;let r="";if(!F.scan&&!F.core&&!F.modal){if(i){let o=Ur(11,"rock");o&&Dr(o.t.x,o.t.z,1.2)&&(o.d<3.6&&!o.t.sampled&&Dr(o.t.x,o.t.z,.75)?(r=Sa("G","\u53D6\u6A23")+"\uFF1A\u947D\u53D6\u300C"+o.t.name+"\u300D\u7684\u5CA9\u82AF",F.promptAction=kl):o.t.scanned?(r=Sa("I","\u8CC7\u6599")+"\uFF1A\u67E5\u770B\u300C"+o.t.name+"\u300D\u8CC7\u6599",F.promptAction=Hl):(r=Sa("F","\u96F7\u5C04")+"\uFF1A\u5206\u6790\u300C"+o.t.name+"\u300D",F.promptAction=Bl))}if(!r){let o=Ur(i?26:35,"landmark",i?K.pos:ct.pos);o&&(r=Sa("I","\u8CC7\u6599")+"\uFF1A\u67E5\u770B\u300C"+o.t.name+"\u300D",F.promptAction=()=>Pr(o.t))}!r&&!i&&ct.landed&&!ct.damaged&&(r=ct.battery<.98?"\u5145\u96FB\u4E2D "+Math.round(ct.battery*100)+"%\u3000\xB7\u3000"+(Fs?"\u6309\u4F4F\u300C\u4E0A\u5347\u300D\u8D77\u98DB":"\u6309\u4F4F\u7A7A\u767D\u9375\u8D77\u98DB"):Fs?"\u6309\u4F4F\u300C\u4E0A\u5347\u300D\u8D77\u98DB":"\u6309\u4F4F\u7A7A\u767D\u9375\u8D77\u98DB")}if(mt("prompt").textContent=r,F.waypoint){let o=F.waypoint[0]-e.x,a=F.waypoint[1]-e.z,c=Math.hypot(o,a),l=Math.atan2(o,a)-Math.atan2(Lt.position.x-e.x,Lt.position.z-e.z)-Math.PI;l=Math.atan2(Math.sin(l),Math.cos(l));let h=["\u2B06","\u2B08","\u27A1","\u2B0A","\u2B07","\u2B0B","\u2B05","\u2B09"],u=(Math.round(-l/(Math.PI/4))%8+8)%8;mt("waypt").textContent="\u5C0E\u822A\u6A19\u8A18 "+h[u]+" "+Math.round(c)+" m",c<6&&(F.waypoint=null,ue("\u5DF2\u62B5\u9054\u5C0E\u822A\u6A19\u8A18"))}else mt("waypt").textContent=""}var pd=performance.now()/1e3,Rl=0,Cl=0,Pl=0,Il=new C,Ll=new C;function Rd(){requestAnimationFrame(Rd);let i=performance.now()/1e3,t=Math.min(.05,i-pd);if(pd=i,document.hidden)return;F.started&&!F.modal?Dl(t,i):F.started&&Vl(t,i);let e=F.active==="rover";Ll.copy(e?K.pos:ct.pos);let n=Y_.update(F.solT,Ll,Lt,en);F.day=n.day;for(let s of md)s.envMapIntensity=.08+n.day*.75;ba.update(Lt.position,Lt.position.y-ie(Lt.position.x,Lt.position.z,8),F.started?4:30),Xi.update(Ll),en.render(nn,Lt)}function Dl(i,t){F.solT+=i*F.timeScale/2400,F.solT>=1&&(F.solT-=1,F.sol++,ue("\u65B0\u7684\u4E00\u500B\u706B\u661F\u65E5\u958B\u59CB\u4E86\uFF1ASol "+F.sol));let e=F.active==="rover",n=(Ue.w||Ue.arrowup?1:0)-(Ue.s||Ue.arrowdown?1:0),s=(Ue.a||Ue.arrowleft?1:0)-(Ue.d||Ue.arrowright?1:0),r=n-Dn.y*1.05,o=s-Dn.x*1.05;r=de(r,-1,1),o=de(o,-1,1),Math.abs(r)<.12&&(r=0),Math.abs(o)<.12&&(o=0);let a=!!(F.scan||F.core);K.update(i,e?r:0,e?o:0,a);let c=0,l=0,h=0,u=0;if(!e){h=(Ue[" "]||Ea.up?1:0)-(Ue.shift||Ue.control||Ea.down?1:0),u=(Ue.q?1:0)-(Ue.e?1:0);let v=Math.atan2(Lt.position.x-ct.pos.x,Lt.position.z-ct.pos.z)+Math.PI,x=Lr()?ct.yaw:v;c=Math.sin(x)*r+Math.cos(x)*o,l=Math.cos(x)*r-Math.sin(x)*o}let d=Math.hypot(ct.pos.x-K.pos.x,ct.pos.z-K.pos.z);if(ct.update(i,c,l,h,u,d,F.day||0),ct.event==="takeoff"&&ue("\u6A5F\u667A\u865F\u8D77\u98DB\uFF01\u9019\u662F\u7B2C "+ct.flights+" \u6B21\u98DB\u884C"),ct.event==="land"&&(ue("\u5E73\u7A69\u964D\u843D\u3002\u9019\u6B21\u98DB\u884C "+ct.flightTime.toFixed(0)+" \u79D2\uFF0C\u6700\u9AD8 "+ct.maxAlt.toFixed(1)+" m"),we.chime("land")),ct.event==="hard"&&(ue("\u964D\u843D\u6709\u9EDE\u91CD\uFF0C\u6A5F\u8EAB\u6643\u4E86\u4E00\u4E0B"),we.thump()),ct.event==="crash"&&(ue("\u964D\u843D\u592A\u5FEB\u6216\u5730\u9762\u592A\u659C\uFF0C\u65CB\u7FFC\u8449\u7247\u649E\u5230\u5730\u9762\u53D7\u640D\uFF01\uFF08\u771F\u5BE6\u7684\u6A5F\u667A\u865F\u5728\u7B2C 72 \u6B21\u98DB\u884C\u5F8C\u4E5F\u56E0\u8449\u7247\u53D7\u640D\u7D50\u675F\u4EFB\u52D9\uFF09",9e3),we.thump(),we.chime("warn")),Il.copy(ct.wind),Math.abs(K.v)>.03||K.mode==="spin"&&Math.abs(K.omega)>.01){let v=wa.sand(K.pos.x,K.pos.z),x=(Math.abs(K.v)*6+Math.abs(K.omega)*6)*(.6+v*1.5+K.slip*3);K.contacts.forEach((E,b)=>{Math.random()<x*i&&Ns.emit(E.x+(Math.random()-.5)*.3,E.y+.05,E.z+(Math.random()-.5)*.3,(Math.random()-.5)*.3,.15+Math.random()*.25,(Math.random()-.5)*.3,.25+Math.random()*.2,2+Math.random()*2,.35,1)});let M=new C(Math.cos(K.heading),0,-Math.sin(K.heading));dd.add(0,K.contacts[1],M,.4,(E,b)=>ie(E,b,1)),dd.add(1,K.contacts[4],M,.4,(E,b)=>ie(E,b,1))}if(ct.rpm>.6&&ct.agl<5){let v=(5-ct.agl)/5*ct.rpm;for(let x=0;x<3;x++)if(Math.random()<v){let M=Math.random()*6.283,E=.4+Math.random()*1.2,b=ct.pos.x+Math.cos(M)*E,w=ct.pos.z+Math.sin(M)*E;Ns.emit(b,ie(b,w,1)+.05,w,Math.cos(M)*(1.5+Math.random()*2),.1+Math.random()*.4,Math.sin(M)*(1.5+Math.random()*2),.35,1.5+Math.random(),.3,1.05)}}if(Ns.update(i,Il),xd.update(i),iv(i),sv(),Vl(i,t),gd.update(i,Lt.position,Il,ie(Lt.position.x,Lt.position.z,4)),Z_.update(i,t,e?K.pos:ct.pos,(v,x)=>ie(v,x,8),F.day||0),F.waypoint?(Os.visible=!0,Os.position.set(F.waypoint[0],ie(F.waypoint[0],F.waypoint[1],2),F.waypoint[1])):Os.visible=!1,Pl+=i,Pl>.5){Pl=0;let v=F.path[F.path.length-1];(!v||Math.hypot(v[0]-K.pos.x,v[1]-K.pos.z)>2)&&F.path.push([Math.round(K.pos.x*10)/10,Math.round(K.pos.z*10)/10]),F.path.length>5e3&&F.path.splice(0,1e3)}Math.hypot(K.pos.x,K.pos.z)>2600&&(K.warn="\u5DF2\u5230\u4EFB\u52D9\u898F\u5283\u7BC4\u570D\u7684\u908A\u7DE3");let g=Lt.position.distanceTo(K.root.position),_=Lt.position.distanceTo(ct.pos),m=ct.pos.clone().sub(Lt.position),p=new C().setFromMatrixColumn(Lt.matrixWorld,0);we.update(i,{night:(F.day||0)<.3,roverSpeed:Math.abs(K.v)/(K.realSpeed?.042:1.5),steerMotor:Math.min(1,K.wheels.reduce((v,x)=>v+Math.abs(x.target-x.angle),0))+(K.mode==="spin"&&Math.abs(K.omega)>.01?.5:0)+(K.armWant!==void 0&&K.armT>.01&&K.armT<.99?.6:0),roverAudible:1/(1+g/6),slip:K.slip,heliRpm:ct.rpm,heliGain:1/(1+_/4),heliNear:_<15&&ct.rpm>.3,heliPan:de(m.normalize().dot(p),-1,1)*.8}),Rl+=i,Cl+=i,Rl>.12&&(Rl=0,cv()),Cl>.25&&(Cl=0,tv())}function lv(){let i=new C,t=0;Vl(.016,0);let e=()=>{let n=ba.update(Lt.position,12,60);Xi.update(K.pos),t++,mt("loadtxt").textContent="\u8F09\u5165\u5730\u5F62\u4E2D\u2026 "+Math.min(99,Math.round(t*4))+"%",n>0&&t<60?setTimeout(e,0):(mt("loadtxt").textContent="\u5091\u6FA4\u7F85\u9695\u77F3\u5751\u5DF2\u5C31\u7DD2",mt("startbtns").classList.remove("hidden"),localStorage.getItem("mr.save")&&mt("bContinue").classList.remove("hidden"))};e()}function Cd(i){we.start(),we.setMusic($t.music,$t.musicV),we.setSfx($t.sfx,$t.sfxV),i?Q_():localStorage.removeItem("mr.save"),F.started=!0,mt("start").classList.add("hidden"),mt("hud").classList.remove("hidden"),mt("bSwitch").textContent=F.active==="rover"?"\u{1F681}":"\u{1F699}",zl(),Nl(),i?ue("\u6B61\u8FCE\u56DE\u4F86\uFF0CSol "+F.sol):(ue("\u6B61\u8FCE\u4F86\u5230\u706B\u661F\u5091\u6FA4\u7F85\u9695\u77F3\u5751\uFF01\u4F60\u6B63\u64CD\u63A7\u6BC5\u529B\u865F\u63A2\u6E2C\u8ECA",6e3),setTimeout(()=>ue(Fs?"\u5DE6\u4E0B\u6416\u687F\u99D5\u99DB\uFF0C\u53F3\u4E0A \u{1F5FA}\uFE0F \u770B\u5730\u5716\uFF0C\u{1F681} \u5207\u63DB\u5230\u6A5F\u667A\u865F":"W A S D \u99D5\u99DB\uFF0CTab \u5207\u63DB\u5230\u6A5F\u667A\u865F\uFF0CM \u770B\u5730\u5716\uFF0CC \u63DB\u93E1\u982D",7e3),1500),setTimeout(()=>ue("\u4EFB\u52D9\uFF1A\u627E\u51FA\u5CA9\u77F3\u76EE\u6A19\uFF0C\u7528\u96F7\u5C04\u5206\u6790\u3001\u947D\u53D6\u6A23\u672C\uFF0C\u5C0B\u627E\u53E4\u4EE3\u751F\u547D\u7684\u7DDA\u7D22",7e3),4e3))}mt("bStart").addEventListener("click",()=>Cd(!1));mt("bContinue").addEventListener("click",()=>Cd(!0));Rd();setTimeout(lv,30);window.__game={tp(i,t,e){K.place(i,t,e||0);for(let n=0;n<30;n++)Dl(.016,n);ba.update(Lt.position,10,3e3),Xi.last.set(1e9,1e9),Xi.update(K.pos)},G:F,rover:K,heli:ct,terrain:ba,camera:Lt,targets:gn,sound:we,keys:Ue,step:Dl,renderer:en,scene:nn,cam:Pt,showCamLabel:zl};})();
